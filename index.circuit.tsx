import { GpioHeader, gpioModuleNets } from "./carrier-gpio"
import { PowerDiagnostics } from "./carrier-diagnostics"
import { CarrierBuck } from "./carrier-buck"
import { PdInput } from "./carrier-pd-input"
import { UsbHostHub, UsbHostPorts } from "./carrier-usb-host"
import { UsbMode } from "./carrier-usb-mode"
import { Ethernet } from "./carrier-ethernet"
import { MicroSd } from "./carrier-microsd"
import { UsbDebug } from "./carrier-usb-debug"
import { Fragment } from "react"
import { UsbRecovery } from "./carrier-usb-recovery"
import { cm4Signals } from "./cm4-pinout"
import { WJ500V_5_08_2P } from "./imports/WJ500V_5_08_2P"

const contactNumbers = Array.from({ length: 100 }, (_, index) => index + 1)
const powerContacts = contactNumbers.filter((pin) => cm4Signals[pin - 1] === "5V_IN")

function contactY(pin: number) {
  return 9.8 - Math.floor((pin - 1) / 2) * 0.4
}

const wiredSignals: Readonly<Record<string, string>> = {
  GND: "GND",
  "5V_IN": "CM4_5V",
  "CM4_3.3V_OUT": "CM4_GPIO_3V3",
  GPIO_VREF: "CM4_GPIO_3V3",
  nRPIBOOT: "CM4_nRPIBOOT",
  Ethernet_Pair0_P: "ETH_P0_P",
  Ethernet_Pair0_N: "ETH_P0_N",
  Ethernet_Pair1_P: "ETH_P1_P",
  Ethernet_Pair1_N: "ETH_P1_N",
  Ethernet_Pair2_P: "ETH_P2_P",
  Ethernet_Pair2_N: "ETH_P2_N",
  Ethernet_Pair3_P: "ETH_P3_P",
  Ethernet_Pair3_N: "ETH_P3_N",
  Ethernet_nLED2: "ETH_LED_SPEED_N",
  Ethernet_nLED3: "ETH_LED_ACTIVITY_N",
  ...gpioModuleNets,
  Pi_nLED_Activity: "CM4_ACTIVITY_N",
  SD_CLK: "SD_CLK",
  SD_CMD: "SD_CMD",
  SD_DAT0: "SD_DAT0",
  SD_DAT1: "SD_DAT1",
  SD_DAT2: "SD_DAT2",
  SD_DAT3: "SD_DAT3",
  SD_PWR_ON: "SD_PWR_ON",
  RUN_PG: "CM4_RUN_PG",
  USB_OTG_ID: "CM4_USB_ID",
  USB_N: "CM4_USB_DM",
  USB_P: "CM4_USB_DP",
}

function Cm4Receptacle({ name, firstPin, pcbX }: {
  name: string
  firstPin: 1 | 101
  pcbX: number
}) {
  const pinLabels = Object.fromEntries(contactNumbers.map((pin) => {
    const absolutePin = firstPin + pin - 1
    return [`pin${pin}`, `${cm4Signals[absolutePin - 1].replace(".", "_")}_${absolutePin}`]
  }))

  const unusedPins = contactNumbers
    .filter((pin) => !wiredSignals[cm4Signals[firstPin + pin - 2]])
    .map((pin) => `pin${pin}`)

  // Keep ground contacts together on the schematic. The footprint retains physical pin order.
  const schematicOrder = [
    ...contactNumbers.filter((pin) => cm4Signals[firstPin + pin - 2] === "GND"),
    ...contactNumbers.filter((pin) => cm4Signals[firstPin + pin - 2] !== "GND"),
  ]

  return (
    <connector
      name={name}
      manufacturerPartNumber="DF40C-100DS-0.4V(51)"
      supplierPartNumbers={{ jlcpcb: ["C597931"] }}
      pcbX={pcbX}
      pcbY={-2.5}
      schX={firstPin === 1 ? 0 : 10}
      schWidth={firstPin === 1 ? 4.905 : 4.43}
      noConnect={unusedPins}
      schPinArrangement={{
        leftSide: { pins: schematicOrder.filter((pin) => pin % 2 === 1).map((pin) => `pin${pin}`), direction: "top-to-bottom" },
        rightSide: { pins: schematicOrder.filter((pin) => pin % 2 === 0).map((pin) => `pin${pin}`), direction: "top-to-bottom" },
      }}
      pinLabels={pinLabels}
      footprint={
        <footprint insertionDirection="from_above">
          {/* CM4IO reference CAD coordinates relative to each receptacle center. */}
          {contactNumbers.map((pin) => (
            <Fragment key={pin}>
              <smtpad
                portHints={[`pin${pin}`]}
                pcbX={pin % 2 === 1 ? -1.54 : 1.54}
                pcbY={contactY(pin)}
                shape="rect"
                width={0.7}
                height={0.2}
              />
            </Fragment>
          ))}
          <courtyardrect pcbX={0} pcbY={0} width={3.78} height={22.8} />
          <silkscreencircle pcbX={-2.35} pcbY={9.8} radius={0.14} />
        </footprint>
      }
    />
  )
}

function ModuleConnections({ name, firstPin }: { name: string; firstPin: 1 | 101 }) {
  return contactNumbers.flatMap((pin) => {
    const signal = cm4Signals[firstPin + pin - 2]
    const manualGroundEscape = firstPin === 101 && (pin === 50 || pin === 74)
    const net = signal === "5V_IN" || manualGroundEscape ? undefined : wiredSignals[signal]
    return net ? [
      <Fragment key={pin}>
        <trace from={`.${name} > .pin${pin}`} to={`net.${net}`} />
      </Fragment>,
    ] : []
  })
}

export default function Carrier() {
  return (
    <board width={85} height={86} layers={4} pcbStyle={{ viaPadDiameter: 0.55, viaHoleDiameter: 0.3 }}>
      <net name="CM4_5V" nominalTraceWidth={0.25} />
      <net name="GND" routingPhaseIndex={1} />
      <net name="SD_CLK" routingPhaseIndex={0} />
      <net name="SD_CMD" routingPhaseIndex={0} />
      <net name="SD_DAT0" routingPhaseIndex={0} />
      <net name="SD_DAT1" routingPhaseIndex={0} />
      <net name="SD_DAT2" routingPhaseIndex={0} />
      <net name="SD_DAT3" routingPhaseIndex={0} />
      <net name="CM4_GPIO_3V3" />
      <net name="CM4_nRPIBOOT" />

      <schematicsheet name="CM4" displayName="CM4 connectors and power distribution" sheetIndex={0}>
        <Cm4Receptacle name="J1" firstPin={1} pcbX={-16.96} />
        <ModuleConnections name="J1" firstPin={1} />
        <WJ500V_5_08_2P
          name="J3"
          doNotPlace
          pcbX={-33}
          pcbY={25}
          schX={-9}
          schY={4}
          pinLabels={{ pin1: "BENCH_5V", pin2: "GND" }}
          schPinArrangement={{ topSide: ["pin1"], bottomSide: ["pin2"] }}
        />
        <connector
          name="J4"
          manufacturerPartNumber="61300211121"
          footprint="pinrow2_p2.54mm"
          pinLabels={{ pin1: "nRPIBOOT", pin2: "GND" }}
          pcbX={-10}
          pcbY={-30}
          schX={-9}
          schY={-3}
          schPinArrangement={{ topSide: ["pin1"], bottomSide: ["pin2"] }}
        />
        <testpoint
          name="TP1"
          doNotPlace
          footprintVariant="pad"
          padShape="rect"
          width={1.8}
          height={2.8}
          pcbX={-22}
          pcbY={-8.9}
          schX={-6}
          schY={4}
        />
        <trace from=".J3 > .pin1" to="net.BENCH_5V" />
        <trace from=".TP1 > .pin1" to="net.CM4_5V" />
        {/* Parallel branches meet the exposed copper bar at TP1. */}
        {powerContacts.map((pin) => (
          <Fragment key={pin}>
            <trace
              name={`CM4_POWER_CONTACT_${pin}`}
              from={`.J1 > .pin${pin}`}
              to=".TP1 > .pin1"
              thickness={0.2}
              pcbPath={[{ x: -4.3, y: contactY(pin) }]}
            />
          </Fragment>
        ))}
        <trace from=".J3 > .pin2" to="net.GND" />
        <trace from=".J4 > .pin1" to="net.CM4_nRPIBOOT" />
        <trace from=".J4 > .pin2" to="net.GND" />
        <Cm4Receptacle name="J2" firstPin={101} pcbX={16.96} />
        <ModuleConnections name="J2" firstPin={101} />
        <trace
          name="CM4_J2_GROUND_ESCAPE_50"
          from=".J2 > .pin50"
          to=".J2 > .pin56"
          thickness={0.15}
          pcbPath={[{ x: 2.5, y: 0.2 }, { x: 2.5, y: -1 }]}
        />
        <trace
          name="CM4_J2_GROUND_ESCAPE_74"
          from=".J2 > .pin74"
          to=".J2 > .pin80"
          thickness={0.15}
          pcbPath={[{ x: 2.5, y: -4.6 }, { x: 2.5, y: -5.8 }]}
        />
      </schematicsheet>

      <UsbRecovery />
      <UsbDebug />
      <UsbMode />
      <MicroSd />
      <Ethernet />
      <UsbHostHub />
      <UsbHostPorts />
      <PdInput />
      <CarrierBuck />
      <GpioHeader />
      <PowerDiagnostics />

      {/* Symmetric fanout leaves room for standard through-vias on both ends of the pair. */}
      <trace
        name="CM4_USB_DM_ROUTE"
        from=".J2 > .pin3"
        to=".U1 > .pin7"
        thickness={0.18}
        pcbPath={[
          { x: -2.05, y: 9.4 },
          { x: -2.24, y: 9.59 },
          { x: -2.56, y: 9.59, via: true, fromLayer: "top", toLayer: "bottom" },
          { x: -2.16, y: 9.59 },
          { x: -1.97, y: 9.4 },
          { x: 5.3, y: 9.4 },
          { x: 5.492, y: 9.592 },
          { x: 6.34, y: 9.592, via: true, fromLayer: "bottom", toLayer: "top" },
          { x: 6.79, y: 9.592 },
          { x: 6.93, y: 9.452 },
        ]}
      />
      <trace
        name="CM4_USB_DP_ROUTE"
        from=".J2 > .pin5"
        to=".U1 > .pin8"
        thickness={0.18}
        pcbPath={[
          { x: -2.05, y: 9 },
          { x: -2.24, y: 8.81 },
          { x: -2.56, y: 8.81, via: true, fromLayer: "top", toLayer: "bottom" },
          { x: -2.16, y: 8.81 },
          { x: -1.97, y: 9 },
          { x: 5.3, y: 9 },
          { x: 5.488, y: 8.812 },
          { x: 6.34, y: 8.812, via: true, fromLayer: "bottom", toLayer: "top" },
          { x: 6.79, y: 8.812 },
          { x: 6.93, y: 8.952 },
        ]}
      />
      <via name="CM4_USB_MODULE_RETURN" pcbX={13.5} pcbY={6.7} fromLayer="top" toLayer="bottom" connectsTo="net.GND" />
      <via name="CM4_USB_SWITCH_RETURN" pcbX={22.5} pcbY={7.96} fromLayer="top" toLayer="bottom" connectsTo="net.GND" />

      <hole pcbX={-16.5} pcbY={24} diameter={2.7} />
      <hole pcbX={16.5} pcbY={24} diameter={2.7} />
      <hole pcbX={-16.5} pcbY={-24} diameter={2.7} />
      <hole pcbX={16.5} pcbY={-24} diameter={2.7} />
      <copperpour connectsTo="net.GND" layer="inner1" clearance={0.27} boardEdgeMargin={0.35} />
      <copperpour connectsTo="net.GND" layer="inner2" clearance={0.27} boardEdgeMargin={0.35} />
      <silkscreenrect pcbX={0} pcbY={0} width={40} height={55} />
    </board>
  )
}
