import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["1D_POS"],
  pin2: ["1D_NEG"],
  pin3: ["2D_POS"],
  pin4: ["2D_NEG"],
  pin5: ["GND"],
  pin6: ["N_OE"],
  pin7: ["D_NEG"],
  pin8: ["D_POS"],
  pin9: ["S"],
  pin10: ["VCC"]
} as const

const pinAttributes = {
  pin5: {requiresGround: true},
  pin10: {requiresPower: true}
} as const

export const TS3USB221ERSER = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C129313"
  ]
}}
      manufacturerPartNumber="TS3USB221ERSER"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-0.74803mm" pcbY="-0.64008mm" width="0.2999994mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="-0.247904mm" pcbY="-0.64008mm" width="0.2500122mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="0.251968mm" pcbY="-0.64008mm" width="0.2500122mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="0.752094mm" pcbY="-0.64008mm" width="0.2999994mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="0.860044mm" pcbY="0mm" width="0.6299962mm" height="0.350012mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="0.752094mm" pcbY="0.64008mm" width="0.2999994mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="0.251968mm" pcbY="0.64008mm" width="0.2500122mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="-0.247904mm" pcbY="0.64008mm" width="0.2500122mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="-0.74803mm" pcbY="0.64008mm" width="0.2999994mm" height="0.580009mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="-0.860044mm" pcbY="-0.001524mm" width="0.6299962mm" height="0.350012mm" shape="rect" />
<silkscreenpath route={[{"x":1.399971800000003,"y":0.7499603999999636},{"x":1.3999972000000298,"y":-0.7500365999999303}]} />
<silkscreenpath route={[{"x":-1.399971800000003,"y":0.7499603999999636},{"x":-1.3999972000001435,"y":-0.7500365999999303}]} />
<silkscreenpath route={[{"x":-1.399971800000003,"y":0.7499603999999636},{"x":-1.129080799999997,"y":0.7499603999999636}]} />
<silkscreenpath route={[{"x":1.1331956000000218,"y":0.7499603999999636},{"x":1.399971800000003,"y":0.7499603999999636}]} />
<silkscreenpath route={[{"x":-1.3999972000001435,"y":-0.7500365999999303},{"x":-1.129080799999997,"y":-0.7500365999999303}]} />
<silkscreenpath route={[{"x":1.1331956000000218,"y":-0.7500365999999303},{"x":1.3999972000000298,"y":-0.7500365999999303}]} />
<silkscreencircle pcbX="-1.249934mm" pcbY="-1.249934mm" radius="0.020066mm" />
<silkscreentext text="{NAME}" pcbX="0mm" pcbY="1.9398mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-1.4250421000000415,"y":1.1800845000000209},{"x":1.4250421000000415,"y":1.1800845000000209},{"x":1.4250421000000415,"y":-1.1800845000000209},{"x":-1.4250421000000415,"y":-1.1800845000000209},{"x":-1.4250421000000415,"y":1.1800845000000209}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C129313.obj?uuid=4f2277a9b66e456d842c3e2575b0802b",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C129313.step?uuid=4f2277a9b66e456d842c3e2575b0802b",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0, z: 0.01 },
      }}
      {...props}
    />
  )
}