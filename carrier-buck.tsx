import { Fragment } from "react"
import { CC0603KRX7R9BB104 } from "./imports/CC0603KRX7R9BB104"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { GRM1885C1H101JA01D } from "./imports/GRM1885C1H101JA01D"
import { GRM32ER71H106KA12L } from "./imports/GRM32ER71H106KA12L"
import { IHLP3232DZER3R3M11 } from "./imports/IHLP3232DZER3R3M11"
import { TPS56637RPAR } from "./imports/TPS56637RPAR"
import { WSL25121L000FEA18 } from "./imports/WSL25121L000FEA18"

const buckNets = {
  PD_15V_PROTECTED: [".U24 > .VIN", ".C42 > .pin1", ".C43 > .pin1", ".R46 > .pin1"],
  PD_EFUSE_PG: [".U24 > .EN", ".R45 > .pin1", ".R46 > .pin2"],
  BUCK_BOOT: [".U24 > .BOOT", ".C45 > .pin1"],
  BUCK_SW: [".U24 > .SW", ".C45 > .pin2", ".L1 > .pin1"],
  BUCK_5V: [
    ".L1 > .pin2", ".C46 > .pin1", ".C47 > .pin1", ".R48 > .pin1",
    ".R50 > .pin1", ".R52 > .pin1", ".R54 > .pin1", ".TP3 > .pin1", ".TP7 > .pin1",
  ],
  BUCK_FB: [".U24 > .FB", ".R48 > .pin2", ".R49 > .pin1", ".C48 > .pin2"],
  BUCK_FEED_FORWARD: [".R50 > .pin2", ".C48 > .pin1"],
  BUCK_PG: [".U24 > .PG", ".R52 > .pin2", ".TP4 > .pin1"],
  BENCH_5V: [".R55 > .pin1"],
  SYS_5V: [".R54 > .pin2", ".R55 > .pin2"],
  GND: [
    ".U24 > .AGND", ".U24 > .PGND", ".U24 > .MODE",
    ".C42 > .pin2", ".C43 > .pin2", ".C44 > .pin2", ".C46 > .pin2", ".C47 > .pin2",
    ".R45 > .pin2", ".R49 > .pin2",
  ],
} as const

export function CarrierBuck() {
  return (
    <schematicsheet name="Carrier_5V_Buck" displayName="5 V regulator and source selection" sheetIndex={9} sheetSize="ANSI_B">
      <net name="BUCK_SW" nominalTraceWidth={0.55} routingPhaseIndex={0} />
      <net name="BUCK_5V" nominalTraceWidth={1.2} />
      <net name="PD_15V_PROTECTED" nominalTraceWidth={0.8} />
      <net name="BENCH_5V" nominalTraceWidth={1.2} />
      <TPS56637RPAR
        name="U24"
        layer="bottom"
        pcbX={4}
        pcbY={-23}
        schWidth={1.623}
        noConnect={["NC"]}
        schPortArrangement={{
          leftSide: { pins: ["VIN", "EN", "MODE", "NC"], direction: "top-to-bottom" },
          rightSide: { pins: ["BOOT", "SW", "PG", "FB"], direction: "top-to-bottom" },
          bottomSide: { pins: ["AGND", "PGND"], direction: "left-to-right" },
        }}
      />
      <GRM32ER71H106KA12L name="C42" layer="bottom" maxVoltageRating="50V" pcbX={3.4} pcbY={-18.9} pcbRotation={180} schRotation={270} schX={-8} schY={5} />
      <GRM32ER71H106KA12L name="C43" layer="bottom" maxVoltageRating="50V" pcbX={3.4} pcbY={-15.4} pcbRotation={180} schRotation={270} schX={-5} schY={5} />
      <CC0603KRX7R9BB104 name="C44" layer="bottom" maxVoltageRating="50V" pcbX={0.35} pcbY={-22.28} schRotation={270} schX={-2} schY={5} />
      <CL05B104KB54PNC name="C45" layer="bottom" maxVoltageRating="50V" pcbX={3.35} pcbY={-25.5} pcbRotation={180} schX={4} schY={5} />
      <IHLP3232DZER3R3M11 name="L1" layer="bottom" pcbX={0} pcbY={-31.3} schX={7} schY={5} />
      <capacitor name="C46" layer="bottom" footprint="1210" pcbX={-2.55} pcbY={-24.75} pcbRotation={180} schRotation={270} capacitance="22uF" manufacturerPartNumber="GRM32ER71E226KE15L" schX={10} schY={5} />
      <capacitor name="C47" layer="bottom" footprint="1210" pcbX={-7.6} pcbY={-20.3} pcbRotation={180} schRotation={270} capacitance="22uF" manufacturerPartNumber="GRM32ER71E226KE15L" schX={13} schY={5} />
      <GRM1885C1H101JA01D name="C48" layer="bottom" maxVoltageRating="50V" pcbX={10.9} pcbY={-23.05} schRotation={90} schX={9} schY={-5} />

      {/* The eFuse holds EN low through inrush. After PG releases, the divider biases EN from protected VBUS. */}
      <resistor name="R45" layer="bottom" footprint="0603" resistance="27k" tolerance="1%" pcbX={7.85} pcbY={-19.8} schX={-5} schY={-5} />
      <resistor name="R46" layer="bottom" footprint="0603" resistance="100k" tolerance="1%" pcbX={7.65} pcbY={-17.5} schX={-8} schY={-5} />
      <resistor name="R48" layer="bottom" footprint="0603" resistance="73.2k" tolerance="1%" pcbX={7.72} pcbY={-23} schX={4} schY={-3} />
      <resistor name="R49" layer="bottom" footprint="0603" resistance="10k" tolerance="1%" pcbX={7.7} pcbY={-24.65} pcbRotation={180} schX={4} schY={-5} />
      <resistor name="R50" layer="bottom" footprint="0603" resistance="20k" tolerance="1%" pcbX={9.1} pcbY={-21.5} pcbRotation={180} schX={9} schY={-3} />
      <resistor name="R52" layer="bottom" footprint="0603" resistance="100k" pcbX={11.6} pcbY={-19} schX={13} schY={-4} />

      {/* Assembly options share the load side. Fit exactly one of the two links. */}
      <WSL25121L000FEA18 name="R54" layer="bottom" pcbX={-28} pcbY={-10} schX={12} schY={0} />
      <WSL25121L000FEA18 name="R55" doNotPlace layer="bottom" pcbX={-28} pcbY={-3.7} schX={12} schY={-1.8} />

      <testpoint name="TP3" doNotPlace layer="bottom" footprintVariant="pad" pcbX={-7.5} pcbY={-24.1} schX={17} schY={5} />
      <testpoint name="TP7" doNotPlace footprintVariant="pad" pcbX={-20.15} pcbY={-12.15} schX={17} schY={2} />
      <testpoint name="TP4" doNotPlace layer="bottom" footprintVariant="pad" pcbX={14.6} pcbY={-19} schX={17} schY={-4} />

      <via name="BUCK_PGND_RETURN" pcbX={4.22} pcbY={-21.1} fromLayer="top" toLayer="bottom" holeDiameter={0.3} outerDiameter={0.55} connectsTo="net.GND" />
      <via name="BUCK_BYPASS_RETURN" pcbX={-0.35} pcbY={-21.64} fromLayer="top" toLayer="bottom" holeDiameter={0.3} outerDiameter={0.55} connectsTo="net.GND" />

      <trace
        name="BUCK_VIN_BYPASS"
        from=".U24 > .VIN"
        to=".C44 > .pin1"
        thickness={0.26}
        maxLength={3}
        pcbPath={[{ x: -1.65, y: 0.72 }]}
      />
      <trace
        name="BUCK_BOOTSTRAP"
        from=".U24 > .BOOT"
        to=".C45 > .pin1"
        thickness={0.16}
        pcbPath={[{ x: -0.86, y: -1.73 }, { x: -1.07, y: -1.94 }]}
      />
      <trace
        name="BUCK_SWITCH_ESCAPE"
        from=".U24 > .SW"
        to=".C45 > .pin2"
        thickness={0.36}
        pcbPath={[{ x: -0.36, y: -1.9 }, { x: -0.23, y: -2.03 }]}
      />
      <trace
        name="BUCK_SWITCH_TO_INDUCTOR"
        from=".C45 > .pin2"
        to=".L1 > .pin1"
        thickness={0.8}
        pcbPath={[{ x: -0.42, y: 2.65 }, { x: -0.27, y: 2.8 }]}
      />

      <trace
        name="PD_EFUSE_OUTPUT_ESCAPE"
        from=".U23 > .pin6"
        to=".C39 > .pin1"
        thickness={0.28}
        pcbPath={[
          { x: 0.265, y: -1.67, via: true, fromLayer: "top", toLayer: "bottom" },
          { x: 0.795, y: -1.67 },
          { x: 2.125, y: -3 },
        ]}
      />
      <trace
        name="PD_OUTPUT_TO_TEST_NODE"
        from=".C39 > .pin1"
        to=".TP2 > .pin1"
        thickness={0.9}
        pcbPath={[
          { x: 3.2, y: 0 },
          { x: 4.9, y: 1.7 },
          { x: 4.9, y: 7.4, via: true, fromLayer: "bottom", toLayer: "top" },
        ]}
      />
      <via name="PD_OUTPUT_VIA_A2" pcbX={-13.5} pcbY={-27.9} fromLayer="top" toLayer="bottom" connectsTo="net.PD_15V_PROTECTED" />
      <trace
        name="PD_TEST_NODE_TO_BUCK"
        from=".TP2 > .pin1"
        to=".C42 > .pin1"
        thickness={0.9}
        pcbPath={[
          { x: 9.4, y: 9.4 },
          { x: 12.3, y: 9.4, via: true, fromLayer: "top", toLayer: "bottom" },
        ]}
      />
      <via name="PD_OUTPUT_VIA_B2" pcbX={-0.3} pcbY={-19.35} fromLayer="top" toLayer="bottom" connectsTo="net.PD_15V_PROTECTED" />
      <trace name="BUCK_INPUT_CAPS" from=".C42 > .pin1" to=".C43 > .pin1" thickness={0.9} pcbPath={[]} />
      <trace name="BUCK_INPUT_FEED" from=".C42 > .pin1" to=".U24 > .VIN" thickness={0.6} pcbPath={[]} />

      <trace name="BUCK_OUTPUT_CAP" from=".L1 > .pin2" to=".C46 > .pin1" thickness={1.4} pcbPath={[]} />
      <trace name="BUCK_OUTPUT_NODE" from=".C46 > .pin1" to=".TP3 > .pin1" thickness={1.3} pcbPath={[]} />
      <trace name="BUCK_OUTPUT_BULK" from=".TP3 > .pin1" to=".C47 > .pin1" thickness={1.2} pcbPath={[]} />
      {/* Cross the module feed on the top layer and share current across the via banks. */}
      <trace
        name="BUCK_OUTPUT_CROSSOVER"
        from=".TP3 > .pin1"
        to=".TP7 > .pin1"
        thickness={1.4}
        pcbPath={[
          { x: -3, y: 0, via: true, fromLayer: "bottom", toLayer: "top" },
          { x: -4.3, y: 0 },
          { x: -11.1, y: 6.8 },
          { x: -11.1, y: 9.9 },
        ]}
      />
      <trace
        name="BUCK_OUTPUT_TO_SELECTOR"
        from=".TP7 > .pin1"
        to=".R54 > .pin1"
        thickness={0.8}
        pcbPath={[
          { x: -3.35, y: 0 },
          { x: -3.8, y: -0.45 },
          { x: -4.7837, y: -0.45, via: true, fromLayer: "top", toLayer: "bottom" },
        ]}
      />
      <via name="BUCK_OUTPUT_VIA_A1" pcbX={-10.5} pcbY={-24.75} fromLayer="top" toLayer="bottom" connectsTo="net.BUCK_5V" />
      <via name="BUCK_OUTPUT_VIA_A2" pcbX={-10.5} pcbY={-23.45} fromLayer="top" toLayer="bottom" connectsTo="net.BUCK_5V" />
      <via name="BUCK_OUTPUT_VIA_B1" pcbX={-25.5537} pcbY={-12.6} fromLayer="top" toLayer="bottom" connectsTo="net.BUCK_5V" />
      <via name="BUCK_OUTPUT_VIA_B2" pcbX={-24.3137} pcbY={-12.6} fromLayer="top" toLayer="bottom" connectsTo="net.BUCK_5V" />

      <trace
        name="BUCK_PG_ESCAPE"
        from=".U24 > .PG"
        to=".R52 > .pin2"
        thickness={0.15}
        pcbPath={[
          { x: 1.9, y: -0.75 },
          { x: 2.06, y: -0.55, via: true, fromLayer: "bottom", toLayer: "top" },
          { x: 2.06, y: 0.1 },
          { x: 4.05, y: 2.05 },
          { x: 4.65, y: 2.05 },
          { x: 5.55, y: 2.95, via: true, fromLayer: "top", toLayer: "bottom" },
          { x: 5.75, y: 2.95 },
          { x: 6.8, y: 4 },
        ]}
      />
      <trace
        name="BUCK_PG_METER_PAD"
        from=".TP4 > .pin1"
        to=".R52 > .pin2"
        thickness={0.15}
        pcbPath={[
          { x: -0.9, y: 0 },
          { x: -1.65, y: 0.75 },
          { x: -2.75, y: 0.75 },
          { x: -3.5, y: 0 },
        ]}
      />

      {Object.entries(buckNets).map(([net, pins]) => (
        <Fragment key={net}>
          {pins.map((pin) => (
            <Fragment key={pin}><trace from={pin} to={`net.${net}`} /></Fragment>
          ))}
        </Fragment>
      ))}
    </schematicsheet>
  )
}
