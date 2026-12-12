import { CarrierSystem } from "./carrier-system"
import { GpioHeader, gpioModuleNets } from "./carrier-gpio"
import { PowerDiagnostics } from "./carrier-diagnostics"
import { CarrierBuck } from "./carrier-buck"
import { PdInput } from "./carrier-pd-input"
import { UsbHostPort } from "./carrier-usb-host"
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
    const manualGroundEscape = firstPin === 101 && [8, 50, 67, 74].includes(pin)
    const net = signal === "5V_IN" || manualGroundEscape ? undefined : wiredSignals[signal]
    return net ? [
      <Fragment key={pin}>
        <trace from={`.${name} > .pin${pin}`} to={`net.${net}`} />
      </Fragment>,
    ] : []
  })
}

// Each batch groups GPIO connections whose direct endpoint spans do not cross.
const gpioRoutingGroups = [
  { phase: 3, signals: ["GPIO10", "GPIO11", "GPIO14", "GPIO18", "GPIO19", "GPIO22", "GPIO6", "GPIO9", "ID_SD"] },
  { phase: 4, signals: ["GPIO12", "GPIO16", "GPIO17", "GPIO2", "GPIO20", "GPIO21", "GPIO27", "GPIO4", "GPIO8"] },
  { phase: 6, signals: ["GPIO13", "GPIO15", "GPIO23", "GPIO25", "GPIO26", "GPIO3", "GPIO5", "GPIO7", "ID_SC"] },
  { phase: 13, signals: ["GPIO24"] },
] as const

export default function Carrier() {
  return (
    <board
      routeRemaining
      layers={4}
      pcbStyle={{ viaPadDiameter: 0.55, viaHoleDiameter: 0.3 }}
      outline={[
        { x: -42.5, y: -43 },
        { x: 42.5, y: -43 },
        { x: 42.5, y: 43 },
        { x: -48.5, y: 43 },
        { x: -48.5, y: -9.5 },
        { x: -42.5, y: -9.5 },
      ]}
    >
      <CarrierSystem />
      <net name="CM4_5V" routingPhaseIndex={8} nominalTraceWidth={0.25} />
      <net name="GND" routingPhaseIndex={0} />
      <net name="ETH_P0_P" routingPhaseIndex={5} />
      <net name="ETH_P0_N" routingPhaseIndex={5} />
      <net name="ETH_P1_P" routingPhaseIndex={5} />
      <net name="ETH_P1_N" routingPhaseIndex={5} />
      <net name="ETH_P2_P" routingPhaseIndex={5} />
      <net name="ETH_P2_N" routingPhaseIndex={5} />
      <net name="ETH_P3_P" routingPhaseIndex={5} />
      <net name="ETH_P3_N" routingPhaseIndex={5} />
      <net name="CM4_USB_DP" routingPhaseIndex={5} />
      <net name="CM4_USB_DM" routingPhaseIndex={5} />
      <net name="USB_HOST_DP" routingPhaseIndex={5} />
      <net name="USB_HOST_DM" routingPhaseIndex={5} />
      <net name="RECOVERY_DP" routingPhaseIndex={5} />
      <net name="RECOVERY_DM" routingPhaseIndex={5} />
      <net name="DEBUG_DP" routingPhaseIndex={5} />
      <net name="DEBUG_DM" routingPhaseIndex={5} />
      <net name="PD_VBUS_RAW" routingPhaseIndex={7} />
      <net name="SD_CARD_VDD" routingPhaseIndex={9} />
      <net name="RECOVERY_VBUS" routingPhaseIndex={9} />
      <net name="USB_HOST_VBUS" routingPhaseIndex={9} />
      <net name="DEBUG_VBUS" routingPhaseIndex={9} />
      <net name="DEBUG_3V3" routingPhaseIndex={9} />
      {gpioRoutingGroups.map(({ signals, phase }) =>
        signals.map((signal) => (
          <Fragment key={signal}>
            <net name={gpioModuleNets[signal]} routingPhaseIndex={phase} />
          </Fragment>
        ))
      )}
      <net name="SD_CLK" routingPhaseIndex={1} />
      <net name="SD_CMD" routingPhaseIndex={1} />
      <net name="SD_DAT0" routingPhaseIndex={1} />
      <net name="SD_DAT1" routingPhaseIndex={1} />
      <net name="SD_DAT2" routingPhaseIndex={1} />
      <net name="SD_DAT3" routingPhaseIndex={1} />
      <net name="CM4_GPIO_3V3" routingPhaseIndex={8} />
      <net name="PD_CC1" routingPhaseIndex={10} />
      <net name="PD_CC2" routingPhaseIndex={10} />
      <net name="PD_VBUS_SENSE" routingPhaseIndex={10} />
      <net name="PD_DISCHARGE" routingPhaseIndex={10} />
      <net name="PD_RESET" routingPhaseIndex={10} />
      <net name="PD_VREG_1V2" routingPhaseIndex={10} />
      <net name="PD_VREG_2V7" routingPhaseIndex={10} />
      <net name="PD_I2C_SCL" routingPhaseIndex={10} />
      <net name="PD_I2C_SDA" routingPhaseIndex={10} />
      <net name="PD_SINK_ENABLE_N" routingPhaseIndex={10} />
      <net name="PD_PDO3_N" routingPhaseIndex={10} />
      <net name="PD_EFUSE_EN" routingPhaseIndex={10} />
      <net name="PD_OVLO" routingPhaseIndex={10} />
      <net name="PD_EFUSE_PG" routingPhaseIndex={10} />
      <net name="PD_PGTH" routingPhaseIndex={10} />
      <net name="PD_DVDT" routingPhaseIndex={10} />
      <net name="PD_ILM" routingPhaseIndex={10} />
      <net name="PD_ITIMER" routingPhaseIndex={10} />
      <net name="BUCK_FB" routingPhaseIndex={10} />
      <net name="BUCK_FEED_FORWARD" routingPhaseIndex={10} />
      <net name="CM4_USB_ID" routingPhaseIndex={11} />
      <net name="RECOVERY_CC1" routingPhaseIndex={11} />
      <net name="RECOVERY_CC2" routingPhaseIndex={11} />
      <net name="RECOVERY_VBUS_ABSENT" routingPhaseIndex={11} />
      <net name="USB_MUX_DISABLE" routingPhaseIndex={11} />
      <net name="USB_HOST_MODE" routingPhaseIndex={11} />
      <net name="RECOVERY_SENSE" routingPhaseIndex={11} />
      <net name="DEBUG_CC1" routingPhaseIndex={11} />
      <net name="DEBUG_CC2" routingPhaseIndex={11} />
      <net name="DEBUG_TX" routingPhaseIndex={11} />
      <net name="DEBUG_RX" routingPhaseIndex={11} />
      <net name="DEBUG_TX_CM4" routingPhaseIndex={11} />
      <net name="DEBUG_RX_CM4" routingPhaseIndex={11} />
      <net name="USB_RECOVERY_MODE" routingPhaseIndex={11} />
      <net name="RECOVERY_VBUS_PRESENT" routingPhaseIndex={11} />
      <net name="USB_HOST_ACTIVE" routingPhaseIndex={11} />
      <net name="USB_RECOVERY_ACTIVE" routingPhaseIndex={11} />
      <net name="USB_ID_DRIVE" routingPhaseIndex={11} />
      <net name="USB_HOST_ILIM" routingPhaseIndex={11} />
      <net name="CM4_nRPIBOOT" routingPhaseIndex={12} />
      <net name="ETH_LED_ACTIVITY_N" routingPhaseIndex={12} />
      <net name="ETH_LED_SPEED_N" routingPhaseIndex={12} />
      <net name="CM4_ACTIVITY_N" routingPhaseIndex={12} />
      <net name="SD_PWR_ON" routingPhaseIndex={12} />
      <net name="CM4_RUN_PG" routingPhaseIndex={12} />
      <net name="ETH_PHY_CT" routingPhaseIndex={12} />
      <net name="ETH_GREEN_K" routingPhaseIndex={12} />
      <net name="ETH_YELLOW_K" routingPhaseIndex={12} />
      <net name="STATUS_5V_LED" routingPhaseIndex={12} />
      <net name="STATUS_ACT_LED" routingPhaseIndex={12} />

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
          manufacturerPartNumber="TSW-102-07-L-S"
          supplierPartNumbers={{ jlcpcb: ["C7365746"] }}
          footprint="pinrow2_p2.54mm_id1.02mm"
          pinLabels={{ pin1: "nRPIBOOT", pin2: "GND" }}
          pcbX={-10}
          pcbY={31}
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
          pcbX={-21.8}
          pcbY={-10.9}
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
              routingPhaseIndex={12}
              from={`.J1 > .pin${pin}`}
              to=".TP1 > .pin1"
              thickness={0.2}
            />
          </Fragment>
        ))}
        <trace from=".J3 > .pin2" to="net.GND" />
        <trace from=".J4 > .pin1" to="net.CM4_nRPIBOOT" />
        <trace from=".J4 > .pin2" to="net.GND" />
        <Cm4Receptacle name="J2" firstPin={101} pcbX={16.96} />
        <ModuleConnections name="J2" firstPin={101} />
        <trace
          name="CM4_J2_GROUND_ESCAPE_8"
          routingPhaseIndex={1}
          from=".J2 > .pin8"
          to=".J2 > .pin14"
          thickness={0.15}
        />
        <trace
          name="CM4_J2_GROUND_ESCAPE_67"
          routingPhaseIndex={1}
          from=".J2 > .pin67"
          to=".J2 > .pin61"
          thickness={0.15}
        />
        <trace
          name="CM4_J2_GROUND_ESCAPE_50" routingPhaseIndex={12}
          from=".J2 > .pin50"
          to=".J2 > .pin56"
          thickness={0.15}
        />
        <trace
          name="CM4_J2_GROUND_ESCAPE_74" routingPhaseIndex={12}
          from=".J2 > .pin74"
          to=".J2 > .pin80"
          thickness={0.15}
        />
      </schematicsheet>

      <UsbRecovery />
      <UsbDebug />
      <UsbMode />
      <MicroSd />
      <Ethernet />
      <UsbHostPort />
      <PdInput />
      <CarrierBuck />
      <GpioHeader />
      <PowerDiagnostics />

      <trace
        name="CM4_USB_DM_ROUTE" routingPhaseIndex={11}
        from=".J2 > .pin3"
        to=".U1 > .pin7"
        thickness={0.18}
      />
      <trace
        name="CM4_USB_DP_ROUTE" routingPhaseIndex={11}
        from=".J2 > .pin5"
        to=".U1 > .pin8"
        thickness={0.18}
      />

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
