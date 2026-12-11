import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["VOUT"],
  pin2: ["GND"],
  pin3: ["N_FLG"],
  pin4: ["EN","N_EN"],
  pin5: ["VIN"]
} as const

const pinAttributes = {
  pin2: {requiresGround: true},
  pin5: {requiresPower: true}
} as const

export const RT9742GGJ5 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C250547"
  ]
}}
      manufacturerPartNumber="RT9742GGJ5"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="1.1999976mm" pcbY="-0.950976mm" width="0.999998mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="1.1999976mm" pcbY="-0.001016mm" width="0.999998mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="1.1999976mm" pcbY="0.950976mm" width="0.999998mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="-1.1999976mm" pcbY="0.950976mm" width="0.999998mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="-1.1999976mm" pcbY="-0.948944mm" width="0.999998mm" height="0.5999988mm" shape="rect" />
<silkscreenpath route={[{"x":-0.7658862000000681,"y":-1.6088867999999366},{"x":0.7741157999997768,"y":-1.6088867999999366}]} />
<silkscreenpath route={[{"x":-0.8059420000001865,"y":1.6090899999999237},{"x":0.7940801999999394,"y":1.6090391999999838}]} />
<silkscreenpath route={[{"x":-0.9659366000000773,"y":-0.432892200000083},{"x":-0.9659366000000773,"y":0.45090079999999944}]} />
<silkscreencircle pcbX="1.456055mm" pcbY="-1.589024mm" radius="0.064008mm" />
<silkscreentext text="{NAME}" pcbX="-0.003429mm" pcbY="2.621282mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-1.9499966000000768,"y":1.7001113999999689},{"x":1.949996599999963,"y":1.7001113999999689},{"x":1.949996599999963,"y":-1.6998828000000685},{"x":-1.9499966000000768,"y":-1.6998828000000685},{"x":-1.9499966000000768,"y":1.7001113999999689}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C250547.obj?uuid=c7fdf6dae3ca4abaabd1bafd2d31350d",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C250547.step?uuid=c7fdf6dae3ca4abaabd1bafd2d31350d",
        pcbRotationOffset: 180,
        modelOriginPosition: { x: 0, y: 0.0001142999999501626, z: 0.050795 },
      }}
      {...props}
    />
  )
}