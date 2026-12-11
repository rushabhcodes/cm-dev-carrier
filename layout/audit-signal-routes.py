"""Measure routed paths and sample adjacent ground fill on the outer layers."""

import argparse
from collections import defaultdict
import heapq
from itertools import count, pairwise
import math
from pathlib import Path

import pcbnew as pcb


COPPER = (pcb.F_Cu, pcb.In1_Cu, pcb.In2_Cu, pcb.B_Cu)
# Copper centerlines for the nominal JLC04161H-2116 stackup in millimeters.
DEPTH = dict(zip(COPPER, (0.0, 0.1415, 1.4217, 1.5632)))
REFERENCE = {pcb.F_Cu: pcb.In1_Cu, pcb.B_Cu: pcb.In2_Cu}
ROUTES = [
    *((f"ETH_P{i}", "J1", "J8", "P", "N") for i in range(4)),
    ("CM4_USB", "J2", "U1", "DP", "DM"),
    ("RECOVERY", "U1", "J5.8/J5.7", "DP", "DM"),
    ("RECOVERY", "U1", "J5.10/J5.9", "DP", "DM"),
    ("HOST_UP", "U1", "U11", "DP", "DM"),
    ("HOST_PORT1", "U11", "J10", "DP", "DM"),
    ("HOST_PORT2", "U11", "J11", "DP", "DM"),
    ("DEBUG", "J6", "U3", "DP", "DM"),
]


def node(position, layer):
    return position.x, position.y, layer


def position(key):
    return pcb.VECTOR2I(*key[:2])


def path_to_pad(tracks, start_pad, end_pad, include_through_hole_travel):
    # A branch can land on the interior of a long track, so split its graph edge
    # at every collinear trace endpoint or via on the same net and layer.
    segments = []
    graph = defaultdict(list)
    nodes = set()

    def connect(a, b, length):
        graph[a].append((b, length))
        graph[b].append((a, length))

    for track in tracks:
        if isinstance(track, pcb.PCB_VIA):
            via_nodes = [node(track.GetPosition(), layer) for layer in COPPER if track.IsOnLayer(layer)]
            nodes.update(via_nodes)
            for a, b in pairwise(via_nodes):
                connect(a, b, abs(DEPTH[a[2]] - DEPTH[b[2]]))
        else:
            layer = track.GetLayer()
            a, b = node(track.GetStart(), layer), node(track.GetEnd(), layer)
            nodes.update((a, b))
            segments.append((a, b))

    for a, b in segments:
        dx, dy = b[0] - a[0], b[1] - a[1]
        length = math.hypot(dx, dy)
        if not length:
            continue
        splits = [(0, a), (length**2, b)]
        for q in nodes:
            if q[2] != a[2]:
                continue
            x, y = q[0] - a[0], q[1] - a[1]
            dot = x * dx + y * dy
            # Accept submicron differences at imported track junctions.
            if 0 < dot < length**2 and abs(x * dy - y * dx) < length * 90:
                splits.append((dot, q))
        for (_, left), (_, right) in pairwise(sorted(splits)):
            connect(left, right, pcb.ToMM(math.dist(left[:2], right[:2])))

    for key, pad in (("start", start_pad), ("end", end_pad)):
        for q in nodes:
            if pad.IsOnLayer(q[2]) and pad.HitTest(position(q)):
                depth = 0.0
                if include_through_hole_travel and pad.GetAttribute() == pcb.PAD_ATTRIB_PTH:
                    entry = pad.GetParent().GetLayer()
                    depth = abs(DEPTH[entry] - DEPTH[q[2]])
                connect(key, q, depth)

    previous = {}
    costs = {"start": 0.0}
    sequence = count()
    queue = [(0.0, next(sequence), "start")]
    while queue:
        cost, _, current = heapq.heappop(queue)
        if current == "end":
            path = []
            while (current := previous[current]) != "start":
                path.append(current)
            return cost, path[::-1]
        if cost != costs[current]:
            continue
        for step, distance in graph[current]:
            proposed = cost + distance
            if proposed < costs.get(step, math.inf):
                costs[step] = proposed
                previous[step] = current
                heapq.heappush(queue, (proposed, next(sequence), step))
    raise ValueError(f"Unable to measure {start_pad.GetNetname()} between the selected pads")


def sample_ground(path, by_layer):
    outer = covered = current_gap = max_gap = 0.0
    for a, b in pairwise(path):
        if a[2] != b[2] or a[2] not in REFERENCE:
            current_gap = 0.0
            continue
        dx, dy = b[0] - a[0], b[1] - a[1]
        length = math.hypot(dx, dy)
        if not length:
            continue
        polygons = by_layer[REFERENCE[a[2]]]
        samples = math.ceil(pcb.ToMM(length) / 0.1)
        amount = pcb.ToMM(length) / samples
        for i in range(samples):
            fraction = (i + 0.5) / samples
            x, y = a[0] + fraction * dx, a[1] + fraction * dy
            across = [pcb.VECTOR2I(round(x + dy * side / length), round(y - dx * side / length))
                      for side in (0, -150000, 150000)]
            outer += amount
            if all(any(poly.Contains(q, -1, 0, True) for poly in polygons) for q in across):
                covered += amount
                current_gap = 0.0
            else:
                current_gap += amount
                max_gap = max(max_gap, current_gap)
    return covered, outer, max_gap


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("board", type=Path, nargs="?", default=Path(__file__).with_name("carrier.kicad_pcb"))
    parser.add_argument("--include-through-hole-travel", action="store_true",
                        help="Include nominal plated-pad travel from the component side to the signal layer.")
    options = parser.parse_args()
    board = pcb.LoadBoard(str(options.board))
    footprints = {f.GetReference(): f for f in board.GetFootprints()}
    copper = defaultdict(list)
    for item in board.GetTracks():
        copper[item.GetNetname()].append(item)
    planes = defaultdict(list)
    for zone in board.Zones():
        if zone.GetNetname() == "GND":
            layer = zone.GetLayer()
            planes[layer].append(zone.GetFilledPolysList(layer))

    def pad_for(endpoint, net):
        ref, _, pin = endpoint.partition(".")
        return next(p for p in footprints[ref].Pads()
                    if p.GetNetname() == net and (not pin or p.GetNumber() == pin))

    print("Pair | Pads | P / N path (mm) | Difference (mm) | P / N reference coverage | P / N longest gap (mm)")
    for name, start, targets, *legs in ROUTES:
        end = targets.split("/")
        if len(end) == 1:
            end = end * 2
        lengths = []
        coverage = []
        gaps = []
        for leg, terminal in zip(legs, end):
            net = f"{name}_{leg}"
            length, path = path_to_pad(
                copper[net], pad_for(start, net), pad_for(terminal, net), options.include_through_hole_travel,
            )
            covered, outer, gap = sample_ground(path, planes)
            lengths.append(length)
            coverage.append(f"{covered / outer:.0%}" if outer else "—")
            gaps.append(gap)
        print(f"{name} | {start} → {targets} | {lengths[0]:.3f} / {lengths[1]:.3f} | "
              f"{abs(lengths[0] - lengths[1]):.3f} | {' / '.join(coverage)} | {gaps[0]:.2f} / {gaps[1]:.2f}")


if __name__ == "__main__":
    main()
