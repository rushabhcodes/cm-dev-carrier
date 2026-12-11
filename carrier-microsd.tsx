import { Fragment } from "react"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { RT9742GGJ5 } from "./imports/RT9742GGJ5"
import { TF_01A } from "./imports/TF_01A"
import { TPD6E004RSER } from "./imports/TPD6E004RSER"

const sdConnections = {
  GND: [
    ".J7 > .pin6", ".J7 > .pin10", ".J7 > .pin11", ".J7 > .pin12", ".J7 > .pin13",
    ".U7 > .pin2", ".U8 > .pin4", ".C9 > .pin2", ".C10 > .pin2", ".C11 > .pin2",
  ],
  CM4_GPIO_3V3: [".U7 > .pin5", ".U8 > .pin8", ".R11 > .pin1", ".C10 > .pin1", ".C11 > .pin1"],
  SD_CARD_VDD: [".U7 > .pin1", ".J7 > .pin4", ".C9 > .pin1"],
  SD_PWR_ON: [".U7 > .pin4", ".R11 > .pin2"],
  SD_DAT2: [".J7 > .pin1", ".U8 > .pin1"],
  SD_DAT3: [".J7 > .pin2", ".U8 > .pin2"],
  SD_CMD: [".J7 > .pin3", ".U8 > .pin3"],
  SD_CLK: [".J7 > .pin5", ".U8 > .pin5"],
  SD_DAT0: [".J7 > .pin7", ".U8 > .pin6"],
  SD_DAT1: [".J7 > .pin8", ".U8 > .pin7"],
} as const

export function MicroSd() {
  return (
    <schematicsheet name="CM4_Lite_Storage" displayName="CM4 Lite microSD" sheetIndex={3}>
      <TF_01A
        name="J7"
        layer="bottom"
        noConnect={["pin9"]}
        pcbX={-32.7}
        pcbY={13}
        pcbRotation={270}
        schX={7}
        schY={0}
      />
      <RT9742GGJ5 name="U7" layer="bottom" noConnect={["pin3"]} pcbX={-22.9} pcbY={19.45} schX={-2} schY={4} />
      <TPD6E004RSER name="U8" layer="bottom" pcbX={-23.5} pcbY={12} schX={-2} schY={-1} />
      <resistor
        name="R11"
        layer="bottom"
        resistance="12k"
        footprint="0603"
        manufacturerPartNumber="RC0603FR-0712KL"
        pcbX={-22.7}
        pcbY={23}
        schX={-6}
        schY={4}
        schRotation={270}
      />
      <capacitor name="C9" layer="bottom" capacitance="10uF" footprint="0805" manufacturerPartNumber="GRM21BR71A106KE51L" pcbX={-24} pcbY={15.1} schX={2.5} schY={4} schRotation={270} />
      <CL05B104KB54PNC name="C10" layer="bottom" pcbX={-23.4} pcbY={9.2} schX={-5.8} schY={-1.5} schRotation={270} />
      <CL05B104KB54PNC name="C11" layer="bottom" pcbX={-20.1} pcbY={22} schX={-9} schY={4} schRotation={270} />

      {Object.entries(sdConnections).map(([net, pins]) => (
        <Fragment key={net}>
          {pins.map((pin) => (
            <Fragment key={pin}>
              <trace from={pin} to={`net.${net}`} />
            </Fragment>
          ))}
        </Fragment>
      ))}
    </schematicsheet>
  )
}
