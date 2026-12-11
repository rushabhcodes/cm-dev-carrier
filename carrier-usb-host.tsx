import { Fragment } from "react"
import { A_3TJ424000NYFBC } from "./imports/A_3TJ424000NYFBC"
import { A_676430910 } from "./imports/A_676430910"
import { AP2112K_3_3TRG1 } from "./imports/AP2112K_3_3TRG1"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { RYHV10V150UF6_5 } from "./imports/RYHV10V150UF6_5"
import { TPS2553DBVR } from "./imports/TPS2553DBVR"
import { TPS3840PL30DBVR } from "./imports/TPS3840PL30DBVR"
import { USB2512BI_AEZG } from "./imports/USB2512BI_AEZG"
import { USBLC6_2SC6 } from "./imports/USBLC6_2SC6"

function NetConnections({ nets }: { nets: Readonly<Record<string, readonly string[]>> }) {
  return Object.entries(nets).map(([net, pins]) => (
    <Fragment key={net}>
      {pins.map((pin) => <Fragment key={pin}><trace from={pin} to={`net.${net}`} /></Fragment>)}
    </Fragment>
  ))
}

const hubBypass = [
  { name: "C20", pcbX: 1, pcbY: 23.5 },
  { name: "C21", pcbX: 4.9, pcbY: 22 },
  { name: "C22", pcbX: 4.9, pcbY: 17 },
  { name: "C23", pcbX: 2, pcbY: 14.6 },
  { name: "C24", pcbX: -1.5, pcbY: 14.6 },
  { name: "C25", pcbX: -5, pcbY: 15.8 },
  { name: "C32", pcbX: 25.5, pcbY: 16.9 },
  { name: "C33", pcbX: 25, pcbY: 12 },
]

export function UsbHostHub() {
  return (
    <schematicsheet name="CM4_USB_Hub" displayName="CM4 USB 2.0 host hub" sheetIndex={6} sheetSize="ANSI_B">
      <USB2512BI_AEZG
        name="U11"
        noConnect={["pin6", "pin7", "pin8", "pin9", "pin11", "pin14", "pin18", "pin19", "pin20", "pin21", "pin34"]}
        layer="bottom"
        pcbX={0}
        pcbY={19}
        schX={0}
        schY={0}
      />
      <AP2112K_3_3TRG1 name="U12" layer="bottom" pcbX={10} pcbY={18} schX={-13} schY={5} noConnect={["pin4"]} />
      <TPS3840PL30DBVR
        name="U15" schWidth={1.77} layer="bottom" pcbX={22} pcbY={12} schX={-13} schY={-1} noConnect={["pin5"]}
        pinLabels={{ pin1: "N_RESET", pin2: "VDD", pin3: "GND", pin4: "N_MR", pin5: "CT" }}
      />
      <chip
        name="U21" manufacturerPartNumber="SN74LVC1G08DBVR" footprint="sot23_5" layer="bottom"
        pinLabels={{ pin1: "A", pin2: "B", pin3: "GND", pin4: "Y", pin5: "VCC" }}
        pinAttributes={{ pin1: { isInput: true }, pin2: { isInput: true }, pin3: { requiresGround: true }, pin4: { isOutput: true }, pin5: { requiresPower: true } }}
        pcbX={22} pcbY={16.9} schX={-13} schY={-6}
      />
      <A_3TJ424000NYFBC name="Y1" loadCapacitance="12pF" layer="bottom" pcbX={-6.4} pcbY={20} schX={8} schY={5} />
      {/* Initial clock loading assumes about 4 pF stray capacitance per node. */}
      <capacitor schOrientation="vertical" name="C16" capacitance="20pF" footprint="0402" layer="bottom" pcbX={-5} pcbY={22.7} schX={6} schY={3} />
      <capacitor schOrientation="vertical" name="C17" capacitance="20pF" footprint="0402" layer="bottom" pcbX={-7.3} pcbY={22.7} schX={10} schY={3} />
      <capacitor schOrientation="vertical" name="C18" capacitance="4.7uF" footprint="0805" layer="bottom" pcbX={14} pcbY={17.2} schX={-17} schY={5} />
      <capacitor schOrientation="vertical" name="C19" capacitance="4.7uF" footprint="0805" layer="bottom" pcbX={6} pcbY={19.5} schX={-9} schY={5} />
      {hubBypass.map(({ name, pcbX, pcbY }, index) => (
        <Fragment key={name}>
          <CL05B104KB54PNC schOrientation="vertical" name={name} layer="bottom" pcbX={pcbX} pcbY={pcbY} schX={7 + (index % 4) * 3} schY={-5 - Math.floor(index / 4) * 3.2} />
        </Fragment>
      ))}
      <resistor name="R17" resistance="12k" footprint="0402" manufacturerPartNumber="RC0402FR-0712KL" layer="bottom" pcbX={-5.2} pcbY={17.4} schX={8} schY={0} />
      <resistor name="R18" resistance="47k" footprint="0402" layer="bottom" pcbX={5.8} pcbY={24.5} schX={7} schY={-2} />
      <resistor name="R19" resistance="47k" footprint="0402" layer="bottom" pcbX={8} pcbY={22.1} schX={10} schY={-2} />
      <resistor name="R20" resistance="47k" footprint="0402" layer="bottom" pcbX={3.3} pcbY={24.6} schX={13} schY={-2} />
      <resistor name="R21" resistance="47k" footprint="0402" layer="bottom" pcbX={0.9} pcbY={25.3} schX={16} schY={-2} />
      <resistor name="R22" resistance="100k" footprint="0402" layer="bottom" pcbX={25.2} pcbY={19.2} schX={-9} schY={-6} />
      <NetConnections nets={{
        SYS_5V: [".U12 > .pin1", ".U12 > .pin3", ".C18 > .pin1"],
        HOST_3V3: [
          ".U12 > .pin5", ".U15 > .pin2", ".U15 > .pin4", ".U21 > .pin5", ".C19 > .pin1",
          ".U11 > .pin5", ".U11 > .pin10", ".U11 > .pin15", ".U11 > .pin23",
          ".U11 > .pin27", ".U11 > .pin29", ".U11 > .pin36",
          ...hubBypass.map(({ name }) => `.${name} > .pin1`),
        ],
        GND: [
          ".U12 > .pin2", ".U15 > .pin3", ".U21 > .pin3", ".U11 > .pin37",
          ".Y1 > .pin2", ".Y1 > .pin4",
          ".C16 > .pin2", ".C17 > .pin2", ".C18 > .pin2", ".C19 > .pin2",
          ...hubBypass.map(({ name }) => `.${name} > .pin2`),
          ...[17, 18, 19, 20, 21, 22].map((number) => `.R${number} > .pin2`),
        ],
        USB_HOST_ACTIVE: [".U21 > .pin1", ".R22 > .pin1"],
        HOST_POWER_OK: [".U15 > .pin1", ".U21 > .pin2"],
        HUB_RESET_N: [".U21 > .pin4", ".U11 > .pin26"],
        HUB_RBIAS: [".U11 > .pin35", ".R17 > .pin1"],
        HUB_CFG0: [".U11 > .pin24", ".R18 > .pin1"],
        HUB_CFG1: [".U11 > .pin25", ".R19 > .pin1"],
        HUB_NON_REM0: [".U11 > .pin28", ".R20 > .pin1"],
        HUB_NON_REM1: [".U11 > .pin22", ".R21 > .pin1"],
        HUB_XTAL_IN: [".U11 > .pin33", ".Y1 > .pin1", ".C16 > .pin1"],
        HUB_XTAL_OUT: [".U11 > .pin32", ".Y1 > .pin3", ".C17 > .pin1"],
        HOST_UP_DP: [".U11 > .pin31"],
        HOST_UP_DM: [".U11 > .pin30"],
        HOST_PORT1_DP: [".U11 > .pin2"],
        HOST_PORT1_DM: [".U11 > .pin1"],
        HOST_PORT2_DP: [".U11 > .pin4"],
        HOST_PORT2_DM: [".U11 > .pin3"],
        HOST_PORT1_EN: [".U11 > .pin12"],
        HOST_PORT2_EN: [".U11 > .pin16"],
        HOST_PORT1_FAULT_N: [".U11 > .pin13"],
        HOST_PORT2_FAULT_N: [".U11 > .pin17"],
      }} />
    </schematicsheet>
  )
}

function HostPort({ port, pcbX, schY }: { port: 1 | 2; pcbX: number; schY: number }) {
  const connector = `J${9 + port}`
  const powerSwitch = `U${12 + port}`
  const clamp = `U${18 + port}`
  const inputCap = `C${24 + 2 * port}`
  const bypassCap = `C${25 + 2 * port}`
  const bulkCap = `C${29 + port}`
  const limit = `R${20 + 3 * port}`
  const enable = `R${21 + 3 * port}`
  const fault = `R${22 + 3 * port}`
  const prefix = `HOST_PORT${port}`

  return (
    <>
      <A_676430910 name={connector} pcbX={pcbX} pcbY={31.2} pcbRotation={180} schX={10} schY={schY} />
      <TPS2553DBVR name={powerSwitch} layer="bottom" pcbX={pcbX + 1} pcbY={34} schX={-7} schY={schY} />
      <USBLC6_2SC6 name={clamp} layer="bottom" pcbX={pcbX} pcbY={25.9} schX={4} schY={schY} />
      <CL05B104KB54PNC schOrientation="vertical" name={inputCap} layer="bottom" pcbX={pcbX} pcbY={36.9} schX={-12} schY={schY + 2} />
      <CL05B104KB54PNC schOrientation="vertical" name={bypassCap} layer="bottom" pcbX={pcbX + 3.3} pcbY={26.6} schX={-2.5} schY={schY + 2} />
      <RYHV10V150UF6_5
        name={bulkCap} schRotation={270} layer="bottom" pcbX={pcbX + 10} pcbY={38.5} schX={0.5} schY={schY + 2}
      />
      <resistor
        name={limit} resistance="43.2k" footprint="0402" manufacturerPartNumber="RC0402FR-0743K2L"
        layer="bottom" pcbX={pcbX + 3} pcbY={36.8} schX={-4.8} schY={schY - 2.6}
      />
      <resistor name={enable} resistance="10k" footprint="0402" layer="bottom" pcbX={pcbX - 3.5} pcbY={37.1} schX={-12} schY={schY - 2} />
      <resistor name={fault} schRotation={270} resistance="10k" footprint="0402" layer="bottom" pcbX={pcbX - 3.5} pcbY={35.0} schX={-4} schY={schY - 2} />
      <NetConnections nets={{
        SYS_5V: [`.${powerSwitch} > .pin1`, `.${inputCap} > .pin1`],
        HOST_3V3: [`.${fault} > .pin1`],
        GND: [
          `.${connector} > .pin4`, `.${connector} > .pin5`, `.${connector} > .pin6`,
          `.${powerSwitch} > .pin2`, `.${clamp} > .pin2`, `.${inputCap} > .pin2`,
          `.${bypassCap} > .pin2`, `.${bulkCap} > .pin2`, `.${limit} > .pin2`, `.${enable} > .pin2`,
        ],
        [`${prefix}_DP`]: [`.${connector} > .pin3`, `.${clamp} > .pin1`, `.${clamp} > .pin6`],
        [`${prefix}_DM`]: [`.${connector} > .pin2`, `.${clamp} > .pin3`, `.${clamp} > .pin4`],
        [`${prefix}_VBUS`]: [`.${powerSwitch} > .pin6`, `.${clamp} > .pin5`, `.${connector} > .pin1`, `.${bulkCap} > .pin1`, `.${bypassCap} > .pin1`],
        [`${prefix}_ILIM`]: [`.${powerSwitch} > .pin5`, `.${limit} > .pin1`],
        [`${prefix}_EN`]: [`.${powerSwitch} > .pin3`, `.${enable} > .pin1`],
        [`${prefix}_FAULT_N`]: [`.${powerSwitch} > .pin4`, `.${fault} > .pin2`],
      }} />
    </>
  )
}

export function UsbHostPorts() {
  return (
    <schematicsheet name="CM4_USB_Host_Ports" displayName="CM4 downstream USB ports" sheetIndex={7}>
      <HostPort port={1} pcbX={-13} schY={4} />
      <HostPort port={2} pcbX={9} schY={-4} />
    </schematicsheet>
  )
}
