import { Fragment } from "react"
import { AP2112K_3_3TRG1 } from "./imports/AP2112K_3_3TRG1"
import { CH340C } from "./imports/CH340C"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { TYPE_C_31_M_12 } from "./imports/TYPE_C_31_M_12"
import { USBLC6_2SC6 } from "./imports/USBLC6_2SC6"

const debugNets = {
  GND: [
    ".J6 > .pin1", ".J6 > .pin2", ".J6 > .pin3", ".J6 > .pin4",
    ".J6 > .pin13", ".J6 > .pin14", ".U3 > .pin1", ".U3 > .pin15",
    ".U4 > .pin2", ".U5 > .pin2", ".U6 > .pin2", ".R6 > .pin2", ".R7 > .pin2",
    ".C3 > .pin2", ".C4 > .pin2", ".C5 > .pin2", ".C6 > .pin2",
    ".C7 > .pin2", ".C8 > .pin2",
  ],
  DEBUG_VBUS: [".J6 > .pin15", ".J6 > .pin16", ".U4 > .pin1", ".U4 > .pin3", ".U6 > .pin5", ".C3 > .pin1", ".C8 > .pin1"],
  DEBUG_3V3: [".U4 > .pin5", ".U3 > .pin4", ".U3 > .pin16", ".U5 > .pin3", ".C4 > .pin1", ".C5 > .pin1", ".C6 > .pin1", ".R8 > .pin1"],
  CM4_GPIO_3V3: [".U5 > .pin6", ".U5 > .pin7", ".C7 > .pin1"],
  DEBUG_CC1: [".J6 > .pin6", ".R6 > .pin1"],
  DEBUG_CC2: [".J6 > .pin12", ".R7 > .pin1"],
  DEBUG_DP: [".J6 > .pin8", ".J6 > .pin10", ".U6 > .pin1", ".U6 > .pin6", ".U3 > .pin5"],
  DEBUG_DM: [".J6 > .pin7", ".J6 > .pin9", ".U6 > .pin3", ".U6 > .pin4", ".U3 > .pin6"],
  DEBUG_TX: [".U3 > .pin2", ".U5 > .pin5"],
  DEBUG_RX: [".U3 > .pin3", ".U5 > .pin4", ".R8 > .pin2"],
  DEBUG_TX_CM4: [".U5 > .pin8", ".R9 > .pin1"],
  DEBUG_RX_CM4: [".U5 > .pin1", ".R10 > .pin1"],
  CM4_UART_RX: [".R9 > .pin2"],
  CM4_UART_TX: [".R10 > .pin2"],
} as const

export function UsbDebug() {
  return (
    <schematicsheet name="USB_Debug" displayName="USB-C serial console" sheetIndex={2}>
      <TYPE_C_31_M_12 name="J6" noConnect={["pin5", "pin11"]} pcbX={-36.85} pcbY={-14} pcbRotation={270} schX={-11} schY={2} />
      <USBLC6_2SC6 name="U6" pcbX={-31.25} pcbY={-14} schX={-6} schY={2} />
      <CH340C name="U3" noConnect={["pin7", "pin8", "pin9", "pin10", "pin11", "pin12", "pin13", "pin14"]} pcbX={-25} pcbY={-17.5} pcbRotation={90} schX={0} schY={2} />
      <AP2112K_3_3TRG1 name="U4" noConnect={["pin4"]} pcbX={-34.5} pcbY={-5.5} schX={-8} schY={-5} />

      <chip
        name="U5"
        manufacturerPartNumber="TXU0202DCUR"
        pinLabels={{ pin1: "B2", pin2: "GND", pin3: "VCCA", pin4: "A2Y", pin5: "A1", pin6: "OE", pin7: "VCCB", pin8: "B1Y" }}
        pinAttributes={{
          pin1: { isInput: true },
          pin2: { requiresGround: true },
          pin3: { requiresPower: true },
          pin4: { isOutput: true },
          pin5: { isInput: true },
          pin6: { isInput: true },
          pin7: { requiresPower: true },
          pin8: { isOutput: true },
        }}
        pcbX={-24.1}
        pcbY={-2.4}
        schX={7}
        schY={2}
        footprint={
          <footprint>
            {/* TI DCU0008A land pattern. */}
            {Array.from({ length: 8 }, (_, i) => (
              <Fragment key={i}>
                <smtpad
                  portHints={[`pin${i + 1}`]}
                  shape="rect"
                  pcbX={i < 4 ? -1.55 : 1.55}
                  pcbY={i < 4 ? 0.75 - i * 0.5 : -0.75 + (i - 4) * 0.5}
                  width={0.85}
                  height={0.3}
                />
              </Fragment>
            ))}
            <courtyardrect pcbX={0} pcbY={0} width={4.2} height={2.7} />
            <silkscreencircle pcbX={-1.6} pcbY={1.35} radius={0.12} />
          </footprint>
        }
      />

      <resistor name="R6" resistance="5.1k" manufacturerPartNumber="RC0603FR-075K1L" footprint="0603" pcbX={-34.5} pcbY={-22} schX={-12} schY={-1} schRotation={270} />
      <resistor name="R7" resistance="5.1k" manufacturerPartNumber="RC0603FR-075K1L" footprint="0603" pcbX={-31.25} pcbY={-2.65} schX={-10} schY={-1} schRotation={270} />
      <resistor name="R8" resistance="47k" footprint="0603" pcbX={-28} pcbY={-8.1} schX={3.5} schY={5.5} schRotation={270} />
      <resistor name="R9" resistance="0" doNotPlace footprint="0603" pcbX={-22.6} pcbY={1.8} schX={11.5} schY={1.5} />
      <resistor name="R10" resistance="0" doNotPlace footprint="0603" pcbX={-22.6} pcbY={4.05} schX={11.5} schY={-0.5} />

      <capacitor name="C3" capacitance="2.2uF" footprint="0805" manufacturerPartNumber="GRM21BR71C225KA12L" pcbX={-38} pcbY={-6.3} schX={-11} schY={-6} schRotation={270} />
      <capacitor name="C4" capacitance="2.2uF" footprint="0805" manufacturerPartNumber="GRM21BR71C225KA12L" pcbX={-31} pcbY={-5.5} schX={-5} schY={-6} schRotation={270} />
      <CL05B104KB54PNC name="C5" pcbX={-26} pcbY={-10.1} schX={0} schY={6} schRotation={270} />
      <CL05B104KB54PNC name="C6" pcbX={-27.25} pcbY={0.1} schX={5.5} schY={5.5} schRotation={270} />
      <CL05B104KB54PNC name="C7" pcbX={-21.7} pcbY={-5.3} schX={8.5} schY={5.5} schRotation={270} />
      <CL05B104KB54PNC name="C8" pcbX={-31.05} pcbY={-10.9} schX={-6} schY={6} schRotation={270} />

      {Object.entries(debugNets).map(([net, ports]) => (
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
