#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
board=layout/carrier.kicad_pcb
output=dist/carrier
mkdir -p "$output"
staging=$(mktemp -d "$output/.fab-stage.XXXXXX")
trap 'rm -rf "$staging"' EXIT

kicad-cli pcb drc --severity-error --exit-code-violations --format json \
  --output "$output/carrier-layout-routed-drc.json" "$board"

kicad-cli pcb export gerbers --output "$staging/" --subtract-soldermask \
  --layers F.Cu,In1.Cu,In2.Cu,B.Cu,F.Mask,B.Mask,F.SilkS,B.SilkS,Edge.Cuts,F.Paste,B.Paste "$board"

kicad-cli pcb export drill --output "$staging/" --format excellon \
  --excellon-separate-th --excellon-oval-format route "$board"

cp layout/fabrication.md "$staging/README.md"
(
  cd "$staging"
  zip -q carrier-fabrication.zip ./*
)
mv "$staging/carrier-fabrication.zip" "$output/"
