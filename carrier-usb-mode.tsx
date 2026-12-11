import { Fragment } from "react"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { MMBT3904_RANGE_100_300_ } from "./imports/MMBT3904_RANGE_100_300_"

const modeNets = {
  CM4_GPIO_3V3: [".J9 > .pin1", ".U16 > .pin5", ".U17 > .pin14", ".U18 > .pin5", ".C13 > .pin1", ".C14 > .pin1", ".C15 > .pin1"],
  GND: [
    ".R14 > .pin2", ".R15 > .pin2", ".U16 > .pin2", ".U17 > .pin7",
    ".U17 > .pin9", ".U17 > .pin10", ".U17 > .pin11", ".U18 > .pin3",
    ".Q2 > .pin2", ".C13 > .pin2", ".C14 > .pin2", ".C15 > .pin2",
  ],
  USB_HOST_MODE: [".J9 > .pin2", ".R14 > .pin1", ".U16 > .pin1", ".U17 > .pin1"],
  RECOVERY_VBUS_ABSENT: [".U16 > .pin3", ".U17 > .pin2"],
  CM4_RUN_PG: [".U17 > .pin5", ".U17 > .pin13", ".R15 > .pin1"],
  USB_RECOVERY_MODE: [".U16 > .pin6", ".U17 > .pin3"],
  RECOVERY_VBUS_PRESENT: [".U16 > .pin4", ".U17 > .pin4"],
  USB_HOST_ACTIVE: [".U17 > .pin12", ".U18 > .pin1", ".R16 > .pin1"],
  USB_RECOVERY_ACTIVE: [".U17 > .pin6", ".U18 > .pin2"],
  USB_MUX_DISABLE: [".U18 > .pin4"],
  USB_ID_DRIVE: [".R16 > .pin2", ".Q2 > .pin1"],
  CM4_USB_ID: [".Q2 > .pin3"],
} as const

export function UsbMode() {
  return (
    <schematicsheet name="USB_Mode" displayName="USB mode interlock" sheetIndex={5}>
      <connector
        name="J9"
        manufacturerPartNumber="TSW-102-07-L-S"
        supplierPartNumbers={{ jlcpcb: ["C7365746"] }}
        footprint="pinrow2_p2.54mm_id1.02mm"
        pinLabels={{ pin1: "CM4_3V3", pin2: "HOST_MODE" }}
        pcbX={34}
        pcbY={33}
        schX={-12}
        schY={2}
      />
      <chip
        name="U16"
        manufacturerPartNumber="SN74LVC2G04DBVR"
        supplierPartNumbers={{ jlcpcb: ["C19829671"] }}
        footprint="sot23_6"
        pinAttributes={{ pin2: { requiresGround: true }, pin5: { requiresPower: true } }}
        pinLabels={{ pin1: "MODE_IN", pin2: "GND", pin3: "VBUS_ABSENT_IN", pin4: "VBUS_PRESENT_OUT", pin5: "VCC", pin6: "RECOVERY_MODE_OUT" }}
        pcbX={24.5}
        pcbY={20}
        schX={-7}
        schY={3}
      />
      <chip
        name="U17"
        manufacturerPartNumber="SN74LVC11APWR-TP"
        supplierPartNumbers={{ jlcpcb: ["C54561940"] }}
        footprint="tssop14_p0.65mm"
        pinAttributes={{ pin7: { requiresGround: true }, pin14: { requiresPower: true } }}
        pinLabels={{
          pin1: "HOST_MODE_IN", pin2: "VBUS_ABSENT_IN", pin3: "RECOVERY_MODE_IN", pin4: "VBUS_PRESENT_IN",
          pin5: "READY_IN2", pin6: "RECOVERY_ACTIVE", pin7: "GND", pin8: "UNUSED_OUT",
          pin9: "UNUSED_IN1", pin10: "UNUSED_IN2", pin11: "UNUSED_IN3",
          pin12: "HOST_ACTIVE", pin13: "READY_IN1", pin14: "VCC",
        }}
        noConnect={["pin8"]}
        pcbX={30.5}
        pcbY={20}
        schX={0}
        schY={0}
      />
      <chip
        name="U18"
        manufacturerPartNumber="74LVC1G02GV"
        supplierPartNumbers={{ jlcpcb: ["C41348122"] }}
        footprint="sot23_5"
        pinAttributes={{ pin3: { requiresGround: true }, pin5: { requiresPower: true } }}
        pinLabels={{ pin1: "HOST_ACTIVE_IN", pin2: "RECOVERY_ACTIVE_IN", pin3: "GND", pin4: "MUX_DISABLE", pin5: "VCC" }}
        pcbX={36.25}
        pcbY={20}
        schX={8}
        schY={3}
      />
      <MMBT3904_RANGE_100_300_ name="Q2" pcbX={24.5} pcbY={26} schX={9} schY={-4} />
      <resistor name="R14" resistance="100k" footprint="0603" pcbX={33} pcbY={26} schX={-8} schY={-3} schRotation={270} />
      <resistor name="R15" resistance="100k" footprint="0603" pcbX={21.75} pcbY={23.4} schX={-4} schY={-3} schRotation={270} />
      <resistor name="R16" resistance="47k" footprint="0603" pcbX={21.25} pcbY={26} schX={6} schY={-4} />
      <CL05B104KB54PNC name="C13" pcbX={24.5} pcbY={23} schX={-6} schY={5} schRotation={270} />
      <CL05B104KB54PNC name="C14" pcbX={30.7} pcbY={24.15} schX={3.5} schY={2.8} schRotation={270} />
      <CL05B104KB54PNC name="C15" pcbX={36.25} pcbY={23} schX={7} schY={5} schRotation={270} />

      {/* HOST_ACTIVE = host mode AND VBUS absent AND RUN_PG.
          RECOVERY_ACTIVE = recovery mode AND VBUS present AND RUN_PG.
          The active-low mux enable is driven by NOR of the two permits. */}
      {Object.entries(modeNets).map(([net, ports]) => (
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
