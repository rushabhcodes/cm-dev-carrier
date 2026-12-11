import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["IO1"],
  pin2: ["IO2"],
  pin3: ["IO3"],
  pin4: ["GND"],
  pin5: ["IO4"],
  pin6: ["IO5"],
  pin7: ["IO6"],
  pin8: ["VCC"]
} as const

const pinAttributes = {
  pin4: {requiresGround: true},
  pin8: {requiresPower: true}
} as const

export const TPD6E004RSER = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C1973052"
  ]
}}
      manufacturerPartNumber="TPD6E004RSER"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-0.657606mm" pcbY="0.499872mm" width="0.580009mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="-0.657606mm" pcbY="0mm" width="0.580009mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="-0.657606mm" pcbY="-0.500126mm" width="0.580009mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="0mm" pcbY="-0.657606mm" width="0.3299968mm" height="0.6500114mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="0.657606mm" pcbY="-0.500126mm" width="0.580009mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="0.657606mm" pcbY="0mm" width="0.580009mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="0.657606mm" pcbY="0.499872mm" width="0.580009mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="0mm" pcbY="0.657606mm" width="0.3299968mm" height="0.6500114mm" shape="rect" />
<silkscreenpath route={[{"x":0.35514279999995324,"y":0.8499855999999681},{"x":0.39999919999991107,"y":0.8499855999999681}]} />
<silkscreenpath route={[{"x":-0.8499856000000818,"y":0.8200136000000384},{"x":-0.8499856000000818,"y":0.8499855999999681},{"x":-0.3551428000000669,"y":0.8499855999999681}]} />
<silkscreenpath route={[{"x":-0.3551428000000669,"y":-0.850010999999995},{"x":-0.8499856000000818,"y":-0.850010999999995},{"x":-0.8499856000000818,"y":-0.8202676000000793}]} />
<silkscreenpath route={[{"x":0.850010999999995,"y":-0.8202676000000793},{"x":0.850010999999995,"y":-0.850010999999995},{"x":0.35514279999995324,"y":-0.850010999999995}]} />
<silkscreenpath route={[{"x":0.3500120000001061,"y":0.8499855999999681},{"x":0.850010999999995,"y":0.8499855999999681},{"x":0.850010999999995,"y":0.8200136000000384}]} />
<silkscreencircle pcbX="-1.1231372mm" pcbY="0.8409432mm" radius="0.07493mm" />
<silkscreentext text="{NAME}" pcbX="-0.127mm" pcbY="1.9906mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-1.1976104999999961,"y":1.2326117000000067},{"x":1.1976104999999961,"y":1.2326117000000067},{"x":1.1976104999999961,"y":-1.2326117000000067},{"x":-1.1976104999999961,"y":-1.2326117000000067},{"x":-1.1976104999999961,"y":1.2326117000000067}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C1973052.obj?uuid=462e0e5e9226419ba35b58a73c59466d",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C1973052.step?uuid=462e0e5e9226419ba35b58a73c59466d",
        pcbRotationOffset: 270,
        modelOriginPosition: { x: 0, y: 0, z: 0.01 },
      }}
      {...props}
    />
  )
}