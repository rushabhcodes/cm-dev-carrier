import { Fragment } from "react"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { INA226AIDGSR } from "./imports/INA226AIDGSR"
import { LTST_C190KGKT } from "./imports/LTST_C190KGKT"
import { WSLP2512R0100FEA } from "./imports/WSLP2512R0100FEA"

const diagnosticsNets = {
  SYS_5V: [".R56 > .pin1", ".R59 > .pin1"],
  CM4_5V: [".R56 > .pin2", ".U25 > .VBUS"],
  DIAG_3V3: [".U25 > .VS_POS", ".C49 > .pin1", ".J15 > .pin2"],
  DIAG_SCL: [".U25 > .SCL", ".J15 > .pin3"],
  DIAG_SDA: [".U25 > .SDA", ".J15 > .pin4"],
  DIAG_ALERT: [".U25 > .Alert", ".J15 > .pin5"],
  DIAG_IN_P: [".U25 > .VIN_POS", ".R57 > .pin2", ".C50 > .pin1"],
  DIAG_IN_N: [".U25 > .VIN_NEG", ".R58 > .pin2", ".C50 > .pin2"],
  STATUS_5V_LED: [".R59 > .pin2", ".D4 > .pin2"],
  CM4_GPIO_3V3: [".R60 > .pin1"],
  STATUS_ACT_LED: [".R60 > .pin2", ".D5 > .pin2"],
  CM4_ACTIVITY_N: [".D5 > .pin1"],
  GND: [".U25 > .A0", ".U25 > .A1", ".U25 > .GND", ".C49 > .pin2", ".J15 > .pin1", ".D4 > .pin1"],
} as const

export function PowerDiagnostics() {
  return (
    <schematicsheet name="Carrier_Diagnostics" displayName="CM4 current and status diagnostics" sheetIndex={11}>
      <net name="SYS_5V" nominalTraceWidth={1.2} />
      <WSLP2512R0100FEA
        name="R56" tolerance="1%" layer="bottom" pcbX={-26} pcbY={-16} pcbRotation={180} schX={-7} schY={4}
      />
      <INA226AIDGSR name="U25" doNotPlace layer="bottom" pcbX={-20.1} pcbY={-20.7} schX={0} schY={0} />
      <connector
        name="J15" doNotPlace footprint="pinrow5_p2.54mm" pcbX={-40.4} pcbY={1.7} pcbRotation={90}
        pinLabels={{ pin1: "GND", pin2: "FIXTURE_3V3", pin3: "SCL", pin4: "SDA", pin5: "ALERT_N" }}
        schX={6} schY={2}
      />
      <resistor name="R57" doNotPlace layer="bottom" resistance="10" tolerance="1%" footprint="0402" pcbX={-27.4} pcbY={-19.3} schX={-7} schY={1.5} />
      <resistor name="R58" doNotPlace layer="bottom" resistance="10" tolerance="1%" footprint="0402" pcbX={-24} pcbY={-18.5} schX={-4} schY={1.5} />
      <CL05B104KB54PNC name="C49" doNotPlace layer="bottom" pcbX={-21.8} pcbY={-24.5} schX={8} schY={-3} />
      <CL05B104KB54PNC name="C50" doNotPlace layer="bottom" pcbX={-23.65} pcbY={-20.15} schX={-5.5} schY={-2} />
      <testpoint name="TP5" doNotPlace layer="bottom" footprintVariant="pad" pcbX={-29.3} pcbY={-20.4} schX={-10} schY={2} />
      <testpoint name="TP6" doNotPlace layer="bottom" footprintVariant="pad" pcbX={-25.67} pcbY={-18.9} schX={-4} schY={4} />
      <LTST_C190KGKT name="D4" pcbX={39} pcbY={32} schX={8} schY={4} />
      <LTST_C190KGKT name="D5" pcbX={39} pcbY={36} schX={8} schY={-1} />
      <resistor name="R59" resistance="2.2k" footprint="0603" pcbX={35.4} pcbY={30.3} schX={5} schY={4} />
      <resistor name="R60" resistance="1k" footprint="0603" pcbX={38} pcbY={39} schX={5} schY={-1} />

      {/* The current lands take the wide traces from the north. The sense traces leave the inner edges of the two lands. */}
      <trace name="SYS_5V_LINKS" from=".R55 > .pin2" to=".R54 > .pin2" thickness={1.2} pcbPath={[]} />
      <trace
        name="SYS_5V_TO_SHUNT"
        from=".R54 > .pin2"
        to=".R56 > .pin1"
        thickness={1.2}
        pcbPath={[{ x: -3.0663, y: -2.6 }, { x: -1.0663, y: -4.6 }]}
      />
      <trace
        name="CM4_5V_FROM_SHUNT"
        from=".TP1 > .pin1"
        to=".R56 > .pin2"
        thickness={1.8}
        pcbPath={[
          { x: 0, y: -1.72, via: true, fromLayer: "top", toLayer: "bottom" },
          { x: 0, y: -2.1663 },
          { x: -0.9337, y: -3.1 },
        ]}
      />
      <via pcbX={-22.7} pcbY={-10.62} fromLayer="top" toLayer="bottom" holeDiameter={0.35} outerDiameter={0.7} connectsTo="net.CM4_5V" />
      <via pcbX={-21.3} pcbY={-10.62} fromLayer="top" toLayer="bottom" holeDiameter={0.35} outerDiameter={0.7} connectsTo="net.CM4_5V" />
      <trace
        name="CM4_SHUNT_SENSE_POS"
        from=".R57 > .pin1"
        to=".R56 > .pin1"
        thickness={0.18}
        pcbPath={[{ x: 0.51, y: 1.65 }, { x: -1.14, y: 3.3 }]}
      />
      <trace
        name="CM4_SHUNT_SENSE_NEG"
        from=".R58 > .pin1"
        to=".R56 > .pin2"
        thickness={0.18}
        pcbPath={[{ x: 0.51, y: 2.5 }]}
      />
      <trace name="CM4_POS_METER_PAD" from=".R57 > .pin1" to=".TP5 > .pin1" thickness={0.18} pcbPath={[{ x: 0.51, y: -0.9 }, { x: 0.31, y: -1.1 }]} />
      <trace
        name="CM4_NEG_METER_PAD"
        from=".R58 > .pin1"
        to=".TP6 > .pin1"
        thickness={0.18}
        pcbPath={[{ x: 0.51, y: 0.67 }, { x: -1.45, y: 0.67 }, { x: -1.67, y: 0.22 }]}
      />

      {Object.entries(diagnosticsNets).map(([net, pins]) => (
        <Fragment key={net}>
          {pins.map((pin) => (
            <Fragment key={pin}><trace from={pin} to={`net.${net}`} /></Fragment>
          ))}
        </Fragment>
      ))}
    </schematicsheet>
  )
}
