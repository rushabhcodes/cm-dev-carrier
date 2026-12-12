import { Fragment } from "react"
import { LTST_C190KGKT } from "./imports/LTST_C190KGKT"
import { WSLP2512R0100FEA } from "./imports/WSLP2512R0100FEA"

const diagnosticsNets = {
  SYS_5V: [".R56 > .pin1", ".R59 > .pin1"],
  CM4_5V: [".R56 > .pin2"],
  STATUS_5V_LED: [".R59 > .pin2", ".D4 > .pin2"],
  CM4_GPIO_3V3: [".R60 > .pin1"],
  STATUS_ACT_LED: [".R60 > .pin2", ".D5 > .pin2"],
  CM4_ACTIVITY_N: [".D5 > .pin1"],
  GND: [".D4 > .pin1"],
} as const

export function PowerDiagnostics() {
  return (
    <schematicsheet name="Carrier_Diagnostics" displayName="CM4 current and status diagnostics" sheetIndex={11}>
      <schematicsection name="cm4-current" displayName="CM4 current measurement" />
      <schematicsection name="status-leds" displayName="Power and activity indicators" />
      <net name="SYS_5V" routingPhaseIndex={7} nominalTraceWidth={0.8} />
      <WSLP2512R0100FEA
        name="R56" schSectionName="cm4-current" tolerance="1%" pcbX={-32.5} pcbY={2.1} pcbRotation={180} schX={-7} schY={4}
      />
      <testpoint name="TP5" schSectionName="cm4-current" doNotPlace footprintVariant="pad" pcbX={-32.5} pcbY={-0.85} schX={-10} schY={2} />
      <testpoint name="TP6" schSectionName="cm4-current" doNotPlace footprintVariant="pad" pcbX={-26.1} pcbY={1.8} schX={-4} schY={4} />
      <LTST_C190KGKT name="D4" schSectionName="status-leds" pcbX={39} pcbY={32} schX={8} schY={4} />
      <LTST_C190KGKT name="D5" schSectionName="status-leds" pcbX={39} pcbY={36} schX={5} schY={-4} schRotation={270} />
      <resistor name="R59" schSectionName="status-leds" resistance="2.2k" footprint="0603" pcbX={35.4} pcbY={30.3} schX={5} schY={4} />
      <resistor name="R60" schSectionName="status-leds" schRotation={270} resistance="1k" footprint="0603" pcbX={38} pcbY={39} schX={5} schY={-1} />

      <trace name="SYS_5V_LINKS" routingPhaseIndex={12} from=".R55 > .pin2" to=".R54 > .pin2" thickness={1.2} />
      <trace
        name="SYS_5V_TO_SHUNT" routingPhaseIndex={12}
        from=".R54 > .pin2"
        to=".R56 > .pin1"
        thickness={1.2}
      />
      <trace
        name="CM4_5V_FROM_SHUNT" routingPhaseIndex={12}
        from=".TP1 > .pin1"
        to=".R56 > .pin2"
        thickness={1.8}
      />
      <trace
        name="CM4_SHUNT_SENSE_POS" routingPhaseIndex={12}
        from=".TP5 > .pin1"
        to=".R56 > .pin1"
        thickness={0.18}
      />
      <trace
        name="CM4_SHUNT_SENSE_NEG" routingPhaseIndex={12}
        from=".TP6 > .pin1"
        to=".R56 > .pin2"
        thickness={0.18}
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
