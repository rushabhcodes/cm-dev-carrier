import { Fragment } from "react"
import { A_676430910 } from "./imports/A_676430910"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { RYHV10V150UF6_5 } from "./imports/RYHV10V150UF6_5"
import { TPS2553DBVR } from "./imports/TPS2553DBVR"
import { USBLC6_2SC6 } from "./imports/USBLC6_2SC6"

const hostNets = {
  SYS_5V: [".U13 > .pin1", ".C26 > .pin1"],
  GND: [
    ".J10 > .pin4", ".J10 > .pin5", ".J10 > .pin6", ".U13 > .pin2", ".U19 > .pin2",
    ".C26 > .pin2", ".C27 > .pin2", ".C30 > .pin2", ".R23 > .pin2", ".R24 > .pin2",
  ],
  USB_HOST_DP: [".J10 > .pin3", ".U19 > .pin1", ".U19 > .pin6"],
  USB_HOST_DM: [".J10 > .pin2", ".U19 > .pin3", ".U19 > .pin4"],
  USB_HOST_ACTIVE: [".U13 > .pin3", ".R24 > .pin1"],
  USB_HOST_VBUS: [".U13 > .pin6", ".U19 > .pin5", ".J10 > .pin1", ".C30 > .pin1", ".C27 > .pin1"],
  USB_HOST_ILIM: [".U13 > .pin5", ".R23 > .pin1"],
} as const

export function UsbHostPort() {
  return (
    <schematicsheet name="CM4_USB_Host_Port" displayName="CM4 USB 2.0 host port" sheetIndex={7}>
      <A_676430910 name="J10" pcbX={9} pcbY={31.2} pcbRotation={180} schX={10} schY={0} />
      <TPS2553DBVR name="U13" noConnect={["pin4"]} layer="bottom" pcbX={10} pcbY={34} schX={-7} schY={0} />
      <USBLC6_2SC6 name="U19" layer="bottom" pcbX={9} pcbY={25.9} schX={4} schY={0} />
      <CL05B104KB54PNC name="C26" schOrientation="vertical" layer="bottom" pcbX={9} pcbY={36.9} schX={-12} schY={2} />
      <CL05B104KB54PNC name="C27" schOrientation="vertical" layer="bottom" pcbX={12.3} pcbY={26.6} schX={-2.5} schY={2} />
      <RYHV10V150UF6_5 name="C30" schRotation={270} layer="bottom" pcbX={19} pcbY={38.5} schX={0.5} schY={2} />
      <resistor
        name="R23" resistance="43.2k" tolerance="1%" footprint="0402" manufacturerPartNumber="RC0402FR-0743K2L"
        layer="bottom" pcbX={12} pcbY={36.8} schX={-4.8} schY={-2.6}
      />
      {/* Hold the active-high power switch off while the mode logic is unpowered. */}
      <resistor name="R24" resistance="10k" footprint="0402" layer="bottom" pcbX={5.5} pcbY={37.1} schX={-12} schY={-2} />
      {Object.entries(hostNets).flatMap(([net, pins]) => pins.map((pin) => (
        <Fragment key={pin}><trace from={pin} to={`net.${net}`} /></Fragment>
      )))}
    </schematicsheet>
  )
}
