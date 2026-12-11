---
subject: engineering
claim: Almost every power plant spins a magnet inside a coil and the real efficiency gap comes from how many conversion steps sit between the primary source and the shaft.
---

# Almost Every Power Plant Just Spins a Magnet

Strip away the cooling towers, smokestacks and concrete dams. Almost every power plant on Earth is doing the same nineteenth-century trick: spinning a magnet inside a coil of wire.

A coal plant burns rock to boil water into steam to spin a turbine. A nuclear reactor splits uranium to boil water into steam to spin a turbine. A geothermal plant taps hot rock underground to boil water to spin a turbine. A hydroelectric dam skips the boiling and lets falling water spin the turbine directly. A wind farm lets moving air spin the turbine directly.

The real efficiency difference across power plants is how many energy conversion steps sit between the primary source and the electrical grid. Every conversion step pays a thermodynamic tax. Multiply three or four losses in a row and most of the input energy leaves as waste heat:

$$\eta_{\text{total}} = \eta_1 \cdot \eta_2 \cdot \ldots \cdot \eta_k$$

Thermal plants pay the steepest toll because turning heat into mechanical work hits the Carnot ceiling, $\eta_{\text{Carnot}} = 1 - T_{\text{cold}} / T_{\text{hot}}$. Even a well-engineered coal or nuclear steam plant throws away roughly two thirds of its thermal energy as warm water and steam before the shaft turns once. A hydroelectric turbine skips the heat engine altogether and converts roughly nine tenths of the falling water's potential energy into electricity.

<figure id="turbine-steps">
  <canvas width="640" height="310" aria-label="Interactive comparison of energy conversion steps and net efficiency across power plants"></canvas>
  <p>
    <label for="ts-plant">Power plant type:</label>
    <select id="ts-plant">
      <option value="hydro">Hydroelectric dam (falling water -> turbine)</option>
      <option value="wind">Wind turbine (moving air -> rotor)</option>
      <option value="ccgt">Combined-cycle natural gas (gas + steam turbines)</option>
      <option value="coal" selected>Coal steam plant (burn -> boil -> turbine)</option>
      <option value="nuclear">Nuclear plant (fission -> boil -> turbine)</option>
      <option value="solar">Solar PV (photons -> electrons, no turbine)</option>
    </select>
  </p>
  <figcaption>Watch 100 units of primary energy shrink at each conversion step. Thermal plants lose most of their energy at the heat-to-work boundary.</figcaption>
</figure>
<script src="almost-every-power-plant-just-spins-a-magnet.js"></script>

Solar photovoltaics are the one major grid technology that breaks the turbine monopoly. Photons knock electrons straight across a semiconductor junction with zero moving parts. Its ceiling comes from the silicon bandgap instead of Carnot heat, yet it proves the broader engineering lesson: every conversion step you delete is a tax you stop paying forever.
