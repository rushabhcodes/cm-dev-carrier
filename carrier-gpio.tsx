import { Fragment } from "react"

// Numbering follows the Raspberry Pi 40-pin header, as seen from the mating side.
export const gpioHeaderSignals = [
  "3V3", "NC_5V_2", "GPIO2", "NC_5V_4", "GPIO3", "GND", "GPIO4", "GPIO14",
  "GND", "GPIO15", "GPIO17", "GPIO18", "GPIO27", "GND", "GPIO22", "GPIO23",
  "3V3", "GPIO24", "GPIO10", "GND", "GPIO9", "GPIO25", "GPIO11", "GPIO8",
  "GND", "GPIO7", "ID_SD", "ID_SC", "GPIO5", "GND", "GPIO6", "GPIO12",
  "GPIO13", "GND", "GPIO19", "GPIO16", "GPIO26", "GPIO20", "GND", "GPIO21",
] as const

const netBySignal: Readonly<Record<string, string>> = {
  "3V3": "CM4_GPIO_3V3",
  GND: "GND",
  GPIO14: "CM4_UART_TX",
  GPIO15: "CM4_UART_RX",
  ID_SD: "CM4_ID_SD",
  ID_SC: "CM4_ID_SC",
}

export const gpioModuleNets = Object.fromEntries(gpioHeaderSignals
  .filter((signal) => signal.startsWith("GPIO") || signal.startsWith("ID_"))
  .map((signal) => [signal, netBySignal[signal] ?? `CM4_${signal}`]))

const pinLabels = Object.fromEntries(gpioHeaderSignals.map((signal, index) => [
  `pin${index + 1}`,
  signal === "GND" || signal === "3V3" ? `${signal}_${index + 1}` : signal,
]))

export function GpioHeader() {
  return (
    <schematicsheet name="Carrier_GPIO" displayName="Raspberry Pi 40-pin GPIO header" sheetIndex={10}>
      <connector
        name="J14"
        doNotPlace
        manufacturerPartNumber="TSW-120-07-G-D"
        pcbX={-45}
        pcbY={16.5}
        pcbRotation={90}
        pinLabels={pinLabels}
        noConnect={["pin2", "pin4"]}
        schPinArrangement={{
          leftSide: { direction: "top-to-bottom", pins: Array.from({ length: 20 }, (_, i) => `pin${i * 2 + 1}`) },
          rightSide: { direction: "top-to-bottom", pins: Array.from({ length: 20 }, (_, i) => `pin${i * 2 + 2}`) },
        }}
        footprint={
          <footprint>
            {gpioHeaderSignals.map((_, index) => (
              <Fragment key={index}>
                <platedhole
                  portHints={[`pin${index + 1}`]}
                  pcbX={(Math.floor(index / 2) - 9.5) * 2.54}
                  pcbY={index % 2 === 0 ? 1.27 : -1.27}
                  shape="circle"
                  outerDiameter={1.8}
                  holeDiameter={1.02}
                />
              </Fragment>
            ))}
            <courtyardrect pcbX={0} pcbY={0} width={51.3} height={5.6} />
            <silkscreencircle pcbX={-24.13} pcbY={2.9} radius={0.2} />
          </footprint>
        }
      />
      {gpioHeaderSignals.map((signal, index) => {
        const net = netBySignal[signal] ?? gpioModuleNets[signal]
        return net && (
          <Fragment key={index}>
            <trace from={`.J14 > .pin${index + 1}`} to={`net.${net}`} />
          </Fragment>
        )
      })}
    </schematicsheet>
  )
}
