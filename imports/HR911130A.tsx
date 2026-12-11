import type { ChipProps } from "@tscircuit/props"

// HanRun HR911130A datasheet, component-side mounting pattern.
const pinLabels = {
  pin1: ["PHY_CT"],
  pin2: ["MDI0_P"],
  pin3: ["MDI0_N"],
  pin4: ["MDI1_P"],
  pin5: ["MDI2_P"],
  pin6: ["MDI2_N"],
  pin7: ["MDI1_N"],
  pin8: ["MDI3_P"],
  pin9: ["MDI3_N"],
  pin10: ["TERMINATION"],
  pin11: ["GREEN_A"],
  pin12: ["GREEN_K"],
  pin13: ["YELLOW_K"],
  pin14: ["YELLOW_A"],
  pin15: ["SHIELD_1"],
  pin16: ["SHIELD_2"],
} as const

export const HR911130A = (props: ChipProps<typeof pinLabels>) => {
  return (
    <connector
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C54408"
  ]
}}
      manufacturerPartNumber="HR911130A"
      footprint={<footprint insertionDirection="from_y_pos">
        <hole pcbX="-5.715mm" pcbY="1.95104385mm" diameter="3.2499808mm" />
<hole pcbX="5.715mm" pcbY="1.95104385mm" diameter="3.2499808mm" />
<platedhole  portHints={["pin1"]} pcbX="5.715mm" pcbY="-6.93895615mm" holeWidth="0.9099804mm" holeHeight="0.9099804mm" outerWidth="1.524mm" outerHeight="1.524mm" rectPad={true} pcbRotation="180deg" shape="pill" />
<platedhole  portHints={["pin2"]} pcbX="4.445mm" pcbY="-4.39895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin3"]} pcbX="3.175mm" pcbY="-6.93895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin4"]} pcbX="1.905mm" pcbY="-4.39895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin5"]} pcbX="0.635mm" pcbY="-6.93895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin6"]} pcbX="-0.635mm" pcbY="-4.39895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin7"]} pcbX="-1.905mm" pcbY="-6.93895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin8"]} pcbX="-3.175mm" pcbY="-4.39895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin15"]} pcbX="7.744968mm" pcbY="-1.09949615mm" outerDiameter="2.159mm" holeDiameter="1.700022mm" shape="circle" />
<platedhole  portHints={["pin16"]} pcbX="-7.744968mm" pcbY="-1.09949615mm" outerDiameter="2.159mm" holeDiameter="1.700022mm" shape="circle" />
<platedhole  portHints={["pin14"]} pcbX="-6.625082mm" pcbY="6.85095785mm" outerDiameter="1.6999966mm" holeDiameter="1.1000232mm" shape="circle" />
<platedhole  portHints={["pin13"]} pcbX="-4.085082mm" pcbY="6.85095785mm" outerDiameter="1.6999966mm" holeDiameter="1.1000232mm" shape="circle" />
<platedhole  portHints={["pin11"]} pcbX="6.625082mm" pcbY="6.85095785mm" outerDiameter="1.6999966mm" holeDiameter="1.1000232mm" shape="circle" />
<platedhole  portHints={["pin12"]} pcbX="4.085082mm" pcbY="6.85095785mm" outerDiameter="1.6999966mm" holeDiameter="1.1000232mm" shape="circle" />
<platedhole  portHints={["pin9"]} pcbX="-4.445mm" pcbY="-6.93895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<platedhole  portHints={["pin10"]} pcbX="-5.715mm" pcbY="-4.39895615mm" outerDiameter="1.524mm" holeDiameter="0.9099804mm" shape="circle" />
<silkscreenpath route={[{"x":-8.019973800000002,"y":0.18190845000000877},{"x":-8.019973800000002,"y":12.832962650000013}]} />
<silkscreenpath route={[{"x":8.019973800000002,"y":-2.380900749999981},{"x":8.019973800000002,"y":-8.448986149999996},{"x":-8.019973800000002,"y":-8.448986149999996},{"x":-8.019973800000002,"y":-2.380900749999981}]} />
<silkscreenpath route={[{"x":-8.019973800000002,"y":12.85097125},{"x":8.019973800000002,"y":12.85097125},{"x":8.019973800000002,"y":0.18190845000000877}]} />
<silkscreenpath route={[{"x":-7.100061999999994,"y":12.751123850000013},{"x":-7.100061999999994,"y":11.150923850000012},{"x":-4.999989999999997,"y":11.150923850000012},{"x":-4.999989999999997,"y":11.951023850000013}]} />
<silkscreenpath route={[{"x":-4.999989999999997,"y":11.951023850000013},{"x":-4.999989999999997,"y":12.751123850000013}]} />
<silkscreenpath route={[{"x":4.999228000000016,"y":12.651047849999998},{"x":4.999228000000016,"y":11.050847850000025},{"x":7.0992999999999995,"y":11.050847850000025},{"x":7.0992999999999995,"y":11.850947850000011}]} />
<silkscreenpath route={[{"x":7.0992999999999995,"y":11.850947850000011},{"x":7.0992999999999995,"y":12.651047849999998}]} />
<silkscreentext text="{NAME}" pcbX="0.0127mm" pcbY="13.87304385mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-9.074467999999996,"y":13.114966650000014},{"x":9.074467999999996,"y":13.114966650000014},{"x":9.074467999999996,"y":-8.684990749999997},{"x":-9.074467999999996,"y":-8.684990749999997},{"x":-9.074467999999996,"y":13.114966650000014}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C54408.obj?uuid=f15bb7af6fbd45879953a8d982067ae0",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C54408.step?uuid=f15bb7af6fbd45879953a8d982067ae0",
        pcbRotationOffset: 180,
        modelOriginPosition: { x: 0, y: 2.215487950000008, z: -0.000008000000000230045 },
      }}
      {...props}
    />
  )
}