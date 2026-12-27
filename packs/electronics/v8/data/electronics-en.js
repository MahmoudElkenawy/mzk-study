/* data/electronics-en.js — النسخة الإنجليزية (الأساسية) مع سطر عربي مساند تحت كل بلوك.
   الشكل: window.STUDY_EN[lectureNumber][sectionId] = html
   لو القسم مش موجود هنا، المنصة بتعرض النص الأصلي زي ما هو. */
window.STUDY_EN = window.STUDY_EN || {};

window.STUDY_EN[1] = {

  /* ================= 01 · why ================= */
  why: `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A computer is an <span class="en">electronic device</span><span class="g">جهاز إلكتروني</span>. It cannot operate without <b>electrical power</b>. Power is not an accessory in a computer; it is the reason the device exists at all.</p>
  </div>
  <div class="ar">الكمبيوتر جهاز إلكتروني، وما ينفعش يشتغل من غير طاقة كهربية. الكهربا مش رفاهية في الجهاز، هي اللي بتخليه موجود أصلًا.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Inside the computer, data and information are <b>represented, processed and transmitted</b> as <span class="en">electrical signals</span><span class="g">إشارات كهربية</span>. The 0 and 1 you hear about are, physically, differences of voltage and currents flowing through wires.</p>
  </div>
  <div class="ar">جوه الكمبيوتر، البيانات والمعلومات بتتمثل وتتعالج وتتنقل على هيئة إشارات كهربية. يعني الـ 0 و 1 اللي بتسمع عنهم = فروق جهد وتيارات على الأسلاك.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Electrical energy is delivered and used in <b>different forms</b>. The same idea repeats in every device, from a mobile phone to a data centre.</p>
  </div>
  <div class="ar">الطاقة الكهربية بتتقدم وتُستخدم بأشكال مختلفة، ونفس الفكرة بتتكرر في كل جهاز من الموبايل للداتا سنتر.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>As a Computer Science student you need the <b>basic electrical and electronic principles</b> so you understand how the computer works and how its internal components operate, not only how to write code that runs on top of them.</p>
  </div>
  <div class="ar">كطالب حاسبات، محتاج تفهم المبادئ الكهربية والإلكترونية الأساسية عشان تفهم الكمبيوتر شغال إزاي ومكوناته الداخلية بتشتغل، مش بس تكتب كود فوقه.</div>
</div>
`,

  /* ================= 04 · ex-basics ================= */
  "ex-basics": `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Each example follows the same routine: read the question, try it yourself, then press <b>“Next step”</b>. Every step carries the reason it was taken, so the method is what you learn, not the number.</p>
  </div>
  <div class="ar">كل مثال: اقرأ السؤال، حاول تحله بنفسك، وبعدين اضغط «الخطوة اللي بعدها». كل خطوة معاها سببها.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 1</span><h4>Find the current from charge and time</h4></div>
  <div class="ex-body">
    <div class="q">A charge of <span class="mth">24 C</span> passes a point in a wire in <span class="mth">6 s</span>. Find the current <span class="mth">i</span>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Write the law: <span class="mth">i = Δq / Δt</span>
        <span class="why">Because current is the charge passing a point per unit time — this is the definition, not a formula to memorise separately.</span>
        <div class="ar">نكتب القانون: التيار = الشحنة اللي بتعدّي في وحدة الزمن.</div></div></div>
      <div class="step"><span class="k">2</span><div>Substitute: <span class="mth">i = 24 / 6</span>
        <span class="why">Both quantities are already in SI units (coulombs and seconds), so no conversion is needed before dividing.</span>
        <div class="ar">نعوّض: ٢٤ كولوم على ٦ ثواني، والوحدتين أساسيتين فمفيش تحويل.</div></div></div>
      <div class="step"><span class="k">3</span><div>Result: <span class="mth">i = 4 A</span>
        <span class="why">The unit is the ampere because a coulomb divided by a second is an ampere.</span>
        <div class="ar">الناتج ٤ أمبير، لأن الكولوم ÷ الثانية = أمبير.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> the current is <span class="mth">4 A</span>. If the same charge passed in <span class="mth">3 s</span> instead, the current would be <span class="mth">8 A</span> — the same charge in less time means a larger current.
      <div class="ar">الخلاصة: التيار ٤ أمبير. ولو نفس الشحنة عدّت في ٣ ثواني، التيار يبقى ٨ أمبير.</div>
    </div>
    <div class="ex-foot">
      <button class="cbtn sm" data-next>Next step ▸</button>
      <button class="cbtn sm ghost" data-all>Show all steps</button>
      <button class="cbtn sm ghost" data-reset>From the start</button>
    </div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 2</span><h4>Find the voltage from work and charge</h4></div>
  <div class="ex-body">
    <div class="q">Moving a charge of <span class="mth">10 C</span> between two points requires <span class="mth">50 J</span> of work. Find the voltage between the two points.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Write the law: <span class="mth">v = w / q</span>
        <span class="why">Voltage is defined as the work done per unit charge moved between the two points.</span>
        <div class="ar">نكتب القانون: الجهد = الشغل على الشحنة.</div></div></div>
      <div class="step"><span class="k">2</span><div>Substitute: <span class="mth">v = 50 / 10</span>
        <span class="why">Work in joules and charge in coulombs, so the result comes out directly in volts.</span>
        <div class="ar">نعوّض: ٥٠ جول على ١٠ كولوم.</div></div></div>
      <div class="step"><span class="k">3</span><div>Result: <span class="mth">v = 5 V</span>
        <span class="why">One joule per coulomb is one volt — the definition of the unit itself.</span>
        <div class="ar">الناتج ٥ فولت، لأن جول لكل كولوم = فولت.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> the potential difference is <span class="mth">5 V</span>. Doubling the charge for the same voltage would double the work needed.
      <div class="ar">الخلاصة: فرق الجهد ٥ فولت. لو ضاعفنا الشحنة بنفس الجهد، الشغل يتضاعف.</div>
    </div>
    <div class="ex-foot">
      <button class="cbtn sm" data-next>Next step ▸</button>
      <button class="cbtn sm ghost" data-all>Show all steps</button>
      <button class="cbtn sm ghost" data-reset>From the start</button>
    </div>
  </div>
</div>
`
};

window.STUDY_EN_TITLES = window.STUDY_EN_TITLES || {};
window.STUDY_EN_TITLES[1] = {
  why: "Why study electronics at all?",
  plan: "Course syllabus and grading",
  quantities: "The three electrical quantities",
  "ex-basics": "Worked examples on the three quantities",
  components: "Components: active and passive",
  resistor: "The resistor and its colour code",
  smd: "Surface-mount resistors (SMD)",
  restypes: "Types of resistor: fixed and variable",
  capacitor: "The capacitor",
  inductor: "The inductor",
  summary: "Lecture recap in half a page"
};

/* ================= 02 · plan ================= */
window.STUDY_EN[1].plan = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>This is the road map: it tells you where we are today and what is coming in the following lectures.</p>
  </div>
  <div class="ar">دي خريطة الطريق: تعرف منها إحنا فين النهاردة، وإيه اللي جاي في المحاضرات الجاية.</div>
</div>

<div class="grid two">
  <div class="card">
    <h3>Course content <span class="g">محتوى المادة · Syllabus</span></h3>
    <ol>
      <li>Introduction <span class="g">مقدمة</span></li>
      <li>Basic concepts: charge, current, voltage, power, energy <span class="g">الشحنة، التيار، الجهد، القدرة، الطاقة</span></li>
      <li>Basic laws: Ohm, Kirchhoff, nodes, branches, loops, capacitors, inductors <span class="g">أوم، كيرشوف، العُقد والفروع والحلقات، المكثفات والملفات</span></li>
      <li>DC circuit analysis methods: nodal analysis and mesh analysis <span class="g">التحليل العقدي وتحليل الشبكات</span></li>
      <li>AC circuit analysis <span class="g">تحليل دوائر التيار المتردد</span></li>
      <li>Introduction to electronics: the atom and the materials used in electronic devices <span class="g">الذرة والمواد المستخدمة في الأجهزة</span></li>
      <li>Semiconductors: conductors and insulators, N-type and P-type <span class="g">أشباه الموصلات: الموصلات والعوازل، نوع N ونوع P</span></li>
      <li>Operational amplifier <span class="g">المضخم العملياتي</span></li>
    </ol>
    <div class="ar">قائمة المحتوى كاملة زي ما هي في الخطة: من المقدمة لحد المضخم العملياتي، بالترتيب اللي هيمشي عليه الترم.</div>
  </div>

  <div class="card amber">
    <h3>Grading <span class="g">توزيع الدرجات</span></h3>
    <div class="tbl-wrap" style="margin-top:10px">
      <table>
        <thead><tr><th>Item</th><th>Mark</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td>Midterm</td><td><b>15</b></td><td>Half-term exam <span class="g">امتحان نصف الترم</span></td></tr>
          <tr><td>Practical</td><td><b>20</b></td><td>Lab work <span class="g">العملي</span></td></tr>
          <tr><td>Oral</td><td><b>5</b></td><td>Oral exam <span class="g">الشفوي</span></td></tr>
          <tr><td>Final</td><td><b>60</b></td><td>End-of-term exam <span class="g">امتحان آخر الترم</span></td></tr>
          <tr><td><b>Total</b></td><td><b>100</b></td><td>·</td></tr>
        </tbody>
      </table>
    </div>
    <div class="callout warn"><span class="ic">🎯</span><div>The practical alone is 20 marks, almost a quarter of the grade. Do not leave it to the end of the term.
      <div class="ar">العملي ٢٠ لوحده · يعني رُبع الدرجة تقريبًا. متسيبوش لآخر الترم.</div>
    </div></div>
  </div>
</div>
`;

/* ================= 03 · quantities ================= */
window.STUDY_EN[1].quantities = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>These are the three quantities you will talk about all term: <b>current</b>, <b>voltage</b> and <b>resistance</b>. Every electrical or electronic circuit is described by them.</p>
  </div>
  <div class="ar">دي الحاجات اللي هتتكلم عنها طول الترم: التيار والجهد والمقاومة. أي دائرة بتتوصف بيهم.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="Simple circuit: battery, resistor, current">
    <defs>
      <marker id="L1s1-arw-en" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/>
      </marker>
      <path id="L1s1-loop-en" d="M150 90 H570 V250 H150 Z" fill="none"/>
    </defs>
    <rect x="0" y="0" width="720" height="340" fill="#080e15"/>
    <path d="M150 90 H331" stroke="#3f5568" stroke-width="3" fill="none"/>
    <path d="M384 90 L570 90 M570 90 L570 250 M570 250 L150 250 M150 250 L150 180" stroke="#3f5568" stroke-width="3" fill="none"/>
    <path d="M150 160 V90" stroke="#3f5568" stroke-width="3" fill="none"/>
    <path d="M332,90 L336.333,74 L345,106 L353.667,74 L362.333,106 L371,74 L379.667,106 L384,90" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
    <text x="358" y="52" fill="#fbbf24" font-size="15" text-anchor="middle">R</text>
    <text x="358" y="132" fill="#94a8bc" font-size="12.5" text-anchor="middle">Resistance · المقاومة</text>
    <line x1="130" y1="160" x2="170" y2="160" stroke="#60a5fa" stroke-width="4"/>
    <line x1="140" y1="180" x2="160" y2="180" stroke="#60a5fa" stroke-width="4"/>
    <text x="186" y="150" fill="#60a5fa" font-size="13">+</text>
    <text x="186" y="196" fill="#60a5fa" font-size="15">−</text>
    <text x="96" y="176" fill="#94a8bc" font-size="12.5" text-anchor="middle">V</text>
    <path d="M420 90 H470" stroke="#2dd4bf" stroke-width="2.5" marker-end="url(#L1s1-arw-en)" class="pulse"/>
    <text x="470" y="76" fill="#2dd4bf" font-size="13" text-anchor="middle">i</text>
    <circle r="4.5" fill="#2dd4bf" opacity=".9"><animateMotion dur="4s" repeatCount="indefinite" rotate="auto"><mpath href="#L1s1-loop-en"/></animateMotion></circle>
    <circle r="4.5" fill="#2dd4bf" opacity=".65"><animateMotion dur="4s" begin="1.3s" repeatCount="indefinite" rotate="auto"><mpath href="#L1s1-loop-en"/></animateMotion></circle>
    <circle r="4.5" fill="#2dd4bf" opacity=".4"><animateMotion dur="4s" begin="2.6s" repeatCount="indefinite" rotate="auto"><mpath href="#L1s1-loop-en"/></animateMotion></circle>
    <text x="360" y="300" fill="#6b8199" font-size="12.5" text-anchor="middle">moving dots = charge travelling a closed loop · الشحنة بتتحرك في مسار مقفول</text>
  </svg></div>
  <figcaption>A simple circuit: a battery (voltage V), a resistor (R), and a wire that returns the current (i). The charge travels in a closed loop.
    <div class="ar">الدائرة البسيطة: بطارية (جهد V) + مقاومة (R) + سلك بيرجع التيار (i). الشحنة بتلف في حلقة مقفولة.</div>
  </figcaption>
  <div class="ctrl"><button data-pause type="button">Pause / resume</button><button data-replay type="button">Slow down</button></div>
</figure>

<div class="grid">
  <div class="card blue">
    <h3>Electric circuit <span class="g">الدائرة الكهربية</span></h3>
    <p>An <span class="en">electric circuit</span><span class="g">دائرة كهربية</span> is a type of <b>network</b> that contains a <b>closed loop</b>, allowing electric current to flow from one point to another.</p>
    <div class="callout"><span class="ic">💡</span><div>“Closed loop” is the key phrase: if the loop is broken anywhere, the current stops. That is why a <span class="en">switch</span><span class="g">مفتاح</span> opens and closes the circuit.
      <div class="ar">«حلقة مقفولة» أهم كلمة: لو الحلقة اتقطعت في أي نقطة، التيار بيقف. عشان كده المفتاح بيفتح الدائرة ويقفلها.</div>
    </div></div>
  </div>

  <div class="card amber">
    <h3>Voltage <span class="g">الجهد</span> <span class="tag">v</span></h3>
    <p>Voltage is the <b>potential difference</b> <span class="g">فرق الجهد</span> between two points. It expresses the amount of <b>work</b> required to move <b>one coulomb</b> of charge from one point to another.</p>
    <div class="formula">
      <span class="lbl">VOLTAGE · WORK PER UNIT CHARGE</span>
      <div class="fx">v = Δw / Δq</div>
      <div class="legend"><span><i>v</i> voltage (volts)</span><span><i>Δw</i> work (joules)</span><span><i>Δq</i> charge (coulombs)</span></div>
    </div>
    <div class="ar">الجهد = فرق الجهد بين نقطتين، وبيعبّر عن الشغل اللازم لتحريك كولوم واحد من الشحنة. v = Δw/Δq.</div>
  </div>

  <div class="card cyan">
    <h3>Current <span class="g">التيار</span> <span class="tag">i</span></h3>
    <p>Current is the <b>flow of electric charge</b> <span class="g">سريان الشحنة</span> through a conductive medium. It expresses how much charge passes a given point per unit time.</p>
    <div class="formula">
      <span class="lbl">CURRENT · CHARGE PER UNIT TIME</span>
      <div class="fx">i = Δq / Δt</div>
      <div class="legend"><span><i>i</i> current (amperes)</span><span><i>Δq</i> charge (coulombs)</span><span><i>Δt</i> time (seconds)</span></div>
    </div>
    <div class="ar">التيار = سريان الشحنة في وسط موصل، وبيعبر عن الشحنة اللي بتعدّي من نقطة في وحدة الزمن. i = Δq/Δt.</div>
  </div>

  <div class="card violet">
    <h3>Resistance <span class="g">المقاومة</span> <span class="tag">R</span></h3>
    <p>Resistance is the <b>opposition</b> to the flow of electric current in a circuit. It limits the movement of electrons and reduces it; resistance slows current down, it does not stop it.</p>
    <div class="ar">المقاومة = معارضة مرور التيار، بتحدّد حركة الإلكترونات وتقلّلها. بتعطّل مش بتمنع.</div>
    <div class="callout"><span class="ic">🔁</span><div>Notice the relationship: <b>voltage</b> is what pushes, <b>resistance</b> is what opposes, and <b>current</b> is the result that flows. In the next lecture (Ohm's law) you see all three in one equation.
      <div class="ar">الجهد هو «اللي بيدفع»، المقاومة هي «اللي بتعاند»، والتيار هو «النتيجة». في المحاضرة الجاية (قانون أوم) هتشوفهم في معادلة واحدة.</div>
    </div></div>
  </div>
</div>
`;

/* ================= 05 · components ================= */
window.STUDY_EN[1].components = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>An electronic circuit is built from different components that work together to perform a particular function. They fall into two basic types.</p>
  </div>
  <div class="ar">الدائرة الإلكترونية بتتكوّن من مكونات بتشتغل مع بعض لتعمل وظيفة معينة، وبتتقسم لنوعين أساسيين.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Active components <span class="g">مكونات نشطة</span></h3>
    <p>Components that <b>control</b> the flow of current or <b>deliver energy</b> to the circuit. In this course the active elements are the sources that deliver energy, and a transistor is active because it controls current using a separate supply. A diode needs a forward bias to conduct, but it is a two-terminal passive nonlinear device, <b>not an active one</b>. electrical energy or <b>supply</b> it in the circuit, and that need an <b>external power source</b> to work.</p>
    <p><b>Examples:</b> <span class="en">sources</span><span class="g">المصادر</span> · <span class="en">transistors</span><span class="g">الترانزستور</span></p>
    <div class="callout warn"><span class="ic">🔌</span><div>What makes an element active here is that it delivers energy or controls current with a separate supply. A diode conducts under forward bias but is still passive.
      <div class="ar">الشرط الحاسم: مصدر طاقة خارجي. من غيره المكوّن النشط مش هيشتغل أصلًا.</div>
    </div></div>
  </div>

  <div class="card violet">
    <h3>Passive components <span class="g">مكونات خاملة</span></h3>
    <p>Components that <b>do not generate</b> electrical energy. They can only <b>store</b> it, <b>release</b> it, or <b>dissipate</b> it in the circuit.</p>
    <p><b>Examples:</b> <span class="en">resistors</span><span class="g">المقاومة</span> · <span class="en">inductors</span><span class="g">الملف</span> · <span class="en">capacitors</span><span class="g">المكثف</span></p>
    <div class="callout good"><span class="ic">✅</span><div>A shortcut worth fixing in your head: <b>R</b> dissipates, <b>C</b> stores in an electric field, <b>L</b> stores in a magnetic field.
      <div class="ar">اختصار يثبّت في دماغك: R تبدّد، C تخزّن في مجال كهربي، L تخزّن في مجال مغناطيسي.</div>
    </div></div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🧩</span><div>These components are combined in different ways to build and operate electrical and electronic circuits, which is what you will do in the lab.
      <div class="ar">المكونات دي بتتجمع بطرق مختلفة عشان تبني وتشغّل الدوائر · وده اللي هتعمله في العملي.</div>
    </div></div>
  </div>
</div>
`;

/* ================= 11 · summary ================= */
window.STUDY_EN[1].summary = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>The whole lecture in six lines.</p></div>
  <div class="ar">المحاضرة كلها في ست سطور.</div>
</div>

<div class="grid">
  <div class="card"><h3>The quantities <span class="g">الكميات</span></h3>
    <p>Current <span class="en">i = Δq/Δt</span> · voltage <span class="en">v = Δw/Δq</span> · resistance is the opposition to current flow.</p>
    <div class="ar">التيار i = Δq/Δt · الجهد v = Δw/Δq · المقاومة = معارضة مرور التيار.</div></div>

  <div class="card"><h3>The circuit <span class="g">الدائرة</span></h3>
    <p>A network with a closed loop that lets current pass from one point to another.</p>
    <div class="ar">شبكة بحلقة مقفولة بتسمح للتيار يمر من نقطة لنقطة.</div></div>

  <div class="card"><h3>Components <span class="g">المكونات</span></h3>
    <p>Active: sources and transistors (they control current with a separate supply). Passive: R, L, C and the diode.</p>
    <div class="ar">نشط: المصادر والترانزستور. خامل: R و L و C والدايود.</div></div>

  <div class="card"><h3>Resistance <span class="g">المقاومة</span></h3>
    <p>Colour bands (4/5/6) or the SMD code. 472 = 4.7 kΩ.</p>
    <div class="ar">باندات ألوان (4/5/6) أو كود SMD. 472 = 4.7 kΩ.</div></div>

  <div class="card"><h3>Capacitor <span class="g">المكثف</span></h3>
    <p>Stores charge in an electric field; the unit is the farad; <span class="en">q = c × v</span>.</p>
    <div class="ar">يخزّن شحنة في مجال كهربي، الوحدة فاراد، q = c × v.</div></div>

  <div class="card"><h3>Inductor <span class="g">الملف</span></h3>
    <p>Opposes change in current through a magnetic field; the unit is the henry.</p>
    <div class="ar">يقاوم التغيير في التيار بمجال مغناطيسي، الوحدة هنري.</div></div>
</div>
`;

/* ================= 06 · resistor ================= */
window.STUDY_EN[1].resistor = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The <span class="en">resistor</span><span class="g">المقاومة</span> is the most common passive component in any circuit, and the first thing you will hold in the lab. It <b>opposes the movement of electrons</b> and <b>controls the amount of current</b> flowing through the circuit. That opposition to current flow is what we call <span class="en">resistance</span><span class="g">المقاومة</span>.</p>
  </div>
  <div class="ar">المقاومة أشهر مكوّن خامل في أي دائرة، وأول حاجة هتمسكها في العملي. بتعارض حركة الإلكترونات وبتتحكم في كمية التيار اللي بيمر.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>Reading the value from colour bands</h3>
    <p>The value is printed on the body as <span class="en">colour bands</span><span class="g">باندات ملونة</span>. Resistors in the market come as <b>4-band</b>, <b>5-band</b> and <b>6-band</b> colour codes.</p>
    <div class="callout"><span class="ic">👀</span><div>Read the bands from the side where the bands are close together. The last band (the tolerance) always sits a little apart from the rest.
      <div class="ar">الباندات بتتقري من الناحية اللي الباندات فيها قريبة من بعض، والباند الأخير (التوليرانس) دايمًا مسافة شوية لوحده.</div>
    </div></div>
  </div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>4-band <span class="g">مقاومة ٤ باندات</span></h3>
    <p>Band 1 and band 2 are the first two <span class="en">significant digits</span><span class="g">أول رقمين معنويين</span>. Band 3 is the <span class="en">multiplier</span><span class="g">المضاعف</span> (a power of ten). Band 4 is the <span class="en">tolerance</span><span class="g">التوليرانس</span>.</p>
    <p class="muted">Example: brown, black, red, gold = 10 × 100 = 1000 Ω ± 5%.</p>
    <div class="ar">الباند الأول والتاني = أول رقمين معنويين، التالت = المضاعف (أس العشرة)، الرابع = التوليرانس. مثال: بني، أسود، أحمر، ذهبي = ١٠ × ١٠٠ = ١٠٠٠ أوم ± ٥٪.</div>
  </div>
  <div class="card violet">
    <h3>5-band and 6-band <span class="g">٥ و ٦ باندات</span></h3>
    <p>Bands 1, 2 and 3 are the significant digits (three digits). Band 4 is the multiplier, band 5 is the tolerance. Same idea with one extra digit in front, so every band shifts one place.</p>
    <p class="muted">A 6-band resistor adds a temperature-coefficient band at the end.</p>
    <div class="ar">في الخمس باندات: أول تلاتة أرقام معنوية، الرابع مضاعف، الخامس توليرانس. نفس الفكرة بس برقم زيادة في الأول فالباندات بتتزحزح خطوة، وفيه نسخة ٦ باندات.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>Colour code <span class="g">جدول الألوان</span></h3>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Colour</th><th>Digit</th><th>Colour</th><th>Digit</th></tr></thead>
        <tbody>
          <tr><td>Black <span class="g">أسود</span></td><td><b>0</b></td><td>Blue <span class="g">أزرق</span></td><td><b>6</b></td></tr>
          <tr><td>Brown <span class="g">بني</span></td><td><b>1</b></td><td>Violet <span class="g">بنفسجي</span></td><td><b>7</b></td></tr>
          <tr><td>Red <span class="g">أحمر</span></td><td><b>2</b></td><td>Grey <span class="g">رمادي</span></td><td><b>8</b></td></tr>
          <tr><td>Orange <span class="g">برتقالي</span></td><td><b>3</b></td><td>White <span class="g">أبيض</span></td><td><b>9</b></td></tr>
          <tr><td>Yellow <span class="g">أصفر</span></td><td><b>4</b></td><td>Gold <span class="g">ذهبي</span></td><td>tolerance only</td></tr>
          <tr><td>Green <span class="g">أخضر</span></td><td><b>5</b></td><td>Silver <span class="g">فضي</span></td><td>tolerance only</td></tr>
        </tbody>
      </table>
    </div>
    <div class="callout warn"><span class="ic">⚠️</span><div>Gold and silver can never be digits. They are only ever a multiplier or a tolerance.
      <div class="ar">الباندات الذهبي والفضي مينفعوش يكونوا أرقام · بس مضاعف أو توليرانس.</div>
    </div></div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>Tolerance <span class="g">التوليرانس</span></h3>
    <p>Tolerance is the <b>permitted error</b>. A 100 Ω resistor at ±5% may read anywhere from 95 Ω to 105 Ω and still be good.</p>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Tolerance band</th><th>Value</th><th>Allowed range on 100 Ω</th></tr></thead>
        <tbody>
          <tr><td>Brown <span class="g">بني</span></td><td>±1%</td><td>99 Ω → 101 Ω</td></tr>
          <tr><td>Red <span class="g">أحمر</span></td><td>±2%</td><td>98 Ω → 102 Ω</td></tr>
          <tr><td>Gold <span class="g">ذهبي</span></td><td>±5%</td><td>95 Ω → 105 Ω</td></tr>
          <tr><td>Silver <span class="g">فضي</span></td><td>±10%</td><td>90 Ω → 110 Ω</td></tr>
        </tbody>
      </table>
    </div>
    <div class="ar">التوليرانس = نسبة الخطأ المسموح فيها. مقاومة ١٠٠ أوم بـ ±٥٪ ممكن تلاقيها بين ٩٥ و١٠٥ أوم وهي سليمة.</div>
  </div>
</div>

<div class="card">
  <h3>Try it yourself <span class="g">احسب بنفسك</span></h3>
  <div class="grid four" style="margin-top:10px">
    <label style="font-size:12px;color:var(--ink3)">Band 1<select id="b1" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)"></select></label>
    <label style="font-size:12px;color:var(--ink3)">Band 2<select id="b2" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)"></select></label>
    <label style="font-size:12px;color:var(--ink3)">Multiplier<select id="b3" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)"></select></label>
    <label style="font-size:12px;color:var(--ink3)">Tolerance<select id="b4" style="width:100%;margin-top:4px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--s1);color:var(--ink)"></select></label>
  </div>
  <div class="callout" style="margin-top:12px"><span class="ic">🧮</span><div><b id="rOut">1000 Ω ±5%</b><br><span id="rNote" class="muted"></span>
    <div class="ar">غيّر الألوان وشوف القيمة بتتغير.</div>
  </div></div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 4</span><h4>Read a resistor from its bands</h4></div>
  <div class="ex-body">
    <div class="q">A 4-band resistor has the colours <b>red · violet · orange · silver</b>. Find its value and its tolerance range.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The two digits: red = 2, violet = 7 → <span class="mth">27</span>
        <span class="why">The first two bands are the significant digits; everything else only scales them.</span>
        <div class="ar">أول باندين هما الرقمين المعنويين: أحمر ٢، بنفسجي ٧ → ٢٧.</div></div></div>
      <div class="step"><span class="k">2</span><div>Multiplier: orange = 3 → <span class="mth">×10³</span>
        <span class="why">The third band says how many powers of ten to multiply by.</span>
        <div class="ar">المضاعف: برتقالي ٣ → نضرب في ١٠ أس ٣.</div></div></div>
      <div class="step"><span class="k">3</span><div>Value: <span class="mth">27 × 1000 = 27,000 Ω = 27 kΩ</span>
        <span class="why">Divide by 1000 to express it in kilo-ohms.</span>
        <div class="ar">القيمة ٢٧ × ١٠٠٠ = ٢٧٠٠٠ أوم = ٢٧ كيلو أوم.</div></div></div>
      <div class="step"><span class="k">4</span><div>Tolerance: silver = ±10% → <span class="mth">±2,700 Ω</span>
        <span class="why">10% of 27,000 is 2,700, so the real value lies between 24,300 Ω and 29,700 Ω.</span>
        <div class="ar">التوليرانس: فضي ±١٠٪ → ±٢٧٠٠ أوم، فالقيمة بين ٢٤٣٠٠ و٢٩٧٠٠ أوم.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 27 kΩ ±10%, that is 24.3 kΩ to 29.7 kΩ.
      <div class="ar">الخلاصة: ٢٧ كيلو أوم ±١٠٪، يعني من ٢٤.٣ لـ ٢٩.٧ كيلو أوم.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= 07 · smd ================= */
window.STUDY_EN[1].smd = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The other kind of resistor is the one you actually see on modern boards: <span class="en">surface-mount resistors</span><span class="g">مقاومات السطح</span>, or <b>SMD</b>. They are small and rectangular, and they use an <span class="en">alphanumeric code</span><span class="g">كود حروفي رقمي</span> instead of colour bands.</p>
  </div>
  <div class="ar">النوع التاني هو اللي شايفه على البوردات الحديثة: مقاومات السطح SMD، صغيرة ومستطيلة، وبتستخدم كود بدل باندات الألوان.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>How the code works <span class="g">الكود بيشتغل إزاي</span></h3>
    <p>The first two or three digits are the <b>significant digits</b>. The last digit is the <b>number of zeros</b> added after them.</p>
    <div class="formula">
      <span class="lbl">SMD CODE</span>
      <div class="fx">472 = 47 × 10² = 4,700 Ω = 4.7 kΩ</div>
      <div class="legend"><span><i>47</i> the value</span><span><i>2</i> add two zeros</span></div>
    </div>
    <div class="ar">أول رقمين أو تلات أرقام = الأرقام المعنوية، والرقم الأخير = عدد الأصفار. الكود ٤٧٢ يعني ٤٧ × ١٠² = ٤٧٠٠ أوم = ٤.٧ كيلو أوم.</div>
  </div>
  <div class="card amber">
    <h3>Reading it on the board <span class="g">على البوردة</span></h3>
    <p>An SMD resistor marked <b>472</b> is <span class="mth">47 × 10² = 4,700 Ω</span>, that is <b>4.7 kΩ</b>.</p>
    <p class="muted">The same three-digit rule covers 103, 221, 470 and so on. Four-digit codes exist too: the first three digits are the value and the last is the number of zeros.</p>
    <div class="ar">مقاومة SMD مكتوب عليها ٤٧٢ = ٤٧ × ١٠² = ٤٧٠٠ أوم = ٤.٧ كيلو أوم.</div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 5</span><h4>Decode an SMD code</h4></div>
  <div class="ex-body">
    <div class="q">An SMD resistor is marked <b>103</b>. What is its value?</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Significant digits: <span class="mth">10</span>
        <span class="why">With a three-digit code, the first two digits are the value.</span>
        <div class="ar">الأرقام المعنوية: أول رقمين (١٠) هما القيمة.</div></div></div>
      <div class="step"><span class="k">2</span><div>Number of zeros: <span class="mth">3 → ×10³</span>
        <span class="why">The last digit tells you how many zeros to append.</span>
        <div class="ar">عدد الأصفار: ٣ → نضرب في ١٠ أس ٣.</div></div></div>
      <div class="step"><span class="k">3</span><div>Result: <span class="mth">10 × 1000 = 10,000 Ω = 10 kΩ</span>
        <span class="why">Exactly the same method as 472, only with a different number of zeros.</span>
        <div class="ar">الناتج ١٠ × ١٠٠٠ = ١٠٠٠٠ أوم = ١٠ كيلو أوم. نفس طريقة ٤٧٢ بالظبط.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 103 = 10 kΩ.
      <div class="ar">الخلاصة: ١٠٣ = ١٠ كيلو أوم.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= 08 · restypes ================= */
window.STUDY_EN[1].restypes = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Resistors come in two kinds: <b>fixed</b> and <b>variable</b>.</p></div>
  <div class="ar">المقاومات نوعين: ثابتة ومتغيرة.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Fixed resistor <span class="g">مقاومة ثابتة</span></h3>
    <p>It has a definite, <b>fixed</b> resistance value. It stays as it is whatever happens in the circuit.</p>
    <div class="ar">قيمتها محددة وثابتة، وبتفضل زي ما هي مهما حصل في الدائرة.</div>
  </div>
  <div class="card violet">
    <h3>Variable resistor <span class="g">مقاومة متغيرة</span></h3>
    <p>Its value <b>changes</b>. It has three terminals: two at the ends of the <span class="en">track</span><span class="g">المسار</span>, and a third connected to the <span class="en">wiper</span><span class="g">الزوّاقة</span>. Moving the wiper makes the resistance go up or down.</p>
    <div class="callout good"><span class="ic">🎛️</span><div>The variable resistor is the same idea as the volume knob on any device: you turn it, the wiper moves, the resistance falls or rises, and the current that reaches the speaker changes.
      <div class="ar">هي نفس فكرة مفتاح الصوت: بتلف/تحرك الـ wiper فتقل المقاومة أو تزيد، فالتيار اللي بيوصل بيتغير.</div>
    </div></div>
  </div>
</div>
`;

/* ================= 09 · capacitor ================= */
window.STUDY_EN[1].capacitor = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The <span class="en">capacitor</span><span class="g">المكثف</span> is a passive component that <b>stores electric charge</b> in the form of an <span class="en">electric field</span><span class="g">مجال كهربي</span>. Physically it is two <span class="en">parallel plates</span><span class="g">لوحين متوازيين</span>, and the energy is stored in the field between them. The unit of capacitance is the <span class="en">farad</span><span class="g">فاراد</span>, written <b>F</b>.</p>
  </div>
  <div class="ar">المكثف مكوّن خامل بيخزّن شحنة كهربية على شكل مجال كهربي، وعبارة عن لوحين متوازيين بينهم الطاقة بتتخزن. ووحدة السعة الفاراد F.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Charge, capacitance, voltage <span class="g">الشحنة والسعة والجهد</span></h3>
    <div class="formula">
      <span class="lbl">CHARGE STORED IN A CAPACITOR</span>
      <div class="fx">q = c × v</div>
      <div class="legend"><span><i>q</i> charge (coulombs)</span><span><i>c</i> capacitance (farads)</span><span><i>v</i> voltage (volts)</span></div>
    </div>
    <p>The charge stored is the capacitance multiplied by the voltage across the plates.</p>
    <div class="ar">الشحنة = السعة × الجهد: q = c × v، حيث q بالكولوم و c بالفاراد و v بالفولت.</div>
  </div>
  <div class="card cyan">
    <h3>Reading the value <span class="g">قراءة القيمة</span></h3>
    <p>A capacitor can also be marked with <b>colour bands</b>: band 1 and band 2 are the first two digits, band 3 is the <span class="en">multiplier</span><span class="g">المضاعف</span>.</p>
    <p>Its <b>maximum voltage</b> is printed on the body too. Example from the lecture: <b>4700 µF</b> with a maximum of <b>10 V</b>.</p>
    <div class="ar">المكثف ممكن يتعلّم عليه بباندات ألوان: الأول والتاني أرقام، والتالت مضاعف. وبتتكتب عليه كمان أقصى قيمة للجهد. مثال: ٤٧٠٠ ميكرو فاراد وأقصى جهد ١٠ فولت.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout warn"><span class="ic">🔍</span><div>Do not mix them up: a <b>resistor</b> opposes current and dissipates energy as heat. A <b>capacitor</b> stores energy in an electric field between two plates. The unit is the <b>farad</b>, and its common multiple is the microfarad, <b>µF</b>.
      <div class="ar">خد بالك من الفرق: المقاومة بتعارض التيار وتبدّد الطاقة في شكل حرارة، والمكثف بيخزّن الطاقة في مجال كهربي بين لوحين. الوحدة فاراد ومشتقاتها ميكرو فاراد.</div>
    </div></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 6</span><h4>Charge stored in a capacitor</h4></div>
  <div class="ex-body">
    <div class="q">A capacitor of <b>4700 µF</b> is connected across <b>10 V</b>. Find the stored charge <b>q</b>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Convert the capacitance to farads: <span class="mth">4700 µF = 4700 × 10⁻⁶ = 4.7 × 10⁻³ F</span>
        <span class="why">Micro means 10⁻⁶, and the law needs farads, not microfarads.</span>
        <div class="ar">نحوّل السعة للفاراد: الميكرو = ١٠ أس سالب ٦، فتبقى ٤.٧ × ١٠ أس سالب ٣ فاراد.</div></div></div>
      <div class="step"><span class="k">2</span><div>Write the law: <span class="mth">q = c × v</span>
        <span class="why">Charge is capacitance multiplied by the voltage across the plates.</span>
        <div class="ar">نكتب القانون: q = c × v.</div></div></div>
      <div class="step"><span class="k">3</span><div>Substitute: <span class="mth">q = 4.7 × 10⁻³ × 10</span>
        <span class="why">Capacitance in farads and voltage in volts, so the result comes out in coulombs.</span>
        <div class="ar">نعوّض بالسعة بالفاراد والجهد بالفولت.</div></div></div>
      <div class="step"><span class="k">4</span><div>Result: <span class="mth">q = 0.047 C = 47 mC</span>
        <span class="why">10⁻³ × 10 = 10⁻², so 4.7 becomes 0.047 C, that is 47 millicoulombs.</span>
        <div class="ar">الناتج ٠.٠٤٧ كولوم = ٤٧ مللي كولوم.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 47 mC. If the voltage rose to 20 V the charge would double, because the relation is directly proportional.
      <div class="ar">الخلاصة: ٤٧ مللي كولوم. ولو الجهد زاد لـ ٢٠ فولت الشحنة هتتضاعف، لأن العلاقة طردية.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= 10 · inductor ================= */
window.STUDY_EN[1].inductor = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The <span class="en">inductor</span><span class="g">الملف</span> is a passive component with a different job: it <b>resists changes in current</b>, not the current itself. It is an electrical component with <span class="en">two terminals</span><span class="g">طرفين</span> that resists changes in electric current. Its <span class="en">inductance</span><span class="g">الحث</span> is measured in the <span class="en">henry</span><span class="g">هنري</span>, written <b>H</b>.</p>
  </div>
  <div class="ar">الملف مكوّن خامل بس شغله مختلف: بيقاوم التغيير في التيار، مش التيار نفسه. طرفين، والحث بيتقاس بالهنري H.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>How it works <span class="g">بيشتغل إزاي</span></h3>
    <p>When current flows through the coil it builds a <span class="en">magnetic field</span><span class="g">مجال مغناطيسي</span>, and that field in turn restricts the flow of current.</p>
    <div class="callout"><span class="ic">🧲</span><div>The inductor resists <b>change</b>: if the current tries to rise it holds it back, and if the current tries to fall it tries to keep it going.
      <div class="ar">الملف بيعمل مقاومة للتغيير: لو التيار بيزيد يحاول يمنعه، ولو بيقل يحاول يحافظ عليه.</div>
    </div></div>
  </div>
  <div class="card blue">
    <h3>Where it sits <span class="g">مكانه بين المكونات</span></h3>
    <p>A coil of wire: current through it produces a magnetic field, and the field opposes any change in that current.</p>
    <div class="ar">لفة سلك، ولما التيار يمر فيها بيتكوّن مجال مغناطيسي بيعارض التغيير في التيار.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>The three passive components side by side <span class="g">المكونات التلاتة جنب بعض</span></h3>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Component</th><th>What it does</th><th>Unit</th><th>Type</th></tr></thead>
        <tbody>
          <tr><td><b>R</b> <span class="g">المقاومة</span></td><td>Opposes current and dissipates energy as heat</td><td>ohm, Ω</td><td>passive</td></tr>
          <tr><td><b>C</b> <span class="g">المكثف</span></td><td>Stores charge in an electric field, <span class="mth">q = c × v</span></td><td>farad, F</td><td>passive</td></tr>
          <tr><td><b>L</b> <span class="g">الملف</span></td><td>Resists change in current through a magnetic field</td><td>henry, H</td><td>passive</td></tr>
          <tr><td><b>Transistor</b> <span class=\"g\">الترانزستور</span></td><td>Controls current using a separate supply</td><td>—</td><td>active</td></tr><tr><td><b>Diode</b> <span class=\"g\">الدايود</span></td><td>Conducts in one direction; nonlinear</td><td>—</td><td>passive</td></tr>
        </tbody>
      </table>
    </div>
    <div class="ar">المقاومة R بتعارض التيار وتبدّد طاقة (أوم)، والمكثف C بيخزّن شحنة في مجال كهربي (فاراد)، والملف L بيقاوم التغيير بمجال مغناطيسي (هنري)، والتلاتة خاملين. أما الترانزستور فنشط لأنه بيتحكم في التيار بمصدر منفصل، والدايود خامل وغير خطي: بيوصّل في اتجاه واحد بس.</div>
  </div>
</div>
`;

/* ================= LECTURE 2 · 01 · l2-intro ================= */
window.STUDY_EN[2] = window.STUDY_EN[2] || {};
window.STUDY_EN[2]["l2-intro"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Before any law, you need to be clear about what we are talking about: a <b>circuit</b> with connected <b>elements</b>, with charge travelling around it.</p>
  </div>
  <div class="ar">قبل أي قانون، لازم تعرف إحنا بنتكلم عن إيه بالظبط: دائرة فيها عناصر متوصلة، والشحنة بتلف فيها.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Electric circuit <span class="g">الدائرة الكهربية</span></h3>
    <p>Connecting electrical devices together is necessary so we can move energy or communicate from one point to another. That interconnection is an <span class="en">electric circuit</span><span class="g">دائرة كهربية</span>, and every component inside it is an <b>element</b>. So the definition is: an electric circuit is an <b>interconnection of electrical elements</b>.</p>
    <div class="ar">توصيل الأجهزة ببعضها ضروري عشان ننقل طاقة أو نتواصل من نقطة لنقطة. التوصيل ده اسمه دائرة كهربية، وكل مكوّن جواها اسمه عنصر.</div>
  </div>
  <div class="card amber">
    <h3>Why "circuit"? <span class="g">ليه اسمها دائرة</span></h3>
    <p>Because the path must return to its starting point: a <span class="en">closed path</span><span class="g">مسار مقفول</span>. If the path is open, no charge travels and no current flows.</p>
    <p class="muted">An interconnection of electrical elements forming a closed path.</p>
    <div class="ar">لأن المسار لازم يرجع لنقطة البداية. لو المسار مفتوح، مفيش شحنة هتلف ومفيش تيار يمر.</div>
  </div>
</div>

<div class="grid two">
  <div class="card">
    <h3>Element <span class="g">العنصر</span></h3>
    <p>An <span class="en">element</span><span class="g">عنصر</span> is the smallest part of the circuit: a resistor, a voltage source, a current source, a capacitor, and so on.</p>
    <div class="ar">العنصر هو أصغر جزء في الدائرة: مقاومة، مصدر جهد، مصدر تيار، مكثف… إلخ.</div>
  </div>
  <div class="card violet">
    <h3>Circuit analysis <span class="g">تحليل الدوائر</span></h3>
    <p><span class="en">Circuit analysis</span><span class="g">تحليل الدوائر</span> means calculating the voltage across every element and the current through it.</p>
    <div class="ar">تحليل الدوائر = إنك تحسب الجهد على كل عنصر والتيار اللي بيمر فيه.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">💻</span><div>Why it matters: every computer or phone is a set of electrical elements connected together. Once you know the current and voltage of each element, you know how the device works and how much power it draws.
      <div class="ar">كل جهاز كمبيوتر أو موبايل هو مجموعة عناصر كهربية متوصلة. لو عرفت التيار والجهد في كل عنصر، عرفت الجهاز بيشتغل إزاي وبياخد طاقة قد إيه.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 2 · 02 · l2-si ================= */
window.STUDY_EN[2]["l2-si"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>We are dealing with <b>measurable quantities</b>, so there has to be one common measurement language that every specialist understands, wherever the measurement was taken.</p>
  </div>
  <div class="ar">إحنا بنتعامل مع كميات قابلة للقياس، فلازم تكون فيه لغة قياس موحّدة كل المتخصصين يفهموها.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Systems of Units (SI) <span class="g">النظام الدولي للوحدات</span></h3>
    <p>The worldwide language of measurement is the <span class="en">International System of Units (SI)</span><span class="g">النظام الدولي للوحدات</span>. Without it a number like "5" means nothing: 5 what? Volts? Amperes?</p>
    <div class="ar">اللغة العالمية للقياس اسمها النظام الدولي للوحدات SI. من غيرها رقم زي «٥» مش معناه حاجة: ٥ إيه؟ فولت؟ أمبير؟</div>
  </div>
  <div class="card amber">
    <h3>The unit comes from the law <span class="g">الوحدة من القانون</span></h3>
    <p>The unit is fixed by the law itself: coulomb ÷ second = ampere. A measured quantity without a unit is a number without meaning.</p>
    <div class="ar">الوحدة بتتحدد من القانون نفسه: كولوم ÷ ثانية = أمبير. وكمية مقاسة من غير وحدة = رقم مالوش معنى.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>The SI units you need <span class="g">الوحدات اللي محتاجها</span></h3>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Quantity</th><th>Unit</th><th>Symbol</th></tr></thead>
        <tbody>
          <tr><td>Charge <span class="g">الشحنة</span></td><td>coulomb</td><td><b>C</b></td></tr>
          <tr><td>Current <span class="g">التيار</span></td><td>ampere</td><td><b>A</b></td></tr>
          <tr><td>Voltage <span class="g">الجهد</span></td><td>volt</td><td><b>V</b></td></tr>
          <tr><td>Power <span class="g">القدرة</span></td><td>watt</td><td><b>W</b></td></tr>
          <tr><td>Energy <span class="g">الطاقة</span></td><td>joule</td><td><b>J</b></td></tr>
          <tr><td>Resistance <span class="g">المقاومة</span></td><td>ohm</td><td><b>Ω</b></td></tr>
        </tbody>
      </table>
    </div>
    <p class="muted">The remaining units (farad and henry) come in the capacitor and inductor lectures.</p>
    <div class="ar">الوحدات: الشحنة كولوم C، التيار أمبير A، الجهد فولت V، القدرة واط W، الطاقة جول J، المقاومة أوم Ω. والفاراد والهنري هيجوا في محاضرات المكثفات والملفات.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[2] = {
  "l2-intro": "Introduction: the circuit and the element",
  "l2-si": "Systems of units (SI)"
};

/* ================= LECTURE 2 · 03 · l2-charge ================= */
window.STUDY_EN[2]["l2-charge"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Charge is where it all starts: every electrical phenomenon in the world is explained by it. Without charge there is no current, no voltage and no power.</p>
  </div>
  <div class="ar">الشحنة هي الأصل: كل ظاهرة كهربية بتتفسر بيها. ولو مافيش شحنة، مافيش تيار ولا جهد ولا قدرة.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Electric charge <span class="g">الشحنة الكهربية</span></h3>
    <p><span class="en">Electric charge</span><span class="g">الشحنة الكهربية</span> is an electrical property of the particles the material is made of. It is measured in the <span class="en">coulomb</span><span class="g">كولوم</span>, <b>C</b>. Charge is not something you push into the wire: it is already in the material, and we only move it.</p>
    <div class="ar">الشحنة خاصية كهربية لجزيئات الذرة اللي المادة متكوّنة منها، وبتتقاس بالكولوم C. يعني هي موجودة أصلًا في المادة، إحنا بس بنحركها.</div>
  </div>
  <div class="card violet">
    <h3>Charge of the electron <span class="g">شحنة الإلكترون</span></h3>
    <p>One electron carries <span class="mth">e = 1.602 × 10⁻¹⁹ C</span> and its sign is <b>negative</b>. Every charge found in nature is an integer multiple of that: 1e, 2e, 3e… there is no 2.5 electrons.</p>
    <div class="ar">شحنة الإلكترون الواحد ١.٦٠٢ × ١٠ أس سالب ١٩ كولوم، وإشارتها سالبة. وكل الشحنات في الطبيعة مضاعفات صحيحة لشحنة الإلكترون: مفيش ٢.٥ إلكترون.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>Conservation of charge <span class="g">قانون حفظ الشحنة</span></h3>
    <p>Charge is neither created nor destroyed, it only moves from place to place: the <span class="en">law of conservation of charge</span><span class="g">قانون حفظ الشحنة</span>. From it, the total charge in any closed system stays constant, and the movement of that charge is what produces current.</p>
    <div class="ar">الشحنة لا تُخلق ولا تُفنى، لكن بتنتقل من مكان لمكان. وبناءً عليه مجموع الشحنات في أي نظام مقفول ثابت، وحركة الشحنات دي هي اللي بتعمل التيار.</div>
  </div>
</div>
`;

/* ================= LECTURE 2 · 04 · l2-current ================= */
window.STUDY_EN[2]["l2-current"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The movement of charge is called <b>current</b>. We do not measure “how much charge”; we measure how fast charge passes a given point.</p>
  </div>
  <div class="ar">حركة الشحنات اسمها تيار. ومش بنقيس «كام شحنة»، بنقيس بأي سرعة الشحنة بتعدّي من نقطة معينة.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Current <span class="g">التيار</span> <span class="tag">i</span></h3>
    <p><span class="en">Current</span><span class="g">التيار</span> is the <b>time rate of change of charge</b>, measured in the <span class="en">ampere</span><span class="g">أمبير</span>, <b>A</b>. Put another way: the amount of charge crossing a given section in one second.</p>
    <div class="ar">التيار هو المعدل الزمني لتغيّر الشحنة، وبيتقاس بالأمبير A. وبصيغة تانية: كمية الشحنة اللي بتعدّي من مقطع معيّن في الثانية.</div>
  </div>
  <div class="card cyan">
    <h3>The differential form <span class="g">الصيغة التفاضلية</span></h3>
    <div class="formula">
      <span class="lbl">CURRENT · TIME RATE OF CHANGE OF CHARGE</span>
      <div class="fx">i = dq/dt</div>
      <div class="legend"><span><i>i</i> current (A)</span><span><i>dq</i> charge (C)</span><span><i>dt</i> time (s)</span></div>
    </div>
    <p>When charge changes continuously with time, the current is its derivative.</p>
    <div class="ar">لما الشحنة تتغير باستمرار مع الزمن، التيار هو المشتقة: i = dq/dt.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The more charge passes per second, the larger the current.</p>
  </div>
  <div class="ar">كل ما الشحنة اللي بتعدّي في الثانية أكتر، التيار أكبر.</div>
</div>
`;

window.STUDY_EN_TITLES[2]["l2-charge"] = "Electric charge";
window.STUDY_EN_TITLES[2]["l2-current"] = "Electric current";

/* ================= LECTURE 2 · 05 · l2-dcac ================= */
window.STUDY_EN[2]["l2-dcac"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Two kinds of current turn up in every device: one steady, one oscillating. The difference between them is simply whether the value changes with time.</p>
  </div>
  <div class="ar">نوعين تيار هتقابلهم في كل جهاز: واحد ثابت وواحد بيتأرجح، والفرق بينهم هو هل القيمة بتتغير مع الزمن ولا لأ.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Direct current (DC) <span class="g">تيار مستمر</span></h3>
    <p><span class="en">DC</span><span class="g">مستمر</span> is short for <span class="en">direct current</span>: the current <b>does not change with time</b>, it stays constant. This is what comes out of a battery.</p>
    <div class="ar">التيار المستمر DC: ما بيتغيرش مع الزمن، بيفضل ثابت. وده اللي بيطلع من البطارية.</div>
  </div>
  <div class="card amber">
    <h3>Alternating current (AC) <span class="g">تيار متردد</span></h3>
    <p><span class="en">AC</span><span class="g">متردد</span> is short for <span class="en">alternating current</span>: the common form of current that varies with time, and the <span class="en">sinusoidal</span><span class="g">جيبي</span> wave is its best known shape. This is the current that runs the air conditioner, the fridge and the rest of the appliances.</p>
    <div class="ar">التيار المتردد AC: الشكل الشائع للتيار المتغيّر مع الزمن، والموجة الجيبية أشهر صوره. وده التيار اللي بيشغّل التكييف والثلاجة.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>Conventional direction <span class="g">الاتجاه التقليدي</span></h3>
    <p>The conventional direction of current is taken in the direction of <b>positive charge movement</b>: in the wire, from positive to negative in the external circuit. Electrons actually move the other way, but the international convention is what we use.</p>
    <div class="ar">الاتجاه التقليدي بيتاخد في اتجاه حركة الشحنة الموجبة: من الموجب للسالب في الدائرة الخارجية. الإلكترونات فعليًا بتتحرك في العكس، بس الاتفاق الدولي على الاتجاه التقليدي.</div>
  </div>
</div>
`;

/* ================= LECTURE 2 · 07 · l2-voltage ================= */
window.STUDY_EN[2]["l2-voltage"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Voltage is what <b>pushes</b> the charge. Without a potential difference the charge does not move, and there is no current.</p>
  </div>
  <div class="ar">الجهد هو «اللي بيدفع» الشحنة. من غير فرق جهد، الشحنة مش هتتحرك، ومفيش تيار.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Voltage <span class="g">الجهد</span> <span class="tag">v</span></h3>
    <p>The voltage between two points <b>a</b> and <b>b</b> is the energy, or work, needed to move a unit charge from a to b. It is also called the <span class="en">electromotive force (emf)</span><span class="g">القوة الدافعة الكهربية</span> or the <span class="en">potential difference</span><span class="g">فرق الجهد</span>. It is written <span class="mth">v_ab</span>, or simply <span class="mth">v</span>.</p>
    <div class="ar">الجهد بين نقطتين هو الشغل اللازم لتحريك وحدة شحنة من a لـ b. وبيتسمى كمان القوة الدافعة الكهربية emf أو فرق الجهد، وبيتكتب v_ab أو v.</div>
  </div>
  <div class="card cyan">
    <h3>Units <span class="g">الوحدات</span></h3>
    <p>Voltage in <span class="en">volts</span><span class="g">فولت</span> (V), energy in <span class="en">joules</span><span class="g">جول</span> (J), charge in <span class="en">coulombs</span><span class="g">كولوم</span> (C).</p>
    <div class="ar">الجهد بالفولت V، والطاقة بالجول J، والشحنة بالكولوم C.</div>
  </div>
</div>

<div class="grid two">
  <div class="card">
    <h3>DC voltage <span class="g">جهد مستمر</span></h3>
    <p>A <span class="en">DC voltage</span><span class="g">جهد مستمر</span> is written with a capital <b>V</b>, and its source is usually a battery.</p>
    <div class="ar">الجهد المستمر بيتكتب بحرف كبير V، وغالبًا مصدره بطارية.</div>
  </div>
  <div class="card">
    <h3>AC voltage <span class="g">جهد متردد</span></h3>
    <p>An <span class="en">AC voltage</span><span class="g">جهد متردد</span> is written with a small <b>v</b>: it varies sinusoidally with time, and its source is an <span class="en">electric generator</span><span class="g">مولد كهربي</span>.</p>
    <div class="ar">الجهد المتردد بيتكتب بحرف صغير v، وبيتغير جيبيًا مع الزمن، ومصدره مولد كهربي.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[2]["l2-dcac"] = "Direct current and alternating current (DC & AC)";
window.STUDY_EN_TITLES[2]["l2-voltage"] = "Voltage";

/* ================= LECTURE 2 · 08 · l2-power ================= */
window.STUDY_EN[2]["l2-power"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Power is how fast energy is used. Energy is the stock of work. Both are tied to voltage and current in one equation.</p>
  </div>
  <div class="ar">القدرة = سرعة استخدام الطاقة، والطاقة = رصيد الشغل، والاتنين بيترتبطوا بالجهد والتيار في معادلة واحدة.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Power <span class="g">القدرة</span> <span class="tag">p</span></h3>
    <p><span class="en">Power</span><span class="g">القدرة</span> is the <b>time rate of expending or absorbing energy</b>, measured in the <span class="en">watt</span><span class="g">واط</span>, <b>W</b>.</p>
    <div class="ar">القدرة هي المعدل الزمني لاستهلاك أو إنتاج الطاقة، وبتتقاس بالواط W.</div>
  </div>
  <div class="card cyan">
    <h3>Energy <span class="g">الطاقة</span> <span class="tag">w</span></h3>
    <p><span class="en">Energy</span><span class="g">الطاقة</span> is the <b>capacity to do work</b>, measured in the <span class="en">joule</span><span class="g">جول</span>, <b>J</b>.</p>
    <div class="ar">الطاقة هي القدرة على بذل شغل، وبتتقاس بالجول J.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>Passive sign convention <span class="g">اصطلاح الإشارة</span></h3>
    <p>If the current enters the <b>positive</b> terminal of the voltage, the power is <span class="mth">+vi</span> (that is, <span class="mth">vi &gt; 0</span>) and the element <b>absorbs</b> power. If the current enters the <b>negative</b> terminal, the power is <span class="mth">−vi</span> and the element <b>supplies</b> power.</p>
    <div class="ar">لو التيار داخل من الطرف الموجب للجهد، القدرة +vi والعنصر بيمتص قدرة. ولو داخل من الطرف السالب، القدرة −vi والعنصر بيزوّد قدرة.</div>
  </div>
</div>

<div class="grid two">
  <div class="card">
    <h3>Sign rule <span class="g">قاعدة الإشارات</span></h3>
    <p>Power absorbed = − power supplied. The same number with two signs, depending on the direction you chose in your calculation.</p>
    <div class="ar">قدرة مُمتصة = − قدرة مُزوّدة، يعني نفس الرقم بإشارتين حسب اتجاهك في الحساب.</div>
  </div>
  <div class="card violet">
    <h3>Power balance <span class="g">توازن القدرة</span></h3>
    <p>The sum of power in the circuit at any instant is zero: <span class="mth">Σp = 0</span>.</p>
    <div class="ar">مجموع القدرة في الدائرة عند أي لحظة = صفر: Σp = 0.</div>
  </div>
</div>
`;

/* ================= LECTURE 2 · 10 · l2-elements ================= */
window.STUDY_EN[2]["l2-elements"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Elements are the bricks a circuit is built from: two kinds, passive and active. Active elements have independent and dependent sources.</p>
  </div>
  <div class="ar">العناصر هي الطوب اللي الدائرة مبنية منه: نوعين، خامل ونشط. والنشط ليه مصادر مستقلة وتابعة.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Element <span class="g">العنصر</span></h3>
    <p>Elements are the basic building units of the circuit, and the circuit is simply the interconnection between them. <span class="en">Circuit analysis</span><span class="g">تحليل الدوائر</span> means determining the voltages across the elements and the currents through them.</p>
    <div class="ar">العناصر هي وحدات البناء الأساسية للدائرة، والدائرة توصيل بينها. وتحليل الدوائر = تحديد الجهود على العناصر والتيارات اللي بتمر فيها.</div>
  </div>
  <div class="card amber">
    <h3>Passive or active? <span class="g">خامل ولا نشط</span></h3>
    <p><b>Passive</b> <span class="g">خامل</span>: resistor, capacitor, inductor — they do not generate energy. <b>Active</b> <span class="g">نشط</span>: voltage source, current source, transistor.</p>
    <div class="ar">الخامل: مقاومة، مكثف، ملف، دايود · مش بيولّد طاقة. النشط: مصدر جهد، مصدر تيار، ترانزستور.</div>
  </div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Independent source <span class="g">المصدر المستقل</span></h3>
    <p>An ideal <span class="en">independent source</span><span class="g">مصدر مستقل</span> is an active element that gives a <b>specified</b> voltage or current, completely independent of the other elements. Independent voltage sources: batteries and generators. An independent current source gives a specified current whatever the voltage across it.</p>
    <div class="ar">المصدر المستقل بيدي جهد أو تيار محدد، مستقل تمامًا عن باقي العناصر. أمثلة: البطاريات والمولدات، ومصدر التيار المستقل بيدي تيار محدد بغض النظر عن الجهد عليه.</div>
  </div>
  <div class="card violet">
    <h3>Dependent source <span class="g">المصدر التابع</span></h3>
    <p>A <span class="en">dependent (controlled) source</span><span class="g">مصدر تابع</span> is an active element whose quantity is controlled by another voltage or current in the circuit. It is drawn as a <b>diamond</b> so you can tell it from the independent source, which is drawn as a <b>circle</b>.</p>
    <div class="ar">المصدر التابع كميته بيتحكم فيها جهد أو تيار تاني في الدائرة، وبيتكتب في شكل معيّن diamond عشان تفرقه عن المستقل (دايرة).</div>
  </div>
</div>
`;

/* ================= LECTURE 2 · 12 · l2-recap ================= */
window.STUDY_EN[2]["l2-recap"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>The six points you should leave this lecture with.</p></div>
  <div class="ar">اللي لازم تخرج بيه من المحاضرة دي، في ست نقاط.</div>
</div>

<div class="grid">
  <div class="card"><h3>Circuit <span class="g">الدائرة</span></h3>
    <p>An interconnection of elements, with a closed loop that lets current flow. The element is the smallest part inside it.</p>
    <div class="ar">الدائرة توصيل عناصر، وفيه حلقة مقفولة بتسمح للتيار يمر. والعنصر أصغر مكوّن جواها.</div></div>

  <div class="card"><h3>SI <span class="g">الوحدات</span></h3>
    <p>One common measurement language: charge C, current A, voltage V, power W, energy J.</p>
    <div class="ar">SI لغة قياس موحّدة: الشحنة C، التيار A، الجهد V، القدرة W، الطاقة J.</div></div>

  <div class="card"><h3>Charge <span class="g">الشحنة</span></h3>
    <p>A property of the particles of matter, in coulombs. The electron carries 1.602 × 10⁻¹⁹ C. Charge moves; it is not generated.</p>
    <div class="ar">الشحنة خاصية جزيئات المادة بالكولوم. شحنة الإلكترون ١.٦٠٢ × ١٠⁻¹⁹ C، والشحنة بتتحرك مش بتتولد.</div></div>

  <div class="card"><h3>Current <span class="g">التيار</span></h3>
    <p><span class="mth">i = dq/dt</span>, and the reverse is an integral. DC is constant, AC varies sinusoidally. The direction is that of positive charge movement.</p>
    <div class="ar">التيار i = dq/dt والعكسي تكامل. DC ثابت و AC متغيّر جيبيًا، والاتجاه = حركة الشحنة الموجبة.</div></div>

  <div class="card"><h3>Voltage <span class="g">الجهد</span></h3>
    <p><span class="mth">v_ab = dw/dq</span>: work per unit charge. And <span class="mth">v_ab = −v_ba</span>.</p>
    <div class="ar">الجهد v_ab = dw/dq، شغل لكل وحدة شحنة، و v_ab = −v_ba.</div></div>

  <div class="card"><h3>Power <span class="g">القدرة</span></h3>
    <p><span class="mth">p = vi</span>. Entering the positive terminal means absorbed, the negative terminal means supplied, and <span class="mth">Σp = 0</span> always.</p>
    <div class="ar">القدرة p = vi: داخل من الموجب = ممتص، من السالب = مزوّد، و Σp = 0 دايمًا.</div></div>
</div>
`;

window.STUDY_EN_TITLES[2]["l2-power"] = "Power and energy";
window.STUDY_EN_TITLES[2]["l2-elements"] = "Circuit elements";
window.STUDY_EN_TITLES[2]["l2-recap"] = "Lecture recap";

/* ================= LECTURE 2 · 09 · l2-ex-power ================= */
window.STUDY_EN[2]["l2-ex-power"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The slide's example, word for word, plus the energy question that goes with it. Watch how one law gets used more than one way.</p>
  </div>
  <div class="ar">مثال السلايد بحرفه، ومعه سؤال الطاقة. راقب إزاي القانون الواحد بيتستخدم بأكتر من طريق.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 5</span><h4>Voltage from energy and charge (the slide's lamp)</h4></div>
  <div class="ex-body">
    <div class="q">A power source drives a steady <b>2 A</b> through a lamp for <b>10 s</b>. If <b>2.3 kJ</b> is converted into light and heat, find the voltage across the lamp.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>First, the total charge that passed: <span class="mth">Δq = i Δt</span>
        <span class="why">The current is constant, so charge is simply current multiplied by time.</span>
        <div class="ar">أول حاجة: الشحنة الكلية. التيار ثابت، فالشحنة = تيار × زمن.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">Δq = 2 × 10 = 20 C</span>
        <span class="why">Ampere × second is a coulomb.</span>
        <div class="ar">٢ × ١٠ = ٢٠ كولوم، لأن أمبير × ثانية = كولوم.</div></div></div>
      <div class="step"><span class="k">3</span><div>Voltage is energy divided by charge: <span class="mth">v = Δw / Δq</span>
        <span class="why">That is the definition of voltage itself: work per unit charge.</span>
        <div class="ar">الجهد = الطاقة ÷ الشحنة، وده تعريف الجهد نفسه.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">v = 2.3 × 10³ / 20 = 115 V</span>
        <span class="why">kJ must be converted to joules (×1000) before dividing, or the answer is wrong.</span>
        <div class="ar">نحوّل kJ لجول (×١٠٠٠) قبل القسمة، وإلا الرقم هيطلع غلط.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 115 V. The mistake people make here is forgetting to turn 2.3 kJ into 2300 J.
      <div class="ar">الخلاصة: الجهد ١١٥ فولت. والغلط الشائع هو نسيان تحويل ٢.٣ kJ لـ ٢٣٠٠ J.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 6</span><h4>Energy of a 100 W lamp</h4></div>
  <div class="ex-body">
    <div class="q">A <b>100 W</b> lamp runs for <b>two hours</b>. How much energy does it consume?</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The law: <span class="mth">w = p × t</span>
        <span class="why">Rearranged from p = w/t.</span>
        <div class="ar">القانون: الطاقة = قدرة × زمن، من p = w/t.</div></div></div>
      <div class="step"><span class="k">2</span><div>Convert the time to seconds: <span class="mth">2 h = 2 × 3600 = 7200 s</span>
        <span class="why">The watt is a joule per second, so the time must be in seconds.</span>
        <div class="ar">نحوّل الزمن لثواني، لأن الواط = جول/ثانية.</div></div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">w = 100 × 7200 = 720,000 J</span>
        <span class="why">Watt × second is a joule.</span>
        <div class="ar">١٠٠ × ٧٢٠٠ = ٧٢٠٠٠٠ جول.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">= 720 kJ = 0.2 kWh</span>
        <span class="why">The same number in two units: kilojoules, and the kilowatt-hour that appears on the electricity bill.</span>
        <div class="ar">نفس الرقم بوحدتين: كيلوجول، وكيلوواط ساعة اللي في فاتورة الكهربا.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 720 kJ = 0.2 kWh. Converting the time to seconds before multiplying is the key to the problem.
      <div class="ar">الخلاصة: ٧٢٠ كيلوجول = ٠.٢ كيلوواط·ساعة. وتحويل الزمن للثواني قبل الضرب هو مفتاح المسألة.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[2]["l2-ex-power"] = "Worked examples: power and energy";

/* ================= LECTURE 2 · 06 · l2-ex-current ================= */
window.STUDY_EN[2]["l2-ex-current"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Four problems straight from the slides. Try each one before you press “Next step”; every step carries its reason.</p>
  </div>
  <div class="ar">أربع مسائل من السلايدات بالحرف. حاول تحل قبل ما تضغط «الخطوة اللي بعدها»، وكل خطوة معاها سببها.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 1</span><h4>Charge of 4,600 electrons</h4></div>
  <div class="ex-body">
    <div class="q">What charge do <b>4,600 electrons</b> represent?</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>One electron carries <span class="mth">−1.602 × 10⁻¹⁹ C</span>
        <span class="why">The sign is negative because the electron is a negative charge.</span>
        <div class="ar">شحنة الإلكترون الواحد −١.٦٠٢ × ١٠⁻¹⁹ C، والإشارة سالبة لأن الإلكترون شحنة سالبة.</div></div></div>
      <div class="step"><span class="k">2</span><div>Multiply by the number of electrons: <span class="mth">−1.602 × 10⁻¹⁹ × 4,600</span>
        <span class="why">Each electron adds its charge, so the total is the charge of one times the count.</span>
        <div class="ar">نضرب في عدد الإلكترونات، لأن كل إلكترون بيضيف شحنته.</div></div></div>
      <div class="step"><span class="k">3</span><div>Result: <span class="mth">−7.369 × 10⁻¹⁶ C</span>
        <span class="why">Multiplying by a whole number keeps the result an integer multiple of the electron charge.</span>
        <div class="ar">الناتج −٧.٣٦٩ × ١٠⁻¹⁶ كولوم، والضرب في عدد صحيح بيفضل مضاعف صحيح.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 4,600 electrons = −7.369 × 10⁻¹⁶ C. The negative sign is part of the answer, not a detail.
      <div class="ar">الخلاصة: ٤٦٠٠ إلكترون = −٧.٣٦٩ × ١٠⁻¹⁶ كولوم، والإشارة السالبة جزء من الإجابة.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 2</span><h4>Current from a varying charge (differentiation)</h4></div>
  <div class="ex-body">
    <div class="q">The charge entering a terminal is <span class="mth">q = 5t sin(4πt) mC</span>. Find the current at <span class="mth">t = 0.5 s</span>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The law: <span class="mth">i = dq/dt</span>
        <span class="why">Charge is given as a function of time, so the current is its derivative.</span>
        <div class="ar">القانون i = dq/dt، لأن الشحنة معطاة كدالة في الزمن.</div></div></div>
      <div class="step"><span class="k">2</span><div>Product rule: <span class="mth">(5t)′ sin(4πt) + 5t (sin(4πt))′</span>
        <span class="why">Derivative of the first times the second, plus the first times the derivative of the second; and the derivative of sin(4πt) is 4π cos(4πt).</span>
        <div class="ar">قاعدة الضرب: مشتقة الأولى × التانية + الأولى × مشتقة التانية، ومشتقة sin(4πt) = 4π cos(4πt).</div></div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">i = 5 sin(4πt) + 20πt cos(4πt) mA</span>
        <span class="why">The two terms are added, and the unit is milliamperes because q is in millicoulombs.</span>
        <div class="ar">نجمع الحدين، والوحدة ميكروأمبير لأن q بالميكوكولوم.</div></div></div>
      <div class="step"><span class="k">4</span><div>At t = 0.5: <span class="mth">4π × 0.5 = 2π</span>, so sin 2π = 0 and cos 2π = 1
        <span class="why">An angle of 2π is a full cycle: the sine is zero and the cosine is one.</span>
        <div class="ar">زاوية ٢π = دورة كاملة: الجيب صفر وجيب التمام واحد.</div></div></div>
      <div class="step"><span class="k">5</span><div><span class="mth">i = 0 + 20π(0.5)(1) = 10π ≈ 31.42 mA</span>
        <span class="why">The first term vanished, leaving only the second.</span>
        <div class="ar">الحد الأول اتصفّر، وفاضل الحد التاني بس.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> about 31.4 mA at half a second. Note the current here is varying, so i = q/t does not apply.
      <div class="ar">الخلاصة: التيار عند نصف ثانية ≈ ٣١.٤ مللي أمبير. والتيار هنا متغيّر، فمينفعش نستخدم i = q/t.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 3</span><h4>Charge from the integral of current</h4></div>
  <div class="ex-body">
    <div class="q">Find the total charge entering a terminal between <span class="mth">t = 1 s</span> and <span class="mth">t = 2 s</span> if <span class="mth">i = (3t² − t) A</span>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The law: <span class="mth">q = ∫ i dt</span> from 1 to 2
        <span class="why">The current varies with time, so the charge is the area under the curve: an integral.</span>
        <div class="ar">التيار متغيّر، فالشحنة مساحة تحت المنحنى = تكامل من ١ لـ ٢.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">∫(3t² − t)dt = t³ − t²/2</span>
        <span class="why">The integral of t² is t³/3 and the integral of t is t²/2.</span>
        <div class="ar">تكامل t² هو t³/3، وتكامل t هو t²/2.</div></div></div>
      <div class="step"><span class="k">3</span><div>At both limits: <span class="mth">[8 − 2] − [1 − 0.5]</span>
        <span class="why">The value at 2 minus the value at 1: Newton–Leibniz.</span>
        <div class="ar">قيمة الدالة عند ٢ ناقص قيمتها عند ١.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">6 − 0.5 = 5.5 C</span>
        <span class="why">The difference between the two values is the total charge.</span>
        <div class="ar">الفرق بين القيمتين هو الشحنة الكلية.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 5.5 C. A steady 3 A for one second would have given 3 C; the integral gives you the true value for a varying current.
      <div class="ar">الخلاصة: ٥.٥ كولوم. لو التيار كان ثابت ٣ أمبير لمدة ثانية كانت الشحنة ٣ كولوم، والتكامل بيعطيك القيمة الحقيقية للمتغيّر.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 4</span><h4>A varying current over two intervals (the slide's problem)</h4></div>
  <div class="ex-body">
    <div class="q">The current through an element is <span class="mth">i = 4 A</span> for <span class="mth">0 &lt; t &lt; 1</span>, and <span class="mth">i = 4t² A</span> for <span class="mth">t &gt; 1</span>. Find the charge entering from t = 0 to t = 2 s.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Split the integral where the law changes: <span class="mth">∫₀¹ i dt + ∫₁² i dt</span>
        <span class="why">The current has a different expression in each interval.</span>
        <div class="ar">نقسم التكامل عند النقطة اللي القانون بيتغير عندها.</div></div></div>
      <div class="step"><span class="k">2</span><div>First interval: <span class="mth">∫₀¹ 4 dt = [4t]₀¹ = 4</span>
        <span class="why">Constant current, so the integral is a rectangle: 4 × 1.</span>
        <div class="ar">تيار ثابت، فالتكامل مساحة مستطيل = ٤ × ١.</div></div></div>
      <div class="step"><span class="k">3</span><div>Second interval: <span class="mth">∫₁² 4t² dt = [4t³/3]₁² = 32/3 − 4/3 = 28/3</span>
        <span class="why">The integral of t² is t³/3, then substitute both limits.</span>
        <div class="ar">تكامل t² = t³/3، ونعوّض الحدين.</div></div></div>
      <div class="step"><span class="k">4</span><div>Total: <span class="mth">4 + 28/3 = 13.333 C</span>
        <span class="why">The two intervals are added because charge accumulates.</span>
        <div class="ar">نجمع الفترتين لأن الشحنة بتتراكم.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> about 13.33 C. Whenever a law changes at some point, the integral splits there.
      <div class="ar">الخلاصة: الشحنة ≈ ١٣.٣٣ كولوم. وأي قانون بيتغير عند نقطة معينة، التكامل بيتقسم عندها.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[2]["l2-ex-current"] = "Worked examples: charge and current";

/* ================= LECTURE 2 · 11 · l2-ex-elements ================= */
window.STUDY_EN[2]["l2-ex-elements"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The most important question type in this lecture: walk through every element, decide the current direction relative to the voltage terminal, and get the power with its sign.</p>
  </div>
  <div class="ar">أهم نوع أسئلة في المحاضرة: تمشي على كل عنصر، تحدد اتجاه التيار بالنسبة لطرف الجهد، وتطلع القدرة بإشارتها.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 7</span><h4>Power of every element, and the check Σp = 0</h4></div>
  <div class="ex-body">
    <div class="q">Find the power absorbed or supplied by each element in the figure: 20 V, 12 V, 8 V, and the dependent source 0.2I. Here I = 5 A, and 6 A enters p₃ from the top.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>p₁ (the 20 V source): the 5 A leaves the positive terminal, so it enters the negative one.
        <span class="why">Passive sign convention: entering the negative terminal means the element supplies, so the sign is negative.</span>
        <div class="ar">التيار خارج من الطرف الموجب يعني داخل من السالب، فالعنصر بيزوّد قدرة والإشارة سالبة.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">p₁ = 20 × (−5) = −100 W</span> → supplied
        <span class="why">A negative sign means the element sends power into the circuit rather than taking it.</span>
        <div class="ar">p₁ = ٢٠ × (−٥) = −١٠٠ واط، يعني مزوّدة.</div></div></div>
      <div class="step"><span class="k">3</span><div>p₂ (12 V): the 5 A enters the positive terminal.
        <span class="why">Entering the positive terminal means absorbed, so the sign is positive.</span>
        <div class="ar">التيار داخل من الموجب = بيمتص، فالإشارة موجبة.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">p₂ = 12 × 5 = 60 W</span> → absorbed
        <span class="why">A positive value is consumption.</span>
        <div class="ar">p₂ = ٦٠ واط ممتصة، والقيمة الموجبة = استهلاك.</div></div></div>
      <div class="step"><span class="k">5</span><div>p₃ (8 V): the 6 A enters from the positive side (above).
        <span class="why">Same rule: entering the positive terminal means absorbed.</span>
        <div class="ar">التيار ٦ أمبير داخل من الموجب، فنفس القاعدة: ممتص.</div></div></div>
      <div class="step"><span class="k">6</span><div><span class="mth">p₃ = 8 × 6 = 48 W</span> → absorbed
        <span class="why">Positive again: the element takes power.</span>
        <div class="ar">p₃ = ٤٨ واط ممتصة.</div></div></div>
      <div class="step"><span class="k">7</span><div>p₄ (the dependent source): its voltage is 8 V, the same as p₃, and its current is 0.2I = 0.2 × 5 = 1 A leaving the positive terminal.
        <span class="why">Current leaving the positive terminal means supplying, so the sign is negative. Both sit across the same two terminals, so they share one voltage.</span>
        <div class="ar">التيار الخارج من الموجب = مزوّد، فالإشارة سالبة. والاتنين على نفس الطرفين فبينهم جهد واحد.</div></div></div>
      <div class="step"><span class="k">8</span><div><span class="mth">p₄ = 8 × (−0.2 × 5) = −8 W</span> → supplied
        <span class="why">Negative: it adds power to the circuit.</span>
        <div class="ar">p₄ = −٨ واط، يعني بتضيف قدرة للدائرة.</div></div></div>
      <div class="step"><span class="k">9</span><div>Check: <span class="mth">−100 + 60 + 48 − 8 = 0</span>
        <span class="why">Σp = 0 confirms the solution: what was spent equals what was taken.</span>
        <div class="ar">التحقق: المجموع صفر، وده تأكيد إن الحل صح: اللي اتصرف = اللي اتاخد.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> the 20 V source and the dependent source supply (100 W and 8 W), the other two absorb (60 W and 48 W), and the total is zero: supplied equals absorbed.
      <div class="ar">الخلاصة: مصدر ٢٠ فولت والمصدر التابع بيزوّدوا قدرة (١٠٠ و ٨ واط)، والعنصرين التانيين بيمتصوا (٦٠ و ٤٨ واط)، والمجموع صفر.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 8</span><h4>The slide's second question (four powers)</h4></div>
  <div class="ex-body">
    <div class="q">A circuit has: p₁ at 5 V with 9 A leaving the positive terminal; p₂ at 2 V with 9 A entering the positive terminal; p₃ a dependent source 0.6I with 4 A entering it; p₄ at 3 V with I = 5 A entering the positive terminal. Find the power of each element.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div><span class="mth">p₁ = −vi = −(5)(9) = −45 W</span>
        <span class="why">Current leaves the positive terminal, so it supplies: negative sign.</span>
        <div class="ar">التيار خارج من الموجب ⇒ مزوّد ⇒ إشارة سالبة.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">p₂ = vi = (2)(9) = 18 W</span>
        <span class="why">Current enters the positive terminal, so it absorbs: positive sign.</span>
        <div class="ar">التيار داخل من الموجب ⇒ ممتص ⇒ إشارة موجبة.</div></div></div>
      <div class="step"><span class="k">3</span><div>The dependent source: its voltage is <span class="mth">0.6I = 0.6 × 5 = 3 V</span>, with 4 A entering from the positive side.
        <span class="why">Work out the value of the dependent source first, then multiply by the current.</span>
        <div class="ar">نحسب قيمة المصدر التابع الأول، بعدين نضرب في التيار.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">p₃ = 4 × 0.6 × 5 = 12 W</span> → absorbed
        <span class="why">Entering the positive terminal means positive.</span>
        <div class="ar">داخل من الموجب ⇒ موجب، فـ ١٢ واط ممتصة.</div></div></div>
      <div class="step"><span class="k">5</span><div><span class="mth">p₄ = vi = (3)(5) = 15 W</span> → absorbed
        <span class="why">Entering the positive terminal again.</span>
        <div class="ar">داخل من الموجب ⇒ موجب، فـ ١٥ واط ممتصة.</div></div></div>
      <div class="step"><span class="k">6</span><div>Check: <span class="mth">−45 + 18 + 12 + 15 = 0</span>
        <span class="why">The sum must always be zero.</span>
        <div class="ar">لازم المجموع يساوي صفر دايمًا.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> p₁ = −45 W (supplied), p₂ = 18 W, p₃ = 12 W, p₄ = 15 W (the last three absorbed), and the total is zero.
      <div class="ar">الخلاصة: p₁ = −٤٥ واط (مزوّدة)، و p₂ = ١٨ واط، و p₃ = ١٢ واط، و p₄ = ١٥ واط (التلاتة ممتصة)، والمجموع صفر.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[2]["l2-ex-elements"] = "Worked examples: power in circuit elements";

/* ================= LECTURE 3 · 01 · l3-elements ================= */
window.STUDY_EN[3] = window.STUDY_EN[3] || {};
window.STUDY_EN[3]["l3-elements"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The slides open with a reminder of the two kinds of source, because Ohm's law and Kirchhoff's laws deal with them the whole time.</p>
  </div>
  <div class="ar">السلايدات بتبدأ بتذكير بنوعين المصادر، لأن قانون أوم وكيرشوف هيتعاملوا معاهم طول الوقت.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Independent source <span class="g">المصدر المستقل</span></h3>
    <p>An ideal <span class="en">independent source</span><span class="g">مصدر مستقل</span> is an active element that gives a <b>specified</b> voltage or current, completely independent of the other elements. Independent voltage sources are batteries and generators, and an independent current source gives a specified current whatever the voltage across it.</p>
    <div class="ar">المصدر المستقل بيدي جهد أو تيار محدد ومستقل تمامًا عن باقي العناصر. مصادر الجهد: البطاريات والمولدات، ومصدر التيار بيدي تيار محدد بغض النظر عن الجهد عليه.</div>
  </div>
  <div class="card violet">
    <h3>Dependent source <span class="g">المصدر التابع</span></h3>
    <p>A <span class="en">dependent (controlled) source</span><span class="g">مصدر تابع</span> is an active element whose quantity is controlled by another voltage or current. Its four forms: <b>VCVS · CCVS · VCCS · CCCS</b>.</p>
    <div class="ar">المصدر التابع كميته بيتحكم فيها جهد أو تيار تاني، وأشكاله الأربعة: VCVS · CCVS · VCCS · CCCS.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 02 · l3-resistivity ================= */
window.STUDY_EN[3]["l3-resistivity"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Every material opposes the flow of charge differently. That property is the <b>resistivity</b>, and <b>resistance</b> is what it produces in a particular piece of material.</p>
  </div>
  <div class="ar">كل مادة بتعاند مرور الشحنة بشكل مختلف. الخاصية دي اسمها مقاومية، والمقاومة هي نتيجتها في قطعة محددة.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Resistance <span class="g">المقاومة</span> <span class="tag">R</span></h3>
    <p>Materials in general have a characteristic behaviour in opposing the flow of electric charge. That physical property, the ability to resist current, is called <span class="en">resistance</span><span class="g">المقاومة</span>, <b>R</b>.</p>
    <div class="ar">المواد ليها سلوك مميز في مقاومة مرور الشحنة، والخاصية الفيزيائية دي اسمها المقاومة R.</div>
  </div>
  <div class="card cyan">
    <h3>Resistivity <span class="g">المقاومية</span> <span class="tag">ρ</span></h3>
    <div class="formula">
      <span class="lbl">RESISTANCE OF A PIECE OF MATERIAL</span>
      <div class="fx">R = ρ ℓ / A</div>
      <div class="legend"><span><i>ℓ</i> length (m)</span><span><i>A</i> cross-sectional area</span><span><i>ρ</i> resistivity (Ω·m)</span></div>
    </div>
    <p>The resistance of a piece grows with its length and falls with its cross-sectional area, and it depends on the material through <span class="mth">ρ</span>.</p>
    <div class="ar">مقاومة أي مادة: R = ρ ℓ / A، حيث A مساحة المقطع و ℓ الطول و ρ المقاومية بوحدة أوم·متر.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 03 · l3-ohm ================= */
window.STUDY_EN[3]["l3-ohm"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The most famous equation in all of electricity, and it is one idea: voltage and current are directly proportional when the resistance is constant.</p>
  </div>
  <div class="ar">أشهر معادلة في الكهربا كلها، وكلها فكرة واحدة: الجهد والتيار بيتناسبوا طرديًا عند مقاومة ثابتة.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>The resistor as an element <span class="g">المقاومة كعنصر</span></h3>
    <p>The element used to represent the current-opposing behaviour of a material is the <span class="en">resistor</span><span class="g">المقاومة</span>, and Ohm's law found the relation between current and voltage in it.</p>
    <div class="ar">العنصر المستخدم في تمثيل سلوك المادة المقاوم للتيار هو المقاومة، وقانون أوم وجد العلاقة بين التيار والجهد فيها.</div>
  </div>
  <div class="card amber">
    <h3>The law <span class="g">نص القانون</span></h3>
    <div class="formula">
      <span class="lbl">OHM'S LAW</span>
      <div class="fx">v ∝ i</div>
      <div class="legend"><span><i>v</i> voltage across the resistor</span><span><i>i</i> current through it</span></div>
    </div>
    <p>The voltage <span class="mth">v</span> across the resistor is directly proportional to the current <span class="mth">i</span> through it: <span class="mth">v ∝ i</span>. Ohm defined the constant of proportionality as the resistance itself, <b>R</b>, which gives <span class="mth">v = iR</span>.</p>
    <div class="ar">الجهد على المقاومة يتناسب طرديًا مع التيار اللي بيمر فيها: v ∝ i. وأوم عرّف ثابت التناسب على إنه المقاومة R، فتبقى v = iR.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 04 · l3-polarity ================= */
window.STUDY_EN[3]["l3-polarity"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Ohm's law is not just multiplication. The current direction and the voltage polarity have to agree with the passive sign convention, or the sign comes out wrong.</p>
  </div>
  <div class="ar">قانون أوم مش مجرد ضرب. اتجاه التيار وقطبية الجهد لازم يكونوا متوافقين مع اصطلاح الإشارة، وإلا الإشارة هتطلع غلط.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>The positive case <span class="g">الحالة الموجبة</span></h3>
    <div class="formula"><span class="lbl">CURRENT FROM HIGHER TO LOWER POTENTIAL</span><div class="fx">v = +i R</div></div>
    <p>If the current goes from a higher voltage to a lower one: <span class="mth">v = iR</span>. This is the normal situation in a resistor: the current enters the positive terminal and leaves the negative one.</p>
    <div class="ar">لو التيار بيمشي من جهد أعلى لجهد أقل، يبقى v = iR. وده الوضع الطبيعي: التيار بيدخل من الموجب ويخرج من السالب.</div>
  </div>
  <div class="card violet">
    <h3>The negative case <span class="g">الحالة السالبة</span></h3>
    <div class="formula"><span class="lbl">CURRENT FROM LOWER TO HIGHER POTENTIAL</span><div class="fx">v = −i R</div></div>
    <p>If the current goes from a lower voltage to a higher one: <span class="mth">v = −iR</span>. This happens when you are working in the direction opposite to the actual current, or when you apply the law to a source.</p>
    <div class="ar">لو التيار بيمشي من جهد أقل لجهد أعلى، يبقى v = −iR. وده بيحصل لما تمشي في اتجاه معاكس للتيار الفعلي، أو لما تطبّق القانون على مصدر.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[3] = {
  "l3-elements": "Quick recap: circuit elements",
  "l3-resistivity": "Resistance and resistivity",
  "l3-ohm": "Ohm's law",
  "l3-polarity": "Voltage polarity and the sign convention"
};

/* ================= LECTURE 3 · 05 · l3-short-open ================= */
window.STUDY_EN[3]["l3-short-open"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Ohm's law gives us two extreme cases: a resistance of zero and a resistance of infinity.</p>
  </div>
  <div class="ar">قانون أوم بيدينا حالتين على الأطراف: مقاومة بصفر، ومقاومة بمالانهاية.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Short circuit <span class="g">الدائرة القصيرة</span></h3>
    <p>An element with <span class="mth">R = 0</span> is a <span class="en">short circuit</span><span class="g">دائرة قصيرة</span>, so <span class="mth">v = iR = 0</span>: an ideal wire, current passes with no voltage across it.</p>
    <div class="ar">عنصر مقاومته R = 0 اسمه دائرة قصيرة، وبالتالي v = iR = 0: سلك مثالي، التيار بيمر بدون أي جهد عليه.</div>
  </div>
  <div class="card violet">
    <h3>Open circuit <span class="g">الدائرة المفتوحة</span></h3>
    <p>An element with <span class="mth">R = ∞</span> is an <span class="en">open circuit</span><span class="g">دائرة مفتوحة</span>, so <span class="mth">i = lim (v/R) = 0</span>: whatever the voltage, the current is zero because the path is cut.</p>
    <div class="ar">عنصر مقاومته R = ∞ اسمه دائرة مفتوحة، وبالتالي التيار صفر مهما كان الجهد، لأن المسار مقطوع.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 06 · l3-resistor-types ================= */
window.STUDY_EN[3]["l3-resistor-types"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>In practice a resistor is not one single type. There are fixed and variable ones, and there are those that obey Ohm's law and those that do not.</p>
  </div>
  <div class="ar">المقاومة في الواقع مش نوع واحد. فيه ثابت ومتغيّر، وفيه اللي بيخضع لقانون أوم واللي ما بيخضعش.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Fixed resistors <span class="g">مقاومات ثابتة</span></h3>
    <p>A resistor is either <b>fixed</b> or variable, and most resistors are fixed. The two common fixed types are <span class="en">wirewound</span><span class="g">سلكية</span> and <span class="en">composition</span><span class="g">تركيبية</span>. Composition resistors are the cheap general-purpose type; wirewound resistors are the ones used for a high power rating or a very low resistance.</p>
    <div class="ar">أغلب المقاومات ثابتة، والنوعين الشائعين: السلكية والتركيبية، والتركيبية بتُستخدم لما تكون مطلوب مقاومة كبيرة.</div>
  </div>
  <div class="card blue">
    <h3>Potentiometer <span class="g">المقاومة المتغيرة</span></h3>
    <p>A <b>variable</b> resistor has an adjustable resistance. The common one is the <span class="en">potentiometer</span><span class="g">بوتنشيومتر</span>, or pot for short. It has three terminals: two at the ends of the track and a third on the moving brush, the <span class="en">wiper</span><span class="g">الفرشاة المتحركة</span>.</p>
    <div class="ar">المقاومة المتغيرة مقاومتها قابلة للضبط، والشائعة اسمها بوتنشيومتر. ليها ٣ أطراف: طرفين على آخرَي المسار والثالث على الفرشاة المتحركة.</div>
  </div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Linear resistor <span class="g">مقاومة خطية</span></h3>
    <p>Not every resistor obeys Ohm's law. The one that does is a <span class="en">linear resistor</span><span class="g">مقاومة خطية</span>: its resistance is constant, and its i-v curve is a straight line through the origin.</p>
    <div class="ar">المقاومة اللي بتخضع لقانون أوم اسمها خطية: مقاومتها ثابتة، ومنحنى i-v بتاعها خط مستقيم بيعدي من نقطة الأصل.</div>
  </div>
  <div class="card violet">
    <h3>Nonlinear resistor <span class="g">مقاومة غير خطية</span></h3>
    <p>A <span class="en">nonlinear resistor</span><span class="g">مقاومة غير خطية</span> does not obey Ohm's law: its resistance changes with current, and its i-v curve is not a straight line. Examples: a filament lamp and a varistor.</p>
    <div class="ar">غير الخطية ما بتخضعش لقانون أوم، ومقاومتها بتتغير مع التيار، ومنحنى i-v مش خط مستقيم. مثال: مصباح فتيلة، واريستور.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 07 · l3-conductance ================= */
window.STUDY_EN[3]["l3-conductance"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The reciprocal of resistance. No new information, just another way of measuring the same thing: how well the element passes current rather than how much it opposes it.</p>
  </div>
  <div class="ar">مقلوب المقاومة. مفيش معلومة جديدة، بس طريقة تانية لقياس نفس الحاجة: العنصر بيمرر التيار قد إيه، مش بيعانده قد إيه.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Conductance <span class="g">التوصيلية</span> <span class="tag">G</span></h3>
    <div class="formula">
      <span class="lbl">CONDUCTANCE · RECIPROCAL OF RESISTANCE</span>
      <div class="fx">G = 1/R = i/v</div>
      <div class="legend"><span><i>G</i> siemens (S)</span><span><i>R</i> ohms (Ω)</span></div>
    </div>
    <p>It measures how well the element conducts current.</p>
    <div class="ar">التوصيلية هي مقلوب المقاومة، ورمزها G، وبتقيس قد إيه العنصر بيوصّل التيار كويس.</div>
  </div>
  <div class="card cyan">
    <h3>Units <span class="g">الوحدات</span></h3>
    <p>Measured in the <span class="en">mho</span><span class="g">مهو</span> (℧), the reciprocal of the ohm, and in SI in <span class="en">siemens</span><span class="g">سيمنز</span> (S): <span class="mth">1 S = 1 ℧ = 1 A/V</span>.</p>
    <p>The same resistance can be written in ohms or in siemens: for example <span class="mth">10 Ω = 0.1 S</span>.</p>
    <div class="ar">بتتقاس بالمهو ℧ أو السيمنز S: ١ S = ١ ℧ = ١ A/V. ونفس المقاومة تتصاغ بالأوم أو بالسيمنز، مثال: ١٠ أوم = ٠.١ سيمنز.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 08 · l3-power ================= */
window.STUDY_EN[3]["l3-power"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The same power law, p = vi, but with Ohm's law folded into it, giving three forms. Use whichever one matches the quantities you were given.</p>
  </div>
  <div class="ar">بنفس قانون القدرة p = vi، لكن مع قانون أوم تطلع منه تلات صيغ، تستخدم أي واحدة فيها المعطى عندك.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Power in terms of R <span class="g">القدرة بالمقاومة</span></h3>
    <div class="formula">
      <span class="lbl">POWER IN TERMS OF R</span>
      <div class="fx">p = v i = i²R = v²/R</div>
      <div class="legend"><span><i>i²R</i> when current and resistance are known</span><span><i>v²/R</i> when voltage and resistance are known</span></div>
    </div>
    <div class="ar">p = vi = i²R = v²/R: الصيغة i²R لو التيار والمقاومة معروفين، و v²/R لو الجهد والمقاومة معروفين.</div>
  </div>
  <div class="card cyan">
    <h3>Power in terms of G <span class="g">القدرة بالتوصيلية</span></h3>
    <div class="formula">
      <span class="lbl">POWER IN TERMS OF G</span>
      <div class="fx">p = v i = v²G = i²/G</div>
      <div class="legend"><span><i>v²G</i> when voltage and conductance are known</span><span><i>i²/G</i> when current and conductance are known</span></div>
    </div>
    <div class="ar">p = vi = v²G = i²/G: v²G لو الجهد والتوصيلية معروفين، و i²/G لو التيار والتوصيلية معروفين.</div>
  </div>
</div>

<div class="grid two">
  <div class="card">
    <h3>Note 1: it is nonlinear <span class="g">ملاحظة ١</span></h3>
    <p>The power dissipated in a resistor is a <b>nonlinear</b> function of current or voltage, because it is squared. If the current doubles, the power becomes <b>four times</b> larger.</p>
    <div class="ar">القدرة المتبددة دالة غير خطية في التيار أو الجهد لأنها مربعة: لو التيار اتضاعف، القدرة بتزيد أربع مرات.</div>
  </div>
  <div class="card">
    <h3>Note 2: always positive <span class="g">ملاحظة ٢</span></h3>
    <p>Since R and G are positive quantities, the power dissipated in a resistor is <b>always positive</b>. A resistor always absorbs power from the circuit: it is a passive element that cannot generate energy.</p>
    <div class="ar">بما إن R و G موجبتين، فالقدرة المتبددة في المقاومة دايمًا موجبة: بتمتص قدرة، وهي عنصر خامل غير قادر على توليد طاقة.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[3]["l3-short-open"] = "Two extremes: short circuit and open circuit";
window.STUDY_EN_TITLES[3]["l3-resistor-types"] = "Types of resistors";
window.STUDY_EN_TITLES[3]["l3-conductance"] = "Conductance";
window.STUDY_EN_TITLES[3]["l3-power"] = "Power dissipated by a resistor";

/* ================= LECTURE 3 · 09 · l3-ex-ohm ================= */
window.STUDY_EN[3]["l3-ex-ohm"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The slide's example, word for word: a 30 V source across a 5 kΩ resistor. The same data goes into three different laws.</p>
  </div>
  <div class="ar">مثال السلايد بحرفه: مصدر ٣٠ فولت على مقاومة ٥ كيلو أوم. نفس المعطيات بندخلها في تلات قوانين مختلفة.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 1</span><h4>Find i, G and p</h4></div>
  <div class="ex-body">
    <div class="q">In the circuit shown, a <b>30 V</b> voltage source sits across a <b>5 kΩ</b> resistor. Find the current i, the conductance G and the power p.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The voltage across the resistor equals the source voltage: 30 V
        <span class="why">The resistor and the source are connected across the same two terminals, with nothing else between them.</span>
        <div class="ar">الجهد على المقاومة = جهد المصدر، لأنهم متوصلين على نفس الطرفين ومفيش عنصر بينهم.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">i = v / R = 30 / (5 × 10³)</span>
        <span class="why">kΩ must be converted to ohms: 5 kΩ = 5000 Ω.</span>
        <div class="ar">لازم نحوّل kΩ لأوم: ٥ كيلو أوم = ٥٠٠٠ أوم.</div></div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">i = 6 × 10⁻³ A = 6 mA</span>
        <span class="why">Dividing by 5000 drops the result into milliamperes.</span>
        <div class="ar">القسمة على ٥٠٠٠ بتطلع الناتج بالمللي أمبير: ٦ مللي أمبير.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">G = 1/R = 1/(5 × 10³) = 0.2 × 10⁻³ S = 0.2 mS</span>
        <span class="why">Conductance is the reciprocal of resistance, in siemens.</span>
        <div class="ar">التوصيلية مقلوب المقاومة، ووحدتها سيمنز: ٠.٢ مللي سيمنز.</div></div></div>
      <div class="step"><span class="k">5</span><div><span class="mth">p = v i = 30 × 6 × 10⁻³ = 180 mW</span>
        <span class="why">The easiest route: voltage times current.</span>
        <div class="ar">أسهل طريق: الجهد × التيار = ١٨٠ مللي واط.</div></div></div>
      <div class="step"><span class="k">6</span><div><span class="mth">p = i²R = (6 × 10⁻³)² × 5000 = 180 mW</span>
        <span class="why">The second route gives the same number, which confirms the answer.</span>
        <div class="ar">الطريق التاني بيدي نفس الرقم، وده تأكيد للحل.</div></div></div>
      <div class="step"><span class="k">7</span><div><span class="mth">p = v²G = 30² × 0.2 × 10⁻³ = 180 mW</span>
        <span class="why">The third route, through conductance, also gives 180 mW.</span>
        <div class="ar">الطريق التالت بالتوصيلية برضه ١٨٠ مللي واط.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> i = 6 mA, G = 0.2 mS, p = 180 mW. All three power routes agree, so pick the one whose quantities you were given.
      <div class="ar">الخلاصة: التيار ٦ مللي أمبير، والتوصيلية ٠.٢ مللي سيمنز، والقدرة ١٨٠ مللي واط. والتلات طرق بيطلعوا نفس النتيجة.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Exercise</span><h4>A quick exercise on Ohm's law</h4></div>
  <div class="ex-body">
    <div class="q">A <b>4 Ω</b> resistor has <b>12 V</b> across it. Find the current and the power dissipated.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div><span class="mth">i = v / R = 12 / 4 = 3 A</span>
        <span class="why">Ohm's law directly, and every unit is already an SI unit.</span>
        <div class="ar">قانون أوم مباشرة، والوحدات كلها أساسية: ٣ أمبير.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">p = v i = 12 × 3 = 36 W</span>
        <span class="why">Voltage times current.</span>
        <div class="ar">الجهد × التيار = ٣٦ واط.</div></div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">p = i²R = 9 × 4 = 36 W</span>
        <span class="why">Confirmation through the second route.</span>
        <div class="ar">تأكيد بالطريق التاني: ٣٦ واط.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 3 A, and 36 W is dissipated as heat in the resistor.
      <div class="ar">الخلاصة: ٣ أمبير، و٣٦ واط بتتبدد حرارة في المقاومة.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 10 · l3-topology ================= */
window.STUDY_EN[3]["l3-topology"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Before you start calculating, you have to read the shape of the circuit: what is connected to what. That is the network topology.</p>
  </div>
  <div class="ar">قبل ما تبدأ تحسب، لازم تقرا شكل الدائرة: مين متوصل بمين. ده اسمه توبولوجي الشبكة.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Network vs circuit <span class="g">شبكة ولا دائرة</span></h3>
    <p>A <span class="en">network</span><span class="g">شبكة</span> is an interconnection of elements or devices. A <span class="en">circuit</span><span class="g">دائرة</span> is a network that provides one or more closed paths. So every circuit is a network, but not every network is a circuit.</p>
    <div class="ar">الشبكة توصيل عناصر أو أجهزة، أما الدائرة فهي شبكة بتوفّر مسار مقفول واحد أو أكثر. يعني كل دائرة شبكة، لكن مش كل شبكة دائرة.</div>
  </div>
  <div class="card amber">
    <h3>Topology <span class="g">توبولوجي الشبكة</span></h3>
    <p>In <span class="en">network topology</span><span class="g">توبولوجي الشبكة</span> we study the properties related to where the elements sit in the network and the geometric shape of the interconnection. Those elements are the <b>branches</b>, the <b>nodes</b> and the <b>loops</b>.</p>
    <div class="ar">بندرس الخصائص المتعلقة بمكان العناصر في الشبكة والشكل الهندسي للتوصيل: الفروع والعُقد والحلقات.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 11 · l3-nodes ================= */
window.STUDY_EN[3]["l3-nodes"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Three words: know them and you can read any circuit and calculate it. Each has an exact definition in the slides.</p>
  </div>
  <div class="ar">تلات كلمات لو عرفتهم هتعرف تقرا أي دائرة وتحسبها، وكل واحدة ليها تعريف محدد في السلايدات.</div>
</div>

<div class="grid">
  <div class="card cyan">
    <h3>Branch <span class="g">الفرع</span></h3>
    <p>A <span class="en">branch</span><span class="g">فرع</span> represents a single element, or any two-terminal element. Every element in the circuit is one branch: four elements means four branches.</p>
    <div class="ar">الفرع يمثل عنصر واحد أو أي عنصر بطرفين. كل عنصر = فرع، فأربع عناصر = أربع فروع.</div>
  </div>
  <div class="card amber">
    <h3>Node <span class="g">العقدة</span></h3>
    <p>A <span class="en">node</span><span class="g">عقدة</span> is the connection point between two or more branches. It is usually marked with a dot in the drawing.</p>
    <div class="ar">العقدة هي نقطة التوصيل بين فرعين أو أكثر، وبتتحدد بنقطة في رسم الدائرة.</div>
  </div>
  <div class="card violet">
    <h3>Loop <span class="g">الحلقة</span></h3>
    <p>A <span class="en">loop</span><span class="g">حلقة</span> is any closed path in the circuit: it starts at a node, passes through a set of nodes, and returns to the starting point without passing through any node more than once.</p>
    <div class="ar">الحلقة أي مسار مقفول: بتبدأ من عقدة، وتعدّي على مجموعة عُقد، وترجع لنقطة البداية من غير ما تعدّي على أي عقدة أكتر من مرة.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[3]["l3-ex-ohm"] = "Worked example: current, conductance and power";
window.STUDY_EN_TITLES[3]["l3-topology"] = "Network and circuit topology";
window.STUDY_EN_TITLES[3]["l3-nodes"] = "Branches, nodes and loops";

/* ================= LECTURE 3 · 12 · l3-series ================= */
window.STUDY_EN[3]["l3-series"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>One equation ties the number of branches, nodes and loops together, then comes the exact definition of series and parallel.</p>
  </div>
  <div class="ar">فيه معادلة بتربط عدد الفروع والعُقد والحلقات، وبعدها تعريف دقيق للتوالّي والتوازي.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Fundamental theorem of network topology <span class="g">معادلة التوبولوجي</span></h3>
    <div class="formula">
      <span class="lbl">BRANCHES, LOOPS, NODES</span>
      <div class="fx">b = l + n − 1</div>
      <div class="legend"><span><i>b</i> branches</span><span><i>l</i> independent loops</span><span><i>n</i> nodes</span></div>
    </div>
    <div class="ar">b = l + n − 1، حيث b عدد الفروع و l عدد الحلقات المستقلة و n عدد العُقد.</div>
  </div>
  <div class="card cyan">
    <h3>Series <span class="g">على التوالي</span></h3>
    <p>Two or more elements are in <span class="en">series</span><span class="g">توالي</span> when they share <b>only one node</b>, so the same current passes through them: connected end to end.</p>
    <div class="ar">على التوالي: بيشتركوا في عقدة واحدة فقط، فبالتالي نفس التيار بيمر فيهم، متوصلين ورا بعض end to end.</div>
  </div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Parallel <span class="g">على التوازي</span></h3>
    <p>Two or more elements are in <span class="en">parallel</span><span class="g">توازي</span> when they are connected across the <b>same two nodes</b>, so they have the same voltage.</p>
    <div class="ar">على التوازي: متوصلين على نفس العقدتين، فبالتالي ليهم نفس الجهد.</div>
  </div>
  <div class="card violet">
    <h3>Neither <span class="g">ولا واحد ولا التاني</span></h3>
    <p>Elements can be connected in a way that is neither series nor parallel. That is not a defect: it happens often, and then we use Kirchhoff.</p>
    <div class="ar">ممكن العناصر تتوصل بطريقة تبقى فيها لا على التوالي ولا على التوازي، وده مش عيب: بيحصل كتير، ووقتها بنستخدم كيرشوف.</div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 13 · l3-ex-topology ================= */
window.STUDY_EN[3]["l3-ex-topology"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The slide's question, word for word: how many branches and how many nodes, and which elements are in series and which in parallel.</p>
  </div>
  <div class="ar">سؤال السلايد بحرفه: كام فرع وكام عقدة، وإيه اللي على التوالي وإيه اللي على التوازي.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 2</span><h4>Branches, nodes, series and parallel</h4></div>
  <div class="ex-body">
    <div class="q">In the circuit shown (a 10 V source, a 5 Ω resistor, a 6 Ω resistor and a 2 A current source), find the number of branches and nodes, and identify which elements are in series and which in parallel.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The number of elements is four: 10 V, 5 Ω, 6 Ω, 2 A
        <span class="why">Each element is one branch, so the number of branches equals the number of elements.</span>
        <div class="ar">كل عنصر = فرع، فعدد الفروع = عدد العناصر.</div></div></div>
      <div class="step"><span class="k">2</span><div>So there are <b>4 branches</b>
        <span class="why">A branch is a single two-terminal element.</span>
        <div class="ar">يبقى ٤ فروع، لأن الفرع = عنصر واحد بطرفين.</div></div></div>
      <div class="step"><span class="k">3</span><div>The nodes: top-left (between 10 V and 5 Ω), top-middle (between 5 Ω, 6 Ω and the source), and the bottom one (joining 10 V, 6 Ω and 2 A)
        <span class="why">A node is where two or more branches meet; the whole bottom side is one node because no element sits between its ends.</span>
        <div class="ar">العقدة = نقطة التقاء فرعين أو أكثر، والطرف السفلي كله عقدة واحدة لأن مفيش عنصر بينهم.</div></div></div>
      <div class="step"><span class="k">4</span><div>So there are <b>3 nodes</b>, and the equation confirms it: <span class="mth">b = l + n − 1 ⇒ 4 = l + 3 − 1 ⇒ l = 2</span>
        <span class="why">Two independent loops, which is what the theorem predicts.</span>
        <div class="ar">يبقى ٣ عُقد، والمعادلة تأكد: ٤ = l + ٣ − ١ ⇒ l = ٢ حلقة مستقلة.</div></div></div>
      <div class="step"><span class="k">5</span><div>The 5 Ω resistor is in <b>series</b> with the 10 V source
        <span class="why">The same current passes through both, and they share only one node.</span>
        <div class="ar">المقاومة ٥ أوم على التوالي مع مصدر ١٠ فولت: نفس التيار بيمر فيهم وبيشتركوا في عقدة واحدة فقط.</div></div></div>
      <div class="step"><span class="k">6</span><div>The 6 Ω resistor is in <b>parallel</b> with the 2 A current source
        <span class="why">Both are connected across the same two nodes (2 and 3), so they share the same voltage.</span>
        <div class="ar">المقاومة ٦ أوم على التوازي مع مصدر التيار: الاتنين على نفس العقدتين، فليهم نفس الجهد.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> 4 branches and 3 nodes. The 5 Ω is in series with the voltage source, and the 6 Ω is in parallel with the current source.
      <div class="ar">الخلاصة: ٤ فروع و٣ عُقد. الـ٥ أوم على التوالي مع مصدر الجهد، والـ٦ أوم على التوازي مع مصدر التيار.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 3 · 14 · l3-recap ================= */
window.STUDY_EN[3]["l3-recap"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>The six points you should leave this lecture with.</p></div>
  <div class="ar">اللي لازم تخرج بيه من المحاضرة دي، في ست نقاط.</div>
</div>

<div class="grid">
  <div class="card"><h3>Resistivity <span class="g">المقاومية</span></h3>
    <p><span class="mth">R = ρℓ/A</span>: length raises the resistance, area lowers it, and ρ depends on the material.</p>
    <div class="ar">R = ρℓ/A: الطول بيزوّد المقاومة، والمقطع بيقللها، وρ بتعتمد على المادة.</div></div>

  <div class="card"><h3>Ohm's law <span class="g">قانون أوم</span></h3>
    <p><span class="mth">v = iR</span>, watching the current direction and the voltage polarity. And <span class="mth">v = −iR</span> when the direction is reversed.</p>
    <div class="ar">v = iR مع مراعاة اتجاه التيار وقطبية الجهد، و v = −iR لو الاتجاه معاكس.</div></div>

  <div class="card"><h3>The two extremes <span class="g">الحالتان</span></h3>
    <p>Short: R = 0 → v = 0. Open: R = ∞ → i = 0.</p>
    <div class="ar">قصيرة: R = 0 → v = 0. مفتوحة: R = ∞ → i = 0.</div></div>

  <div class="card"><h3>Conductance and power <span class="g">التوصيلية والقدرة</span></h3>
    <p><span class="mth">G = 1/R = i/v</span> in siemens, and <span class="mth">p = i²R = v²/R = v²G</span>.</p>
    <div class="ar">G = 1/R = i/v بالسيمنز، و p = i²R = v²/R = v²G.</div></div>

  <div class="card"><h3>Topology <span class="g">التوبولوجي</span></h3>
    <p>Branch = element. Node = meeting point. Loop = closed path. And <span class="mth">b = l + n − 1</span>.</p>
    <div class="ar">فرع = عنصر، عقدة = نقطة التقاء، حلقة = مسار مقفول، و b = l + n − 1.</div></div>

  <div class="card"><h3>Series and parallel <span class="g">التوالي والتوازي</span></h3>
    <p>Series: same current, one shared node. Parallel: same voltage, the same two nodes.</p>
    <div class="ar">توالي: نفس التيار وعقدة مشتركة واحدة. توازي: نفس الجهد ونفس العقدتين.</div></div>
</div>
`;

window.STUDY_EN_TITLES[3]["l3-series"] = "Network theorem, series and parallel";
window.STUDY_EN_TITLES[3]["l3-ex-topology"] = "Worked example: counting branches and nodes";
window.STUDY_EN_TITLES[3]["l3-recap"] = "Lecture recap";

/* ================= LECTURE 4 · 01 · l4-power-recap ================= */
window.STUDY_EN[4] = window.STUDY_EN[4] || {};
window.STUDY_EN[4]["l4-power-recap"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The slides open with the power example we finished in lecture 2, because the same circuit comes back in Kirchhoff.</p>
  </div>
  <div class="ar">السلايدات بتبدأ بمثال القدرة اللي خلصنا منه في المحاضرة ٢، لأن نفس الدائرة هترجع في كيرشوف.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Element</th><th>Calculation</th><th>Result</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td>p₁</td><td>20 × (−5)</td><td><b>−100 W</b></td><td>supplied (current leaves the positive terminal)</td></tr>
          <tr><td>p₂</td><td>12 × 5</td><td><b>60 W</b></td><td>absorbed (current enters the positive terminal)</td></tr>
          <tr><td>p₃</td><td>8 × 6</td><td><b>48 W</b></td><td>absorbed</td></tr>
          <tr><td>p₄</td><td>8 × (−0.2 × 5)</td><td><b>−8 W</b></td><td>supplied</td></tr>
        </tbody>
      </table>
    </div>
    <p><b>Sum:</b> −100 + 60 + 48 − 8 = 0, so power supplied equals power absorbed.</p>
    <div class="ar">المجموع: −١٠٠ + ٦٠ + ٤٨ − ٨ = ٠، يعني القدرة المزوّدة = القدرة الممتصة.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">↩️</span><div>The step-by-step solution with the reason for every sign is in lecture 2, in the power-in-circuit-elements examples. If the signs are still unclear, go back to it before continuing.
      <div class="ar">الحل خطوة بخطوة مع سبب كل إشارة موجود في المحاضرة ٢. لو الإشارات لسه مش واضحة، ارجع لها قبل ما تكمل.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 02 · l4-topology-recap ================= */
window.STUDY_EN[4]["l4-topology-recap"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The same definitions as lecture 3, with an example to count on. The difference is that here you count from the drawing yourself.</p>
  </div>
  <div class="ar">نفس التعريفات اللي في المحاضرة ٣، ومثال عدّ عليها. الفرق إن هنا بنعدّ بنفسنا من الرسم.</div>
</div>

<div class="grid">
  <div class="card cyan">
    <h3>Branch <span class="g">الفرع</span></h3>
    <p>A <span class="en">branch</span><span class="g">فرع</span> represents a single element, or any two-terminal element.</p>
    <div class="ar">الفرع يمثل عنصر واحد أو أي عنصر بطرفين.</div>
  </div>
  <div class="card amber">
    <h3>Node <span class="g">العقدة</span></h3>
    <p>A <span class="en">node</span><span class="g">عقدة</span> is the connection point between two or more branches, marked with a dot in the drawing.</p>
    <div class="ar">العقدة نقطة التوصيل بين فرعين أو أكثر، وبتتحدد بنقطة في الرسم.</div>
  </div>
  <div class="card violet">
    <h3>Loop <span class="g">الحلقة</span></h3>
    <p>A <span class="en">loop</span><span class="g">حلقة</span> is a closed path that starts at a node and returns to it without passing any node more than once.</p>
    <div class="ar">الحلقة مسار مقفول بيبدأ من عقدة ويرجع لها من غير ما يعدّي على أي عقدة أكتر من مرة.</div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 03 · l4-kirchhoff ================= */
window.STUDY_EN[4]["l4-kirchhoff"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Ohm's law ties the voltage of one element to its current. But in a circuit with ten elements, what decides the current in each one? That is where Kirchhoff comes in.</p>
  </div>
  <div class="ar">قانون أوم بيربط جهد عنصر واحد بتياره. لكن في دائرة فيها عشر عناصر، مين اللي بيحدد تيار كل واحد؟ هنا بييجي كيرشوف.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>The problem: not sufficient <span class="g">المشكلة</span></h3>
    <p>Ohm's law alone is not enough to analyse circuits. It gives a relation between the voltage of an element and its current, but it does not say how the currents distribute among the branches.</p>
    <div class="ar">قانون أوم لوحده مش كافي: بيدي علاقة بين جهد عنصر وتياره، لكنه مايقولش إزاي التيارات بتتوزع بين الفروع.</div>
  </div>
  <div class="card cyan">
    <h3>The fix: a sufficient toolkit <span class="g">الحل</span></h3>
    <p>When Ohm's law is joined by <b>Kirchhoff's two laws</b>, you have a sufficient and powerful toolkit to analyse a wide range of electrical circuits.</p>
    <div class="ar">لما يتقرن قانون أوم بقانونَي كيرشوف، بنبقى معانا طقم أدوات كافي وقوي لتحليل طائفة كبيرة من الدوائر.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>Who was Kirchhoff? <span class="g">مين كيرشوف</span></h3>
    <p><span class="en">Gustav Robert Kirchhoff</span><span class="g">جوستاف روبرت كيرشوف</span>, a German physicist (1824–1887), presented the two laws in <b>1847</b>. They are known officially as <span class="en">Kirchhoff's current law (KCL)</span> and <span class="en">Kirchhoff's voltage law (KVL)</span>.</p>
    <div class="ar">جوستاف روبرت كيرشوف، فيزيائي ألماني (١٨٢٤–١٨٨٧)، قدّم القانونين سنة ١٨٤٧: قانون كيرشوف للتيار KCL وقانون كيرشوف للجهد KVL.</div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 04 · l4-kcl ================= */
window.STUDY_EN[4]["l4-kcl"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Charge does not disappear. So any charge entering a node must leave it. That is the whole idea of KCL.</p>
  </div>
  <div class="ar">الشحنة ما بتختفيش. فأي شحنة داخلة عقدة لازم تخرج منها. دي كل فكرة KCL.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>The basis <span class="g">الأساس</span></h3>
    <p>KCL is built on the <span class="en">law of conservation of charge</span><span class="g">قانون حفظ الشحنة</span>, which requires that the algebraic sum of charges inside any system does not change.</p>
    <div class="ar">KCL مبني على قانون حفظ الشحنة، اللي بيقتضي إن المجموع الجبري للشحنات داخل أي نظام مايتغيرش.</div>
  </div>
  <div class="card amber">
    <h3>The law <span class="g">نص القانون</span></h3>
    <p>The <b>algebraic sum of the currents</b> entering a node (or a closed boundary) <b>equals zero</b>. Currents entering are taken as positive and leaving as negative, or the other way round: what matters is that you pick one convention and stick to it.</p>
    <div class="ar">المجموع الجبري للتيارات الداخلة لعقدة = صفر. والتيارات الداخلة موجبة والخارجة سالبة، أو العكس · المهم تختار اتفاق وتمشي عليه.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">⚖️</span><div>At any node: the algebraic sum of the currents is zero, which means the currents entering equal the currents leaving.
      <div class="ar">عند أي عقدة: مجموع التيارات الجبري = صفر، والتيارات الداخلة = التيارات الخارجة.</div>
    </div></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[4] = {
  "l4-power-recap": "Recap: power in circuit elements",
  "l4-topology-recap": "Recap: branches, nodes and loops",
  "l4-kirchhoff": "Introduction: why Kirchhoff?",
  "l4-kcl": "Kirchhoff's current law (KCL)"
};

/* ================= LECTURE 4 · 05 · l4-kvl ================= */
window.STUDY_EN[4]["l4-kvl"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Energy is not created from nothing. So if you walk around a loop and come back to the same point, the sum of the voltage differences must be zero.</p>
  </div>
  <div class="ar">الطاقة ما بتتخلقش من العدم. فلو لفيت حول حلقة ورجعت لنفس النقطة، مجموع فروق الجهد لازم يبقى صفر.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>The basis <span class="g">الأساس</span></h3>
    <p>KVL is built on the principle of <span class="en">conservation of energy</span><span class="g">حفظ الطاقة</span>: the algebraic sum of all voltages around a closed path (a loop) equals zero.</p>
    <div class="ar">KVL مبني على مبدأ حفظ الطاقة: المجموع الجبري لكل الجهود حول مسار مقفول = صفر.</div>
  </div>
  <div class="card amber">
    <h3>Second form <span class="g">صيغة تانية</span></h3>
    <p>The sum of <b>voltage drops</b> equals the sum of <b>voltage rises</b>.</p>
    <div class="ar">مجموع هبوط الجهد = مجموع ارتفاع الجهد.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>The direction decides the signs <span class="g">الاتجاه بيحدد الإشارات</span></h3>
    <p><b>Clockwise:</b> <span class="mth">−v₁ + v₂ + v₃ − v₄ + v₅ = 0</span>, so <span class="mth">v₂ + v₃ + v₅ = v₁ + v₄</span>.</p>
    <p><b>Counterclockwise:</b> <span class="mth">+v₁ − v₂ − v₃ + v₄ − v₅ = 0</span>: the same equation with every sign flipped, which is expected because you walked the other way.</p>
    <div class="ar">مع عقارب الساعة: −v₁ + v₂ + v₃ − v₄ + v₅ = 0، وبالتالي v₂ + v₃ + v₅ = v₁ + v₄. وعكس عقارب الساعة: نفس المعادلة لكن كل الإشارات اتقلبت.</div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 06 · l4-ex-v1v2 ================= */
window.STUDY_EN[4]["l4-ex-v1v2"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The first Kirchhoff example in the slides. The idea: Ohm's law gives each voltage in terms of the current, and KVL gives one equation in the unknown.</p>
  </div>
  <div class="ar">أول مثال كيرشوف في السلايدات. الفكرة: قانون أوم بيدي كل جهد بدلالة التيار، وKVL بيدي معادلة واحدة في المجهول.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 2</span><h4>Find v₁ and v₂</h4></div>
  <div class="ex-body">
    <div class="q">In the circuit shown (a 20 V source with 2 Ω and 3 Ω resistors), find the voltages v₁ and v₂. Note that v₂ is drawn with reversed polarity, the negative terminal on top, which affects its sign.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>From Ohm's law: <span class="mth">v₁ = 2i</span>
        <span class="why">The current enters the positive terminal of v₁, so the relation is positive.</span>
        <div class="ar">التيار بيدخل الطرف الموجب لـ v₁، فالعلاقة موجبة: v₁ = 2i.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">v₂ = −3i</span>
        <span class="why">The current enters the negative terminal of v₂ (the negative is on top), so Ohm's law carries a negative sign.</span>
        <div class="ar">التيار بيدخل الطرف السالب لـ v₂، فقانون أوم بيبقى بإشارة سالبة: v₂ = −3i.</div></div></div>
      <div class="step"><span class="k">3</span><div>KVL around the loop: <span class="mth">−20 + v₁ − v₂ = 0</span>
        <span class="why">Walking clockwise: you enter the source at its negative terminal (−20), then +v₁, then −v₂.</span>
        <div class="ar">بنمشي مع عقارب الساعة: −٢٠ ثم +v₁ ثم −v₂.</div></div></div>
      <div class="step"><span class="k">4</span><div>Substitute (1) and (2): <span class="mth">−20 + 2i + 3i = 0</span>
        <span class="why">Because −v₂ = −(−3i) = +3i: the two signs flipped.</span>
        <div class="ar">لأن −v₂ = −(−٣i) = +٣i، فالإشارتين اتقلبوا.</div></div></div>
      <div class="step"><span class="k">5</span><div><span class="mth">5i = 20 ⇒ i = 4 A</span>
        <span class="why">The coefficients of i were added and the result divided.</span>
        <div class="ar">جمعنا معاملات i وقسمنا: التيار ٤ أمبير.</div></div></div>
      <div class="step"><span class="k">6</span><div><span class="mth">v₁ = 2(4) = 8 V</span> and <span class="mth">v₂ = −3(4) = −12 V</span>
        <span class="why">Back into the Ohm's law equations with the current we found.</span>
        <div class="ar">نرجع لمعادلات أوم بالتيار اللي طلع: v₁ = ٨ فولت و v₂ = −١٢ فولت.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> i = 4 A, v₁ = 8 V, v₂ = −12 V. The negative sign on v₂ means the real voltage is opposite to the drawn polarity, not that the answer is wrong.
      <div class="ar">الخلاصة: i = ٤ أمبير، v₁ = ٨ فولت، v₂ = −١٢ فولت. والإشارة السالبة معناها إن الجهد الفعلي عكس القطبية المرسومة، مش إن الحل غلط.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 07 · l4-ex-v0i ================= */
window.STUDY_EN[4]["l4-ex-v0i"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The same method, but this time with a dependent source. The key is to write its voltage in terms of the unknown and carry on as usual.</p>
  </div>
  <div class="ar">نفس الطريقة، بس المرة دي فيه مصدر تابع. المفتاح إنك تكتب جهده بدلالة المجهول، وتكمل عادي.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 3</span><h4>Find v₀ and i with a dependent source</h4></div>
  <div class="ex-body">
    <div class="q">In the circuit shown (12 V source, 4 Ω resistor, dependent source 2v₀, 4 V source, 6 Ω resistor), find v₀ and i.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Apply KVL around the loop: <span class="mth">−12 + 4i + 2v₀ − 4 + 6i = 0</span>
        <span class="why">Clockwise: −12 (negative of the source), +4i (resistor, current entering the positive), +2v₀ (the dependent source), −4 (negative of the 4 V source), +6i (the last resistor).</span>
        <div class="ar">بالدوران مع عقارب الساعة: −١٢، ثم +٤i، ثم +٢v₀، ثم −٤، ثم +٦i.</div></div></div>
      <div class="step"><span class="k">2</span><div>Ohm's law on the 6 Ω resistor: <span class="mth">v₀ = −6i</span>
        <span class="why">The current direction makes it enter the negative terminal of v₀, so the sign is negative.</span>
        <div class="ar">التيار بيدخل الطرف السالب لـ v₀، فالإشارة سالبة: v₀ = −٦i.</div></div></div>
      <div class="step"><span class="k">3</span><div>Substitute into the KVL equation: <span class="mth">−16 + 10i − 12i = 0</span>
        <span class="why">The numbers combine (−12 − 4 = −16), and 2v₀ = 2(−6i) = −12i.</span>
        <div class="ar">جمعنا الأرقام (−١٢−٤=−١٦)، و ٢v₀ = ٢(−٦i) = −١٢i.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">−16 − 2i = 0 ⇒ i = −8 A</span>
        <span class="why">The unknown term was moved across and divided by −2.</span>
        <div class="ar">نقلنا الحد المجهول، والقسمة على −٢: التيار −٨ أمبير.</div></div></div>
      <div class="step"><span class="k">5</span><div><span class="mth">v₀ = −6(−8) = 48 V</span>
        <span class="why">Back into the Ohm's law equation with the current we found.</span>
        <div class="ar">نرجع لمعادلة أوم بالتيار اللي طلع: v₀ = ٤٨ فولت.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> i = −8 A and v₀ = 48 V. A negative current means its real direction is opposite to the arrow in the drawing, and the solution is still correct.
      <div class="ar">الخلاصة: i = −٨ أمبير و v₀ = ٤٨ فولت. التيار السالب اتجاهه الفعلي عكس السهم، والحل كله صح.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 08 · l4-combine ================= */
window.STUDY_EN[4]["l4-combine"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Instead of analysing a network of ten resistors, reduce it to one equivalent resistance: the same voltage and current at the terminals, in a simpler form.</p>
  </div>
  <div class="ar">بدل ما تحلل شبكة فيها عشر مقاومات، اختصرها لمقاومة واحدة مكافئة: نفس الجهد والتيار على الأطراف، شكل أبسط.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>How? <span class="g">إزاي؟</span></h3>
    <p>The combining process is made easy by <b>combining two at a time</b>. It is often possible and convenient to combine series and parallel resistors and reduce a resistive network to a single <span class="en">equivalent resistance R_eq</span><span class="g">مقاومة مكافئة</span>.</p>
    <div class="ar">عملية الدمج بتتسهل بدمج اتنين في المرة، ونقدر نختصر شبكة مقاومية لمقاومة مكافئة واحدة.</div>
  </div>
  <div class="card amber">
    <h3>Equivalent resistance <span class="g">المقاومة المكافئة</span></h3>
    <p>The <span class="en">equivalent resistance</span><span class="g">مقاومة مكافئة</span> is the resistance between the specified terminals of the network, and it must show the same i-v characteristics as the original network at those terminals.</p>
    <div class="ar">المقاومة المكافئة هي المقاومة بين الطرفين المحددين للشبكة، ولازم تظهر نفس خصائص i-v زي الشبكة الأصلية عند الأطراف.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[4]["l4-kvl"] = "Kirchhoff's voltage law (KVL)";
window.STUDY_EN_TITLES[4]["l4-ex-v1v2"] = "Worked example: find v₁ and v₂";
window.STUDY_EN_TITLES[4]["l4-ex-v0i"] = "Worked example: v₀ and i with a dependent source";
window.STUDY_EN_TITLES[4]["l4-combine"] = "Combining resistors: the idea";

/* ================= LECTURE 4 · 09 · l4-series ================= */
window.STUDY_EN[4]["l4-series"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>In series the current is one and the same, and the voltage divides between the resistors in proportion to their resistance. That is where the voltage-division rule comes from.</p>
  </div>
  <div class="ar">في التوالي التيار واحد، والجهد بيتقسم بين المقاومات بنسبة مقاومتها. ومن هنا طلعت قاعدة تقسيم الجهد.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Derivation <span class="g">الاستنتاج</span></h3>
    <p>Two resistors in series share the same current. By Ohm's law <span class="mth">v₁ = iR₁</span> and <span class="mth">v₂ = iR₂</span>, and by KVL <span class="mth">−v + v₁ + v₂ = 0</span>. So <span class="mth">v = v₁ + v₂ = i(R₁ + R₂)</span>, and <span class="mth">i = v / (R₁ + R₂)</span>.</p>
    <div class="ar">بقانون أوم v₁ = iR₁ و v₂ = iR₂، وبـ KVL: −v + v₁ + v₂ = 0، فـ v = i(R₁+R₂) و i = v/(R₁+R₂).</div>
  </div>
  <div class="card amber">
    <h3>Equivalent resistance <span class="g">المقاومة المكافئة</span></h3>
    <div class="formula">
      <span class="lbl">SERIES</span>
      <div class="fx">R_eq = R₁ + R₂</div>
      <div class="legend"><span>for N resistors: R_eq = ΣR</span></div>
    </div>
    <p>Since <span class="mth">v = i R_eq</span>, the equivalent resistance is the sum of the resistances, and in general for any N resistors in series the equivalent resistance is the sum of the resistances.</p>
    <div class="ar">بما إن v = i R_eq، يبقى R_eq = R₁ + R₂، وبشكل عام لأي عدد N من المقاومات على التوالي: المقاومة المكافئة = مجموع المقاومات.</div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 10 · l4-parallel ================= */
window.STUDY_EN[4]["l4-parallel"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>In parallel the voltage is one and the same and the current divides. Here the equivalent resistance comes out <b>smaller than the smallest</b> resistor, because there are more paths.</p>
  </div>
  <div class="ar">في التوازي الجهد واحد والتيار بيتقسم، والمقاومة المكافئة بتبقى أصغر من أصغر مقاومة، لأن المسارات بقت أكتر.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Derivation <span class="g">الاستنتاج</span></h3>
    <p>The two resistors are in parallel, so they have the same voltage: <span class="mth">v = i₁R₁ = i₂R₂</span>, which gives <span class="mth">i₁ = v/R₁</span> and <span class="mth">i₂ = v/R₂</span>. By KCL at the node <span class="mth">i = i₁ + i₂</span>.</p>
    <div class="ar">لهما نفس الجهد: v = i₁R₁ = i₂R₂، و KCL عند العقدة: i = i₁ + i₂.</div>
  </div>
  <div class="card amber">
    <h3>Product over sum <span class="g">حاصل الضرب على المجموع</span></h3>
    <p>Substituting: <span class="mth">i = v(1/R₁ + 1/R₂) = v/R_eq</span>, so <span class="mth">1/R_eq = 1/R₁ + 1/R₂</span>, and therefore:</p>
    <div class="formula">
      <span class="lbl">PARALLEL · TWO RESISTORS</span>
      <div class="fx">R_eq = R₁R₂ / (R₁ + R₂)</div>
    </div>
    <div class="ar">بالتعويض: 1/R_eq = 1/R₁ + 1/R₂، وبالتالي R_eq = R₁R₂/(R₁+R₂): حاصل الضرب على المجموع.</div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 11 · l4-extremes ================= */
window.STUDY_EN[4]["l4-extremes"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>If one of the two resistors becomes zero or infinity the law still holds, but the result turns into a known case.</p>
  </div>
  <div class="ar">لو مقاومة من الاتنين بقت صفر أو مالانهاية، القانون لسه شغال، بس النتيجة بتتحول لحالة معروفة.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>R₂ = 0 (short circuit) <span class="g">دائرة قصيرة</span></h3>
    <p>With <span class="mth">R₂ = 0</span>: <span class="mth">i₁ = iR₂/(R₁+R₂) = 0</span>, <span class="mth">i₂ = iR₁/(R₁+R₂) = i</span>, and <span class="mth">R_eq = 0</span>. The whole current bypasses R₁ and passes through the short, because it is the path of least resistance.</p>
    <div class="ar">لو R₂ = 0: التيار الكلي بيتجاوز R₁ ويمر كله في القصيرة، لأنها مسار أقل مقاومة، و R_eq = 0.</div>
  </div>
  <div class="card cyan">
    <h3>R₂ = ∞ (open circuit) <span class="g">دائرة مفتوحة</span></h3>
    <p>With <span class="mth">R₂ = ∞</span>: the current still flows through the path of least resistance, which is R₁. Taking the limit of <span class="mth">R_eq = R₁R₂/(R₁+R₂)</span> as <span class="mth">R₂ → ∞</span> gives <span class="mth">R_eq = R₁</span>.</p>
    <div class="ar">لو R₂ = ∞: التيار لسه بيمشي في مسار أقل مقاومة وهو R₁، وبأخذ النهاية لما R₂ → ∞ نحصل على R_eq = R₁.</div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 12 · l4-ex-req ================= */
window.STUDY_EN[4]["l4-ex-req"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The most important example in the lecture: you reduce the network step by step, and every step removes one resistor.</p>
  </div>
  <div class="ar">أهم مثال في المحاضرة: بتختصر الشبكة خطوة بخطوة، وكل خطوة بتقلل عدد المقاومات واحدة.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 4</span><h4>Find the equivalent resistance</h4></div>
  <div class="ex-body">
    <div class="q">Find R_eq for the circuit shown (4 Ω, 1 Ω, 5 Ω, 2 Ω, 6 Ω, 3 Ω and 8 Ω, with the terminals on the left).</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>6 Ω and 3 Ω are in parallel: <span class="mth">6 ‖ 3 = (6×3)/(6+3) = 2 Ω</span>
        <span class="why">Product over sum, where the symbol ‖ means parallel.</span>
        <div class="ar">حاصل الضرب على المجموع، والرمز ‖ معناه توازي: ٦ ‖ ٣ = ٢ أوم.</div></div></div>
      <div class="step"><span class="k">2</span><div>1 Ω and 5 Ω are in series: <span class="mth">1 + 5 = 6 Ω</span>
        <span class="why">The same current passes through them, so they add.</span>
        <div class="ar">نفس التيار بيمر فيهم، فبنجمعهم: ٦ أوم.</div></div></div>
      <div class="step"><span class="k">3</span><div>The 2 Ω with the 2 Ω that came out of the parallel: <span class="mth">2 + 2 = 4 Ω</span>
        <span class="why">The branch with 2 Ω is in series with the branch that gave (6 ‖ 3).</span>
        <div class="ar">الفرع اللي فيه ٢ أوم متوصل على التوالي مع الفرع اللي فيه (٦ ‖ ٣): ٤ أوم.</div></div></div>
      <div class="step"><span class="k">4</span><div>That 4 Ω with the 6 Ω from step 2, in parallel: <span class="mth">4 ‖ 6 = (4×6)/(4+6) = 2.4 Ω</span>
        <span class="why">They end up across the same two nodes, so they are in parallel.</span>
        <div class="ar">بقوا على نفس العقدتين، فتوازي: ٢.٤ أوم.</div></div></div>
      <div class="step"><span class="k">5</span><div>The rest is all in series: <span class="mth">R_eq = 4 + 2.4 + 8 = 14.4 Ω</span>
        <span class="why">The first 4 Ω and the last 8 Ω are in series with that result.</span>
        <div class="ar">الـ٤ أوم الأولانية والـ٨ أوم الأخيرة على التوالي مع الناتج: R_eq = ١٤.٤ أوم.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> R_eq = 14.4 Ω. The reduction order: 6‖3=2 ← 1+5=6 ← 2+2=4 ← 4‖6=2.4 ← 4+2.4+8=14.4.
      <div class="ar">الخلاصة: R_eq = ١٤.٤ أوم. وترتيب الاختصار: ٦‖٣=٢ ← ١+٥=٦ ← ٢+٢=٤ ← ٤‖٦=٢.٤ ← ٤+٢.٤+٨=١٤.٤.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Exercise</span><h4>Voltage and current division</h4></div>
  <div class="ex-body">
    <div class="q">A 12 V source across 2 Ω and 4 Ω in series. Find the voltage across each. Then, if the same two resistors are in parallel carrying a total of 6 A, find the current in each.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Series: <span class="mth">v₄ = R₂/(R₁+R₂) × v = 4/6 × 12 = 8 V</span>
        <span class="why">Voltage-division rule: the larger resistance takes the larger voltage.</span>
        <div class="ar">قاعدة تقسيم الجهد: المقاومة الأكبر بتاخد الجهد الأكبر: ٨ فولت.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">v₂ = 2/6 × 12 = 4 V</span>, and 8 + 4 = 12 V
        <span class="why">The two add up to the source voltage, which confirms it.</span>
        <div class="ar">والمجموع ١٢ فولت · تأكيد.</div></div></div>
      <div class="step"><span class="k">3</span><div>Parallel: <span class="mth">i₂ = i·R₂/(R₁+R₂) = 6 × 4/6 = 4 A</span>
        <span class="why">Current-division rule: the larger current goes through the smaller resistance.</span>
        <div class="ar">قاعدة تقسيم التيار: التيار الأكبر في المقاومة الأصغر: ٤ أمبير.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">i₄ = 6 × 2/6 = 2 A</span>, and 4 + 2 = 6 A
        <span class="why">The two add up to the total current, which confirms it.</span>
        <div class="ar">والمجموع ٦ أمبير · تأكيد.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> in series 8 V and 4 V; in parallel 4 A and 2 A.
      <div class="ar">الخلاصة: في التوالي ٨ فولت و٤ فولت، وفي التوازي ٤ أمبير و٢ أمبير.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[4]["l4-series"] = "Series resistors and voltage division";
window.STUDY_EN_TITLES[4]["l4-parallel"] = "Parallel resistors and current division";
window.STUDY_EN_TITLES[4]["l4-extremes"] = "Extreme cases of parallel resistors";
window.STUDY_EN_TITLES[4]["l4-ex-req"] = "Worked example: find R_eq";

/* ================= LECTURE 4 · 13 · l4-conductance ================= */
window.STUDY_EN[4]["l4-conductance"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The same combining rules, but inverted. It is useful when there are many resistors in parallel.</p>
  </div>
  <div class="ar">نفس قواعد الدمج، بس مقلوبة. وده مفيد لما تكون المقاومات كتير على التوازي.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Parallel: G <span class="g">التوازي</span></h3>
    <p>From <span class="mth">1/R_eq = 1/R₁ + 1/R₂ + …</span> and the definition <span class="mth">G = 1/R</span>:</p>
    <div class="formula">
      <span class="lbl">CONDUCTANCE IN PARALLEL</span>
      <div class="fx">G_eq = G₁ + G₂ + G₃ + … + G_N</div>
    </div>
    <p>The equivalent conductance of resistors in parallel is the sum of their conductances.</p>
    <div class="ar">التوصيلية المكافئة للمقاومات على التوازي = مجموع توصيلياتها.</div>
  </div>
  <div class="card cyan">
    <h3>Series: G <span class="g">التوالي</span></h3>
    <p>By the same logic, the equivalent conductance of resistors in series comes out exactly like the resistance of a parallel combination:</p>
    <div class="formula">
      <span class="lbl">CONDUCTANCE IN SERIES</span>
      <div class="fx">1/G_eq = 1/G₁ + 1/G₂ + … + 1/G_N</div>
    </div>
    <div class="ar">التوصيلية المكافئة للمقاومات على التوالي بتتحصل زي مقاومة التوازي بالظبط: 1/G_eq = 1/G₁ + 1/G₂ + …</div>
  </div>
</div>
`;

/* ================= LECTURE 4 · 14 · l4-recap ================= */
window.STUDY_EN[4]["l4-recap"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>The six points you should leave this lecture with.</p></div>
  <div class="ar">اللي لازم تخرج بيه من المحاضرة دي، في ست نقاط.</div>
</div>

<div class="grid">
  <div class="card"><h3>KCL <span class="g">قانون التيار</span></h3>
    <p>The algebraic sum of the currents at a node is zero: in equals out. Built on conservation of charge.</p>
    <div class="ar">مجموع التيارات الجبري عند عقدة = صفر · الداخل = الخارج، ومبني على حفظ الشحنة.</div></div>

  <div class="card"><h3>KVL <span class="g">قانون الجهد</span></h3>
    <p>The algebraic sum of the voltages around a loop is zero. Built on conservation of energy, and the sign of each voltage follows the terminal you meet first.</p>
    <div class="ar">مجموع الجهود الجبري حول حلقة = صفر، مبني على حفظ الطاقة، وإشارة كل جهد = أول طرف بتقابله.</div></div>

  <div class="card"><h3>Series <span class="g">التوالي</span></h3>
    <p><span class="mth">R_eq = ΣR</span>, same current, and the voltage divides directly: <span class="mth">vₙ = Rₙ/ΣR × v</span>.</p>
    <div class="ar">R_eq = ΣR، ونفس التيار، والجهد بيتقسم طرديًا: vₙ = Rₙ/ΣR × v.</div></div>

  <div class="card"><h3>Parallel <span class="g">التوازي</span></h3>
    <p><span class="mth">1/R_eq = Σ1/R</span>, and for two: <span class="mth">R₁R₂/(R₁+R₂)</span>. The current divides inversely.</p>
    <div class="ar">1/R_eq = Σ1/R، ولاتنين: R₁R₂/(R₁+R₂)، والتيار بيتقسم عكسيًا.</div></div>

  <div class="card"><h3>Extreme cases <span class="g">الحالات المتطرفة</span></h3>
    <p>R = 0, a short, pulls all the current; R = ∞, an open, leaves all the current in the other branch.</p>
    <div class="ar">R = 0 قصيرة بتسحب كل التيار، و R = ∞ مفتوحة بتخلي التيار كله في التاني.</div></div>

  <div class="card"><h3>Conductance <span class="g">التوصيلية</span></h3>
    <p>Parallel: <span class="mth">G_eq = ΣG</span>. Series: <span class="mth">1/G_eq = Σ1/G</span>.</p>
    <div class="ar">توازي: G_eq = ΣG، وتوالي: 1/G_eq = Σ1/G.</div></div>
</div>
`;

window.STUDY_EN_TITLES[4]["l4-conductance"] = "Conductance in series and parallel";
window.STUDY_EN_TITLES[4]["l4-recap"] = "Lecture recap";

/* ================= LECTURE 5 · 01 · l5-map ================= */
window.STUDY_EN[5] = window.STUDY_EN[5] || {};
window.STUDY_EN[5]["l5-map"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The lecture has only two parts, and the slides say so plainly: series and parallel, then the wye-delta transformation.</p>
  </div>
  <div class="ar">المحاضرة قسمين بس، والسلايدات بتقولهم بصراحة: توالي وتوازي، وتحويل واي‑دلتا.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Part one: series and parallel <span class="g">التوالي والتوازي</span></h3>
    <p>We take a group of resistors and replace them with a single one, the <span class="en">equivalent resistance</span><span class="g">المقاومة المكافئة</span>, then learn how the voltage divides in series and the current divides in parallel.</p>
    <div class="ar">بناخد مجموعة مقاومات ونستبدلها بمقاومة واحدة اسمها المقاومة المكافئة، وبعدها نتعلّم إزاي الجهد بيتوزّع في التوالي والتيار في التوازي.</div>
  </div>
  <div class="card violet">
    <h3>Part two: wye-delta <span class="g">واي‑دلتا</span></h3>
    <p>Some circuits have resistors that are neither in series nor in parallel at all. To solve them we replace a <b>wye (Y)</b> or <b>tee (T)</b> network with an equivalent <b>delta (Δ)</b> or <b>pi (Π)</b> network, and the circuit becomes ordinary series and parallel.</p>
    <div class="ar">فيه دوائر مقاوماتها مش توالي ولا توازي خالص. عشان نحلّها بنستبدل شبكة واي أو تِي بشبكة دلتا أو پاي مكافئة ليها.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">🎯</span><div>The core idea of the whole lecture: any part of a circuit between two points has <b>one equivalent resistance</b>. If you can replace it without changing the current or voltage outside it, the circuit has been flattened and becomes easy.
      <div class="ar">الفكرة الجوهرية: أي جزء من الدائرة بين نقطتين ليه مقاومة واحدة مكافئة. لو عرفت تستبدله بيها من غير ما تغيّر التيار ولا الجهد بره، الدائرة اتسطّحت وبقيت سهلة.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 02 · l5-series ================= */
window.STUDY_EN[5]["l5-series"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Series means the same current passes through every resistor, one after the other, with nothing branching off.</p>
  </div>
  <div class="ar">توالي يعني: نفس التيار بيمر في كل المقاومات، واحد ورا التاني، من غير ما يتفرّع.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Equivalent resistance <span class="g">المقاومة المكافئة</span></h3>
    <p>In series the equivalent resistance of any number of resistors is the <b>sum of the resistances themselves</b>. That is why series always increases resistance; it never reduces it.</p>
    <div class="ar">في التوالي المقاومة المكافئة لأي عدد من المقاومات هي مجموع المقاومات نفسها، فالتوالي بيزوّد المقاومة دايمًا.</div>
  </div>
  <div class="card cyan">
    <h3>The formula <span class="g">القانون</span></h3>
    <div class="formula">
      <span class="lbl">SERIES · EQUIVALENT RESISTANCE</span>
      <div class="fx">R_eq = R₁ + R₂ + ⋯ + R_N = Σ Rₙ</div>
      <div class="legend"><span><i>R_eq</i> equivalent resistance (Ω)</span><span><i>Rₙ</i> each resistor (Ω)</span><span><i>N</i> number of resistors</span></div>
    </div>
    <div class="ar">R_eq = R₁ + R₂ + ⋯ + R_N، حيث R_eq المقاومة المكافئة و Rₙ قيمة كل مقاومة و N عدد المقاومات.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">✅</span><div>Quick check: 2 Ω and 3 Ω in series = 2 + 3 = 5 Ω. Add a third resistor of 10 Ω and it becomes 15 Ω: the total grows with every resistor you add.
      <div class="ar">مثال سريع: ٢ أوم و٣ أوم على التوالي = ٥ أوم. ولو زوّدت مقاومة تالتة ١٠ أوم تبقى ١٥ أوم · المجموع بيكبر مع كل مقاومة بتضيفها.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 03 · l5-vdiv ================= */
window.STUDY_EN[5]["l5-vdiv"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The total voltage divides across resistors in series <b>in proportion to their resistance</b>: the larger resistance takes the larger voltage.</p>
  </div>
  <div class="ar">الجهد الكلي بيتقسّم على المقاومات على التوالي بنسبة مقاومتها: المقاومة الأكبر بياخد الجهد الأكبر.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Two resistors <span class="g">مقاومتان</span></h3>
    <div class="formula">
      <span class="lbl">VOLTAGE DIVISION · TWO RESISTORS</span>
      <div class="fx">v₁ = R₁/(R₁+R₂) · v &nbsp;&nbsp; v₂ = R₂/(R₁+R₂) · v</div>
      <div class="legend"><span><i>v</i> source voltage</span><span><i>v₁, v₂</i> voltage across each resistor</span></div>
    </div>
    <div class="ar">v₁ = R₁/(R₁+R₂) × v، و v₂ = R₂/(R₁+R₂) × v، حيث v جهد المصدر.</div>
  </div>
  <div class="card cyan">
    <h3>N resistors <span class="g">أي عدد N</span></h3>
    <div class="formula">
      <span class="lbl">GENERAL · N RESISTORS</span>
      <div class="fx">vₙ = Rₙ/(R₁ + R₂ + ⋯ + R_N) · v</div>
    </div>
    <div class="ar">vₙ = Rₙ/(R₁ + R₂ + ⋯ + R_N) × v.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">💡</span><div>The principle of voltage division: the source voltage v divides across resistors in series <b>in direct proportion to their resistances</b>. So if R₁ is larger than R₂ then v₁ is larger than v₂, and always v₁ + v₂ = v, because the sum of the voltages around a closed path must equal the source voltage (KVL).
      <div class="ar">لو R₁ أكبر من R₂ يبقى v₁ أكبر من v₂، ودايمًا v₁ + v₂ = v لأن مجموع الجهود في المسار المقفول لازم يساوي جهد المصدر (KVL).</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 04 · l5-parallel ================= */
window.STUDY_EN[5]["l5-parallel"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Parallel means the same voltage across every resistor, and the current is what branches between them.</p>
  </div>
  <div class="ar">توازي يعني: نفس الجهد على كل المقاومات، والتيار هو اللي بيتفرّع بينهم.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Two in parallel <span class="g">مقاومتان على التوازي</span></h3>
    <p>The equivalent resistance of two resistors in parallel is <b>their product divided by their sum</b>:</p>
    <div class="formula">
      <span class="lbl">PRODUCT OVER SUM</span>
      <div class="fx">R_eq = (R₁ · R₂) / (R₁ + R₂)</div>
    </div>
    <div class="callout warn"><span class="ic">⚠️</span><div>Slide note: if R₁ = R₂ then R_eq = R₁/2, half the value of one of them. That is the fastest way to check your arithmetic.
      <div class="ar">لو R₁ = R₂ يبقى R_eq = R₁/2 · نص قيمة الواحدة، ودي أسرع طريقة تتأكد بيها من حساباتك.</div>
    </div></div>
  </div>
  <div class="card cyan">
    <h3>N in parallel <span class="g">أي عدد N</span></h3>
    <div class="formula">
      <span class="lbl">GENERAL</span>
      <div class="fx">1/R_eq = 1/R₁ + 1/R₂ + ⋯ + 1/R_N</div>
    </div>
    <p>And if all the resistors are equal, <span class="mth">R₁ = R₂ = ⋯ = R_N = R</span>:</p>
    <div class="formula">
      <span class="lbl">N EQUAL RESISTORS</span>
      <div class="fx">R_eq = R / N</div>
    </div>
    <div class="ar">1/R_eq = 1/R₁ + 1/R₂ + ⋯، ولو كل المقاومات متساوية فـ R_eq = R/N.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Parallel always lowers the equivalent resistance below the smallest of them, exactly the opposite of series.</p>
  </div>
  <div class="ar">التوازي دايمًا بيقلّل المقاومة المكافئة عن أصغر مقاومة فيهم · عكس التوالي بالظبط.</div>
</div>
`;

window.STUDY_EN_TITLES[5] = {
  "l5-map": "Lecture outline",
  "l5-series": "Resistors in series",
  "l5-vdiv": "Voltage division",
  "l5-parallel": "Resistors in parallel"
};

/* ================= LECTURE 5 · 05 · l5-cdiv ================= */
window.STUDY_EN[5]["l5-cdiv"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The total current divides between two parallel resistors <b>in inverse proportion</b> to their resistance: the smaller resistance takes the larger current.</p>
  </div>
  <div class="ar">التيار الكلي بيتقسّم بين المقاومتين على التوازي بنسبة عكسية مع مقاومتهم: المقاومة الأصغر بتاخد التيار الأكبر.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Derivation</span><h4>Where the current-division equation comes from</h4></div>
  <div class="ex-body">
    <div class="q">Two resistors R₁ and R₂ in parallel, with total current i entering. Find i₁ and i₂.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Start from Ohm's law on the equivalent resistance: <span class="mth">i = v / R_eq</span>
        <span class="why">The voltage v across the equivalent resistance is the same voltage across every branch, because they are in parallel.</span>
        <div class="ar">الجهد v على المقاومة المكافئة هو نفس الجهد على كل فرع، لأنهم على التوازي.</div></div></div>
      <div class="step"><span class="k">2</span><div>Since <span class="mth">R_eq = R₁R₂/(R₁+R₂)</span>, then <span class="mth">v = i·R_eq = iR₁R₂/(R₁+R₂)</span>
        <span class="why">R_eq was substituted into the voltage equation, so the voltage is now in terms of the current and the two resistances.</span>
        <div class="ar">عوّضنا R_eq في معادلة الجهد، فبقى الجهد معبّر عنه بالتيار والمقاومتين.</div></div></div>
      <div class="step"><span class="k">3</span><div>Each branch obeys its own Ohm's law: <span class="mth">i₁ = v/R₁</span> and <span class="mth">i₂ = v/R₂</span>
        <span class="why">The same voltage v sits across both branches, and each resists on its own.</span>
        <div class="ar">نفس الجهد v على الفرعين، وكل فرع بيقاوم لوحده.</div></div></div>
      <div class="step"><span class="k">4</span><div>Substitute v from step 2: <span class="mth">i₁ = iR₂/(R₁+R₂)</span> and <span class="mth">i₂ = iR₁/(R₁+R₂)</span>
        <span class="why">R₁ cancels against the denominator and leaves R₂ in the numerator, which is why the relation is inverse.</span>
        <div class="ar">الـ R₁ بتختصر مع المقام فبيفضل R₂ في البسط، وعشان كده العلاقة عكسية.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> the current in a branch is proportional to the <i>other</i> resistance, not its own: i₁ = i·R₂/(R₁+R₂). That is why the lower-resistance branch takes the larger current.
      <div class="ar">الخلاصة: التيار على الفرع بيتناسب مع المقاومة التانية مش بتاعته، وعشان كده الفرع الأقل مقاومة بياخد التيار الأكبر.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>The principle <span class="g">المبدأ</span></h3>
    <p>The total current i shares between parallel resistors <b>in inverse proportion</b> to their resistances.</p>
    <div class="ar">التيار الكلي i بيتشارك بين المقاومات على التوازي بنسبة عكسية مع مقاوماتها.</div>
  </div>
  <div class="card cyan">
    <h3>The formulas <span class="g">القوانين</span></h3>
    <div class="formula">
      <span class="lbl">CURRENT DIVIDER · TWO RESISTORS</span>
      <div class="fx">i₁ = i · R₂/(R₁+R₂) &nbsp;&nbsp; i₂ = i · R₁/(R₁+R₂)</div>
      <div class="legend"><span><i>i</i> total entering current</span><span><i>i₁, i₂</i> current in each branch</span></div>
    </div>
    <div class="ar">i₁ = i × R₂/(R₁+R₂)، و i₂ = i × R₁/(R₁+R₂).</div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 06 · l5-extremes ================= */
window.STUDY_EN[5]["l5-extremes"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The current-division equation makes two very practical cases clear: the short circuit and the open circuit.</p>
  </div>
  <div class="ar">معادلة تقسيم التيار بتوضّح حاجتين مهمين في الحياة العملية: القصر short circuit والفتح open circuit.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>Case 1: R₂ = 0 (short) <span class="g">قصر</span></h3>
    <p>If R₂ = 0 (a plain wire with no resistance), substituting in the division equation gives <span class="mth">i₁ = 0</span>, <span class="mth">i₂ = i</span>, and <span class="mth">R_eq = 0</span>. All the current bypasses R₁ and passes through the short R₂ = 0, because it is the path of least resistance.</p>
    <div class="ar">لو R₂ = 0: كل التيار بيتخطّى R₁ ويمر في القصر، لأنه مسار أقل مقاومة، و R_eq = 0.</div>
  </div>
  <div class="card cyan">
    <h3>Case 2: R₂ = ∞ (open) <span class="g">فتح</span></h3>
    <p>If R₂ = ∞ (the branch is cut), the current still flows through the path of least resistance, which is R₁. Taking the limit <span class="mth">lim (R₂→∞) R₁R₂/(R₁+R₂) = R₁</span> gives <span class="mth">R_eq = R₁</span>, as if the open branch were not there.</p>
    <div class="ar">لو R₂ = ∞: التيار بيمر في R₁، وبأخذ النهاية لما R₂ → ∞ بنلاقي R_eq = R₁، كأن الفرع المفتوح مش موجود.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout warn"><span class="ic">⚠️</span><div>“Path of least resistance” is not a metaphor here, it is a mathematical result: current distributes inversely with resistance, so when one branch is zero the other takes zero.
      <div class="ar">«مسار أقل مقاومة» مش مجاز · دي نتيجة رياضية: التيار بيتوزّع عكسيًا مع المقاومة، فلما واحدة تبقى صفر، التانية بتاخد صفر.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 07 · l5-conductance ================= */
window.STUDY_EN[5]["l5-conductance"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>When you are dealing with parallel resistors, conductance G is easier than resistance, because you add directly with no inverted fractions.</p>
  </div>
  <div class="ar">لما تتعامل مع مقاومات على التوازي، التوصيلية أسهل من المقاومة، لأنك بتجمع على طول من غير كسور مقلوبة.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>What it is <span class="g">هي إيه</span></h3>
    <p><span class="en">Conductance</span><span class="g">التوصيلية</span> is the reciprocal of resistance: the ability of the path to pass current. Its unit is the <span class="en">siemens</span><span class="g">سيمنز</span>, <b>S</b>.</p>
    <div class="formula"><span class="lbl">CONDUCTANCE</span><div class="fx">G = 1/R</div><div class="legend"><span><i>G</i> siemens (S)</span><span><i>R</i> ohms (Ω)</span></div></div>
    <div class="ar">التوصيلية مقلوب المقاومة · قدرة المسار على تمرير التيار، ووحدتها السيمنز S.</div>
  </div>
  <div class="card cyan">
    <h3>Parallel: conductances add <span class="g">التوازي</span></h3>
    <p>Since <span class="mth">1/R_eq = 1/R₁ + 1/R₂ + ⋯</span> for parallel, it follows directly that:</p>
    <div class="formula">
      <span class="lbl">PARALLEL · CONDUCTANCES ADD</span>
      <div class="fx">G_eq = G₁ + G₂ + G₃ + ⋯ + G_N</div>
      <div class="legend"><span><i>G_eq</i> = 1/R_eq</span><span><i>G₁</i> = 1/R₁, <i>G₂</i> = 1/R₂ …</span></div>
    </div>
    <div class="ar">G_eq = G₁ + G₂ + G₃ + ⋯، والتوصيلية المكافئة للمقاومات على التوازي = مجموع توصيلياتها.</div>
  </div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Series conductance <span class="g">التوصيلية في التوالي</span></h3>
    <div class="formula"><span class="lbl">SERIES · CONDUCTANCE</span><div class="fx">1/G_eq = 1/G₁ + 1/G₂ + ⋯ + 1/G_N</div></div>
    <p>The equivalent conductance of resistors in series is calculated exactly like the resistance of a parallel combination.</p>
    <div class="ar">التوصيلية المكافئة للمقاومات على التوالي بتتحسب زي مقاومة التوازي بالظبط.</div>
  </div>
  <div class="card violet">
    <h3>Duality <span class="g">التناظر</span></h3>
    <p>Watch the duality: resistance adds in series, conductance adds in parallel. Each one handles the other through the reciprocal.</p>
    <div class="ar">المقاومة في التوالي بتتجمع، والتوصيلية في التوازي بتتجمع، وكل واحدة بتتعامل مع التانية بالمقلوب.</div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 08 · l5-cdiv-g ================= */
window.STUDY_EN[5]["l5-cdiv-g"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The same current-division equation written in conductance, where it comes out direct because conductance is already the reciprocal of resistance.</p>
  </div>
  <div class="ar">نفس معادلة تقسيم التيار، بس مكتوبة بالتوصيلية، وهنا بتبقى طردية عشان التوصيلية أصلًا مقلوب المقاومة.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Derivation</span><h4>Current division in terms of G</h4></div>
  <div class="ex-body">
    <div class="q">We have i₁ = iR₂/(R₁+R₂). Write it in terms of G₁ and G₂.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Start from the known form: <span class="mth">i₁ = iR₂/(R₁+R₂)</span>, <span class="mth">i₂ = iR₁/(R₁+R₂)</span>
        <span class="why">This is the same current-division equation derived above.</span>
        <div class="ar">دي نفس معادلة تقسيم التيار اللي استنتجناها فوق.</div></div></div>
      <div class="step"><span class="k">2</span><div>Divide numerator and denominator by <span class="mth">R₁R₂</span>
        <span class="why">A mathematical trick: dividing by the product turns every R into 1/R, that is a conductance.</span>
        <div class="ar">حيلة رياضية: القسمة على حاصل الضرب بتحوّل كل R إلى 1/R، يعني توصيلية.</div></div></div>
      <div class="step"><span class="k">3</span><div>Result: <span class="mth">i₁ = G₁/(G₁+G₂) · i</span> and <span class="mth">i₂ = G₂/(G₁+G₂) · i</span>
        <span class="why">The numerator became G₁, not R₂, which is why this form is direct with the branch's own conductance.</span>
        <div class="ar">البسط بقى G₁ مش R₂، وعشان كده الصيغة دي طردية مع توصيلية الفرع نفسه.</div></div></div>
      <div class="step"><span class="k">4</span><div>In general, for N conductances in parallel with a current source i: <span class="mth">iₙ = Gₙ/(G₁+G₂+⋯+G_N) · i</span>
        <span class="why">The conductor with the larger conductance takes the larger current, which makes sense: it is the easier path.</span>
        <div class="ar">الموصل اللي توصيليته أكبر بياخد تيار أكبر · منطقي، لأنه أسهل مسار.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> iₙ = (Gₙ/ΣG)·i, one formula that works for any number of branches, and easier to compute when you already have conductances.
      <div class="ar">الخلاصة: iₙ = (Gₙ/ΣG) × i · صيغة واحدة تصلح لأي عدد من الفروع، وأسهل في الحساب لما يكون عندك توصيليات جاهزة.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[5]["l5-cdiv"] = "Current division";
window.STUDY_EN_TITLES[5]["l5-extremes"] = "The extreme cases: short and open";
window.STUDY_EN_TITLES[5]["l5-conductance"] = "Conductance: the easier route for parallel";
window.STUDY_EN_TITLES[5]["l5-cdiv-g"] = "Current division in terms of conductance";

/* ================= LECTURE 5 · 09 · l5-ex-req ================= */
window.STUDY_EN[5]["l5-ex-req"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The example from the slides, and the most common exam shape: a circuit with series and parallel mixed together, and you want one resistance.</p>
  </div>
  <div class="ar">ده المثال اللي في السلايدات، وهو أشهر شكل في الامتحان: دائرة فيها توالي وتوازي مع بعض، وعايزين مقاومة واحدة.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example</span><h4>Find R_eq</h4></div>
  <div class="ex-body">
    <div class="q">Find the equivalent resistance R_eq between the terminals of the circuit shown (4 Ω, 1 Ω, 2 Ω, 5 Ω, 6 Ω, 3 Ω, 2 Ω, 8 Ω). The whole solution is gradual reduction: each step replaces one part with its equivalent.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div><span class="mth">6 Ω ‖ 3 Ω = (6×3)/(6+3) = 2 Ω</span>
        <span class="why">The 6 and the 3 are in parallel, sharing the same two nodes; the symbol ‖ means parallel.</span>
        <div class="ar">الـ٦ والـ٣ على التوازي بينهم نفس العقدتين، والرمز ‖ معناه على التوازي.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">1 Ω + 5 Ω = 6 Ω</span>
        <span class="why">The 1 and the 5 are in series in the right-hand branch, the same current through both, so they add.</span>
        <div class="ar">الـ١ والـ٥ على التوالي في الفرع اليمين، نفس التيار بيمر فيهم فبنجمع.</div></div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">2 Ω + 2 Ω = 4 Ω</span>
        <span class="why">After the reduction we have two 2 Ω resistors in series: the original one and the one that came out of the parallel pair.</span>
        <div class="ar">بقى عندنا مقاومتين ٢ أوم على التوالي: الأصلية واللي طلعت من التوازي.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">4 Ω ‖ 6 Ω = (4×6)/(4+6) = 2.4 Ω</span>
        <span class="why">The 4 Ω is now in parallel with the 6 Ω that came out of step 2.</span>
        <div class="ar">الـ٤ أوم بقت على التوازي مع الـ٦ أوم اللي طلعت من الخطوة ٢.</div></div></div>
      <div class="step"><span class="k">5</span><div><span class="mth">R_eq = 4 + 2.4 + 8 = 14.4 Ω</span>
        <span class="why">The last step: those three are now in series, so they simply add.</span>
        <div class="ar">التلاتة بقوا على التوالي مع بعض، فبنجمعهم على طول.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> R_eq = 14.4 Ω. Note the order: start from the deepest part of the circuit, the small parallel pair, and work outwards, not the other way round.
      <div class="ar">الإجابة: R_eq = ١٤.٤ أوم. ولاحظ الترتيب: لازم تبدأ من أعمق جزء في الدائرة وتطلع برّه، مش العكس.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 10 · l5-wye ================= */
window.STUDY_EN[5]["l5-wye"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Many circuit-analysis situations have resistors that are neither in series nor in parallel. The fix: replace a three-terminal network with an equivalent one.</p>
  </div>
  <div class="ar">فيه حالات كتير المقاومات فيها مش توالي ولا توازي. الحل: نستبدل شبكة تلات أطراف بشبكة تانية مكافئة ليها.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>The problem <span class="g">المشكلة</span></h3>
    <p>When you find three resistors in a triangle (delta) or a star (wye), you cannot call them series or parallel and the reduction stops. Two resistors meeting at a node with nothing else on it are in series, and you just add them. That is why we use <b>three-terminal equivalent networks</b>.</p>
    <div class="ar">لما تلاقي تلات مقاومات في شكل مثلث (دلتا) أو نجمة (واي)، ساعتها مش هتقدر تقول إنهم توالي ولا توازي، فالتبسيط بيقف. أما مقاومتين بينهم عقدة مفيهاش حاجة تانية، فدول على التوالي على طول وبتجمعهم عادي. عشان كده بنستخدم شبكات مكافئة تلاتية الأطراف.</div>
  </div>
  <div class="card violet">
    <h3>The two shapes <span class="g">الشكلان</span></h3>
    <p>The two equivalent networks are the <b>wye (Y)</b> or <b>tee (T)</b>, and the <b>delta (Δ)</b> or <b>pi (Π)</b>. Each looks different, but their behaviour between the three terminals is the same.</p>
    <div class="ar">الشبكتين المكافئتين: واي Y أو تِي T، ودلتا Δ أو پاي Π. كل واحدة شكلها مختلف بس سلوكها بين التلات أطراف واحد.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The <b>wye (Y)</b> looks like a star: three resistors meeting at one point in the middle. Drawn as a T it is the same network, called <b>tee</b>. The <b>delta (Δ)</b> is a closed triangle: three resistors between three nodes, each between two of them. Drawn as a rectangle open on one side it becomes <b>pi (Π)</b>. These networks occur on their own or as part of a larger network.</p>
    <div class="ar">الواي شكله نجمة: تلات مقاومات بتتقابل في نقطة في النص، ولو رسمتها T تبقى نفس الشبكة. والدلتا مثلث مقفول: تلات مقاومات بين تلات عُقد، ولو رسمتها مستطيل مفتوح من ناحية تطلع پاي Π.</div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 11 · l5-d2y ================= */
window.STUDY_EN[5]["l5-d2y"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The whole idea: fit the wye network over the delta network and require the resistance between any two terminals to stay exactly as it was.</p>
  </div>
  <div class="ar">الفكرة كلها: نركّب شبكة الواي فوق شبكة الدلتا، ونشترط إن المقاومة بين أي طرفين تفضل زي ما هي.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Derivation</span><h4>From the equal-resistance condition</h4></div>
  <div class="ex-body">
    <div class="q">We want R₁, R₂, R₃ of the wye in terms of R_a, R_b, R_c of the delta.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The resistance between terminals 1 and 2 in the wye: <span class="mth">R₁₂(Y) = R₁ + R₃</span>
        <span class="why">In a wye, any path between two terminals goes through two resistors in series.</span>
        <div class="ar">في الواي، أي مسار بين طرفين بيمر في مقاومتين على التوالي.</div></div></div>
      <div class="step"><span class="k">2</span><div>The same resistance in the delta: <span class="mth">R₁₂(Δ) = R_b ‖ (R_a + R_c)</span>
        <span class="why">Between the same terminals, R_b is in parallel with the sum of R_a and R_c, the other way round the triangle.</span>
        <div class="ar">بين نفس الطرفين، R_b على التوازي مع مجموع R_a و R_c · المسار التاني حوالين المثلث.</div></div></div>
      <div class="step"><span class="k">3</span><div>Equate them: <span class="mth">R₁ + R₃ = R_b(R_a + R_c)/(R_a + R_b + R_c)</span>
        <span class="why">The equivalence condition: the same resistance between every pair of terminals.</span>
        <div class="ar">شرط التكافؤ: نفس المقاومة بين كل زوج أطراف.</div></div></div>
      <div class="step"><span class="k">4</span><div>Repeat for the other two pairs: <span class="mth">R₁ + R₂ = R_c(R_a + R_b)/Σ</span> and <span class="mth">R₂ + R₃ = R_a(R_b + R_c)/Σ</span>
        <span class="why">The same idea for the 1-3 and 2-3 pairs, with Σ = R_a + R_b + R_c.</span>
        <div class="ar">نفس الفكرة للزوجين التانيين، و Σ = R_a + R_b + R_c.</div></div></div>
      <div class="step"><span class="k">5</span><div>Subtract (c) from (a): <span class="mth">R₁ − R₂ = R_c(R_b − R_a)/Σ</span>
        <span class="why">The subtraction removes the shared R₃ and leaves the difference between R₁ and R₂.</span>
        <div class="ar">الطرح بيشيل R₃ المشتركة، فبيفضل فرق بين R₁ و R₂.</div></div></div>
      <div class="step"><span class="k">6</span><div>Add (b) to that result: <span class="mth">2R₁ = R_bR_c + R_cR_b − R_cR_a + R_cR_a</span>, so <span class="mth">R₁ = R_bR_c/Σ</span>
        <span class="why">The positive and negative terms cancel, leaving the product of the two adjacent resistances.</span>
        <div class="ar">الحدود الموجبة والسالبة بتتلاشى، فبيفضل حاصل ضرب المقاومتين المجاورتين.</div></div></div>
      <div class="step"><span class="k">7</span><div>By the same method: <span class="mth">R₂ = R_cR_a/Σ</span> and <span class="mth">R₃ = R_aR_b/Σ</span>
        <span class="why">Every wye resistance is the product of the two adjacent delta resistances divided by the sum of all three.</span>
        <div class="ar">كل مقاومة في الواي = حاصل ضرب المقاومتين المجاورتين ليها في الدلتا ÷ مجموع التلاتة.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> R₁ = R_bR_c/Σ, R₂ = R_cR_a/Σ, R₃ = R_aR_b/Σ, where Σ = R_a + R_b + R_c.
      <div class="ar">الخلاصة: R₁ = R_bR_c/Σ، و R₂ = R_cR_a/Σ، و R₃ = R_aR_b/Σ، و Σ = R_a+R_b+R_c.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 12 · l5-y2d ================= */
window.STUDY_EN[5]["l5-y2d"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The reverse: get the delta resistances from the wye resistances. The rule looks longer but it is understandable.</p>
  </div>
  <div class="ar">العكس: من مقاومات الواي نجيب مقاومات الدلتا، والقاعدة شكلها «أطول» بس مفهومة.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Derivation</span><h4>Wye → delta in short</h4></div>
  <div class="ex-body">
    <div class="q">Starting from the same delta→wye equations, find R_a, R_b and R_c.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Compute the pairwise product: <span class="mth">R₁R₂ + R₂R₃ + R₃R₁ = R_aR_bR_c(R_a+R_b+R_c)/(R_a+R_b+R_c)² = R_aR_bR_c/Σ</span>
        <span class="why">Substituting the three wye expressions and adding them collapses to this single term.</span>
        <div class="ar">بالتعويض بمعادلات الواي التلاتة وجمعهم بيطلع الحد الواحد ده.</div></div></div>
      <div class="step"><span class="k">2</span><div>Divide once by R₁, once by R₂, once by R₃ to isolate each delta resistance.</div>
        <span class="why">Each division cancels the corresponding wye resistance and leaves one delta resistance.</span>
        <div class="ar">نقسم على R₁ مرة، و R₂ مرة، و R₃ مرة، عشان نطلع كل مقاومة دلتا لوحدها.</div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">R_a = (R₁R₂ + R₂R₃ + R₃R₁)/R₁</span>, <span class="mth">R_b = (…)/R₂</span>, <span class="mth">R_c = (…)/R₃</span>
        <span class="why">Each delta resistance is the sum of all possible products of the wye resistors taken two at a time, divided by the opposite wye resistor.</span>
        <div class="ar">كل مقاومة في الدلتا = مجموع كل حوامل الضرب الممكنة لمقاومات الواي مأخوذة اثنين اثنين، مقسوم على المقاومة المقابلة في الواي.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> R_a = (R₁R₂ + R₂R₃ + R₃R₁)/R₁, and likewise for R_b and R_c with R₂ and R₃ underneath.
      <div class="ar">الخلاصة: R_a = (R₁R₂ + R₂R₃ + R₃R₁)/R₁، وكذلك R_b و R_c بالمقام R₂ و R₃.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[5]["l5-ex-req"] = "Worked example: R_eq";
window.STUDY_EN_TITLES[5]["l5-wye"] = "Why we need the wye-delta transform";
window.STUDY_EN_TITLES[5]["l5-d2y"] = "Delta → wye conversion";
window.STUDY_EN_TITLES[5]["l5-y2d"] = "Wye → delta conversion";

/* ================= LECTURE 5 · 13 · l5-notes ================= */
window.STUDY_EN[5]["l5-notes"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Two notes only, but they make a difference in the exam and in understanding.</p>
  </div>
  <div class="ar">نقطتين بس، بس بيفرقوا في الامتحان وفي الفهم.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>1) Balanced network <span class="g">الشبكة المتوازنة</span></h3>
    <p>When <span class="mth">R₁ = R₂ = R₃ = R_Y</span> and <span class="mth">R_a = R_b = R_c = R_Δ</span>:</p>
    <div class="formula"><span class="lbl">BALANCED</span><div class="fx">R_Y = R_Δ / 3 ⟺ R_Δ = 3 R_Y</div></div>
    <p>R_Y is smaller than R_Δ, because a wye connection behaves like series while a delta behaves like parallel.</p>
    <div class="callout good"><span class="ic">💡</span><div>Quick confirmation: take three 3 Ω resistors in a delta, and the equivalent wye is 1 Ω each. That is why the wye comes out smaller.
      <div class="ar">تأكيد سريع: تلات مقاومات ٣ أوم في دلتا · الواي المكافئة ١ أوم لكل واحدة، وده بيفسّر ليه الواي أصغر.</div>
    </div></div>
  </div>
  <div class="card cyan">
    <h3>2) The conversion changes nothing <span class="g">التحويل مش بيغيّر الدائرة</span></h3>
    <p>In the conversion we do not remove anything from the circuit and we do not add anything new. We only replace a three-terminal pattern with another <b>mathematically equivalent</b> one, so we end up with a circuit that has only series and parallel and we can compute R_eq if needed.</p>
    <div class="callout good"><span class="ic">✅</span><div>So if you measure the current or voltage from outside the network, it makes no difference: the same reading before and after the conversion.
      <div class="ar">لو قِست التيار أو الجهد من برّه الشبكة، مش هتفرق: نفس القراءة قبل وبعد التحويل.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 14 · l5-ex-wye ================= */
window.STUDY_EN[5]["l5-ex-wye"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The example at the end of the lecture: converting a delta network to an equivalent wye, with numbers.</p>
  </div>
  <div class="ar">المثال اللي في آخر المحاضرة · تحويل شبكة دلتا لمكافئة واي بالأرقام.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 3.5</span><h4>Convert the Δ network to an equivalent Y network</h4></div>
  <div class="ex-body">
    <div class="q">A delta with R_a = 15 Ω, R_b = 10 Ω, R_c = 25 Ω. Find the equivalent wye resistances R₁, R₂, R₃.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Compute the denominator first: <span class="mth">Σ = 15 + 10 + 25 = 50 Ω</span>
        <span class="why">The same denominator serves all three equations, so calculate it once and reuse it.</span>
        <div class="ar">المقام واحد لكل التلات معادلات، فنحسبه مرة واحدة ونستخدمه.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">R₁ = R_bR_c/Σ = (10 × 25)/50 = 250/50 = 5 Ω</span>
        <span class="why">The two resistances adjacent to the first terminal are b and c.</span>
        <div class="ar">المقاومتين المجاورتين للطرف الأول هما b و c: ٥ أوم.</div></div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">R₂ = R_cR_a/Σ = (25 × 15)/50 = 375/50 = 7.5 Ω</span>
        <span class="why">The same idea for the second terminal: c and a.</span>
        <div class="ar">نفس الفكرة للطرف التاني · c و a: ٧.٥ أوم.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">R₃ = R_aR_b/Σ = (15 × 10)/50 = 150/50 = 3 Ω</span>
        <span class="why">And for the third terminal: a and b.</span>
        <div class="ar">والطرف التالت · a و b: ٣ أوم.</div></div></div>
      <div class="step"><span class="k">5</span><div>Draw the equivalent wye with 5 Ω, 7.5 Ω and 3 Ω
        <span class="why">The circuit now has only series and parallel, so the solution can carry on normally.</span>
        <div class="ar">بكده الدائرة بقت فيها توالي وتوازي ونقدر نكمل حل عادي.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> R₁ = 5 Ω, R₂ = 7.5 Ω, R₃ = 3 Ω. Quick check: the wye resistances came out smaller than the delta ones, which is what we expect.
      <div class="ar">الإجابة: R₁ = ٥ أوم، R₂ = ٧.٥ أوم، R₃ = ٣ أوم. والمقاومات طلعت أصغر من مقاومات الدلتا، وده متوقع.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 5 · 15 · l5-summary ================= */
window.STUDY_EN[5]["l5-summary"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Memorise these six lines and you have the whole lecture.</p></div>
  <div class="ar">لو حفظت الستة سطور دول، يبقى عندك المحاضرة كلها.</div>
</div>

<div class="grid">
  <div class="card"><h3>Series <span class="g">توالي</span></h3>
    <p>Same current, <span class="mth">R_eq = ΣR</span>, and the voltage divides in direct proportion to the resistance.</p>
    <div class="ar">نفس التيار · R_eq = ΣR · الجهد بيتقسّم بنسبة طردية مع المقاومة.</div></div>

  <div class="card"><h3>Parallel <span class="g">توازي</span></h3>
    <p>Same voltage, <span class="mth">R_eq = R₁R₂/(R₁+R₂)</span>, and the current divides in inverse proportion.</p>
    <div class="ar">نفس الجهد · R_eq = R₁R₂/(R₁+R₂) · التيار بيتقسّم بنسبة عكسية.</div></div>

  <div class="card"><h3>Voltage division <span class="g">تقسيم الجهد</span></h3>
    <p><span class="mth">vₙ = (Rₙ/ΣR)·v</span>: the larger resistance takes the larger voltage.</p>
    <div class="ar">vₙ = (Rₙ/ΣR) × v · المقاومة الأكبر تاخد جهد أكبر.</div></div>

  <div class="card"><h3>Current division <span class="g">تقسيم التيار</span></h3>
    <p><span class="mth">i₁ = i·R₂/(R₁+R₂)</span>: the branch of lower resistance takes the larger current.</p>
    <div class="ar">i₁ = i × R₂/(R₁+R₂) · الفرع الأقل مقاومة ياخد تيار أكبر.</div></div>

  <div class="card"><h3>Conductance <span class="g">التوصيلية</span></h3>
    <p><span class="mth">G = 1/R</span>: parallel adds conductances, series adds their reciprocals.</p>
    <div class="ar">G = 1/R · التوازي بيجمع التوصيليات، والتوالي بيجمع مقلوبها.</div></div>

  <div class="card"><h3>Wye-delta <span class="g">واي‑دلتا</span></h3>
    <p>Δ→Y: product of the adjacent two ÷ the sum. Y→Δ: sum of the pairwise products ÷ the opposite resistor. Balanced: <span class="mth">R_Δ = 3R_Y</span>.</p>
    <div class="ar">Δ→Y: ضرب المجاورتين ÷ المجموع · Y→Δ: مجموع حوامل الضرب ÷ المقاومة المقابلة · المتوازنة: R_Δ = 3R_Y.</div></div>
</div>
`;

window.STUDY_EN_TITLES[5]["l5-notes"] = "Important notes on the conversion";
window.STUDY_EN_TITLES[5]["l5-ex-wye"] = "Example 3.5: delta to wye";
window.STUDY_EN_TITLES[5]["l5-summary"] = "Lecture summary";

/* ================= LECTURE 6 · 01 · l6-intro ================= */
window.STUDY_EN[6] = window.STUDY_EN[6] || {};
window.STUDY_EN[6]["l6-intro"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Before the method, the goal: we want numbers for currents and voltages, and circuits are not simple enough to solve by eye.</p>
  </div>
  <div class="ar">قبل ما ندخل في الطريقة، نفهم الهدف: إحنا عايزين أرقام للتيارات والجهود، والدوائر مش بسيطة عشان نحلها بالعين.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>The definition <span class="g">التعريف</span></h3>
    <p><span class="en">Circuit analysis</span><span class="g">تحليل الدائرة</span> means analysing any linear circuit by obtaining a set of <span class="en">simultaneous equations</span><span class="g">معادلات متزامنة</span> and then solving them to get the required values of current or voltage.</p>
    <div class="ar">تحليل الدائرة: تحليل أي دائرة خطية عن طريق الحصول على مجموعة من المعادلات المتزامنة، وبعدين حلّها للحصول على القيم المطلوبة من التيار أو الجهد.</div>
  </div>
  <div class="card amber">
    <h3>Why a method? <span class="g">ليه محتاجين طريقة</span></h3>
    <p>In lecture 5 we simplified the circuit until it became one resistance. That does not work for every circuit, especially those with several sources that are neither in series nor in parallel. So we need a <span class="en">systematic procedure</span><span class="g">إجراء ثابت</span>: steps carried out in order, producing linear equations you solve by any mathematical method.</p>
    <div class="ar">في محاضرة ٥ كنا بنبسّط لحد ما تبقى مقاومة واحدة، والطريقة دي مش ماشية مع كل الدوائر. فمحتاجين إجراء ثابت: خطوات بالترتيب، والناتج معادلات خطية بنحلها بأي طريقة.</div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 02 · l6-two ================= */
window.STUDY_EN[6]["l6-two"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>There are two basic methods. The difference is which law gets applied in an organised way: KCL or KVL.</p>
  </div>
  <div class="ar">فيه طريقتين أساسيتين، والفرق بينهم في القانون اللي بيتطبّق منظّم: KCL ولا KVL.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Method</th><th>Basis</th><th>Variables</th></tr></thead>
        <tbody>
          <tr><td>Nodal analysis <span class="g">التحليل العقدي</span></td><td>an organised application of KCL</td><td>node voltages <span class="g">جهود العُقد</span></td></tr>
          <tr><td>Mesh analysis <span class="g">التحليل الشبكي</span></td><td>an organised application of KVL</td><td>mesh currents <span class="g">تيارات الشبكات</span></td></tr>
        </tbody>
      </table>
    </div>
    <div class="callout"><span class="ic">🧭</span><div>This whole lecture is nodal analysis. Mesh analysis is lecture 7, but note that both reach the same answer; the difference is the road.
      <div class="ar">المحاضرة دي كلها عن التحليل العقدي. التحليل الشبكي هو محاضرة ٧، بس خد بالك إن الاتنين بيوصّلوا لنفس النتيجة، الفرق في الطريق.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 03 · l6-remember ================= */
window.STUDY_EN[6]["l6-remember"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The slides say “remember” these laws before we start, because they are the two that get applied at every step.</p>
  </div>
  <div class="ar">السلايدات بتقول «نفتكر» القوانين دي قبل ما نبدأ، وهما الاتنين اللي هيتطبّقوا في كل خطوة.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Ohm's law <span class="g">قانون أوم</span></h3>
    <div class="formula"><span class="lbl">OHM'S LAW</span><div class="fx">v = i R</div><div class="legend"><span><i>v</i> voltage across the resistor</span><span><i>i</i> current through it</span><span><i>R</i> resistance</span></div></div>
    <p>In nodal analysis we use Ohm's law <b>in reverse</b>: we express the current in a branch using the node voltages at its two ends.</p>
    <div class="formula"><span class="lbl">BRANCH CURRENT FROM NODE VOLTAGES</span><div class="fx">i = (v_a − v_b) / R</div></div>
    <div class="ar">في التحليل العقدي بنستخدم أوم عكسي: نعبّر عن التيار في الفرع بجهود العُقد على طرفيه: i = (v_a − v_b)/R.</div>
  </div>
  <div class="card cyan">
    <h3>Kirchhoff's laws <span class="g">قوانين كيرشوف</span></h3>
    <p><b>KCL:</b> the algebraic sum of the currents entering a node (or a closed boundary) equals zero.</p>
    <div class="formula"><span class="lbl">KCL</span><div class="fx">Σ i (entering a node) = 0</div></div>
    <p><b>KVL:</b> the algebraic sum of all voltages around a closed path equals zero.</p>
    <div class="formula"><span class="lbl">KVL</span><div class="fx">Σ v (around a closed path) = 0</div></div>
    <div class="ar">KCL: المجموع الجبري للتيارات الداخلة على عقدة = صفر. KVL: المجموع الجبري لكل الجهود حوالين مسار مقفول = صفر.</div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 04 · l6-idea ================= */
window.STUDY_EN[6]["l6-idea"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Nodal analysis takes the <b>node voltages</b> as the circuit variables instead of the currents. Once you have the voltages, any current is easy through Ohm's law.</p>
  </div>
  <div class="ar">التحليل العقدي بياخد جهود العُقد كمتغيّرات الدائرة بدل التيارات. وبعد ما تطلع الجهود، أي تيار يبقى سهل بأوم.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>The definition <span class="g">التعريف</span></h3>
    <p><span class="en">Nodal analysis</span><span class="g">التحليل العقدي</span> provides a general procedure for analysing circuits using <span class="en">node voltages</span><span class="g">جهود العُقد</span> as the circuit variables.</p>
    <div class="ar">التحليل العقدي بيوفّر إجراء عام لتحليل الدوائر باستخدام جهود العُقد كمتغيّرات الدائرة.</div>
  </div>
  <div class="card amber">
    <h3>Node voltage <span class="g">جهد العقدة</span></h3>
    <p>One number per node, measured with respect to the <span class="en">reference node</span><span class="g">العقدة المرجعية</span>.</p>
    <div class="ar">رقم واحد لكل عقدة، بيتقاس بالنسبة للعقدة المرجعية.</div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 05 · l6-step1 ================= */
window.STUDY_EN[6]["l6-step1"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Always start by choosing one node to be the reference, then number the rest.</p>
  </div>
  <div class="ar">دايمًا بنبدأ باختيار عقدة واحدة تكون المرجع، وبعدها نرقّم الباقي.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <h3>The procedure <span class="g">الخطوات بالترتيب</span></h3>
    <p>Take a circuit with <b>n</b> nodes and no voltage sources. Choose one node to be the <span class="en">reference node</span><span class="g">العقدة المرجعية</span>. Label the voltages of the remaining nodes <span class="mth">v₁, v₂, …, v_{n−1}</span>, which is <b>n − 1</b> of them. All these voltages are referenced with respect to the reference node.</p>
    <div class="ar">خد دائرة فيها n عقدة ومن غير مصادر جهد: اختار عقدة مرجعية، وسمّي جهود الباقي v₁ و v₂ لحد v عددهم n ناقص واحد، وكلهم بيتقاسوا بالنسبة للعقدة المرجعية.</div>
  </div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>The reference is the ground <span class="g">المرجعي هو الأرضي</span></h3>
    <p>The reference node is also called the <span class="en">ground</span><span class="g">الأرضي</span>, because it is assumed to be at <b>zero potential</b>. The slides mark it with any of three ground symbols.</p>
    <div class="ar">العقدة المرجعية بتتسمى كمان الأرضي، لأنها بتُفترض عندها جهد صفر، وبتتعلّم بأي واحد من التلات رموز بتاعة الأرضي.</div>
  </div>
  <div class="card amber">
    <h3>Which node to pick <span class="g">تختار أنهي عقدة</span></h3>
    <p>Choosing the reference does not change the answer, only the shape of the numbers. Always pick the node with the largest number of elements, or the one at the negative terminal of a voltage source: that is the least work.</p>
    <div class="ar">اختيار المرجع مش بيغيّر النتيجة، بيغيّر شكل الأرقام بس. اختار دايمًا العقدة اللي عليها أكبر عدد من العناصر، أو اللي عندها الطرف السالب لمصدر الجهد · ده بيقلّل الشغل.</div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 06 · l6-step2 ================= */
window.STUDY_EN[6]["l6-step2"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>At every non-reference node we write KCL, then express every branch current in terms of the node voltages.</p>
  </div>
  <div class="ar">عند كل عقدة غير مرجعية بنكتب KCL، وبعدها نعبّر عن كل تيار في الفرع بجهود العُقد.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>What to do <span class="g">اللي بتعمله بالظبط</span></h3>
    <p>Apply KCL at every non-reference node. Use Ohm's law to express the branch currents in terms of the node voltages. Note that current flows from the higher voltage to the lower one across a resistor, which is why the order in the numerator matters.</p>
    <div class="ar">طبّق KCL على كل عقدة غير مرجعية، واستخدم أوم عشان تعبّر عن التيارات بجهود العُقد. والتيار بيمر من الجهد الأعلى للأقل، عشان كده الترتيب في البسط مهم.</div>
  </div>
  <div class="card violet">
    <h3>The most common mistake <span class="g">أشهر غلطة</span></h3>
    <p>Reversing the subtraction. Always write (the voltage of the node you are writing at − the voltage of the other node) for the current <b>leaving</b> that node. Follow that rule and the signs come out right on their own.</p>
    <div class="ar">أشهر غلطة: تعكس ترتيب الطرح. اكتب دايمًا (جهد العقدة اللي بتكتب عندها − جهد العقدة التانية) للتيار الخارج من العقدة، ولو مشيت على القاعدة دي الإشارات هتطلع صح لوحدها.</div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 07 · l6-step3 ================= */
window.STUDY_EN[6]["l6-step3"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Once the equations are written you have <b>n − 1</b> equations in <b>n − 1</b> unknowns, and the slides give two ways to solve them.</p>
  </div>
  <div class="ar">بعد ما تكتب المعادلات، تبقى عندك n − 1 معادلة في n − 1 مجهول، والسلايدات بتقول طريقتين للحل.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>1) Elimination <span class="g">طريقة الحذف</span></h3>
    <p>Multiply one equation by a number and add it to another to remove one unknown, and repeat until a single unknown is left. Faster when the numbers are friendly, and easier in the exam when you have only two equations.</p>
    <div class="ar">بتضرب معادلة في رقم وتجمعها مع التانية عشان تشيل مجهول، وتكرّر لحد ما تفضل مجهول واحد. أسرع لما الأرقام حلوة.</div>
  </div>
  <div class="card cyan">
    <h3>2) Cramer's rule <span class="g">قاعدة كريمر</span></h3>
    <p>Turn the equations into a <span class="en">matrix</span><span class="g">مصفوفة</span>, then each unknown is the determinant of the matrix with its column replaced, divided by the determinant of the original matrix.</p>
    <div class="formula">
      <span class="lbl">2 × 2 SYSTEM</span>
      <div class="fx">a₁₁v₁ + a₁₂v₂ = b₁ &nbsp; a₂₁v₁ + a₂₂v₂ = b₂</div>
      <div class="legend"><span>Δ = a₁₁a₂₂ − a₁₂a₂₁</span><span>v₁ = Δ₁/Δ</span><span>v₂ = Δ₂/Δ</span></div>
    </div>
    <div class="ar">بتحوّل المعادلات لمصفوفة، وكل مجهول = محدد المصفوفة بعد استبدال عموده ÷ محدد المصفوفة الأصلية.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">✅</span><div>Both reach the same answer. The slides solve the same example with both methods so you can see the result is identical.
      <div class="ar">الاتنين بيوصلوا لنفس الإجابة، والسلايدات بتحل نفس المثال بالطريقتين عشان تشوف إن النتيجة واحدة.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 08 · l6-ex1 ================= */
window.STUDY_EN[6]["l6-ex1"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A circuit with two current sources, 5 A and 10 A, and resistors 4 Ω, 2 Ω and 6 Ω.</p>
  </div>
  <div class="ar">دائرة بمصدرين تيار، ٥ أمبير و١٠ أمبير، ومقاومات ٤ و٢ و٦ أوم.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 1</span><h4>Calculate the node voltages</h4></div>
  <div class="ex-body">
    <div class="q">Find the node voltages v₁ and v₂. Node 1 is on the left, node 2 on the right, the reference is at the bottom, 5 A enters at node 1 and 10 A enters at node 2.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>First identify: the number of nodes is 3 (node 1, node 2 and the reference), the reference is the bottom one, and every current <b>leaving</b> a node is written in the order (that node's voltage − the other node's voltage).
        <span class="why">Fixing the nodes and the reference fixes the number of unknowns: here only two.</span>
        <div class="ar">عدد العُقد تلاتة، والمرجعي اللي تحت، وكل التيارات الخارجة من العقدة بنكتبها بترتيب (جهد العقدة − جهد التانية)، فالمجاهيل اتنين بس.</div></div></div>
      <div class="step"><span class="k">2</span><div>KCL at node 1: <span class="mth">i₁ = i₂ + i₃</span>, that is <span class="mth">5 = (v₁ − v₂)/4 + (v₁ − 0)/2</span>
        <span class="why">5 A enters the node and splits into two branches: one towards node 2 and one towards ground.</span>
        <div class="ar">٥ أمبير داخلة للعقدة، وبتتوزّع على فرعين: ناحية العقدة ٢، وناحية الأرضي.</div></div></div>
      <div class="step"><span class="k">3</span><div>Multiply every term by 4: <span class="mth">20 = v₁ − v₂ + 2v₁</span>, giving <span class="mth">3v₁ − v₂ = 20</span>
        <span class="why">Multiplying by 4 clears the denominators and gives the first equation in tidy form.</span>
        <div class="ar">الضرب في ٤ بيشيل المقامات، وده أول شكل مرتب للمعادلة: 3v₁ − v₂ = 20.</div></div></div>
      <div class="step"><span class="k">4</span><div>KCL at node 2: <span class="mth">i₂ + i₄ = i₁ + i₅</span>, that is <span class="mth">(v₁ − v₂)/4 + 10 = 5 + (v₂ − 0)/6</span>
        <span class="why">The current coming from node 1 plus the 10 A entering equals the 5 A leaving plus the current down through the 6 Ω.</span>
        <div class="ar">التيار الجاي من العقدة ١ زائد ١٠ أمبير داخلين = ٥ أمبير خارجين + التيار النازل في ٦ أوم.</div></div></div>
      <div class="step"><span class="k">5</span><div>Multiply by 12: <span class="mth">3v₁ − 3v₂ + 120 = 60 + 2v₂</span>, giving <span class="mth">−3v₁ + 5v₂ = 60</span>
        <span class="why">12 is the common multiple of 4 and 6, and then the like terms are collected.</span>
        <div class="ar">١٢ هو المضاعف المشترك لـ٤ و٦، وبعد الترتيب بنجمع الحدود المتشابهة: −3v₁ + 5v₂ = 60.</div></div></div>
      <div class="step"><span class="k">6</span><div>Elimination: add the two equations, <span class="mth">(3v₁ − v₂) + (−3v₁ + 5v₂) = 20 + 60</span>, so <span class="mth">4v₂ = 80</span> and <span class="mth">v₂ = 20 V</span>
        <span class="why">v₁ disappeared because its coefficients are +3 and −3, which is what makes elimination easy here.</span>
        <div class="ar">الـ v₁ اتشالت لأن معاملها +٣ و−٣، وده اللي بيخلي الحذف سهل هنا: v₂ = ٢٠ فولت.</div></div></div>
      <div class="step"><span class="k">7</span><div>Substitute into the first equation: <span class="mth">3v₁ − 20 = 20</span>, so <span class="mth">v₁ = 40/3 = 13.33 V</span>
        <span class="why">One unknown left in a single equation.</span>
        <div class="ar">نعوّض في المعادلة الأولى: 3v₁ − ٢٠ = ٢٠، يعني v₁ = ٤٠/٣ = ١٣.٣٣ فولت.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> v₁ = 13.33 V and v₂ = 20 V. The slides solve the same system by Cramer's rule and reach the same two numbers.
      <div class="ar">الخلاصة: v₁ = ١٣.٣٣ فولت و v₂ = ٢٠ فولت، والسلايدات بتحل نفس النظام بقاعدة كريمر وتوصل لنفس الرقمين.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[6] = {
  "l6-intro": "What is circuit analysis?",
  "l6-two": "The two powerful techniques",
  "l6-remember": "Let's remember Ohm and Kirchhoff",
  "l6-idea": "The idea of nodal analysis",
  "l6-step1": "Step 1: choose the reference node",
  "l6-step2": "Step 2: apply KCL and Ohm's law",
  "l6-step3": "Step 3: solve the simultaneous equations",
  "l6-ex1": "Worked example 1: node voltages"
};

/* ================= LECTURE 6 · 09 · l6-ex2 ================= */
window.STUDY_EN[6]["l6-ex2"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>This example has a <b>dependent current source</b> of value 2i_x, so the current depends on another current in the circuit.</p>
  </div>
  <div class="ar">المثال ده فيه مصدر تيار تابع قيمته 2i x، يعني التيار بيعتمد على تيار تاني في الدائرة.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 2</span><h4>Determine the voltages at the three nodes</h4></div>
  <div class="ex-body">
    <div class="q">Find v₁, v₂ and v₃. The dependent source 2i_x takes its value from the current i_x in the 2 Ω resistor.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Identify the nodes: 1, 2, 3 and the reference. The dependent source depends on <span class="mth">i_x = (v₁ − v₂)/2</span>
        <span class="why">i_x is the current in the 2 Ω resistor from node 1 to node 2, so it must be expressed in node voltages first.</span>
        <div class="ar">i x هو التيار في مقاومة ٢ أوم من العقدة ١ للعقدة ٢، فلازم نعبّر عنه بجهود العُقد الأول.</div></div></div>
      <div class="step"><span class="k">2</span><div>At node 1: <span class="mth">3 = i₁ + i_x</span>, that is <span class="mth">3 = (v₁ − v₃)/4 + (v₁ − v₂)/2</span>
        <span class="why">3 A enters and splits between the 4 Ω branch (towards node 3) and the 2 Ω branch (towards node 2).</span>
        <div class="ar">٣ أمبير داخلة، وبتتوزّع بين فرع الـ٤ أوم ناحية العقدة ٣ وفرع الـ٢ أوم ناحية العقدة ٢.</div></div></div>
      <div class="step"><span class="k">3</span><div>Multiply by 4 and rearrange: <span class="mth">3v₁ − 2v₂ − v₃ = 12</span>
        <span class="why">Multiplying by 4 clears the denominators, and collecting brings all the v₁ terms together.</span>
        <div class="ar">الضرب في ٤ بيشيل المقامات، والترتيب بيجمع كل v₁ مع بعضها.</div></div></div>
      <div class="step"><span class="k">4</span><div>At node 2: <span class="mth">i_x = i₂ + i₃</span>, that is <span class="mth">(v₁ − v₂)/2 = (v₂ − v₃)/8 + (v₂ − 0)/4</span>
        <span class="why">The current arriving from node 1 splits: part towards node 3 through the 8 Ω and part to ground through the 4 Ω.</span>
        <div class="ar">التيار الجاي من العقدة ١ بيتوزّع: جزء للعقدة ٣ عبر ٨ أوم، وجزء للأرضي عبر ٤ أوم.</div></div></div>
      <div class="step"><span class="k">5</span><div>Multiply by 8 and rearrange: <span class="mth">−4v₁ + 7v₂ − v₃ = 0</span>
        <span class="why">After multiplying and collecting, all terms move to one side.</span>
        <div class="ar">بعد الضرب والترتيب بنقل كل الحدود لناحية واحدة.</div></div></div>
      <div class="step"><span class="k">6</span><div>At node 3: <span class="mth">i₁ + i₂ = 2i_x</span>, that is <span class="mth">(v₁ − v₃)/4 + (v₂ − v₃)/8 = 2(v₁ − v₂)/2</span>
        <span class="why">The dependent source draws current out of node 3, and i_x must be substituted in terms of the voltages.</span>
        <div class="ar">المصدر التابع بيسحب تيار من العقدة ٣ بمقدار 2iₓ، ولازم نعوّض iₓ بدلالة الجهود.</div></div></div>
      <div class="step"><span class="k">7</span><div>Multiply by 8, rearrange and divide by 3: <span class="mth">2v₁ − 3v₂ + v₃ = 0</span>
        <span class="why">Multiplying by 8 clears the denominators and dividing by 3 shrinks the coefficients.</span>
        <div class="ar">الضرب في ٨ بيشيل المقامات، والقسمة على ٣ بتصغّر المعاملات.</div></div></div>
      <div class="step"><span class="k">8</span><div>Elimination: adding the second and third equations removes v₃ and gives <span class="mth">−2v₁ + 4v₂ = 0</span>, so <span class="mth">v₁ = 2v₂</span>. Substituting into the first gives <span class="mth">5v₁ − 5v₂ = 12</span>
        <span class="why">v₃ appears with −1 and +1, so adding removes it immediately.</span>
        <div class="ar">المعادلتين فيهم v₃ بمعامل −١ و+١، فالجمع بيشيلها على طول.</div></div></div>
      <div class="step"><span class="k">9</span><div>From v₁ = 2v₂: <span class="mth">5(2v₂) − 5v₂ = 12</span>, so <span class="mth">v₂ = 2.4 V</span>, <span class="mth">v₁ = 4.8 V</span>, and <span class="mth">v₃ = −2.4 V</span>
        <span class="why">Substituting into the third equation gives v₃; the negative value means that node sits below the reference.</span>
        <div class="ar">التعويض في المعادلة التالتة يدينا v₃، والقيمة السالبة معناها إن جهد العقدة أقل من المرجعي.</div></div></div>
      <div class="step"><span class="k">10</span><div>Cramer's rule: the matrix [3 −2 −1; −4 7 −1; 2 −3 1], with Δ = 10, Δ₁ = 48, Δ₂ = 24, Δ₃ = −24
        <span class="why">The same three equations in 3×3 matrix form, with the determinants worked out in the usual way.</span>
        <div class="ar">نفس المعادلات التلاتة في شكل مصفوفة ٣×٣، والمحددات بتطلع بالقاعدة المعتادة.</div></div></div>
      <div class="step"><span class="k">11</span><div><span class="mth">v₁ = 4.8 V</span>, <span class="mth">v₂ = 2.4 V</span>, <span class="mth">v₃ = −2.4 V</span>
        <span class="why">Exactly the same numbers as elimination, which confirms the equations were written correctly.</span>
        <div class="ar">نفس الأرقام بالظبط، وده تأكيد إن المعادلات مكتوبة صح.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> v₁ = 4.8 V, v₂ = 2.4 V, v₃ = −2.4 V. v₃ is negative, which is perfectly normal: that node sits below ground.
      <div class="ar">الإجابة: v₁ = ٤.٨ فولت، v₂ = ٢.٤ فولت، v₃ = −٢.٤ فولت. و v₃ سالبة وده عادي: العقدة دي جهدها أقل من الأرضي.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 10 · l6-vs ================= */
window.STUDY_EN[6]["l6-vs"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>If the circuit contains a voltage source the picture changes a little, and the slides split it into two cases.</p>
  </div>
  <div class="ar">لو في الدائرة مصدر جهد، الموضوع بيتغيّر شوية، والسلايدات بتقسّمه لحالتين.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Case 1: between the reference and a node <span class="g">الحالة ١</span></h3>
    <p>If the voltage source sits between the <b>reference node</b> and a non-reference node, that node's voltage is known immediately: it equals the source value.</p>
    <div class="callout good"><span class="ic">✅</span><div>This is the good case: the number of unknowns drops by one, because that node's voltage is already a number.
      <div class="ar">دي الحالة الحلوة: عدد المجاهيل بيقلّ بواحد، لأن جهد العقدة دي بقى رقم جاهز.</div>
    </div></div>
  </div>
  <div class="card violet">
    <h3>Case 2: between two non-reference nodes <span class="g">الحالة ٢</span></h3>
    <p>If the source (independent or dependent) sits between two non-reference nodes, we form a <span class="en">supernode</span><span class="g">عقدة عظمى</span>.</p>
    <div class="callout warn"><span class="ic">⚠️</span><div>A supernode is not a real node: it is a boundary around the source and the two nodes, and we apply KCL to it.
      <div class="ar">العقدة العظمى مش عقدة حقيقية · دي غلاف حوالين المصدر والعقدتين، بنطبّق عليه KCL.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 11 · l6-super ================= */
window.STUDY_EN[6]["l6-super"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A circuit with a supernode is solved with the same three steps, but the supernode is handled differently.</p>
  </div>
  <div class="ar">بنحلّ الدائرة اللي فيها عقدة عظمى بنفس التلات خطوات، بس العقدة العظمى بتتعامل بشكل مختلف.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Its three properties <span class="g">خصائصها التلاتة</span></h3>
    <p>The voltage source inside the supernode provides a <span class="en">constraint equation</span><span class="g">معادلة قيد</span> that we need in order to solve for the node voltages. The supernode has <b>no voltage of its own</b>. It needs both KCL and KVL applied.</p>
    <div class="ar">مصدر الجهد اللي جوه العقدة العظمى بيوفّر معادلة قيد محتاجينها. والعقدة العظمى مالهاش جهد خاص بيها، ومحتاجة KCL و KVL الاتنين.</div>
  </div>
  <div class="card cyan">
    <h3>How to handle it <span class="g">إزاي تتعامل معاها</span></h3>
    <p>KCL must hold at the supernode like any other node. And we apply KVL around the supernode (redrawing the circuit around the source) to get the constraint equation.</p>
    <div class="formula">
      <span class="lbl">CONSTRAINT · KVL AROUND THE SOURCE</span>
      <div class="fx">−v₂ + 5 + v₃ = 0 ⇒ v₂ − v₃ = 5</div>
      <div class="legend"><span><i>v₂, v₃</i> the two node voltages the source sits between</span></div>
    </div>
    <div class="ar">KCL لازم يتحقق عند العقدة العظمى، وبنطبّق KVL حوالين المصدر عشان نطلع معادلة القيد: v₂ − v₃ = ٥.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🧠</span><div>The idea: the source tells you the difference between the two voltages immediately, and KCL on the boundary gives you another relation. Together they solve it.
      <div class="ar">المصدر بيقولك الفرق بين الجهدين على طول، وKCL على الغلاف بيقولك علاقة تانية، والاتنين مع بعض بيحلّوا.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 12 · l6-ex3 ================= */
window.STUDY_EN[6]["l6-ex3"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A 2 V source between two nodes, which means a supernode, plus current sources of 2 A and 7 A.</p>
  </div>
  <div class="ar">مصدر ٢ فولت بين عقدتين، يعني عقدة عظمى، وكمان مصدرين تيار ٢ أمبير و٧ أمبير.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 3</span><h4>Find the node voltages</h4></div>
  <div class="ex-body">
    <div class="q">Find v₁ and v₂. The 2 V source sits between two non-reference nodes, and the 10 Ω resistor connects the same two nodes.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Identify: the 2 V source is between two non-reference nodes, so it forms a supernode covering the source, nodes 1 and 2, and the 10 Ω resistor between them.
        <span class="why">Any element connected between the two nodes must go inside the boundary, otherwise the KCL is incomplete.</span>
        <div class="ar">أي عنصر موصول بين العقدتين لازم يدخل جوه الغلاف، وإلا KCL هيبقى ناقص.</div></div></div>
      <div class="step"><span class="k">2</span><div>KCL on the supernode: <span class="mth">2 = i₁ + i₂ + 7</span>
        <span class="why">2 A enters the boundary from the left and 7 A leaves on the right, and the rest splits into the two resistors going down.</span>
        <div class="ar">٢ أمبير داخلة للغلاف من الشمال، و٧ أمبير خارجة من اليمين، والباقي بيتوزّع في المقاومتين النازلتين.</div></div></div>
      <div class="step"><span class="k">3</span><div>Express the currents in voltages: <span class="mth">2 = (v₁ − 0)/2 + (v₂ − 0)/4 + 7</span>
        <span class="why">i₁ is the current down through the 2 Ω, i₂ through the 4 Ω, and the reference voltage is zero.</span>
        <div class="ar">i₁ هي التيار النازل في ٢ أوم، وi₂ في ٤ أوم، والجهد المرجعي صفر.</div></div></div>
      <div class="step"><span class="k">4</span><div>Multiply by 4 and rearrange: <span class="mth">8 = 2v₁ + v₂ + 28</span>, so <span class="mth">v₂ = −20 − 2v₁</span>
        <span class="why">This is the KCL equation in tidy form, in terms of v₁ and v₂.</span>
        <div class="ar">ده معادلة KCL في شكل مرتب، فيها v₁ و v₂.</div></div></div>
      <div class="step"><span class="k">5</span><div>KVL around the source: <span class="mth">−v₁ − 2 + v₂ = 0</span>, so <span class="mth">v₂ = v₁ + 2</span>
        <span class="why">This is the constraint equation the source provides: the difference between the two voltages is fixed at 2 V.</span>
        <div class="ar">دي معادلة القيد اللي بيوفّرها المصدر: الفرق بين الجهدين ثابت = ٢ فولت.</div></div></div>
      <div class="step"><span class="k">6</span><div>Equate the two expressions: <span class="mth">v₁ + 2 = −20 − 2v₁</span> ⇒ <span class="mth">3v₁ = −22</span> ⇒ <span class="mth">v₁ = −7.333 V</span>
        <span class="why">With two expressions for the same unknown v₂, equating them and solving for v₁ is the shortest route.</span>
        <div class="ar">بعد ما بقى عندنا تعبيرين لنفس المجهول v₂، نساويهم ونحل في v₁.</div></div></div>
      <div class="step"><span class="k">7</span><div><span class="mth">v₂ = v₁ + 2 = −5.333 V</span>
        <span class="why">Substituting into the constraint equation is faster than going back to the KCL equation.</span>
        <div class="ar">نعوّض في معادلة القيد · أسرع من التعويض في معادلة KCL.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> v₁ = −7.333 V and v₂ = −5.333 V. Their difference is exactly 2 V, which confirms the constraint equation holds.
      <div class="ar">الإجابة: v₁ = −٧.٣٣٣ فولت و v₂ = −٥.٣٣٣ فولت. والفرق بينهم ٢ فولت بالظبط، وده تأكيد إن معادلة القيد اتحققت.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 6 · 13 · l6-summary ================= */
window.STUDY_EN[6]["l6-summary"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Nodal analysis is three steps, and the only thing that changes is what happens when a voltage source appears.</p>
  </div>
  <div class="ar">التحليل العقدي كله تلات خطوات، والفرق الوحيد بيظهر لما يكون في مصدر جهد.</div>
</div>

<div class="grid">
  <div class="card"><h3>Goal <span class="g">الهدف</span></h3>
    <p>Simultaneous equations from the circuit, solved for the unknowns, instead of hand simplification.</p>
    <div class="ar">معادلات متزامنة من الدائرة، وحلّها للحصول على المجاهيل، بدل التبسيط اليدوي.</div></div>

  <div class="card"><h3>Step 1 <span class="g">خطوة ١</span></h3>
    <p>A reference node (ground = 0 V) plus labels for the n − 1 remaining node voltages.</p>
    <div class="ar">عقدة مرجعية (أرضي = ٠ فولت) وتسمية n − 1 جهد للعُقد الباقية.</div></div>

  <div class="card"><h3>Step 2 <span class="g">خطوة ٢</span></h3>
    <p>KCL at every node, and Ohm's law to express the currents: <span class="mth">i = (v_a − v_b)/R</span>.</p>
    <div class="ar">KCL عند كل عقدة، وأوم لتعبير التيارات: i = (v_a − v_b)/R.</div></div>

  <div class="card"><h3>Step 3 <span class="g">خطوة ٣</span></h3>
    <p>Solve by elimination or by Cramer's rule: <span class="mth">v = Δ/Δ</span>.</p>
    <div class="ar">حل بالحذف أو كريمر: v = Δ/Δ.</div></div>

  <div class="card"><h3>Voltage source, case 1 <span class="g">الحالة ١</span></h3>
    <p>Between the reference and a node: that node's voltage is known immediately.</p>
    <div class="ar">بين المرجع وعقدة: جهد العقدة معروف على طول.</div></div>

  <div class="card"><h3>Voltage source, case 2 <span class="g">الحالة ٢</span></h3>
    <p>Between two nodes: a supernode, with KCL on the boundary and KVL around the source for the constraint equation.</p>
    <div class="ar">بين عقدتين: عقدة عظمى، KCL على الغلاف و KVL للمصدر عشان معادلة القيد.</div></div>
</div>
`;

window.STUDY_EN_TITLES[6]["l6-ex2"] = "Worked example 2: three nodes and a dependent source";
window.STUDY_EN_TITLES[6]["l6-vs"] = "Nodal analysis with voltage sources";
window.STUDY_EN_TITLES[6]["l6-super"] = "The supernode";
window.STUDY_EN_TITLES[6]["l6-ex3"] = "Worked example 3: a supernode with numbers";
window.STUDY_EN_TITLES[6]["l6-summary"] = "Lecture summary";

/* ================= LECTURE 7 · 01 · l7-idea ================= */
window.STUDY_EN[7] = window.STUDY_EN[7] || {};
window.STUDY_EN[7]["l7-idea"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Instead of naming voltages at nodes, we name a current that circulates inside each mesh, then apply KVL to each mesh.</p>
  </div>
  <div class="ar">بدل ما نسمّي جهود عند العُقد، بنسمّي تيار بيلف جوه كل شبكة، وبعدها نطبّق KVL على كل شبكة.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Mesh analysis <span class="g">التحليل الشبكي</span></h3>
    <p><span class="en">Mesh analysis</span><span class="g">التحليل الشبكي</span> provides another general procedure for analysing circuits, using <span class="en">mesh currents</span><span class="g">تيارات الشبكات</span> as the circuit variables. It is also called <b>loop analysis</b> or the <b>mesh-current method</b>.</p>
    <div class="ar">التحليل الشبكي بيوفّر إجراء عام تاني لتحليل الدوائر باستخدام تيارات الشبكات كمتغيّرات، وبيتسمى كمان تحليل الحلقات أو طريقة تيار الشبكة.</div>
  </div>
  <div class="card amber">
    <h3>Loop and mesh <span class="g">الحلقة والشبكة</span></h3>
    <p>A <span class="en">loop</span><span class="g">حلقة</span> is a closed path with no node passed more than once. A <span class="en">mesh</span><span class="g">شبكة</span> is a loop that contains no other loop inside it: the smallest possible loop, one “window” of the circuit.</p>
    <div class="ar">الحلقة مسار مقفول من غير تكرار عقدة. والشبكة حلقة مش جواها أي حلقة تانية · أصغر حلقة ممكنة، أو نافذة من نوافذ الدائرة.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🧠</span><div>In nodal analysis the variable is a voltage at a point; here the variable is a current going round a path. That difference is what decides which method is easier for the circuit in front of you.
      <div class="ar">في التحليل العقدي المتغيّر جهد عند نقطة، وهنا المتغيّر تيار بيلف في مسار. والفرق ده هو اللي بيحدد أي طريقة أسهل.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 02 · l7-planar ================= */
window.STUDY_EN[7]["l7-planar"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Mesh analysis is not as general as nodal analysis, because it only works on circuits you can draw without crossings.</p>
  </div>
  <div class="ar">التحليل الشبكي مش عام زي التحليل العقدي، لأنه بيشتغل بس على الدوائر اللي تقدر ترسمها من غير تقاطعات.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Why <span class="g">ليه</span></h3>
    <p>Mesh analysis is not as general as nodal analysis because it applies only to <span class="en">planar circuits</span><span class="g">الدوائر المستوية</span>.</p>
    <div class="ar">التحليل الشبكي مش بنفس عمومية التحليل العقدي، لأنه بيتطبّق بس على الدوائر المستوية.</div>
  </div>
  <div class="card cyan">
    <h3>Planar circuit <span class="g">الدائرة المستوية</span></h3>
    <p>A planar circuit is one you can draw on a single plane <b>with no branches crossing one another</b>. It then splits into windows with no crossings, and each window is a mesh: one variable.</p>
    <div class="ar">الدائرة المستوية هي اللي ممكن ترسمها على مستوى واحد من غير ما أي فرع يقطع فرع تاني، وبتتقسم لنوافذ مفيش فيها تقاطعات، وكل نافذة = شبكة = متغيّر واحد.</div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 03 · l7-steps ================= */
window.STUDY_EN[7]["l7-steps"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>At first we assume the circuit is planar and has no current sources, then we learn how to handle current sources.</p>
  </div>
  <div class="ar">في البداية بنفترض إن الدائرة مستوية ومفيهاش مصادر تيار، وبعدها نتعلّم إزاي نتعامل مع مصادر التيار.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>The three steps <span class="g">التلات خطوات</span></h3>
    <p>1) Assign a mesh current to each of the <b>n</b> meshes. 2) Apply KVL to each mesh, using Ohm's law to express the voltages in terms of the mesh currents. 3) Solve the <b>n</b> simultaneous equations to get the mesh currents.</p>
    <div class="ar">عيّن تيار شبكة لكل شبكة من الـ n شبكات، طبّق KVL على كل شبكة واستخدم أوم عشان تعبّر عن الجهود بدلالة تيارات الشبكات، وحل الـ n معادلة المتزامنة.</div>
  </div>
  <div class="card cyan">
    <h3>The symmetry <span class="g">التناظر</span></h3>
    <p>Note the parallel with lecture 6: there KCL and voltages, here KVL and currents. Same trio of actions: assign, apply, solve. In a shared branch the current is <span class="mth">i₁ − i₂</span>.</p>
    <div class="ar">لاحظ التناظر مع المحاضرة ٦: هناك KCL وجهود، هنا KVL وتيارات، ونفس الثلاثية: عيّن ثم طبّق ثم حل. والفرع المشترك بين شبكتين بياخد i₁ − i₂.</div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 04 · l7-ex1 ================= */
window.STUDY_EN[7]["l7-ex1"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A two-mesh circuit: a 15 V source on the left and a 10 V source in the middle. We want the three branch currents.</p>
  </div>
  <div class="ar">دائرة بشبكتين: مصدر ١٥ فولت على الشمال ومصدر ١٠ فولت في النص، وعايزين تيارات الفروع التلاتة.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 1</span><h4>Find the branch currents using mesh analysis</h4></div>
  <div class="ex-body">
    <div class="q">Find the branch currents I₁, I₂ and I₃ using mesh analysis (5 Ω top left, 6 Ω top right, 10 Ω in the shared branch, 4 Ω on the right).</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Identify: there are 2 meshes, and both currents are taken clockwise.
        <span class="why">The number of meshes is the number of equations and the number of unknowns, and one common direction cuts sign errors.</span>
        <div class="ar">عدد الشبكات = عدد المعادلات = عدد المجاهيل، وتوحيد الاتجاه بيقلّل غلطات الإشارة.</div></div></div>
      <div class="step"><span class="k">2</span><div>KVL on mesh 1: <span class="mth">−15 + 5i₁ + 10(i₁ − i₂) + 10 = 0</span>
        <span class="why">Walking the mesh: 15 V against the direction (negative), then 5i₁, then 10 multiplied by (i₁ − i₂) because the branch is shared, then 10 V with the direction (positive).</span>
        <div class="ar">بنلف حوالين الشبكة: −١٥ ثم ٥i₁ ثم ١٠(i₁ − i₂) للفرع المشترك، ثم +١٠ مع اتجاه اللف.</div></div></div>
      <div class="step"><span class="k">3</span><div>Rearrange: <span class="mth">15i₁ − 10i₂ = 5 ⇒ 3i₁ − 2i₂ = 1</span>
        <span class="why">Like terms collected, then divided by 5 to shrink the numbers.</span>
        <div class="ar">جمعنا الحدود المتشابهة وقسّمنا على ٥ عشان الأرقام تصغر.</div></div></div>
      <div class="step"><span class="k">4</span><div>KVL on mesh 2: <span class="mth">6i₂ + 4i₂ + 10(i₂ − i₁) − 10 = 0</span>
        <span class="why">6i₂ and 4i₂ are in series in the mesh, 10(i₂ − i₁) is the shared branch taken the other way, and −10 because the source opposes the direction of travel.</span>
        <div class="ar">٦i₂ و٤i₂ على التوالي، و١٠(i₂ − i₁) للفرع المشترك بالاتجاه التاني، و−١٠ لأن المصدر بيتعاكس مع اتجاه اللف.</div></div></div>
      <div class="step"><span class="k">5</span><div>Rearrange: <span class="mth">20i₂ − 10i₁ = 10 ⇒ i₁ = 2i₂ − 1</span>
        <span class="why">Isolating i₁ so it can be substituted into the mesh-1 equation: substitution.</span>
        <div class="ar">بنعزل i₁ عشان نعوّضها في معادلة الشبكة الأولى · طريقة التعويض.</div></div></div>
      <div class="step"><span class="k">6</span><div>Substitute: <span class="mth">3(2i₂ − 1) − 2i₂ = 1</span> ⇒ <span class="mth">6i₂ − 3 − 2i₂ = 1</span> ⇒ <span class="mth">4i₂ = 4</span> ⇒ <span class="mth">i₂ = 1 A</span>
        <span class="why">Only one unknown is left after the substitution.</span>
        <div class="ar">بقى عندنا مجهول واحد بس بعد التعويض: i₂ = ١ أمبير.</div></div></div>
      <div class="step"><span class="k">7</span><div><span class="mth">i₁ = 2(1) − 1 = 1 A</span>
        <span class="why">Back into the equation from step 5.</span>
        <div class="ar">نعوّض في معادلة الخطوة ٥: i₁ = ١ أمبير.</div></div></div>
      <div class="step"><span class="k">8</span><div>The branch currents: <span class="mth">I₁ = i₁ = 1 A</span>, <span class="mth">I₂ = i₂ = 1 A</span>, <span class="mth">I₃ = i₁ − i₂ = 0</span>
        <span class="why">The shared branch carries the difference of the two mesh currents, and when they are equal the middle branch carries nothing.</span>
        <div class="ar">تيار الفرع المشترك = الفرق بين تيارَي الشبكتين، ولما يتساووا يبقى صفر.</div></div></div>
      <div class="step"><span class="k">9</span><div>By Cramer's rule: [3 −2; −1 2], Δ = 6 − 2 = 4, Δ₁ = 4, Δ₂ = 4, so i₁ = i₂ = 1 A
        <span class="why">The same result, and Δ is small so the arithmetic is quick.</span>
        <div class="ar">نفس النتيجة بقاعدة كريمر، و Δ صغير فالحساب سريع.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> i₁ = 1 A, i₂ = 1 A, I₃ = 0. The shared branch carries no current because the two mesh currents are equal and oppose each other there, so nothing flows through the 10 Ω resistor.
      <div class="ar">الإجابة: i₁ = ١ أمبير، i₂ = ١ أمبير، I₃ = ٠. التيار في الفرع المشترك صفر لأن تيارَي الشبكتين متساويين ومتعاكسين فيه، فمفيش تيار بيعدّي في المقاومة ١٠ أوم.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 05 · l7-case1 ================= */
window.STUDY_EN[7]["l7-case1"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>When the current source sits in only one mesh, the solution is easy: that mesh current is known immediately.</p>
  </div>
  <div class="ar">لما مصدر التيار يكون في شبكة واحدة بس، الحل سهل جدًا: تيار الشبكة دي معروف على طول.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>The rule <span class="g">القاعدة</span></h3>
    <p>If a current source is in only one mesh, set that mesh current equal to the source value (with the sign that matches its direction), then write the equation for the other mesh in the usual way.</p>
    <div class="ar">لو مصدر تيار موجود في شبكة واحدة بس، بنقول على طول إن تيار الشبكة دي = قيمة المصدر بالإشارة حسب الاتجاه، وبعدها نكتب معادلة الشبكة التانية عادي.</div>
  </div>
  <div class="card cyan">
    <h3>The slide's numbers <span class="g">مثال السلايد</span></h3>
    <p>A 5 A source in mesh 2, opposite to the assumed direction, so <span class="mth">i₂ = −5 A</span>. Then KVL for mesh 1 only:</p>
    <div class="formula"><span class="lbl">KVL · MESH 1</span><div class="fx">−10 + 4i₁ + 6(i₁ − i₂) = 0 ⇒ i₁ = −2 A</div></div>
    <p>The negative sign means the real direction is opposite to the one assumed, not that the solution is wrong.</p>
    <div class="ar">مصدر ٥ أمبير في الشبكة ٢ عكس الاتجاه، فبنكتب i₂ = −٥ أمبير، ونحل معادلة واحدة بس، فـ i₁ = −٢ أمبير. والسالب معناه إن الاتجاه الحقيقي عكس المفروض.</div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 06 · l7-super ================= */
window.STUDY_EN[7]["l7-super"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>When the current source is shared between two meshes, we build a <b>supermesh</b> around them.</p>
  </div>
  <div class="ar">لما مصدر التيار يبقى بين شبكتين، بنعمل شبكة عظمى حواليهم.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>Its three properties <span class="g">خصائصها التلاتة</span></h3>
    <p>A <span class="en">supermesh</span><span class="g">شبكة عظمى</span> results when two meshes have a (dependent or independent) current source in common. The source inside provides the <b>constraint equation</b> needed to solve the mesh currents. The supermesh has <b>no current of its own</b>, and it requires both KVL and KCL.</p>
    <div class="ar">الشبكة العظمى بتنتج لما يكون لشبكتين مصدر تيار مشترك. والمصدر بيوفّر معادلة القيد، والشبكة العظمى مالهاش تيار خاص بيها ومحتاجة KVL و KCL.</div>
  </div>
  <div class="card amber">
    <h3>How to build it <span class="g">إزاي نعملها</span></h3>
    <p>We create the supermesh by <b>excluding the current source and any elements connected in series with it</b> from the path of the loop: walk around the outside, drop the source and its series elements from the path, then apply KVL to the larger path.</p>
    <div class="ar">بنعمل الشبكة العظمى باستبعاد مصدر التيار وأي عناصر موصولة على التوالي معاه من مسار اللف، وبعدين نطبّق KVL على المسار الكبير.</div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 07 · l7-build ================= */
window.STUDY_EN[7]["l7-build"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Two steps: KVL on the supermesh, and KCL at a node in the branch where the two meshes meet.</p>
  </div>
  <div class="ar">خطوتين: KVL على الشبكة العظمى، و KCL عند عقدة في الفرع اللي الشبكتين بيتقابلوا فيه.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>1) KVL on the supermesh <span class="g">KVL على الشبكة العظمى</span></h3>
    <p>The supermesh must satisfy KVL like any other mesh. Walking the large path after excluding the source:</p>
    <div class="formula"><span class="lbl">KVL · SUPERMESH</span><div class="fx">−20 + 6i₁ + 10i₂ + 4i₂ = 0</div><div class="legend"><span>elements: 6 Ω, 10 Ω, 4 Ω</span><span>source: 20 V</span></div></div>
    <p>Note there is no term for the 2 Ω or for the current source, because both sit inside the boundary we excluded.</p>
    <div class="ar">مفيش حد للـ٢ أوم ولا للمصدر، لأنهم جوه الغلاف اللي استبعدناه.</div>
  </div>
  <div class="card amber">
    <h3>2) KCL at the junction <span class="g">KCL عند عقدة التقاطع</span></h3>
    <p>Apply KCL at a node in the branch where the two meshes meet (node 0):</p>
    <div class="formula"><span class="lbl">CONSTRAINT</span><div class="fx">i₂ = i₁ + 6</div></div>
    <p>Solving the two together: <span class="mth">6i₁ + 14i₂ = 20</span> and <span class="mth">i₂ = i₁ + 6</span> give <span class="mth">i₁ = −3.2 A</span> and <span class="mth">i₂ = 2.8 A</span>.</p>
    <div class="callout good"><span class="ic">✅</span><div>The negative sign means mesh current 1 circulates opposite to the direction we assumed; it does not mean the solution is wrong.
      <div class="ar">الإشارة السالبة معناها إن تيار الشبكة ١ بيلف عكس الاتجاه اللي افترضناه، ومش معناها غلط.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 08 · l7-ex2 ================= */
window.STUDY_EN[7]["l7-ex2"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The hardest example in the lecture: an independent current source and a dependent current source, so more than one supermesh appears.</p>
  </div>
  <div class="ar">أصعب مثال في المحاضرة: فيه مصدر تيار مستقل ومصدر تيار تابع، فبيطلع أكتر من شبكة عظمى.</div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 2</span><h4>Find i₁ to i₄ using mesh analysis</h4></div>
  <div class="ex-body">
    <div class="q">Find the four mesh currents i₁ to i₄. The independent source is 5 A and the dependent one is 3I₀.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Meshes 1 and 2 form a supermesh because they share an independent current source, and meshes 2 and 3 form another because they share a dependent current source.
        <span class="why">Each shared current source, independent or dependent, makes one boundary.</span>
        <div class="ar">الاتنين مشتركين بين شبكتين، فكل واحد بيعمل غلاف.</div></div></div>
      <div class="step"><span class="k">2</span><div>The two supermeshes overlap, so together they make one larger supermesh covering 1, 2 and 3.
        <span class="why">That is why one KVL is written on the large path instead of three equations.</span>
        <div class="ar">عشان كده KVL واحد بيتكتب على المسار الكبير بدل تلات معادلات.</div></div></div>
      <div class="step"><span class="k">3</span><div>KVL on the large supermesh: <span class="mth">2i₁ + 4i₃ + 8(i₃ − i₄) + 6i₂ = 0</span>
        <span class="why">Walking the outer path: 2 Ω and 6 Ω at the edges, 4 Ω and 8 Ω inside, and the branch shared with mesh 4 gives 8(i₃ − i₄).</span>
        <div class="ar">بنلف حوالين المسار الخارجي: ٢ أوم و٦ أوم على الأطراف، و٤ و٨ في النص، والفرع المشترك مع الشبكة ٤ هو ٨(i₃ − i₄).</div></div></div>
      <div class="step"><span class="k">4</span><div>Rearrange: <span class="mth">i₁ + 3i₂ + 6i₃ − 4i₄ = 0</span>
        <span class="why">Every term was divided by 2 to simplify.</span>
        <div class="ar">قسمنا كل الحدود على ٢ عشان نبسّط.</div></div></div>
      <div class="step"><span class="k">5</span><div>First constraint (the independent source) at node P: <span class="mth">i₂ = i₁ + 5</span>
        <span class="why">5 A goes from mesh 1 into mesh 2, so mesh 2's current is mesh 1's plus 5.</span>
        <div class="ar">٥ أمبير بيدخلوا من الشبكة ١ للشبكة ٢، فتيار الشبكة ٢ = تيار الشبكة ١ + ٥.</div></div></div>
      <div class="step"><span class="k">6</span><div>Second constraint (the dependent source) at node Q: <span class="mth">i₂ = i₃ + 3I₀</span>
        <span class="why">The dependent source draws 3I₀ from mesh 3 into mesh 2, and I₀ is the current in the right-hand branch.</span>
        <div class="ar">المصدر التابع بيسحب 3I₀ من الشبكة ٣ للشبكة ٢، وI₀ هو التيار في الفرع اللي على اليمين.</div></div></div>
      <div class="step"><span class="k">7</span><div>Since <span class="mth">I₀ = −i₄</span> (the branch current opposes the direction of i₄), it becomes <span class="mth">i₂ = i₃ − 3i₄</span>
        <span class="why">I₀ has to be expressed through a known mesh current, and here it is i₄ with the opposite sign.</span>
        <div class="ar">لازم نعبّر I₀ بدلالة تيار شبكة معروف، وهنا هو i₄ بالإشارة المعاكسة.</div></div></div>
      <div class="step"><span class="k">8</span><div>KVL on mesh 4: <span class="mth">2i₄ + 8(i₄ − i₃) + 10 = 0</span>
        <span class="why">Mesh 4 has no current source, so its KVL is written normally: 2 Ω, 8 Ω and the 10 V source.</span>
        <div class="ar">الشبكة ٤ مفيش فيها مصدر تيار، فبنكتب KVL عادي: ٢ أوم و٨ أوم ومصدر ١٠ فولت.</div></div></div>
      <div class="step"><span class="k">9</span><div>Rearrange: <span class="mth">5i₄ − 4i₃ = −5</span>
        <span class="why">Like terms collected and divided by 2.</span>
        <div class="ar">جمعنا الحدود وقسّمنا على ٢.</div></div></div>
      <div class="step"><span class="k">10</span><div>Solve: from <span class="mth">i₂ = i₁ + 5</span>, <span class="mth">i₂ = i₃ − 3i₄</span> and the mesh-4 equation, we get <span class="mth">i₁ = −7.5 A</span>, <span class="mth">i₂ = −2.5 A</span>, <span class="mth">i₃ = 3.93 A</span>, <span class="mth">i₄ = 2.143 A</span>
        <span class="why">Four equations in four unknowns; successive substitution is easier than Cramer here.</span>
        <div class="ar">أربع معادلات في أربع مجاهيل، والحل بالتعويض المتتالي أسهل من كريمر هنا.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> i₁ = −7.5 A, i₂ = −2.5 A, i₃ = 3.93 A, i₄ = 2.143 A. Quick check: i₂ = i₁ + 5 = −2.5 ✓ and 5i₄ − 4i₃ = 10.7 − 15.7 = −5 ✓.
      <div class="ar">الإجابة: i₁ = −٧.٥ أمبير، i₂ = −٢.٥ أمبير، i₃ = ٣.٩٣ أمبير، i₄ = ٢.١٤٣ أمبير. وتحقق سريع: i₂ = i₁ + ٥ ✓ و 5i₄ − 4i₃ = −٥ ✓.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 09 · l7-compare ================= */
window.STUDY_EN[7]["l7-compare"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Both are organised ways to analyse a complex network. The question is when to use which.</p>
  </div>
  <div class="ar">الاتنين طرق منظّمة لتحليل أي شبكة معقّدة، والسؤال: إمتى تستخدم مين؟</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>Factor 1: the nature of the network <span class="g">العامل الأول</span></h3>
    <p>For simple series and parallel networks, direct simplification works well. Otherwise count nodes and meshes and pick the method with <b>fewer equations</b>.</p>
    <div class="formula"><span class="lbl">RULE OF THUMB</span><div class="fx">(nodes − 1) vs meshes</div><div class="legend"><span>nodal equations = nodes − 1</span><span>mesh equations = number of meshes</span></div></div>
    <div class="ar">شبكات التوالي والتوازي التبسيط المباشر بيشتغل كويس، وغير كده اختار الطريقة اللي معادلاتها أقل: عدد معادلات العقدي = عدد العُقد − ١، والشبكي = عدد الشبكات.</div>
  </div>
  <div class="card cyan">
    <h3>Factor 2: the information required <span class="g">العامل التاني</span></h3>
    <p>If you want node voltages, nodal analysis is the better fit. If you want branch or mesh currents, mesh analysis is. If you want both, start with the method that gives you what you want directly; converting between them with Ohm's law is not hard.</p>
    <div class="ar">لو عايز جهود العُقد فالأنسب العقدي، ولو عايز تيارات الفروع أو الشبكات فالأنسب الشبكي، ولو عايز الاتنين ابدأ بالطريقة اللي بتطلعلك اللي عايزه على طول.</div>
  </div>
</div>
`;

/* ================= LECTURE 7 · 10 · l7-summary ================= */
window.STUDY_EN[7]["l7-summary"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Five points that summarise lecture 7.</p></div>
  <div class="ar">خمس نقط بس بيلخّصوا المحاضرة ٧ كلها.</div>
</div>

<div class="grid">
  <div class="card"><h3>The idea <span class="g">الفكرة</span></h3>
    <p>Mesh currents as the variables, built on KVL, and only for planar circuits.</p>
    <div class="ar">تيارات شبكات كمتغيّرات · مبنية على KVL · للدوائر المستوية بس.</div></div>

  <div class="card"><h3>The steps <span class="g">الخطوات</span></h3>
    <p>Assign a current to each mesh, apply KVL with Ohm's law, solve the equations.</p>
    <div class="ar">عيّن تيار لكل شبكة، ثم KVL بأوم، ثم حل المعادلات.</div></div>

  <div class="card"><h3>Current source in one mesh <span class="g">الحالة ١</span></h3>
    <p>That mesh current equals the source value, and the rest is solved normally.</p>
    <div class="ar">تيار الشبكة دي = قيمة المصدر، وحل باقي الشبكات عادي.</div></div>

  <div class="card"><h3>Current source between two meshes <span class="g">الحالة ٢</span></h3>
    <p>A supermesh: KVL on the large path plus KCL at the junction for the constraint equation.</p>
    <div class="ar">شبكة عظمى: KVL على المسار الكبير + KCL عند عقدة التقاطع.</div></div>

  <div class="card"><h3>Nodal vs mesh <span class="g">الاختيار</span></h3>
    <p>Fewer equations wins, and pick by what you need: voltages mean nodal, currents mean mesh.</p>
    <div class="ar">قلّل عدد المعادلات، واختار حسب المطلوب: جهود يعني عقدي، تيارات يعني شبكي.</div></div>
</div>
`;

window.STUDY_EN_TITLES[7] = {
  "l7-idea": "The idea of mesh analysis",
  "l7-planar": "An important condition: planar circuits",
  "l7-steps": "The three steps",
  "l7-ex1": "Worked example 1: branch currents by mesh analysis",
  "l7-case1": "Current source in one mesh",
  "l7-super": "The supermesh",
  "l7-build": "Applying KVL and KCL on the supermesh",
  "l7-ex2": "Worked example 2: four meshes and two supermeshes",
  "l7-compare": "Nodal versus mesh",
  "l7-summary": "Lecture summary"
};

/* ================= LECTURE 8 · 01 · l8-recap ================= */
window.STUDY_EN[8] = window.STUDY_EN[8] || {};
window.STUDY_EN[8]["l8-recap"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The whole lecture builds on the same method you already learned, with special handling for voltage sources. Review the steps first.</p>
  </div>
  <div class="ar">المحاضرة كلها مبنية على نفس الطريقة اللي اتعلمتها، بس معالجة خاصة لمصادر الجهد. راجع الخطوات الأول.</div>
</div>

<div class="grid">
  <div class="card cyan">
    <h3>Step 1 · choose the reference node <span class="g">المرجع</span></h3>
    <p>Choose one node to be the <span class="en">ground</span><span class="g">الأرضي</span> and take its voltage as zero. Every other voltage in the circuit is then measured with respect to it. Your choice does not change the answer, so pick the node that makes the arithmetic easiest.</p>
    <div class="ar">اختار node تكون الـ ground وخد جهدها صفر، وأي voltage بعد كده بيتقاس بالنسبة لها. اختيارك مش بيغيّر النتيجة، بس اختارها عشان تسهّل الحساب.</div>
  </div>
  <div class="card amber">
    <h3>Step 2 · label the other nodes <span class="g">تسمية الباقي</span></h3>
    <p>Every non-reference node takes one unknown: its voltage with respect to ground. The number of unknowns is the number of nodes minus one.</p>
    <div class="ar">كل node غير مرجعية بتاخد مجهول واحد: جهدها بالنسبة للأرضي. وعدد المجاهيل = عدد العُقد − ١.</div>
  </div>
  <div class="card violet">
    <h3>Step 3 · write KCL at every node <span class="g">KCL عند كل عقدة</span></h3>
    <p>At every node: the sum of the currents leaving equals zero (or: in equals out). Every current through a resistor is written by Ohm's law as <span class="mth">(v_a − v_b)/R</span>.</p>
    <div class="ar">عند كل node: مجموع التيارات الخارجة = صفر، أو الداخل = الخارج. وكل current عبر resistor بتكتبه بأوم: (v_a − v_b)/R.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout warn"><span class="ic">🧩</span><div>The exact problem: a voltage source fixes the voltage difference between its two terminals, but it does not tell you the current through it, and that current is exactly what the KCL equation needs. So you have one unknown too many and one equation too few. The fix is not to calculate that current: it is to do without it, either by knowing the voltage outright, or by merging the two nodes into one larger node.
      <div class="ar">المشكلة: مصدر الجهد بيثبّت فرق الجهد بين طرفيه، لكنه مش بيقول التيار اللي بيمر فيه، والتيار ده هو اللي محتاجينه في KCL. يعني مجهول زيادة ومعادلة ناقصة. والحل مش إنك تحسب التيار، الحل إنك تستغنى عنه.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 8 · 02 · l8-case1 ================= */
window.STUDY_EN[8]["l8-case1"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The easiest case in the lecture, and it saves you a whole unknown with no calculation.</p>
  </div>
  <div class="ar">دي أسهل حالة في المحاضرة، وبتوفّر عليك مجهول كامل من غير أي حساب.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>The idea <span class="g">الفكرة</span></h3>
    <p>If the voltage source sits between the <b>ground</b> (zero volts) and a non-reference node, that node's voltage is known immediately: it equals the source value. You do not write KCL at it, and you do not need the current through the source. Just record the voltage and carry on with the other nodes.</p>
    <div class="formula"><span class="lbl">CASE 1 · NODE VOLTAGE IS GIVEN</span><div class="fx">v₁ = 10 V</div><div class="legend"><span>the source sits between that node and ground</span></div></div>
    <div class="ar">لو المصدر بين الـ ground وعقدة غير مرجعية، جهد العقدة دي معروف على طول: قيمته هي قيمة المصدر. مش محتاج تكتب KCL عندها، بس سجّل الـ voltage وكمّل.</div>
  </div>
  <div class="card amber">
    <h3>Watch the polarity <span class="g">خد بالك من الإشارة</span></h3>
    <p>The voltage is set by the terminal that touches the node: if the <b>+</b> is at the node, the voltage is positive; if the <b>−</b> is at the node, it is negative.</p>
    <div class="callout warn"><span class="ic">⚠️</span><div>Common mistake: writing v₁ = 10 when the source's negative terminal is the one at the node. Every sign in the rest of the solution flips.
      <div class="ar">غلطة شائعة: حد يكتب v₁ = ١٠ وقطب المصدر السالب عند العقدة، فالنتيجة كلها بتتقلب إشارتها بعد كده.</div>
    </div></div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>In the circuit that runs through this lecture: the red loop around the 10 V source is case 1, because one side of it is connected to ground, so v₁ is known at once. The remaining nodes v₂ and v₃ are still unknowns, and KCL is written at those.</p>
    <div class="ar">في الدائرة اللي هتلف معانا المحاضرة: مصدر ١٠ volt طرفه واصل بالأرضي، فـ v₁ معروفة على طول. والباقي v₂ و v₃ لسه مجاهيل، وبنكتب عندهم KCL.</div>
  </div>
</div>
`;

/* ================= LECTURE 8 · 03 · l8-case2 ================= */
window.STUDY_EN[8]["l8-case2"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>When the source hangs between two non-reference nodes, no node voltage is known. The fix: treat the two nodes together with the source as one large node.</p>
  </div>
  <div class="ar">لما المصدر يبقى معلّق بين عقدتين غير مرجعيتين، مفيش عقدة جهدها معروف. الحل: نعتبر العقدتين مع المصدر عقدة واحدة كبيرة.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>The supernode <span class="g">السوبرنودي</span></h3>
    <p>The <span class="en">supernode</span><span class="g">عقدة عظمى</span> is the two nodes the source sits between, plus the source itself, treated as one node. We enclose them in a single boundary and write KCL on the outer boundary only. The source may be independent or dependent: the method is the same.</p>
    <div class="ar">السوبرنودي = العقدتين اللي المصدر بينهم + المصدر نفسه، بنعتبرهم عقدة واحدة، وبنكتب KCL على الحدود الخارجية بس. والمصدر ممكن يكون independent أو dependent، والطريقة واحدة.</div>
  </div>
  <div class="card amber">
    <h3>Why it works <span class="g">ليه بنعمل كده</span></h3>
    <p>Write KCL at v₂ alone and you need the source current, an unknown with no Ohm's law to give it. Write it at v₃ alone and you have the same problem mirrored. But put both in one supernode and that current becomes <b>internal</b>: it enters on one side and leaves on the other, so it cancels out of the equation. What remains is the currents through the resistors on the boundary.</p>
    <div class="ar">لو كتبت KCL عند v₂ لوحدها هتحتاج تيار المصدر، ولو عند v₃ نفس المشكلة بالعكس. لكن لو جمعت الاتنين في سوبرنودي، التيار ده بقى داخلي فبيلغي نفسه، واللي بيفضل هو تيارات المقاومات على الحدود.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🧠</span><div>The supernode is not a physical component in the circuit; it is a mathematical device. We hide the unknown we cannot write (the source current) and replace it with a voltage equation.
      <div class="ar">السوبرنودي مش مكوّن فيزيائي، ده حيلة رياضية: بنخفي المجهول اللي مش عارفين نكتبه وبنستبدله بمعادلة جهد.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 8 · 04 · l8-supernode ================= */
window.STUDY_EN[8]["l8-supernode"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The method is the same three steps, but a supernode gets special treatment: one KCL equation plus one constraint equation from KVL.</p>
  </div>
  <div class="ar">الطريقة هي نفس التلات خطوات، بس السوبرنودي ليه معاملة خاصة: معادلة KCL زائد معادلة قيد من KVL.</div>
</div>

<div class="grid">
  <div class="card cyan">
    <h3>Property 1 · constraint equation <span class="g">معادلة القيد</span></h3>
    <p>The voltage source inside the supernode gives a <span class="en">constraint equation</span><span class="g">معادلة قيد</span> that must be with you in order to solve the node voltages. Without it the number of equations is smaller than the number of unknowns.</p>
    <div class="ar">مصدر الجهد اللي جوه السوبرنودي بيدّي معادلة قيد لازم تكون معانا، ومن غيرها عدد المعادلات أقل من عدد المجاهيل.</div>
  </div>
  <div class="card amber">
    <h3>Property 2 · no voltage of its own <span class="g">مالوش جهد خاص</span></h3>
    <p>The supernode has <b>no voltage of its own</b>. It is not a real node, so there is no single value to assign to it. The nodes inside it are the ones that have voltages, each with its own value.</p>
    <div class="ar">السوبرنودي مالوش جهد خاص بيه، لأنه مش عقدة حقيقية، فمفيش قيمة واحدة تنسبها له. اللي ليه جهد هو العُقد اللي جواه.</div>
  </div>
  <div class="card violet">
    <h3>Property 3 · KCL and KVL together <span class="g">KCL و KVL مع بعض</span></h3>
    <p>A supernode needs both: KCL on its outer boundary, and KVL along the path that passes through the source, to get the relation between the two nodes.</p>
    <div class="ar">السوبرنودي محتاج KCL على حدوده الخارجية، و KVL على المسار اللي بيعدّي في المصدر عشان تجيب العلاقة بين العقدتين.</div>
  </div>
</div>

<div class="grid two">
  <div class="card">
    <h3>Step 1 · KCL at the supernode <span class="g">خطوة ١</span></h3>
    <p>The supernode must satisfy KCL like any other node: the sum of the currents leaving its boundary equals the sum entering.</p>
    <div class="formula"><span class="lbl">KCL AT THE SUPERNODE</span><div class="fx">i₁ + i₄ = i₂ + i₃</div><div class="legend"><span><i>i₁</i> enters at v₂</span><span><i>i₄</i> enters at v₃</span><span><i>i₂, i₃</i> leave towards ground</span></div></div>
    <div class="ar">السوبرنودي لازم يحقّق KCL زي أي عقدة: مجموع التيارات الخارجة من حدوده = مجموع الداخلة.</div>
  </div>
  <div class="card">
    <h3>Step 2 · KVL around the supernode <span class="g">خطوة ٢</span></h3>
    <p>We leave the source out of the KCL boundary and walk a path through it with KVL, which gives the constraint equation linking the two node voltages.</p>
    <div class="ar">بنسيب المصدر برّه حدود KCL، وبنلف مسار بيعدّي فيه بـ KVL، وده اللي بيدي معادلة القيد بين جهدي العقدتين.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[8] = {
  "l8-recap": "Nodal analysis in three steps",
  "l8-case1": "Case 1: the source between ground and a node",
  "l8-case2": "Case 2: the source between two nodes, the supernode",
  "l8-supernode": "Properties of a supernode and how to handle it"
};

/* ================= LECTURE 8 · 08 · l8-wye ================= */
window.STUDY_EN[8]["l8-wye"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>In many circuits, the bridge coming next among them, there are no two resistors in series and none in parallel, so you cannot reduce anything. The conversion solves that: three resistors in a star are swapped for three in a triangle, or the other way round, without changing anything outside.</p>
  </div>
  <div class="ar">في دوائر كتير، زي الكوبري اللي جاي، مفيش مقاومتين على التوالي ولا على التوازي، فمش عارف تختصر. التحويل ده بيحلّ المشكلة: بتبدّل تلات مقاومات نجمة بتلاتة مثلث من غير ما يتغير اللي برّه.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>Wye → delta <span class="g">واي لدلتا</span></h3>
    <p>You have R₁, R₂, R₃ in a star and want R_a, R_b, R_c in a triangle. The numerator is the same for all three; the denominator is the resistor opposite the one you want.</p>
    <div class="formula">
      <span class="lbl">WYE → DELTA</span>
      <div class="fx">R_a = (R₁R₂ + R₂R₃ + R₃R₁)/R₁</div>
      <div class="legend"><span>R_b = (…)/R₂</span><span>R_c = (…)/R₃</span></div>
    </div>
    <div class="ar">R_a = (R₁R₂ + R₂R₃ + R₃R₁)/R₁، و R_b و R_c بنفس البسط ومقام R₂ و R₃. و R_a قصاد R₁.</div>
  </div>
  <div class="card cyan">
    <h3>Delta → wye <span class="g">دلتا لواي</span></h3>
    <p>The other direction: the denominator is the sum of all three, and the numerator is the product of the two adjacent resistors.</p>
    <div class="formula">
      <span class="lbl">DELTA → WYE</span>
      <div class="fx">R₁ = R_bR_c/(R_a + R_b + R_c)</div>
      <div class="legend"><span>R₂ = R_cR_a/Σ</span><span>R₃ = R_aR_b/Σ</span></div>
    </div>
    <div class="ar">R₁ = R_bR_c/(R_a + R_b + R_c)، والمقام مجموع التلاتة، والبسط ضرب المجاورتين.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">🔁</span><div>In the wye→delta form the numerator is fixed for all three: the sum of the products of every pair. Only the denominator changes. Memorise that and you will not get it wrong.
      <div class="ar">البسط ثابت في التلاتة: مجموع حواصل ضرب كل زوج، واللي بيتغير هو المقام بس. لو حفظت دي مش هتغلط.</div>
    </div></div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The three terminals a, b and c are the same in both shapes. In the triangle (Δ) every resistor sits between two terminals; in the star (Y) the three resistors meet at a shared point n. The conversion leaves the network identical from the outside: only the inside changes.</p>
    <div class="ar">نفس التلات أطراف a و b و c. في المثلث كل مقاومة بين طرفين، وفي النجمة التلاتة بتقابل في نقطة مشتركة n. والتحويل بيخلّي الشبكة من برّه زي ما هي بالظبط.</div>
  </div>
</div>
`;

/* ================= LECTURE 8 · 10 · l8-summary ================= */
window.STUDY_EN[8]["l8-summary"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Half a page, and it covers the whole lecture.</p></div>
  <div class="ar">خلاصة في نص صفحة.</div>
</div>

<div class="grid">
  <div class="card"><h3>The basic rule <span class="g">القاعدة الأساسية</span></h3>
    <p>A voltage source fixes a voltage difference and does not give you its current. So we do without that current instead of calculating it.</p>
    <div class="ar">مصدر الجهد بيثبّت فرق جهد، ومش بيدي تيار. عشان كده بنستغنى عن تياره بدل ما نحسبه.</div></div>

  <div class="card"><h3>Case 1 <span class="g">الحالة ١</span></h3>
    <p>A source between ground and a node means that node's voltage equals the source value, watching the polarity of the terminal.</p>
    <div class="ar">مصدر بين الأرضي وعقدة يعني جهد العقدة = قيمة المصدر، مع مراعاة إشارة القطب.</div></div>

  <div class="card"><h3>Case 2 <span class="g">الحالة ٢</span></h3>
    <p>A source between two non-reference nodes means a supernode: the two nodes plus the source as one node.</p>
    <div class="ar">مصدر بين عقدتين غير مرجعيتين يعني سوبرنودي: العقدتين + المصدر كأنهم عقدة واحدة.</div></div>

  <div class="card"><h3>Supernode properties <span class="g">خصائصه</span></h3>
    <p>It gives a constraint equation, it has no voltage of its own, and it needs KCL and KVL together.</p>
    <div class="ar">بيدي معادلة قيد، ومالوش جهد خاص بيه، ومحتاج KCL و KVL مع بعض.</div></div>

  <div class="card"><h3>The solution steps <span class="g">خطوات الحل</span></h3>
    <p>KCL on the supernode boundary plus KVL around the source: two equations per supernode.</p>
    <div class="ar">KCL على حدود السوبرنودي + KVL حوالين المصدر: معادلتين لكل سوبرنودي.</div></div>

  <div class="card"><h3>Wye ↔ delta <span class="g">التحويل</span></h3>
    <p>Y→Δ: <span class="mth">R_a = (R₁R₂ + R₂R₃ + R₃R₁)/R₁</span>. Δ→Y: <span class="mth">R₁ = R_bR_c/(R_a+R_b+R_c)</span>. Balanced: <span class="mth">R_Δ = 3R_Y</span>.</p>
    <div class="ar">Y→Δ: البسط ثابت والمقام المقاومة القصاد. Δ→Y: المقام مجموع التلاتة والبسط ضرب المجاورتين. والمتوازن: R_Δ = 3R_Y.</div></div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">✅</span><div>Fastest revision before the exam: write the constraint equation first, then KCL on the supernode, then substitute. That order prevents most of the mistakes.
      <div class="ar">أسرع مراجعة قبل الامتحان: اكتب معادلة القيد الأول، وبعدها KCL على السوبرنودي، وبعدها عوّض. الترتيب ده بيمنع معظم الأخطاء.</div>
    </div></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[8]["l8-wye"] = "Wye ↔ delta conversion";
window.STUDY_EN_TITLES[8]["l8-summary"] = "Lecture recap in half a page";

/* ================= LECTURE 8 · 05 · l8-worked ================= */
window.STUDY_EN[8]["l8-worked"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The slide puts the same circuit on screen twice, once in each case. We carry the solution through to the numbers, because this is the clearest exercise showing that the two cases are not rivals: they work together on one circuit.</p>
  </div>
  <div class="ar">السلايد بتعرض نفس الدائرة في الحالتين. تعال نكمّل الحل بالخطوات لحد الأرقام، وده أوضح تمرين على إن الاتنين مش أعداء: بيشتغلوا مع بعض.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="Supernode across a 5 V source"><rect x="0" y="0" width="720" height="340" fill="#080e15"/><path d="M110 90 L304 90" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M356 90 L620 90" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M110 90 L110 187" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M110 221 L110 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M620 90 L620 186" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M620 238 L620 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M110 250 L620 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M110 150 L224 150" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M276 150 L483 150" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M517 150 L620 150" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M390 150 L390 186" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M390 238 L390 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M304 90 L308.333 79 L317 101 L325.667 79 L334.333 101 L343 79 L351.667 101 L356 90" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/><text x="330" y="60" fill="#fbbf24" font-size="15" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">4 Ω</text><path d="M224 150 L228.333 139 L237 161 L245.667 139 L254.333 161 L263 139 L271.667 161 L276 150" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/><text x="250" y="120" fill="#fbbf24" font-size="15" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">2 Ω</text><path d="M390 186 L379 190.333 L401 199 L379 207.667 L401 216.333 L379 225 L401 233.667 L390 238" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/><text x="424" y="217" fill="#fbbf24" font-size="15" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">8 Ω</text><path d="M620 186 L609 190.333 L631 199 L609 207.667 L631 216.333 L609 225 L631 233.667 L620 238" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/><text x="654" y="217" fill="#fbbf24" font-size="15" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">6 Ω</text><circle cx="110" cy="204" r="17" fill="#080e15" stroke="#60a5fa" stroke-width="3"/><text x="110" y="200" fill="#60a5fa" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">+</text><text x="110" y="216" fill="#60a5fa" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">−</text><text x="74" y="210" fill="#60a5fa" font-size="15" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif">10 V</text><circle cx="500" cy="150" r="17" fill="#080e15" stroke="#60a5fa" stroke-width="3"/><text x="500" y="146" fill="#60a5fa" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">+</text><text x="500" y="162" fill="#60a5fa" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">−</text><text x="500" y="124" fill="#60a5fa" font-size="15" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">5 V</text><circle cx="110" cy="150" r="4" fill="#2dd4bf"/><text x="98" y="138" fill="#2dd4bf" font-size="14.5" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif">v₁</text><circle cx="390" cy="150" r="4" fill="#2dd4bf"/><text x="378" y="136" fill="#2dd4bf" font-size="14.5" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif">v₂</text><circle cx="620" cy="150" r="4" fill="#2dd4bf"/><text x="608" y="136" fill="#2dd4bf" font-size="14.5" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif">v₃</text><path d="M150 126 L196 126 M186 131 L196 126 L186 121" stroke="#2dd4bf" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="173" y="116" fill="#2dd4bf" font-size="14.5" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">i₁</text><path d="M416 178 L416 204 M411 194 L416 204 L421 194" stroke="#2dd4bf" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="440" y="196" fill="#2dd4bf" font-size="14.5" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">i₂</text><path d="M648 214 L648 240 M643 230 L648 240 L653 230" stroke="#2dd4bf" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="672" y="232" fill="#2dd4bf" font-size="14.5" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">i₃</text><path d="M430 90 L476 90 M466 95 L476 90 L466 85" stroke="#2dd4bf" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="453" y="76" fill="#2dd4bf" font-size="14.5" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">i₄</text><rect x="366" y="96" width="284" height="74" rx="16" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="7 6"/><text x="508" y="188" fill="#f87171" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">Supernode</text><path d="M250 250 V262 M236 262 H264 M241 268 H259 M246 274 H254" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg></div>
  <figcaption>The full circuit: v₁ is known from the 10 V source (CASE 1), while v₂ and v₃ are tied together by the 5 V source (CASE 2). The currents i₁…i₄ are the ones we use to write KCL on the supernode.
    <div class="ar">الدائرة كاملة: v₁ معروفة من مصدر الـ ١٠ فولت (CASE 1)، وv₂ و v₃ مربوطين بمصدر الـ ٥ فولت (CASE 2). التيارات i₁…i₄ هي اللي بندخل بيها KCL على السوبرنودي.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">Note: a source between ground and a node hands you a voltage; a source between two nodes hands you a constraint equation.</span></div>
</figure>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Worked example</span><h4>Find the node voltages v₁, v₂, v₃</h4></div>
  <div class="ex-body">
    <div class="q">Required: the three node voltages of the circuit above. Resistors: 2 Ω, 4 Ω, 8 Ω and 6 Ω. Sources: 10 V and 5 V.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Start with the first case: the 10 V source sits between node v₁ and ground, with its positive terminal at the node.
        <span class="why">That is CASE 1 word for word: the node voltage is known at once, with no calculation. The sign is positive because the positive terminal is at v₁.</span>
        <div class="ar">نبدأ بالحالة الأولى: مصدر الـ ١٠ فولت واصل بين العقدة v₁ والأرضي، وقطبه الموجب عند العقدة. ده CASE 1 بالحرف: جهد العقدة بيبقى معروف على طول من غير أي حساب.</div></div></div>
      <div class="step"><span class="k">2</span><div>So <span class="mth">v₁ = 10 V</span>, and the two remaining unknowns are v₂ and v₃.
        <span class="why">We cut the unknowns from three to two without writing a single equation. That is the payoff of CASE 1.</span>
        <div class="ar">إذن v₁ = ١٠ فولت، والمجهولان الباقيان هما v₂ و v₃. قللنا المجاهيل من ٣ لـ ٢ من غير معادلة واحدة.</div></div></div>
      <div class="step"><span class="k">3</span><div>The 5 V source sits between v₂ and v₃, and neither of them is the reference, so the two form a <span class="en">supernode</span><span class="g">سوبرنودي</span>, and the constraint equation comes from KVL: <span class="mth">v₂ − v₃ = 5</span>.
        <span class="why">KVL around a closed path through the source gives −v₂ + 5 + v₃ = 0. The difference between the two nodes is fixed at the source value, and the positive terminal is at v₂, so v₂ sits higher.</span>
        <div class="ar">مصدر الـ ٥ فولت واصل بين v₂ و v₃، والاتنين مش مرجعيتين، إذن هما سوبرنودي، ومعادلة القيد بتيجي من KVL: v₂ − v₃ = 5.</div></div></div>
      <div class="step"><span class="k">4</span><div>Write KCL on the supernode: currents in equal currents out, so <span class="mth">i₁ + i₄ = i₂ + i₃</span>.
        <span class="why">We do not write the current inside the source between v₂ and v₃: it enters from one side and leaves from the other, so it cancels itself out of the supernode equation.</span>
        <div class="ar">نكتب KCL على السوبرنودي: التيارات الداخلة = الخارجة، يعني i₁ + i₄ = i₂ + i₃. التيار اللي جوه المصدر مش بنكتبه لأنه بيلغي نفسه.</div></div></div>
      <div class="step"><span class="k">5</span><div>Express every current with Ohm's law in the node voltages: <span class="mth">i₁ = (v₁ − v₂)/2</span>, <span class="mth">i₄ = (v₁ − v₃)/4</span>, <span class="mth">i₂ = v₂/8</span>, <span class="mth">i₃ = v₃/6</span>.
        <span class="why">Each current is the voltage across the resistor divided by the resistance. The direction drawn in the figure is what fixes the sign of the numerator.</span>
        <div class="ar">كل تيار = فرق الجهد بين طرفي المقاومة ÷ المقاومة. الاتجاه اللي في الشكل هو اللي بيحدد إشارة البسط.</div></div></div>
      <div class="step"><span class="k">6</span><div>Substitute <span class="mth">v₁ = 10</span> into the equation: <span class="mth">(10 − v₂)/2 + (10 − v₃)/4 = v₂/8 + v₃/6</span>.
        <span class="why">We plug in the unknown we already know and leave the resistances where they are in the denominators.</span>
        <div class="ar">نعوّض v₁ = ١٠ في المعادلة، والمقاومات تفضل في المقامات زي ما هي.</div></div></div>
      <div class="step"><span class="k">7</span><div>Multiply both sides by 24 (the smallest common multiple of 2, 4, 8 and 6): <span class="mth">120 − 12v₂ + 60 − 6v₃ = 3v₂ + 4v₃</span> ⟹ <span class="mth">15v₂ + 10v₃ = 180</span>.
        <span class="why">Multiplying by the common multiple clears every fraction; after that you collect the v₂ coefficients together and the v₃ coefficients together.</span>
        <div class="ar">نضرب الطرفين في ٢٤: 120 − 12v₂ + 60 − 6v₃ = 3v₂ + 4v₃ ⟹ 15v₂ + 10v₃ = 180. الضرب في المضاعف المشترك بيشيل الكسور كلها.</div></div></div>
      <div class="step"><span class="k">8</span><div>From the constraint, <span class="mth">v₂ = v₃ + 5</span>. Substitute: <span class="mth">15(v₃ + 5) + 10v₃ = 180</span> ⟹ <span class="mth">25v₃ = 105</span> ⟹ <b>v₃ = 4.2 V</b> and <b>v₂ = 9.2 V</b>.
        <span class="why">Two equations in two unknowns, solved by substitution. Decimal answers are perfectly normal; they do not have to come out as whole numbers.</span>
        <div class="ar">من معادلة القيد: v₂ = v₃ + 5. نعوّض: 15(v₃ + 5) + 10v₃ = 180 ⟹ 25v₃ = 105 ⟹ v₃ = 4.2 فولت و v₂ = 9.2 فولت.</div></div></div>
      <div class="step"><span class="k">9</span><div>Quick check: <span class="mth">i₁ = (10 − 9.2)/2 = 0.4 A</span>, <span class="mth">i₄ = (10 − 4.2)/4 = 1.45 A</span>, <span class="mth">i₂ = 9.2/8 = 1.15 A</span>, <span class="mth">i₃ = 4.2/6 = 0.7 A</span>. In: 0.4 + 1.45 = 1.85. Out: 1.15 + 0.7 = 1.85.
        <span class="why">This check is the most important step: if what goes in does not equal what comes out, there is a sign or arithmetic mistake somewhere.</span>
        <div class="ar">تحقق سريع: الداخل ٠٫٤ + ١٫٤٥ = ١٫٨٥ = الخارج ١٫١٥ + ٠٫٧. التحقق ده أهم خطوة: لو مش متساوي يبقى في غلطة إشارة أو حساب.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> v₁ = 10 V · v₂ = 9.2 V · v₃ = 4.2 V, and the currents balance at 1.85 A in and 1.85 A out ✓
      <div class="ar">الخلاصة: v₁ = ١٠ · v₂ = ٩٫٢ · v₃ = ٤٫٢ فولت، والتيارات متوازنة ١٫٨٥ داخل = ١٫٨٥ خارج ✓</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 8 · 06 · l8-ex3 ================= */
window.STUDY_EN[8]["l8-ex3"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>This is the example the slide worked out. The new idea in it: a resistor sitting between the same two nodes ends up <b>inside</b> the supernode, and its current never appears in KCL.</p>
  </div>
  <div class="ar">ده المثال اللي السلايد حلاّه. الفكرة الجديدة فيه: المقاومة اللي بين نفس العقدتين بتبقى جوه السوبرنودي، وتيارها مش بيدخل في KCL.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="Supernode example"><rect x="0" y="0" width="720" height="340" fill="#080e15"/><path d="M150 90 L334 90" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M386 90 L570 90" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M150 90 L150 153" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M150 187 L150 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M570 90 L570 153" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M570 187 L570 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M150 250 L570 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M250 90 L250 196" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M250 248 L250 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M470 90 L470 196" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M470 248 L470 250" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M250 150 L343 150" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M377 150 L470 150" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M334 90 L338.333 79 L347 101 L355.667 79 L364.333 101 L373 79 L381.667 101 L386 90" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/><text x="360" y="43" fill="#fbbf24" font-size="15" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">10 Ω</text><path d="M250 196 L239 200.333 L261 209 L239 217.667 L261 226.333 L239 235 L261 243.667 L250 248" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/><text x="216" y="227" fill="#fbbf24" font-size="15" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif">2 Ω</text><path d="M470 196 L459 200.333 L481 209 L459 217.667 L481 226.333 L459 235 L481 243.667 L470 248" stroke="#fbbf24" stroke-width="3.5" fill="none" stroke-linejoin="round"/><text x="504" y="227" fill="#fbbf24" font-size="15" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">4 Ω</text><circle cx="360" cy="150" r="17" fill="#080e15" stroke="#60a5fa" stroke-width="3"/><text x="360" y="146" fill="#60a5fa" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">+</text><text x="360" y="162" fill="#60a5fa" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">−</text><text x="360" y="124" fill="#60a5fa" font-size="15" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">2 V</text><circle cx="150" cy="170" r="17" fill="#080e15" stroke="#60a5fa" stroke-width="3"/><path d="M150 179 L150 161 M145 167 L150 161 L155 167" stroke="#60a5fa" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="116" y="170" fill="#60a5fa" font-size="15" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif">2 A</text><circle cx="570" cy="170" r="17" fill="#080e15" stroke="#60a5fa" stroke-width="3"/><path d="M570 161 L570 179 M565 173 L570 179 L575 173" stroke="#60a5fa" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="604" y="170" fill="#60a5fa" font-size="15" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">7 A</text><circle cx="250" cy="150" r="4" fill="#2dd4bf"/><text x="238" y="138" fill="#2dd4bf" font-size="14.5" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif">v₁</text><circle cx="470" cy="150" r="4" fill="#2dd4bf"/><text x="482" y="138" fill="#2dd4bf" font-size="14.5" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">v₂</text><path d="M300 122 L330 122 M320 127 L330 122 L320 117" stroke="#2dd4bf" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="315" y="112" fill="#2dd4bf" font-size="14.5" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">i₁</text><path d="M470 176 L470 196 M465 186 L470 196 L475 186" stroke="#2dd4bf" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="496" y="190" fill="#2dd4bf" font-size="14.5" text-anchor="start" font-family="Segoe UI,system-ui,sans-serif">i₂</text><rect x="212" y="56" width="296" height="120" rx="16" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="7 6"/><text x="360" y="192" fill="#f87171" font-size="13" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif">Supernode</text><path d="M360 250 V262 M346 262 H374 M351 268 H369 M356 274 H364" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg></div>
  <figcaption>Example 3 circuit: a 2 A source enters at v₁, a 7 A source leaves at v₂. The 2 V source and the 10 Ω resistor both sit between v₁ and v₂, so both of them are inside the supernode.
    <div class="ar">دائرة مثال ٣: مصدر تيار ٢ A داخل عند v₁، ومصدر ٧ A خارج عند v₂. مصدر الـ ٢ V ومقاومة الـ ١٠ Ω الاتنين بين v₁ و v₂، فبيبقوا جوه السوبرنودي.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">The 10 Ω is inside the supernode · its current cancels</span></div>
</figure>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 3</span><h4>Find the node voltages</h4></div>
  <div class="ex-body">
    <div class="q">The circuit has: a 2 A current source feeding v₁, a 7 A source drawing from v₂, a 2 V voltage source between v₁ and v₂, a 10 Ω resistor also between v₁ and v₂, 2 Ω from v₁ to ground and 4 Ω from v₂ to ground.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>The supernode covers both nodes v₁ and v₂ plus the 2 V source plus the 10 Ω resistor, because both of those sit between the same two nodes.
        <span class="why">Any element whose two terminals lie inside the supernode carries an internal current that cancels. That is why the 10 Ω never shows up in KCL; it shows up only in KVL.</span>
        <div class="ar">السوبرنودي بيشمل العقدتين + مصدر الـ ٢ V + مقاومة الـ ١٠ Ω، لأن الاتنين واصلين بين نفس العقدتين. أي عنصر طرفيه جوه السوبرنودي تياره بيلغي نفسه.</div></div></div>
      <div class="step"><span class="k">2</span><div>KCL on the supernode: 2 A in, 7 A out, and the currents i₁ and i₂ leaving through the 2 Ω and the 4 Ω ⟹ <span class="mth">2 = i₁ + i₂ + 7</span>.
        <span class="why">The shape of the equation: everything entering equals everything leaving. Note that i₁ and i₂ are the currents of the boundary resistors only.</span>
        <div class="ar">KCL على السوبرنودي: ٢ A داخل، و٧ A خارج، والتيارات i₁ و i₂ خارجين من خلال ٢ Ω و ٤ Ω ⟹ 2 = i₁ + i₂ + 7.</div></div></div>
      <div class="step"><span class="k">3</span><div>Express i₁ and i₂ in the node voltages: <span class="mth">i₁ = (v₁ − 0)/2</span> and <span class="mth">i₂ = (v₂ − 0)/4</span>.
        <span class="why">The other terminal of both resistors is tied to ground, so the voltage there is zero. And since the currents leave the supernode towards ground, the numerator is the node voltage minus zero.</span>
        <div class="ar">الطرف التاني للمقاومتين واصل بالأرضي، فالجهد عنده صفر. والتيارات خارجة ناحية الأرضي، فالبسط = جهد العقدة ناقص صفر.</div></div></div>
      <div class="step"><span class="k">4</span><div>Substitute: <span class="mth">2 = v₁/2 + v₂/4 + 7</span>. Multiply by 4: <span class="mth">8 = 2v₁ + v₂ + 28</span> ⟹ <span class="mth">2v₁ + v₂ = −20</span> ⟹ <span class="mth">v₂ = −20 − 2v₁</span>.
        <span class="why">This equation alone holds two unknowns, so it is not enough. We need the constraint equation from KVL.</span>
        <div class="ar">التعويض: 2 = v₁/2 + v₂/4 + 7. نضرب في ٤ ⟹ 2v₁ + v₂ = −20. المعادلة دي لوحدها فيها مجهولين، فمحتاجين معادلة القيد من KVL.</div></div></div>
      <div class="step"><span class="k">5</span><div>KVL on the supernode: walk from v₁ to v₂ through the 2 V source ⟹ <span class="mth">−v₁ − 2 + v₂ = 0</span> ⟹ <span class="mth">v₂ = v₁ + 2</span>.
        <span class="why">Source polarity: the positive terminal faces v₂, so climbing from v₁ to v₂ gains 2 V. The 2 carries a negative sign in the equation because we walked against the rise.</span>
        <div class="ar">KVL على السوبرنودي: نلف من v₁ لـ v₂ عبر مصدر الـ ٢ V ⟹ −v₁ − 2 + v₂ = 0 ⟹ v₂ = v₁ + 2.</div></div></div>
      <div class="step"><span class="k">6</span><div>Set the two equations equal: <span class="mth">v₁ + 2 = −20 − 2v₁</span> ⟹ <span class="mth">3v₁ = −22</span> ⟹ <b>v₁ = −7.333 V</b>.
        <span class="why">The constraint tells you how the two nodes relate, so you feed it into the KCL equation and turn that into an equation in one unknown.</span>
        <div class="ar">نساوي المعادلتين: v₁ + 2 = −20 − 2v₁ ⟹ 3v₁ = −22 ⟹ v₁ = −7.333 فولت. معادلة القيد بتحوّل KCL لمعادلة في مجهول واحد.</div></div></div>
      <div class="step"><span class="k">7</span><div>And from it <b>v₂ = v₁ + 2 = −5.333 V</b>.
        <span class="why">Substitute the value you just found back into the constraint equation to get the second node.</span>
        <div class="ar">ومنها v₂ = v₁ + 2 = −5.333 فولت. نعوّض القيمة في معادلة القيد عشان نجيب العقدة التانية.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> v₁ = −7.333 V · v₂ = −5.333 V. Both are negative because the 7 A source draws more current than the 2 A source feeds in.
      <div class="ar">الخلاصة: v₁ = −٧٫٣٣٣ و v₂ = −٥٫٣٣٣ فولت. الإشارتين سالبتين لأن مصدر الـ ٧ A ساحب تيار أكبر من اللي داخل.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 8 · 07 · l8-ex4 ================= */
window.STUDY_EN[8]["l8-ex4"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The hardest exercise in the lecture: four nodes, two voltage sources each sitting between non-reference nodes, and one of them <b>dependent</b> — its value depends on a voltage elsewhere in the circuit. The slide poses the problem and asks for the solution.</p>
  </div>
  <div class="ar">ده أصعب تمرين في المحاضرة: أربع عقد، مصدرين جهد بين عقد غير مرجعية، وواحد منهم تابع قيمته بتعتمد على جهد في الدائرة.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 380" role="img" aria-label="دائرة مثال ٤ بأربع عقد ومصدر تابع ٣vx"><rect x="0" y="0" width="720" height="380" fill="#080e15"/><defs><marker id="L8s5-arw84" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><path d="M 150.0 100.0 L 300.0 100.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 400.0 100.0 L 640.0 100.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 150.0 100.0 L 150.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 640.0 100.0 L 640.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 150.0 200.0 L 225.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 255.0 200.0 L 330.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 330.0 200.0 L 375.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 435.0 200.0 L 480.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 480.0 200.0 L 540.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 580.0 200.0 L 640.0 200.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 150.0 200.0 L 150.0 270.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 150.0 315.0 L 150.0 340.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 330.0 200.0 L 330.0 240.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 330.0 290.0 L 330.0 340.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 480.0 200.0 L 480.0 270.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 480.0 315.0 L 480.0 340.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 640.0 200.0 L 640.0 270.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 640.0 315.0 L 640.0 340.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 150.0 340.0 L 640.0 340.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><line x1="395" y1="340" x2="395" y2="354" stroke="#3f5568" stroke-width="3"/><line x1="380" y1="354" x2="410" y2="354" stroke="#3f5568" stroke-width="3"/><line x1="386" y1="360" x2="404" y2="360" stroke="#3f5568" stroke-width="3"/><line x1="392" y1="366" x2="398" y2="366" stroke="#3f5568" stroke-width="3"/><path d="M 300.0 100.0 L 308.3 87.0 L 325.0 113.0 L 341.7 87.0 L 358.3 113.0 L 375.0 87.0 L 391.7 113.0 L 400.0 100.0" stroke="#fbbf24" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="350" y="76" fill="#fbbf24" font-size="13" text-anchor="middle" font-weight="400">3 Ω</text><text x="294" y="128" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">+</text><text x="394" y="128" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">−</text><text x="350" y="128" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">v_x</text><circle cx="240" cy="200" r="15" fill="#0d1620" stroke="#60a5fa" stroke-width="2.5"/><text x="233" y="205" fill="#60a5fa" font-size="14" text-anchor="middle" font-weight="400">+</text><text x="247" y="205" fill="#60a5fa" font-size="14" text-anchor="middle" font-weight="400">−</text><text x="240" y="150" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">20 V</text><path d="M 375.0 200.0 L 380.0 187.0 L 390.0 213.0 L 400.0 187.0 L 410.0 213.0 L 420.0 187.0 L 430.0 213.0 L 435.0 200.0" stroke="#fbbf24" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="405" y="170" fill="#fbbf24" font-size="13" text-anchor="middle" font-weight="400">6 Ω</text><polygon points="541,200 560,186.32 579,200 560,213.68" fill="#0d1620" stroke="#fbbf24" stroke-width="2.5"/><text x="552" y="205" fill="#fbbf24" font-size="13" text-anchor="middle" font-weight="400">+</text><text x="568" y="205" fill="#fbbf24" font-size="13" text-anchor="middle" font-weight="400">−</text><text x="560" y="150" fill="#fbbf24" font-size="12.5" text-anchor="middle" font-weight="400">3v_x</text><path d="M 150.0 270.0 L 137.0 273.7 L 163.0 281.0 L 137.0 288.3 L 163.0 295.7 L 137.0 303.0 L 163.0 310.3 L 150.0 314.0" stroke="#fbbf24" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="122" y="296" fill="#fbbf24" font-size="13" text-anchor="end" font-weight="400">2 Ω</text><circle cx="330" cy="265" r="15" fill="#0d1620" stroke="#fbbf24" stroke-width="2.5"/><path d="M330 256 L325 272 L335 272 Z" fill="#fbbf24"/><text x="306" y="300" fill="#fbbf24" font-size="12.5" text-anchor="end" font-weight="400">10 A</text><path d="M 480.0 270.0 L 467.0 273.7 L 493.0 281.0 L 467.0 288.3 L 493.0 295.7 L 467.0 303.0 L 493.0 310.3 L 480.0 314.0" stroke="#fbbf24" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="508" y="296" fill="#fbbf24" font-size="13" text-anchor="start" font-weight="400">4 Ω</text><path d="M 640.0 270.0 L 627.0 273.7 L 653.0 281.0 L 627.0 288.3 L 653.0 295.7 L 627.0 303.0 L 653.0 310.3 L 640.0 314.0" stroke="#fbbf24" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="668" y="296" fill="#fbbf24" font-size="13" text-anchor="start" font-weight="400">1 Ω</text><circle cx="150" cy="200" r="4" fill="#2dd4bf"/><text x="138" y="172" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">1</text><circle cx="330" cy="200" r="4" fill="#2dd4bf"/><text x="330" y="172" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">2</text><circle cx="480" cy="200" r="4" fill="#2dd4bf"/><text x="480" y="172" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">3</text><circle cx="640" cy="200" r="4" fill="#2dd4bf"/><text x="654" y="172" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">4</text><ellipse cx="240" cy="190" rx="125" ry="22" fill="none" stroke="#f87171" stroke-width="1.6" stroke-dasharray="6 6"/><ellipse cx="560" cy="190" rx="110" ry="22" fill="none" stroke="#f87171" stroke-width="1.6" stroke-dasharray="6 6"/><text x="240" y="238" fill="#f87171" font-size="11.5" text-anchor="middle" font-weight="400">supernode 1-2</text><text x="560" y="238" fill="#f87171" font-size="11.5" text-anchor="middle" font-weight="400">supernode 3-4</text></svg></div>
  <figcaption>Example 4 circuit: nodes 1 and 2 are joined by a 20 V source, nodes 3 and 4 by the dependent source 3v_x. And v_x is itself the voltage across the 3 Ω resistor between node 1 and node 4, so the dependent source is driven by a voltage difference between two other nodes.
    <div class="ar">دائرة مثال ٤: العقدة ١ و ٢ بينهم مصدر ٢٠ فولت، والعقدة ٣ و ٤ بينهم مصدر تابع 3v_x. و v_x نفسها جهد مقاومة الـ ٣ Ω اللي بين العقدة ١ والعقدة ٤.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">Two voltage sources between non-reference nodes = two supernodes · plus the defining equation for v_x</span></div>
</figure>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Example 4</span><h4>Find the four node voltages</h4></div>
  <div class="ex-body">
    <div class="q">Four nodes and two sources: 20 V between node 1 and node 2 (positive at 1), and the dependent source 3v_x between node 3 and node 4 (positive at 3). Resistors: 2 Ω, 3 Ω, 6 Ω, 4 Ω and 1 Ω, and a 10 A current source entering at node 2.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>First count the nodes and see which one is the reference. The bottom node is ground, so four nodes stay non-reference: 1, 2, 3 and 4.
        <span class="why">Before any equation, draw and label. Every voltage source sitting between two non-reference nodes becomes a supernode.</span>
        <div class="ar">أول حاجة: نعدّ العقد ونشوف مين مرجعي. العقدة السفلية هي الأرضي، فباقي أربع عقد غير مرجعية. قبل أي معادلة، ارسم وسمّي.</div></div></div>
      <div class="step"><span class="k">2</span><div>The 20 V source between node 1 and node 2 ⟹ supernode number one, with the constraint <span class="mth">v₁ − v₂ = 20</span>.
        <span class="why">The positive terminal is at node 1, so its voltage is 20 V above node 2. This constraint saves you from writing the current through the source.</span>
        <div class="ar">المصدر ٢٠ V بين العقدة ١ و ٢ ⟹ سوبرنودي رقم ١، ومعادلة القيد v₁ − v₂ = 20.</div></div></div>
      <div class="step"><span class="k">3</span><div>The dependent source 3v_x between node 3 and node 4 ⟹ supernode number two, with the constraint <span class="mth">v₃ − v₄ = 3v_x</span>.
        <span class="why">Being dependent changes nothing about the method: it still fixes a voltage difference across its terminals, only the value depends on v_x.</span>
        <div class="ar">المصدر التابع 3v_x بين العقدة ٣ و ٤ ⟹ سوبرنودي رقم ٢، ومعادلة القيد v₃ − v₄ = 3v_x. كونه تابع مش بيغير الطريقة.</div></div></div>
      <div class="step"><span class="k">4</span><div>Write the definition of v_x from the circuit: v_x is the voltage across the 3 Ω resistor between node 1 and node 4, positive towards node 1 ⟹ <span class="mth">v_x = v₁ − v₄</span>.
        <span class="why">Without this defining equation the solution never closes: the dependent source has an unknown value until you express it in node voltages.</span>
        <div class="ar">تعريف v_x من الدائرة: v_x هو الجهد على مقاومة الـ ٣ Ω بين العقدة ١ والعقدة ٤، والموجب ناحية ١ ⟹ v_x = v₁ − v₄.</div></div></div>
      <div class="step"><span class="k">5</span><div>KCL at supernode 1-2 (sum leaving = zero): <span class="mth">v₁/2 + (v₁ − v₄)/3 + (v₂ − v₃)/6 − 10 = 0</span>.
        <span class="why">These terms are the elements on the boundary of the first supernode: 2 Ω to ground, 3 Ω to node 4, 6 Ω to node 3, and the 10 A source entering, so it takes a negative sign.</span>
        <div class="ar">KCL عند السوبرنودي ١-٢: v₁/2 + (v₁ − v₄)/3 + (v₂ − v₃)/6 − 10 = 0. الحدود دي هي العناصر على الحدود، ومصدر الـ ١٠ A داخل فبياخد إشارة سالبة.</div></div></div>
      <div class="step"><span class="k">6</span><div>KCL at supernode 3-4: <span class="mth">(v₃ − v₂)/6 + v₃/4 + v₄/1 + (v₄ − v₁)/3 = 0</span>.
        <span class="why">Same principle: every current leaving the boundary of the second supernode adds up to zero.</span>
        <div class="ar">KCL عند السوبرنودي ٣-٤: (v₃ − v₂)/6 + v₃/4 + v₄/1 + (v₄ − v₁)/3 = 0. كل التيارات الخارجة من الحدود مجموعها صفر.</div></div></div>
      <div class="step"><span class="k">7</span><div>Substitute <span class="mth">v₂ = v₁ − 20</span> and <span class="mth">v₃ = 3v₁ − 2v₄</span> into the first supernode equation. The fractions clear and the v₄ terms cancel ⟹ <span class="mth">3v₁ = 80</span> ⟹ <b>v₁ = 26.667 V</b>.
        <span class="why">Note how kind that is: v₄ vanished from the first equation, so v₁ came out on its own. That is not luck; it is because the dependent source was built on that very difference.</span>
        <div class="ar">نستبدل v₂ = v₁ − 20 و v₃ = 3v₁ − 2v₄ في معادلة السوبرنودي الأول، الكسور تتشال والحدود v₄ بتروح مع بعض ⟹ 3v₁ = 80 ⟹ v₁ = 26.667 فولت.</div></div></div>
      <div class="step"><span class="k">8</span><div>Substitute v₁ into the second supernode equation ⟹ <span class="mth">9v₁ + 6v₄ + 40 = 0</span> ⟹ <span class="mth">240 + 6v₄ + 40 = 0</span> ⟹ <b>v₄ = −46.667 V</b>.
        <span class="why">Once v₁ is known the second equation holds one unknown only, so it solves directly.</span>
        <div class="ar">نعوّض v₁ في معادلة السوبرنودي التاني ⟹ 9v₁ + 6v₄ + 40 = 0 ⟹ v₄ = −46.667 فولت.</div></div></div>
      <div class="step"><span class="k">9</span><div>Finish the rest: <b>v₂ = v₁ − 20 = 6.667 V</b> and <b>v₃ = 3v₁ − 2v₄ = 80 + 93.333 = 173.333 V</b>.
        <span class="why">Go back to the constraint equations; they are the easiest route to what is left once the two key voltages are known.</span>
        <div class="ar">ونكمّل الباقي: v₂ = v₁ − 20 = 6.667 فولت، و v₃ = 3v₁ − 2v₄ = 173.333 فولت. بنرجع لمعادلات القيد لأنها أسهل طريق للباقي.</div></div></div>
      <div class="step"><span class="k">10</span><div>Check: <span class="mth">3v_x = 3(v₁ − v₄) = 3(26.667 + 46.667) = 220 V</span>, and <span class="mth">v₃ − v₄ = 173.333 + 46.667 = 220 V</span> ✓.
        <span class="why">Checking the dependent source is the fastest test of all: if the two sides disagree there is a mistake in the substitution.</span>
        <div class="ar">تحقق: 3v_x = 3(v₁ − v₄) = 220 فولت، و v₃ − v₄ = 220 فولت ✓. التحقق من المصدر التابع أسرع فحص.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> v₁ = 26.67 V · v₂ = 6.67 V · v₃ = 173.33 V · v₄ = −46.67 V. The slide sets the problem without a solution; this one follows the steps above and is verified against the dependent-source equation.
      <div class="ar">الخلاصة: v₁ = ٢٦٫٦٧ · v₂ = ٦٫٦٧ · v₃ = ١٧٣٫٣٣ · v₄ = −٤٦٫٦٧ فولت. السلايد بتحط المسألة من غير حل؛ الحل ده مشتغل بالخطوات اللي فوق ومتحقَّق من معادلة المصدر التابع.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 8 · 09 · l8-bridge ================= */
window.STUDY_EN[8]["l8-bridge"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>This is the example that shows the conversion earning its keep in practice. A bridge network with no two resistors in series and none in parallel, where the only way in is a wye-delta conversion.</p>
  </div>
  <div class="ar">ده المثال اللي بيوريك التحويل بيشتغل إزاي على أرض الواقع. شبكة كوبري مش فيها أي مقاومتين على التوالي ولا على التوازي، والحل الوحيد هو تحويل واي-دلتا.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 360" role="img" aria-label="شبكة كوبري فيها ١٢٠ فولت ومقاومات ١٢٫٥ و١٥ و٥ و١٠ و٢٠ و٣٠ أوم"><rect x="0" y="0" width="720" height="360" fill="#080e15"/><defs><marker id="L8s7-arw85" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><path d="M 150.0 90.0 L 620.0 90.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 150.0 310.0 L 620.0 310.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 100.0 90.0 L 150.0 90.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 100.0 310.0 L 150.0 310.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 100.0 90.0 L 100.0 175.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 100.0 205.0 L 100.0 310.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><circle cx="100" cy="190" r="15" fill="#0d1620" stroke="#60a5fa" stroke-width="2.5"/><text x="100" y="186" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">+</text><text x="100" y="203" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">−</text><text x="74" y="194" fill="#60a5fa" font-size="12.5" text-anchor="end" font-weight="400">120 V</text><path d="M 280.0 90.0 L 280.0 140.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 280.0 190.0 L 280.0 240.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 280.0 310.0 L 280.0 290.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 280.0 140.0 L 267.0 144.2 L 293.0 152.5 L 267.0 160.8 L 293.0 169.2 L 267.0 177.5 L 293.0 185.8 L 280.0 190.0" stroke="#34d399" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="250" y="168" fill="#34d399" font-size="12.5" text-anchor="end" font-weight="400">12.5 Ω</text><path d="M 280.0 240.0 L 267.0 244.2 L 293.0 252.5 L 267.0 260.8 L 293.0 269.2 L 267.0 277.5 L 293.0 285.8 L 280.0 290.0" stroke="#34d399" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="250" y="268" fill="#34d399" font-size="12.5" text-anchor="end" font-weight="400">15 Ω</text><circle cx="280" cy="215" r="4" fill="#60a5fa"/><text x="262" y="238" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">c</text><path d="M 280.0 215.0 L 390.0 215.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 440.0 215.0 L 460.0 215.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 390.0 215.0 L 394.2 202.0 L 402.5 228.0 L 410.8 202.0 L 419.2 228.0 L 427.5 202.0 L 435.8 228.0 L 440.0 215.0" stroke="#fbbf24" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="415" y="196" fill="#fbbf24" font-size="12.5" text-anchor="middle" font-weight="400">5 Ω</text><path d="M 460.0 90.0 L 460.0 140.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 460.0 190.0 L 460.0 240.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 460.0 310.0 L 460.0 290.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 460.0 140.0 L 447.0 144.2 L 473.0 152.5 L 447.0 160.8 L 473.0 169.2 L 447.0 177.5 L 473.0 185.8 L 460.0 190.0" stroke="#34d399" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="490" y="168" fill="#34d399" font-size="12.5" text-anchor="start" font-weight="400">10 Ω</text><path d="M 460.0 240.0 L 447.0 244.2 L 473.0 252.5 L 447.0 260.8 L 473.0 269.2 L 447.0 277.5 L 473.0 285.8 L 460.0 290.0" stroke="#34d399" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="490" y="268" fill="#34d399" font-size="12.5" text-anchor="start" font-weight="400">20 Ω</text><circle cx="460" cy="215" r="4" fill="#60a5fa"/><text x="478" y="238" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">n</text><path d="M 620.0 90.0 L 620.0 160.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 620.0 240.0 L 620.0 310.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 620.0 160.0 L 607.0 166.7 L 633.0 180.0 L 607.0 193.3 L 633.0 206.7 L 607.0 220.0 L 633.0 233.3 L 620.0 240.0" stroke="#34d399" stroke-width="3.2" fill="none" stroke-linejoin="round"/><text x="652" y="204" fill="#34d399" font-size="12.5" text-anchor="start" font-weight="400">30 Ω</text><circle cx="150" cy="90" r="4" fill="#60a5fa"/><text x="140" y="74" fill="#60a5fa" font-size="14" text-anchor="middle" font-weight="400">a</text><circle cx="150" cy="310" r="4" fill="#60a5fa"/><text x="140" y="332" fill="#60a5fa" font-size="14" text-anchor="middle" font-weight="400">b</text><path d="M180 78 H230" stroke="#2dd4bf" stroke-width="2.4" marker-end="url(#L8s7-arw85)"/><text x="205" y="68" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">i</text></svg></div>
  <figcaption>The original network: node a is the whole top rail and node b the whole bottom rail. The 5 Ω, 10 Ω and 20 Ω resistors meet at the point n, so they form a star (Y). Converting them to a triangle leaves a network that is plain series and parallel.
    <div class="ar">الشبكة الأصلية: العقدة a هي الشريط العلوي كله، والعقدة b هي الشريط السفلي. المقاومات ٥ و ١٠ و ٢٠ بتقابل في النقطة n، يعني نجمة. التحويل هيحوّلهم مثلث، وبعدها الشبكة تبقى توالي وتوازي عادي.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">The star being converted: 5, 10 and 20 meeting at n</span></div>
</figure>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">The slide's example</span><h4>Obtain R_ab, then the current i</h4></div>
  <div class="ex-body">
    <div class="q">A 120 V source sits between a and b. Resistors: 12.5 Ω and 15 Ω on the left, 5 Ω in the middle, 10 Ω and 20 Ω on the right, and 30 Ω at the far right. Required: the equivalent resistance R_ab, then the total current i.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Try to reduce with series and parallel first: it does not work. The 5 Ω has terminals c and n, and each of the other two shares a node with two more resistors, so no pair is in series and none in parallel.
        <span class="why">This is exactly the bridge shape that calls for a wye-delta conversion. If you try to reduce it by eye you will get it wrong.</span>
        <div class="ar">نحاول نختصر بالتوالي/التوازي: مش هينفع. مفيش زوج على التوالي ولا على التوازي. ده بالظبط شكل الكوبري اللي بيتطلب فيه تحويل واي-دلتا.</div></div></div>
      <div class="step"><span class="k">2</span><div>Pick the star made of 5 Ω, 10 Ω and 20 Ω, since they all meet at the single point n, and label <span class="mth">R₁ = 10 Ω</span> (between a and n), <span class="mth">R₂ = 20 Ω</span> (between n and b) and <span class="mth">R₃ = 5 Ω</span> (between n and c).
        <span class="why">Any star works, but choosing the one whose numbers give clean results cuts down mistakes. Here we took the star on the right.</span>
        <div class="ar">نختار النجمة المكوّنة من ٥ و ١٠ و ٢٠ لأنها بتقابل في نقطة واحدة n: R₁ = 10 (بين a و n)، R₂ = 20 (بين n و b)، R₃ = 5 (بين n و c).</div></div></div>
      <div class="step"><span class="k">3</span><div>Compute the shared numerator: <span class="mth">R₁R₂ + R₂R₃ + R₃R₁ = 10×20 + 20×5 + 5×10 = 200 + 100 + 50 = 350</span>.
        <span class="why">This numerator repeats in all three equations. Work it out once and reuse it.</span>
        <div class="ar">البسط المشترك: 10×20 + 20×5 + 5×10 = 200 + 100 + 50 = 350. ده البسط اللي هيتكرر في التلات معادلات.</div></div></div>
      <div class="step"><span class="k">4</span><div>Convert wye to delta: <b>R_a = 350/10 = 35 Ω</b> (opposite R₁), <b>R_b = 350/20 = 17.5 Ω</b> (opposite R₂), <b>R_c = 350/5 = 70 Ω</b> (opposite R₃).
        <span class="why">The denominator is the resistor opposite the one you want. R_a pairs with the terminal where R₁ sat, and so on.</span>
        <div class="ar">نحوّل من واي لدلتا: R_a = 350/10 = 35، R_b = 350/20 = 17.5، R_c = 350/5 = 70. المقام هو المقاومة اللي قصاد المطلوبة.</div></div></div>
      <div class="step"><span class="k">5</span><div>After the conversion there are three parallel pairs: 12.5 ∥ 17.5, 15 ∥ 35, and 70 ∥ 30.
        <span class="why">The conversion reorganised the network: each new delta resistor now sits in parallel with the resistor on the same side of the original network.</span>
        <div class="ar">بعد التحويل بقى عندنا تلات مجموعات توازي: 12.5 ∥ 17.5 و 15 ∥ 35 و 70 ∥ 30.</div></div></div>
      <div class="step"><span class="k">6</span><div>Work out the parallel pairs: <b>70 ∥ 30 = (70×30)/(70+30) = 21 Ω</b>, <b>12.5 ∥ 17.5 = (12.5×17.5)/(12.5+17.5) = 7.292 Ω</b>, and <b>15 ∥ 35 = (15×35)/(15+35) = 10.5 Ω</b>.
        <span class="why">The parallel rule: product over sum. Two equal resistors give half of one.</span>
        <div class="ar">نحسب التوازيات: 70 ∥ 30 = 21، و 12.5 ∥ 17.5 = 7.292، و 15 ∥ 35 = 10.5. قانون التوازي: حاصل الضرب ÷ المجموع.</div></div></div>
      <div class="step"><span class="k">7</span><div>The 7.292 Ω and the 10.5 Ω branches are now in series: together <b>17.792 Ω</b>, and that combination is in parallel with the 21 Ω.
        <span class="why">The network has become one chain facing a single resistor, so series first and parallel after.</span>
        <div class="ar">الفرعين 7.292 و 10.5 بقوا على التوالي: مجموعهم 17.792، والمجموع ده على التوازي مع 21.</div></div></div>
      <div class="step"><span class="k">8</span><div><b>R_ab = (17.792 × 21)/(17.792 + 21) = 9.632 Ω</b>.
        <span class="why">That is the equivalent resistance of the whole network seen from a and b, which is what the source actually faces.</span>
        <div class="ar">R_ab = (17.792 × 21)/(17.792 + 21) = 9.632 أوم. دي المقاومة المكافئة للشبكة كلها من ناحية a و b.</div></div></div>
      <div class="step"><span class="k">9</span><div>Total current: <b>i = v_s / R_ab = 120 / 9.632 = 12.458 A</b>.
        <span class="why">Ohm's law at the level of the whole network: source voltage divided by the equivalent resistance it sees.</span>
        <div class="ar">التيار الكلي: i = 120 / 9.632 = 12.458 أمبير. قانون أوم على مستوى الشبكة كلها.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> R_ab = 9.632 Ω and i = 12.458 A. Nine lines of arithmetic, but the only real decision was which star to convert.
      <div class="ar">الخلاصة: R_ab = ٩٫٦٣٢ أوم و i = ١٢٫٤٥٨ أمبير. تسع خطوات حساب، لكن القرار الحقيقي الوحيد كان أي نجمة تتحوّل.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[8]["l8-worked"] = "Both cases on one circuit: a full worked example";
window.STUDY_EN_TITLES[8]["l8-ex3"] = "Example 3: a supernode with a source and a resistor inside it";
window.STUDY_EN_TITLES[8]["l8-ex4"] = "Example 4: two supernodes and a dependent source";
window.STUDY_EN_TITLES[8]["l8-bridge"] = "The big example: R_ab, then the current";

/* ================= LECTURE 9 · 01 · l9-map ================= */
window.STUDY_EN[9] = window.STUDY_EN[9] || {};

window.STUDY_EN[9]["l9-map"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>This lecture has two big branches: <b>the atom</b> (and the Bohr model), and <b>the materials used in electronics</b> (conductors, semiconductors, insulators).</p>
  </div>
  <div class="ar">المحاضرة ليها فرعين كبيرين: الذرة ونموذج بور، والمواد المستخدمة في الإلكترونيات: موصلات، وأشباه موصلات، وعوازل.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Branch one · the atom <span class="g">الذرة</span></h3>
    <p>Everything about the inside of the atom that decides how a material behaves electrically.</p>
    <ul>
      <li>The Bohr model <span class="g">نموذج بور</span></li>
      <li>Atomic number <span class="g">العدد الذري</span></li>
      <li>Energy levels <span class="g">مستويات الطاقة</span> and shells <span class="g">الأغلفة</span></li>
      <li>Valence electrons <span class="g">إلكترونات التكافؤ</span></li>
      <li>Ionization <span class="g">التأين</span></li>
    </ul>
    <div class="ar">الفرع الأول: نموذج بور، والعدد الذري، ومستويات الطاقة والأغلفة، وإلكترونات التكافؤ، والتأين.</div>
  </div>
  <div class="card amber">
    <h3>Branch two · materials <span class="g">المواد</span></h3>
    <p>The same atom, looked at from the outside: how the outer electrons decide whether a material conducts.</p>
    <ul>
      <li>Insulators <span class="g">العوازل</span></li>
      <li>Conductors <span class="g">الموصلات</span></li>
      <li>Semiconductors <span class="g">أشباه الموصلات</span></li>
      <li>Band gap <span class="g">فجوة الطاقة</span></li>
      <li>Silicon against copper, and silicon against germanium</li>
      <li>Covalent bonds <span class="g">الروابط التكافؤية</span></li>
    </ul>
    <div class="ar">الفرع التاني: العوازل والموصلات وأشباه الموصلات، وفجوة الطاقة، ومقارنة سيليكون/نحاس وسيليكون/جرمانيوم، والروابط التكافؤية.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🎯</span><div>The question the whole lecture answers: <b>why silicon, of all materials, is the material of electronics?</b> The answer starts at the number of electrons in the last shell and ends at the band gap.
      <div class="ar">السؤال اللي المحاضرة كلها بتجاوب عليه: ليه السيليكون بالذات هو مادة الإلكترونيات؟ الإجابة بتبدأ من عدد إلكترونات الغلاف الأخير وتنتهي بفجوة الطاقة.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 02 · l9-atom ================= */
window.STUDY_EN[9]["l9-atom"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Every material in the universe is built from atoms, and every atom is built from protons and electrons; most atoms also contain neutrons.</p>
  </div>
  <div class="ar">كل مادة في الكون مكوّنة من ذرات، وكل ذرة فيها بروتونات وإلكترونات، ومعظمها فيه نيوترونات كمان. الهيدروجين العادي (بروتيوم) مافيهوش نيوترون خالص.</div>
</div>

<div class="grid">
  <div class="card cyan">
    <h3>The three particles <span class="g">التلاتة</span></h3>
    <ul>
      <li>The <span class="en">electron</span><span class="g">إلكترون</span>: the basic particle of <b>negative</b> charge.</li>
      <li>The <span class="en">proton</span><span class="g">بروتون</span>: the positively charged particle, inside the nucleus.</li>
      <li>The <span class="en">neutron</span><span class="g">نيوترون</span>: a particle with <b>no charge</b>, also inside the nucleus.</li>
    </ul>
    <p class="muted">All matter is composed of atoms; all atoms contain protons and electrons, and most also contain neutrons. Ordinary hydrogen (protium) has no neutron at all.</p>
    <div class="ar">الإلكترون سالب، والبروتون موجب وفي النواة، والنيوترون بدون شحنة وفي النواة كمان.</div>
  </div>
  <div class="card">
    <h3>An atom is the smallest particle of the element <span class="g">أصغر جزيء للعنصر</span></h3>
    <p>An atom is the smallest piece of an element that <b>keeps the properties of that element</b>. Break it further and it is no longer the same material.</p>
    <p>Every element in the periodic table has a <b>different</b> atomic structure, and all the atoms of one element carry the same number of protons.</p>
    <div class="ar">الذرة أصغر جزء من العنصر بيحافظ على خصائصه، وكل عنصر ليه تركيب ذري مختلف، وكل ذرات العنصر الواحد ليها نفس عدد البروتونات.</div>
  </div>
  <div class="card violet">
    <h3>From "a small ball" to a nucleus <span class="g">تاريخ النموذج</span></h3>
    <p>At first the atom was believed to be a small, <span class="en">indivisible sphere</span><span class="g">كرة غير قابلة للتجزئة</span>.</p>
    <p>Then it turned out not to be one piece: there is a <span class="en">small dense nucleus</span><span class="g">نواة صغيرة كثيفة</span>, and the electrons travel around it at very large distances compared with the size of the nucleus.</p>
    <div class="ar">في الأول كانت الذرة كرة صغيرة مش قابلة للتجزئة، وبعدين اتضح إنها نواة صغيرة كثيفة والإلكترونات بتلف حواليها على مسافات كبيرة جدًا.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 03 · l9-bohr ================= */
window.STUDY_EN[9]["l9-bohr"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Bohr proposed that electrons travel around the nucleus in <b>different orbits</b>, the way the planets travel around the sun.</p>
  </div>
  <div class="ar">بور اقترح إن الإلكترونات بتلف حوالين النواة في مدارات مختلفة، زي ما الكواكب بتلف حوالين الشمس.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 420" role="img" aria-label="ذرة بمدارات وإلكترونات بتلف حوالين النواة"><rect x="0" y="0" width="720" height="420" fill="#080e15"/><circle cx="360" cy="190" r="22" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="195" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">+6</text><g><animateTransform attributeName="transform" type="rotate" from="0 360 190" to="360 360 190" dur="22s" repeatCount="indefinite"/><circle cx="360" cy="190" r="78" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/><circle cx="433.3" cy="216.7" r="5.5" fill="#f472b6"/><circle cx="286.7" cy="163.3" r="5.5" fill="#f472b6"/></g><g><animateTransform attributeName="transform" type="rotate" from="0 360 190" to="360 360 190" dur="28s" repeatCount="indefinite"/><circle cx="360" cy="190" r="132" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/><circle cx="426.0" cy="304.3" r="5.5" fill="#f472b6"/><circle cx="245.7" cy="256.0" r="5.5" fill="#f472b6"/><circle cx="294.0" cy="75.7" r="5.5" fill="#f472b6"/><circle cx="474.3" cy="124.0" r="5.5" fill="#f472b6"/></g><g><animateTransform attributeName="transform" type="rotate" from="0 360 190" to="360 360 190" dur="34s" repeatCount="indefinite"/><circle cx="360" cy="190" r="186" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/><circle cx="546.0" cy="190.0" r="5.5" fill="#f472b6"/><circle cx="453.0" cy="351.1" r="5.5" fill="#f472b6"/><circle cx="267.0" cy="351.1" r="5.5" fill="#f472b6"/><circle cx="174.0" cy="190.0" r="5.5" fill="#f472b6"/><circle cx="267.0" cy="28.9" r="5.5" fill="#f472b6"/><circle cx="453.0" cy="28.9" r="5.5" fill="#f472b6"/></g><text x="360" y="404" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">الدايرة البرتقالية = مدار/غلاف · النقطة الوردية = إلكترون</text></svg></div>
  <figcaption>The Bohr model: a nucleus in the middle (positive protons and neutral neutrons) with negative electrons travelling in orbits at different distances. Each orbit sits at a fixed distance from the nucleus, and the motion never stops.
    <div class="ar">نموذج بور: نواة في النص فيها بروتونات موجبة ونيوترونات بدون شحنة، وإلكترونات سالبة بتلف في مدارات على مسافات مختلفة، وكل مدار على مسافة ثابتة من النواة.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>

<div class="grid two">
  <div class="card blue">
    <h3>Planetary structure <span class="g">التركيب الكوكبي</span></h3>
    <p>In Bohr's classical model the atom has a <b>planetary</b> structure: a central nucleus surrounded by electrons travelling around it.</p>
    <ul>
      <li>The <span class="en">nucleus</span><span class="g">النواة</span> holds the positive protons and the neutral neutrons.</li>
      <li>The <span class="en">electrons</span><span class="g">الإلكترونات</span> are the basic particles of negative charge, and they travel in orbits.</li>
    </ul>
    <div class="callout"><span class="ic">🪐</span><div>The comparison with the planets helps you picture it, but it is not exact: an electron is not a little ball on one fixed track. It is an approximation that makes the arithmetic work.
      <div class="ar">التشبيه بالكواكب مفيد للفهم بس مش دقيق ١٠٠٪: الإلكترون مش كورة صغيرة بتلف في مسار محدد، ده نموذج تقريبي بيسهّل الحساب.</div>
    </div></div>
    <div class="ar">التركيب كوكبي: نواة مركزية فيها البروتونات الموجبة والنيوترونات المتعادلة، وإلكترونات سالبة بتلف حواليها في مدارات.</div>
  </div>
  <div class="card">
    <h3>Every element has its own number <span class="g">كل عنصر ليه بصمته</span></h3>
    <p>Each type of atom has a <b>certain number</b> of electrons and protons that sets it apart from the atoms of every other element. That number is the whole difference between iron, gold and silicon.</p>
    <p class="muted">Each type of atom has a certain number of electrons and protons that distinguishes it from the atoms of all other elements.</p>
    <div class="ar">كل نوع ذرة ليه عدد معيّن من الإلكترونات والبروتونات بيميّزه عن كل العناصر التانية، والعدد ده هو الفرق بين الحديد والدهب والسيليكون.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 04 · l9-atomic-number ================= */
window.STUDY_EN[9]["l9-atomic-number"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>One number identifies the element, and it is the same whether you count protons or electrons in the neutral atom.</p>
  </div>
  <div class="ar">رقم واحد بيميّز العنصر، وهو نفسه سواء عددت البروتونات أو الإلكترونات في الذرة المتعادلة.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Definition <span class="g">تعريفه</span></h3>
    <p>The <span class="en">atomic number</span><span class="g">العدد الذري</span> equals the <b>number of protons</b> in the nucleus, which also equals the <b>number of electrons</b> in an electrically neutral atom.</p>
    <div class="formula">
      <span class="lbl">ATOMIC NUMBER</span>
      <div class="fx">Z = protons = electrons (neutral)</div>
      <div class="legend"><span><i>Z</i> the atomic number</span><span><i>protons</i> inside the nucleus</span><span><i>electrons</i> in the neutral state</span></div>
    </div>
    <p>The elements of the periodic table are ordered <b>by atomic number</b>, which is why silicon is 14 and germanium is 32.</p>
    <div class="ar">العدد الذري بيساوي عدد البروتونات، وبيساوي كمان عدد الإلكترونات في الذرة المتعادلة، والجدول الدوري مرتّب بالعدد الذري: السيليكون ١٤ والجرمانيوم ٣٢.</div>
  </div>
  <div class="card amber">
    <h3>The neutral state <span class="g">الحالة المتعادلة</span></h3>
    <p>In their normal state, all atoms of a given element have the <b>same number</b> of electrons as protons: the positive charges cancel the negative ones, so the net charge of the atom is <b>zero</b>.</p>
    <div class="callout warn"><span class="ic">⚖️</span><div>"Neutral atom" does not mean there are no charges inside it. It means the <b>sum</b> is zero: the charges are there, separated, and in balance.
      <div class="ar">لما نقول الذرة متعادلة مش معناها مفيش شحنات جواها، معناها مجموعها صفر: الشحنات موجودة ومفصولة بس متوازنة.</div>
    </div></div>
    <p class="muted">In their normal state, all atoms of a given element have the same number of electrons as protons; the positive charges cancel the negative charges, and the atom has a net charge of zero.</p>
    <div class="ar">في الحالة الطبيعية كل ذرات العنصر ليها نفس عدد الإلكترونات والبروتونات، فالموجب بيلغي السالب والشحنة الكلية صفر.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 05 · l9-energy ================= */
window.STUDY_EN[9]["l9-energy"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>An electron is not free to orbit at any distance it likes: only certain distances are allowed, and each distance carries one definite amount of energy.</p>
  </div>
  <div class="ar">الإلكترون مش حر يلف في أي مسافة، مسموح له بمسافات معيّنة بس، وكل مسافة ليها طاقة معيّنة.</div>
</div>

<div class="grid">
  <div class="card">
    <h3>Certain distances only <span class="g">مسافات محددة</span></h3>
    <p>Electrons travel around the nucleus at <b>certain distances</b> from it, not at any distance at all, and each of those distances has one fixed energy value.</p>
    <div class="ar">الإلكترونات بتلف على مسافات معيّنة من النواة، مش أي مسافة، وكل مسافة ليها قيمة طاقة محددة.</div>
  </div>
  <div class="card blue">
    <h3>Further out means more energy <span class="g">الطاقة بتزيد بالبعد</span></h3>
    <p>Electrons close to the nucleus carry <b>less energy</b> than electrons in further orbits. The further out it sits, the more energy it has and the more loosely the nucleus holds it.</p>
    <div class="callout"><span class="ic">🧲</span><div>The reason is simple: the positive nucleus pulls on the negative electron. The near one feels the stronger pull, so it takes more energy to break it free.
      <div class="ar">السبب بسيط: النواة الموجبة بتشد الإلكترون السالب، والقريب بتحس بشد أقوى فمحتاجة طاقة أكبر عشان تفك نفسها.</div>
    </div></div>
    <div class="ar">الإلكترونات القريبة من النواة طاقتها أقل من اللي في مدارات أبعد، وكل ما بعدت طاقتها زادت وارتباطها بالنواة بقى أضعف.</div>
  </div>
  <div class="card violet">
    <h3>Discrete values <span class="g">قيم منفصلة</span></h3>
    <p>Inside the atomic structure only <b>discrete</b> values of electron energy exist: separate, distinct values, not a continuous range. That is why an electron <b>must</b> orbit at discrete distances from the nucleus.</p>
    <p class="muted">Only discrete values of electron energies exist within atomic structures.</p>
    <div class="ar">جوه التركيب الذري بتوجد قيم منفصلة من طاقة الإلكترون، يعني قيم متميزة مش متصلة، وعشان كده الإلكترون لازم يلف على مسافات منفصلة.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[9] = {
  "l9-map": "Where this lecture is going",
  "l9-atom": "The atom: the smallest thing that keeps the element's properties",
  "l9-bohr": "The Bohr model: an atom like a tiny solar system",
  "l9-atomic-number": "Atomic number",
  "l9-energy": "Energy levels: why only certain distances are allowed"
};

/* ================= LECTURE 9 · 06 · l9-shells ================= */
window.STUDY_EN[9]["l9-shells"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Orbits that sit close together in energy group into <span class="en">shells</span><span class="g">أغلفة</span>. Each shell has a fixed maximum number of electrons, and one equation gives it.</p>
  </div>
  <div class="ar">المدارات المتقاربة في الطاقة بتتجمّع في أغلفة، وكل غلاف ليه عدد إلكترونات أقصى ثابت، وبيتحسب بمعادلة واحدة.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>The rules <span class="g">قواعد الأغلفة</span></h3>
    <ul>
      <li>Each separate distance from the nucleus corresponds to one <b>energy level</b>.</li>
      <li>Those levels group into energy levels called <span class="en">shells</span><span class="g">أغلفة</span>.</li>
      <li>A single atom has a <b>fixed number</b> of shells.</li>
      <li>Each shell has a <b>fixed maximum</b> number of electrons.</li>
      <li>Shells are numbered 1, 2, 3… and shell 1 is the one nearest the nucleus.</li>
    </ul>
    <div class="ar">كل مسافة منفصلة بتقابل مستوى طاقة، والمدارات بتتجمّع في أغلفة، والذرة ليها عدد ثابت من الأغلفة، وكل غلاف ليه عدد أقصى ثابت، والغلاف ١ هو الأقرب للنواة.</div>
  </div>
  <div class="card amber">
    <h3>The equation <span class="g">المعادلة</span></h3>
    <p>The maximum number of electrons <span class="en">N_e</span> that a shell can hold is a fixed fact of nature, given by one equation:</p>
    <div class="formula">
      <span class="lbl">MAX ELECTRONS IN A SHELL</span>
      <div class="fx">N_e = 2n²</div>
      <div class="legend"><span><i>N_e</i> maximum electrons</span><span><i>n</i> the shell number (1, 2, 3…)</span></div>
    </div>
    <p>The maximum for shell n is <span class="mth">N_e = 2n²</span>, but the outermost shell never holds more than 8 electrons whatever its number. That is why silicon fills its third shell at 8, not 18.</p>
    <div class="tbl-wrap" style="margin-top:6px">
      <table>
        <thead><tr><th>Shell n</th><th>2n²</th><th>Max electrons</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>2×1²</td><td><b>2</b></td></tr>
          <tr><td>2</td><td>2×2²</td><td><b>8</b></td></tr>
          <tr><td>3</td><td>2×3²</td><td><b>18</b></td></tr>
          <tr><td>4</td><td>2×4²</td><td><b>32</b></td></tr>
        </tbody>
      </table>
    </div>
    <div class="ar">أقصى عدد إلكترونات في أي غلاف بيساوي ٢n تربيع: الغلاف الأول ٢، والتاني ٨، والتالت ١٨، والرابع ٣٢. لكن الغلاف الأخير (غلاف التكافؤ) مابيشيلش أكتر من ٨ إلكترونات مهما كان رقمه، عشان كده السيليكون بيمتلئ غلافه التالت عند ٨ مش ١٨.</div>
  </div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 390" role="img" aria-label="ذرة سيليكون بثلاث أغلفة ٢ و٨ و٤ إلكترونات"><rect x="0" y="0" width="720" height="390" fill="#080e15"/><circle cx="300" cy="200" r="22" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="300" y="205" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">+14</text><g><animateTransform attributeName="transform" type="rotate" from="0 300 200" to="360 300 200" dur="30s" repeatCount="indefinite"/><circle cx="300" cy="200" r="58" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/><circle cx="300.0" cy="258.0" r="5.5" fill="#f472b6"/><circle cx="300.0" cy="142.0" r="5.5" fill="#f472b6"/></g><g><animateTransform attributeName="transform" type="rotate" from="0 300 200" to="360 300 200" dur="36s" repeatCount="indefinite"/><circle cx="300" cy="200" r="104" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/><circle cx="404.0" cy="200.0" r="5.5" fill="#f472b6"/><circle cx="373.5" cy="273.5" r="5.5" fill="#f472b6"/><circle cx="300.0" cy="304.0" r="5.5" fill="#f472b6"/><circle cx="226.5" cy="273.5" r="5.5" fill="#f472b6"/><circle cx="196.0" cy="200.0" r="5.5" fill="#f472b6"/><circle cx="226.5" cy="126.5" r="5.5" fill="#f472b6"/><circle cx="300.0" cy="96.0" r="5.5" fill="#f472b6"/><circle cx="373.5" cy="126.5" r="5.5" fill="#f472b6"/></g><g><animateTransform attributeName="transform" type="rotate" from="0 300 200" to="360 300 200" dur="42s" repeatCount="indefinite"/><circle cx="300" cy="200" r="150" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/><circle cx="406.1" cy="306.1" r="5.5" fill="#f472b6"/><circle cx="193.9" cy="306.1" r="5.5" fill="#f472b6"/><circle cx="193.9" cy="93.9" r="5.5" fill="#f472b6"/><circle cx="406.1" cy="93.9" r="5.5" fill="#f472b6"/></g><text x="300" y="170" fill="#6b8199" font-size="1" text-anchor="middle" font-weight="400"></text><line x1="480" y1="120" x2="520" y2="120" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="4 4"/><text x="534" y="125" fill="#2dd4bf" font-size="13" text-anchor="start" font-weight="400">Shell 1  ·  2 e⁻</text><line x1="480" y1="176" x2="520" y2="176" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="4 4"/><text x="534" y="181" fill="#2dd4bf" font-size="13" text-anchor="start" font-weight="400">Shell 2  ·  8 e⁻</text><line x1="480" y1="232" x2="520" y2="232" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="4 4"/><text x="534" y="237" fill="#2dd4bf" font-size="13" text-anchor="start" font-weight="400">Shell 3  ·  4 e⁻</text><text x="300" y="376" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">ذرة السيليكون: ٢ + ٨ + ٤ = ١٤ إلكترون</text></svg></div>
  <figcaption>A silicon atom: 2 electrons in the first shell, 8 in the second, and 4 in the third, which is the last one. That last shell is the one electronics cares about, and it is called the valence shell.
    <div class="ar">ذرة السيليكون: الغلاف الأول ٢ إلكترون، والتاني ٨، والتالت الأخير ٤، والغلاف الأخير هو اللي بيهمنا في الإلكترونيات واسمه غلاف التكافؤ.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>
`;

/* ================= LECTURE 9 · 07 · l9-valence ================= */
window.STUDY_EN[9]["l9-valence"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>If you remember one thing from this lecture, remember this: the <b>last shell</b> is what decides how a material behaves electrically.</p>
  </div>
  <div class="ar">لو هتحفظ حاجة واحدة من المحاضرة دي، احفظ دي: الغلاف الأخير هو اللي بيحدد سلوك المادة الكهربي.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Definition <span class="g">تعريفها</span></h3>
    <p>Electrons in orbits <b>further</b> from the nucleus carry more energy and are held <b>less tightly</b> than the ones near it. That outer shell is the <span class="en">valence shell</span><span class="g">غلاف التكافؤ</span>, and the electrons in it are the <span class="en">valence electrons</span><span class="g">إلكترونات التكافؤ</span>.</p>
    <div class="callout"><span class="ic">🔑</span><div>When a valence electron gains enough energy from an outside source, it can <b>break free</b> of its atom. That is the basis of <span class="en">conduction</span><span class="g">التوصيل</span> in materials.
      <div class="ar">لما إلكترون تكافؤ ياخد طاقة كافية من مصدر خارجي بيقدر يفلت من ذرته، وده أساس التوصيل في المواد.</div>
    </div></div>
    <div class="ar">الإلكترونات في المدارات الأبعد طاقتها أعلى وارتباطها أضعف، والغلاف الخارجي اسمه غلاف التكافؤ وإلكتروناته إلكترونات التكافؤ.</div>
  </div>
  <div class="card amber">
    <h3>Why it matters <span class="g">الفرق بالأرقام</span></h3>
    <p>Silicon has <b>4</b> valence electrons; copper has <b>1</b>. That difference is exactly why copper is an excellent conductor and silicon is a semiconductor.</p>
    <p class="muted">When a valence electron gains sufficient energy from an external source, it can break free from its atom. This is the basis for conduction in materials.</p>
    <div class="ar">السيليكون عنده ٤ إلكترونات تكافؤ والنحاس عنده ١، والفرق ده هو اللي بيخلّي النحاس موصل ممتاز والسيليكون شبه موصل.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 08 · l9-ionization ================= */
window.STUDY_EN[9]["l9-ionization"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A neutral atom that loses an electron becomes a positive ion; one that gains an electron becomes a negative ion. This process is the foundation for understanding semiconductors.</p>
  </div>
  <div class="ar">الذرة المتعادلة لما تفقد إلكترون بتتحول لأيون موجب، ولما تكسب إلكترون بتتحول لأيون سالب، والعملية دي أساس فهم أشباه الموصلات.</div>
</div>

<div class="grid">
  <div class="card amber">
    <h3>Ionization energy <span class="g">طاقة التأين</span></h3>
    <p>If a valence electron gains enough energy, called the <span class="en">ionization energy</span><span class="g">طاقة التأين</span>, it can <b>break free</b> of the outer shell and of the atom's pull altogether.</p>
    <p>Losing that electron leaves an atom that was neutral with a <b>net positive charge</b>: more protons than electrons.</p>
    <div class="ar">لو إلكترون التكافؤ اكتسب كمية كافية من الطاقة اسمها طاقة التأين، يقدر يفلت من الغلاف الخارجي، والذرة تفضل بشحنة موجبة زيادة.</div>
  </div>
  <div class="card blue">
    <h3>The positive ion <span class="g">الأيون الموجب</span></h3>
    <p>The act of losing the valence electron is <span class="en">ionization</span><span class="g">تأين</span>, and the positively charged atom left behind is a <span class="en">positive ion</span><span class="g">أيون موجب</span>.</p>
    <p>The electron that left is a <span class="en">free electron</span><span class="g">إلكترون حر</span>, and it is what moves through the material and makes current.</p>
    <div class="ar">فقدان إلكترون التكافؤ اسمه تأين، والذرة الناتجة الموجبة اسمها أيون موجب، والإلكترون اللي هرب اسمه إلكترون حر وهو اللي بيعمل التيار.</div>
  </div>
  <div class="card violet">
    <h3>The reverse process <span class="g">العملية العكسية</span></h3>
    <p>In some atoms a free electron strikes the atom and is <span class="en">captured</span><span class="g">يتأسَر</span>, and that capture releases energy.</p>
    <p>The atom that gained the extra electron is a <span class="en">negative ion</span><span class="g">أيون سالب</span>.</p>
    <div class="ar">في بعض الذرات إلكترون حر بيصطدم بالذرة ويتأسَر، والعملية بتطلق طاقة، والذرة اللي كسبت الإلكترون اسمها أيون سالب.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout good"><span class="ic">♻️</span><div>In semiconductors a free electron can fall back into a <span class="en">hole</span><span class="g">فتحة</span> and join it again. That process is <span class="en">recombination</span><span class="g">إعادة الاتحاد</span>, and the next lecture takes it apart.
      <div class="ar">في أشباه الموصلات إلكترون حر ممكن يرجع يقع في فتحة ويتحد معاها، والعملية دي اسمها إعادة الاتحاد، وهنشوفها بالتفصيل في المحاضرة الجاية.</div>
    </div></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[9]["l9-shells"] = "Shells and the maximum number of electrons";
window.STUDY_EN_TITLES[9]["l9-valence"] = "Valence electrons: the most important electrons in the atom";
window.STUDY_EN_TITLES[9]["l9-ionization"] = "Ionization: when the electron escapes";

/* ================= LECTURE 9 · 09 · l9-materials ================= */
window.STUDY_EN[9]["l9-materials"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>By electrical behaviour, materials fall into just <b>three groups</b>: insulators, conductors and semiconductors. The whole difference between them sits in the <b>valence electrons</b>.</p>
  </div>
  <div class="ar">من ناحية الخصائص الكهربية، المواد بتتقسم لتلات مجموعات بس: عوازل وموصلات وأشباه موصلات، والفرق بينهم كله في إلكترونات التكافؤ.</div>
</div>

<div class="grid">
  <div class="card blue">
    <h3>1 · Insulators <span class="g">العوازل</span></h3>
    <p>An insulator is a material that <b>does not conduct</b> current under ordinary conditions.</p>
    <ul>
      <li>Most good insulators are <span class="en">compounds</span><span class="g">مركّبات</span> rather than single elements, and their resistivity is very high.</li>
      <li>Their valence electrons are <b>tightly bound</b> to the atoms, so they do not break free.</li>
      <li>Examples: <span class="en">rubber</span><span class="g">مطاط</span>, <span class="en">plastics</span><span class="g">بلاستيك</span>, <span class="en">glass</span><span class="g">زجاج</span>, <span class="en">mica</span><span class="g">ميكا</span>, <span class="en">quartz</span><span class="g">كوارتز</span>.</li>
    </ul>
    <div class="ar">العازل مش بيوصّل التيار، وأغلب العوازل الجيدة مركّبات ومقاوميتها عالية جدًا، وإلكترونات تكافؤها مربوطة بشدة، زي المطاط والبلاستيك والزجاج والميكا والكوارتز.</div>
  </div>
  <div class="card amber">
    <h3>2 · Conductors <span class="g">الموصلات</span></h3>
    <p>A conductor is a material that <b>conducts</b> current easily. Most metals are good conductors.</p>
    <ul>
      <li>The best conductors are single elements: copper <span class="en">Cu</span>, silver <span class="en">Ag</span>, gold <span class="en">Au</span>, aluminium <span class="en">Al</span>.</li>
      <li>Their atoms hold <b>one valence electron</b>, bound very loosely.</li>
      <li>Those loosely bound electrons become <span class="en">free electrons</span><span class="g">إلكترونات حرة</span>.</li>
    </ul>
    <div class="ar">الموصل بيوصّل بسهولة، وأفضل الموصلات عناصر مفردة زي النحاس والفضة والدهب والألومنيوم، وذراتها ليها إلكترون تكافؤ واحد مربوط بشكل ضعيف جدًا فبيبقى إلكترون حر.</div>
  </div>
  <div class="card violet">
    <h3>3 · Semiconductors <span class="g">أشباه الموصلات</span></h3>
    <p>A semiconductor sits <b>between</b> a conductor and an insulator in how well it conducts. In its pure <span class="en">intrinsic</span><span class="g">النقية</span> state it is neither a good conductor nor a good insulator.</p>
    <ul>
      <li>Elemental semiconductors have <b>4 valence electrons</b>: silicon <span class="en">Si</span> and germanium <span class="en">Ge</span>.</li>
      <li>There are <b>compound</b> semiconductors too, such as <span class="en">silicon germanium</span><span class="g">سيليكون-جرمانيوم</span>.</li>
      <li>Silicon is by far the <b>most used</b> of them all.</li>
    </ul>
    <div class="ar">شبه الموصل بين الموصل والعازل، وفي حالته النقية مش موصل جيد ولا عازل جيد، وأشباه الموصلات العنصرية ليها ٤ إلكترونات تكافؤ زي السيليكون والجرمانيوم، وفيه مركّبة زي سيليكون-جرمانيوم، والسيليكون هو الأكثر استخدامًا.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Group</th><th>Valence electrons</th><th>Binding</th><th>Examples</th></tr></thead>
        <tbody>
          <tr><td><b>Insulator</b></td><td>tightly bound</td><td>very strong</td><td>rubber · plastics · glass · mica · quartz</td></tr>
          <tr><td><b>Conductor</b></td><td>1</td><td>very weak ⟹ free electrons</td><td>Cu · Ag · Au · Al</td></tr>
          <tr><td><b>Semiconductor</b></td><td>4</td><td>medium</td><td>Si · Ge · SiGe</td></tr>
        </tbody>
      </table>
    </div>
    <div class="ar">جدول واحد بيلمّ التلات مجموعات: عدد إلكترونات التكافؤ، وقوة الارتباط، والأمثلة.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 10 · l9-bandgap ================= */
window.STUDY_EN[9]["l9-bandgap"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Here the idea of a shell turns into the idea of a band of energy: the same picture, but at the scale of the whole material.</p>
  </div>
  <div class="ar">هنا بنحوّل فكرة الغلاف لفكرة نطاق طاقة: نفس الفكرة بس بمقياس المادة كلها.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 320" role="img" aria-label="مخطط نطاق التوصيل ونطاق التكافؤ والفجوة بينهم"><rect x="0" y="0" width="720" height="320" fill="#080e15"/><defs><marker id="L9s3-arwbg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#f87171"/></marker></defs><rect x="120" y="60" width="480" height="44" rx="6" fill="rgba(96,165,250,.16)" stroke="#60a5fa" stroke-width="1.5"/><text x="360" y="88" fill="#60a5fa" font-size="13.5" text-anchor="middle" font-weight="400">Conduction band · نطاق التوصيل</text><rect x="120" y="196" width="480" height="44" rx="6" fill="rgba(251,191,36,.14)" stroke="#fbbf24" stroke-width="1.5"/><text x="360" y="224" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="400">Valence band (shell 3) · نطاق التكافؤ</text><path d="M420 110 V190" stroke="#f87171" stroke-width="1.6" marker-end="url(#L9s3-arwbg)" marker-start="url(#L9s3-arwbg)"/><text x="440" y="154" fill="#f87171" font-size="13" text-anchor="start" font-weight="400">Band gap</text><circle cx="260" cy="218" r="6" fill="#f472b6"><animate attributeName="cy" values="218;82;82;218" keyTimes="0;0.35;0.7;1" dur="6s" repeatCount="indefinite"/></circle><circle cx="260" cy="218" r="7" fill="none" stroke="#f87171" stroke-width="1.3" stroke-dasharray="3 3"><animate attributeName="cy" values="218;82;82;218" keyTimes="0;0.35;0.7;1" dur="6s" repeatCount="indefinite"/></circle><text x="260" y="258" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">hole · فتحة</text><text x="300" y="146" fill="#6b8199" font-size="12" text-anchor="end" font-weight="400">heat energy</text><text x="360" y="300" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">الفجوة = فرق الطاقة بين النطاقين · لازم طاقة تساويها عشان الإلكترون يعبر</text></svg></div>
  <figcaption>The valence shell stands for a <b>band</b> of energy levels, and the electrons are held inside it. Give an electron enough energy and it leaves that band and becomes a free electron in the <b>conduction band</b>. The energy difference between the two bands is the <b>band gap</b>.
    <div class="ar">غلاف التكافؤ بيمثّل نطاق من مستويات الطاقة والإلكترونات محبوسة فيه، ولو الإلكترون اكتسب طاقة كافية بيسيبه ويبقى إلكترون حر في نطاق التوصيل، والفرق بين النطاقين اسمه فجوة الطاقة.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>

<div class="grid two">
  <div class="card amber">
    <h3>The two bands <span class="g">النطاقين</span></h3>
    <ul>
      <li><span class="en">Valence band</span><span class="g">نطاق التكافؤ</span>: the valence shell stands for a band of energy levels, and the valence electrons are held inside it.</li>
      <li><span class="en">Conduction band</span><span class="g">نطاق التوصيل</span>: once an electron gains enough energy it leaves the valence shell, becomes a free electron, and lives in this band.</li>
    </ul>
    <div class="ar">نطاق التكافؤ هو اللي إلكترونات التكافؤ محبوسة فيه، ونطاق التوصيل هو اللي الإلكترون الحر بيوجد فيه بعد ما ياخد طاقة كافية.</div>
  </div>
  <div class="card cyan">
    <h3>Definition <span class="g">التعريف</span></h3>
    <p>The energy difference between the valence band and the conduction band is the <span class="en">energy gap</span><span class="g">فجوة الطاقة</span>, also called the <span class="en">band gap</span>.</p>
    <div class="formula">
      <span class="lbl">BAND GAP</span>
      <div class="fx">E_gap = E_conduction − E_valence</div>
      <div class="legend"><span><i>E_gap</i> the band gap</span><span><i>E_conduction</i> energy of the conduction band</span><span><i>E_valence</i> energy of the valence band</span></div>
    </div>
    <div class="callout"><span class="ic">📏</span><div>The band gap is the <b>step</b> the electron has to climb. In conductors the step is almost nothing, in semiconductors it is small, and in insulators it is very large.
      <div class="ar">فجوة الطاقة هي السلّم اللي الإلكترون لازم يطلعه: في الموصلات شبه معدوم، وفي أشباه الموصلات صغير، وفي العوازل كبير جدًا.</div>
    </div></div>
    <div class="ar">فجوة الطاقة هي الفرق في الطاقة بين نطاق التكافؤ ونطاق التوصيل.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 11 · l9-si-cu ================= */
window.STUDY_EN[9]["l9-si-cu"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Silicon is a semiconductor and copper is a conductor. Why? The difference is the <b>pull</b> on the valence electron and the <b>number of the shell</b> it sits in.</p>
  </div>
  <div class="ar">السيليكون شبه موصل والنحاس موصل، وليه؟ الفرق في قوة الشد على إلكترون التكافؤ وفي رقم الغلاف.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 350" role="img" aria-label="مقارنة بين ذرة السيليكون وذرة النحاس"><rect x="0" y="0" width="720" height="350" fill="#080e15"/><circle cx="200" cy="170" r="24" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="200" y="175" fill="#60a5fa" font-size="11.5" text-anchor="middle" font-weight="400">+14</text><circle cx="200" cy="170" r="46" fill="none" stroke="#fbbf24" stroke-width="1.2" opacity=".7"/><circle cx="200" cy="170" r="70" fill="none" stroke="#fbbf24" stroke-width="1.2" opacity=".7"/><circle cx="200" cy="170" r="94" fill="none" stroke="#fbbf24" stroke-width="1.2" opacity=".7"/><circle cx="266.5" cy="236.5" r="5" fill="#f472b6"/><circle cx="133.5" cy="236.5" r="5" fill="#f472b6"/><circle cx="133.5" cy="103.5" r="5" fill="#f472b6"/><circle cx="266.5" cy="103.5" r="5" fill="#f472b6"/><text x="200" y="300" fill="#2dd4bf" font-size="13.5" text-anchor="middle" font-weight="400">Silicon · سيليكون</text><text x="200" y="322" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">٤ إلكترونات تكافؤ · الغلاف ٣</text><circle cx="520" cy="170" r="24" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="520" y="175" fill="#60a5fa" font-size="11.5" text-anchor="middle" font-weight="400">+29</text><circle cx="520" cy="170" r="40" fill="none" stroke="#34d399" stroke-width="1.2" opacity=".7"/><circle cx="520" cy="170" r="62" fill="none" stroke="#34d399" stroke-width="1.2" opacity=".7"/><circle cx="520" cy="170" r="84" fill="none" stroke="#34d399" stroke-width="1.2" opacity=".7"/><circle cx="520" cy="170" r="106" fill="none" stroke="#34d399" stroke-width="1.2" opacity=".7"/><circle cx="520.0" cy="64.0" r="5" fill="#f472b6"/><text x="520" y="300" fill="#34d399" font-size="13.5" text-anchor="middle" font-weight="400">Copper · نحاس</text><text x="520" y="322" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">إلكترون تكافؤ واحد · الغلاف ٤</text><text x="360" y="170" fill="#6b8199" font-size="22" text-anchor="middle" font-weight="400">⟷</text></svg></div>
  <figcaption>On the left, silicon: 14 electrons in 3 shells, with 4 valence electrons in the third. On the right, copper: 29 electrons, with a single valence electron in the fourth shell.
    <div class="ar">على الشمال السيليكون: ١٤ إلكترون في ٣ أغلفة، والتكافؤ ٤ إلكترونات في الغلاف التالت. وعلى اليمين النحاس: ٢٩ إلكترون، والتكافؤ إلكترون واحد في الغلاف الرابع.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">Same idea again: the outer shell decides the behaviour</span></div>
</figure>

<div class="grid two">
  <div class="card blue">
    <h3>The attractive force <span class="g">قوة الشد</span></h3>
    <p>A valence electron in a copper atom feels a pull of <b>+1</b>, while a valence electron in a silicon atom feels a pull of <b>+4</b>.</p>
    <p>In other words, a stronger force holds the valence electron in silicon than in copper.</p>
    <div class="formula">
      <span class="lbl">ATTRACTIVE FORCE ON THE VALENCE ELECTRON</span>
      <div class="fx">Cu : +1 &nbsp;&nbsp;·&nbsp;&nbsp; Si : +4</div>
      <div class="legend"><span><i>+4</i> stronger pull ⟹ harder to break free</span><span><i>+1</i> weaker pull ⟹ breaks free easily</span></div>
    </div>
    <div class="ar">إلكترون التكافؤ في النحاس بيحس بقوة جذب +١، وفي السيليكون +٤، يعني قوة أكبر بتحاول تمسكه في السيليكون.</div>
  </div>
  <div class="card amber">
    <h3>Shell number and energy <span class="g">رقم الغلاف والطاقة</span></h3>
    <p>The copper valence electron sits in the <b>fourth</b> shell, further from the nucleus than the silicon valence electron in the <b>third</b>.</p>
    <p>The result: the copper valence electron carries <b>more energy</b> than the silicon one, so it frees itself more easily.</p>
    <div class="callout good"><span class="ic">✅</span><div>The comparison in one line: copper's valence electron is far out and weakly held ⟹ an excellent conductor. Silicon's is closer and more strongly held ⟹ a semiconductor.
      <div class="ar">خلاصة المقارنة: النحاس إلكترون تكافؤه بعيد وشده ضعيف فهو موصل ممتاز، والسيليكون إلكترون تكافؤه أقرب وشده أقوى فهو شبه موصل.</div>
    </div></div>
    <div class="ar">إلكترون التكافؤ في النحاس في الغلاف الرابع فطاقته أعلى، وفي السيليكون في الغلاف التالت فهو أقرب للنواة وطاقته أقل.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 12 · l9-si-ge ================= */
window.STUDY_EN[9]["l9-si-ge"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Both have 4 valence electrons, but one of them turns unstable at high temperature. That is the real reason silicon won.</p>
  </div>
  <div class="ar">الاتنين ليهم ٤ إلكترونات تكافؤ، لكن واحد منهم بيبقى غير مستقر في الحرارة العالية، وده السبب الحقيقي.</div>
</div>

<div class="grid">
  <div class="card cyan">
    <h3>What they share <span class="g">القاسم المشترك</span></h3>
    <p>Silicon and germanium <b>both</b> have 4 valence electrons, and that is what makes them suitable elemental semiconductors.</p>
    <div class="ar">السيليكون والجرمانيوم الاتنين ليهم ٤ إلكترونات تكافؤ، وده اللي بيخلّيهم أشباه موصلات عنصرية مناسبة.</div>
  </div>
  <div class="card amber">
    <h3>Different shells <span class="g">الفرق في الغلاف</span></h3>
    <p>Germanium's valence electrons sit in the <b>fourth</b> shell, while silicon's sit in the <b>third</b>, closer to the nucleus.</p>
    <p>So germanium's valence electrons are at <b>higher energy levels</b> and need <b>less extra energy</b> to break free of the atom.</p>
    <div class="ar">إلكترونات التكافؤ في الجرمانيوم في الغلاف الرابع، وفي السيليكون في الغلاف التالت، فطاقتها أعلى في الجرمانيوم ومحتاجة طاقة إضافية أقل عشان تفلت.</div>
  </div>
  <div class="card violet">
    <h3>The practical result <span class="g">النتيجة العملية</span></h3>
    <p>That property makes germanium <b>less stable at high temperatures</b> and causes <span class="en">excessive reverse current</span><span class="g">تيار عكسي زيادة</span>.</p>
    <p>Which is why <b>silicon is the most widely used semiconductor material</b> in electronics.</p>
    <div class="callout warn"><span class="ic">🌡️</span><div>Heat generates free electrons in any semiconductor. Germanium generates more at the same temperature, so its reverse current grows and runs away.
      <div class="ar">الحرارة بتولّد إلكترونات حرة في أي شبه موصل، والجرمانيوم بيولّد أكتر في نفس الحرارة فالتيار العكسي بيكبر ومش بيتحكم فيه.</div>
    </div></div>
    <div class="ar">وعشان كده السيليكون هو مادة أشباه الموصلات الأكثر استخدامًا في الإلكترونيات.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[9]["l9-materials"] = "Materials classified by their electrical behaviour";
window.STUDY_EN_TITLES[9]["l9-bandgap"] = "The band gap";
window.STUDY_EN_TITLES[9]["l9-si-cu"] = "A semiconductor atom against a conductor atom";
window.STUDY_EN_TITLES[9]["l9-si-ge"] = "Silicon and germanium: why silicon dominates";

/* ================= LECTURE 9 · 13 · l9-covalent ================= */
window.STUDY_EN[9]["l9-covalent"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A silicon atom has 4 valence electrons and needs 8 to be stable. The way out: it shares one electron with each of its four neighbours.</p>
  </div>
  <div class="ar">ذرة السيليكون عندها ٤ إلكترونات تكافؤ ومحتاجة ٨ عشان تستقر، والحل إنها بتشارك إلكترون مع كل واحد من جيرانها الأربعة.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 360" role="img" aria-label="خمس ذرات سيليكون بتشارك إلكترونات في روابط تكافؤية"><rect x="0" y="0" width="720" height="360" fill="#080e15"/><circle cx="360" cy="180" r="26" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="185" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="360" cy="70" r="26" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="75" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="360" cy="290" r="26" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="295" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="220" cy="180" r="26" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="220" y="185" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="500" cy="180" r="26" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="500" y="185" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="353.0" cy="125.0" r="4.5" fill="#f472b6"/><circle cx="367.0" cy="125.0" r="4.5" fill="#f472b6"/><line x1="360.0" y1="147.0" x2="360.0" y2="103.0" stroke="#fbbf24" stroke-width="1.6" opacity=".55"/><circle cx="367.0" cy="235.0" r="4.5" fill="#f472b6"/><circle cx="353.0" cy="235.0" r="4.5" fill="#f472b6"/><line x1="360.0" y1="213.0" x2="360.0" y2="257.0" stroke="#fbbf24" stroke-width="1.6" opacity=".55"/><circle cx="290.0" cy="187.0" r="4.5" fill="#f472b6"/><circle cx="290.0" cy="173.0" r="4.5" fill="#f472b6"/><line x1="318.0" y1="180.0" x2="262.0" y2="180.0" stroke="#fbbf24" stroke-width="1.6" opacity=".55"/><circle cx="430.0" cy="173.0" r="4.5" fill="#f472b6"/><circle cx="430.0" cy="187.0" r="4.5" fill="#f472b6"/><line x1="402.0" y1="180.0" x2="458.0" y2="180.0" stroke="#fbbf24" stroke-width="1.6" opacity=".55"/><text x="360" y="332" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">كل ذرة بتشارك ٤ إلكترونات مع ٤ جيران ⟹ ٨ إلكترونات مشتركة حول كل ذرة</text><text x="150" y="60" fill="#fbbf24" font-size="12" text-anchor="start" font-weight="400">shared electron pair</text></svg></div>
  <figcaption>A silicon atom shares one electron with each of its four neighbours to build a silicon crystal. Every atom ends up surrounded by <b>8 shared electrons</b>, which gives it chemical stability.
    <div class="ar">ذرة السيليكون بتشارك إلكترون مع كل واحد من جيرانها الأربعة لتكوين بلورة سيليكون، وكل ذرة بيبقى حواليها ٨ إلكترونات مشتركة، وده بيديها استقرار كيميائي.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">Every pink pair between two atoms is one shared electron pair</span></div>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>Sharing <span class="g">المشاركة</span></h3>
    <p>With its four valence electrons, a silicon atom shares one electron with each of its four neighbours to form a <b>silicon crystal</b>.</p>
    <p>The result: every atom ends up with <b>8 shared valence electrons</b>, which creates a state of <b>chemical stability</b>.</p>
    <div class="ar">ذرة السيليكون بتشارك إلكترون مع كل جار من الأربعة عشان تكوّن بلورة، وكل ذرة بيبقى عندها ٨ إلكترونات مشتركة، وده بيخلق استقرار كيميائي.</div>
  </div>
  <div class="card amber">
    <h3>The covalent bond <span class="g">الرابطة التكافؤية</span></h3>
    <p>That sharing of valence electrons is what produces the <span class="en">covalent bonds</span><span class="g">الروابط التكافؤية</span> holding the atoms together.</p>
    <div class="callout"><span class="ic">💎</span><div>An <span class="en">intrinsic crystal</span><span class="g">بلورة نقية</span> is one with <b>no impurities</b>. That is the starting point before doping, which the next lecture takes up.
      <div class="ar">البلورة النقية هي اللي مفيش فيها أي شوائب، ودي نقطة البداية قبل ما نتكلم عن التشويب في المحاضرة الجاية.</div>
    </div></div>
    <p class="muted">An intrinsic crystal is one that has no impurities.</p>
    <div class="ar">مشاركة إلكترونات التكافؤ دي هي اللي بتنتج الروابط التكافؤية اللي بتمسك الذرات مع بعض.</div>
  </div>
</div>
`;

/* ================= LECTURE 9 · 14 · l9-summary ================= */
window.STUDY_EN[9]["l9-summary"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Half a page, and the whole lecture is in it.</p></div>
  <div class="ar">خلاصة في نص صفحة.</div>
</div>

<div class="grid">
  <div class="card"><h3>The atom <span class="g">الذرة</span></h3>
    <p>Electrons (−), protons (+) and neutrons (no charge). The nucleus is dense and the electrons travel at large distances from it.</p>
    <div class="ar">إلكترونات سالبة وبروتونات موجبة ونيوترونات بدون شحنة، والنواة كثيفة والإلكترونات بتلف على مسافات كبيرة.</div></div>
  <div class="card"><h3>Bohr <span class="g">بور</span></h3>
    <p>Orbits like planets · energy rises with distance · the values are discrete, not continuous.</p>
    <div class="ar">مدارات زي الكواكب، والطاقة بتزيد بالبعد، والقيم منفصلة مش متصلة.</div></div>
  <div class="card"><h3>Atomic number <span class="g">العدد الذري</span></h3>
    <p>= number of protons = number of electrons in the neutral atom. The net charge is zero.</p>
    <div class="ar">بيساوي عدد البروتونات وبيساوي عدد الإلكترونات في الذرة المتعادلة، والشحنة الكلية صفر.</div></div>
  <div class="card"><h3>Shells <span class="g">الأغلفة</span></h3>
    <p>Shell 1 is nearest · max electrons N_e = 2n² ⟹ 2, 8, 18, 32.</p>
    <div class="ar">الغلاف ١ الأقرب، وأقصى إلكترونات ٢n تربيع: ٢ و ٨ و ١٨ و ٣٢.</div></div>
  <div class="card"><h3>Valence <span class="g">التكافؤ</span></h3>
    <p>The last shell is the valence shell, and its electrons are the basis of conduction.</p>
    <div class="ar">الغلاف الأخير هو غلاف التكافؤ، وإلكتروناته هي أساس التوصيل.</div></div>
  <div class="card"><h3>Ionization <span class="g">التأين</span></h3>
    <p>Losing an electron gives a positive ion plus a free electron. Gaining one gives a negative ion.</p>
    <div class="ar">فقدان إلكترون = أيون موجب + إلكترون حر، وكسب إلكترون = أيون سالب.</div></div>
  <div class="card"><h3>Materials <span class="g">المواد</span></h3>
    <p>Insulator (strong binding) · conductor (one valence electron) · semiconductor (4 valence electrons).</p>
    <div class="ar">عازل ارتباطه قوي، وموصل إلكترون تكافؤه واحد، وشبه موصل ٤ إلكترونات.</div></div>
  <div class="card"><h3>Band gap <span class="g">فجوة الطاقة</span></h3>
    <p>The difference between the valence band and the conduction band. Crossing it turns the electron into a free electron.</p>
    <div class="ar">الفرق بين نطاق التكافؤ ونطاق التوصيل، وعبورها بيحوّل الإلكترون لإلكترون حر.</div></div>
  <div class="card"><h3>Si against Cu <span class="g">سيليكون ضد نحاس</span></h3>
    <p>Si: pull +4, third shell · Cu: pull +1, fourth shell ⟹ copper conducts better.</p>
    <div class="ar">السيليكون شده +٤ وغلافه التالت، والنحاس شده +١ وغلافه الرابع، فالنحاس موصل أفضل.</div></div>
  <div class="card"><h3>Si against Ge <span class="g">سيليكون ضد جرمانيوم</span></h3>
    <p>Ge sits in the fourth shell ⟹ higher energy and less energy needed to break free ⟹ unstable with heat and a large reverse current ⟹ silicon is preferred.</p>
    <div class="ar">الجرمانيوم في الغلاف الرابع فطاقته أعلى وطاقة الإفلات أقل، فهو غير مستقر حراريًا وتياره العكسي كبير، فالسيليكون مفضّل.</div></div>
  <div class="card"><h3>Bonds <span class="g">الروابط</span></h3>
    <p>Each silicon atom shares 4 electrons ⟹ 8 shared ⟹ stability. An intrinsic crystal has no impurities.</p>
    <div class="ar">كل ذرة سيليكون بتشارك ٤ إلكترونات فيبقى حواليها ٨ مشتركة فبتستقر، والبلورة النقية بدون شوائب.</div></div>
</div>
`;

window.STUDY_EN_TITLES[9]["l9-covalent"] = "Covalent bonds in the silicon crystal";
window.STUDY_EN_TITLES[9]["l9-summary"] = "Lecture recap in half a page";

/* ================= LECTURE 10 · 01 · l10-map ================= */
window.STUDY_EN[10] = window.STUDY_EN[10] || {};

window.STUDY_EN[10]["l10-map"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Four stops, and each one is built on the one before it.</p></div>
  <div class="ar">أربع محطات، وكل واحدة بتبني على اللي قبلها.</div>
</div>

<div class="grid two">
  <div class="card cyan"><h3>1 · Current in semiconductors <span class="g">التيار في أشباه الموصلات</span></h3>
    <p>Energy bands, conduction electrons and holes, and electron current against hole current.</p>
    <div class="ar">نطاقات الطاقة، والإلكترونات الموصلة والفتحات، وتيار الإلكترونات مقابل تيار الفتحات.</div></div>
  <div class="card blue"><h3>2 · N-type <span class="g">النوع N</span></h3>
    <p>Pentavalent impurities that release extra electrons.</p>
    <div class="ar">شوائب خماسية التكافؤ بتحرّر إلكترونات زيادة.</div></div>
  <div class="card violet"><h3>3 · P-type <span class="g">النوع P</span></h3>
    <p>Trivalent impurities that leave extra holes behind.</p>
    <div class="ar">شوائب ثلاثية التكافؤ بتخلّي فتحات زيادة.</div></div>
  <div class="card amber"><h3>4 · The PN junction <span class="g">الوصلة PN</span></h3>
    <p>What happens where the two types meet: a depletion region, a barrier voltage, and the diode is born.</p>
    <div class="ar">لما النوعين يتلاقوا: منطقة نضوب، وحاجز جهد، والدايود بيولد.</div></div>
</div>
`;

/* ================= LECTURE 10 · 02 · l10-bands ================= */
window.STUDY_EN[10]["l10-bands"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>An atom's electrons do not sit at just any energy: they exist inside <b>prescribed bands</b>, and between one band and the next there is a gap where no electron can be found at all.</p>
  </div>
  <div class="ar">إلكترونات الذرة مش بتوجد في أي طاقة، لكن جوه نطاقات محددة، وبين كل نطاق والتاني فجوة مفيش فيها إلكترونات خالص.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Prescribed bands <span class="g">نطاقات محددة</span></h3>
    <p>An atom's electrons can exist <b>only</b> inside prescribed energy bands. Each shell around the nucleus corresponds to one energy band.</p>
    <p>Between each shell and the next sits a <span class="en">band gap</span><span class="g">فجوة نطاق</span>, and no electron can exist inside it.</p>
    <p class="muted">Each shell around the nucleus corresponds to a certain energy band and is separated from adjacent shells by band gaps, in which no electrons can exist.</p>
    <div class="ar">إلكترونات الذرة بتوجد بس جوه نطاقات محددة، وكل غلاف بيقابل نطاق طاقة، وبين كل غلاف واللي جنبه فجوة نطاق مفيش فيها إلكترونات.</div>
  </div>
  <div class="card amber">
    <h3>The unexcited atom <span class="g">الحالة غير المثارة</span></h3>
    <p>In a pure <span class="en">intrinsic</span><span class="g">نقية</span> silicon crystal that is not excited, the conduction band is <b>completely empty</b>: there is not one electron in it.</p>
    <div class="callout"><span class="ic">🧊</span><div>Which means almost no conduction near absolute zero: every electron is locked in the valence band, and nothing free is left to move.
      <div class="ar">يعني في الصفر المطلق تقريبًا مفيش توصيل: كل الإلكترونات محبوسة في نطاق التكافؤ ومفيش حد حر يتحرك.</div>
    </div></div>
    <div class="ar">في بلورة سيليكون نقية وغير مثارة، نطاق التوصيل فاضي تمامًا من أي إلكترون.</div>
  </div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="مخطط نطاقات الطاقة لذرة سيليكون نقية غير مثارة"><rect x="0" y="0" width="720" height="340" fill="#080e15"/><defs><marker id="L10s1-arwL10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><path d="M90 300 V50" stroke="#6b8199" stroke-width="1.6" marker-end="url(#L10s1-arwL10)"/><text x="80" y="66" fill="#6b8199" font-size="12" text-anchor="end" font-weight="400">Energy</text><rect x="120" y="70" width="470" height="26" rx="4" fill="rgba(96,165,250,.15)" stroke="#60a5fa" stroke-width="1.1"/><text x="600" y="88" fill="#60a5fa" font-size="11.5" text-anchor="start" font-weight="400">Conduction band</text><rect x="120" y="150" width="470" height="26" rx="4" fill="rgba(251,191,36,.13)" stroke="#fbbf24" stroke-width="1.1"/><text x="600" y="168" fill="#fbbf24" font-size="11.5" text-anchor="start" font-weight="400">Valence band (shell 3)</text><rect x="120" y="212" width="470" height="26" rx="4" fill="rgba(251,191,36,.10)" stroke="#fbbf24" stroke-width="1.1"/><text x="600" y="230" fill="#fbbf24" font-size="11.5" text-anchor="start" font-weight="400">Second band (shell 2)</text><rect x="120" y="274" width="470" height="26" rx="4" fill="rgba(251,191,36,.10)" stroke="#fbbf24" stroke-width="1.1"/><text x="600" y="292" fill="#fbbf24" font-size="11.5" text-anchor="start" font-weight="400">First band (shell 1)</text><text x="355" y="88" fill="#6b8199" font-size="11.5" text-anchor="middle" font-weight="400">مفيش إلكترونات هنا · empty</text><path d="M300 96 V150" stroke="#f87171" stroke-width="1.5" marker-end="url(#L10s1-arwL10)" marker-start="url(#L10s1-arwL10)"/><text x="318" y="126" fill="#f87171" font-size="12" text-anchor="start" font-weight="400">Band gap</text><circle cx="170" cy="163" r="5.5" fill="#f472b6"/><circle cx="200" cy="163" r="5.5" fill="#f472b6"/><circle cx="230" cy="163" r="5.5" fill="#f472b6"/><circle cx="260" cy="163" r="5.5" fill="#f472b6"/><circle cx="360" cy="163" r="5.5" fill="none" stroke="#f87171" stroke-width="1.4" stroke-dasharray="3 3"/><text x="360" y="198" fill="#f87171" font-size="11.5" text-anchor="middle" font-weight="400">hole</text><circle cx="160" cy="225" r="5" fill="#f472b6"/><circle cx="194" cy="225" r="5" fill="#f472b6"/><circle cx="228" cy="225" r="5" fill="#f472b6"/><circle cx="262" cy="225" r="5" fill="#f472b6"/><circle cx="296" cy="225" r="5" fill="#f472b6"/><circle cx="330" cy="225" r="5" fill="#f472b6"/><circle cx="200" cy="287" r="5" fill="#f472b6"/><circle cx="350" cy="287" r="5" fill="#f472b6"/><text x="355" y="320" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">ذرة سيليكون نقية غير مثارة · intrinsic, unexcited</text></svg></div>
  <figcaption>The energy diagram: the conduction band on top and empty, the valence band below and full of electrons, and the band gap between them. In an unexcited atom there is nothing in the conduction band.
    <div class="ar">مخطط الطاقة: نطاق التوصيل فوق وفاضي، ونطاق التكافؤ تحت وفيه الإلكترونات، وبينهم فجوة الطاقة، وفي الذرة غير المثارة مفيش إلكترونات في نطاق التوصيل.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">Energy rises upwards · the conduction band is the higher one</span></div>
</figure>
`;

/* ================= LECTURE 10 · 03 · l10-eh ================= */
window.STUDY_EN[10]["l10-eh"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>At room temperature the material's own heat is enough to knock a few electrons from the valence band up into the conduction band. Every electron that jumps leaves a <b>hole</b> behind it.</p>
  </div>
  <div class="ar">في درجة حرارة الغرفة، حرارة المادة نفسها كفاية إن شوية إلكترونات تنطّ من نطاق التكافؤ لنطاق التوصيل، وكل إلكترون بينط بيسيب وراه فتحة.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 320" role="img" aria-label="زوج إلكترون-فتحة: مخطط طاقة ومخطط روابط"><rect x="0" y="0" width="720" height="320" fill="#080e15"/><defs><marker id="L10s2-arwL10b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#f87171"/></marker></defs><text x="200" y="34" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">(a) Energy diagram</text><rect x="70" y="60" width="270" height="26" rx="4" fill="rgba(96,165,250,.15)" stroke="#60a5fa"/><text x="205" y="74" fill="#60a5fa" font-size="11.5" text-anchor="middle" font-weight="400">Conduction band</text><rect x="70" y="150" width="270" height="26" rx="4" fill="rgba(251,191,36,.13)" stroke="#fbbf24"/><text x="205" y="164" fill="#fbbf24" font-size="11.5" text-anchor="middle" font-weight="400">Valence band</text><path d="M205 86 V150" stroke="#f87171" stroke-width="1.4" stroke-dasharray="5 4"/><text x="222" y="122" fill="#f87171" font-size="11.5" text-anchor="start" font-weight="400">Band gap</text><circle cx="140" cy="72" r="6" fill="#f472b6"><animate attributeName="cy" values="163;72;72;163" keyTimes="0;0.3;0.75;1" dur="7s" repeatCount="indefinite"/></circle><circle cx="140" cy="163" r="6" fill="none" stroke="#f87171" stroke-width="1.4" stroke-dasharray="3 3"/><text x="140" y="196" fill="#f87171" font-size="11.5" text-anchor="middle" font-weight="400">hole</text><path d="M300 108 H332" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#L10s2-arwL10b)"/><text x="316" y="91" fill="#fbbf24" font-size="11" text-anchor="middle" font-weight="400">heat</text><text x="540" y="34" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">(b) Bonding diagram</text><circle cx="500" cy="110" r="30" fill="#16222f" stroke="#60a5fa" stroke-width="1.6"/><text x="500" y="115" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">+4</text><circle cx="500" cy="240" r="30" fill="#16222f" stroke="#60a5fa" stroke-width="1.6"/><text x="500" y="245" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">+4</text><circle cx="430" cy="110" r="5.5" fill="#f472b6"/><circle cx="570" cy="110" r="5.5" fill="#f472b6"/><circle cx="430" cy="240" r="5.5" fill="#f472b6"/><circle cx="570" cy="240" r="5.5" fill="#f472b6"/><circle cx="500" cy="175" r="6" fill="#f472b6"><animate attributeName="cx" values="500;640;640;500" keyTimes="0;0.35;0.75;1" dur="7s" repeatCount="indefinite"/></circle><circle cx="500" cy="175" r="6" fill="none" stroke="#f87171" stroke-width="1.4" stroke-dasharray="3 3"/><text x="500" y="196" fill="#f87171" font-size="11.5" text-anchor="middle" font-weight="400">hole · فتحة</text><path d="M596 175 H628" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#L10s2-arwL10b)"/><text x="612" y="158" fill="#fbbf24" font-size="11" text-anchor="middle" font-weight="400">heat</text><text x="360" y="300" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">إلكترون حر في نطاق التوصيل + فتحة في نطاق التكافؤ = زوج إلكترون-فتحة</text></svg></div>
  <figcaption>On the left the energy diagram: an electron takes thermal energy and jumps from the valence band to the conduction band, leaving a hole where it was. On the right the bond diagram: the same story seen inside the crystal.
    <div class="ar">على الشمال مخطط الطاقة: إلكترون بياخد طاقة حرارية وينط من نطاق التكافؤ لنطاق التوصيل وبيسيب فتحة مكانه. وعلى اليمين مخطط الروابط: نفس الحكاية في البلورة.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>

<div class="grid">
  <div class="card blue">
    <h3>Why it jumps <span class="g">ليه بتنط؟</span></h3>
    <p>A pure silicon crystal at room temperature has enough thermal energy for some valence electrons to <b>cross the gap</b> into the conduction band and become <b>free electrons</b>.</p>
    <p>When one jumps up, it leaves a <b>hole</b> behind in the valence band, inside the crystal.</p>
    <div class="ar">بلورة السيليكون النقية في درجة حرارة الغرفة عندها طاقة حرارية كافية إن بعض إلكترونات التكافؤ تعبر الفجوة وتبقى إلكترونات حرة، وكل إلكترون بينط بيسيب فتحة في نطاق التكافؤ.</div>
  </div>
  <div class="card amber">
    <h3>The electron-hole pair <span class="g">زوج إلكترون-فتحة</span></h3>
    <p>For every electron lifted into the conduction band by outside energy there is <b>one hole</b> left in the valence band. The two together are an <span class="en">electron-hole pair</span><span class="g">زوج إلكترون-فتحة</span>.</p>
    <div class="formula">
      <span class="lbl">ELECTRON-HOLE PAIR</span>
      <div class="fx">1 electron ↑ + 1 hole ↓</div>
      <div class="legend"><span><i>↑</i> went up to the conduction band</span><span><i>↓</i> the hole stayed in the valence band</span></div>
    </div>
    <div class="ar">لكل إلكترون بيطلع لنطاق التوصيل فتحة واحدة بتفضل في نطاق التكافؤ، والاتنين مع بعض اسمهم زوج إلكترون-فتحة.</div>
  </div>
  <div class="card violet">
    <h3>Recombination <span class="g">إعادة الاتحاد</span></h3>
    <p><span class="en">Recombination</span><span class="g">إعادة الاتحاد</span> happens when an electron in the conduction band loses its energy and falls back into a hole in the valence band.</p>
    <p>The free electron is gone and the hole went with it. In the end the two counts balance out.</p>
    <div class="ar">إعادة الاتحاد بتحصل لما إلكترون في نطاق التوصيل يفقد طاقته ويقع تاني في فتحة في نطاق التكافؤ، فالإلكترون الحر والفتحة يختفوا مع بعض.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 04 · l10-ecurrent ================= */
window.STUDY_EN[10]["l10-ecurrent"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Two different things move inside a semiconductor, and they are two different currents. This section is the first of them.</p>
  </div>
  <div class="ar">فيه حاجتين مختلفتين بيتحركوا جوه شبه الموصل، وكل واحدة تيار لوحده، وده الأول منهم.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>The idea <span class="g">الفكرة</span></h3>
    <p>Apply a <b>voltage</b> across a piece of pure silicon and the thermally generated free electrons in the conduction band are pulled easily towards the <b>positive</b> terminal.</p>
    <p>That drift of free electrons is <b>one kind</b> of current in a semiconductor.</p>
    <div class="ar">لما نطبّق جهد على قطعة سيليكون نقية، الإلكترونات الحرة المولّدة حراريًا في نطاق التوصيل بتنجذب بسهولة ناحية الطرف الموجب، وحركتها دي نوع واحد من التيار.</div>
  </div>
  <div class="card amber">
    <h3>Mind the direction <span class="g">لاحظ الاتجاه</span></h3>
    <p>Electrons are negative, so they travel towards the positive terminal. But the conventional direction of current, <span class="en">conventional current</span><span class="g">التيار الاصطلاحي</span>, is taken from positive to negative, which is <b>opposite</b> to the electron motion.</p>
    <div class="callout warn"><span class="ic">🔀</span><div>In an exam: if the question asks which way the electrons move, answer towards the positive terminal. If it asks for the conventional current, answer from positive to negative.
      <div class="ar">في الامتحان: لو السؤال عن حركة الإلكترونات، جاوب ناحية الموجب. ولو عن اتجاه التيار الاصطلاحي، جاوب من الموجب للسالب.</div>
    </div></div>
    <div class="ar">الإلكترونات سالبة فبتمشي ناحية الموجب، لكن الاصطلاح التقليدي للتيار من الموجب للسالب، يعني عكس حركة الإلكترونات.</div>
  </div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 300" role="img" aria-label="إلكترونات حرة بتنجذب للنهاية الموجبة في قطعة سيليكون"><rect x="0" y="0" width="720" height="300" fill="#080e15"/><defs><marker id="L10s3-arwL10c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><rect x="90" y="90" width="540" height="140" rx="10" fill="#0c141d" stroke="#3f5568" stroke-width="1.6"/><text x="360" y="116" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">intrinsic silicon · سيليكون نقي</text><line x1="70" y1="140" x2="90" y2="140" stroke="#60a5fa" stroke-width="3"/><line x1="630" y1="140" x2="650" y2="140" stroke="#60a5fa" stroke-width="3"/><text x="60" y="146" fill="#60a5fa" font-size="18" text-anchor="end" font-weight="400">−</text><text x="662" y="146" fill="#60a5fa" font-size="18" text-anchor="start" font-weight="400">+</text><text x="70" y="120" fill="#60a5fa" font-size="12" text-anchor="middle" font-weight="400">V</text><circle cx="130" cy="165" r="6" fill="#f472b6"><animate attributeName="cx" values="130;590" dur="4.0s" begin="0.0s" repeatCount="indefinite"/></circle><circle cx="130" cy="165" r="6" fill="#f472b6"><animate attributeName="cx" values="130;590" dur="4.6s" begin="0.9s" repeatCount="indefinite"/></circle><circle cx="130" cy="165" r="6" fill="#f472b6"><animate attributeName="cx" values="130;590" dur="5.2s" begin="1.8s" repeatCount="indefinite"/></circle><circle cx="130" cy="165" r="6" fill="#f472b6"><animate attributeName="cx" values="130;590" dur="5.8s" begin="2.7s" repeatCount="indefinite"/></circle><path d="M300 195 H420" stroke="#2dd4bf" stroke-width="2" marker-end="url(#L10s3-arwL10c)"/><text x="360" y="214" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">electron current · اتجاه حركة الإلكترونات</text><text x="360" y="262" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">الإلكترونات الحرة بتنجذب للنهاية الموجبة</text></svg></div>
  <figcaption>Electron current: the free electrons of the conduction band move towards the positive terminal of the applied voltage. That motion is the electron current.
    <div class="ar">تيار الإلكترونات: إلكترونات نطاق التوصيل الحرة بتتحرك ناحية الطرف الموجب للجهد المطبّق، والحركة دي هي التيار الإلكتروني.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>
`;

/* ================= LECTURE 10 · 05 · l10-hcurrent ================= */
window.STUDY_EN[10]["l10-hcurrent"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>This is the strangest part of the lecture: current in a semiconductor is not only electrons. The hole itself moves, and it carries current.</p>
  </div>
  <div class="ar">ده أغرب جزء في المحاضرة: التيار في شبه الموصل مش إلكترونات بس، الفتحة نفسها بتتحرك وبتعمل تيار.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 300" role="img" aria-label="إلكترونات بتنتقل لفتحات مجاورة والفتحات بتتحرك في الاتجاه المعاكس"><rect x="0" y="0" width="720" height="300" fill="#080e15"/><defs><marker id="L10s4-arwL10d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#f87171"/></marker></defs><rect x="90" y="80" width="540" height="170" rx="10" fill="#0c141d" stroke="#3f5568" stroke-width="1.6"/><text x="360" y="104" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">valence band · نطاق التكافؤ</text><circle cx="150" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="215" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="280" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="345" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="410" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="475" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="540" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="605" cy="160" r="24" fill="none" stroke="#fbbf24" stroke-width="1.2"/><circle cx="215" cy="160" r="7" fill="none" stroke="#f87171" stroke-width="2"><animate attributeName="cx" values="215;280" dur="5s" begin="0.0s" repeatCount="indefinite"/></circle><circle cx="345" cy="160" r="7" fill="none" stroke="#f87171" stroke-width="2"><animate attributeName="cx" values="345;410" dur="5s" begin="0.5s" repeatCount="indefinite"/></circle><circle cx="475" cy="160" r="7" fill="none" stroke="#f87171" stroke-width="2"><animate attributeName="cx" values="475;540" dur="5s" begin="1.0s" repeatCount="indefinite"/></circle><circle cx="280" cy="160" r="6" fill="#f472b6"><animate attributeName="cx" values="280;215" dur="5s" begin="0.0s" repeatCount="indefinite"/></circle><circle cx="410" cy="160" r="6" fill="#f472b6"><animate attributeName="cx" values="410;345" dur="5s" begin="0.5s" repeatCount="indefinite"/></circle><circle cx="540" cy="160" r="6" fill="#f472b6"><animate attributeName="cx" values="540;475" dur="5s" begin="1.0s" repeatCount="indefinite"/></circle><path d="M420 205 H540" stroke="#f87171" stroke-width="2" marker-end="url(#L10s4-arwL10d)"/><text x="480" y="226" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">hole current</text><path d="M300 205 H180" stroke="#2dd4bf" stroke-width="2" marker-end="url(#L10s4-arwL10d)"/><text x="240" y="226" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">electron flow</text><text x="360" y="274" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">إلكترون تكافؤ بينتقل لفتحة جنبه ⟹ الفتحة كأنها اتحركت في الاتجاه المعاكس</text></svg></div>
  <figcaption>Hole current: a valence electron moves into the hole next to it and leaves a new hole where it came from. The result is that the <b>hole</b> appears to move in the direction opposite to the electron motion.
    <div class="ar">تيار الفتحات: إلكترون تكافؤ بينتقل لفتحة جنبه فيسيب فتحة جديدة في مكانه، والنتيجة إن الفتحة كأنها اتحركت في الاتجاه المعاكس لحركة الإلكترونات.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>

<div class="grid two">
  <div class="card blue">
    <h3>How a hole moves <span class="g">إزاي الفتحة بتتحرك؟</span></h3>
    <p>A valence electron can move into a hole <b>next to it</b> with only a very small change in its energy level, leaving <b>another hole</b> where it used to be.</p>
    <p>In practice the hole has moved from one place to another in the crystal. The motion goes on continuously in one direction.</p>
    <div class="ar">إلكترون تكافؤ بينتقل لفتحة قريبة منه بتغيير بسيط في طاقته، فيسيب فتحة تانية في مكانه، يعني الفتحة انتقلت من مكان لمكان في البلورة.</div>
  </div>
  <div class="card amber">
    <h3>Why it is called hole current <span class="g">ليه اسمها تيار فتحات؟</span></h3>
    <p>Current in the valence band is actually produced by <b>valence electrons</b> moving, but it is called <span class="en">hole current</span><span class="g">تيار فتحات</span> to keep it apart from electron current in the conduction band.</p>
    <div class="callout good"><span class="ic">✅</span><div>In short: conduction in a semiconductor is either free electrons moving in the conduction band, or holes moving in the valence band, which is really neighbouring valence electrons moving and producing a hole current in the opposite direction.
      <div class="ar">خلاصة: التوصيل إما حركة إلكترونات حرة في نطاق التوصيل، أو حركة فتحات في نطاق التكافؤ، واللي هو في الحقيقة حركة إلكترونات تكافؤ لذرات مجاورة.</div>
    </div></div>
    <div class="ar">التيار في نطاق التكافؤ بيتولّد فعليًا بحركة إلكترونات التكافؤ، لكنه بيتسمى تيار فتحات عشان نفرّقه عن تيار الإلكترونات.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 06 · l10-doping ================= */
window.STUDY_EN[10]["l10-doping"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Semiconductors on their own are poor conductors. The answer is not to change the material but to add <b>calculated impurities</b> that raise the number of current carriers.</p>
  </div>
  <div class="ar">أشباه الموصلات عمومًا موصلات ضعيفة، والحل مش إننا نغيّر المادة، الحل إننا نضيف ليها شوائب محسوبة تزوّد عدد حاملات التيار.</div>
</div>

<div class="grid">
  <div class="card cyan">
    <h3>What doping is <span class="g">تعريف التشويب</span></h3>
    <p>Since semiconductors conduct poorly, their conductivity can be raised a great deal by <span class="en">doping</span><span class="g">التشويب</span>.</p>
    <p>Doping is the <b>controlled addition</b> of <span class="en">impurities</span><span class="g">شوائب</span> to a pure <span class="en">intrinsic</span><span class="g">نقية</span> semiconductor material.</p>
    <div class="callout"><span class="ic">🧪</span><div>"Controlled" is the word that matters: the impurity ratio is tiny and calculated precisely. Too much and the material loses its semiconducting properties.
      <div class="ar">«متحكم فيها» دي الكلمة المهمة: نسبة الشوائب صغيرة جدًا ومحسوبة بدقة، ولو زادت المادة بتفقد خصائصها شبه الموصلة.</div>
    </div></div>
    <div class="ar">التشويب هو الإضافة المتحكم فيها لشوائب للمادة شبه الموصلة النقية عشان نزوّد توصيليتها.</div>
  </div>
  <div class="card amber">
    <h3>What it does <span class="g">الهدف</span></h3>
    <p>Doping raises the number of <span class="en">current carriers</span><span class="g">حاملات التيار</span>, either electrons or holes.</p>
    <p>There are two kinds of impurity: <b>n-type</b> and <b>p-type</b>.</p>
    <div class="tbl-wrap" style="margin-top:10px">
      <table>
        <thead><tr><th>Type</th><th>Impurity</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td><b>N</b></td><td>pentavalent <span class="g">خماسية التكافؤ</span></td><td>extra electrons ⟹ majority carriers are electrons</td></tr>
          <tr><td><b>P</b></td><td>trivalent <span class="g">ثلاثية التكافؤ</span></td><td>extra holes ⟹ majority carriers are holes</td></tr>
        </tbody>
      </table>
    </div>
    <div class="ar">التشويب بيزوّد حاملات التيار، إما إلكترونات أو فتحات، وفيه نوعين من الشوائب: النوع N والنوع P.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[10] = {
  "l10-map": "Where this lecture is going",
  "l10-bands": "Current in semiconductors: energy bands",
  "l10-eh": "Conduction electrons and holes",
  "l10-ecurrent": "Electron current",
  "l10-hcurrent": "Hole current",
  "l10-doping": "Doping: adding impurities on purpose"
};

/* ================= LECTURE 10 · 07 · l10-ntype ================= */
window.STUDY_EN[10]["l10-ntype"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>To put more electrons into the conduction band, add atoms that carry <b>five valence electrons</b>.</p>
  </div>
  <div class="ar">لو عايزين نزوّد عدد الإلكترونات في نطاق التوصيل، بنضيف ذرات عندها خمس إلكترونات تكافؤ.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>Pentavalent atoms <span class="g">الشوائب الخماسية</span></h3>
    <p>To raise the number of conduction-band electrons in pure silicon we add <b>pentavalent</b> impurity atoms: atoms with <b>five valence electrons</b>, such as:</p>
    <ul>
      <li>arsenic <span class="en">As</span><span class="g">زرنيخ</span></li>
      <li>phosphorus <span class="en">P</span><span class="g">فوسفور</span></li>
      <li>bismuth <span class="en">Bi</span><span class="g">بزموت</span></li>
      <li>antimony <span class="en">Sb</span><span class="g">أنتيمون</span></li>
    </ul>
    <div class="ar">عشان نزوّد إلكترونات نطاق التوصيل بنضيف ذرات خماسية التكافؤ: الزرنيخ والفوسفور والبزموت والأنتيمون.</div>
  </div>
  <div class="card cyan">
    <h3>What actually happens <span class="g">إيه اللي بيحصل؟</span></h3>
    <p>Each pentavalent atom (antimony in the example) forms <b>covalent bonds</b> with four neighbouring silicon atoms.</p>
    <p>Four of its five electrons go into those bonds, which leaves <b>one spare electron</b>.</p>
    <p>That spare electron becomes a <span class="en">conduction electron</span><span class="g">إلكترون موصل</span>, because it belongs to no bond.</p>
    <div class="ar">كل ذرة خماسية بتكوّن روابط تكافؤية مع أربع ذرات سيليكون، أربع إلكترونات بتدخل الروابط ويفضل إلكترون واحد زيادة بيبقى إلكترون موصل.</div>
  </div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 360" role="img" aria-label="شبكة ذرات سيليكون مع ذرة شوائب خماسية وإلكترون زيادة"><rect x="0" y="0" width="720" height="360" fill="#080e15"/><circle cx="360" cy="180" r="30" fill="#16222f" stroke="#34d399" stroke-width="2"/><text x="360" y="185" fill="#34d399" font-size="13" text-anchor="middle" font-weight="400">Sb</text><circle cx="360" cy="75" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="80" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="360" cy="285" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="290" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="210" cy="180" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="210" y="185" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="510" cy="180" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="510" y="185" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="353.0" cy="127.5" r="4.5" fill="#f472b6"/><circle cx="367.0" cy="127.5" r="4.5" fill="#f472b6"/><line x1="360.0" y1="148.5" x2="360.0" y2="106.5" stroke="#fbbf24" stroke-width="1.5" opacity=".5"/><circle cx="367.0" cy="232.5" r="4.5" fill="#f472b6"/><circle cx="353.0" cy="232.5" r="4.5" fill="#f472b6"/><line x1="360.0" y1="211.5" x2="360.0" y2="253.5" stroke="#fbbf24" stroke-width="1.5" opacity=".5"/><circle cx="285.0" cy="187.0" r="4.5" fill="#f472b6"/><circle cx="285.0" cy="173.0" r="4.5" fill="#f472b6"/><line x1="315.0" y1="180.0" x2="255.0" y2="180.0" stroke="#fbbf24" stroke-width="1.5" opacity=".5"/><circle cx="435.0" cy="173.0" r="4.5" fill="#f472b6"/><circle cx="435.0" cy="187.0" r="4.5" fill="#f472b6"/><line x1="405.0" y1="180.0" x2="465.0" y2="180.0" stroke="#fbbf24" stroke-width="1.5" opacity=".5"/><text x="360" y="332" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">ذرة شوائب خماسية (Sb) وسط ذرات سيليكون · إلكترون زيادة مش داخل في رابطة</text></svg></div>
  <figcaption>A pentavalent impurity atom (Sb) among four silicon atoms: four of its electrons went into bonds and the fifth stayed free. That is why these impurities are called <b>donor</b> atoms.
    <div class="ar">ذرة شوائب خماسية وسط أربع ذرات سيليكون: أربع إلكترونات دخلت في الروابط والخامس فضل حر، وعشان كده الشوائب دي اسمها ذرات مانحة.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>

<div class="grid two">
  <div class="card amber">
    <h3>The donor atom <span class="g">الذرة المانحة</span></h3>
    <p>A pentavalent atom that gives up an electron is a <span class="en">donor atom</span><span class="g">ذرة مانحة</span>.</p>
    <p>The number of conduction electrons can be controlled precisely through the <b>number of impurity atoms</b> added to the silicon.</p>
    <div class="ar">الذرة الخماسية اللي بتتخلى عن إلكترون اسمها ذرة مانحة، وعدد إلكترونات التوصيل بيتحكم فيه بدقة بعدد ذرات الشوائب المضافة.</div>
  </div>
  <div class="card violet">
    <h3>Why no hole appears <span class="g">ليه مفيش فتحة؟</span></h3>
    <p>The conduction electron created by doping leaves <b>no hole</b> in the valence band, because it is an <b>extra</b> electron over the number needed to fill that band.</p>
    <div class="callout good"><span class="ic">✅</span><div>So n-type doping raises the electrons without raising the holes. The holes that exist come from heat alone.
      <div class="ar">يعني التشويب بالنوع N بيزوّد الإلكترونات من غير ما يزوّد الفتحات، والفتحات اللي موجودة بتيجي من الحرارة بس.</div>
    </div></div>
    <div class="ar">الإلكترون الزيادة مش بيسيب فتحة، لأنه زيادة عن العدد المطلوب لملء نطاق التكافؤ.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 08 · l10-nmajority ================= */
window.STUDY_EN[10]["l10-nmajority"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>One kind of carrier dominates, and the other survives only because of heat. The names follow from that.</p>
  </div>
  <div class="ar">نوع واحد من الحاملات بيغلب، والتاني بيفضل موجود بفضل الحرارة، والأسماء جاية من كده.</div>
</div>

<div class="grid two">
  <div class="card cyan">
    <h3>Majority carriers <span class="g">الحاملات الأغلبية</span></h3>
    <p>Since most of the current carriers are <b>electrons</b>, silicon (or germanium) doped with pentavalent atoms is an <b>n-type semiconductor</b>. The N comes from the <b>negative</b> charge of the electron.</p>
    <p>The electrons in n-type material are the <span class="en">majority carriers</span><span class="g">الحاملات الأغلبية</span>.</p>
    <div class="ar">بما إن أغلب حاملات التيار إلكترونات، فالمادة المشوّبة بذرات خماسية اسمها شبه موصل نوع N، والإلكترونات فيها هي الحاملات الأغلبية.</div>
  </div>
  <div class="card amber">
    <h3>Minority carriers <span class="g">الحاملات الأقلية</span></h3>
    <p>There are also a <b>few holes</b>, created when electron-hole pairs are generated <b>thermally</b>.</p>
    <p>Those holes do <b>not</b> come from the pentavalent impurities, which is why they are the <span class="en">minority carriers</span><span class="g">الحاملات الأقلية</span> in n-type material.</p>
    <div class="callout"><span class="ic">📊</span><div>N-type: electrons = many (doping plus heat) · holes = few (heat only).
      <div class="ar">النوع N: إلكترونات كتير من التشويب والحرارة، وفتحات قليلة من الحرارة بس.</div>
    </div></div>
    <div class="ar">فيه شوية فتحات بتتعمل لما أزواج إلكترون-فتحة تتولّد حراريًا، ودي مش ناتجة عن الشوائب فعشان كده اسمها الحاملات الأقلية.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 09 · l10-ptype ================= */
window.STUDY_EN[10]["l10-ptype"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The mirror image: to raise the number of <b>holes</b>, add atoms that carry only <b>three valence electrons</b>.</p>
  </div>
  <div class="ar">العكس بالعكس: لو عايزين نزوّد الفتحات بنضيف ذرات عندها تلات إلكترونات تكافؤ بس.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>Trivalent atoms <span class="g">الشوائب الثلاثية</span></h3>
    <p>To raise the number of holes in pure silicon we add <b>trivalent</b> impurity atoms: atoms with <b>three valence electrons</b>, such as:</p>
    <ul>
      <li>boron <span class="en">B</span><span class="g">بورون</span></li>
      <li>indium <span class="en">In</span><span class="g">إنديوم</span></li>
      <li>gallium <span class="en">Ga</span><span class="g">جاليوم</span></li>
    </ul>
    <div class="ar">عشان نزوّد الفتحات بنضيف ذرات ثلاثية التكافؤ: البورون والإنديوم والجاليوم.</div>
  </div>
  <div class="card cyan">
    <h3>What happens <span class="g">إيه اللي بيحصل؟</span></h3>
    <p>Each trivalent atom (boron in the example) forms covalent bonds with four neighbouring silicon atoms.</p>
    <p>All <b>three</b> of its electrons go into bonds. But the structure wants <b>four</b>, so a <b>hole</b> is left at every trivalent atom added.</p>
    <div class="ar">كل ذرة ثلاثية بتكوّن روابط مع أربع ذرات سيليكون، وتلات إلكتروناتها بتدخل الروابط، وبما إن المطلوب أربعة بتفضل فتحة عند كل ذرة ثلاثية.</div>
  </div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 360" role="img" aria-label="شبكة ذرات سيليكون مع ذرة شوائب ثلاثية وفتحة"><rect x="0" y="0" width="720" height="360" fill="#080e15"/><circle cx="360" cy="180" r="30" fill="#16222f" stroke="#a78bfa" stroke-width="2"/><text x="360" y="185" fill="#a78bfa" font-size="13" text-anchor="middle" font-weight="400">B</text><circle cx="360" cy="75" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="80" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="360" cy="285" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="360" y="290" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="210" cy="180" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="210" y="185" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="510" cy="180" r="28" fill="#16222f" stroke="#60a5fa" stroke-width="2"/><text x="510" y="185" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">Si</text><circle cx="353.0" cy="127.5" r="4.5" fill="#f472b6"/><circle cx="367.0" cy="127.5" r="4.5" fill="#f472b6"/><line x1="360.0" y1="148.5" x2="360.0" y2="106.5" stroke="#fbbf24" stroke-width="1.5" opacity=".5"/><circle cx="367.0" cy="232.5" r="4.5" fill="#f472b6"/><circle cx="353.0" cy="232.5" r="4.5" fill="#f472b6"/><line x1="360.0" y1="211.5" x2="360.0" y2="253.5" stroke="#fbbf24" stroke-width="1.5" opacity=".5"/><circle cx="285.0" cy="187.0" r="4.5" fill="#f472b6"/><circle cx="285.0" cy="173.0" r="4.5" fill="#f472b6"/><line x1="315.0" y1="180.0" x2="255.0" y2="180.0" stroke="#fbbf24" stroke-width="1.5" opacity=".5"/><circle cx="435.0" cy="180.0" r="7.5" fill="none" stroke="#f87171" stroke-width="2"/><text x="455.0" y="184.0" fill="#f87171" font-size="11.5" text-anchor="start" font-weight="400">hole</text><text x="360" y="332" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">ذرة شوائب ثلاثية (B) وسط ذرات سيليكون · فتحة ناتجة عن رابطة ناقصة</text></svg></div>
  <figcaption>A trivalent impurity atom (B) among four silicon atoms: three electrons went into bonds and the fourth bond is short, which leaves a hole. That is why these impurities are called <b>acceptor</b> atoms.
    <div class="ar">ذرة شوائب ثلاثية وسط أربع ذرات سيليكون: تلات إلكترونات دخلت الروابط والرابعة ناقصة فبتفضل فتحة، وعشان كده الشوائب دي اسمها ذرات قابلة.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>

<div class="grid two">
  <div class="card amber">
    <h3>The acceptor atom <span class="g">الذرة القابلة</span></h3>
    <p>A trivalent atom can <b>take</b> an electron, which is why it is called an <span class="en">acceptor atom</span><span class="g">ذرة قابلة</span>.</p>
    <p>The number of holes can be controlled precisely through the number of trivalent impurity atoms added.</p>
    <div class="ar">الذرة الثلاثية بتقدر تاخد إلكترون فاسمها ذرة قابلة، وعدد الفتحات بيتحكم فيه بعدد ذرات الشوائب الثلاثية.</div>
  </div>
  <div class="card blue">
    <h3>Why no free electron <span class="g">ليه مفيش إلكترون حر؟</span></h3>
    <p>The hole created by doping comes with <b>no conduction electron</b>. It came from a missing bond, not from an electron that escaped.</p>
    <div class="callout good"><span class="ic">✅</span><div>So p-type doping raises the holes without raising the free electrons.
      <div class="ar">يعني التشويب بالنوع P بيزوّد الفتحات من غير ما يزوّد الإلكترونات الحرة.</div>
    </div></div>
    <div class="ar">الفتحة اللي اتعملت بالتشويب مش معاها إلكترون حر، لأنها جات من رابطة ناقصة مش من إلكترون هرب.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 10 · l10-pmajority ================= */
window.STUDY_EN[10]["l10-pmajority"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The same naming, with the roles swapped.</p>
  </div>
  <div class="ar">نفس التسمية، والأدوار متبادلة.</div>
</div>

<div class="grid two">
  <div class="card violet">
    <h3>Majority carriers <span class="g">الحاملات الأغلبية</span></h3>
    <p>Most of the current carriers are <b>holes</b>, so silicon (or germanium) doped with trivalent atoms is a <b>p-type semiconductor</b>.</p>
    <p>The holes are the <span class="en">majority carriers</span><span class="g">الحاملات الأغلبية</span> in p-type material.</p>
    <div class="ar">أغلب حاملات التيار فتحات، فالمادة المشوّبة بذرات ثلاثية اسمها شبه موصل نوع P، والفتحات هي الحاملات الأغلبية.</div>
  </div>
  <div class="card amber">
    <h3>Minority carriers <span class="g">الحاملات الأقلية</span></h3>
    <p>There are also a few <b>electrons in the conduction band</b>, created when electron-hole pairs are generated thermally.</p>
    <p>Those electrons do <b>not</b> come from the trivalent impurities, which makes them the <span class="en">minority carriers</span><span class="g">الحاملات الأقلية</span> in p-type material.</p>
    <div class="callout"><span class="ic">📊</span><div>P-type: holes = many (doping plus heat) · free electrons = few (heat only).
      <div class="ar">النوع P: فتحات كتير من التشويب والحرارة، وإلكترونات حرة قليلة من الحرارة بس.</div>
    </div></div>
    <div class="ar">فيه شوية إلكترونات في نطاق التوصيل بتتعمل حراريًا، ودي مش ناتجة عن الشوائب الثلاثية فعشان كده هي الحاملات الأقلية.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="grid two">
      <div class="card blue">
        <h3>N-type <span class="g">النوع N</span></h3>
        <p><b>Impurity:</b> pentavalent — As · P · Bi · Sb.</p>
        <p><b>Majority:</b> electrons.</p>
        <p><b>Minority:</b> holes, from thermal generation only.</p>
        <div class="ar">النوع N: شوائب خماسية، والإلكترونات أغلبية، والفتحات أقلية مصدرها التوليد الحراري بس.</div>
      </div>
      <div class="card violet">
        <h3>P-type <span class="g">النوع P</span></h3>
        <p><b>Impurity:</b> trivalent — B · In · Ga.</p>
        <p><b>Majority:</b> holes.</p>
        <p><b>Minority:</b> free electrons, from thermal generation only.</p>
        <div class="ar">النوع P: شوائب ثلاثية، والفتحات أغلبية، والإلكترونات الحرة أقلية مصدرها التوليد الحراري بس.</div>
      </div>
    </div>
    <div class="ar">جدول واحد بيلمّ النوعين: الشوائب، والحاملات الأغلبية والأقلية، ومصدر الأقلية وهو التوليد الحراري في الحالتين.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[10]["l10-ntype"] = "N-type: pentavalent impurities give a spare electron";
window.STUDY_EN_TITLES[10]["l10-nmajority"] = "Majority and minority carriers in n-type";
window.STUDY_EN_TITLES[10]["l10-ptype"] = "P-type: trivalent impurities give holes";
window.STUDY_EN_TITLES[10]["l10-pmajority"] = "Majority and minority carriers in p-type";

/* ================= LECTURE 10 · 11 · l10-pn ================= */
window.STUDY_EN[10]["l10-pn"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The diode is born here. Before talking about the diode itself, look at what happens at the instant the two types are joined.</p>
  </div>
  <div class="ar">هنا بيولد الدايود، بس قبل ما نتكلم عن الدايود خلينا نفهم إيه اللي بيحصل في لحظة ما النوعين بيلتصلوا.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 320" role="img" aria-label="منطقة P و منطقة N وبينهم وصلة PN"><rect x="0" y="0" width="720" height="320" fill="#080e15"/><rect x="80" y="60" width="280" height="200" fill="#121b26" stroke="#a78bfa" stroke-width="1.5"/><rect x="360" y="60" width="280" height="200" fill="#121b26" stroke="#60a5fa" stroke-width="1.5"/><line x1="360" y1="50" x2="360" y2="270" stroke="#fbbf24" stroke-width="2.5"/><text x="220" y="84" fill="#a78bfa" font-size="13" text-anchor="middle" font-weight="400">p region · منطقة P</text><text x="500" y="84" fill="#60a5fa" font-size="13" text-anchor="middle" font-weight="400">n region · منطقة N</text><text x="360" y="44" fill="#fbbf24" font-size="12.5" text-anchor="middle" font-weight="400">pn junction</text><circle cx="120" cy="120" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="170" cy="150" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="220" cy="120" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="270" cy="160" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="140" cy="200" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="200" cy="215" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="260" cy="205" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="310" cy="130" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="160" cy="235" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="300" cy="235" r="7" fill="none" stroke="#f87171" stroke-width="2"/><circle cx="400" cy="120" r="6.5" fill="#f472b6"/><circle cx="450" cy="150" r="6.5" fill="#f472b6"/><circle cx="500" cy="120" r="6.5" fill="#f472b6"/><circle cx="550" cy="160" r="6.5" fill="#f472b6"/><circle cx="420" cy="200" r="6.5" fill="#f472b6"/><circle cx="480" cy="215" r="6.5" fill="#f472b6"/><circle cx="540" cy="205" r="6.5" fill="#f472b6"/><circle cx="590" cy="130" r="6.5" fill="#f472b6"/><circle cx="440" cy="235" r="6.5" fill="#f472b6"/><circle cx="580" cy="235" r="6.5" fill="#f472b6"/><circle cx="200" cy="180" r="6" fill="#f472b6"/><text x="200" y="166" fill="#2dd4bf" font-size="10.5" text-anchor="middle" font-weight="400">e⁻</text><circle cx="520" cy="180" r="6" fill="none" stroke="#f87171" stroke-width="1.8"/><text x="520" y="164" fill="#f87171" font-size="10.5" text-anchor="middle" font-weight="400">hole</text><text x="220" y="290" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">حاملات الأغلبية: فتحات · وأقلية: إلكترونات</text><text x="500" y="290" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">حاملات الأغلبية: إلكترونات · وأقلية: فتحات</text></svg></div>
  <figcaption>A doped piece of silicon: the left half is p-type (holes in the majority) and the right half is n-type (electrons in the majority). The boundary between them is the <b>PN junction</b>, and the diode is made of it.
    <div class="ar">قطعة سيليكون مشوّبة: النص الشمال نوع P والفتحات أغلبية، والنص اليمين نوع N والإلكترونات أغلبية، والحد الفاصل بينهم هو الوصلة PN ومنها بيتولد الدايود.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">Both are electrically neutral before they touch · what differs is the kind of carrier</span></div>
</figure>

<div class="grid two">
  <div class="card violet">
    <h3>P-type material <span class="g">مادة النوع P</span></h3>
    <p>Made of silicon atoms plus trivalent impurity atoms such as boron. Each boron atom <b>adds a hole</b> when it bonds with the silicon.</p>
    <p>Since the number of protons equals the number of electrons across the whole material, there is no net charge: the material is <b>neutral</b>.</p>
    <div class="ar">بتتكوّن من سيليكون وذرات شوائب ثلاثية زي البورون، وذرة البورون بتضيف فتحة لما بترتبط، والمادة متعادلة لأن عدد البروتونات يساوي عدد الإلكترونات.</div>
  </div>
  <div class="card blue">
    <h3>N-type material <span class="g">مادة النوع N</span></h3>
    <p>Made of silicon atoms plus pentavalent impurity atoms such as antimony. Each impurity atom <b>releases an electron</b> when it bonds with four silicon atoms.</p>
    <p>Again protons equal electrons, free electrons included, so the material is <b>neutral</b>.</p>
    <div class="ar">بتتكوّن من سيليكون وذرات شوائب خماسية زي الأنتيمون، وذرة الشوائب بتحرّر إلكترون لما بترتبط بأربع ذرات سيليكون، والمادة برضه متعادلة.</div>
  </div>
  <div class="card amber">
    <h3>The moment they meet <span class="g">لحظة الوصل</span></h3>
    <p>Dope one piece of pure silicon so that part of it is n-type and part is p-type, and a <b>PN junction</b> forms at the boundary between the two regions. The <b>diode</b> is born.</p>
    <div class="callout good"><span class="ic">💡</span><div>A diode is not something you assemble. The diode <b>is that same piece of silicon</b> once it holds a p region, an n region and a junction between them.
      <div class="ar">الدايود مش حاجة بتتركّب، الدايود هو نفس قطعة السيليكون لما يكون فيها منطقة P ومنطقة N ووصلة بينهم.</div>
    </div></div>
    <div class="ar">لو قطعة سيليكون نقية اتشوّبت بحيث جزء يبقى نوع N والجزء التاني نوع P، بتتكوّن وصلة PN عند الحد الفاصل والدايود بيتولد.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 12 · l10-depletion ================= */
window.STUDY_EN[10]["l10-depletion"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The instant the junction exists, electrons start crossing from N to P and leave ions behind them. The strip in the middle empties of carriers, and that strip is the <b>depletion region</b>.</p>
  </div>
  <div class="ar">أول ما الوصلة تتكوّن، الإلكترونات بتبدأ تعبر من N لـ P وتسيب وراها أيونات، والمنطقة اللي في النص بتفضى من الحاملات فاسمها منطقة النضوب.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 330" role="img" aria-label="منطقة النضوب بين P و N بأيونات سالبة وموجبة وجهد حاجز"><rect x="0" y="0" width="720" height="330" fill="#080e15"/><defs><marker id="L10s8-arwDP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><rect x="70" y="70" width="215" height="190" fill="#121b26" stroke="#a78bfa" stroke-width="1.5"/><rect x="285" y="70" width="150" height="190" fill="rgba(251,191,36,.10)" stroke="#fbbf24" stroke-width="1.5"/><rect x="435" y="70" width="215" height="190" fill="#121b26" stroke="#60a5fa" stroke-width="1.5"/><text x="177" y="94" fill="#a78bfa" font-size="12.5" text-anchor="middle" font-weight="400">p region</text><text x="360" y="94" fill="#fbbf24" font-size="12" text-anchor="middle" font-weight="400">depletion region</text><text x="542" y="94" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">n region</text><circle cx="318" cy="118" r="9" fill="none" stroke="#f87171" stroke-width="1.8"/><text x="318" y="122" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">−</text><circle cx="402" cy="118" r="9" fill="none" stroke="#2dd4bf" stroke-width="1.8"/><text x="402" y="122" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">+</text><circle cx="318" cy="142" r="9" fill="none" stroke="#f87171" stroke-width="1.8"/><text x="318" y="146" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">−</text><circle cx="402" cy="142" r="9" fill="none" stroke="#2dd4bf" stroke-width="1.8"/><text x="402" y="146" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">+</text><circle cx="318" cy="166" r="9" fill="none" stroke="#f87171" stroke-width="1.8"/><text x="318" y="170" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">−</text><circle cx="402" cy="166" r="9" fill="none" stroke="#2dd4bf" stroke-width="1.8"/><text x="402" y="170" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">+</text><circle cx="318" cy="190" r="9" fill="none" stroke="#f87171" stroke-width="1.8"/><text x="318" y="194" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">−</text><circle cx="402" cy="190" r="9" fill="none" stroke="#2dd4bf" stroke-width="1.8"/><text x="402" y="194" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">+</text><circle cx="318" cy="214" r="9" fill="none" stroke="#f87171" stroke-width="1.8"/><text x="318" y="218" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">−</text><circle cx="402" cy="214" r="9" fill="none" stroke="#2dd4bf" stroke-width="1.8"/><text x="402" y="218" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">+</text><circle cx="318" cy="238" r="9" fill="none" stroke="#f87171" stroke-width="1.8"/><text x="318" y="242" fill="#f87171" font-size="12" text-anchor="middle" font-weight="400">−</text><circle cx="402" cy="238" r="9" fill="none" stroke="#2dd4bf" stroke-width="1.8"/><text x="402" y="242" fill="#2dd4bf" font-size="12" text-anchor="middle" font-weight="400">+</text><circle cx="110" cy="140" r="6" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="160" cy="180" r="6" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="120" cy="220" r="6" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="200" cy="235" r="6" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="250" cy="140" r="6" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="240" cy="190" r="6" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="470" cy="140" r="6" fill="#f472b6"/><circle cx="520" cy="180" r="6" fill="#f472b6"/><circle cx="480" cy="220" r="6" fill="#f472b6"/><circle cx="560" cy="235" r="6" fill="#f472b6"/><circle cx="600" cy="150" r="6" fill="#f472b6"/><circle cx="570" cy="200" r="6" fill="#f472b6"/><circle cx="480" cy="250" r="6" fill="#f472b6"><animate attributeName="cx" values="480;300;300" keyTimes="0;0.55;1" dur="5s" repeatCount="indefinite"/></circle><path d="M470 268 H360" stroke="#2dd4bf" stroke-width="1.8" marker-end="url(#L10s8-arwDP)" opacity=".8"/><text x="415" y="286" fill="#2dd4bf" font-size="11.5" text-anchor="middle" font-weight="400">diffusion · انتشار الإلكترونات</text><path d="M285 40 H435" stroke="#fbbf24" stroke-width="1.4" marker-start="url(#L10s8-arwDP)" marker-end="url(#L10s8-arwDP)"/><text x="360" y="32" fill="#fbbf24" font-size="12" text-anchor="middle" font-weight="400">Barrier potential · جهد الحاجز</text><text x="360" y="304" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">منطقة النضوب: أيونات سالبة ناحية P وأيونات موجبة ناحية N · مفيش حاملات</text></svg></div>
  <figcaption>The depletion region: a layer of negative ions on the p side and positive ions on the n side, with no free carriers between them. The electric field across it blocks diffusion, and the voltage difference is the <b>barrier potential</b>.
    <div class="ar">منطقة النضوب: طبقة أيونات سالبة ناحية P وطبقة أيونات موجبة ناحية N ومن غير حاملات حرة، وبينهم مجال كهربي بيمنع الانتشار، وفرق الجهد ده هو جهد الحاجز.</div>
  </figcaption>
  <div class="ctrl"><button type="button" data-pause>Pause / resume the motion</button></div>
</figure>

<div class="grid two">
  <div class="card blue">
    <h3>Diffusion <span class="g">الانتشار</span></h3>
    <p>The free electrons in the n region move <b>randomly</b> in every direction. At the moment the junction forms, the electrons nearest the junction start to <b>diffuse</b> across into the p region and recombine with the holes near it.</p>
    <p>The n region loses free electrons, and a layer of <b>positive charge</b> builds up near the junction: the pentavalent ions left behind.</p>
    <div class="ar">الإلكترونات الحرة في منطقة N بتتحرك عشوائيًا، واللي قريب من الوصلة بيبدأ ينتشر عبر الوصلة لمنطقة P ويتحد مع الفتحات، فمنطقة N بتفقد إلكترونات وتتكوّن طبقة شحنات موجبة قرب الوصلة.</div>
  </div>
  <div class="card violet">
    <h3>The opposite layer <span class="g">الشحنات المتقابلة</span></h3>
    <p>At the same time, as electrons cross, the p region loses holes because electrons and holes combine there, so a layer of <b>negative charge</b> builds up near the junction: the trivalent ions.</p>
    <p>Those two layers, positive and negative, are what make the <b>depletion region</b>.</p>
    <div class="callout"><span class="ic">📖</span><div>The word <b>depletion</b> means emptied out: the strip near the junction has been <b>drained of charge carriers</b>, electrons and holes both, by diffusion across the junction.
      <div class="ar">كلمة نضوب معناها فراغ: المنطقة قرب الوصلة بقت مفرّغة من حاملات الشحنة بسبب الانتشار عبر الوصلة.</div>
    </div></div>
    <div class="ar">وبنفس الوقت منطقة P بتفقد فتحات لأن الإلكترونات والفتحات بتتحد، فتتكوّن طبقة شحنات سالبة قرب الوصلة، والطبقيتين هما منطقة النضوب.</div>
  </div>
  <div class="card amber">
    <h3>Why diffusion stops <span class="g">ليه الانتشار بيقف؟</span></h3>
    <p>After the first wave of electrons, the depletion region keeps widening until <b>equilibrium</b> is reached and no further electrons diffuse across.</p>
    <p>The reason: every electron that crosses adds more positive and negative charge near the junction, until the net negative charge in the depletion region <b>repels</b> any further electron flow. Like charges push back, and diffusion stops.</p>
    <div class="ar">بعد الموجة الأولى منطقة النضوب بتتوسّع لحد ما يحصل اتزان، لأن كل إلكترون بيعبر بيزوّد الشحنات قرب الوصلة، ولحد ما الشحنة السالبة الكلية بتطرد أي انتشار إضافي فالانتشار بيقف.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 13 · l10-barrier ================= */
window.STUDY_EN[10]["l10-barrier"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Two charged layers facing each other make a field, and that field is a wall standing in the way of the free electrons.</p>
  </div>
  <div class="ar">طبقتين مشحونتين قدام بعض بيكوّنوا مجال، والمجال ده حاجز في طريق الإلكترونات الحرة.</div>
</div>

<div class="grid two">
  <div class="card amber">
    <h3>The electric field <span class="g">المجال الكهربي</span></h3>
    <p>Inside the depletion region there is a lot of positive charge on one side of the junction and a lot of negative charge on the other. The force between those opposite charges sets up an <span class="en">electric field</span><span class="g">مجال كهربي</span>.</p>
    <p>That field is a <b>barrier</b> to the free electrons in the n region: energy has to be spent for an electron to cross it.</p>
    <div class="ar">في منطقة النضوب شحنات موجبة كتير على جنب وشحنات سالبة كتير على الجنب التاني، والقوى بينهم بتكوّن مجال كهربي، والمجال ده حاجز للإلكترونات الحرة في منطقة N.</div>
  </div>
  <div class="card cyan">
    <h3>What the barrier is <span class="g">تعريف جهد الحاجز</span></h3>
    <p>The <b>voltage difference</b> of the electric field across the depletion region is the <span class="en">barrier potential</span><span class="g">جهد الحاجز</span>: the amount of voltage needed to move electrons across that field.</p>
    <div class="formula">
      <span class="lbl">BARRIER POTENTIAL</span>
      <div class="fx">V_barrier = f(material, doping, temperature)</div>
      <div class="legend"><span><i>material</i> the semiconductor used</span><span><i>doping</i> how heavily it is doped</span><span><i>temperature</i> the junction temperature</span></div>
    </div>
    <p class="muted">External energy must be applied for electrons to cross the electric field barrier in the depletion region.</p>
    <div class="ar">فرق الجهد للمجال الكهربي عبر منطقة النضوب هو جهد الحاجز، وهو كمية الجهد المطلوبة عشان تحرّك إلكترونات عبر المجال ده.</div>
  </div>
</div>

<div class="grid">
  <div class="card violet">
    <h3>What it depends on <span class="g">العوامل اللي بيعتمد عليها</span></h3>
    <ul>
      <li>The <b>type of semiconductor material</b> <span class="g">نوع المادة</span>: germanium is not silicon.</li>
      <li>The <b>amount of doping</b> <span class="g">مقدار التشويب</span>.</li>
      <li>The <b>temperature</b> <span class="g">درجة الحرارة</span>.</li>
    </ul>
    <div class="callout"><span class="ic">🌡️</span><div>Heat cuts both ways: it generates more carriers and it lowers the barrier. That is why a diode's readings drift as it warms up.
      <div class="ar">الحرارة بتولّد حاملات أكتر وبتقلّل جهد الحاجز، عشان كده قراءات الدايود بتتغير مع السخونة.</div>
    </div></div>
    <div class="ar">جهد الحاجز بيعتمد على نوع المادة، ومقدار التشويب، ودرجة الحرارة.</div>
  </div>
</div>
`;

/* ================= LECTURE 10 · 14 · l10-summary ================= */
window.STUDY_EN[10]["l10-summary"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Half a page, and the whole lecture is in it.</p></div>
  <div class="ar">خلاصة في نص صفحة.</div>
</div>

<div class="grid">
  <div class="card"><h3>Bands <span class="g">النطاقات</span></h3>
    <p>An atom's electrons exist only inside prescribed bands, and the gaps between them hold no electrons at all.</p>
    <div class="ar">إلكترونات الذرة بتوجد في نطاقات محددة بس، وبينها فجوات مفيش فيها إلكترونات.</div></div>
  <div class="card"><h3>Heat <span class="g">الحرارة</span></h3>
    <p>Room temperature is enough for electrons to cross the gap into the conduction band and leave holes behind.</p>
    <div class="ar">حرارة الغرفة كفاية إن إلكترونات تعبر الفجوة لنطاق التوصيل وتترك فتحات.</div></div>
  <div class="card"><h3>Electron-hole pair <span class="g">زوج إلكترون-فتحة</span></h3>
    <p>One electron in the conduction band plus one hole in the valence band. Recombination is the reverse.</p>
    <div class="ar">إلكترون في نطاق التوصيل وفتحة في نطاق التكافؤ، وإعادة الاتحاد عكسها.</div></div>
  <div class="card"><h3>Two currents <span class="g">تيارين</span></h3>
    <p>Electron current in the conduction band plus hole current in the valence band.</p>
    <div class="ar">تيار إلكترونات في نطاق التوصيل وتيار فتحات في نطاق التكافؤ.</div></div>
  <div class="card"><h3>Doping <span class="g">التشويب</span></h3>
    <p>Adding measured impurities to raise the number of current carriers. Two kinds: N and P.</p>
    <div class="ar">إضافة شوائب محسوبة لزيادة حاملات التيار، ونوعان: N و P.</div></div>
  <div class="card"><h3>N-type <span class="g">النوع N</span></h3>
    <p>Pentavalent impurities (As · P · Bi · Sb) are donor atoms ⟹ electrons in the majority, holes in the minority.</p>
    <div class="ar">شوائب خماسية هي ذرات مانحة، فالإلكترونات أغلبية والفتحات أقلية.</div></div>
  <div class="card"><h3>P-type <span class="g">النوع P</span></h3>
    <p>Trivalent impurities (B · In · Ga) are acceptor atoms ⟹ holes in the majority, electrons in the minority.</p>
    <div class="ar">شوائب ثلاثية هي ذرات قابلة، فالفتحات أغلبية والإلكترونات أقلية.</div></div>
  <div class="card"><h3>The PN junction <span class="g">الوصلة PN</span></h3>
    <p>A p region plus an n region makes a diode. Both are electrically neutral before they are joined.</p>
    <div class="ar">منطقة P ومنطقة N بيعملوا دايود، والاتنين متعادلين كهربيًا قبل الوصل.</div></div>
  <div class="card"><h3>Depletion region <span class="g">منطقة النضوب</span></h3>
    <p>Negative ions on the p side, positive on the n side, no carriers inside, and an electric field between them.</p>
    <div class="ar">أيونات سالبة ناحية P وموجبة ناحية N، ومفيش حاملات، وبينهم مجال كهربي.</div></div>
  <div class="card"><h3>Barrier potential <span class="g">جهد الحاجز</span></h3>
    <p>The voltage that must be applied for electrons to cross. It depends on the material, the doping and the temperature.</p>
    <div class="ar">فرق الجهد اللي لازم يتطبّق عشان الإلكترونات تعدّي، وبيعتمد على المادة والتشويب والحرارة.</div></div>
</div>
`;

window.STUDY_EN_TITLES[10]["l10-pn"] = "The PN junction: when the two types meet";
window.STUDY_EN_TITLES[10]["l10-depletion"] = "How the depletion region forms";
window.STUDY_EN_TITLES[10]["l10-barrier"] = "The barrier potential";
window.STUDY_EN_TITLES[10]["l10-summary"] = "Lecture recap in half a page";

/* ================= LECTURE 11 · 01 · l11-map ================= */
window.STUDY_EN[11] = window.STUDY_EN[11] || {};

window.STUDY_EN[11]["l11-map"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Three parts: how a diode works, what it looks like, and how it is connected in a circuit.</p></div>
  <div class="ar">تلات أجزاء: تشغيل الدايود، وأشكاله، وتوصيلاته في الدائرة.</div>
</div>

<div class="grid">
  <div class="card cyan"><h3>1 · Diode operation <span class="g">تشغيل الدايود</span></h3>
    <p>What it is, what it is made of, and what biasing means.</p>
    <div class="ar">إيه هو، ومن إيه بيتكوّن، وإيه معنى الانحياز.</div></div>
  <div class="card blue"><h3>2 · Typical packages <span class="g">الأشكال الشكلية</span></h3>
    <p>The common physical shapes, and how to tell the anode from the cathode on the body.</p>
    <div class="ar">أشهر أشكال الدايودات، وإزاي تعرف الأنود من الكاثود على العلبة.</div></div>
  <div class="card amber"><h3>3 · Diode connections <span class="g">توصيلات الدايود</span></h3>
    <p>Three states: <span class="en">no applied bias</span><span class="g">بدون انحياز</span>, <span class="en">reverse bias</span><span class="g">انحياز عكسي</span>, <span class="en">forward bias</span><span class="g">انحياز أمامي</span>.</p>
    <div class="ar">تلات حالات: بدون انحياز، وانحياز عكسي، وانحياز أمامي.</div></div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🎯</span><div>The question you will be able to answer by the end: <b>why does a diode conduct one way and block the other?</b> The whole answer lives in the <b>width of the depletion region</b>.
      <div class="ar">السؤال اللي هتقدر تجاوب عليه بعد المحاضرة: ليه الدايود بيوصّل في اتجاه ويمنع في التاني؟ الإجابة كلها في عرض منطقة النضوب.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 11 · 02 · l11-operation ================= */
window.STUDY_EN[11]["l11-operation"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A diode conducts in one direction and blocks in the other, and that is the whole basis of its use. The act of applying voltage to make it do one or the other is <span class="en">biasing</span><span class="g">الانحياز</span>.</p>
  </div>
  <div class="ar">قدرة الدايود على توصيل التيار في اتجاه ومنعه في الاتجاه التاني هي أساس عمله، والعملية دي اسمها الانحياز.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 350" role="img" aria-label="تركيب الدايود: منطقة p أنود ومنطقة n كاثود ومنطقة نضوب بينهم ورمز الدايود"><rect x="0" y="0" width="720" height="350" fill="#080e15"/><rect x="140" y="90" width="200" height="140" fill="#121b26" stroke="#a78bfa" stroke-width="1.4"/><rect x="400" y="90" width="200" height="140" fill="#121b26" stroke="#60a5fa" stroke-width="1.4"/><rect x="340" y="90" width="60" height="140" fill="rgba(251,191,36,.10)" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="356" cy="112.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="356" y="116.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="384" cy="112.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="384" y="116.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="356" cy="148.7" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="356" y="152.66666666666666" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="384" cy="148.7" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="384" y="152.66666666666666" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="356" cy="185.3" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="356" y="189.33333333333331" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="384" cy="185.3" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="384" y="189.33333333333331" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="356" cy="222.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="356" y="226.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="384" cy="222.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="384" y="226.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><text x="240.0" y="80" fill="#a78bfa" font-size="12.5" text-anchor="middle" font-weight="400">p region · anode</text><text x="500.0" y="80" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">n region · cathode</text><text x="370.0" y="248" fill="#fbbf24" font-size="11.5" text-anchor="middle" font-weight="400">depletion</text><line x1="70" y1="160" x2="140" y2="160" stroke="#3f5568" stroke-width="3"/><line x1="600" y1="160" x2="670" y2="160" stroke="#3f5568" stroke-width="3"/><text x="86" y="150" fill="#2dd4bf" font-size="15" text-anchor="middle" font-weight="400">A</text><text x="86" y="182" fill="#6b8199" font-size="11" text-anchor="middle" font-weight="400">anode</text><text x="650" y="150" fill="#2dd4bf" font-size="15" text-anchor="middle" font-weight="400">K</text><text x="646" y="182" fill="#6b8199" font-size="11" text-anchor="middle" font-weight="400">cathode</text><circle cx="170" cy="120" r="6.5" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="210" cy="150" r="6.5" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="250" cy="190" r="6.5" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="290" cy="130" r="6.5" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="320" cy="200" r="6.5" fill="none" stroke="#f87171" stroke-width="1.8"/><circle cx="430" cy="120" r="6" fill="#f472b6"/><circle cx="470" cy="150" r="6" fill="#f472b6"/><circle cx="510" cy="190" r="6" fill="#f472b6"/><circle cx="550" cy="130" r="6" fill="#f472b6"/><circle cx="580" cy="200" r="6" fill="#f472b6"/><line x1="250" y1="290" x2="250" y2="330" stroke="#2dd4bf" stroke-width="2.5"/><polygon points="250,290 300,310 250,330" fill="none" stroke="#2dd4bf" stroke-width="2.5"/><line x1="300" y1="288" x2="300" y2="332" stroke="#2dd4bf" stroke-width="3"/><line x1="200" y1="310" x2="250" y2="310" stroke="#2dd4bf" stroke-width="2.5"/><line x1="300" y1="310" x2="350" y2="310" stroke="#2dd4bf" stroke-width="2.5"/><text x="400" y="314" fill="#6b8199" font-size="12" text-anchor="start" font-weight="400">رمز الدايود · triangle = anode · bar = cathode</text></svg></div>
  <figcaption>Inside the diode: a p-doped half (the anode A) and an n-doped half (the cathode K), with the depletion region between them. Below, the circuit symbol, its arrow pointing from anode to cathode.
    <div class="ar">تركيب الدايود: نص مشوّب نوع p وهو الأنود، ونص نوع n وهو الكاثود، وبينهم منطقة النضوب، وتحته رمز الدايود في الدوائر والمثلث بيشاور من الأنود للكاثود.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">p = anode · n = cathode · the allowed direction is A to K</span></div>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>The core idea <span class="g">الفكرة الأساسية</span></h3>
    <p>A diode can <b>conduct current in one direction</b> and block it in the other, and that property is essential to how a great many circuits work.</p>
    <p>The act of setting up those conditions is <span class="en">biasing</span><span class="g">الانحياز</span>.</p>
    <div class="ar">الدايود بيوصّل في اتجاه ويمنع في التاني، والحاجة دي أساسية في تشغيل أنواع كتير من الدوائر، والعملية اسمها الانحياز.</div>
  </div>
  <div class="card blue">
    <h3>Construction <span class="g">تركيبه</span></h3>
    <p>A modern diode is a <span class="en">two-terminal</span><span class="g">طرفين</span> semiconductor device built from two doped silicon regions with a <b>p-n junction</b> between them.</p>
    <p>It is made from a small piece of semiconductor, usually silicon: one half doped <b>p</b>, the other doped <b>n</b>, with a p-n junction and a depletion region between them.</p>
    <div class="ar">الدايود جهاز شبه موصل بطرفين، بيتكوّن من منطقتين مشوّبتين بينهم وصلة p-n، وبيتصنع من قطعة صغيرة من السيليكون نصها p ونصها n.</div>
  </div>
  <div class="card amber">
    <h3>Anode and cathode <span class="g">الأنود والكاثود</span></h3>
    <ul>
      <li>The <b>p</b> region is the <span class="en">anode (A)</span><span class="g">الأنود</span>, connected to one terminal.</li>
      <li>The <b>n</b> region is the <span class="en">cathode (K)</span><span class="g">الكاثود</span>, connected to the other.</li>
    </ul>
    <div class="callout good"><span class="ic">✅</span><div>Learn it letter by letter: <b>P = Anode</b> and <b>N = Cathode</b>. Swap them and every answer you give about biasing comes out backwards.
      <div class="ar">احفظها بالحرف: P هو الأنود و N هو الكاثود. لو عكستهم كل إجابات الانحياز هتبقى بالعكس.</div>
    </div></div>
    <div class="ar">منطقة p اسمها الأنود ومنطقة n اسمها الكاثود، وكل واحدة موصولة بطرف.</div>
  </div>
</div>
`;

/* ================= LECTURE 11 · 03 · l11-packages ================= */
window.STUDY_EN[11]["l11-packages"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Diodes come in many shapes, but in every one of them you have to know where the cathode is. The mark on the body is your guide.</p>
  </div>
  <div class="ar">الدايود ليه أشكال كتير، لكن في كل شكل لازم تعرف فين الكاثود، والعلامة على العلبة هي دليلك.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 270" role="img" aria-label="ثلاثة أشكال لعلب الدايود وعلامة الكاثود"><rect x="0" y="0" width="720" height="270" fill="#080e15"/><rect x="70" y="110" width="150" height="50" rx="12" fill="#1a2530" stroke="#6b8199" stroke-width="1.6"/><rect x="70" y="110" width="16" height="50" rx="6" fill="#fbbf24"/><line x1="40" y1="135" x2="70" y2="135" stroke="#3f5568" stroke-width="2.5"/><line x1="220" y1="135" x2="250" y2="135" stroke="#3f5568" stroke-width="2.5"/><text x="145" y="190" fill="#fbbf24" font-size="12" text-anchor="middle" font-weight="400">band = cathode</text><text x="145" y="86" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">cylinder + band</text><rect x="300" y="100" width="120" height="70" rx="8" fill="#1a2530" stroke="#6b8199" stroke-width="1.6"/><rect x="300" y="100" width="22" height="26" rx="4" fill="#fbbf24"/><line x1="270" y1="135" x2="300" y2="135" stroke="#3f5568" stroke-width="2.5"/><line x1="420" y1="135" x2="450" y2="135" stroke="#3f5568" stroke-width="2.5"/><text x="360" y="190" fill="#fbbf24" font-size="12" text-anchor="middle" font-weight="400">tab = cathode</text><text x="360" y="86" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">tab package</text><circle cx="590" cy="135" r="42" fill="#1a2530" stroke="#6b8199" stroke-width="1.6"/><circle cx="590" cy="135" r="10" fill="#fbbf24"/><line x1="530" y1="135" x2="548" y2="135" stroke="#3f5568" stroke-width="2.5"/><text x="590" y="196" fill="#fbbf24" font-size="12" text-anchor="middle" font-weight="400">case = cathode</text><text x="590" y="86" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">stud / case</text><text x="360" y="240" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">العلامة على العلبة بتحدد الكاثود K · والشكل بيختلف حسب النوع</text></svg></div>
  <figcaption>Common shapes of <span class="en">through-hole</span><span class="g">مثبّتة عبر الفتحات</span> diodes: a cylinder with a band, a package with a tab, and a metal case. Every shape marks the cathode one way or another.
    <div class="ar">أشكال شائعة للدايودات المثبّتة عبر الفتحات: أسطوانة بباند، وعلبة بلسان، وعلبة معدنية، وفي كل شكل الكاثود متعلّم بعلامة.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">The mark = cathode · no mark, then the terminal tied to the case is the cathode</span></div>
</figure>

<div class="grid two">
  <div class="card">
    <h3>The shapes <span class="g">الأشكال</span></h3>
    <p>Several physical shapes are common for <span class="en">through-hole mounted</span><span class="g">مثبّتة عبر الفتحات</span> diodes.</p>
    <p>The anode A and cathode K are marked on the diode in different ways depending on the package.</p>
    <div class="ar">فيه كذا شكل فيزيائي شائع للدايودات المثبّتة عبر الفتحات، والأنود والكاثود بيتعلّموا بطرق مختلفة حسب نوع العلبة.</div>
  </div>
  <div class="card amber">
    <h3>Finding the cathode <span class="g">إزاي تعرف الكاثود؟</span></h3>
    <ul>
      <li>The cathode is usually marked with a <span class="en">band</span><span class="g">باند</span>, a <span class="en">tab</span><span class="g">لسان</span>, or some other mark on the body.</li>
      <li>In packages where one terminal is tied to the <span class="en">case</span><span class="g">الجسم</span>, the case itself is the <b>cathode</b>.</li>
    </ul>
    <div class="callout warn"><span class="ic">🔧</span><div>In practice: the silver band on the cylinder faces the cathode. Fit the diode the wrong way round and the circuit will not do what you expect.
      <div class="ar">عمليًا: الباند الفضي على الأسطوانة بيقابل الكاثود، ولو ركّبت الدايود بالعكس الدائرة مش هتشتغل زي ما تتوقع.</div>
    </div></div>
    <div class="ar">الكاثود بيتعلّم بباند أو لسان أو علامة على العلبة، ولو الطرف متصل بالجسم فالجسم نفسه هو الكاثود.</div>
  </div>
</div>
`;

/* ================= LECTURE 11 · 04 · l11-connections ================= */
window.STUDY_EN[11]["l11-connections"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Before any voltage is applied, one fact is settled: the moment the two materials are joined, a depletion region forms. After that there are only three choices.</p>
  </div>
  <div class="ar">قبل ما نطبّق أي جهد، في نقطة أساسية: لحظة ما المادتين بيتوصلوا منطقة النضوب بتتكوّن، وبعدها عندنا تلات اختيارات بس.</div>
</div>

<div class="grid two">
  <div class="card blue">
    <h3>The depletion region <span class="g">منطقة النضوب</span></h3>
    <p>The moment the two materials are joined, electrons and holes recombine at the junction, so the strip near it ends up <b>short of free carriers</b>.</p>
    <p>That strip holds <span class="en">uncovered ions</span><span class="g">أيونات مكشوفة</span>, positive on one side and negative on the other, and it is called the <b>depletion region</b> because it is depleted of free carriers.</p>
    <div class="ar">لحظة ما المادتين بيتوصلوا الإلكترونات والفتحات بتتحد عند الوصلة، فالمنطقة قربها بيبقى فيها نقص في الحاملات الحرة وفيها أيونات موجبة وسالبة مكشوفة، واسمها منطقة النضوب.</div>
  </div>
  <div class="card amber">
    <h3>Biasing <span class="g">الانحياز</span></h3>
    <p><span class="en">Biasing</span><span class="g">الانحياز</span> means <b>applying an external voltage</b> across the device's terminals to get a response out of it.</p>
    <p>That leaves exactly three possibilities:</p>
    <ol>
      <li>no bias <span class="g">بدون انحياز</span> ⟹ V_D = 0</li>
      <li>forward bias <span class="g">انحياز أمامي</span> ⟹ V_D &gt; 0</li>
      <li>reverse bias <span class="g">انحياز عكسي</span> ⟹ V_D &lt; 0</li>
    </ol>
    <div class="ar">الانحياز معناه تطبيق جهد خارجي على طرفي الجهاز، وده بيسيب تلات حالات: بدون انحياز، وانحياز أمامي، وانحياز عكسي.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🧭</span><div>The order the slides use is: no bias, then reverse bias, then forward bias. The next sections follow that same order.
      <div class="ar">ترتيب الحالات في السلايدات: بدون انحياز، وبعده الانحياز العكسي، وبعده الأمامي، وإحنا ماشيين بنفس الترتيب.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 11 · 05 · l11-nobias ================= */
window.STUDY_EN[11]["l11-nobias"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>No external voltage. The diode sits at equilibrium, with two tiny currents flowing in opposite directions and cancelling each other out.</p>
  </div>
  <div class="ar">مفيش جهد خارجي، والدايود في حالة اتزان، وفيه تيارات صغيرة جدًا في الاتجاهين بيلغوا بعض.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 360" role="img" aria-label="دايود بدون جهد مطبّق وحاجز ثابت"><rect x="0" y="0" width="720" height="360" fill="#080e15"/><defs><marker id="L11s3-arwBno" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><rect x="200" y="80" width="145" height="120" fill="#121b26" stroke="#a78bfa" stroke-width="1.4"/><rect x="415" y="80" width="145" height="120" fill="#121b26" stroke="#60a5fa" stroke-width="1.4"/><rect x="345" y="80" width="70" height="120" fill="rgba(251,191,36,.10)" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="361" cy="102.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="361" y="106.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="399" cy="102.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="399" y="106.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="361" cy="132.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="361" y="136.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="399" cy="132.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="399" y="136.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="361" cy="162.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="361" y="166.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="399" cy="162.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="399" y="166.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="361" cy="192.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="361" y="196.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="399" cy="192.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="399" y="196.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><text x="275" y="68" fill="#a78bfa" font-size="12.5" text-anchor="middle" font-weight="400">p · anode</text><text x="495" y="68" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">n · cathode</text><path d="M 200.0 140.0 L 160.0 140.0 L 160.0 300.0 L 300.0 300.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 560.0 140.0 L 600.0 140.0 L 600.0 300.0 L 460.0 300.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><text x="380" y="300" fill="#2dd4bf" font-size="15" text-anchor="middle" font-weight="400">V_D = 0</text><text x="380" y="326" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">no applied bias · مفيش جهد مطبّق</text><path d="M470 140 H430" stroke="#f87171" stroke-width="2.2" marker-end="url(#L11s3-arwBno)"/><path d="M446 126 L458 154 M458 126 L446 154" stroke="#f87171" stroke-width="2.2"/><text x="470" y="116" fill="#f87171" font-size="11.5" text-anchor="middle" font-weight="400">majority blocked</text><path d="M420 180 H360" stroke="#34d399" stroke-width="2" marker-end="url(#L11s3-arwBno)"/><text x="210" y="196" fill="#34d399" font-size="11.5" text-anchor="start" font-weight="400">minority pass</text></svg></div>
  <figcaption>No bias: the diode voltage is zero and the depletion region sits at its natural width. Minority carriers cross freely, while majority carriers cannot get past the ion barrier.
    <div class="ar">بدون انحياز: جهد الدايود صفر ومنطقة النضوب بعرضها الطبيعي، وحاملات الأقلية بتعدّي بحرية أما الأغلبية فمش قادرة تعبر حاجز الأيونات.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">V_D = 0 · the two flows cancel, so the net current is zero</span></div>
</figure>

<div class="grid two">
  <div class="card amber">
    <h3>Sign convention <span class="g">اصطلاح الإشارة</span></h3>
    <p>If the voltage applied to the diode has the <b>same polarity</b> as the diode itself, the diode voltage is <b>positive</b>.</p>
    <p>If it is the other way round, the voltage is <b>negative</b>. The same standard applies to the defined direction of current.</p>
    <div class="formula">
      <span class="lbl">SIGN CONVENTION</span>
      <div class="fx">V_D &gt; 0 : forward &nbsp;·&nbsp; V_D &lt; 0 : reverse</div>
      <div class="legend"><span><i>+</i> at the anode</span><span><i>−</i> at the cathode</span></div>
    </div>
    <div class="ar">لو الجهد المطبّق ليه نفس قطبية الدايود يبقى موجب، ولو العكس يبقى سالب، ونفس المعايير بتنطبق على اتجاه التيار.</div>
  </div>
  <div class="card blue">
    <h3>Minority carriers <span class="g">حاملات الأقلية</span></h3>
    <p>Any minority carriers from the n material that reach the depletion region cross <b>straight through</b> into the p material.</p>
    <p>Their motion is not stopped by the barrier, because the barrier stands against the majority carriers, not against them.</p>
    <div class="ar">حاملات الأقلية من النوع n اللي بتوصل لمنطقة النضوب بتعدّي على طول للنوع p، لأن الحاجز موضوع ضد الأغلبية مش ضدهم.</div>
  </div>
  <div class="card violet">
    <h3>Majority carriers <span class="g">حاملات الأغلبية</span></h3>
    <p>The majority carriers, the electrons in the n material, have to overcome the <b>pull of the positive ion layer</b> in the n region and the <b>shield of negative ions</b> in the p region before they can migrate across into the p side.</p>
    <div class="callout"><span class="ic">⚖️</span><div>With no bias a very small number get across in each direction, the two flows are equal, and the net current is zero.
      <div class="ar">في حالة عدم الانحياز عدد قليل جدًا بيعدّي في كل اتجاه والاتنين متساويين، فصافي التيار صفر.</div>
    </div></div>
    <div class="ar">حاملات الأغلبية لازم تتغلّب على جذب طبقة الأيونات الموجبة ودرع الأيونات السالبة عشان تهاجر للنوع p.</div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[11] = {
  "l11-map": "Where this lecture is going",
  "l11-operation": "Diode operation: one direction for current",
  "l11-packages": "Typical diode packages",
  "l11-connections": "Diode connections and the three bias states",
  "l11-nobias": "No applied bias · V_D = 0 V"
};

/* ================= LECTURE 11 · 06 · l11-reverse ================= */
window.STUDY_EN[11]["l11-reverse"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Here the positive terminal goes to the cathode (n) and the negative to the anode (p). The depletion region widens and the majority current falls to almost nothing.</p>
  </div>
  <div class="ar">هنا الموجب رايح للكاثود والسالب للأنود، والنتيجة إن منطقة النضوب بتتوسّع وتيار الأغلبية بيقرب من الصفر.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 380" role="img" aria-label="دايود في انحياز عكسي ومنطقة نضوب متوسعة"><rect x="0" y="0" width="720" height="380" fill="#080e15"/><defs><marker id="L11s4-arwBre" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><rect x="200" y="80" width="130" height="120" fill="#121b26" stroke="#a78bfa" stroke-width="1.4"/><rect x="435" y="80" width="125" height="120" fill="#121b26" stroke="#60a5fa" stroke-width="1.4"/><rect x="330" y="80" width="105" height="120" fill="rgba(251,191,36,.10)" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="346" cy="102.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="346" y="106.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="419" cy="102.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="419" y="106.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="346" cy="132.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="346" y="136.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="419" cy="132.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="419" y="136.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="346" cy="162.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="346" y="166.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="419" cy="162.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="419" y="166.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="346" cy="192.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="346" y="196.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="419" cy="192.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="419" y="196.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><text x="275" y="68" fill="#a78bfa" font-size="12.5" text-anchor="middle" font-weight="400">p · anode</text><text x="495" y="68" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">n · cathode</text><path d="M 200.0 140.0 L 160.0 140.0 L 160.0 300.0 L 300.0 300.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 560.0 140.0 L 600.0 140.0 L 600.0 300.0 L 460.0 300.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><line x1="370" y1="278" x2="370" y2="322" stroke="#60a5fa" stroke-width="4"/><line x1="392" y1="288" x2="392" y2="312" stroke="#60a5fa" stroke-width="4"/><text x="360" y="268" fill="#60a5fa" font-size="15" text-anchor="end" font-weight="400">+</text><text x="402" y="268" fill="#60a5fa" font-size="15" text-anchor="start" font-weight="400">−</text><text x="380" y="352" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">V_D &lt; 0 · reverse bias · انحياز عكسي</text><path d="M420 172 H360" stroke="#34d399" stroke-width="2" marker-end="url(#L11s4-arwBre)"/><text x="210" y="190" fill="#34d399" font-size="11.5" text-anchor="start" font-weight="400">minority flow · I_S</text><path d="M500 140 H440" stroke="#f87171" stroke-width="2.2" marker-end="url(#L11s4-arwBre)"/><path d="M456 126 L468 154 M468 126 L456 154" stroke="#f87171" stroke-width="2.2"/><text x="500" y="116" fill="#f87171" font-size="11.5" text-anchor="start" font-weight="400">majority ≈ 0</text></svg></div>
  <figcaption>Reverse bias: the positive terminal on the cathode pulls electrons away, so the depletion region widens. Majority carriers cannot cross, minority carriers cross as before, and what flows is the small saturation current I_S.
    <div class="ar">انحياز عكسي: الموجب على الكاثود فبيسحب الإلكترونات ومنطقة النضوب بتتوسّع، وحاملات الأغلبية مش قادرة تعدّي وحاملات الأقلية بتعدّي بنفس المقدار، فالتيار العكسي تيار تشبّع صغير.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">The barrier grew · the reverse current stays almost constant</span></div>
</figure>

<div class="grid two">
  <div class="card blue">
    <h3>Why it widens <span class="g">ليه النضوب بيتوسّع؟</span></h3>
    <p>The number of uncovered positive ions in the depletion region on the n side grows, because the large number of free electrons there is pulled towards the applied positive voltage.</p>
    <p>For similar reasons the number of uncovered negative ions grows on the p side.</p>
    <p>The net effect: the <b>depletion region widens</b>.</p>
    <div class="ar">عدد الأيونات الموجبة المكشوفة بيزيد ناحية n بسبب انجذاب الإلكترونات الحرة للجهد الموجب، والأيونات السالبة بتزيد ناحية p، فمنطقة النضوب بتتوسّع.</div>
  </div>
  <div class="card amber">
    <h3>Majority carriers <span class="g">حاملات الأغلبية</span></h3>
    <p>That wider region puts a <b>very large</b> barrier in front of the majority carriers, and their flow drops to practically <b>zero</b>.</p>
    <div class="formula">
      <span class="lbl">REVERSE BIAS</span>
      <div class="fx">I_majority ≈ 0</div>
      <div class="legend"><span><i>I_majority</i> the majority-carrier current</span></div>
    </div>
    <div class="ar">التوسّع ده بيعمل حاجز كبير جدًا على حاملات الأغلبية فبيقلّل تدفقها لحد الصفر فعليًا.</div>
  </div>
  <div class="card violet">
    <h3>Minority carriers and the reverse current <span class="g">حاملات الأقلية</span></h3>
    <p>The number of minority carriers entering the depletion region <b>does not change</b>, so they keep moving in the same quantity as they did with no applied voltage.</p>
    <p>The current that flows under reverse bias is the <span class="en">reverse saturation current</span><span class="g">تيار التشبّع العكسي</span>, written <span class="en">I_S</span>.</p>
    <div class="callout good"><span class="ic">✅</span><div>The idea to keep: reverse bias <b>widens</b> the depletion region and kills the majority current, but it does not stop the minority current, and that is what I_S is.
      <div class="ar">الفكرة اللي تحفظها: الانحياز العكسي بيوسّع النضوب وبيقتل تيار الأغلبية لكنه مش بيوقف تيار الأقلية، وده اللي بنسميه تيار التشبّع العكسي.</div>
    </div></div>
    <div class="ar">عدد حاملات الأقلية اللي بتدخل منطقة النضوب مش بيتغير، فبتفضل تتحرك بنفس المقدار، والتيار ده اسمه تيار التشبّع العكسي.</div>
  </div>
</div>
`;

/* ================= LECTURE 11 · 07 · l11-forward ================= */
window.STUDY_EN[11]["l11-forward"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Here the positive terminal goes to the anode (p) and the negative to the cathode (n). The depletion region narrows, the barrier drops, and the current rises steeply.</p>
  </div>
  <div class="ar">هنا الموجب رايح للأنود والسالب للكاثود، فالنتيجة إن منطقة النضوب بتضيق والحاجز بيقل والتيار بيزيد بشكل أُسّي.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 380" role="img" aria-label="دايود في انحياز أمامي ومنطقة نضوب ضيقة وتيار كبير"><rect x="0" y="0" width="720" height="380" fill="#080e15"/><defs><marker id="L11s5-arwBfo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs><rect x="200" y="80" width="165" height="120" fill="#121b26" stroke="#a78bfa" stroke-width="1.4"/><rect x="395" y="80" width="165" height="120" fill="#121b26" stroke="#60a5fa" stroke-width="1.4"/><rect x="365" y="80" width="30" height="120" fill="rgba(251,191,36,.10)" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="381" cy="102.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="374" y="106.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="379" cy="102.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="388" y="106.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="381" cy="132.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="374" y="136.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="379" cy="132.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="388" y="136.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="381" cy="162.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="374" y="166.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="379" cy="162.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="388" y="166.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><circle cx="381" cy="192.0" r="8" fill="none" stroke="#f87171" stroke-width="1.6"/><text x="374" y="196.0" fill="#f87171" font-size="11" text-anchor="middle" font-weight="400">−</text><circle cx="379" cy="192.0" r="8" fill="none" stroke="#2dd4bf" stroke-width="1.6"/><text x="388" y="196.0" fill="#2dd4bf" font-size="11" text-anchor="middle" font-weight="400">+</text><text x="275" y="68" fill="#a78bfa" font-size="12.5" text-anchor="middle" font-weight="400">p · anode</text><text x="495" y="68" fill="#60a5fa" font-size="12.5" text-anchor="middle" font-weight="400">n · cathode</text><path d="M 200.0 140.0 L 160.0 140.0 L 160.0 300.0 L 300.0 300.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M 560.0 140.0 L 600.0 140.0 L 600.0 300.0 L 460.0 300.0" stroke="#3f5568" stroke-width="3" fill="none" stroke-linejoin="round"/><line x1="370" y1="278" x2="370" y2="322" stroke="#60a5fa" stroke-width="4"/><line x1="392" y1="288" x2="392" y2="312" stroke="#60a5fa" stroke-width="4"/><text x="352" y="302" fill="#60a5fa" font-size="15" text-anchor="end" font-weight="400">−</text><text x="408" y="302" fill="#60a5fa" font-size="15" text-anchor="start" font-weight="400">+</text><text x="380" y="352" fill="#2dd4bf" font-size="13" text-anchor="middle" font-weight="400">V_D > 0 · forward bias · انحياز أمامي</text><path d="M520 140 H300" stroke="#2dd4bf" stroke-width="2.6" marker-end="url(#L11s5-arwBfo)"/><text x="440" y="94" fill="#2dd4bf" font-size="12" text-anchor="start" font-weight="400">electron flood · تيار كبير</text></svg></div>
  <figcaption>Forward bias: positive on the anode (p), negative on the cathode (n). The depletion region narrows, the barrier falls, electrons pour across, and the current rises exponentially with voltage.
    <div class="ar">انحياز أمامي: الموجب على الأنود والسالب على الكاثود، ومنطقة النضوب بتضيق والحاجز بيقل فالإلكترونات بتعدّي بغزارة والتيار بيزيد أُسّيًا مع الجهد.</div>
  </figcaption>
  <div class="ctrl"><span class="muted" style="padding:6px 0">The barrier fell · the current rose steeply</span></div>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>What happens inside <span class="g">إيه اللي بيحصل في النضوب؟</span></h3>
    <p>Applying the forward voltage <span class="en">V_D</span> pushes the electrons in the n material and the holes in the p material to <b>recombine with the ions</b> near the boundary, which <b>narrows the depletion region</b>.</p>
    <div class="ar">جهد الانحياز الأمامي بيضغط الإلكترونات في النوع n والفتحات في النوع p عشان تتحد مع الأيونات قرب الحد الفاصل وتقلّل عرض منطقة النضوب.</div>
  </div>
  <div class="card blue">
    <h3>Minority carriers <span class="g">حاملات الأقلية</span></h3>
    <p>The minority-carrier flow that results, electrons from p to n and holes from n to p, <b>does not change in magnitude</b>.</p>
    <p class="muted">The resulting minority-carrier flow has not changed in magnitude.</p>
    <div class="ar">تيار حاملات الأقلية الناتج مش بيتغير في المقدار، سواء إلكترونات من p لـ n أو فتحات من n لـ p.</div>
  </div>
  <div class="card amber">
    <h3>Majority carriers <span class="g">حاملات الأغلبية</span></h3>
    <p>An electron in the n material now <b>sees a smaller barrier</b> at the junction, because the depletion region has narrowed, and it also feels the <b>strong pull</b> of the positive voltage applied to the p material.</p>
    <p>As the applied voltage rises the depletion region keeps narrowing until there is a <b>flood of electrons</b> across the junction, and the current <b>rises exponentially</b>.</p>
    <div class="callout good"><span class="ic">✅</span><div>This is the answer to "why does a diode conduct one way": forward bias narrows the region and the current climbs, reverse bias widens it and the current stops.
      <div class="ar">دي إجابة سؤال ليه الدايود بيوصّل في اتجاه: في الأمامي النضوب بيضيق فالتيار بيكبر، وفي العكسي بيتوسّع فالتيار بيقف.</div>
    </div></div>
    <div class="ar">الإلكترون بقى بيشوف حاجز أقل وجذب أقوى من الموجب، وكل ما الجهد يزيد النضوب يضيق لحد ما يحصل سيل إلكترونات والتيار يزيد أُسّيًا.</div>
  </div>
</div>
`;

/* ================= LECTURE 11 · 08 · l11-compare ================= */
window.STUDY_EN[11]["l11-compare"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The whole lecture in one table. Learn this table and you have learned the lecture.</p>
  </div>
  <div class="ar">الجدول ده بيجمع المحاضرة كلها في مكان واحد، ولو حفظته حفظت المحاضرة.</div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="grid">
      <div class="card amber">
        <h3>No bias <span class="g">بدون انحياز</span> · V_D = 0 V</h3>
        <p><b>Depletion region:</b> its natural width.</p>
        <p><b>Majority carriers:</b> blocked by the barrier, so very few cross.</p>
        <p><b>Minority carriers:</b> cross freely.</p>
        <p><b>Net current:</b> zero, because the two flows are equal.</p>
        <div class="ar">بدون انحياز: النضوب بعرضه الطبيعي، والأغلبية ممنوعة بالحاجز والأقلية بتعدّي بحرية، وصافي التيار صفر لأن التيارين متساويين.</div>
      </div>
      <div class="card blue">
        <h3>Reverse bias <span class="g">انحياز عكسي</span> · V_D &lt; 0 V</h3>
        <p><b>Depletion region:</b> <b>widens</b>.</p>
        <p><b>Majority carriers:</b> ≈ zero.</p>
        <p><b>Minority carriers:</b> unchanged in magnitude.</p>
        <p><b>Net current:</b> the small reverse saturation current <span class="en">I_S</span>.</p>
        <div class="ar">انحياز عكسي: النضوب بيتوسّع، والأغلبية صفر، والأقلية مش بتتغير، والتيار تيار تشبّع عكسي صغير.</div>
      </div>
      <div class="card violet">
        <h3>Forward bias <span class="g">انحياز أمامي</span> · V_D &gt; 0 V</h3>
        <p><b>Depletion region:</b> <b>narrows</b>.</p>
        <p><b>Majority carriers:</b> rise sharply.</p>
        <p><b>Minority carriers:</b> unchanged in magnitude.</p>
        <p><b>Net current:</b> rises <b>exponentially</b> with voltage.</p>
        <div class="ar">انحياز أمامي: النضوب بيضيق، والأغلبية بتزيد بغزارة، والأقلية مش بتتغير، والتيار بيزيد أُسّيًا مع الجهد.</div>
      </div>
    </div>
    <div class="ar">جدول المقارنة: بدون انحياز النضوب بعرضه الطبيعي والصافي صفر، والعكسي بيوسّع النضوب وتياره تيار تشبّع صغير، والأمامي بيضيّق النضوب والتيار بيزيد أُسّيًا.</div>
  </div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout warn"><span class="ic">⚠️</span><div>The point people forget: the <b>minority</b> carriers are unaffected by bias in either direction. Only the majority carriers change. That is why the reverse current keeps flowing as long as the voltage stays below the breakdown voltage. Once the reverse voltage passes breakdown, the reverse current rises steeply.
      <div class="ar">ملاحظة بتتنسى كتير: حاملات الأقلية مش بتتأثر بالانحياز في الحالتين، واللي بيتغير هو الأغلبية بس، وعشان كده التيار العكسي بيفضل موجود طول ما إحنا تحت جهد الانهيار breakdown voltage. أول ما الجهد العكسي يعدّي جهد الانهيار، التيار العكسي بيزيد بسرعة جدًا.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 11 · 09 · l11-summary ================= */
window.STUDY_EN[11]["l11-summary"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>Half a page, and the whole lecture is in it.</p></div>
  <div class="ar">خلاصة في نص صفحة.</div>
</div>

<div class="grid">
  <div class="card"><h3>The diode <span class="g">الدايود</span></h3>
    <p>A two-terminal semiconductor device: a p region (anode A), an n region (cathode K), and a p-n junction between them.</p>
    <div class="ar">جهاز شبه موصل بطرفين: منطقة p وهي الأنود، ومنطقة n وهي الكاثود، ووصلة p-n بينهم.</div></div>
  <div class="card"><h3>What it does <span class="g">وظيفته</span></h3>
    <p>It conducts current one way and blocks it the other. The act of setting that up is <span class="en">biasing</span>.</p>
    <div class="ar">بيوصّل التيار في اتجاه واحد ويمنعه في التاني، والعملية اسمها الانحياز.</div></div>
  <div class="card"><h3>The package <span class="g">العلبة</span></h3>
    <p>The cathode is marked with a band or a tab, and if a terminal is tied to the case then the case is the cathode.</p>
    <div class="ar">الكاثود متعلّم بباند أو لسان، ولو الطرف متصل بالجسم فالجسم هو الكاثود.</div></div>
  <div class="card"><h3>No bias <span class="g">بدون انحياز</span></h3>
    <p>V_D = 0 · depletion region at its natural width · minority carriers cross, majority carriers are blocked · net current zero.</p>
    <div class="ar">الجهد صفر، والنضوب بعرضه الطبيعي، والأقلية بتعدّي والأغلبية ممنوعة، وصافي التيار صفر.</div></div>
  <div class="card"><h3>Reverse bias <span class="g">انحياز عكسي</span></h3>
    <p>V_D &lt; 0 · the depletion region widens · majority current ≈ zero · a reverse saturation current I_S from the minority carriers.</p>
    <div class="ar">الجهد سالب، والنضوب بيتوسّع، والأغلبية صفر، وتيار تشبّع عكسي من الأقلية.</div></div>
  <div class="card"><h3>Forward bias <span class="g">انحياز أمامي</span></h3>
    <p>V_D &gt; 0 · the depletion region narrows · the barrier falls · a flood of electrons and a current that rises exponentially.</p>
    <div class="ar">الجهد موجب، والنضوب بيضيق، والحاجز بيقل، فبيحصل سيل إلكترونات وتيار أُسّي.</div></div>
</div>
`;

window.STUDY_EN_TITLES[11]["l11-reverse"] = "Reverse bias · V_D &lt; 0 V";
window.STUDY_EN_TITLES[11]["l11-forward"] = "Forward bias · V_D > 0 V";
window.STUDY_EN_TITLES[11]["l11-compare"] = "The three states side by side";
window.STUDY_EN_TITLES[11]["l11-summary"] = "Lecture recap in half a page";

/* ================= LECTURE 12 · 01 · l12-map ================= */
window.STUDY_EN[12] = window.STUDY_EN[12] || {};

window.STUDY_EN[12]["l12-map"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>Seven stops: the amplifier itself, the ideal one, then five connections. This is the slide order too, so learn the order and you have learned the lecture.</p>
  </div>
  <div class="ar">سبع محطات: المكبّر نفسه، والمثالي، وبعدين خمس توصيلات، والترتيب ده هو نفسه ترتيب السلايدات.</div>
</div>

<div class="grid two">
  <div class="card cyan"><h3>1 · The op amp <span class="g">المكبّر التشغيلي</span></h3>
    <p>What it is, why it carries that name, its package and the five pins that matter.</p>
    <div class="ar">إيه هو، وليه اسمه كده، وعلبته وأطرافه الخمسة المهمة.</div></div>
  <div class="card blue"><h3>2 · The equivalent model <span class="g">الموديل المكافئ</span></h3>
    <p>v_d, A and R_o, what open-loop gain means, and what feedback does.</p>
    <div class="ar">vd و A و Ro، ومعنى الكسب في حلقة مفتوحة، ودور التغذية الراجعة.</div></div>
  <div class="card violet"><h3>3 · The ideal amplifier <span class="g">المكبّر المثالي</span></h3>
    <p>A ≈ ∞ · Ri ≈ ∞ · Ro ≈ 0, and the two results every solution rests on.</p>
    <div class="ar">الكسب لانهائي ومقاومة الدخل لانهائية ومقاومة الخرج صفر، والنتيجتين اللي كل الحل مبني عليهم.</div></div>
  <div class="card amber"><h3>4 · Inverting <span class="g">العاكس</span></h3>
    <p>Negative gain · <span class="en">vo = −(Rf/R1) vi</span></p>
    <div class="ar">الكسب سالب، والخرج معكوس.</div></div>
  <div class="card cyan"><h3>5 · Non-inverting <span class="g">غير العاكس</span></h3>
    <p>Positive gain · <span class="en">vo = (1 + Rf/R1) vi</span></p>
    <div class="ar">الكسب موجب، والإشارة بتكبر من غير ما تنعكس.</div></div>
  <div class="card blue"><h3>6 · Summing and difference <span class="g">الجامع والفارق</span></h3>
    <p>A weighted sum with a negative sign, and a difference between two signals that rejects what they share.</p>
    <div class="ar">جمع مرجّح بإشارة سالبة، وفرق بين إشارتين مع رفض الإشارة المشتركة.</div></div>
  <div class="card violet"><h3>7 · Cascade <span class="g">التتابع</span></h3>
    <p>Stages one after another · the overall gain is the product of the stage gains.</p>
    <div class="ar">مراحل ورا بعض، والكسب الكلي حاصل ضرب كسب المراحل.</div></div>
</div>

<div class="blk" dir="ltr">
  <div class="en-body">
    <div class="callout"><span class="ic">🎯</span><div>The question you will be able to answer afterwards: <b>how do one chip and two resistors add, subtract and multiply?</b> The whole answer is two rules: no current enters the input terminals, and there is no voltage between them.
      <div class="ar">السؤال اللي هتقدر تجاوب عليه بعد المحاضرة: إزاي شريحة واحدة ومقاومتين بيعملوا جمع وطرح وضرب؟ الإجابة كلها في قاعدتين: مفيش تيار بيدخل الأطراف، ومفيش فرق جهد بينهم.</div>
    </div></div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 02 · l12-what ================= */
window.STUDY_EN[12]["l12-what"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>An electronic unit that behaves like a voltage source controlled by a voltage, and that performs mathematical operations on a signal.</p>
  </div>
  <div class="ar">وحدة إلكترونية بتتصرف زي مصدر جهد متحكم فيه بالجهد، وبتعمل عمليات رياضية على الإشارة.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="رمز المكبّر التشغيلي وعلبة DIP-8 بأطرافها"><rect x="0" y="0" width="720" height="340" fill="#080e15"/><polygon points="200,90 200,270 350,180.0" fill="rgba(251,191,36,.07)" stroke="#fbbf24" stroke-width="2.6" stroke-linejoin="round"/><text x="220" y="132" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">−</text><text x="220" y="246" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">+</text><path d="M70,125 H200" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M70,235 H200" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="16" y="120" fill="#2dd4bf" font-size="12.5" text-anchor="start" font-weight="400">2 · inverting</text><text x="16" y="248" fill="#2dd4bf" font-size="12.5" text-anchor="start" font-weight="400">3 · non-inverting</text><path d="M350,180 H420" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="556" y="300" fill="#2dd4bf" font-size="12.5" text-anchor="middle" font-weight="400">6 · output</text><path d="M275,90 V50" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="275" y="40" fill="#a78bfa" font-size="12.5" text-anchor="middle" font-weight="400">7 · V+</text><path d="M275,270 V310" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="275" y="326" fill="#a78bfa" font-size="12.5" text-anchor="middle" font-weight="400">4 · V−</text><text x="275" y="300" fill="#6b8199" font-size="11.5" text-anchor="middle" font-weight="400">التغذية</text><rect x="480" y="100" width="150" height="150" rx="10" fill="#121b26" stroke="#6b8199" stroke-width="2"/><circle cx="555" cy="100" r="9" fill="#080e15" stroke="#6b8199" stroke-width="1.6"/><line x1="452" y1="125" x2="480" y2="125" stroke="#3f5568" stroke-width="2.4"/><line x1="630" y1="125" x2="658" y2="125" stroke="#3f5568" stroke-width="2.4"/><line x1="452" y1="163" x2="480" y2="163" stroke="#3f5568" stroke-width="2.4"/><line x1="630" y1="163" x2="658" y2="163" stroke="#3f5568" stroke-width="2.4"/><line x1="452" y1="200" x2="480" y2="200" stroke="#3f5568" stroke-width="2.4"/><line x1="630" y1="200" x2="658" y2="200" stroke="#3f5568" stroke-width="2.4"/><line x1="452" y1="238" x2="480" y2="238" stroke="#3f5568" stroke-width="2.4"/><line x1="630" y1="238" x2="658" y2="238" stroke="#3f5568" stroke-width="2.4"/><text x="446" y="129" fill="#94a8bc" font-size="12" text-anchor="end" font-weight="400">1</text><text x="446" y="167" fill="#94a8bc" font-size="12" text-anchor="end" font-weight="400">2</text><text x="446" y="204" fill="#94a8bc" font-size="12" text-anchor="end" font-weight="400">3</text><text x="446" y="242" fill="#94a8bc" font-size="12" text-anchor="end" font-weight="400">4</text><text x="664" y="129" fill="#94a8bc" font-size="12" text-anchor="start" font-weight="400">8</text><text x="664" y="167" fill="#94a8bc" font-size="12" text-anchor="start" font-weight="400">7</text><text x="664" y="204" fill="#94a8bc" font-size="12" text-anchor="start" font-weight="400">6</text><text x="664" y="242" fill="#94a8bc" font-size="12" text-anchor="start" font-weight="400">5</text><text x="555" y="268" fill="#6b8199" font-size="12" text-anchor="middle" font-weight="400">DIP-8</text></svg></div>
  <figcaption>The symbol is a triangle with two inputs and one output: pin 2 inverting (−), pin 3 non-inverting (+), pin 6 output, pins 7 and 4 the positive and negative supplies.
    <div class="ar">الرمز مثلث بطرفين دخل وطرف خرج: الطرف ٢ عاكس، والطرف ٣ غير عاكس، والطرف ٦ خرج، والطرفين ٧ و ٤ تغذية موجبة وسالبة.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>Definition <span class="g">تعريفه</span></h3>
    <p>An <b>op amp</b> is an electronic unit that behaves like a <span class="en">voltage-controlled voltage source</span><span class="g">مصدر جهد متحكم فيه بالجهد</span>, or as a current-controlled current source.</p>
    <p>It can <b>sum</b> signals, <b>amplify</b> them, <span class="en">integrate</span><span class="g">يكامل</span> them and <span class="en">differentiate</span><span class="g">يشتق</span> them. That ability to do mathematical operations is where the name <b>operational</b> amplifier comes from.</p>
    <p class="muted">An electronic unit that behaves like a voltage-controlled voltage source; it can sum, amplify, integrate or differentiate signals.</p>
    <div class="ar">المكبّر التشغيلي بيتصرف زي مصدر جهد متحكم فيه بالجهد، ويقدر يجمع الإشارات ويضخّمها ويكاملها ويشتقها، والقدرة دي على العمليات الرياضية هي سبب اسمه.</div>
  </div>
  <div class="card blue">
    <h3>An active element <span class="g">عنصر نشط</span></h3>
    <p>The op amp is an <b>active</b> element designed to perform operations: addition, subtraction, multiplication, division, differentiation, integration.</p>
    <p>Inside, it is no magic: it is an electronic device built from a complex arrangement of <b>resistors, transistors, capacitors and diodes</b>.</p>
    <div class="callout"><span class="ic">💡</span><div>You are not asked to open it up. The slide is explicit: it is enough to treat it as a <span class="en">circuit building block</span><span class="g">وحدة بناء</span> and look at what happens at its terminals.
      <div class="ar">مش مطلوب منك تفتح اللي جوه، يكفي إننا نتعامل معاه كوحدة بناء ونشوف اللي بيحصل على أطرافه.</div>
    </div></div>
    <div class="ar">الـ op amp عنصر نشط بيعمل عمليات، وجواه تركيبة معقّدة من مقاومات وترانزستورات ومكثفات ودايودات، ومش مطلوب نفكّه.</div>
  </div>
  <div class="card amber">
    <h3>Package and pins <span class="g">العلبة والأطراف</span></h3>
    <p>It is sold in <span class="en">IC packages</span><span class="g">علب الدوائر المتكاملة</span>, the commonest being the <b>eight-pin dual in-line package</b> (DIP-8).</p>
    <ul>
      <li>Pin <b>8</b> is not used.</li>
      <li>Pins <b>1</b> and <b>5</b> do not matter to us.</li>
      <li>The five that do: <b>2</b> inverting input · <b>3</b> non-inverting input · <b>6</b> output · <b>7</b> positive supply V+ · <b>4</b> negative supply V−.</li>
    </ul>
    <div class="callout warn"><span class="ic">⚠️</span><div>Forget these numbers and you cannot read a single circuit in the exam. Learn them: <b>2 − · 3 + · 6 out · 7 +V · 4 −V</b>.
      <div class="ar">لو نسيت الأرقام دي مش هتعرف تقرا أي دايرة في الامتحان: ٢ عاكس، ٣ غير عاكس، ٦ خرج، ٧ تغذية موجبة، ٤ تغذية سالبة.</div>
    </div></div>
    <div class="ar">بيتباع في علب، وأشهرها DIP من ٨ أطراف: الطرف ٨ مش مستخدم، و١ و ٥ مش مهمين، والخمسة المهمين هم ٢ و ٣ و ٦ و ٧ و ٤.</div>
  </div>
  <div class="card violet">
    <h3>Signal polarity <span class="g">قاعدة الإشارة</span></h3>
    <ul>
      <li>A signal at the <b>non-inverting</b> terminal appears at the output with the <b>same polarity</b>.</li>
      <li>A signal at the <b>inverting</b> terminal appears <b>inverted</b> at the output.</li>
      <li>As an active element it must be fed from a <span class="en">voltage supply</span><span class="g">مصدر جهد</span> to work at all.</li>
    </ul>
    <p class="muted">An input at the noninverting terminal appears with the same polarity; at the inverting terminal it appears inverted.</p>
    <div class="ar">إشارة على الطرف غير العاكس بتظهر بنفس القطبية على الخرج، وإشارة على الطرف العاكس بتظهر معكوسة، وكعنصر نشط لازم يتغذّى بمصدر جهد.</div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 03 · l12-model ================= */
window.STUDY_EN[12]["l12-model"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>To work out any circuit, replace the chip with a simple model: an input resistance, a voltage-controlled voltage source, and an output resistance.</p>
  </div>
  <div class="ar">عشان نحسب أي دايرة بنستبدل الشريحة بموديل بسيط: مقاومة دخل، ومصدر جهد متحكم فيه، ومقاومة خرج.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="الموديل المكافئ للمكبّر التشغيلي"><rect x="0" y="0" width="720" height="340" fill="#080e15"/><rect x="250" y="95" width="230" height="170" rx="14" fill="#121b26" stroke="#1d4a4a" stroke-width="1.8"/><path d="M110,140 H250" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M110,240 H250" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M180,164 L167,167.64 L193,174.92 L167,182.72 L193,190 L167,197.28 L193,205.08 L167,212.36 L180,216" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d=\"M178.556 216 V240\" stroke=\"#3f5568\" stroke-width=\"3\" fill=\"none\"/><path d=\"M178.556 164 V140\" stroke=\"#3f5568\" stroke-width=\"3\" fill=\"none\"/><text x="100" y="132" fill="#94a8bc" font-size="14" text-anchor="end" font-weight="400">v1</text><text x="100" y="252" fill="#94a8bc" font-size="14" text-anchor="end" font-weight="400">v2</text><path d="M110,240 V300" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><line x1="110" y1="300" x2="110" y2="316" stroke="#3f5568" stroke-width="2.6"/><line x1="94" y1="316" x2="126" y2="316" stroke="#3f5568" stroke-width="2.6"/><line x1="101" y1="323" x2="119" y2="323" stroke="#3f5568" stroke-width="2.4"/><line x1="107" y1="330" x2="113" y2="330" stroke="#3f5568" stroke-width="2.2"/><text x="360" y="143" fill="#2dd4bf" font-size="17" text-anchor="middle" font-weight="600">vd = v2 − v1</text><text x="360" y="181" fill="#fbbf24" font-size="21" text-anchor="middle" font-weight="700">vo = A · vd</text><text x="360" y="212" fill="#6b8199" font-size="13.5" text-anchor="middle" font-weight="400">A = open-loop gain</text><text x="180" y="123" fill="#6b8199" font-size="11.5" text-anchor="end" font-weight="400">Rin</text><path d="M480,180 H520" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M520,180 L524.2,167 L532.6,193 L541.6,167 L550.0,193 L558.4,167 L567.4,193 L575.8,167 L580,180" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M580,180 H650" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="560" y="150" fill="#6b8199" font-size="11.5" text-anchor="middle" font-weight="400">Ro</text><text x="668" y="184" fill="#94a8bc" font-size="14" text-anchor="start" font-weight="400">vo</text><path d="M650,180 V240" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><line x1="650" y1="240" x2="650" y2="256" stroke="#3f5568" stroke-width="2.6"/><line x1="634" y1="256" x2="666" y2="256" stroke="#3f5568" stroke-width="2.6"/><line x1="641" y1="263" x2="659" y2="263" stroke="#3f5568" stroke-width="2.4"/><line x1="647" y1="270" x2="653" y2="270" stroke="#3f5568" stroke-width="2.2"/><text x="360" y="325" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">خرج المكبّر = مصدر جهد متحكم فيه بالجهد (A·vd) في سلسلة مع مقاومة الخرج Ro</text></svg></div>
  <figcaption>The equivalent model: v_d = v2 − v1 across the input resistance R_in, and the output A·v_d in series with R_o. Return the output to the inverting terminal and you have negative feedback.
    <div class="ar">الموديل المكافئ: vd هو الفرق بين الطرفين عبر مقاومة الدخل، والخرج A في vd في سلسلة مع مقاومة الخرج، ولو الخرج رجع على الطرف العاكس يبقى ده feedback سلبي.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>The model <span class="g">الموديل</span></h3>
    <p>The output side is a <b>voltage-controlled voltage source</b> in series with the <b>output resistance R_o</b>.</p>
    <p>The input voltage difference <span class="en">v_d</span> is the difference between the two terminals: <span class="en">v_d = v2 − v1</span>, where <b>v1</b> is the inverting terminal voltage to ground and <b>v2</b> the non-inverting terminal voltage to ground.</p>
    <div class="formula">
      <span class="lbl">OUTPUT VOLTAGE · OPEN LOOP</span>
      <div class="fx">vo = A · v_d = A (v2 − v1)</div>
      <div class="legend"><span><i>A</i> open-loop gain</span><span><i>v_d</i> input voltage difference</span></div>
    </div>
    <div class="ar">قسم الخرج مصدر جهد متحكم فيه في سلسلة مع مقاومة الخرج، وفرق الدخل vd يساوي v2 ناقص v1، والخرج يساوي A في vd.</div>
  </div>
  <div class="card blue">
    <h3>What A means <span class="g">معنى A</span></h3>
    <p>The amplifier senses the difference between its inputs, multiplies it by the gain <b>A</b>, and puts the result at the output.</p>
    <p><b>A</b> is called the <b>open-loop gain</b> because it is the gain with <b>no feedback</b> from output back to input. In real devices it is very large.</p>
    <div class="ar">المكبّر بيحس بالفرق بين الدخلين وبيضربه في الكسب A وبيطلعه على الخرج، و A اسمه الكسب في حلقة مفتوحة لأنه كسب من غير تغذية راجعة، وقيمته كبيرة جدًا في الواقع.</div>
  </div>
  <div class="card amber">
    <h3>Feedback <span class="g">التغذية الراجعة</span></h3>
    <p>The idea of <span class="en">feedback</span><span class="g">التغذية الراجعة</span> is <b>decisive</b> for understanding op-amp circuits.</p>
    <p><span class="en">Negative feedback</span><span class="g">تغذية راجعة سالبة</span> happens when the output is returned to the <b>inverting</b> terminal.</p>
    <p>The ratio of output voltage to input voltage is the <span class="en">closed-loop gain</span><span class="g">الكسب في حلقة مقفولة</span>.</p>
    <div class="callout good"><span class="ic">✅</span><div>Because of negative feedback the closed-loop gain becomes almost <b>independent of A</b>. That is the trick: the gain is set by external resistors, not by the chip.
      <div class="ar">بسبب التغذية الراجعة السالبة الكسب في الحلقة المقفولة بيبقى شبه مستقل عن A، وده السر: بنتحكم في الكسب بمقاومات خارجية مش بالشريحة.</div>
    </div></div>
    <div class="ar">التغذية الراجعة السالبة بتحصل لما نرجّع الخرج على الطرف العاكس، ونسبة الخرج للدخل اسمها الكسب في حلقة مقفولة.</div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 04 · l12-ideal ================= */
window.STUDY_EN[12]["l12-ideal"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>To solve quickly we assume an ideal amplifier. That assumption is what hands us the two rules every problem is solved with.</p>
  </div>
  <div class="ar">عشان نحل بسهولة بنفترض مكبّر مثالي، والافتراض ده هو اللي بيدي القاعدتين اللي كل المسائل بتتحل بيهم.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 300" role="img" aria-label="خصائص المكبّر المثالي: التيار صفر وفرق الجهد صفر"><rect x="0" y="0" width="720" height="300" fill="#080e15"/><polygon points="240,60 240,240 400,150.0" fill="rgba(251,191,36,.07)" stroke="#fbbf24" stroke-width="2.6" stroke-linejoin="round"/><text x="258" y="102" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">−</text><text x="258" y="216" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">+</text><path d="M110,95 H240" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M110,205 H240" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M150,95 H200" stroke="#2dd4bf" stroke-width="2.4" marker-end="url(#a1)"/><path d="M150,205 H200" stroke="#2dd4bf" stroke-width="2.4" marker-end="url(#a1)"/><text x="150" y="82" fill="#2dd4bf" font-size="13.5" text-anchor="middle" font-weight="700">i1 = 0</text><text x="150" y="228" fill="#2dd4bf" font-size="13.5" text-anchor="middle" font-weight="700">i2 = 0</text><path d="M400,150 H470" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="486" y="155" fill="#94a8bc" font-size="14" text-anchor="start" font-weight="400">vo</text><rect x="470" y="60" width="230" height="130" rx="12" fill="#121b26" stroke="#1d4a4a" stroke-width="1.6"/><text x="585" y="92" fill="#2dd4bf" font-size="14" text-anchor="middle" font-weight="700">قاعدتين بس</text><text x="585" y="122" fill="#fbbf24" font-size="15" text-anchor="middle" font-weight="600">i1 = i2 = 0</text><text x="585" y="150" fill="#fbbf24" font-size="15" text-anchor="middle" font-weight="600">vd = v2 − v1 = 0</text><text x="585" y="176" fill="#2dd4bf" font-size="14" text-anchor="middle" font-weight="600">يعني v1 = v2</text><text x="360" y="285" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">مفيش تيار بيدخل الأطراف · ومفيش فرق جهد بينهم ⇒ قصر افتراضي virtual short</text><defs><marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2dd4bf"/></marker></defs></svg></div>
  <figcaption>The ideal amplifier: no current into the input terminals (i1 = i2 = 0) and no voltage between them (v1 = v2). Both are consequences of negative feedback.
    <div class="ar">المكبّر المثالي: مفيش تيار داخل الأطراف، ومفيش فرق جهد بينهم، والاتنين نتيجة التغذية الراجعة السالبة.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>Its three properties <span class="g">خصائصه التلاتة</span></h3>
    <ol>
      <li>Open-loop gain <b>infinite</b>: <span class="en">A ≈ ∞</span></li>
      <li>Input resistance <b>infinite</b>: <span class="en">Ri ≈ ∞</span></li>
      <li>Output resistance <b>zero</b>: <span class="en">Ro ≈ 0</span></li>
    </ol>
    <p>In one line: an ideal amplifier has infinite gain, infinite input resistance and zero output resistance.</p>
    <div class="ar">خصائصه التلاتة: كسب لانهائي، ومقاومة دخل لانهائية، ومقاومة خرج صفر.</div>
  </div>
  <div class="card violet">
    <h3>The two key results <span class="g">النتيجتين المهمتين</span></h3>
    <div class="formula">
      <span class="lbl">IDEAL OP AMP · RULE 1</span>
      <div class="fx">i1 = 0 , i2 = 0</div>
      <div class="legend"><span>no current flows into either input terminal</span></div>
    </div>
    <div class="formula">
      <span class="lbl">IDEAL OP AMP · RULE 2</span>
      <div class="fx">v_d = v2 − v1 = 0 ⟹ v1 = v2</div>
      <div class="legend"><span>no voltage between the two inputs</span></div>
    </div>
    <p class="muted">Zero current into both input terminals; zero voltage across them.</p>
    <div class="ar">مفيش تيار بيدخل طرفي الدخل، ومفيش فرق جهد بينهم، فـ v1 يساوي v2.</div>
  </div>
  <div class="card amber">
    <h3>Virtual ground <span class="g">الأرضي الافتراضي</span></h3>
    <p>When the non-inverting terminal is tied to ground, <span class="en">v2 = 0</span>, and by the second rule <span class="en">v1 = 0</span> too.</p>
    <p>So the inverting node sits at <b>zero volts</b> even though it is <b>not</b> actually connected to ground. That is the <b>virtual ground</b>.</p>
    <div class="callout"><span class="ic">🧠</span><div>The virtual ground is the key to solving the inverting and summing amplifiers: write KCL at the inverting node while treating it as zero volts.
      <div class="ar">الأرضي الافتراضي هو مفتاح حل المكبّر العاكس والجامع: بنكتب KCL على العقدة العاكسة وهي بصفر فولت.</div>
    </div></div>
    <div class="ar">لما الطرف غير العاكس يتوصل بالأرض يبقى الطرف العاكس بصفر فولت كمان مع إنه مش موصول بالأرض، وده اسمه أرضي افتراضي.</div>
  </div>
  <div class="card blue">
    <h3>Why v1 = v2 <span class="g">تحذير</span></h3>
    <p><span class="en">v1 = v2</span> is <b>not</b> because the two terminals are wired together. Wire them together and there is no input at all.</p>
    <p>It follows from the infinite gain together with <b>negative feedback</b>: the amplifier drives its output until the difference between the inputs is essentially zero.</p>
    <p class="muted">The equality holds only while the amplifier is operating with negative feedback and not saturated.</p>
    <div class="ar">الطرفين مش متوصلين بسلك، لكن الكسب اللانهائي مع التغذية الراجعة السالبة بيخلي المكبّر يحرّك الخرج لحد ما الفرق يبقى صفر، وده صحيح بس طول ما فيه feedback سلبي ومش في حالة تشبّع.</div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 05 · l12-inverting ================= */
window.STUDY_EN[12]["l12-inverting"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>It flips the signal's polarity <b>and</b> amplifies it at the same time. The most used connection in the subject, and it is built on the virtual ground.</p>
  </div>
  <div class="ar">بيعكس قطبية الإشارة وبيضخّمها في نفس الوقت، وأشهر توصيلة في المادة، ومبنية على فكرة الأرضي الافتراضي.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="دائرة المكبّر العاكس"><rect x="0" y="0" width="720" height="340" fill="#080e15"/><polygon points="330,105 330,255 470,180.0" fill="rgba(251,191,36,.07)" stroke="#fbbf24" stroke-width="2.6" stroke-linejoin="round"/><text x="348" y="145" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">−</text><text x="348" y="230" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">+</text><circle cx="110" cy="215" r="17" fill="#121b26" stroke="#60a5fa" stroke-width="2.2"/><text x="110" y="211" fill="#60a5fa" font-size="13" text-anchor="middle">+</text><text x="110" y="227" fill="#60a5fa" font-size="13" text-anchor="middle">−</text><text x="84" y="220" fill="#94a8bc" font-size="14" text-anchor="middle">vi</text><path d="M110 198 L110 140 M110 140 H198" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M199,140 L202.64,127 L209.92,153 L217.72,127 L225,153 L232.28,127 L240.08,153 L247.36,127 L251,140" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M251 140 L330 140" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><circle cx="290" cy="140" r="4.2" fill="#2dd4bf"/><path d="M290 140 L290 80 M290 80 H358 M411 80 L520 80 M520 80 L520 180 M520 180 L470 180" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M359,80 L362.64,67 L369.92,93 L377.72,67 L385,93 L392.28,67 L400.08,93 L407.36,67 L411,80" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><text x="225" y="110" fill="#fbbf24" font-size="14" text-anchor="middle" font-weight="600">R1</text><text x="385" y="50" fill="#fbbf24" font-size="14" text-anchor="middle" font-weight="600">Rf</text><text x="305" y="132" fill="#2dd4bf" font-size="13" text-anchor="start" font-weight="400">a</text><path d="M330,225 H250 V300" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><line x1="250" y1="300" x2="250" y2="316" stroke="#3f5568" stroke-width="2.6"/><line x1="234" y1="316" x2="266" y2="316" stroke="#3f5568" stroke-width="2.6"/><line x1="241" y1="323" x2="259" y2="323" stroke="#3f5568" stroke-width="2.4"/><line x1="247" y1="330" x2="253" y2="330" stroke="#3f5568" stroke-width="2.2"/><path d="M470,180 H620" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="636" y="186" fill="#94a8bc" font-size="14" text-anchor="start" font-weight="400">vo</text><text x="628" y="160" fill="#94a8bc" font-size="13" text-anchor="start" font-weight="400">+</text><text x="628" y="208" fill="#94a8bc" font-size="13" text-anchor="start" font-weight="400">−</text><text x="360" y="330" fill="#fbbf24" font-size="19" text-anchor="middle" font-weight="700">vo = − (Rf / R1) · vi</text></svg></div>
  <figcaption>The inverting amplifier: the input reaches the inverting terminal through R1, the feedback resistor Rf runs from the output back to that same inverting terminal, and the non-inverting terminal is grounded.
    <div class="ar">المكبّر العاكس: الدخل على الطرف العاكس عبر R1، والتغذية الراجعة Rf من الخرج للطرف العاكس نفسه، وغير العاكس على الأرض.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>The connection <span class="g">التوصيل</span></h3>
    <p>The <b>non-inverting terminal is grounded</b>, the input <span class="en">vi</span> reaches the <b>inverting</b> terminal through <b>R1</b>, and <b>Rf</b> sits between the inverting terminal and the output as feedback.</p>
    <p>That is why the output comes out <b>inverted</b>: a positive input gives a negative output.</p>
    <div class="ar">الطرف غير العاكس على الأرض، والدخل داخل على الطرف العاكس عبر R1، و Rf بين الطرف العاكس والخرج، وعشان كده الخرج بيطلع معكوس.</div>
  </div>
  <div class="card amber">
    <h3>Derivation <span class="g">الاشتقاق</span></h3>
    <p>Write KCL at the inverting node:</p>
    <div class="formula">
      <span class="lbl">KCL AT NODE 1</span>
      <div class="fx">(vi − v1) / R1 = (v1 − vo) / Rf</div>
    </div>
    <p>And since the non-inverting terminal is grounded, the ideal amplifier gives <span class="en">v1 = v2 = 0</span>:</p>
    <div class="formula">
      <span class="lbl">INVERTING GAIN</span>
      <div class="fx">vo / vi = − Rf / R1</div>
      <div class="legend"><span><i>Rf</i> feedback resistor</span><span><i>R1</i> input resistor</span></div>
    </div>
    <div class="ar">بنكتب KCL عند العقدة العاكسة، وبما إن غير العاكس على الأرض يبقى v1 يساوي صفر، فيطلع الكسب سالب Rf على R1.</div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">The slide's example</span><h4>Inverting amplifier: output and current</h4></div>
  <div class="ex-body">
    <div class="q">With <span class="mth">vi = 0.5 V</span>, find (a) the output voltage <span class="mth">vo</span> and (b) the current in the 10 kΩ resistor. Take R1 = 10 kΩ and Rf = 25 kΩ.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Write the gain: <span class="mth">vo / vi = − Rf / R1</span>
        <span class="why">The inverting-amplifier law, and the minus sign is what flips the polarity.</span>
        <div class="ar">نكتب الكسب، والإشارة السالبة هي اللي بتعكس القطبية.</div></div></div>
      <div class="step"><span class="k">2</span><div>Substitute: <span class="mth">vo / vi = − 25 / 10 = −2.5</span>
        <span class="why">The kΩ units cancel each other, so the gain is a plain number.</span>
        <div class="ar">الوحدات كيلو أوم بتتقسم على بعض فبتختفي، والكسب رقم مجرّد.</div></div></div>
      <div class="step"><span class="k">3</span><div>Multiply by the input: <span class="mth">vo = −2.5 × 0.5 = −1.25 V</span>
        <span class="why">The output is negative because the input went into the inverting terminal.</span>
        <div class="ar">الخرج سالب لأن الدخل دخل على الطرف العاكس.</div></div></div>
      <div class="step"><span class="k">4</span><div>Current in the 10 kΩ: <span class="mth">i = (vi − 0)/R1 = 0.5 / (10 × 10³) = 50 µA</span>
        <span class="why">The inverting node sits at zero volts (virtual ground), so the voltage across the resistor is vi itself.</span>
        <div class="ar">العقدة العاكسة عند صفر فولت، فالفرق على المقاومة هو vi نفسه.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> vo = −1.25 V and the current is 50 µA. The same current flows in Rf, because no current enters the inverting terminal.
      <div class="ar">الخلاصة: الخرج سالب ١٫٢٥ فولت والتيار ٥٠ ميكرو أمبير، ونفس التيار بيمر في Rf لأن مفيش تيار بيدخل الطرف العاكس.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

window.STUDY_EN_TITLES[12] = {
  "l12-map": "Where this lecture is going",
  "l12-what": "What an operational amplifier is",
  "l12-model": "The equivalent model and open-loop gain",
  "l12-ideal": "The ideal amplifier and the golden rules",
  "l12-inverting": "The inverting amplifier"
};

/* ================= LECTURE 12 · 06 · l12-noninverting ================= */
window.STUDY_EN[12]["l12-noninverting"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>The same idea with a <b>positive</b> gain: the signal grows without being flipped, and the gain is always 1 or more.</p>
  </div>
  <div class="ar">نفس الفكرة بس بكسب موجب: الإشارة بتكبر من غير ما تنعكس، والكسب دايمًا أكبر من أو يساوي واحد.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 340" role="img" aria-label="دائرة المكبّر غير العاكس"><rect x="0" y="0" width="720" height="340" fill="#080e15"/><polygon points="330,105 330,255 470,180.0" fill="rgba(251,191,36,.07)" stroke="#fbbf24" stroke-width="2.6" stroke-linejoin="round"/><text x="348" y="145" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">−</text><text x="348" y="230" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">+</text><circle cx="110" cy="215" r="17" fill="#121b26" stroke="#60a5fa" stroke-width="2.2"/><text x="110" y="211" fill="#60a5fa" font-size="13" text-anchor="middle">+</text><text x="110" y="227" fill="#60a5fa" font-size="13" text-anchor="middle">−</text><text x="84" y="220" fill="#94a8bc" font-size="14" text-anchor="middle">vi</text><path d="M110 198 L110 225 M110 225 H256 M284 225 H330" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M330,140 H270" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><circle cx="270" cy="140" r="4.2" fill="#2dd4bf"/><path d="M270,179 L257,182.64 L283,189.92 L257,197.72 L283,205 L257,212.28 L283,220.08 L257,227.36 L270,231" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M270 140 V178" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M270 231 L270 280" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><line x1="270" y1="280" x2="270" y2="296" stroke="#3f5568" stroke-width="2.6"/><line x1="254" y1="296" x2="286" y2="296" stroke="#3f5568" stroke-width="2.6"/><line x1="261" y1="303" x2="279" y2="303" stroke="#3f5568" stroke-width="2.4"/><line x1="267" y1="310" x2="273" y2="310" stroke="#3f5568" stroke-width="2.2"/><text x="232.8" y="205" fill="#fbbf24" font-size="14" text-anchor="middle" font-weight="600">R1</text><path d="M270 140 L270 80 M270 80 H358 M411 80 L520 80 M520 80 L520 180 M520 180 L470 180" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M359,80 L362.64,67 L369.92,93 L377.72,67 L385,93 L392.28,67 L400.08,93 L407.36,67 L411,80" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><text x="385" y="62" fill="#fbbf24" font-size="14" text-anchor="middle" font-weight="600">Rf</text><path d="M470,180 H620" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="636" y="186" fill="#94a8bc" font-size="14" text-anchor="start" font-weight="400">vo</text><text x="360" y="330" fill="#fbbf24" font-size="19" text-anchor="middle" font-weight="700">vo = (1 + Rf / R1) · vi</text></svg></div>
  <figcaption>The non-inverting amplifier: the input goes straight to the non-inverting terminal, R1 sits between the inverting terminal and ground, and Rf between the inverting terminal and the output. The gain is positive and always above 1.
    <div class="ar">المكبّر غير العاكس: الدخل على الطرف غير العاكس مباشرة، و R1 بين الطرف العاكس والأرض، و Rf بين العاكس والخرج، والكسب موجب ودايمًا أكبر من واحد.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>The connection <span class="g">التوصيل</span></h3>
    <p>The input <span class="en">vi</span> is applied <b>directly</b> to the <b>non-inverting</b> terminal, <b>R1</b> sits between the inverting terminal and ground, and <b>Rf</b> between the inverting terminal and the output.</p>
    <div class="ar">الدخل بيتطبّق مباشرة على الطرف غير العاكس، و R1 بين العاكس والأرض، و Rf بين العاكس والخرج.</div>
  </div>
  <div class="card amber">
    <h3>Derivation <span class="g">الاشتقاق</span></h3>
    <p>KCL at the inverting terminal:</p>
    <div class="formula">
      <span class="lbl">KCL AT THE INVERTING TERMINAL</span>
      <div class="fx">(0 − v1) / R1 = (v1 − vo) / Rf</div>
    </div>
    <p>And since <span class="en">v1 = v2 = vi</span>:</p>
    <div class="formula">
      <span class="lbl">NON-INVERTING GAIN</span>
      <div class="fx">vo / vi = 1 + Rf / R1</div>
      <div class="legend"><span>the gain is positive and always ≥ 1</span></div>
    </div>
    <div class="ar">بنكتب KCL عند الطرف العاكس، وبما إن v1 يساوي v2 يساوي vi، يطلع الكسب واحد زائد Rf على R1، وهو موجب ودايمًا أكبر من أو يساوي واحد.</div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">The slide's example</span><h4>Two sources: 6 V on the inverting side, 4 V on the non-inverting side</h4></div>
  <div class="ex-body">
    <div class="q">In the circuit: a 6 V source reaches the inverting terminal through 4 kΩ, a 4 V source sits on the non-inverting terminal, and the feedback resistor is 10 kΩ. Find the output <span class="mth">vo</span>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Start from the rule: <span class="mth">va = vb</span>
        <span class="why">Node a is the inverting terminal and b the non-inverting one, and the difference between them is zero in the ideal amplifier.</span>
        <div class="ar">العقدة a هي الطرف العاكس وb غير العاكس، والفرق بينهم صفر في المكبّر المثالي.</div></div></div>
      <div class="step"><span class="k">2</span><div>And the non-inverting terminal is tied to the 4 V source, so <span class="mth">va = vb = 4 V</span>
        <span class="why">There is no resistor ahead of the non-inverting terminal, so its voltage is the source voltage exactly.</span>
        <div class="ar">مفيش مقاومة قبل الطرف غير العاكس، فجهده هو جهد المصدر بالحرف.</div></div></div>
      <div class="step"><span class="k">3</span><div>KCL at a: <span class="mth">(6 − va)/4 = (va − vo)/10</span>
        <span class="why">The current in from the 6 V side equals the current out towards the output. No current enters the terminal itself.</span>
        <div class="ar">التيار الداخل من ناحية ٦ فولت يساوي التيار الخارج ناحية الخرج، ومفيش تيار بيدخل الطرف نفسه.</div></div></div>
      <div class="step"><span class="k">4</span><div>Put <span class="mth">va = 4</span>: <span class="mth">(6 − 4)/4 = (4 − vo)/10</span> ⟹ <span class="mth">0.5 = (4 − vo)/10</span>
        <span class="why">2 V across 4 kΩ is 0.5 mA, and the same current flows in the 10 kΩ because nothing enters the terminal.</span>
        <div class="ar">٢ فولت على ٤ كيلو تساوي ٠٫٥ مللي أمبير، وهو نفس التيار في ١٠ كيلو لأن مفيش تيار بيدخل الطرف.</div></div></div>
      <div class="step"><span class="k">5</span><div>Multiply by 10: <span class="mth">5 = 4 − vo</span> ⟹ <span class="mth">vo = −1 V</span>
        <span class="why">The output is negative because the 6 V input is larger than the 4 V on the non-inverting side.</span>
        <div class="ar">الخرج سالب لأن دخل ٦ فولت أكبر من ٤ فولت اللي على الطرف غير العاكس.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> vo = −1 V. Note that with two sources this circuit also acts as a <b>difference</b> stage: the output follows the gap between 6 V and 4 V, not the 6 V alone.
      <div class="ar">الخلاصة: الخرج سالب واحد فولت. ولاحظ إن الدايرة فيها مصدرين فبتشتغل زي الفارق كمان: الخرج بيعتمد على الفرق بين ٦ و ٤ مش على ٦ لوحدها.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">Quick check</span><h4>Non-inverting gain from two resistors</h4></div>
  <div class="ex-body">
    <div class="q">A non-inverting amplifier has <span class="mth">R1 = 2 kΩ</span> and <span class="mth">Rf = 18 kΩ</span>. Find the gain, then the output for an input of <span class="mth">0.4 V</span>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div><span class="mth">vo/vi = 1 + Rf/R1 = 1 + 18/2</span>
        <span class="why">The non-inverting law: one plus the ratio of the two resistors.</span>
        <div class="ar">قانون غير العاكس: واحد زايد نسبة المقاومتين.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">= 1 + 9 = 10</span>
        <span class="why">So the signal grows ten times and keeps its direction.</span>
        <div class="ar">يعني الإشارة بتكبر ١٠ مرات وبنفس الاتجاه.</div></div></div>
      <div class="step"><span class="k">3</span><div><span class="mth">vo = 10 × 0.4 = 4 V</span>
        <span class="why">Multiply the gain by the input.</span>
        <div class="ar">بنضرب الكسب في الدخل.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> gain 10, output 4 V. For a gain of exactly 1, set <span class="mth">Rf = 0</span> and drop R1: that is the <b>voltage follower</b>, a buffer between two stages.
      <div class="ar">الخلاصة: الكسب ١٠ والخرج ٤ فولت. ولو عايز كسب ١ بالظبط تخلي Rf صفر وتشيل R1، وتبقى دايرة تابع الجهد اللي بتعزل بين مرحلتين.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 07 · l12-summing ================= */
window.STUDY_EN[12]["l12-summing"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A circuit that adds several inputs and produces a <span class="en">weighted sum</span><span class="g">مجموع مرجّح</span>: each input carries the weight set by the ratio of its resistor to the feedback resistor.</p>
  </div>
  <div class="ar">دايرة بتجمع كذا دخل وتطلع مجموع مرجّح، وكل دخل ليه وزنه اللي بيحدده نسبة مقاومته لمقاومة التغذية.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 390" role="img" aria-label="دائرة المكبّر الجامع بمدخلين"><rect x="0" y="0" width="720" height="390" fill="#080e15"/><polygon points="350,120 350,285 500,202.5" fill="rgba(251,191,36,.07)" stroke="#fbbf24" stroke-width="2.6" stroke-linejoin="round"/><text x="368" y="160" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">−</text><text x="368" y="262" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">+</text><circle cx="90" cy="110" r="17" fill="#121b26" stroke="#60a5fa" stroke-width="2.2"/><text x="90" y="106" fill="#60a5fa" font-size="13" text-anchor="middle">+</text><text x="90" y="122" fill="#60a5fa" font-size="13" text-anchor="middle">−</text><text x="64" y="115" fill="#94a8bc" font-size="14" text-anchor="middle">va</text><path d="M107 110 H168" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M169,110 L172.64,97 L179.92,123 L187.72,97 L195,123 L202.28,97 L210.08,123 L217.36,97 L221,110" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M221 110 L300 110 M300 110 L300 160" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><circle cx="90" cy="215" r="17" fill="#121b26" stroke="#60a5fa" stroke-width="2.2"/><text x="90" y="211" fill="#60a5fa" font-size="13" text-anchor="middle">+</text><text x="90" y="227" fill="#60a5fa" font-size="13" text-anchor="middle">−</text><text x="64" y="220" fill="#94a8bc" font-size="14" text-anchor="middle">vb</text><path d="M107 215 H168" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M169,215 L172.64,202 L179.92,228 L187.72,202 L195,228 L202.28,202 L210.08,228 L217.36,202 L221,215" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M221 215 L300 215 M300 215 L300 160" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><circle cx="300" cy="160" r="4.2" fill="#2dd4bf"/><path d="M300,160 H350" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="195" y="80" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="600">Ra</text><text x="195" y="185" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="600">Rb</text><path d="M325 160 L325 85 M325 85 H408 M461 85 L560 85 M560 85 L560 200 M560 200 L500 200" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M409,85 L412.64,72 L419.92,98 L427.72,72 L435,98 L442.28,72 L450.08,98 L457.36,72 L461,85" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><text x="435" y="55" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="600">Rf</text><text x="312" y="148" fill="#2dd4bf" font-size="13" text-anchor="start" font-weight="400">a</text><path d="M350,262 H250 V320" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><line x1="250" y1="320" x2="250" y2="336" stroke="#3f5568" stroke-width="2.6"/><line x1="234" y1="336" x2="266" y2="336" stroke="#3f5568" stroke-width="2.6"/><line x1="241" y1="343" x2="259" y2="343" stroke="#3f5568" stroke-width="2.4"/><line x1="247" y1="350" x2="253" y2="350" stroke="#3f5568" stroke-width="2.2"/><path d="M500,200 H640" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="656" y="206" fill="#94a8bc" font-size="14" text-anchor="start" font-weight="400">vo</text><text x="360" y="372" fill="#fbbf24" font-size="17" text-anchor="middle" font-weight="700">vo = − Rf · ( va/Ra + vb/Rb + … )</text></svg></div>
  <figcaption>The summing amplifier: every input arrives through its own resistor, they all meet at the inverting node, and the output is their weighted sum with the sign flipped.
    <div class="ar">المكبّر الجامع: كل مدخل داخل من خلال مقاومته وكلهم بيتجمعوا على الطرف العاكس، والخرج مجموع مرجّح بإشارة سالبة.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>The idea <span class="g">الفكرة</span></h3>
    <p>The summing amplifier takes several signals and puts out their <b>weighted sum</b>. The weight is not free: it is fixed by the ratio of <b>Rf</b> to each input resistor.</p>
    <p>It is the inverting connection with more than one input, all of them meeting at the inverting node.</p>
    <div class="ar">بياخد كذا إشارة ويطلع مجموعهم المرجّح، والوزن بيتحدد بنسبة Rf لمقاومة كل مدخل، وهي نفس توصيلة العاكس بس بكذا مدخل.</div>
  </div>
  <div class="card amber">
    <h3>Derivation <span class="g">الاشتقاق</span></h3>
    <p>KCL at node a, which sits at zero volts (virtual ground):</p>
    <div class="formula">
      <span class="lbl">KCL AT NODE a</span>
      <div class="fx">va/Ra + vb/Rb + vc/Rc = −vo/Rf</div>
    </div>
    <div class="formula">
      <span class="lbl">SUMMING AMPLIFIER</span>
      <div class="fx">vo = −Rf ( va/Ra + vb/Rb + vc/Rc )</div>
      <div class="legend"><span><i>Rf</i> feedback resistor</span><span><i>Ra, Rb, Rc</i> input resistors</span></div>
    </div>
    <p class="muted">The output is the weighted sum of the inputs, inverted.</p>
    <div class="ar">بنكتب KCL عند العقدة العاكسة وهي بصفر فولت، فيطلع الخرج سالب Rf في مجموع نسبة كل دخل لمقاومته.</div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">The slide's example</span><h4>Two-input summer: output and current</h4></div>
  <div class="ex-body">
    <div class="q">In the circuit: 2 V through 5 kΩ, 1 V through 2.5 kΩ, a 10 kΩ feedback resistor, and a 2 kΩ resistor at the output. Find <span class="mth">vo</span> and <span class="mth">io</span>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>A two-input summer: <span class="mth">vo = −[ (10/5)(2) + (10/2.5)(1) ]</span>
        <span class="why">Rf over Ra for the first input, Rf over Rb for the second.</span>
        <div class="ar">Rf على Ra للدخل الأول، و Rf على Rb للتاني.</div></div></div>
      <div class="step"><span class="k">2</span><div><span class="mth">= −[ 4 + 4 ] = −8 V</span>
        <span class="why">Each input is multiplied by its weight, and the sum is inverted.</span>
        <div class="ar">كل مدخل اتضرب في وزنه، والمجموع اتعكس.</div></div></div>
      <div class="step"><span class="k">3</span><div>The current <span class="mth">io</span> is the sum of the currents in the 10 kΩ and the 2 kΩ: <span class="mth">io = (vo − 0)/10 + (vo − 0)/2</span>
        <span class="why">Both resistors sit across the same voltage vo, since nodes a and b are at zero volts.</span>
        <div class="ar">المقاومتين عليهم نفس الجهد vo لأن العقدتين a و b عند صفر فولت.</div></div></div>
      <div class="step"><span class="k">4</span><div><span class="mth">io = −0.8 − 4 = −4.8 mA</span>
        <span class="why">The minus sign means the current leaves the node we are measuring at, opposite to the assumed direction.</span>
        <div class="ar">الإشارة السالبة معناها إن التيار خارج من العقدة اللي بنقيس عندها، عكس الاتجاه المفروض.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> vo = −8 V and io = −4.8 mA. If all the resistors are equal the output is simply the sum of the inputs scaled by Rf/R.
      <div class="ar">الخلاصة: الخرج سالب ٨ فولت والتيار سالب ٤٫٨ مللي أمبير. ولو كل المقاومات متساوية، الخرج بيبقى مجموع المداخل مضروب في نسبة Rf على R.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 08 · l12-difference ================= */
window.STUDY_EN[12]["l12-difference"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>A stage that amplifies the <b>difference</b> between two inputs and rejects anything the two share.</p>
  </div>
  <div class="ar">دايرة بتضخّم الفرق بين دخلين، وبترفض أي إشارة موجودة في الاتنين.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 380" role="img" aria-label="دائرة المكبّر الفارق"><rect x="0" y="0" width="720" height="380" fill="#080e15"/><polygon points="380,120 380,265 530,192.5" fill="rgba(251,191,36,.07)" stroke="#fbbf24" stroke-width="2.6" stroke-linejoin="round"/><text x="398" y="160" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">−</text><text x="398" y="242" fill="#fbbf24" font-size="22" text-anchor="middle" font-weight="700">+</text><circle cx="80" cy="150" r="17" fill="#121b26" stroke="#60a5fa" stroke-width="2.2"/><text x="80" y="146" fill="#60a5fa" font-size="13" text-anchor="middle">+</text><text x="80" y="162" fill="#60a5fa" font-size="13" text-anchor="middle">−</text><text x="54" y="155" fill="#94a8bc" font-size="14" text-anchor="middle">v1</text><path d="M97 150 H158" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M159,150 L162.64,137 L169.92,163 L177.72,137 L185,163 L192.28,137 L200.08,163 L207.36,137 L211,150" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M211 150 L380 150" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><circle cx="255" cy="150" r="4.2" fill="#2dd4bf"/><text x="258" y="140" fill="#2dd4bf" font-size="13" text-anchor="start" font-weight="400">a</text><path d="M255 150 L255 80 M255 80 H378 M431 80 L560 80 M560 80 L560 190 M560 190 L530 190" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M379,80 L382.64,67 L389.92,93 L397.72,67 L405,93 L412.28,67 L420.08,93 L427.36,67 L431,80" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><text x="405" y="50" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="600">R2</text><text x="185" y="120" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="600">R1</text><circle cx="80" cy="230" r="17" fill="#121b26" stroke="#60a5fa" stroke-width="2.2"/><text x="80" y="226" fill="#60a5fa" font-size="13" text-anchor="middle">+</text><text x="80" y="242" fill="#60a5fa" font-size="13" text-anchor="middle">−</text><text x="54" y="235" fill="#94a8bc" font-size="14" text-anchor="middle">v2</text><path d="M97 230 H158" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M159,230 L162.64,217 L169.92,243 L177.72,217 L185,243 L192.28,217 L200.08,243 L207.36,217 L211,230" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M211 230 L380 230" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><circle cx="285" cy="230" r="4.2" fill="#2dd4bf"/><text x="288" y="220" fill="#2dd4bf" font-size="13" text-anchor="start" font-weight="400">b</text><path d="M285,264 L272,267.64 L298,274.92 L272,282.72 L298,290 L272,297.28 L298,305.08 L272,312.36 L285,316" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M285 230 V263" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M285 316 L285 350" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><line x1="285" y1="350" x2="285" y2="366" stroke="#3f5568" stroke-width="2.6"/><line x1="269" y1="366" x2="301" y2="366" stroke="#3f5568" stroke-width="2.6"/><line x1="276" y1="373" x2="294" y2="373" stroke="#3f5568" stroke-width="2.4"/><line x1="282" y1="380" x2="288" y2="380" stroke="#3f5568" stroke-width="2.2"/><text x="321.6" y="290" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="600">R4</text><text x="185" y="200" fill="#fbbf24" font-size="13.5" text-anchor="middle" font-weight="600">R3</text><path d="M530,190 H640" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="656" y="196" fill="#94a8bc" font-size="14" text-anchor="start" font-weight="400">vo</text><text x="360" y="235" fill="#94a8bc" font-size="12" text-anchor="middle" font-weight="400"></text></svg></div>
  <figcaption>The difference amplifier: v1 reaches the inverting terminal through R1 with R2 as feedback, and v2 reaches the non-inverting terminal through R3 with R4 to ground. The output amplifies the difference and rejects what is common.
    <div class="ar">المكبّر الفارق: v1 على العاكس عبر R1 مع تغذية R2، و v2 على غير العاكس عبر R3 مع R4 للأرض، والخرج بيضخّم الفرق ويرفض الإشارة المشتركة.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>Derivation <span class="g">الاشتقاق</span></h3>
    <p>Start at the non-inverting side. KCL at node b:</p>
    <div class="formula">
      <span class="lbl">KCL AT NODE b</span>
      <div class="fx">(v2 − vb)/R3 = (vb − 0)/R4</div>
      <div class="fx" style="font-size:19px">vb = R4/(R3 + R4) · v2</div>
    </div>
    <p>With <span class="en">va = vb</span>, write KCL at a and substitute to get the general form:</p>
    <div class="formula">
      <span class="lbl">GENERAL FORM</span>
      <div class="fx" style="font-size:19px">vo = (1 + R2/R1)·R4/(R3+R4)·v2 − (R2/R1)·v1</div>
    </div>
    <div class="ar">بنبدأ من الطرف غير العاكس ونكتب KCL عند b، وبعدين بنستخدم va يساوي vb ونكتب KCL عند a ونعوّض، فنطلع الصيغة العامة.</div>
  </div>
  <div class="card violet">
    <h3>The balanced case <span class="g">الحالة الخاصة المهمة</span></h3>
    <p>Choose the resistors so that <span class="en">R2/R1 = R4/R3</span> and the general form collapses into something clean:</p>
    <div class="formula">
      <span class="lbl">DIFFERENCE AMPLIFIER</span>
      <div class="fx">vo = (R2 / R1) ( v2 − v1 )</div>
      <div class="legend"><span>gain = R2/R1</span><span>input = the difference of the two signals</span></div>
    </div>
    <div class="callout good"><span class="ic">✅</span><div>Meaning: anything common to v1 and v2, such as noise picked up on both wires, cancels itself, and only the difference survives. That is what makes it useful for measuring small signals.
      <div class="ar">أي إشارة مشتركة بين v1 و v2 زي الضوضاء على السلكين بتتشال تلقائيًا واللي بيفضل هو الفرق بس، وده اللي بيخليها مفيدة في قياس الإشارات الضعيفة.</div>
    </div></div>
    <div class="ar">لو اخترنا المقاومات بحيث النسبة متساوية، الصيغة بتتبسّط لـ R2 على R1 في الفرق بين الإشارتين.</div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 09 · l12-cascade ================= */
window.STUDY_EN[12]["l12-cascade"] = `
<div class="blk" dir="ltr">
  <div class="en-body">
    <p>When a large gain is needed, amplifier stages are connected one after another: the output of one is the input of the next.</p>
  </div>
  <div class="ar">لما نحتاج كسب كبير بنوصل دواير المكبّر ورا بعض: خرج مرحلة يبقى دخل اللي بعدها.</div>
</div>

<figure class="fig">
  <div class="figscroll"><svg viewBox="0 0 720 300" role="img" aria-label="توصيل ثلاث مراحل على التوالي cascade"><rect x="0" y="0" width="720" height="300" fill="#080e15"/><rect x="120" y="110" width="140" height="90" rx="12" fill="#121b26" stroke="#1d4a4a" stroke-width="1.8"/><text x="190" y="150" fill="#94a8bc" font-size="14.5" text-anchor="middle">Stage 1</text><text x="190" y="178" fill="#fbbf24" font-size="19" text-anchor="middle" font-weight="700">A1</text><rect x="320" y="110" width="140" height="90" rx="12" fill="#121b26" stroke="#1d4a4a" stroke-width="1.8"/><text x="390" y="150" fill="#94a8bc" font-size="14.5" text-anchor="middle">Stage 2</text><text x="390" y="178" fill="#fbbf24" font-size="19" text-anchor="middle" font-weight="700">A2</text><rect x="520" y="110" width="140" height="90" rx="12" fill="#121b26" stroke="#1d4a4a" stroke-width="1.8"/><text x="590" y="150" fill="#94a8bc" font-size="14.5" text-anchor="middle">Stage 3</text><text x="590" y="178" fill="#fbbf24" font-size="19" text-anchor="middle" font-weight="700">A3</text><path d="M40,155 H120" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M260,155 H320" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M460,155 H520" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M660,155 H700" stroke="#3f5568" stroke-width="2.6" fill="none" stroke-linejoin="round"/><text x="56" y="142" fill="#94a8bc" font-size="14" text-anchor="middle" font-weight="400">v1</text><text x="690" y="142" fill="#94a8bc" font-size="14" text-anchor="middle" font-weight="400">vo</text><text x="360" y="70" fill="#fbbf24" font-size="20" text-anchor="middle" font-weight="700">A = A1 · A2 · A3</text><text x="360" y="250" fill="#6b8199" font-size="12.5" text-anchor="middle" font-weight="400">خرج مرحلة = دخل اللي بعدها · الكسب الكلي = حاصل ضرب الكسب</text></svg></div>
  <figcaption>Cascade: each stage's output feeds the next, so the overall gain is the product of all the stage gains.
    <div class="ar">التتابع: خرج كل مرحلة بيدخل على اللي بعدها، فالكسب الكلي حاصل ضرب كسب المراحل كلها.</div>
  </figcaption>
</figure>

<div class="grid two">
  <div class="card cyan">
    <h3>The connection <span class="g">التوصيل</span></h3>
    <p>In practice op-amp circuits are connected <span class="en">in cascade</span><span class="g">على التوالي</span>, one after another, to reach a large overall gain.</p>
    <p>Each circuit in the chain is a <span class="en">stage</span><span class="g">مرحلة</span>, and the original signal is amplified by each stage's gain in turn.</p>
    <div class="ar">بنوصل دواير المكبّر راس براس عشان نحقق كسب كبير، وكل دايرة اسمها مرحلة، والإشارة بتتضخّم بكسب كل مرحلة.</div>
  </div>
  <div class="card amber">
    <h3>Overall gain <span class="g">الكسب الكلي</span></h3>
    <p>Since one stage's output is the next stage's input, the overall gain is the <b>product</b> of the stage gains:</p>
    <div class="formula">
      <span class="lbl">OVERALL GAIN</span>
      <div class="fx">A = A1 · A2 · A3</div>
      <div class="legend"><span><i>A1</i> first stage</span><span><i>A2</i> second</span><span><i>A3</i> third</span></div>
    </div>
    <div class="callout warn"><span class="ic">⚠️</span><div>Product, not sum. A stage of 10 followed by a stage of 10 gives 100, not 20.
      <div class="ar">الضرب مش الجمع: مرحلة كسبها ١٠ ورا مرحلة كسبها ١٠ = كسب ١٠٠ مش ٢٠.</div>
    </div></div>
    <div class="ar">الكسب الكلي حاصل ضرب كسب المراحل، مش مجموعهم.</div>
  </div>
</div>

<div class="example" data-ex dir="ltr">
  <div class="ex-head"><span class="badge">The slide's example</span><h4>Two non-inverting stages in cascade</h4></div>
  <div class="ex-body">
    <div class="q">Two non-inverting stages: the first uses 12 kΩ and 3 kΩ, the second 10 kΩ and 4 kΩ, the input is 20 mV, and a 10 kΩ resistor sits at the output. Find <span class="mth">vo</span> and <span class="mth">io</span>.</div>
    <div class="steps">
      <div class="step"><span class="k">1</span><div>Output of the first stage: <span class="mth">va = (1 + 12/3)(20) = 5 × 20 = 100 mV</span>
        <span class="why">Non-inverting gain is 1 + Rf/R1 = 1 + 4 = 5.</span>
        <div class="ar">كسب غير العاكس يساوي واحد زائد أربعة، يعني خمسة.</div></div></div>
      <div class="step"><span class="k">2</span><div>Output of the second stage: <span class="mth">vo = (1 + 10/4) va = (1 + 2.5)(100) = 350 mV</span>
        <span class="why">The second stage's input is the first stage's output, so its gain multiplies the 100 mV.</span>
        <div class="ar">دخل المرحلة التانية هو خرج الأولى، فبنضرب كسبها في ١٠٠ مللي.</div></div></div>
      <div class="step"><span class="k">3</span><div>Overall gain: <span class="mth">5 × 3.5 = 17.5</span>
        <span class="why">Which checks out: 350 ÷ 20 = 17.5. Cascade multiplies gains, it does not add them.</span>
        <div class="ar">مطابق: ٣٥٠ على ٢٠ يساوي ١٧٫٥، فالتتابع بيضرب الكسب.</div></div></div>
      <div class="step"><span class="k">4</span><div>The current <span class="mth">io</span> in the 10 kΩ: <span class="mth">io = (vo − vb)/10k</span> with <span class="mth">vb = va = 100 mV</span>
        <span class="why">Node b is the second stage's inverting terminal, and by the golden rule it equals node a.</span>
        <div class="ar">العقدة b هي الطرف العاكس للمرحلة التانية، ومساوية للعقدة a بالقاعدة الذهبية.</div></div></div>
      <div class="step"><span class="k">5</span><div><span class="mth">io = (350 − 100) × 10⁻³ / (10 × 10³) = 25 µA</span>
        <span class="why">250 mV across 10 kΩ is 25 µA.</span>
        <div class="ar">فرق ٢٥٠ مللي فولت على ١٠ كيلو يساوي ٢٥ ميكرو أمبير.</div></div></div>
    </div>
    <div class="answer"><b>Conclusion:</b> vo = 350 mV and io = 25 µA. Add a third stage and the overall gain is multiplied by its gain as well.
      <div class="ar">الخلاصة: الخرج ٣٥٠ مللي فولت والتيار ٢٥ ميكرو أمبير، ولو ضفت مرحلة تالتة الكسب بيتضرب في كسبها برضه.</div>
    </div>
    <div class="ex-foot"><button class="cbtn sm" data-next>Next step ▸</button><button class="cbtn sm ghost" data-all>Show all steps</button><button class="cbtn sm ghost" data-reset>From the start</button></div>
  </div>
</div>
`;

/* ================= LECTURE 12 · 10 · l12-recap ================= */
window.STUDY_EN[12]["l12-recap"] = `
<div class="blk" dir="ltr">
  <div class="en-body"><p>If there is no time left before the exam, read these cards and nothing else.</p></div>
  <div class="ar">لو مش فاضل وقت قبل الامتحان، اقرا البطاقات دي بس.</div>
</div>

<div class="grid">
  <div class="card cyan"><h3>The op amp <span class="g">المكبّر</span></h3>
    <p>An active element, a voltage-controlled voltage source. It sums, amplifies, integrates and differentiates. DIP-8: <b>2 − · 3 + · 6 out · 7 V+ · 4 V−</b>.</p>
    <div class="ar">عنصر نشط ومصدر جهد متحكم فيه بالجهد، بيجمع ويضخّم ويكامل ويشتق، وعلبة DIP-8: ٢ عاكس و٣ غير عاكس و٦ خرج و٧ تغذية موجبة و٤ سالبة.</div></div>
  <div class="card blue"><h3>The model <span class="g">الموديل</span></h3>
    <p><span class="en">v_d = v2 − v1</span> and <span class="en">vo = A·v_d</span>. A is the open-loop gain, and negative feedback returns the output to the inverting terminal.</p>
    <div class="ar">vd يساوي v2 ناقص v1، والخرج A في vd، و A كسب الحلقة المفتوحة، والتغذية الراجعة السالبة بترجّع الخرج على الطرف العاكس.</div></div>
  <div class="card violet"><h3>The golden rules <span class="g">القاعدة الذهبية</span></h3>
    <p>Ideal: <span class="en">A ≈ ∞ · Ri ≈ ∞ · Ro ≈ 0</span> ⟹ <span class="en">i1 = i2 = 0</span> and <span class="en">v1 = v2</span>. Non-inverting grounded means virtual ground.</p>
    <div class="ar">مثالي: كسب لانهائي ومقاومة دخل لانهائية وخرج صفر، فمفيش تيار بيدخل الطرفين و v1 يساوي v2، ولو غير العاكس على الأرض يبقى أرضي افتراضي.</div></div>
  <div class="card amber"><h3>Inverting <span class="g">العاكس</span></h3>
    <p><span class="en">vo = −(Rf/R1) vi</span>. Input on the inverting terminal, non-inverting grounded. The slide's numbers: 0.5 V in, −1.25 V out, 50 µA.</p>
    <div class="ar">الخرج سالب Rf على R1 في الدخل، والدخل على العاكس وغير العاكس على الأرض، ومثال السلايد: ٠٫٥ فولت دخل وخرج سالب ١٫٢٥ فولت وتيار ٥٠ ميكرو.</div></div>
  <div class="card cyan"><h3>Non-inverting <span class="g">غير العاكس</span></h3>
    <p><span class="en">vo = (1 + Rf/R1) vi</span>. Input on the non-inverting terminal, and the gain is positive and always ≥ 1.</p>
    <div class="ar">الخرج واحد زائد Rf على R1 في الدخل، والدخل على غير العاكس، والكسب موجب ودايمًا أكبر من أو يساوي واحد.</div></div>
  <div class="card blue"><h3>Summing <span class="g">الجامع</span></h3>
    <p><span class="en">vo = −Rf(va/Ra + vb/Rb)</span>. The slide's numbers: −8 V and io = −4.8 mA.</p>
    <div class="ar">الخرج سالب Rf في مجموع نسبة كل دخل لمقاومته، ومثال السلايد: سالب ٨ فولت وتيار سالب ٤٫٨ مللي.</div></div>
  <div class="card violet"><h3>Difference <span class="g">الفارق</span></h3>
    <p><span class="en">vo = (R2/R1)(v2 − v1)</span> when <span class="en">R2/R1 = R4/R3</span>. It rejects whatever the two inputs share.</p>
    <div class="ar">الخرج R2 على R1 في الفرق بين الإشارتين لما النسبتين متساويتين، وبيرفض الإشارة المشتركة.</div></div>
  <div class="card amber"><h3>Cascade <span class="g">التتابع</span></h3>
    <p><span class="en">A = A1·A2·A3</span>. The slide's numbers: 20 mV → 100 mV → 350 mV, io = 25 µA.</p>
    <div class="ar">الكسب الكلي حاصل ضرب كسب المراحل، ومثال السلايد: من ٢٠ مللي لـ ١٠٠ لـ ٣٥٠ مللي فولت وتيار ٢٥ ميكرو.</div></div>
</div>
`;

window.STUDY_EN_TITLES[12]["l12-noninverting"] = "The non-inverting amplifier";
window.STUDY_EN_TITLES[12]["l12-summing"] = "The summing amplifier";
window.STUDY_EN_TITLES[12]["l12-difference"] = "The difference amplifier";
window.STUDY_EN_TITLES[12]["l12-cascade"] = "The cascade amplifier";
window.STUDY_EN_TITLES[12]["l12-recap"] = "Lecture recap in half a page";
