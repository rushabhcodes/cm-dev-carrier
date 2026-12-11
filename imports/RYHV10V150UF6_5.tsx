import type { CapacitorProps } from "@tscircuit/props"

export const RYHV10V150UF6_5 = (props: Omit<CapacitorProps, "capacitance">) => {
  const { name = "C1", ...restProps } = props

  return (
    <capacitor
      name={name}
      capacitance="150uF"
      polarized
      supplierPartNumbers={{
  "jlcpcb": [
    "C48970647"
  ]
}}
      manufacturerPartNumber="RYHV10V150UF6*5"
      footprint={<footprint>
        <smtpad portHints={["pin2"]} pcbX="2.670048mm" pcbY="0mm" width="3.7999924mm" height="1.1999976mm" shape="rect" />
<smtpad portHints={["pin1"]} pcbX="-2.670048mm" pcbY="0mm" width="3.7999924mm" height="1.1999976mm" shape="rect" />
<silkscreenpath route={[{"x":3.3557464000000436,"y":-0.7392670000000408},{"x":3.375761599999919,"y":-3.375685400000066},{"x":-1.9810984000000644,"y":-3.375685400000066},{"x":-3.375558400000159,"y":-1.9812253999999712},{"x":-3.362172600000008,"y":-0.6858254000001125}]} />
<silkscreenpath route={[{"x":3.3695639999999685,"y":0.7076439999999593},{"x":3.3762696000000005,"y":3.37614259999998},{"x":-1.9799299999999675,"y":3.37614259999998},{"x":-3.376066400000127,"y":1.980006200000048},{"x":-3.376066400000127,"y":0.6857745999999452}]} />
<silkscreentext text="{NAME}" pcbX="-0.008636mm" pcbY="4.374644mm" anchorAlignment="center" fontSize="1mm" />
<fabricationnotepath route={[{"x":-2.8048966000000064,"y":0.6599681999999802},{"x":-2.8048966000000064,"y":-0.6600190000000339},{"x":-2.6069036000001233,"y":-0.6600190000000339},{"x":-2.6069036000001233,"y":0.6599681999999802},{"x":-2.8048966000000064,"y":0.6599681999999802}]} strokeWidth="0mm" isFilled hasStroke={false} />
<fabricationnotepath route={[{"x":-3.101898800000072,"y":0.09898379999992812},{"x":-3.101898800000072,"y":-0.09903460000009545},{"x":-2.3099013999999443,"y":-0.09903460000009545},{"x":-2.3099013999999443,"y":0.09898379999992812},{"x":-3.101898800000072,"y":0.09898379999992812}]} strokeWidth="0mm" isFilled hasStroke={false} />
<fabricationnotepath route={[{"x":3.1021019999999453,"y":0.09898379999992812},{"x":3.1021019999999453,"y":-0.09903460000009545},{"x":2.3101045999999315,"y":-0.09903460000009545},{"x":2.3101045999999315,"y":0.09898379999992812},{"x":3.1021019999999453,"y":0.09898379999992812}]} strokeWidth="0mm" isFilled hasStroke={false} />
<courtyardoutline outline={[{"x":-4.820044199999984,"y":3.549993400000062},{"x":4.820044199999984,"y":3.549993400000062},{"x":4.820044199999984,"y":-3.549993400000062},{"x":-4.820044199999984,"y":-3.549993400000062},{"x":-4.820044199999984,"y":3.549993400000062}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C48970647.obj?uuid=5346a28888754b2b9a3b92d38c4ebcf4",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C48970647.step?uuid=5346a28888754b2b9a3b92d38c4ebcf4",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0, z: -0.02 },
      }}
      {...restProps}
    />
  )
}