import { Fragment } from "react"
import { AO3400A } from "./imports/AO3400A"
import { PESD24VS1UL_315 } from "./imports/PESD24VS1UL_315"
import { SMBJ20A } from "./imports/SMBJ20A"
import { STUSB4500QTR } from "./imports/STUSB4500QTR"
import { TPS259474LRPWR } from "./imports/TPS259474LRPWR"
import { TYPE_C_31_M_12 } from "./imports/TYPE_C_31_M_12"

type PassivePlacement = {
  name: string
  value: string
  footprint: "0603" | "1206" | "1210"
  x: number
  y: number
  schX: number
  schY: number
  manufacturerPartNumber?: string
  jlcpcb?: string
}

const resistors: readonly PassivePlacement[] = [
  { name: "R31", value: "1k", footprint: "1206", x: -31.0, y: -33, schX: -14, schY: 5 },
  { name: "R32", value: "1k", footprint: "1206", x: -22.8, y: -36.7, schX: -8, schY: 5 },
  { name: "R33", value: "10k", footprint: "0603", x: -29.2, y: -28.8, schX: -12, schY: -6 },
  { name: "R34", value: "100k", footprint: "0603", x: -28.2, y: -25.3, schX: -5, schY: 5 },
  { name: "R35", value: "56k", footprint: "0603", x: -24.8, y: -25.3, schX: -5, schY: 2 },
  { name: "R36", value: "133k", footprint: "0603", x: -28, y: -25.8, schX: -2, schY: 5 },
  { name: "R37", value: "33k", footprint: "0603", x: -24.7, y: -25.8, schX: -2, schY: 2 },
  { name: "R38", value: "100k", footprint: "0603", x: -21.7, y: -28.4, schX: 7.5, schY: 3.5 },
  { name: "R39", value: "10k", footprint: "0603", x: -18.6, y: -28.4, schX: 7.5, schY: 1.8 },
  { name: "R40", manufacturerPartNumber: "CR0603F130KP05Z", jlcpcb: "C881159", value: "130k", footprint: "0603", x: -14.5, y: -33.3, schX: 6, schY: 5 },
  { name: "R41", value: "10k", footprint: "0603", x: -10.9, y: -33.3, schX: 6, schY: 2 },
  { name: "R42", value: "100k", footprint: "0603", x: -15.5, y: -36.2, schX: 12, schY: 6 },
  { name: "R43", value: "10k", footprint: "0603", x: -12.3, y: -36.2, schX: 12, schY: 3 },
  { name: "R44", manufacturerPartNumber: "RTT031271FTP", jlcpcb: "C103265", value: "1.27k", footprint: "0603", x: -16.6, y: -30.85, schX: 13, schY: -5 },
]

const capacitors: readonly (PassivePlacement & { rating: string })[] = [
  { name: "C34", value: "4.7uF", rating: "50V", footprint: "1210", x: -35, y: -26, schX: -17, schY: 5 },
  { name: "C35", value: "1uF", rating: "50V", footprint: "0603", x: -32.2, y: -30.3, schX: -17, schY: 2 },
  { name: "C36", value: "1uF", rating: "16V", footprint: "0603", x: -29.6, y: -37.2, schX: -12, schY: 5 },
  { name: "C37", value: "1uF", rating: "16V", footprint: "0603", x: -25.8, y: -37.2, schX: -10, schY: 5 },
  { name: "C38", value: "100nF", rating: "50V", footprint: "0603", x: -23, y: -34.4, schX: 6, schY: -5 },
  { name: "C39", value: "1uF", rating: "50V", footprint: "0603", x: -18.4, y: -34.6, schX: 16, schY: 3 },
  { name: "C40", manufacturerPartNumber: "CC0603KRX7R9BB332", jlcpcb: "C107088", value: "3.3nF", rating: "50V", footprint: "0603", x: -20, y: -35.4, schX: 8.5, schY: -5 },
  { name: "C41", value: "1nF", rating: "50V", footprint: "0603", x: -23.8, y: -32.1, schX: 11, schY: -5 },
]

const powerNets = {
  PD_CC1: [".J12 > .pin6", ".U22 > .pin1", ".U22 > .pin2", ".D1 > .pin1"],
  PD_CC2: [".J12 > .pin12", ".U22 > .pin4", ".U22 > .pin5", ".D2 > .pin1"],
  PD_VBUS_RAW: [
    ".J12 > .pin15", ".J12 > .pin16", ".D3 > .pin1", ".U22 > .pin24", ".U23 > .pin5",
    ".C34 > .pin1", ".C35 > .pin1", ".C38 > .pin1",
    ...[31, 34, 36, 38, 40].map((n) => `.R${n} > .pin1`),
  ],
  PD_VBUS_SENSE: [".R31 > .pin2", ".U22 > .pin18"],
  PD_DISCHARGE: [".R32 > .pin2", ".U22 > .pin9"],
  PD_RESET: [".R33 > .pin1", ".U22 > .pin6", ".J13 > .pin4"],
  PD_VREG_1V2: [".C36 > .pin1", ".U22 > .pin21"],
  PD_VREG_2V7: [".C37 > .pin1", ".U22 > .pin23"],
  PD_I2C_SCL: [".U22 > .pin7", ".J13 > .pin2"],
  PD_I2C_SDA: [".U22 > .pin8", ".J13 > .pin3"],
  PD_SINK_ENABLE_N: [".U22 > .pin16", ".R34 > .pin2", ".R35 > .pin1", ".Q3 > .pin1"],
  PD_PDO3_N: [".U22 > .pin14", ".R36 > .pin2", ".R37 > .pin1", ".Q4 > .pin1"],
  PD_EFUSE_EN: [".U23 > .pin1", ".Q3 > .pin3", ".Q4 > .pin3", ".R38 > .pin2", ".R39 > .pin1"],
  PD_OVLO: [".U23 > .pin2", ".R40 > .pin2", ".R41 > .pin1"],
  PD_EFUSE_PG: [".U23 > .pin3", ".J13 > .pin5"],
  PD_PGTH: [".U23 > .pin4", ".R42 > .pin2", ".R43 > .pin1"],
  PD_15V_PROTECTED: [".U23 > .pin6", ".C39 > .pin1", ".R32 > .pin1", ".R42 > .pin1", ".TP2 > .pin1"],
  PD_DVDT: [".U23 > .pin7", ".C40 > .pin1"],
  PD_ILM: [".U23 > .pin9", ".R44 > .pin1"],
  PD_ITIMER: [".U23 > .pin10", ".C41 > .pin1"],
  GND: [
    ...[1, 2, 3, 4, 13, 14].map((n) => `.J12 > .pin${n}`),
    ...[10, 12, 13, 22, 25].map((n) => `.U22 > .pin${n}`),
    ...[33, 35, 37, 39, 41, 43, 44].map((n) => `.R${n} > .pin2`),
    ...capacitors.map(({ name }) => `.${name} > .pin2`),
    ".J13 > .pin1", ".U23 > .pin8", ".Q3 > .pin2", ".Q4 > .pin2",
    ".D1 > .pin2", ".D2 > .pin2", ".D3 > .pin2",
  ],
}

export function PdInput() {
  return (
    <schematicsheet name="Carrier_PD_Input" displayName="USB-C PD input and eFuse" sheetIndex={8} sheetSize="ANSI_B">
      <TYPE_C_31_M_12
        name="J12" pcbX={-36.85} pcbY={-34} pcbRotation={270} schX={-16} schY={-1}
        noConnect={["pin5", "pin7", "pin8", "pin9", "pin10", "pin11"]}
      />
      <STUSB4500QTR
        name="U22" pcbX={-28} pcbY={-33.5} schX={-11} schY={0}
        noConnect={["pin3", "pin11", "pin15", "pin17", "pin19", "pin20"]}
      />
      <TPS259474LRPWR
        name="U23" pcbX={-19.7} pcbY={-31.6} schX={10} schY={0}
        pinLabels={{ pin1: "UVLO", pin2: "OVLO", pin3: "PG", pin4: "PGTH", pin5: "IN", pin6: "OUT", pin7: "DVDT", pin8: "GND", pin9: "ILM", pin10: "ITIMER" }}
      />
      {/* A released open-drain output enables its MOSFET to pull eFuse EN low. */}
      <AO3400A name="Q3" pcbX={-25.4} pcbY={-28} schX={-5} schY={-2} />
      <AO3400A name="Q4" layer="bottom" pcbX={-26} pcbY={-22.7} schX={-2} schY={-2} />
      <PESD24VS1UL_315 name="D1" pcbX={-32.2} pcbY={-34} schX={-19} schY={-3} />
      <PESD24VS1UL_315 name="D2" pcbX={-32.2} pcbY={-35.8} schX={-19} schY={-5.5} />
      <SMBJ20A name="D3" pcbX={-35.3} pcbY={-25.4} schX={-19} schY={5} />
      <connector
        name="J13" doNotPlace footprint="pinrow5_p2.54mm" pcbX={-26.5} pcbY={-40.3} schX={-8} schY={-6}
        pinLabels={{ pin1: "GND", pin2: "SCL", pin3: "SDA", pin4: "RESET", pin5: "PG" }}
      />
      <testpoint name="TP2" doNotPlace footprintVariant="pad" pcbX={-12.6} pcbY={-28.1} schX={16} schY={0} />
      {resistors.map(({ name, value, footprint, x, y, schX, schY, manufacturerPartNumber, jlcpcb }) => (
        <Fragment key={name}>
          <resistor name={name} manufacturerPartNumber={manufacturerPartNumber} supplierPartNumbers={jlcpcb ? { jlcpcb: [jlcpcb] } : undefined} resistance={value} tolerance="1%" layer={name === "R31" || name === "R32" || name === "R36" || name === "R37" || name === "R42" || name === "R43" ? "bottom" : "top"} footprint={footprint} pcbX={x} pcbY={y} schX={schX} schY={schY} schRotation={270} />
        </Fragment>
      ))}
      {capacitors.map(({ name, value, rating, footprint, x, y, schX, schY, manufacturerPartNumber, jlcpcb }) => (
        <Fragment key={name}>
          <capacitor name={name} manufacturerPartNumber={manufacturerPartNumber} supplierPartNumbers={jlcpcb ? { jlcpcb: [jlcpcb] } : undefined} capacitance={value} layer={name === "C34" || name === "C39" ? "bottom" : "top"} maxVoltageRating={rating} footprint={footprint} pcbX={x} pcbY={y} schX={schX} schY={schY} schRotation={270} />
        </Fragment>
      ))}
      {Object.entries(powerNets).map(([net, pins]) => (
        <Fragment key={net}>
          {pins.map((pin) => (
            <Fragment key={pin}><trace from={pin} to={`net.${net}`} /></Fragment>
          ))}
        </Fragment>
      ))}
    </schematicsheet>
  )
}
