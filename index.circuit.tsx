import { Fragment } from "react"
import { GRM32ER71H106KA12L } from "./imports/GRM32ER71H106KA12L"
import { GRM1885C1H101JA01D } from "./imports/GRM1885C1H101JA01D"
import { CC0603KRX7R9BB104 } from "./imports/CC0603KRX7R9BB104"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { IHLP3232DZER3R3M11 } from "./imports/IHLP3232DZER3R3M11"
import { TPS56637RPAR } from "./imports/TPS56637RPAR"
import { WJ500V_5_08_2P } from "./imports/WJ500V_5_08_2P"

// TPS56637 standalone bench schematic, based on TI SLVSEG1A Figure 17.
export default function BuckBench() {
  return (
    <board
      width={42}
      height={32}
      layers={4}
      defaultTraceWidth={0.2}
      minTraceToPadEdgeClearance={0.15}
      minPadEdgeToPadEdgeClearance={0.15}
      pcbStyle={{ viaPadDiameter: 0.5, viaHoleDiameter: 0.3 }}
    >
      <schematicsheet name="BuckBench" displayName="TPS56637 5 V bench supply">
        <TPS56637RPAR
          name="U1"
          pcbX={0}
          pcbY={0}
          schWidth={1.623}
          noConnect={["NC"]}
          schPortArrangement={{
            leftSide: { pins: ["VIN", "EN", "MODE", "NC"], direction: "top-to-bottom" },
            rightSide: { pins: ["BOOT", "SW", "PG", "FB"], direction: "top-to-bottom" },
            bottomSide: { pins: ["AGND", "PGND"], direction: "left-to-right" },
          }}
        />

        <WJ500V_5_08_2P name="J1" pcbX={-13} pcbY={10} schPinArrangement={{ topSide: ["VIN_15V"], bottomSide: ["GND"] }} pinLabels={{ pin1: "VIN_15V", pin2: "GND" }} schX={-10} schY={3} />
        <WJ500V_5_08_2P name="J2" pcbX={15} pcbY={-7} pcbRotation={270} schPinArrangement={{ topSide: ["VOUT_5V"], bottomSide: ["GND"] }} pinLabels={{ pin1: "VOUT_5V", pin2: "GND" }} schX={8} schY={3} />
        <connector
          name="J3"
          footprint="pinrow4_p2.54mm"
          manufacturerPartNumber="61300411121"
          pcbX={-12}
          pcbY={-3}
          pcbRotation={90}
          pinLabels={{ pin1: "EN_3V3", pin2: "PG_3V3_PULLUP", pin3: "PG", pin4: "GND" }}
          schX={-7}
          schY={-3}
        />

        <GRM32ER71H106KA12L name="C1" maxVoltageRating="50V" pcbX={0.6} pcbY={4.1} pcbRotation={180} schRotation={270} schX={-5} schY={3} />
        <GRM32ER71H106KA12L name="C2" maxVoltageRating="50V" pcbX={0.6} pcbY={7.6} pcbRotation={180} schRotation={270} schX={-3.5} schY={3} />
        <CC0603KRX7R9BB104 name="C3" maxVoltageRating="50V" pcbX={3.65} pcbY={0.72} schRotation={270} schX={-2} schY={3} />
        <CL05B104KB54PNC name="C4" pcbX={0.65} pcbY={-2.5} pcbRotation={180} maxVoltageRating="50V" schX={3.5} schY={3} />
        <IHLP3232DZER3R3M11 name="L1" pcbX={4} pcbY={-8.15} schX={5} schY={3} />
        <capacitor name="C5" footprint="1210" pcbX={6.55} pcbY={-1.75} pcbRotation={180} schRotation={270} capacitance="22uF" manufacturerPartNumber="GRM32ER71E226KE15L" schX={6} schY={1} />
        <capacitor name="C6" footprint="1210" pcbX={11.6} pcbY={2.7} pcbRotation={180} schRotation={270} capacitance="22uF" manufacturerPartNumber="GRM32ER71E226KE15L" schX={7.35} schY={1} />

        <resistor name="R1" footprint="0603" pcbX={-3.85} pcbY={3.2} schRotation={270} resistance="10k" schX={-4} schY={-2} />
        <resistor name="R2" footprint="0603" pcbX={-7.6} pcbY={-2.1} schRotation={180} resistance="100k" schX={-10} schY={-3.1} />
        <resistor name="R3" footprint="0603" pcbX={-3.72} pcbY={0} schRotation={270} resistance="73.2k" schX={2.8} schY={-1.4} />
        <resistor name="R4" footprint="0603" pcbX={-3.7} pcbY={-1.65} pcbRotation={180} schRotation={270} resistance="10k" schX={2.8} schY={-2.8} />
        <resistor name="R5" footprint="0603" pcbX={-5.1} pcbY={1.5} pcbRotation={180} schRotation={270} resistance="20k" schX={4.7} schY={-1.4} />
        <GRM1885C1H101JA01D name="C7" schRotation={90} maxVoltageRating="50V" pcbX={-6.9} pcbY={-0.05} schX={4.7} schY={-2.8} />

        <net name="VIN_15V" nominalTraceWidth={0.65} />
        <net name="VOUT_5V" nominalTraceWidth={1.25} routingPhaseIndex={1} />
        <net name="GND" nominalTraceWidth={0.7} />
        <net name="EN" />
        <net name="PG" />
        <net name="SW" nominalTraceWidth={0.55} routingPhaseIndex={0} />
        <net name="FB" />

        <trace
          name="VIN_INPUT"
          from=".J1 > .VIN_15V"
          to=".C2 > .pin1"
          thickness={0.8}
          maxLength={21}
          pcbPath={[
            { x: -0.14, y: -2.4 },
            { x: 3, y: -2.4 },
            { x: 5.1, y: -0.3 },
            { x: 13.0174, y: -0.3 },
          ]}
        />
        <trace from=".U1 > .VIN" to="net.VIN_15V" />
        <trace
          name="VIN_BYPASS"
          from=".U1 > .VIN"
          to=".C3 > .pin1"
          thickness={0.4}
          maxLength={3}
          pcbPath={[{ x: 1.5876, y: 0.72 }]}
        />
        {["C1", "C2"].map((name) => (
          <Fragment key={name}>
            <trace from={`.${name} > .pin1`} to="net.VIN_15V" />
            <trace from={`.${name} > .pin2`} to="net.GND" />
          </Fragment>
        ))}
        <trace
          name="VIN_BYPASS_RETURN"
          from=".U1 > .PGND"
          to=".C3 > .pin2"
          thickness={0.35}
          maxLength={12}
          pcbPath={[
            { x: -0.22, y: 2.15, via: true, fromLayer: "top", toLayer: "bottom" },
            { x: 3.77, y: 2.15 },
            { x: 5.2, y: 0.72, via: true, fromLayer: "bottom", toLayer: "top" },
          ]}
        />
        <trace name="BOOT" from=".U1 > .BOOT" to=".C4 > .pin1" />
        <trace from=".C4 > .pin2" to="net.SW" />
        <trace from=".U1 > .SW" to="net.SW" />
        <trace from=".L1 > .pin1" to="net.SW" />
        <trace from=".L1 > .pin2" to="net.VOUT_5V" />
        <trace from=".J2 > .VOUT_5V" to="net.VOUT_5V" />
        <trace from=".C5 > .pin1" to="net.VOUT_5V" />
        <trace from=".C6 > .pin1" to="net.VOUT_5V" />

        <trace from="net.VOUT_5V" to=".R3 > .pin1" />
        <trace from=".R3 > .pin2" to="net.FB" />
        <trace from="net.VOUT_5V" to=".R5 > .pin1" />
        <trace name="FEED_FORWARD" from=".R5 > .pin2" to=".C7 > .pin1" />
        <trace from=".C7 > .pin2" to="net.FB" />
        <trace from=".U1 > .FB" to="net.FB" />
        <trace from=".R4 > .pin1" to="net.FB" />

        <trace from=".J3 > .EN_3V3" to="net.EN" />
        <trace from=".U1 > .EN" to="net.EN" />
        <trace from=".R1 > .pin1" to="net.EN" />
        <trace name="PG_PULLUP_3V3" from=".J3 > .PG_3V3_PULLUP" to=".R2 > .pin1" />
        <trace from=".R2 > .pin2" to="net.PG" />
        <trace from=".U1 > .PG" to="net.PG" />
        <trace from=".J3 > .PG" to="net.PG" />

        {[
          ".J1 > .GND", ".J2 > .GND", ".J3 > .GND",
          ".U1 > .AGND", ".U1 > .PGND", ".U1 > .MODE",
          ".C5 > .pin2", ".C6 > .pin2", ".R1 > .pin2", ".R4 > .pin2",
        ].map((from) => (
          <Fragment key={from}>
            <trace from={from} to="net.GND" />
          </Fragment>
        ))}
      </schematicsheet>
      <silkscreentext text="J1  15 V IN" pcbX={-13} pcbY={3.7} fontSize={0.9} />
      <silkscreentext text="J2  5 V OUT" pcbX={15} pcbY={-14.1} fontSize={0.9} />
      <silkscreentext text="TPS56637 BENCH" pcbX={-12} pcbY={-13.7} fontSize={1} />
      <copperpour connectsTo="net.GND" layer="inner1" clearance={0.22} boardEdgeMargin={0.35} />
      <copperpour connectsTo="net.GND" layer="bottom" clearance={0.22} boardEdgeMargin={0.35} />
    </board>
  )
}
