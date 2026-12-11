import type { InductorProps } from "@tscircuit/props"

export const IHLP3232DZER3R3M11 = (props: Omit<InductorProps, "inductance">) => {
  return (
    <inductor
      inductance="3.3uH"
      supplierPartNumbers={{
  "jlcpcb": [
    "C511015"
  ]
}}
      manufacturerPartNumber="IHLP3232DZER3R3M11"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-3.620008mm" pcbY="0mm" width="2.5999948mm" height="5.3999892mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="3.620008mm" pcbY="0mm" width="2.5999948mm" height="5.3999892mm" shape="rect" />
<silkscreenpath route={[{"x":4.350004000000013,"y":-2.931134600000064},{"x":4.350004000000013,"y":-4.099991799999998}]} />
<silkscreenpath route={[{"x":4.350004000000013,"y":4.099991800000112},{"x":4.350004000000013,"y":2.9311346000001777}]} />
<silkscreenpath route={[{"x":-4.350004000000126,"y":-2.931134600000064},{"x":-4.350004000000126,"y":-4.099991799999998}]} />
<silkscreenpath route={[{"x":-4.350004000000126,"y":4.099991800000112},{"x":-4.350004000000126,"y":2.9311346000001777}]} />
<silkscreenpath route={[{"x":4.350004000000013,"y":-4.099991799999998},{"x":-4.350004000000126,"y":-4.099991799999998}]} />
<silkscreenpath route={[{"x":4.350004000000013,"y":4.099991800000112},{"x":-4.350004000000126,"y":4.099991800000112}]} />
<silkscreentext text="{NAME}" pcbX="-0.0127mm" pcbY="5.0894mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-5.170005400000036,"y":4.340009600000144},{"x":5.170005399999923,"y":4.340009600000144},{"x":5.170005399999923,"y":-4.33998419999989},{"x":-5.170005400000036,"y":-4.33998419999989},{"x":-5.170005400000036,"y":4.340009600000144}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C511015.obj?uuid=80f565d21cc74ee9a8f6210b05227757",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C511015.step?uuid=80f565d21cc74ee9a8f6210b05227757",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: -0.000012699999956566899, y: -0.000012700000070253736, z: 0 },
      }}
      {...props}
    />
  )
}