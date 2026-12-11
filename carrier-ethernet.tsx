import { Fragment } from "react"
import { CL05B104KB54PNC } from "./imports/CL05B104KB54PNC"
import { HR911130A } from "./imports/HR911130A"

const ethernetNets = {
  ETH_P0_P: [".J8 > .pin2", ".U9 > .pin1"],
  ETH_P0_N: [".J8 > .pin3", ".U9 > .pin2"],
  ETH_P1_P: [".J8 > .pin4", ".U9 > .pin4"],
  ETH_P1_N: [".J8 > .pin7", ".U9 > .pin5"],
  ETH_P2_P: [".J8 > .pin5", ".U10 > .pin1"],
  ETH_P2_N: [".J8 > .pin6", ".U10 > .pin2"],
  ETH_P3_P: [".J8 > .pin8", ".U10 > .pin4"],
  ETH_P3_N: [".J8 > .pin9", ".U10 > .pin5"],
  ETH_PHY_CT: [".J8 > .pin1", ".C12 > .pin1"],
  CM4_GPIO_3V3: [".J8 > .pin11", ".J8 > .pin14"],
  ETH_GREEN_K: [".J8 > .pin12", ".R12 > .pin1"],
  ETH_YELLOW_K: [".J8 > .pin13", ".R13 > .pin1"],
  ETH_LED_SPEED_N: [".R12 > .pin2"],
  ETH_LED_ACTIVITY_N: [".R13 > .pin2"],
  GND: [
    ".J8 > .pin10", ".J8 > .pin15", ".J8 > .pin16", ".C12 > .pin2",
    ".U9 > .pin3", ".U9 > .pin8", ".U10 > .pin3", ".U10 > .pin8",
  ],
} as const

function EthernetClamp({ name, pcbX, pcbY, schY }: { name: string; pcbX: number; pcbY: number; schY: number }) {
  return (
    <chip
      name={name}
      manufacturerPartNumber="TPD4E05U06DQAR"
      supplierPartNumbers={{ jlcpcb: ["C138714"] }}
      pinLabels={{ pin1: "D1_P", pin2: "D1_N", pin3: "GND_A", pin4: "D2_P", pin5: "D2_N", pin6: "NC6", pin7: "NC7", pin8: "GND_B", pin9: "NC9", pin10: "NC10" }}
      pinAttributes={{ pin3: { requiresGround: true }, pin8: { requiresGround: true } }}
      noConnect={["pin6", "pin7", "pin9", "pin10"]}

      pcbX={pcbX}
      pcbY={pcbY}
      schX={-3}
      schY={schY}
      footprint={
        <footprint>
          {/* TI DQA0010A land pattern. Pins 3 and 8 have wider ground lands. */}
          {Array.from({ length: 10 }, (_, index) => (
            <Fragment key={index}>
              <smtpad
                portHints={[`pin${index + 1}`]}
                shape="rect"
                pcbX={index < 5 ? -0.4175 : 0.4175}
                pcbY={index < 5 ? 1 - index * 0.5 : -1 + (index - 5) * 0.5}
                width={0.565}
                height={index === 2 || index === 7 ? 0.4 : 0.2}
              />
            </Fragment>
          ))}
          <courtyardrect pcbX={0} pcbY={0} width={1.95} height={2.8} />
        </footprint>
      }
    />
  )
}

export function Ethernet() {
  return (
    <schematicsheet name="CM4_Ethernet" displayName="CM4 Gigabit Ethernet" sheetIndex={4}>
      <HR911130A name="J8" pcbX={29.25} pcbY={-17.5} pcbRotation={270} schX={7} schY={0} />
      <EthernetClamp name="U9" pcbX={23.85} pcbY={-28.6} schY={3} />
      <EthernetClamp name="U10" pcbX={22.6} pcbY={-6.3} schY={-3} />
      <CL05B104KB54PNC name="C12" pcbX={27} pcbY={-28.6} schX={1.8} schY={4} schRotation={270} />
      <resistor name="R12" resistance="470" footprint="0603" pcbX={37} pcbY={-28.7} schX={11.5} schY={-0.4} />
      <resistor name="R13" resistance="470" footprint="0603" pcbX={37} pcbY={-6.2} schX={13.5} schY={0.4} />

      {Object.entries(ethernetNets).map(([net, pins]) => (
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
