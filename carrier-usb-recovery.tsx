import { Fragment } from "react"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { MMBT3904_RANGE_100_300_ } from "./imports/MMBT3904_RANGE_100_300_"
import { TS3USB221ERSER } from "./imports/TS3USB221ERSER"
import { TYPE_C_31_M_12 } from "./imports/TYPE_C_31_M_12"
import { USBLC6_2SC6 } from "./imports/USBLC6_2SC6"

const netConnections = {
  GND: [
    ".J5 > .pin1", ".J5 > .pin2", ".J5 > .pin3", ".J5 > .pin4",
    ".J5 > .pin13", ".J5 > .pin14",
    ".U2 > .pin2", ".Q1 > .pin2", ".C1 > .pin2", ".C2 > .pin2",
    ".R1 > .pin2", ".R2 > .pin2", ".R5 > .pin2",
  ],
  CM4_GPIO_3V3: [".U1 > .pin10", ".C1 > .pin1", ".R3 > .pin1"],
  RECOVERY_VBUS: [".J5 > .pin15", ".J5 > .pin16", ".U2 > .pin5", ".R4 > .pin1", ".C2 > .pin1"],
  RECOVERY_DP: [".J5 > .pin8", ".J5 > .pin10", ".U2 > .pin1", ".U2 > .pin6", ".U1 > .pin1"],
  RECOVERY_DM: [".J5 > .pin7", ".J5 > .pin9", ".U2 > .pin3", ".U2 > .pin4", ".U1 > .pin2"],
  RECOVERY_CC1: [".J5 > .pin6", ".R1 > .pin1"],
  RECOVERY_CC2: [".J5 > .pin12", ".R2 > .pin1"],
  RECOVERY_VBUS_ABSENT: [".Q1 > .pin3", ".R3 > .pin2"],
  HOST_UP_DP: [".U1 > .pin3"],
  HOST_UP_DM: [".U1 > .pin4"],
  USB_MUX_DISABLE: [".U1 > .pin6"],
  USB_HOST_MODE: [".U1 > .pin9"],
  RECOVERY_SENSE: [".Q1 > .pin1", ".R4 > .pin2", ".R5 > .pin1"],
} as const

export function UsbRecovery() {
  return (
    <schematicsheet name="USB_Recovery" displayName="USB-C recovery device port" sheetIndex={1}>
      <TYPE_C_31_M_12
        name="J5"
        noConnect={["pin5", "pin11"]}
        pcbX={36.85}
        pcbY={6.9}
        pcbRotation={90}
        schX={-8}
        schY={2}
      />
      <USBLC6_2SC6 name="U2" pcbX={31.6} pcbY={6.202} pcbRotation={90} schX={-3} schY={2} />
      <TS3USB221ERSER
        name="U1"
        pcbX={25.25}
        pcbY={6.7}
        pcbRotation={90}
        schX={4}
        schY={2}
      />
      <CL05B104KB54PNC name="C1" pcbX={23} pcbY={10} schX={6} schY={4.5} schRotation={270} />
      <CL05B104KB54PNC name="C2" pcbX={31.2} pcbY={10.75} schX={-1} schY={4.5} schRotation={270} />
      <resistor name="R1" footprint="0603" resistance="5.1k" manufacturerPartNumber="RC0603FR-075K1L" pcbX={35} pcbY={14} schX={-8} schY={-1} schRotation={270} />
      <resistor name="R2" footprint="0603" resistance="5.1k" manufacturerPartNumber="RC0603FR-075K1L" pcbX={35} pcbY={-0.3} schX={-6} schY={-1} schRotation={270} />
      <resistor name="R3" footprint="0603" resistance="10k" pcbX={22.4} pcbY={13.25} schX={4} schY={-2} schRotation={270} />
      <resistor name="R4" footprint="0603" resistance="47k" pcbX={32} pcbY={15} schX={-2} schY={-4} />
      <resistor name="R5" footprint="0603" resistance="100k" pcbX={29.25} pcbY={12.6} schX={0} schY={-6} schRotation={270} />
      <MMBT3904_RANGE_100_300_ name="Q1" pcbX={26} pcbY={13.25} schX={3} schY={-4} />

      <trace
        name="RECOVERY_SWITCH_DP"
        from=".U1 > .pin1"
        to=".U2 > .pin6"
        thickness={0.18}
        pcbPath={[{ x: -0.748, y: -2.75 }, { x: -1.448, y: -3.45 }]}
      />
      <trace
        name="RECOVERY_SWITCH_DM"
        from=".U1 > .pin2"
        to=".U2 > .pin4"
        thickness={0.18}
        pcbPath={[{ x: -0.248, y: -2.75 }, { x: 0.452, y: -3.45 }]}
      />
      <trace
        name="RECOVERY_SOCKET_DP"
        from=".U2 > .pin1"
        to=".J5 > .pin8"
        thickness={0.18}
        pcbPath={[
          { x: -0.95, y: -1.65 },
          { x: -0.5, y: -2.1 },
          { x: 0.148, y: -2.1 },
          { x: 0.448, y: -2.4 },
        ]}
      />
      <trace name="RECOVERY_SOCKET_DM" from=".U2 > .pin3" to=".J5 > .pin9" thickness={0.18} pcbPath={[]} />
      {/* The two connector rows interleave. Put the short orientation bridges behind the pads. */}
      <trace
        name="RECOVERY_ORIENTATION_DM"
        from=".J5 > .pin7"
        to=".J5 > .pin9"
        thickness={0.18}
        pcbPath={[
          { x: -0.75, y: 0.8, via: true, fromLayer: "top", toLayer: "bottom" },
          { x: -0.25, y: 0.8 },
          { x: 0.25, y: 0.8, via: true, fromLayer: "bottom", toLayer: "top" },
        ]}
      />
      <trace
        name="RECOVERY_ORIENTATION_DP"
        from=".J5 > .pin10"
        to=".J5 > .pin8"
        thickness={0.18}
        pcbPath={[
          { x: 0.75, y: 0.15, via: true, fromLayer: "top", toLayer: "bottom" },
          { x: 0.25, y: 0.15 },
          { x: -0.25, y: 0.15, via: true, fromLayer: "bottom", toLayer: "top" },
        ]}
      />

      <via
        name="RECOVERY_ESD_RETURN"
        pcbX={32.015}
        pcbY={6.202}
        fromLayer="top"
        toLayer="bottom"
        tented="top_tented"
        connectsTo="net.GND"
      />
      <trace
        name="RECOVERY_SWITCH_GROUND"
        from=".U1 > .pin5"
        to=".C1 > .pin2"
        thickness={0.2}
        pcbPath={[{ x: 2.5, y: 0 }, { x: 3.3, y: 0.8 }]}
      />

      {/* Channel 1 is selected in recovery mode. Host VBUS only biases Q1 and the ESD clamp. */}
      {Object.entries(netConnections).map(([net, ports]) => (
        <Fragment key={net}>
          {ports.map((port) => (
            <Fragment key={port}>
              <trace from={port} to={`net.${net}`} />
            </Fragment>
          ))}
        </Fragment>
      ))}
    </schematicsheet>
  )
}
