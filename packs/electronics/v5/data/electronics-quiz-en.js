/* data/electronics-quiz-en.js — الأسئلة بالإنجليزي مع سطر عربي مساند.
   الشكل: window.STUDY_EN_QUIZ[lectureNumber] = [{q, opts, why}, …]
   أي سؤال مش موجود هنا بيفضل بعربيته زي ما هو. */
window.STUDY_EN_QUIZ = {
 "1": [
  {
   "q": "What is the unit of voltage?",
   "opts": [
    "Ampere",
    "Volt",
    "Ohm",
    "Farad"
   ],
   "why": "Voltage is measured in volts. The ampere is current, the ohm is resistance, and the farad is capacitance."
  },
  {
   "q": "A charge of 12 C passes in 3 s. What is the current?",
   "why": "i = Δq / Δt = 12 / 3 = 4 A."
  },
  {
   "q": "What does resistance do in a circuit?",
   "opts": [
    "It stores electric charge",
    "It opposes the flow of current and limits it",
    "It generates a new voltage",
    "It converts AC into DC"
   ],
   "why": "Resistance neither stores nor generates: it opposes the movement of electrons, which is what sets the current. Picking \"stores charge\" mixes it up with the capacitor, and generating voltage is the source's job."
  },
  {
   "q": "Which of these components is <b>passive</b>?",
   "opts": [
    "Transistor",
    "Diode",
    "Capacitor",
    "Voltage source"
   ],
   "why": "A capacitor is passive, like a resistor or an inductor. Transistors and diodes are active and need an external power source."
  },
  {
   "q": "An SMD resistor is marked <b>472</b>. What is its value?",
   "opts": [
    "47 Ω",
    "470 Ω",
    "4,700 Ω",
    "47,200 Ω"
   ],
   "why": "47 × 10² = 4,700 Ω = 4.7 kΩ. The last digit tells you how many zeros to add."
  },
  {
   "q": "In a 4-band resistor, what does the fourth band represent?",
   "opts": [
    "The first significant digit",
    "The multiplier",
    "The tolerance",
    "The number of zeros"
   ],
   "why": "Band 4 is the tolerance, not part of the value. The common mistake is reading the value from it, which treats a 4-band resistor as a 5-band one."
  },
  {
   "q": "In the same resistor, what does the third band represent?",
   "opts": [
    "The tolerance",
    "The multiplier (a power of ten)",
    "The first significant digit",
    "The resistor type"
   ],
   "why": "Band 3 is the multiplier: value = the two digits before it x 10^(band 3). Reading it as a third digit turns 472 into 472 ohm instead of 4.7 kohm."
  },
  {
   "q": "In the colour table, <b>red</b> is which digit?",
   "why": "Black 0, brown 1, red 2, orange 3 … up to white 9."
  },
  {
   "q": "A capacitor of 10 µF is across 5 V. What is the stored charge in microcoulombs (µC)?",
   "why": "q = c × v = 10 × 5 = 50 µC, that is 50 × 10⁻⁶ C."
  },
  {
   "q": "What is the unit of capacitance?",
   "opts": [
    "Henry",
    "Farad",
    "Volt",
    "Coulomb"
   ],
   "why": "Capacitance is in farads. The henry looks close but belongs to inductance in the inductor, and the coulomb is charge."
  },
  {
   "q": "What exactly does an inductor resist?",
   "opts": [
    "The flow of current itself",
    "Change in current",
    "High voltage",
    "Static charge"
   ],
   "why": "An inductor is a two-terminal component that resists changes in current. Current itself is opposed by resistance."
  },
  {
   "q": "What is the unit of inductance?",
   "opts": [
    "Farad",
    "Ohm",
    "Henry",
    "Watt"
   ],
   "why": "Inductance is in henries, named after Henry. Picking the farad swaps the inductor for the capacitor."
  },
  {
   "q": "How many terminals does a variable resistor have?",
   "why": "Three: two at the ends of the track and a third on the wiper."
  },
  {
   "q": "What must a circuit contain for current to flow?",
   "opts": [
    "A closed loop",
    "A large resistance",
    "A capacitor",
    "An AC source"
   ],
   "why": "A circuit is a network with a closed loop that lets current flow from one point to another."
  },
  {
   "q": "What does an active component need in order to work?",
   "opts": [
    "An external power source",
    "A magnetic field",
    "A parallel capacitor",
    "Only a closed loop"
   ],
   "why": "Active components control or supply energy, and they need an external power source to operate."
  }
 ],
 "2": [
  {
   "q": "What is the unit of electric charge?",
   "opts": [
    "Ampere",
    "Coulomb",
    "Volt",
    "Watt"
   ],
   "why": "Charge is measured in coulombs (C). The ampere is current, the volt is voltage, and the watt is power."
  },
  {
   "q": "What is the magnitude of the charge on a single electron?",
   "opts": [
    "1.602 × 10⁻¹⁹ C",
    "9.11 × 10⁻³¹ C",
    "1.6 × 10⁻⁹ C",
    "6.24 × 10¹⁸ C"
   ],
   "why": "The electron's charge is 1.602 × 10⁻¹⁹ C, negative in sign, and every charge in nature is a whole multiple of it."
  },
  {
   "q": "A steady current of <b>3 A</b> flows in a wire for <b>4 seconds</b>. How many coulombs pass?",
   "why": "Δq = i × Δt = 3 × 4 = 12 C."
  },
  {
   "q": "What does the equation <b>i = dq/dt</b> mean?",
   "opts": [
    "Charge divided by a fixed time",
    "The rate at which charge changes with time",
    "Charge multiplied by time",
    "The reciprocal of charge"
   ],
   "why": "Current is the rate of change of charge with time. When the current varies, charge is found by integrating."
  },
  {
   "q": "What does direct current (<b>DC</b>) mean?",
   "opts": [
    "A current that reverses direction every second",
    "A current that does not change with time and stays constant",
    "A sine-wave current",
    "A current that keeps increasing"
   ],
   "why": "DC keeps its direction and value constant, like a battery. The mistake is thinking any DC must be perfectly constant; what matters is that it does not change direction. AC is the one that varies, like a sine wave."
  },
  {
   "q": "An <b>ac</b> voltage is produced by what?",
   "opts": [
    "A battery",
    "An electric generator",
    "A resistor",
    "A capacitor"
   ],
   "why": "DC voltage comes from a battery; ac voltage comes from an electric generator."
  },
  {
   "q": "What is the relation between <b>v_ab</b> and <b>v_ba</b>?",
   "opts": [
    "v_ab = v_ba",
    "v_ab = −v_ba",
    "v_ab = 2 v_ba",
    "There is no relation"
   ],
   "why": "Reversing the two points flips the sign: v_ab = -v_ba, they are not equal. The mistake is writing them as equal."
  },
  {
   "q": "Moving <b>12 C</b> between two points took <b>60 J</b> of work. What is the voltage difference?",
   "why": "v = w/q = 60/12 = 5 V."
  },
  {
   "q": "If current enters the positive terminal of an element's voltage, what does the element do?",
   "opts": [
    "It adds power to the circuit",
    "It absorbs power, and p = +vi",
    "It has no power at all",
    "It behaves as a voltage source"
   ],
   "why": "Under the passive sign convention, entering the positive terminal means absorbing power with a positive sign."
  },
  {
   "q": "An element has <b>12 V</b> across it and <b>2 A</b> through it. What is the power?",
   "why": "p = vi = 12 × 2 = 24 W."
  },
  {
   "q": "The algebraic sum of power in any circuit at any instant equals what?",
   "opts": [
    "Zero",
    "The total power of the sources",
    "Always positive",
    "Always negative"
   ],
   "why": "Σp = 0: the power supplied equals the power absorbed. If the sum is not zero, an element was missed or a sign was flipped."
  },
  {
   "q": "Which of these is a <b>passive</b> element?",
   "opts": [
    "A voltage source",
    "A resistor",
    "A dependent source",
    "A generator"
   ],
   "why": "A resistor is passive and receives energy. Sources, independent and dependent alike, are active."
  },
  {
   "q": "What does the source type <b>VCVS</b> mean?",
   "opts": [
    "A current source controlled by a current",
    "A voltage source controlled by a voltage",
    "A voltage source controlled by a current",
    "A current source controlled by a voltage"
   ],
   "why": "V is the controlling quantity (voltage) and CVS is the source (voltage), so VCVS is a voltage-controlled voltage source."
  },
  {
   "q": "A <b>100 W</b> lamp runs for <b>two hours</b>. How much energy does it use, in kilojoules?",
   "why": "w = p × t = 100 × (2 × 3600) = 720,000 J = 720 kJ, which is also 0.2 kWh."
  },
  {
   "q": "Which way is conventional current taken?",
   "opts": [
    "The direction the electrons move",
    "The direction positive charge would move",
    "The direction of the magnetic field",
    "Any direction"
   ],
   "why": "By convention, conventional current follows the motion of positive charge: positive to negative outside the source."
  }
 ],
 "3": [
  {
   "q": "If a wire's length is doubled while its cross-section stays the same, its resistance…",
   "opts": [
    "falls to half",
    "doubles",
    "stays the same",
    "becomes zero"
   ],
   "why": "R = ρℓ/A: resistance is directly proportional to length, so doubling the length doubles the resistance."
  },
  {
   "q": "Insulators such as mica and paper have what resistivity?",
   "opts": [
    "Very low",
    "Very high",
    "The same as copper",
    "Infinite at zero volts"
   ],
   "why": "Good conductors such as copper and aluminium have low resistivity (around 10⁻⁸), while insulators such as mica and paper are very high (10¹⁰ and above)."
  },
  {
   "q": "A <b>4 Ω</b> resistor has <b>12 V</b> across it. What is the current in amperes?",
   "why": "i = v/R = 12/4 = 3 A."
  },
  {
   "q": "A resistor has <b>10 V</b> across it and <b>2 mA</b> through it. What is its resistance in kΩ?",
   "why": "R = v/i = 10 / (2×10⁻³) = 5,000 Ω = 5 kΩ."
  },
  {
   "q": "In a <b>short circuit</b>, the voltage across the element is…",
   "opts": [
    "v = iR = 0",
    "v = ∞",
    "v = i",
    "v = R"
   ],
   "why": "In a short the resistance is zero, so v = iR = 0 and the current is what grows. The mistake is expecting the voltage to rise."
  },
  {
   "q": "In an <b>open circuit</b>, the current is…",
   "opts": [
    "i = v/R = 0",
    "i = ∞",
    "i = v",
    "i = R"
   ],
   "why": "An open circuit has infinite resistance, so i = v/R = 0 whatever the voltage. It is the current that is zero, not the voltage: the full voltage can appear across the open terminals."
  },
  {
   "q": "What is the common variable resistor called?",
   "opts": [
    "Potentiometer",
    "Capacitor",
    "Diode",
    "Inductor"
   ],
   "why": "The potentiometer is a three-terminal variable resistor: two ends plus a moving wiper. The mistake is calling it an ordinary resistor, which has a fixed value and no wiper."
  },
  {
   "q": "What characterises a <b>linear resistor</b>?",
   "opts": [
    "Its resistance changes with current",
    "Its resistance is fixed and the i-v curve is a straight line",
    "Its resistance is zero",
    "It does not obey Ohm's law"
   ],
   "why": "Linearity means Ohm's law holds: R is constant and the i-v curve is a straight line through the origin. In a non-linear resistor the resistance changes with current."
  },
  {
   "q": "A resistor is <b>20 Ω</b>. What is its conductance in siemens?",
   "why": "G = 1/R = 1/20 = 0.05 S."
  },
  {
   "q": "A <b>5 Ω</b> resistor carries <b>2 A</b>. What power does it dissipate?",
   "why": "p = i²R = 4 × 5 = 20 W."
  },
  {
   "q": "Why is the power dissipated in a resistor always positive?",
   "opts": [
    "Because current is always positive",
    "Because R and G are positive, so the resistor always absorbs power",
    "Because voltage is always positive",
    "Because a resistor is a source"
   ],
   "why": "R and G are positive quantities, so p = i²R or v²/R is always positive: a resistor is a passive element that consumes rather than generates."
  },
  {
   "q": "What is a <b>branch</b>?",
   "opts": [
    "A connection point between two elements",
    "A single two-terminal element",
    "Any closed path",
    "A voltage source"
   ],
   "why": "A branch is one element, or any two-terminal element. The number of elements equals the number of branches."
  },
  {
   "q": "What is a <b>node</b>?",
   "opts": [
    "A point where two or more branches meet",
    "A two-terminal element",
    "A closed path",
    "A current source"
   ],
   "why": "A node is where two or more branches meet. The mistake is counting every drawn dot separately: every point on the same connected wire is the same node."
  },
  {
   "q": "A circuit has <b>7 branches</b> and <b>4 nodes</b>. How many independent loops does it have?",
   "why": "b = l + n − 1, so l = b − n + 1 = 7 − 4 + 1 = 4 loops."
  },
  {
   "q": "What do two elements in <b>series</b> share?",
   "opts": [
    "The same voltage",
    "The same current",
    "The same resistance",
    "The same power"
   ],
   "why": "In series the same current flows through both, because there is no branch to take part of it. The mistake is assuming the voltage is the shared quantity."
  },
  {
   "q": "What do two elements in <b>parallel</b> share?",
   "opts": [
    "The same current",
    "The same voltage",
    "The same charge",
    "The same power"
   ],
   "why": "In parallel both sit on the same two nodes, so the voltage is the same. The mistake is assuming the current is shared; it is the current that splits."
  }
 ],
 "4": [
  {
   "q": "Kirchhoff's current law (KCL) rests on which principle?",
   "opts": [
    "Conservation of energy",
    "Conservation of charge",
    "Ohm's law",
    "Conservation of power"
   ],
   "why": "KCL rests on conservation of charge: charge entering a node must leave it, so currents in equal currents out. Picking conservation of energy describes KVL."
  },
  {
   "q": "And Kirchhoff's voltage law (KVL) rests on which principle?",
   "opts": [
    "Conservation of charge",
    "Conservation of energy",
    "Conductance",
    "Faraday's law"
   ],
   "why": "KVL rests on conservation of energy: the voltages around a closed loop sum to zero. To keep them apart, voltage is energy and current is charge."
  },
  {
   "q": "At a node, <b>5 A</b> and <b>2 A</b> enter. What current leaves, in amperes?",
   "why": "KCL: in = out, so out = 5 + 2 = 7 A."
  },
  {
   "q": "A loop holds a <b>12 V</b> source and two elements with <b>5 V</b> and <b>4 V</b> across them. What is the voltage on the third element?",
   "why": "Σv = 0, so 12 − 5 − 4 = 3 V on the remaining element."
  },
  {
   "q": "What fixes the sign of each voltage in KVL?",
   "opts": [
    "The polarity of the terminal you meet first as you walk the loop",
    "The current direction alone",
    "The size of the voltage",
    "The type of element"
   ],
   "why": "The sign follows the terminal you meet first: enter on the positive side and write +v, enter on the negative and write −v."
  },
  {
   "q": "What is the equivalent resistance of <b>3 Ω</b> and <b>6 Ω</b> in parallel, in ohms?",
   "why": "R_eq = (3×6)/(3+6) = 18/9 = 2 Ω."
  },
  {
   "q": "What is the equivalent resistance of <b>2 Ω</b>, <b>3 Ω</b> and <b>5 Ω</b> in series, in ohms?",
   "why": "In series: R_eq = 2 + 3 + 5 = 10 Ω."
  },
  {
   "q": "In a voltage divider, what does the larger resistor take?",
   "opts": [
    "The larger current",
    "The larger voltage",
    "The smaller power",
    "No difference"
   ],
   "why": "Voltage division is proportional: vₙ = Rₙ/ΣR × v, so the larger resistor takes the larger voltage."
  },
  {
   "q": "A <b>12 V</b> source feeds <b>2 Ω</b> and <b>4 Ω</b> in series. What is the voltage across the <b>4 Ω</b>?",
   "why": "v = 4/(2+4) × 12 = 8 V."
  },
  {
   "q": "A total current of <b>6 A</b> splits between <b>3 Ω</b> and <b>6 Ω</b> in parallel. What current flows in the <b>3 Ω</b>?",
   "why": "i₁ = i·R₂/(R₁+R₂) = 6 × 6/9 = 4 A: the smaller resistance takes the larger current."
  },
  {
   "q": "What happens with two resistors in parallel when R₂ = 0?",
   "opts": [
    "All the current flows in R₁",
    "All the current flows in R₂ and R_eq = 0",
    "The current stops",
    "R_eq = R₁"
   ],
   "why": "A short has zero resistance, so all the current bypasses R₁ and takes that path: the path of least resistance."
  },
  {
   "q": "<b>Four</b> equal resistors of <b>8 Ω</b> are connected in parallel. What is R_eq in ohms?",
   "why": "For equal resistors: R_eq = R/N = 8/4 = 2 Ω."
  },
  {
   "q": "How is the equivalent conductance of resistors in parallel found?",
   "opts": [
    "By adding the conductances",
    "As the reciprocal of the sum of the reciprocals",
    "By multiplying them",
    "It cannot be found"
   ],
   "why": "For parallel you add conductances directly, G_eq = G1 + G2; for series you add reciprocals. The mistake is swapping the two rules."
  },
  {
   "q": "In the lecture's big example, find R_eq of the network (4, 1, 5, 2, 6, 3 and 8 Ω).",
   "why": "6‖3 = 2, then 1+5 = 6, then 2+2 = 4, then 4‖6 = 2.4, so R_eq = 4 + 2.4 + 8 = 14.4 Ω."
  },
  {
   "q": "The algebraic sum of voltages around a closed path in KVL equals what?",
   "opts": [
    "Zero",
    "The source voltage",
    "The sum of the currents",
    "Infinity"
   ],
   "why": "The voltages around any loop sum to zero, so total drop equals total rise. If your sum is not zero, a path is misclosed or a sign is flipped, not the law."
  },
  {
   "q": "Which form of KCL is easier to solve with?",
   "opts": [
    "In = out",
    "Voltage in = voltage out",
    "Power in = power out",
    "Resistance in = resistance out"
   ],
   "why": "Current in equals current out. It is easier to solve with than the sum-equals-zero form because you collect all inputs on one side and all outputs on the other, so no sign gets lost."
  }
 ],
 "5": [
  {
   "q": "Two resistors, <b>4 Ω</b> and <b>6 Ω</b>, in series. What is the equivalent resistance?",
   "why": "In series you simply add: R = 4 + 6 = 10 Ω."
  },
  {
   "q": "Two resistors, <b>6 Ω</b> and <b>3 Ω</b>, in parallel. What is the equivalent resistance?",
   "why": "Product over sum: (6 × 3)/(6 + 3) = 18/9 = 2 Ω."
  },
  {
   "q": "In parallel, what stays <b>the same</b> across every resistor?",
   "opts": [
    "The current",
    "The voltage",
    "The resistance",
    "The power"
   ],
   "why": "Parallel means the same two nodes, so the same voltage across every branch; the current is what splits."
  },
  {
   "q": "Two equal resistors <b>R</b> in parallel. What is the equivalent resistance?",
   "opts": [
    "R / 2",
    "2R",
    "R",
    "R / 4"
   ],
   "why": "The slides state it: when R₁ = R₂, R_eq = R/2, half the value of one."
  },
  {
   "q": "A <b>12 V</b> source feeds <b>4 Ω</b> and <b>2 Ω</b> in series. What is the voltage across the 4 Ω?",
   "why": "Voltage division: v₁ = R₁/(R₁+R₂) × v = 4/6 × 12 = 8 V."
  },
  {
   "q": "A total current of <b>6 A</b> enters two parallel resistors, <b>2 Ω</b> and <b>4 Ω</b>. What current flows in the 2 Ω?",
   "why": "Current division is inverse: i₁ = i·R₂/(R₁+R₂) = 6 × 4/6 = 4 A: the smaller branch takes the larger current."
  },
  {
   "q": "If <b>R₂ = 0</b> (a short) across two parallel branches, what is the current in <b>R₁</b>?",
   "opts": [
    "Zero",
    "The whole current i",
    "Half the current",
    "Infinite"
   ],
   "why": "With a short, all the current takes the path of least resistance (R₂ = 0), so i₁ = 0, i₂ = i and R_eq = 0."
  },
  {
   "q": "And if <b>R₂ = ∞</b> (an open circuit), the equivalent resistance becomes…",
   "opts": [
    "Zero",
    "R₁",
    "Infinite",
    "R₁ / 2"
   ],
   "why": "Taking the limit as R₂ → ∞ in R₁R₂/(R₁+R₂) gives R_eq = R₁, as if the open branch were not there."
  },
  {
   "q": "What does <b>conductance</b> equal?",
   "opts": [
    "R",
    "1 / R",
    "R²",
    "The square root of R"
   ],
   "why": "G = 1/R, in siemens. The mistake is treating it as the same quantity in another unit: it is the reciprocal, so a large resistance has a small conductance."
  },
  {
   "q": "In parallel, how do the <b>conductances</b> combine?",
   "opts": [
    "They simply add",
    "They subtract",
    "They are worked out like series resistance",
    "They are zero"
   ],
   "why": "G_eq = G₁ + G₂ + … + G_N: the equivalent conductance in parallel is the sum of the conductances."
  },
  {
   "q": "In a delta-to-wye conversion, each wye resistor equals…",
   "opts": [
    "The product of the two adjacent resistors divided by the sum of all three",
    "The sum of all three divided by the product",
    "The opposite resistor as it is",
    "Half the opposite resistor"
   ],
   "why": "R₁ = R_bR_c/(R_a+R_b+R_c): the product of the two adjacent resistors over the sum of the delta resistors."
  },
  {
   "q": "A <b>balanced</b> delta has <b>30 Ω</b> in every branch. What is each branch of the equivalent wye?",
   "why": "For a balanced set: R_Y = R_Δ/3 = 30/3 = 10 Ω, and R_Δ = 3R_Y."
  },
  {
   "q": "In example 3.5: <b>R_a = 15</b>, <b>R_b = 10</b>, <b>R_c = 25</b>. Find <b>R₁</b> in ohms.",
   "why": "R₁ = R_bR_c/Σ = (10 × 25)/(15+10+25) = 250/50 = 5 Ω."
  },
  {
   "q": "What does a wye-delta conversion do to the circuit?",
   "opts": [
    "Adds new components",
    "Removes components",
    "Replaces one network with an equivalent one",
    "Changes the source value"
   ],
   "why": "Nothing is added or removed: a three-terminal pattern is replaced by a mathematically equivalent one, so the circuit becomes plain series and parallel."
  }
 ],
 "6": [
  {
   "q": "Nodal analysis is an organised application of which law?",
   "opts": [
    "KVL",
    "KCL",
    "Ohm's law alone",
    "Faraday's law"
   ],
   "why": "Nodal analysis is KCL applied systematically, just as mesh analysis is KVL applied systematically."
  },
  {
   "q": "What voltage is the <b>reference node</b> assumed to sit at?",
   "opts": [
    "Zero volts",
    "The source voltage",
    "Infinity",
    "An unknown to be solved"
   ],
   "why": "The reference node is called ground and is taken as zero volts; every other voltage is measured against it."
  },
  {
   "q": "A circuit has <b>5</b> nodes. How many unknown node voltages does nodal analysis have?",
   "why": "The number of unknowns is n − 1: one node is the reference and the rest are unknown, so 5 − 1 = 4."
  },
  {
   "q": "Which way does current flow through a resistor?",
   "opts": [
    "From lower voltage to higher",
    "From higher voltage to lower",
    "Only as the source dictates",
    "The direction does not matter"
   ],
   "why": "The slides say it plainly: current flows from a higher voltage to a lower one across a resistor, and that fixes the sign of (v_a − v_b)/R."
  },
  {
   "q": "In nodal analysis, the number of simultaneous equations equals…",
   "opts": [
    "The number of nodes",
    "The number of nodes minus one",
    "The number of meshes",
    "The number of sources"
   ],
   "why": "One unknown per non-reference node, so the number of equations is nodes minus one. The mistake is counting the reference node too, which leaves the system short of solvable."
  },
  {
   "q": "In example 1 you have <b>3v₁ − v₂ = 20</b> and <b>v₂ = 20 V</b>. Find <b>v₁</b> in volts.",
   "why": "3v₁ = 20 + 20 = 40, so v₁ = 40/3 = 13.333 V."
  },
  {
   "q": "In <b>Cramer's rule</b>, an unknown equals…",
   "opts": [
    "Δ ÷ Δ₁",
    "Δ₁ ÷ Δ",
    "Δ₁ × Δ",
    "Δ₁ − Δ"
   ],
   "why": "v₁ = Δ₁/Δ and v₂ = Δ₂/Δ: the determinant with that column replaced, divided by the original determinant."
  },
  {
   "q": "When is a <b>supernode</b> formed?",
   "opts": [
    "When a voltage source sits between the reference and a node",
    "When a voltage source sits between two non-reference nodes",
    "When a current source sits in a single mesh",
    "When there are no sources at all"
   ],
   "why": "That is case 2 exactly: a voltage source, independent or dependent, between two non-reference nodes, so you wrap both nodes and the source together."
  },
  {
   "q": "Which statement about a supernode is <b>correct</b>?",
   "opts": [
    "It has a voltage of its own",
    "It has no voltage of its own and needs both KCL and KVL",
    "It is solved with KCL alone",
    "It is treated as a current source"
   ],
   "why": "Its properties: no voltage of its own, the source inside gives the constraint equation, and it needs KCL and KVL together."
  },
  {
   "q": "In example 3: <b>v₁ = −7.333 V</b> and <b>v₂ = v₁ + 2</b>. Find <b>v₂</b> in volts.",
   "why": "v₂ = −7.333 + 2 = −5.333 V, and the 2 V gap matches the constraint equation."
  },
  {
   "q": "Where does the supernode's <b>constraint equation</b> come from?",
   "opts": [
    "From KVL around the voltage source",
    "From KCL at the reference node",
    "From Ohm's law",
    "From the number of nodes"
   ],
   "why": "You apply KVL to the supernode, redrawing the circuit around the source, and read off the fixed voltage difference between the two nodes."
  },
  {
   "q": "In example 2: <b>v₁ = 4.8 V</b> and <b>v₁ = 2v₂</b>. Find <b>v₂</b> in volts.",
   "why": "v₂ = v₁/2 = 4.8/2 = 2.4 V, and elimination or Cramer's rule gives the same result."
  },
  {
   "q": "A voltage source sits between the reference node and a non-reference node. That node's voltage is…",
   "opts": [
    "An unknown to be solved",
    "Equal to the source value",
    "Always zero",
    "Always negative"
   ],
   "why": "That is case 1: the node voltage is known straight from the source, which drops the number of unknowns by one."
  },
  {
   "q": "In example 1: <b>v₁ = 13.333 V</b> across a <b>2 Ω</b> resistor to ground. What current flows in it?",
   "why": "Ohm's law: i = v₁/2 = 13.333/2 = 6.667 A. Once the node voltages are known, any current is easy."
  },
  {
   "q": "What does KCL say exactly?",
   "opts": [
    "The algebraic sum of voltages around a closed path is zero",
    "The algebraic sum of currents entering a node is zero",
    "Voltage equals current times resistance",
    "Equivalent resistance is the sum of the resistances"
   ],
   "why": "KCL: the algebraic sum of currents entering a node, or a closed boundary, is zero, and that is the basis of nodal analysis."
  }
 ],
 "7": [
  {
   "q": "Mesh analysis is an organised application of which law?",
   "opts": [
    "KCL",
    "KVL",
    "Ohm's law alone",
    "Coulomb's law"
   ],
   "why": "Mesh analysis is KVL applied systematically to each mesh, just as nodal analysis is KCL applied systematically."
  },
  {
   "q": "What is a <b>mesh</b>?",
   "opts": [
    "Any closed path",
    "A loop with no other loop inside it",
    "Any branch holding a resistor",
    "An open path"
   ],
   "why": "A mesh is a loop that contains no other loop inside it. A loop is the wider idea: any closed path that never repeats a node."
  },
  {
   "q": "To which kind of circuit does mesh analysis apply?",
   "opts": [
    "All circuits",
    "Planar circuits only",
    "Only circuits with a current source",
    "Only circuits with two resistors"
   ],
   "why": "It is less general than nodal analysis: it works only on circuits that can be drawn without any branch crossing another."
  },
  {
   "q": "A planar circuit has <b>3</b> meshes. How many KVL equations will you write?",
   "why": "The number of equations equals the number of meshes: each mesh has one unknown current and one KVL equation."
  },
  {
   "q": "For a branch shared by two meshes, the real current in it equals…",
   "opts": [
    "i₁ + i₂",
    "i₁ − i₂",
    "i₁ × i₂",
    "Always zero"
   ],
   "why": "A shared branch carries the difference of the two mesh currents, because each current runs through it in its own direction."
  },
  {
   "q": "In example 1, <b>i₁ = 1 A</b> and <b>i₂ = 1 A</b>. What current flows in the shared branch <b>I₃</b>?",
   "why": "I₃ = i₁ − i₂ = 1 − 1 = 0: no current crosses the middle branch."
  },
  {
   "q": "If a current source sits in <b>only one mesh</b>, what do you do?",
   "opts": [
    "Form a supermesh",
    "That mesh current equals the source value and the rest is solved normally",
    "Convert it to a voltage source",
    "Drop that mesh"
   ],
   "why": "That is case 1. In the slide's example i₂ = −5 A, and you write KVL for the other mesh only."
  },
  {
   "q": "When does a <b>supermesh</b> arise?",
   "opts": [
    "When two meshes share a current source",
    "When two meshes share a voltage source",
    "When there is no current source",
    "When the circuit is non-planar"
   ],
   "why": "A current source, independent or dependent, sitting between two meshes makes a supermesh. A voltage source between two nodes is the supernode of nodal analysis."
  },
  {
   "q": "A supermesh has no current of its own, so what does it need?",
   "opts": [
    "KVL only",
    "KCL only",
    "Both KVL and KCL",
    "Nothing at all"
   ],
   "why": "Its properties: no current of its own, the current source inside gives the constraint equation, and it needs KVL and KCL together."
  },
  {
   "q": "In the supermesh example: <b>6i₁ + 14i₂ = 20</b> and <b>i₂ = i₁ + 6</b>. Find <b>i₁</b> in amperes.",
   "why": "Substituting: 6i₁ + 14(i₁+6) = 20, so 20i₁ = −64 and i₁ = −3.2 A, with i₂ = 2.8 A."
  },
  {
   "q": "After KVL on the supermesh, where do you apply KCL?",
   "opts": [
    "At the reference node",
    "At a node in the branch where the two meshes meet",
    "At any distant node",
    "KCL is not used at all"
   ],
   "why": "KCL at the junction node gives the constraint equation, as in i₂ = i₁ + 6 in the slide's example."
  },
  {
   "q": "In example 2, <b>i₃ = 3.93 A</b>. From <b>5i₄ − 4i₃ = −5</b>, find <b>i₄</b> in amperes.",
   "why": "5i₄ = 4i₃ − 5 = 15.72 − 5 = 10.72, so i₄ = 2.144 A, matching the worked solution."
  },
  {
   "q": "If what you want is <b>node voltages</b>, which method fits better?",
   "opts": [
    "Mesh analysis",
    "Nodal analysis",
    "Series-parallel reduction",
    "Cramer's rule on any equations"
   ],
   "why": "The slides say it: node voltages point to nodal analysis, and branch or mesh currents point to mesh analysis."
  },
  {
   "q": "What does a negative mesh current mean?",
   "opts": [
    "The solution is wrong",
    "The real direction is opposite to the one assumed",
    "The resistance is negative",
    "The source is faulty"
   ],
   "why": "A negative sign says the current runs against the assumed direction; the magnitude is still correct."
  }
 ],
 "8": [
  {
   "q": "Which is the best description of <b>voltage</b>?",
   "opts": [
    "The rate at which charge flows at a point",
    "The opposition to current flow",
    "A potential difference between two points",
    "The charge stored per second"
   ],
   "why": "Voltage is the potential difference between two points. The rate of charge flow is current, and opposition to flow is resistance."
  },
  {
   "q": "What is the unit of <b>conductance</b>?",
   "opts": [
    "The ohm Ω",
    "The farad F",
    "The henry H",
    "The siemens S"
   ],
   "why": "Conductance G = 1/R and its unit is the siemens. The ohm is resistance, the farad is capacitance and the henry is inductance."
  },
  {
   "q": "Which group contains <b>passive</b> components only?",
   "opts": [
    "Diode, transistor and resistor",
    "Resistor, capacitor and inductor",
    "Transistor, diode and integrated circuit",
    "Battery, transistor and capacitor"
   ],
   "why": "A resistor, a capacitor and an inductor are all passive: none needs an external source. Diodes, transistors and batteries are not."
  },
  {
   "q": "<b>Current</b> is the rate of change with time of what?",
   "opts": [
    "Resistance",
    "Electric charge",
    "Voltage",
    "Energy"
   ],
   "why": "i = Δq/Δt: the rate at which charge changes with time, which is why its unit is the ampere, one coulomb per second."
  },
  {
   "q": "An ideal independent voltage source delivers a fixed voltage that is…",
   "opts": [
    "Controlled by a current in another branch",
    "Independent of any other variable in the circuit",
    "Always zero",
    "Set by the load resistance alone"
   ],
   "why": "An independent source does not depend on any other quantity in the circuit. A source that does depend on another quantity is a dependent source."
  },
  {
   "q": "How is Ohm's law for a resistor written?",
   "opts": [
    "v = iR",
    "v = i/R",
    "i = vR",
    "R = vi"
   ],
   "why": "v = iR, from which i = v/R and R = v/i. The forms v = i/R and i = vR are dimensionally wrong."
  },
  {
   "q": "For the same material and cross-section, making a conductor longer makes its resistance…",
   "opts": [
    "Smaller",
    "The same",
    "Zero",
    "Larger"
   ],
   "why": "R = ρL/A: resistance rises in direct proportion to length. A longer wire means a larger resistance."
  },
  {
   "q": "An <b>ideal short circuit</b> is represented by what?",
   "opts": [
    "Infinite resistance",
    "Zero current in every case",
    "Infinite voltage across it",
    "Zero resistance"
   ],
   "why": "An ideal short is zero resistance, so the voltage across it is zero and the current is set by the rest of the circuit. The opposite is the open circuit: infinite resistance."
  },
  {
   "q": "What is a <b>loop</b>?",
   "opts": [
    "Any open path between two points",
    "A single point where branches meet",
    "A set of resistors sharing the same current",
    "A closed path that returns to where it started"
   ],
   "why": "A loop is a closed path that returns to its starting point. The point where branches meet is a node."
  },
  {
   "q": "At a node, 2 A and 3 A enter and one current leaves. What is the leaving current?",
   "opts": [
    "5 A",
    "1 A",
    "6 A",
    "0.5 A"
   ],
   "why": "KCL: in equals out, so 2 + 3 = 5 A leaves."
  },
  {
   "q": "For two resistors in parallel, what is the voltage across each?",
   "opts": [
    "The same value",
    "It splits in proportion to resistance",
    "Always zero",
    "Always different if the resistances differ"
   ],
   "why": "Parallel elements share the same voltage between the same two nodes; it is the current that splits."
  },
  {
   "q": "For resistors in parallel, what is the equivalent conductance?",
   "opts": [
    "The product of the resistances",
    "The sum of the individual conductances",
    "The sum of the individual resistances",
    "The reciprocal of the sum of the conductances"
   ],
   "why": "G_eq = G₁ + G₂ + …, because conductances add in parallel while resistances add in series."
  },
  {
   "q": "Three equal star resistors of 4 Ω each. What is each side of the equivalent triangle?",
   "opts": [
    "4 Ω",
    "12 Ω",
    "8 Ω",
    "16 Ω"
   ],
   "why": "The balanced case: R_Δ = 3R_Y = 3 × 4 = 12 Ω."
  },
  {
   "q": "A voltage source sits between a non-reference node and the reference node. What does it fix directly?",
   "opts": [
    "The current in every resistor",
    "The resistance of the source",
    "The number of independent loops",
    "That node's voltage with respect to ground"
   ],
   "why": "That is case 1: the node takes its voltage straight from the source, which saves you a whole unknown."
  },
  {
   "q": "In the bridge example: given 12.5 ∥ 17.5 = 7.292, 15 ∥ 35 = 10.5 and 70 ∥ 30 = 21 Ω, find R_ab in ohms (three decimals).",
   "why": "(7.292 + 10.5) ∥ 21 = (17.792 × 21)/38.792 = 9.632 Ω: the series pair first, then in parallel with the 21 Ω."
  },
  {
   "q": "In the same example the source is 120 V. What is the total current i in amperes (three decimals)?",
   "why": "i = v_s/R_ab = 120/9.632 = 12.458 A."
  }
 ],
 "9": [
  {
   "q": "What is every atom made of?",
   "opts": [
    "Electrons and protons only",
    "Electrons, protons and neutrons",
    "Protons and neutrons only",
    "Electrons and neutrons only"
   ],
   "why": "An atom is negative electrons plus positive protons plus neutral neutrons, and all three are present in every atom."
  },
  {
   "q": "What does the <b>atomic number</b> equal?",
   "opts": [
    "The number of neutrons",
    "The number of protons in the nucleus",
    "The number of shells",
    "The number of valence electrons"
   ],
   "why": "The atomic number is the number of protons, and in a neutral atom it also equals the number of electrons."
  },
  {
   "q": "In a neutral atom, what is the net charge?",
   "opts": [
    "Positive",
    "Negative",
    "Zero",
    "It depends on the number of neutrons"
   ],
   "why": "The number of electrons equals the number of protons, so the positive charges cancel the negative ones and the net charge is zero."
  },
  {
   "q": "What does the <b>Bohr model</b> say the electrons do?",
   "opts": [
    "They sit still inside the nucleus",
    "They travel around the nucleus in different orbits like planets",
    "They move only in straight lines",
    "They swap places with the protons"
   ],
   "why": "Bohr proposed the planetary structure: electrons travelling in orbits around the nucleus, the way planets orbit the sun."
  },
  {
   "q": "How does the energy of electrons near the nucleus compare with those further out?",
   "opts": [
    "Less energy",
    "More energy",
    "Exactly the same energy",
    "No energy at all"
   ],
   "why": "The closer to the nucleus, the lower the energy and the tighter the binding. The further out, the higher the energy and the weaker the pull."
  },
  {
   "q": "In what form do electron energies exist inside the atom?",
   "opts": [
    "A continuous range, any value at all",
    "Only specific discrete values",
    "Always zero",
    "Randomly changing"
   ],
   "why": "The values are discrete: an electron may occupy certain levels only, which is why it orbits at discrete distances."
  },
  {
   "q": "What is the maximum number of electrons in the third shell (n = 3)?",
   "opts": [
    "8",
    "18",
    "32",
    "2"
   ],
   "why": "N_e = 2n² = 2 × 9 = 18 electrons. The first shell holds 2, the second 8 and the fourth 32."
  },
  {
   "q": "What is the outermost shell of an atom called?",
   "opts": [
    "The conduction shell",
    "The valence shell",
    "The energy shell",
    "The nucleus shell"
   ],
   "why": "The outer shell is the valence shell, its electrons are the valence electrons, and they are the basis of conduction."
  },
  {
   "q": "What is the loss of a valence electron after gaining enough energy called?",
   "opts": [
    "Recombination",
    "Ionization",
    "Conduction",
    "Doping"
   ],
   "why": "Losing a valence electron is ionization, the result is a positive ion, and the electron that left is a free electron."
  },
  {
   "q": "What is an atom that has gained an extra electron called?",
   "opts": [
    "A positive ion",
    "A negative ion",
    "A neutral atom",
    "A free molecule"
   ],
   "why": "Gaining an electron gives extra negative charge, so a negative ion. Losing one gives a positive ion."
  },
  {
   "q": "Which are the best examples of insulators?",
   "opts": [
    "Copper, silver and aluminium",
    "Silicon and germanium",
    "Rubber, plastics, glass, mica and quartz",
    "Gold, silver and copper"
   ],
   "why": "Insulators are mostly compounds of very high resistivity with tightly bound valence electrons: rubber, plastics, glass, mica, quartz."
  },
  {
   "q": "The best conductors are single elements with how many valence electrons?",
   "opts": [
    "One, bound very weakly",
    "Four",
    "Five",
    "Eight"
   ],
   "why": "Copper, silver, gold and aluminium each have one loosely bound valence electron, which becomes a free electron easily."
  },
  {
   "q": "Elemental semiconductors such as silicon and germanium have how many valence electrons?",
   "opts": [
    "2",
    "3",
    "4",
    "5"
   ],
   "why": "Four valence electrons, which is exactly what lets them form covalent bonds with four neighbours."
  },
  {
   "q": "Why is silicon preferred over germanium in manufacturing?",
   "opts": [
    "Only because it is cheaper",
    "Because germanium's valence electrons sit in the fourth shell and need less energy to break free, which gives a large reverse current at high temperature",
    "Because germanium is an insulator",
    "Because silicon has five valence electrons"
   ],
   "why": "Ge: valence electrons in shell 4 mean higher energy and less escape energy, so it is thermally unstable and its reverse current is excessive, which is why silicon is the most used."
  },
  {
   "q": "What is the <b>band gap</b>?",
   "opts": [
    "The distance between two atoms",
    "The energy difference between the valence band and the conduction band",
    "The number of electrons in a shell",
    "The resistance of the material"
   ],
   "why": "The band gap is the energy difference between the valence band and the conduction band. An electron needs that much energy to cross and become free."
  },
  {
   "q": "A silicon atom shares electrons with 4 neighbours. How many electrons end up around it?",
   "why": "Each atom shares one electron with each of four neighbours: its own 4 plus 4 shared gives 8 electrons, which is chemical stability."
  }
 ],
 "10": [
  {
   "q": "Where can an atom's electrons exist?",
   "opts": [
    "At any energy they like",
    "Only inside prescribed energy bands",
    "Only in the nucleus",
    "In the space around the atom"
   ],
   "why": "Electrons exist only inside prescribed energy bands, and between one band and the next is a gap that holds no electrons."
  },
  {
   "q": "In a pure, unexcited silicon crystal, what is in the conduction band?",
   "opts": [
    "It is full of electrons",
    "It holds one electron",
    "It is completely empty",
    "It holds holes only"
   ],
   "why": "Unexcited, there are no electrons at all in the conduction band: they are all in the valence band, so nothing conducts."
  },
  {
   "q": "What lifts valence electrons across the gap at room temperature?",
   "opts": [
    "Thermal energy",
    "A magnetic field",
    "The applied voltage alone",
    "Doping"
   ],
   "why": "Room temperature is enough: thermal energy lifts some electrons from the valence band into the conduction band."
  },
  {
   "q": "When an electron jumps to the conduction band, what does it leave behind in the valence band?",
   "opts": [
    "A proton",
    "A neutron",
    "A hole",
    "Another electron"
   ],
   "why": "Every electron lifted to the conduction band leaves a hole in the valence band. The two together are an electron-hole pair."
  },
  {
   "q": "When does <b>recombination</b> happen?",
   "opts": [
    "When an electron in the conduction band loses its energy and falls into a hole",
    "When a hole moves into the nucleus",
    "When pentavalent impurities are added",
    "When reverse voltage is applied"
   ],
   "why": "Recombination is an electron from the conduction band losing its energy and falling back into a hole, so both disappear."
  },
  {
   "q": "With a voltage applied to pure silicon, which way are the free electrons pulled?",
   "opts": [
    "Towards the negative end",
    "Towards the positive end",
    "They do not move at all",
    "Perpendicular to the field"
   ],
   "why": "Electrons are negative, so they are pulled towards the positive terminal. Conventional current runs the opposite way."
  },
  {
   "q": "How is <b>hole current</b> produced?",
   "opts": [
    "A free electron rises to the conduction band",
    "A valence electron moves into a nearby hole and leaves a hole where it was",
    "Protons move",
    "Neutrons ionize"
   ],
   "why": "The hole appears to move because a valence electron moves into the hole beside it and leaves a hole behind, so the hole travels the opposite way."
  },
  {
   "q": "What makes up conduction in a semiconductor?",
   "opts": [
    "Free electrons moving in the conduction band and holes moving in the valence band",
    "Protons moving",
    "Ions moving through space",
    "Neutrons moving"
   ],
   "why": "Conduction is either free electrons in the conduction band or holes in the valence band, the latter really being neighbouring valence electrons moving."
  },
  {
   "q": "What is <b>doping</b>?",
   "opts": [
    "Heating the material to a high temperature",
    "The controlled addition of impurities to a pure material to raise the number of current carriers",
    "Removing all impurities",
    "Coating the material with metal"
   ],
   "why": "Doping is adding precisely calculated impurities to a pure semiconductor to raise the number of current carriers, electrons or holes."
  },
  {
   "q": "Which group is entirely pentavalent impurities?",
   "opts": [
    "Boron · indium · gallium",
    "Arsenic · phosphorus · bismuth · antimony",
    "Silicon · germanium",
    "Copper · silver · gold"
   ],
   "why": "Pentavalent means five valence electrons: As · P · Bi · Sb. B · In · Ga are trivalent, with three."
  },
  {
   "q": "What is a pentavalent atom that gives up an electron called?",
   "opts": [
    "An acceptor atom",
    "A donor atom",
    "A neutral atom",
    "A negatively ionized atom"
   ],
   "why": "A pentavalent atom gives away its extra electron, so it is a donor. A trivalent atom takes an electron, so it is an acceptor."
  },
  {
   "q": "In n-type material, what are the minority carriers?",
   "opts": [
    "Electrons",
    "Holes",
    "Protons",
    "Neutrons"
   ],
   "why": "In n-type the electrons are the majority from doping, and the few holes come from thermal generation only, so they are the minority."
  },
  {
   "q": "Which group is entirely trivalent impurities?",
   "opts": [
    "Arsenic · phosphorus · antimony",
    "Boron · indium · gallium",
    "Silicon · germanium · carbon",
    "Aluminium · copper · silver"
   ],
   "why": "Trivalent means three valence electrons: B · In · Ga. They create holes, which is why they are called acceptors."
  },
  {
   "q": "In p-type material, what are the majority carriers?",
   "opts": [
    "Free electrons",
    "Holes",
    "Positive ions",
    "Neutrons"
   ],
   "why": "P-type is doped with trivalent atoms, each adding a hole, so holes are the majority and free electrons the minority."
  },
  {
   "q": "What does the <b>barrier potential</b> depend on?",
   "opts": [
    "The material type, the amount of doping and the temperature",
    "Only the length of the wire",
    "Only the cross-section",
    "Only the colour of the package"
   ],
   "why": "The barrier depends on the semiconductor material, the doping level and the temperature, all three of which affect the width of the depletion region and its field."
  },
  {
   "q": "How many valence electrons does a <b>pentavalent</b> atom have?",
   "why": "Pentavalent means five valence electrons: four go into bonds with silicon atoms and the fifth becomes a free conduction electron."
  }
 ],
 "11": [
  {
   "q": "In how many directions does a diode conduct current?",
   "opts": [
    "Both directions",
    "One direction only",
    "Neither direction",
    "It depends on temperature"
   ],
   "why": "A diode conducts one way and blocks the other, and that is the basis of its use in circuits."
  },
  {
   "q": "What is applying an external voltage across a diode's terminals to get a response called?",
   "opts": [
    "Doping",
    "Biasing",
    "Ionization",
    "Recombination"
   ],
   "why": "Biasing is you applying an external voltage across the diode terminals, giving three cases: none, reverse, forward. The mistake is treating it as a property inside the diode."
  },
  {
   "q": "What is a modern diode built from?",
   "opts": [
    "Two doped regions with a p-n junction between them",
    "An inductor and a capacitor",
    "Plain metal",
    "Two transistors"
   ],
   "why": "A diode is two doped silicon regions, p and n, with a p-n junction and a depletion region between them, and it has two terminals."
  },
  {
   "q": "What is the <b>p</b> region of a diode called?",
   "opts": [
    "The cathode",
    "The anode",
    "The depletion",
    "The junction"
   ],
   "why": "The p region is the anode (A) and the n region is the cathode (K). Reversing them makes you read the diode current direction backwards."
  },
  {
   "q": "What is the <b>n</b> region of a diode called?",
   "opts": [
    "The anode",
    "The cathode",
    "The barrier",
    "The shell"
   ],
   "why": "The n region is the cathode (K), the terminal current leaves from under forward bias."
  },
  {
   "q": "How is the cathode usually marked on a diode package?",
   "opts": [
    "With a band, a tab or another mark on the body",
    "Always by a white body colour",
    "By a number printed on the lead",
    "It is never marked"
   ],
   "why": "The cathode is usually marked with a band, a tab or another mark, and where a terminal is tied to the case, the case itself is the cathode."
  },
  {
   "q": "If one terminal is tied to the metal case, what is the case?",
   "opts": [
    "The anode",
    "The cathode",
    "An insulator",
    "A floating terminal"
   ],
   "why": "In those packages the case itself is the cathode, which is why you check the package type before fitting it."
  },
  {
   "q": "What are the three bias choices in the lecture?",
   "opts": [
    "No bias · reverse bias · forward bias",
    "Doping · ionization · recombination",
    "Series · parallel · mixed",
    "DC · AC · pulsed"
   ],
   "why": "Three cases: no bias V_D equals zero, reverse bias V_D below zero, forward bias V_D above zero. The mistake is memorising two cases and forgetting no-bias."
  },
  {
   "q": "With no bias, what is the diode voltage V_D?",
   "opts": [
    "Zero volts",
    "A large negative value",
    "A large positive value",
    "Infinite"
   ],
   "why": "With no applied voltage V_D = 0, the diode is at equilibrium, and the net current is zero."
  },
  {
   "q": "Under reverse bias, what happens to the depletion region?",
   "opts": [
    "It narrows",
    "It widens",
    "It disappears",
    "It does not change"
   ],
   "why": "Reverse bias increases the uncovered ions on both sides, so the depletion region widens and the barrier grows."
  },
  {
   "q": "Under reverse bias, what happens to the majority-carrier flow?",
   "opts": [
    "It rises",
    "It stays the same",
    "It falls to practically zero",
    "It doubles"
   ],
   "why": "The wider region puts a very large barrier in front of the majority carriers, so their flow drops to almost zero."
  },
  {
   "q": "What is the current flowing under reverse bias called?",
   "opts": [
    "The reverse saturation current",
    "The short-circuit current",
    "The load current",
    "The ionization current"
   ],
   "why": "It is the reverse saturation current I_S, and it comes from minority carriers, which bias does not affect."
  },
  {
   "q": "What happens to the minority carriers under reverse bias?",
   "opts": [
    "The number entering the depletion region does not change",
    "They vanish entirely",
    "They rise exponentially",
    "They turn into holes"
   ],
   "why": "The number of minority carriers reaching the depletion region stays the same as with no bias, so they keep moving in the same quantity, which is why I_S exists."
  },
  {
   "q": "Under forward bias, what happens to the depletion region?",
   "opts": [
    "It widens",
    "It narrows",
    "It vanishes at once",
    "It does not change"
   ],
   "why": "Forward voltage pushes the electrons and holes to recombine with the ions near the boundary, so the depletion region narrows."
  },
  {
   "q": "As the forward voltage rises, what does the current do?",
   "opts": [
    "It rises exponentially",
    "It falls",
    "It stays constant",
    "It becomes zero"
   ],
   "why": "As the voltage rises the region keeps narrowing until electrons pour across, and the current rises exponentially."
  },
  {
   "q": "How do the minority carriers change under forward bias?",
   "opts": [
    "They rise exponentially",
    "They do not change in magnitude",
    "They become zero",
    "They halve"
   ],
   "why": "The minority-carrier current keeps the same magnitude under forward bias; what changes sharply is the majority current."
  }
 ],
 "12": [
  {
   "q": "What does an op amp behave like in a circuit?",
   "opts": [
    "A voltage-controlled voltage source",
    "A variable resistor",
    "A capacitor",
    "An independent current source"
   ],
   "why": "In a circuit the op amp behaves as a voltage-controlled voltage source: its output is a voltage, controlled by a voltage. The mistake is thinking the output is a current, or that a current controls it."
  },
  {
   "q": "Which pin of the DIP-8 package is the output?",
   "why": "The pins that matter: 2 inverting · 3 non-inverting · 6 output · 7 V+ · 4 V−."
  },
  {
   "q": "What is pin 2 of the op amp called?",
   "opts": [
    "The non-inverting input",
    "The inverting input",
    "The output",
    "The negative supply"
   ],
   "why": "2 = inverting input, 3 = non-inverting input, 6 = output, 4 = V−."
  },
  {
   "q": "What are the properties of the ideal amplifier?",
   "opts": [
    "A ≈ ∞, Ri ≈ ∞ and Ro ≈ 0",
    "A = 1, Ri = 0 and Ro ≈ ∞",
    "A ≈ ∞, Ri = 0 and Ro ≈ ∞",
    "A = 0, Ri ≈ ∞ and Ro = 0"
   ],
   "why": "Ideal means infinite open-loop gain, infinite input resistance and zero output resistance."
  },
  {
   "q": "What does i1 = i2 = 0 mean in the ideal amplifier?",
   "opts": [
    "No current enters either input terminal",
    "The input current is infinite",
    "Current enters the inverting terminal only",
    "The output is zero"
   ],
   "why": "Infinite input resistance means no current flows into the terminals, so all of it goes through the external resistors."
  },
  {
   "q": "What is v1 = v2 in the ideal amplifier called?",
   "opts": [
    "A virtual short",
    "A real short by a wire",
    "An open circuit",
    "Saturation"
   ],
   "why": "v_d = v2 − v1 = 0 means no voltage between the terminals even though they are not wired together: that is the virtual short."
  },
  {
   "q": "In the equivalent model: v2 = 3 V, v1 = 1 V and A = 100. Find vo in volts.",
   "why": "vo = A(v2 − v1) = 100 × (3 − 1) = 200 V."
  },
  {
   "q": "An inverting amplifier has R1 = 10 kΩ, Rf = 50 kΩ and an input of 0.2 V. Find vo in volts.",
   "why": "vo = −(Rf/R1)vi = −(50/10)(0.2) = −1 V."
  },
  {
   "q": "The slide's example: vi = 0.5 V with R1 = 10 kΩ and Rf = 25 kΩ in an inverting amplifier. What is vo?",
   "why": "vo = −2.5 × 0.5 = −1.25 V, since the gain is −25/10 = −2.5."
  },
  {
   "q": "In the same example, what is the current in the 10 kΩ resistor, in microamperes?",
   "why": "i = (vi − 0)/R1 = 0.5/(10 × 10³) = 50 µA, because the inverting node sits at zero volts."
  },
  {
   "q": "A non-inverting amplifier has R1 = 2 kΩ and Rf = 18 kΩ. What is the gain?",
   "why": "vo/vi = 1 + Rf/R1 = 1 + 9 = 10."
  },
  {
   "q": "The slide's example: 6 V through 4 kΩ on the inverting side, 4 V on the non-inverting side, feedback 10 kΩ. What is vo?",
   "why": "va = vb = 4, and (6−4)/4 = (4−vo)/10 gives 5 = 4 − vo, so vo = −1 V."
  },
  {
   "q": "A summer: 2 V through 5 kΩ, 1 V through 2.5 kΩ, feedback 10 kΩ. What is vo in volts?",
   "why": "vo = −[(10/5)(2) + (10/2.5)(1)] = −(4 + 4) = −8 V."
  },
  {
   "q": "What exactly does a summing amplifier do?",
   "opts": [
    "It produces the weighted sum of its inputs, inverted",
    "It produces the difference of two inputs",
    "It amplifies a single input",
    "It converts AC to DC"
   ],
   "why": "vo = −Rf(va/Ra + vb/Rb + …): each input is scaled by its resistor ratio and the sum is inverted."
  },
  {
   "q": "One stage has gain 5 and the next gain 3.5. What is the overall gain?",
   "why": "The overall gain is the product: 5 × 3.5 = 17.5, not 8.5."
  },
  {
   "q": "Cascade example: the input is 20 mV and the overall gain is 17.5. What is vo in millivolts?",
   "why": "100 mV after the first stage, then (1 + 10/4) × 100 = 350 mV after the second."
  },
  {
   "q": "What kind of signal does a difference amplifier reject?",
   "opts": [
    "The common-mode signal",
    "The differential signal",
    "High-frequency signals",
    "DC"
   ],
   "why": "Its job is to amplify the difference between the inputs and reject whatever appears on both of them."
  },
  {
   "q": "If R2/R1 = R4/R3 in a difference amplifier, what does the output become?",
   "opts": [
    "vo = (R2/R1)(v2 − v1)",
    "vo = (R2/R1)(v1 + v2)",
    "vo = 0 always",
    "vo = v2 + v1"
   ],
   "why": "When the ratios are equal, the general form collapses to vo = (R2/R1)(v2 − v1): a fixed gain on the difference."
  }
 ]
};
