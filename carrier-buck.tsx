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
    ".U24 > .AGND", ".U24 > .MODE",
    ".C43 > .pin2", ".C44 > .pin2", ".C46 > .pin2", ".C47 > .pin2",
    ".R45 > .pin2", ".R49 > .pin2",
  ],
} as const

export function CarrierBuck() {
  return (
    <schematicsheet name="Carrier_5V_Buck" displayName="5 V regulator and source selection" sheetIndex={9}>
      <net name="BUCK_SW" nominalTraceWidth={0.55} routingPhaseIndex={1} />
      <net name="BUCK_5V" routingPhaseIndex={7} nominalTraceWidth={1.2} />
      <net name="PD_15V_PROTECTED" routingPhaseIndex={7} nominalTraceWidth={0.8} />
      <net name="BENCH_5V" routingPhaseIndex={7} nominalTraceWidth={1.2} />
      <TPS56637RPAR
        name="U24"
        pcbRotation={180}
        pcbX={9.5}
        pcbY={-30}
        schWidth={1.623}
        noConnect={["NC"]}
        schPortArrangement={{
          leftSide: { pins: ["VIN", "EN", "MODE", "NC"], direction: "top-to-bottom" },
          rightSide: { pins: ["BOOT", "SW", "PG", "FB"], direction: "top-to-bottom" },
          bottomSide: { pins: ["AGND", "PGND"], direction: "left-to-right" },
        }}
      />
      {/* C42 is bulk input storage on the protected feed. C44 has the short VIN bypass constraint. */}
      <GRM32ER71H106KA12L name="C42" maxVoltageRating="50V" pcbX={19} pcbY={-30.6} pcbRotation={180} schRotation={270} schX={-8} schY={5} />
      <GRM32ER71H106KA12L name="C43" maxVoltageRating="50V" pcbX={24} pcbY={-32.8} pcbRotation={90} schRotation={270} schX={-5} schY={5} />
      <CC0603KRX7R9BB104 name="C44" maxVoltageRating="50V" pcbX={9.14} pcbY={-32.85} schRotation={270} schX={-2} schY={5} />
      <CL05B104KB54PNC name="C45" maxVoltageRating="50V" pcbX={6.4} pcbY={-28.08} pcbRotation={180} schX={4} schY={5} />
      <IHLP3232DZER3R3M11 name="L1" pcbX={-1.5} pcbY={-32.1} pcbRotation={180} schX={7} schY={5} />
      <capacitor name="C46" footprint="1210" pcbX={-10} pcbY={-30.7} pcbRotation={180} schRotation={270} capacitance="22uF" manufacturerPartNumber="GRM32ER71E226KE15L" schX={10} schY={5} />
      <capacitor name="C47" footprint="1210" pcbX={17.25} pcbY={-34.5} pcbRotation={180} schRotation={270} capacitance="22uF" manufacturerPartNumber="GRM32ER71E226KE15L" schX={13} schY={5} />
      <GRM1885C1H101JA01D name="C48" maxVoltageRating="50V" pcbX={11.7} pcbY={-35.55} schRotation={90} schX={9} schY={-5} />

      {/* The eFuse holds EN low through inrush. After PG releases, the divider biases EN from protected VBUS. */}
      <resistor name="R45" footprint="0603" resistance="27k" tolerance="1%" pcbX={8.3} pcbY={-35.25} schX={-5} schY={-5} />
      <resistor name="R46" schRotation={270} footprint="0603" resistance="100k" tolerance="1%" pcbX={5.65} pcbY={-32.5} schX={-8} schY={-5} />
      <resistor name="R48" schRotation={270} footprint="0603" resistance="73.2k" tolerance="1%" pcbX={13.4} pcbY={-29.1} schX={4} schY={-3} />
      <resistor name="R49" footprint="0603" resistance="10k" tolerance="1%" pcbX={13.4} pcbY={-31.05} pcbRotation={180} schX={4} schY={-5} />
      <resistor name="R50" schRotation={270} footprint="0603" resistance="20k" tolerance="1%" pcbX={13.4} pcbY={-33.05} pcbRotation={180} schX={9} schY={-3} />
      <resistor name="R52" schRotation={270} footprint="0603" resistance="100k" pcbX={27.5} pcbY={-30} schX={13} schY={-4} />

      {/* Assembly options share the load side. Fit exactly one of the two links. */}
      <WSL25121L000FEA18 name="R54" pcbX={32} pcbY={-34} schX={12} schY={0} />
      <WSL25121L000FEA18 name="R55" doNotPlace pcbX={37} pcbY={-39} schX={12} schY={-1.8} />

      <testpoint name="TP3" doNotPlace footprintVariant="pad" pcbX={-8} pcbY={-35.3} schX={17} schY={5} />
      <testpoint name="TP7" doNotPlace footprintVariant="pad" pcbX={-20.15} pcbY={-12.15} schX={17} schY={2} />
      <testpoint name="TP4" doNotPlace footprintVariant="pad" pcbX={27} pcbY={-34} schX={17} schY={-4.5} />

      <trace
        name="BUCK_INPUT_CAP_RETURN"
        from=".C42 > .pin2"
        to=".C43 > .pin2"
        thickness={0.6}
        maxLength={14}
        routingPhaseIndex={1}
      />
      <trace
        name="BUCK_VIN_BYPASS"
        from=".U24 > .VIN"
        to=".C44 > .pin1"
        thickness={0.26}
        maxLength={3}
        routingPhaseIndex={1}
      />
      <trace
        name="BUCK_VIN_BYPASS_RETURN"
        from=".C44 > .pin2"
        to=".U24 > .PGND"
        thickness={0.26}
        maxLength={7}
        routingPhaseIndex={1}
      />
      <trace
        name="BUCK_BOOTSTRAP" routingPhaseIndex={2}
        from=".U24 > .BOOT"
        to=".C45 > .pin1"
        thickness={0.16}
      />
      <trace
        name="BUCK_SWITCH_ESCAPE" routingPhaseIndex={2}
        from=".U24 > .SW"
        to=".C45 > .pin2"
        thickness={0.36}
      />
      <trace
        name="BUCK_SWITCH_TO_INDUCTOR" routingPhaseIndex={2}
        from=".C45 > .pin2"
        to=".L1 > .pin1"
        thickness={0.8}
      />

      <trace
        name="PD_EFUSE_OUTPUT_ESCAPE"
        from=".U23 > .pin6"
        to=".C39 > .pin1"
        thickness={0.2}
        routingPhaseIndex={1}
      />
      <trace
        name="PD_OUTPUT_TO_TEST_NODE" routingPhaseIndex={11}
        from=".C39 > .pin1"
        to=".TP2 > .pin1"
        thickness={0.9}
      />
      <trace
        name="PD_TEST_NODE_TO_BUCK" routingPhaseIndex={2}
        from=".TP2 > .pin1"
        to=".C42 > .pin1"
        thickness={0.9}
        maxLength={42}
      />
      <trace name="BUCK_INPUT_CAPS" routingPhaseIndex={2} from=".C42 > .pin1" to=".C43 > .pin1" thickness={0.9} />
      <trace name="BUCK_INPUT_FEED" routingPhaseIndex={2} from=".C42 > .pin1" to=".U24 > .VIN" thickness={0.26} />

      <trace name="BUCK_OUTPUT_CAP" routingPhaseIndex={2} from=".L1 > .pin2" to=".C46 > .pin1" thickness={1.4} />
      <trace name="BUCK_OUTPUT_NODE" routingPhaseIndex={2} from=".C46 > .pin1" to=".TP3 > .pin1" thickness={1.3} />
      <trace name="BUCK_OUTPUT_BULK" routingPhaseIndex={2} from=".TP3 > .pin1" to=".C47 > .pin1" thickness={1.2} />
      <trace
        name="BUCK_OUTPUT_CROSSOVER" routingPhaseIndex={2}
        from=".TP3 > .pin1"
        to=".TP7 > .pin1"
        thickness={1.2}
      />
      <trace
        name="BUCK_OUTPUT_TO_SELECTOR" routingPhaseIndex={2}
        from=".TP7 > .pin1"
        to=".R54 > .pin1"
        thickness={0.8}
      />

      <trace
        name="BUCK_PG_ESCAPE" routingPhaseIndex={2}
        from=".U24 > .PG"
        to=".R52 > .pin2"
        thickness={0.15}
      />
      <trace
        name="BUCK_PG_METER_PAD" routingPhaseIndex={2}
        from=".TP4 > .pin1"
        to=".R52 > .pin2"
        thickness={0.15}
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
