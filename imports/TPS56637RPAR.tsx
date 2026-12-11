import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["EN"],
  pin2: ["FB"],
  pin3: ["AGND"],
  pin4: ["PG"],
  pin5: ["NC"],
  pin6: ["SW"],
  pin7: ["BOOT"],
  pin8: ["VIN"],
  pin9: ["PGND"],
  pin10: ["MODE"]
} as const

const pinAttributes = {
  pin3: {requiresGround: true, requiresVoltage: 0, mustBeConnected: true},
  pin5: {doNotConnect: true},
  pin8: {requiresPower: true, mustBeConnected: true, shouldHaveDecouplingCapacitor: true},
  pin9: {requiresGround: true, requiresVoltage: 0, mustBeConnected: true},
  pin10: {isInput: true},
  pin6: {isOutput: true},
  pin7: {isInput: true},
  pin4: {isOutput: true, needsExternalPullup: true, canUseOpenDrain: true},
  pin2: {isInput: true},
  pin1: {isInput: true}
} satisfies NonNullable<ChipProps["pinAttributes"]>

export const TPS56637RPAR = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C841386"
  ]
}}
      manufacturerPartNumber="TPS56637RPAR"
      footprint={<footprint>
        <smtpad portHints={["pin8"]} pcbX="0.9399651mm" pcbY="0.65003045mm" width="0.3999992mm" height="2.0999958mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="-0.9401429mm" pcbY="1.40009245mm" width="0.2500122mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="-0.2200529mm" pcbY="0.65003045mm" width="0.3999992mm" height="2.0999958mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="-0.9401429mm" pcbY="-1.40000355mm" width="0.2500122mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="0.3600831mm" pcbY="-0.85009355mm" width="0.2500122mm" height="1.6999966mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="0.8599551mm" pcbY="-1.40000355mm" width="0.2500122mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="1.3100431mm" pcbY="0.74985245mm" width="0.7999984mm" height="0.2500122mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="1.3100431mm" pcbY="0.24998045mm" width="0.7999984mm" height="0.2500122mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="1.3100431mm" pcbY="-0.25014555mm" width="0.7999984mm" height="0.2500122mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="-1.4100429mm" pcbY="-0.75001755mm" width="0.5999988mm" height="0.2500122mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="-1.4100429mm" pcbY="-0.25014555mm" width="0.5999988mm" height="0.2500122mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="-1.4100429mm" pcbY="0.24998045mm" width="0.5999988mm" height="0.2500122mm" shape="rect" />
<smtpad portHints={["pin1"]} pcbX="-1.4100429mm" pcbY="0.74985245mm" width="0.5999988mm" height="0.2500122mm" shape="rect" />
<silkscreenpath route={[{"x":1.5000096999999641,"y":1.0549826500000563},{"x":1.5000096999999641,"y":1.5500286499999447}]} />
<silkscreenpath route={[{"x":1.5000096999999641,"y":-1.5499651499999345},{"x":1.5000096999999641,"y":-0.555275750000078}]} />
<silkscreenpath route={[{"x":1.1651107000000138,"y":-1.5499651499999345},{"x":1.5000096999999641,"y":-1.5499651499999345}]} />
<silkscreenpath route={[{"x":-0.634987300000148,"y":-1.5499651499999345},{"x":0.05495289999998931,"y":-1.5499651499999345}]} />
<silkscreenpath route={[{"x":-1.5999841000000288,"y":-1.054792149999912},{"x":-1.5999841000000288,"y":-1.5499651499999345},{"x":-1.2452731000000767,"y":-1.5499651499999345}]} />
<silkscreenpath route={[{"x":-1.2452731000000767,"y":1.5500286499999447},{"x":-1.5999841000000288,"y":1.5500286499999447},{"x":-1.5999841000000288,"y":1.0546270500000219}]} />
<silkscreenpath route={[{"x":-0.5968619000000217,"y":1.5500286499999447},{"x":-0.6350126999999475,"y":1.5500286499999447}]} />
<silkscreenpath route={[{"x":0.5631561000000147,"y":1.5500286499999447},{"x":0.15675609999993867,"y":1.5500286499999447}]} />
<silkscreenpath route={[{"x":1.5000096999999641,"y":1.5500286499999447},{"x":1.3167740999998614,"y":1.5500286499999447}]} />
<silkscreencircle pcbX="-1.8499709mm" pcbY="1.05008045mm" radius="0.07493mm" />
<silkscreentext text="{NAME}" pcbX="-0.1057529mm" pcbY="2.69143045mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-1.9600423000000546,"y":1.9500918500000353},{"x":1.960042299999941,"y":1.9500918500000353},{"x":1.960042299999941,"y":-1.9500918499999216},{"x":-1.9600423000000546,"y":-1.9500918499999216},{"x":-1.9600423000000546,"y":1.9500918500000353}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C841386.obj?uuid=8647364d32fe4b5cba2532e405f527fb",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C841386.step?uuid=8647364d32fe4b5cba2532e405f527fb",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.009994900000037887, y: -0.00004445000013220124, z: -0.02 },
      }}
      {...props}
    />
  )
}