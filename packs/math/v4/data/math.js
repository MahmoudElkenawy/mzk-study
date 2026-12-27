/* data/math.js — محتوى مادة الرياضيات (رياضيات متقطعة) */
window.STUDY = window.STUDY || { subjects: [] };
(function () {
  var SUBJ = {
 "id": "math",
 "name": "الرياضيات",
 "en": "Mathematics 1 (Discrete Mathematics)",
 "short": "الرياضيات",
 "ready": true,
 "color": "violet",
 "desc": "رياضيات ١ (رياضيات متقطعة، BS101): المنطق، المجموعات، الدوال والمتتابعات والمصفوفات، العلاقات المتكررة والاستقراء، العلاقات، الجرافات، نظرية الأعداد.",
 "meta": {
  "uni": "جامعة المنصورة · كلية الحاسبات والمعلومات",
  "staff": "أ.د. رشا صقر · أ.د. سامر الموجي · د. عمرو الدكاوي",
  "source": "سلايدات المحاضرات + كتاب Math1 for Computer Science + شيتات ومقالات MCQ"
 },
 "tools": [],
 "note": "المحتوى بيتكتب محاضرة محاضرة من ملفات المنهج.",
 "lectures": [
  {
   "n": 1,
   "id": "l1",
   "title": "المنطق ١ · القضايا والروابط",
   "en": "Logic 1 · Propositions and Connectives",
   "kicker": "المحاضرة ١ · CHAPTER 1 · PROPOSITIONAL LOGIC",
   "h1": "المنطق: القضايا والروابط المنطقية",
   "sub": "من «إيه هي القضية أصلًا؟» لحد ما تبني جدول حقيقة وتترجم جملة إنجليزي لمنطق صح، وتعرف تفرّق بين العطف والفصل والشرط والتكافؤ.",
   "sections": [
    {
     "id": "what",
     "title": "الرياضيات المتقطعة إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What discrete mathematics is <span class=\"g\">الرياضيات المتقطعة إيه</span></h2>\n  <span class=\"en2\">Lecture 1 · Chapter 1 · Propositional logic</span>\n  <span class=\"lead\">قبل أي رمز منطقي، لازم تعرف المادة بتتكلم عن إيه، وليه هي أساس لكل حاجة في الحاسبات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Mathematics divides into two kinds. <b>Continuous</b> mathematics studies quantities that change smoothly: the real line, limits, derivatives. <b>Discrete</b> mathematics studies objects that are separate and countable: whole numbers, sets, strings, graphs, logical statements.</p>\n  </div>\n  <div class=\"ar\">الرياضيات بتتقسم نوعين. <b>المتصلة</b> بتدرس كميات بتتغير بسلاسة زي الأعداد الحقيقية والنهايات والتفاضل. و<b>المتقطعة</b> بتدرس حاجات منفصلة ومعدودة: أعداد صحيحة، مجموعات، سلاسل، جرافات، قضايا منطقية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The course slides put the analogy in one line: <span class=\"mth\">discrete : continuous :: digital : analog</span>. A digital signal jumps between separate values, an analog signal slides through all of them. Your computer is a discrete machine, so the mathematics that describes it is discrete too.</p>\n  </div>\n  <div class=\"ar\">السلايدات بتحط التشبيه في سطر واحد: المتقطع للمتصل زي الديجيتال للأنالوج. الإشارة الديجيتال بتنط بين قيم منفصلة، والأنالوج بتعدّي على كل القيم. والكمبيوتر بتاعك جهاز متقطع، فالرياضيات اللي بتوصفه متقطعة برضه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So the course is the study of <b>discrete structures</b>: well-defined objects built from a definite pattern. These are the objects you will meet all term:</p>\n  </div>\n  <div class=\"ar\">يعني المادة هي دراسة <b>التراكيب المتقطعة</b>: كائنات محددة بوضوح ومبنية على نمط معيّن. ودي الحاجات اللي هتقابلها طول الترم:</div>\n</div>\n\n<div class=\"grid\">\n  <div class=\"card cyan\">\n    <h3>Sets <span class=\"en\">مجموعات</span></h3>\n    <p>Groups of distinct objects. They are the ground everything else is built on.</p>\n    <p class=\"muted\">أساس كل حاجة: تجميع عناصر مختلفة في كيان واحد.</p>\n  </div>\n  <div class=\"card\">\n    <h3>Logic <span class=\"en\">منطق</span></h3>\n    <p>Statements, connectives and quantifiers, and how to prove things from them.</p>\n    <p class=\"muted\">القضايا والروابط والمكممات، وإزاي تبرهن.</p>\n  </div>\n  <div class=\"card\">\n    <h3>Functions &amp; sequences <span class=\"en\">دوال ومتتابعات</span></h3>\n    <p>Rules that send inputs to outputs, and ordered lists of values.</p>\n    <p class=\"muted\">قواعد بتحوّل مدخل لمخرج، وقوائم مرتبة من القيم.</p>\n  </div>\n  <div class=\"card\">\n    <h3>Relations <span class=\"en\">علاقات</span></h3>\n    <p>Which elements are connected to which: pairs, digraphs, matrices.</p>\n    <p class=\"muted\">مين مرتبط بمين: أزواج، أسهم، مصفوفات.</p>\n  </div>\n  <div class=\"card blue\">\n    <h3>Graphs &amp; trees <span class=\"en\">جرافات وأشجار</span></h3>\n    <p>Vertices and edges: networks, paths, circuits, hierarchies.</p>\n    <p class=\"muted\">رؤوس وحواف: شبكات ومسارات ودوائر وهرميات.</p>\n  </div>\n  <div class=\"card\">\n    <h3>Integers, strings, bits <span class=\"en\">أعداد وسلاسل وبتات</span></h3>\n    <p>The countable raw material: divisibility, modular arithmetic, bit strings, n-tuples.</p>\n    <p class=\"muted\">المادة الخام المعدودة: القسمة والحساب النمطي والسلاسل الثنائية.</p>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These structures are not independent. The slides draw them as a hierarchy: one structure can be <b>defined in terms of</b> simpler ones. Sets sit at the bottom, because a relation is a set of pairs, a function is a special relation, and a graph is a set of vertices plus a set of edges.</p>\n  </div>\n  <div class=\"ar\">التراكيب دي مش منفصلة. السلايدات بترسمها هرم: تركيب بيتعرّف بدلالة اللي أبسط منه. المجموعات تحت خالص، لأن العلاقة هي مجموعة أزواج، والدالة علاقة خاصة، والجراف مجموعة رؤوس + مجموعة حواف.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">How the course fits together</span>\n  <div class=\"fx\">sets → relations → functions → sequences &nbsp;·&nbsp; sets → graphs → trees</div>\n  <div class=\"legend\"><span><i>→</i> can be defined in terms of</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Why a computer science student needs it.</b> Every serious part of computing sits on discrete mathematics: counting the steps of an algorithm, proving a program correct, designing a database schema, reading a logic circuit, choosing a data structure, analysing a network.</p>\n  </div>\n  <div class=\"ar\">وليه إنت بالذات محتاجها؟ كل جزء جدّي في الحاسبات قاعد على الرياضيات المتقطعة: عد خطوات الخوارزمية، إثبات صحة برنامج، تصميم قاعدة بيانات، قراءة دايرة منطقية، اختيار هيكل بيانات، تحليل شبكة.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">🗺️</div>\n  <div>\n    <b>خريطة المادة (٩ محاضرات)</b>\n    <p>١ المنطق: القضايا والروابط · ٢ التكافؤات والمحمولات · ٣ المكممات المتداخلة والبراهين · ٤ المجموعات · ٥ الدوال والمتتابعات والمصفوفات · ٦ العلاقات المتكررة والاستقراء · ٧ العلاقات · ٨ الجرافات · ٩ نظرية الأعداد.</p>\n    <p class=\"muted\">المحاضرة دي هي الأولى: المنطق. كل اللي بعدها هيتكلم بلغة هنبنيها هنا.</p>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One habit from the first minute: in this subject a sentence is a tool, not decoration. You will be asked to decide whether it is true or false, and later to prove it. So the first question to ask about any sentence is: <b>can it be true or false at all?</b></p>\n  </div>\n  <div class=\"ar\">عادة واحدة من أول دقيقة: في المادة دي الجملة أداة مش زينة. هتتسأل تقرر هي صح ولا غلط، وبعدين تبرهنها. فأول سؤال تسأله لأي جملة: هل هي أصلًا ينفع تكون صح أو غلط؟</div>\n</div>"
    },
    {
     "id": "prop",
     "title": "القضية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Propositions <span class=\"g\">القضية</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">أهم تعريف في المحاضرة كلها. لو غلطت فيه، كل اللي بعده يبقى ماشي على رمل.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>proposition</b> is a declarative sentence that is either <b>true</b> or <b>false</b>, but not both. It must have exactly one truth value. We write propositions with lowercase letters <span class=\"mth\">p, q, r, s</span> and their truth value as <span class=\"mth\">T</span> or <span class=\"mth\">F</span>.</p>\n  </div>\n  <div class=\"ar\"><b>القضية</b> هي جملة خبرية تكون إما <b>صح</b> أو <b>غلط</b>، ومش الاتنين مع بعض. لازم يكون ليها قيمة حقيقة واحدة بس. بنرمزللقضية بحرف صغير زي <span class=\"mth\">p, q, r</span>، وقيمة الحقيقة <span class=\"mth\">T</span> أو <span class=\"mth\">F</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two conditions hide in that definition, and exam questions attack both of them:</p>\n    <ol>\n      <li>It must be <b>declarative</b>. A question, a command, an exclamation or an opinion is not a statement about the world, so it has no truth value.</li>\n      <li>It must be <b>definite</b>. If the truth value depends on something unknown, such as a variable, then it is not a proposition yet.</li>\n    </ol>\n  </div>\n  <div class=\"ar\">في التعريف شرطين، وأسئلة الامتحان بتضرب على الاتنين: لازم تكون <b>خبرية</b> (سؤال أو أمر أو تعجب أو رأي مش قضية)، ولازم تكون <b>محددة</b> (لو صحتها متوقفة على حاجة مجهولة زي متغير، فمش قضية لسه).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Sort these sentences. The right column says why the sentence is or is not a proposition.</p>\n  </div>\n  <div class=\"ar\">صنّف الجمل دي. العمود اليمين بيقول ليه الجملة قضية أو لأ.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Sentence</th><th>Proposition?</th><th>Why</th></tr>\n  <tr><td>Washington, D.C. is the capital of the United States.</td><td>T ✓</td><td>Declarative and true</td></tr>\n  <tr><td>Toronto is the capital of Canada.</td><td>F ✓</td><td>Declarative and false: it is still a proposition</td></tr>\n  <tr><td><span class=\"mth\">1 + 1 = 2</span></td><td>T ✓</td><td>A mathematical statement with a fixed truth value</td></tr>\n  <tr><td><span class=\"mth\">2 + 2 = 3</span></td><td>F ✓</td><td>False, but a proposition</td></tr>\n  <tr><td>What time is it?</td><td>✗</td><td>A question, not declarative</td></tr>\n  <tr><td>Read this carefully.</td><td>✗</td><td>A command</td></tr>\n  <tr><td><span class=\"mth\">x + 1 = 2</span></td><td>✗</td><td>Truth depends on <span class=\"mth\">x</span>: not definite</td></tr>\n  <tr><td>God bless you!</td><td>✗</td><td>An exclamation</td></tr>\n</table></div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: \"false\" does not mean \"not a proposition\"</div>\n  <p dir=\"ltr\">A false statement is still a proposition. \"Toronto is the capital of Canada\" is false and it is a proposition, because it <i>claims</i> something that can be checked. The sentences that are not propositions are the ones that make no claim at all.</p>\n  <div class=\"ar\">الجملة الغلط تفضل قضية. «تورونتو عاصمة كندا» غلط، وبرضه قضية، لأنها بتدّعي حاجة ينفع نتأكد منها. اللي مش قضية هي الجملة اللي مش بتدّعي حاجة أصلًا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Atomic and compound.</b> A single proposition that cannot be broken into smaller propositions is <b>atomic</b>: <span class=\"mth\">p</span> = \"It is raining\". Two or more atomic propositions joined by a <b>connective</b> form a <b>compound proposition</b>: <span class=\"mth\">p ∧ q</span> = \"It is raining and I have an umbrella\".</p>\n  </div>\n  <div class=\"ar\"><b>بسيطة ومركّبة.</b> القضية الواحدة اللي مش بتتجزأ لقضايا أصغر اسمها بسيطة. اتنين أو أكتر بيتوصلوا برابط منطقي فيكونوا قضية مركّبة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Is it a proposition?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Decide whether each sentence is a proposition, and give its truth value when it is one:<br>\n      (a) <span class=\"mth\">3 &lt; 5</span> &nbsp; (b) \"Help me with this sheet.\" &nbsp; (c) <span class=\"mth\">y² ≥ 0</span> for every real <span class=\"mth\">y</span> &nbsp; (d) \"This sentence is false.\"</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) Declarative, and <span class=\"mth\">3 &lt; 5</span> is true.\n        <span class=\"why\">It makes a checkable claim and has exactly one truth value, so it is a proposition with value T.</span>\n        <div class=\"ar\">(أ) جملة خبرية و<span class=\"mth\">3 &lt; 5</span> صح، فقضية قيمتها T.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) Not a proposition.\n        <span class=\"why\">It is a request, not a claim about the world, so asking \"true or false?\" makes no sense.</span>\n        <div class=\"ar\">(ب) مش قضية، لأنها طلب مش خبر، فالسؤال «صح ولا غلط» مالوش معنى.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(c) A proposition, and it is true.\n        <span class=\"why\">The variable is bound by \"for every real y\", so the sentence has a fixed truth value. Without that quantifier it would not be a proposition.</span>\n        <div class=\"ar\">(ج) قضية وصح، لأن المتغير مربوط بـ«لكل y حقيقي»، فالجملة ليها قيمة حقيقة ثابتة. من غير المكمم كانت هتبقى مش قضية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>(d) Not a proposition.\n        <span class=\"why\">If it were true it would be false, and if it were false it would be true. It cannot be assigned one truth value, so it is a paradox, not a proposition.</span>\n        <div class=\"ar\">(د) مش قضية. لو صح تبقى غلط، ولو غلط تبقى صح، فمينفعش تاخد قيمة حقيقة واحدة. دي مفارقة مش قضية.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> (a) proposition, T · (b) not a proposition · (c) proposition, T · (d) not a proposition.\n      <div class=\"ar\">الخلاصة: (أ) قضية صح · (ب) مش قضية · (ج) قضية صح · (د) مش قضية.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Where this leads.</b> The sentence <span class=\"mth\">x + 1 = 2</span> is not a proposition because <span class=\"mth\">x</span> is free. Make <span class=\"mth\">x</span> known, or bind it with \"for all\" or \"there exists\", and it becomes one. That is exactly the subject of Lecture 2 (predicates and quantifiers).</p>\n  </div>\n  <div class=\"ar\">وده اللي بيوصلنا للمحاضرة الجاية: <span class=\"mth\">x + 1 = 2</span> مش قضية لأن <span class=\"mth\">x</span> حر. حدّد <span class=\"mth\">x</span> أو اربطه بـ«لكل» أو «يوجد» ويبقى قضية. وده بالظبط موضوع المحاضرة ٢ (المحمولات والمكممات).</div>\n</div>"
    },
    {
     "id": "connectives",
     "title": "النفي والعطف والفصل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Negation, conjunction, disjunction <span class=\"g\">النفي والعطف والفصل</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">أربع روابط بتتحكم في كل حاجة بعد كده. كل واحدة ليها جدول حقيقة تحفظه وتفهمه مش تحفظه وبس.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>connective</b> is a logical operator that joins propositions. Each one is defined completely by its <b>truth table</b>: the value of the compound for every possible combination of its parts.</p>\n  </div>\n  <div class=\"ar\">الرابط المنطقي عامل بيوصل القضايا ببعض. وكل رابط بيتعرّف بالكامل بـ<b>جدول الحقيقة</b> بتاعه: قيمة المركّبة في كل احتمال للقضايا اللي جواه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>1 · Negation</b> <span class=\"mth\">¬p</span> (also written <span class=\"mth\">~p</span> or <span class=\"mth\">p̄</span>): \"not p\". It flips the truth value. Read it as \"It is not the case that p\".</p>\n  </div>\n  <div class=\"ar\"><b>النفي</b> <span class=\"mth\">¬p</span>: «ليس p». بيقلب قيمة الحقيقة. بيتقري: «مش صح إن p».</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>¬p</th></tr>\n  <tr><td>T</td><td>F</td></tr>\n  <tr><td>F</td><td>T</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>2 · Conjunction</b> <span class=\"mth\">p ∧ q</span>: \"p and q\". True only when <b>both</b> parts are true. In English it also appears as \"but\", \"also\", \"both ... and\", \"although\".</p>\n  </div>\n  <div class=\"ar\"><b>العطف</b> <span class=\"mth\">p ∧ q</span>: «p و q». صح بس لما الاتنين صح. وفي الإنجليزي بيجي كمان بـ but و also و both...and.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>q</th><th>p ∧ q</th></tr>\n  <tr><td>T</td><td>T</td><td>T</td></tr>\n  <tr class=\"f\"><td>T</td><td>F</td><td>F</td></tr>\n  <tr class=\"f\"><td>F</td><td>T</td><td>F</td></tr>\n  <tr class=\"f\"><td>F</td><td>F</td><td>F</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>3 · Disjunction</b> <span class=\"mth\">p ∨ q</span>: \"p or q\", and it is <b>inclusive</b>: true when at least one part is true, and also when both are. False only when both are false.</p>\n  </div>\n  <div class=\"ar\"><b>الفصل</b> <span class=\"mth\">p ∨ q</span>: «p أو q»، وهو <b>شامل</b>: صح لو واحد منهم صح، وصح لو الاتنين صح. غلط بس لو الاتنين غلط.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>q</th><th>p ∨ q</th></tr>\n  <tr class=\"hi\"><td>T</td><td>T</td><td>T</td></tr>\n  <tr class=\"hi\"><td>T</td><td>F</td><td>T</td></tr>\n  <tr class=\"hi\"><td>F</td><td>T</td><td>T</td></tr>\n  <tr><td>F</td><td>F</td><td>F</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>4 · Exclusive or</b> <span class=\"mth\">p ⊕ q</span>: \"p or q, but not both\". True when exactly one of them is true. This is the everyday \"or\" in \"the menu comes with soup or salad\".</p>\n  </div>\n  <div class=\"ar\"><b>الفصل الحصري</b> <span class=\"mth\">p ⊕ q</span>: «p أو q، بس مش الاتنين». صح لما واحد بس يكون صح. وده الـ«أو» بتاع الحياة اليومية في «الأوردر معاه شوربة أو سلطة».</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>q</th><th>p ⊕ q</th></tr>\n  <tr><td>T</td><td>T</td><td>F</td></tr>\n  <tr class=\"hi\"><td>T</td><td>F</td><td>T</td></tr>\n  <tr class=\"hi\"><td>F</td><td>T</td><td>T</td></tr>\n  <tr><td>F</td><td>F</td><td>F</td></tr>\n</table></div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: \"or\" in an exam is inclusive unless it says otherwise</div>\n  <p dir=\"ltr\">In mathematics <span class=\"mth\">∨</span> always means \"at least one\". If the question means \"exactly one\", it says so, or it uses <span class=\"mth\">⊕</span>. Do not import the everyday exclusive meaning into <span class=\"mth\">∨</span>.</p>\n  <div class=\"ar\">في الرياضيات <span class=\"mth\">∨</span> معناها «واحد على الأقل». لو المقصود «واحد بالظبط» بتتقال صريحة أو بتستخدم <span class=\"mth\">⊕</span>. متجيبش معنى «أو» اليومي على <span class=\"mth\">∨</span>.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Build a compound and evaluate it</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">p</span> = \"Ahmed studies every day\" (T) and <span class=\"mth\">q</span> = \"Ahmed passes the exam\" (T). Find the value of <span class=\"mth\">¬p ∧ q</span>, <span class=\"mth\">p ∨ ¬q</span> and <span class=\"mth\">p ⊕ q</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Write the values: <span class=\"mth\">p = T</span>, <span class=\"mth\">q = T</span>, so <span class=\"mth\">¬p = F</span> and <span class=\"mth\">¬q = F</span>.\n        <span class=\"why\">Negation is computed first, before the compound is assembled.</span>\n        <div class=\"ar\">نكتب القيم: p و q صح، فنفيهم بقى غلط. النفي بيتحسب الأول.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">¬p ∧ q = F ∧ T = F</span>\n        <span class=\"why\">Conjunction needs both sides true, and the left side is false.</span>\n        <div class=\"ar\">العطف محتاج الاتنين صح، والشمال غلط، فالنتيجة غلط.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">p ∨ ¬q = T ∨ F = T</span>\n        <span class=\"why\">Disjunction needs only one true side, and the left side is true.</span>\n        <div class=\"ar\">الفصل محتاج واحد صح بس، والشمال صح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div><span class=\"mth\">p ⊕ q = T ⊕ T = F</span>\n        <span class=\"why\">Exclusive or rejects the case where both are true.</span>\n        <div class=\"ar\">الحصري بيرفض الحالة اللي الاتنين فيها صح.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">¬p ∧ q = F</span>, <span class=\"mth\">p ∨ ¬q = T</span>, <span class=\"mth\">p ⊕ q = F</span>.\n      <div class=\"ar\">الخلاصة: الأول غلط، والتاني صح، والتالت غلط.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "impl",
     "title": "الشرط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The conditional <span class=\"g\">الشرط</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">أكتر رابط بيتلخبط فيه الطلبة، وهو أهم واحد في البراهين. جدوله سطر واحد بس، وكل اللخبطة من السطر ده.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>implication</b> or <b>conditional</b> is written <span class=\"mth\">p → q</span> and read \"if p, then q\". The left part <span class=\"mth\">p</span> is the <b>hypothesis</b> (antecedent, premise), and the right part <span class=\"mth\">q</span> is the <b>conclusion</b> (consequent).</p>\n  </div>\n  <div class=\"ar\"><b>الشرط</b> <span class=\"mth\">p → q</span> بيتقري «لو p يبقى q». الشمال <span class=\"mth\">p</span> اسمه <b>الفرض</b>، واليمين <span class=\"mth\">q</span> اسمه <b>النتيجة</b>.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>q</th><th>p → q</th></tr>\n  <tr class=\"hi\"><td>T</td><td>T</td><td>T</td></tr>\n  <tr class=\"f\"><td>T</td><td>F</td><td>F</td></tr>\n  <tr class=\"hi\"><td>F</td><td>T</td><td>T</td></tr>\n  <tr class=\"hi\"><td>F</td><td>F</td><td>T</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the table as a rule: <b>an implication is false in exactly one case</b>, when the hypothesis is true and the conclusion is false. In every other case it counts as true.</p>\n  </div>\n  <div class=\"ar\">اقرا الجدول كقاعدة: <b>الشرط غلط في حالة واحدة بس</b>، لما الفرض صح والنتيجة غلط. غير كده يعتبر صح.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Why is F → F true?</b> Because an implication is a <b>promise</b>, not a claim that the hypothesis happens. A father says: \"If you get an A, I will buy you a phone.\" The only situation where he lied is: you got an A, and he did not buy the phone. If you did not get an A, he never broke his promise, so the statement was not false.</p>\n  </div>\n  <div class=\"ar\"><b>ليه F → F تبقى صح؟</b> لأن الشرط <b>وعد</b>، مش ادعاء إن الفرض حصل. أب قال لابنه: «لو جبت A هجبلك موبايل». الحالة الوحيدة اللي يبقى فيها كدّاب هي: جبت A وما جابلوش. لو ما جبتش A، هو ماخلفش وعده، فالجملة ما بقتش غلط.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The one false row</span>\n  <div class=\"fx\">p → q &nbsp;is false &nbsp;⇔&nbsp; p = T and q = F</div>\n  <div class=\"legend\"><span><i>⇔</i> if and only if</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>English has many ways to say the same implication, and the exam uses all of them. Learn the list, because translating the wrong direction is the most common lost mark in this lecture:</p>\n  </div>\n  <div class=\"ar\">الإنجليزي عنده طرق كتير يقول بيها نفس الشرط، والامتحان بيستخدمهم كلهم. احفظ القايمة، لأن عكس الاتجاه هو أكتر غلطة بتضيع درجات في المحاضرة دي:</div>\n</div>\n\n<dl class=\"law\">\n  <dt>if p, then q</dt><dd>the plain form</dd>\n  <dt>p implies q</dt><dd>same direction</dd>\n  <dt>if p, q</dt><dd>same direction</dd>\n  <dt>p only if q</dt><dd>same direction: <span class=\"mth\">p → q</span>, not <span class=\"mth\">q → p</span></dd>\n  <dt>q if p</dt><dd>same direction: <span class=\"mth\">p → q</span></dd>\n  <dt>q when p</dt><dd>same direction</dd>\n  <dt>q whenever p</dt><dd>same direction</dd>\n  <dt>p is sufficient for q</dt><dd>enough for q to happen: <span class=\"mth\">p → q</span></dd>\n  <dt>q is necessary for p</dt><dd>without q there is no p: <span class=\"mth\">p → q</span></dd>\n  <dt>q unless ¬p</dt><dd>same direction</dd>\n</dl>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: \"only if\" is not \"if\"</div>\n  <p dir=\"ltr\">\"You pass only if you study\" means <span class=\"mth\">pass → study</span>: studying is necessary. It does <b>not</b> mean \"if you study you pass\". \"You pass if you study\" is the other direction, <span class=\"mth\">study → pass</span>. The position of \"only\" decides the direction.</p>\n  <div class=\"ar\">«تنجح بس لو ذاكرت» معناها النجاح بيستلزم المذاكرة، مش إن المذاكرة كفاية. كلمة only هي اللي بتحدد الاتجاه، و«تنجح لو ذاكرت» اتجاه تاني خالص.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Translate and evaluate a conditional</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">p</span> = \"It rains\" and <span class=\"mth\">q</span> = \"The ground is wet\". Write each sentence in symbols and say when it is false:<br>\n      (a) \"If it rains, then the ground is wet.\"<br>\n      (b) \"The ground is wet only if it rains.\"<br>\n      (c) \"It rains whenever the ground is wet.\"</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) <span class=\"mth\">p → q</span>\n        <span class=\"why\">\"If p then q\" is the plain form, direction p to q.</span>\n        <div class=\"ar\">(أ) الشرط العادي: من p إلى q.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) <span class=\"mth\">q → p</span>\n        <span class=\"why\">\"A only if B\" puts the condition on B: B is necessary for A, so the arrow goes from A to B, here from q to p.</span>\n        <div class=\"ar\">(ب) «only if» بتحط الشرط على اللي بعدها: q → p.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(c) <span class=\"mth\">q → p</span>\n        <span class=\"why\">\"p whenever q\" means every time q happens, p happens: q is the trigger, so the arrow starts at q.</span>\n        <div class=\"ar\">(ج) «whenever» معناها كل مرة q يحصل يبقى p، فالسهم من q.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>(a) is false when it rains and the ground stays dry. (b) and (c) are false when the ground is wet and it did not rain.\n        <span class=\"why\">In each case the false row is hypothesis true, conclusion false for that arrow direction.</span>\n        <div class=\"ar\">(أ) تبقى غلط لو مطرت والأرض فضلت ناشفة. (ب) و(ج) غلط لو الأرض مبلولة وما مطرتش. في الحالتين الفرض صح والنتيجة غلط.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> (a) <span class=\"mth\">p → q</span> · (b) <span class=\"mth\">q → p</span> · (c) <span class=\"mth\">q → p</span>. Notice that (b) and (c) say the same thing as each other, and the opposite direction of (a).\n      <div class=\"ar\">الخلاصة: (أ) اتجاه، و(ب) و(ج) نفس الاتجاه المعاكس. خد بالك إن (ب) و(ج) بيقولوا نفس الحاجة، عكس (أ).</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "contra",
     "title": "العكس والمعاكس والمضاد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Converse, inverse, contrapositive <span class=\"g\">العكس والمعاكس والمضاد</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">تلات نسخ من نفس الشرط. واحدة منهم بس بتساويه في الحقيقة، وهنستخدمها في البراهين في المحاضرة ٣.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>From one implication <span class=\"mth\">p → q</span> we can build three related implications by moving or negating the two parts. They look similar and are <b>not</b> equivalent to each other.</p>\n  </div>\n  <div class=\"ar\">من شرط واحد <span class=\"mth\">p → q</span> بنطلع تلات شروط مرتبطة بيه، بنقل أو بنفي الطرفين. شكلهم قريب من بعض، ومش متكافئين.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Name</th><th>Form</th><th>Built by</th></tr>\n  <tr><td>Conditional</td><td>p → q</td><td>the original</td></tr>\n  <tr><td>Converse</td><td>q → p</td><td>swapping the two parts</td></tr>\n  <tr><td>Inverse</td><td>¬p → ¬q</td><td>negating both parts, same order</td></tr>\n  <tr class=\"hi\"><td>Contrapositive</td><td>¬q → ¬p</td><td>swapping and negating both</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The important fact: <b>an implication and its contrapositive are logically equivalent</b>. They always have the same truth value. The converse and the inverse are equivalent to each other, but not to the original.</p>\n  </div>\n  <div class=\"ar\">المهم: <b>الشرط ومعاكسه المضاد متكافئان منطقيًا</b>، دايماً ليهم نفس قيمة الحقيقة. أما العكس والمضاد (inverse) فمتكافئين مع بعض، ومش متكافئين مع الأصل.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Equivalences that always hold</span>\n  <div class=\"fx\">p → q &nbsp;≡&nbsp; ¬q → ¬p</div>\n  <div class=\"fx\">q → p &nbsp;≡&nbsp; ¬p → ¬q</div>\n  <div class=\"legend\"><span><i>≡</i> logically equivalent</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Why does it work? Both statements are false in exactly one situation. <span class=\"mth\">p → q</span> is false when <span class=\"mth\">p</span> is true and <span class=\"mth\">q</span> is false. <span class=\"mth\">¬q → ¬p</span> is false when <span class=\"mth\">¬q</span> is true and <span class=\"mth\">¬p</span> is false, which is the same situation: <span class=\"mth\">q</span> false, <span class=\"mth\">p</span> true. Same false row means same truth table.</p>\n  </div>\n  <div class=\"ar\">ليه بتحصل كده؟ الاتنين غلط في حالة واحدة بس. الشرط الأصلي غلط لما p صح و q غلط. والمعاكس المضاد غلط لما ¬q صح و ¬p غلط، وده نفس الحالة بالظبط. نفس الصف الغلط = نفس جدول الحقيقة.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>q</th><th>p → q</th><th>q → p</th><th>¬p → ¬q</th><th>¬q → ¬p</th></tr>\n  <tr class=\"hi\"><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td></tr>\n  <tr class=\"f\"><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td><td>F</td></tr>\n  <tr><td>F</td><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td></tr>\n  <tr class=\"hi\"><td>F</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Look at the columns. Column 3 and column 6 are identical: that is the equivalence. Column 4 and column 5 are identical too, which is the second equivalence. Column 3 and column 4 differ in row 2 and row 3, which is why the converse is <b>not</b> the same statement.</p>\n  </div>\n  <div class=\"ar\">بص على الأعمدة. العمود ٣ و٦ متطابقين، ودي التكافؤ الأول. العمود ٤ و٥ متطابقين برضه، ودي التكافؤ التاني. العمود ٣ و٤ مختلفين في الصف التاني والتالت، وعشان كده العكس مش نفس الجملة.</div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: swapping the parts changes the meaning</div>\n  <p dir=\"ltr\">\"If it is a square then it is a rectangle\" is true. Its converse, \"if it is a rectangle then it is a square\", is false. The contrapositive, \"if it is not a rectangle then it is not a square\", is true again. Always check the direction before you trust a sentence.</p>\n  <div class=\"ar\">«لو كان مربع يبقى مستطيل» صح. عكسها «لو كان مستطيل يبقى مربع» غلط. أما معاكسها المضاد «لو مش مستطيل يبقى مش مربع» صح تاني. دايماً راجع الاتجاه قبل ما تثق في الجملة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Write all three forms</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Take the statement: \"If a number is divisible by 4, then it is even.\" Write its converse, inverse and contrapositive, and say which are true.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Name the parts: <span class=\"mth\">p</span> = \"divisible by 4\", <span class=\"mth\">q</span> = \"even\".\n        <span class=\"why\">Naming the parts first stops you from losing half of a long sentence when you rewrite it.</span>\n        <div class=\"ar\">نسمّي الأجزاء الأول، عشان ما نضيعش نص الجملة وإحنا بنعيد كتابتها.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Converse <span class=\"mth\">q → p</span>: \"If a number is even, then it is divisible by 4.\"\n        <span class=\"why\">Only the order changes, nothing is negated. This one is false: 6 is even and not divisible by 4.</span>\n        <div class=\"ar\">العكس: «لو العدد زوجي يبقى يقبل القسمة على ٤». غلط، لأن ٦ زوجي ومش بيقبل القسمة على ٤.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Inverse <span class=\"mth\">¬p → ¬q</span>: \"If a number is not divisible by 4, then it is not even.\"\n        <span class=\"why\">Both parts negated, order kept. Also false, by the same number 6.</span>\n        <div class=\"ar\">المضاد (inverse): نفي الطرفين بنفس الترتيب. غلط برضه، بنفس المثال ٦.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Contrapositive <span class=\"mth\">¬q → ¬p</span>: \"If a number is not even, then it is not divisible by 4.\"\n        <span class=\"why\">Swapped and negated. This must have the same value as the original, which is true.</span>\n        <div class=\"ar\">المعاكس المضاد: مقلوب ومنفي. لازم يساوي الأصل، والأصل صح.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> original true · converse false · inverse false · contrapositive true. The original and the contrapositive always agree.\n      <div class=\"ar\">الخلاصة: الأصل صح، العكس غلط، المضاد غلط، المعاكس المضاد صح. والأصل بيساوي معاكسه المضاد دايماً.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "bicond",
     "title": "التكافؤ",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The biconditional <span class=\"g\">التكافؤ</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">الرابط اللي بيقول «الاتنين في نفس القارب»: صح مع بعض وغلط مع بعض.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>biconditional</b> <span class=\"mth\">p ↔ q</span> is read \"p if and only if q\", shortened to \"p iff q\". It is true when <span class=\"mth\">p</span> and <span class=\"mth\">q</span> have the <b>same</b> truth value, and false when they differ.</p>\n  </div>\n  <div class=\"ar\"><b>التكافؤ</b> <span class=\"mth\">p ↔ q</span> بيتقري «p إذا وفقط إذا q». صح لما الاتنين ليهم <b>نفس</b> قيمة الحقيقة، وغلط لما يختلفوا.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>q</th><th>p ↔ q</th></tr>\n  <tr class=\"hi\"><td>T</td><td>T</td><td>T</td></tr>\n  <tr class=\"f\"><td>T</td><td>F</td><td>F</td></tr>\n  <tr class=\"f\"><td>F</td><td>T</td><td>F</td></tr>\n  <tr class=\"hi\"><td>F</td><td>F</td><td>T</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A biconditional is two implications in one sentence: <span class=\"mth\">p ↔ q</span> means <span class=\"mth\">(p → q) ∧ (q → p)</span>. That is why it fails as soon as one direction fails.</p>\n  </div>\n  <div class=\"ar\">التكافؤ هو شرطين في جملة واحدة: <span class=\"mth\">p ↔ q</span> معناها <span class=\"mth\">(p → q) ∧ (q → p)</span>. وعشان كده بيسقط بمجرد ما اتجاه واحد يسقط.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The two directions</span>\n  <div class=\"fx\">p ↔ q &nbsp;≡&nbsp; (p → q) ∧ (q → p)</div>\n  <div class=\"legend\"><span><i>p → q</i> \"p is sufficient for q\"</span><span><i>q → p</i> \"p is necessary for q\"</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In English it shows up as \"if and only if\", \"is equivalent to\", \"is necessary and sufficient for\", and in definitions: \"A triangle is equilateral if and only if all three sides are equal.\"</p>\n  </div>\n  <div class=\"ar\">في الإنجليزي بييجي كـ«if and only if» و«equivalent to» و«necessary and sufficient»، وفي التعريفات: «المثلث متساوي الأضلاع إذا وفقط إذا كانت أضلاعه التلاتة متساوية».</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>Evaluate a biconditional</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">p</span> = \"The shape is a square\" (T) and <span class=\"mth\">q</span> = \"All four sides are equal\" (T). Evaluate <span class=\"mth\">p ↔ q</span>, then evaluate it again when the shape is a rhombus with unequal angles, so <span class=\"mth\">p = F</span> and <span class=\"mth\">q = T</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>First case: <span class=\"mth\">T ↔ T = T</span>\n        <span class=\"why\">Same truth values on both sides give true.</span>\n        <div class=\"ar\">الحالة الأولى: نفس القيمة على الطرفين، فالنتيجة صح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Second case: <span class=\"mth\">F ↔ T = F</span>\n        <span class=\"why\">Different truth values give false, because one direction of the pair of implications fails.</span>\n        <div class=\"ar\">الحالة التانية: القيم مختلفة، فالنتيجة غلط، لأن اتجاه من الاتجاهين بيسقط.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Check the failing direction: <span class=\"mth\">q → p</span> = \"if all four sides are equal then it is a square\", which is false for a rhombus.\n        <span class=\"why\">A single false implication inside the conjunction makes the whole biconditional false.</span>\n        <div class=\"ar\">نتأكد من الاتجاه اللي سقط: «لو الأضلاع الأربعة متساوية يبقى مربع» غلط للمعيّن. وشرط واحد غلط جوه العطف بيسقط التكافؤ كله.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> a biconditional is the strongest claim of the six connectives: it demands agreement in both directions.\n      <div class=\"ar\">الخلاصة: التكافؤ أقوى ادعاء بين الروابط، لأنه بيطلب الاتفاق في الاتجاهين.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "prec",
     "title": "أسبقية الروابط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Precedence of connectives <span class=\"g\">أسبقية الروابط</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">جملة واحدة من غير أقواس ليها قراءة واحدة بس. القواعد دي هي اللي بتحددها.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>When a compound proposition mixes several connectives, we need an order of work, the same way arithmetic has multiplication before addition. The order from highest to lowest priority:</p>\n  </div>\n  <div class=\"ar\">لما الجملة فيها أكتر من رابط، محتاجين ترتيب للتنفيذ، زي ما الضرب قبل الجمع في الحساب. الترتيب من الأعلى للأقل:</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Precedence, highest first</span>\n  <div class=\"fx\">¬ &nbsp;&gt;&nbsp; ∧ &nbsp;&gt;&nbsp; ∨ &nbsp;&gt;&nbsp; → &nbsp;&gt;&nbsp; ↔</div>\n  <div class=\"legend\"><span><i>¬</i> negation</span><span><i>∧</i> conjunction</span><span><i>∨</i> disjunction</span><span><i>→</i> conditional</span><span><i>↔</i> biconditional</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So <span class=\"mth\">¬p ∧ q → r</span> is read as <span class=\"mth\">((¬p) ∧ q) → r</span>: negate first, then the conjunction, then the implication. Parentheses override the order, and they are free: use them whenever a reader could hesitate.</p>\n  </div>\n  <div class=\"ar\">يعني <span class=\"mth\">¬p ∧ q → r</span> بتتقري <span class=\"mth\">((¬p) ∧ q) → r</span>: النفي الأول، بعده العطف، بعده الشرط. والأقواس بتغيّر الترتيب، وهي مجانية: استخدمها لو القارئ ممكن يتردد.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Read an unparenthesised proposition</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Fully parenthesise <span class=\"mth\">¬p ∨ q ∧ r</span> and then evaluate it when <span class=\"mth\">p = T</span>, <span class=\"mth\">q = F</span>, <span class=\"mth\">r = T</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Apply negation first: <span class=\"mth\">(¬p) ∨ q ∧ r</span>\n        <span class=\"why\">¬ has the highest precedence, so it binds to the nearest proposition only.</span>\n        <div class=\"ar\">النفي الأول لأنه الأعلى أسبقية، وبياخد أقرب قضية بس.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Then conjunction: <span class=\"mth\">(¬p) ∨ (q ∧ r)</span>\n        <span class=\"why\">∧ comes before ∨, so q and r join first.</span>\n        <div class=\"ar\">بعد كده العطف قبل الفصل، فـ q و r يتوصلوا الأول.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Substitute: <span class=\"mth\">(¬T) ∨ (F ∧ T) = F ∨ F</span>\n        <span class=\"why\">¬T is F, and F ∧ T is F.</span>\n        <div class=\"ar\">نعوّض: نفي T غلط، و F ∧ T غلط.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div><span class=\"mth\">F ∨ F = F</span>\n        <span class=\"why\">Disjunction of two false parts is false.</span>\n        <div class=\"ar\">فصل جزئين غلط = غلط.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">¬p ∨ q ∧ r ≡ (¬p) ∨ (q ∧ r) = F</span>. If the parentheses had been <span class=\"mth\">(¬p ∨ q) ∧ r</span> the answer would be <span class=\"mth\">(F ∨ F) ∧ T = F</span> as well, but that is a coincidence of these values, not an equivalence.\n      <div class=\"ar\">الخلاصة: الشكل الصح هو (¬p) ∨ (q ∧ r) والنتيجة غلط. ولو الأقواس كانت (¬p ∨ q) ∧ r كانت طلعت غلط برضه، بس ده صدفة في القيم دي مش تكافؤ.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "tables",
     "title": "جداول الحقيقة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Truth tables <span class=\"g\">جداول الحقيقة</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">الطريقة الرسمية اللي بتثبت بيها إن قضيتين متكافئين أو إن واحدة توتولوجي. من غيرها مفيش إثبات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>truth table</b> lists every possible combination of truth values for the atomic propositions, and one column for each compound expression you build. Two rules cover almost every question:</p>\n    <ol>\n      <li><b>Row count:</b> with <span class=\"mth\">n</span> atomic propositions there are <span class=\"mth\">2ⁿ</span> rows.</li>\n      <li><b>Column order:</b> one column per subexpression, working from the innermost to the whole formula.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>جدول الحقيقة</b> بيسرد كل الاحتمالات لقيم القضايا البسيطة، وعمود لكل تعبير مركّب. قاعدتين بيكفّوا معظم الأسئلة: عدد الصفوف <span class=\"mth\">2ⁿ</span>، وعمود لكل تعبير فرعي من الداخل للخارج.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>n</th><th>rows</th></tr>\n  <tr><td>1</td><td>2</td></tr>\n  <tr><td>2</td><td>4</td></tr>\n  <tr><td>3</td><td>8</td></tr>\n  <tr><td>4</td><td>16</td></tr>\n</table></div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>A full three-variable truth table</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Build the truth table of <span class=\"mth\">(p ∨ q) → ¬r</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Three atoms <span class=\"mth\">p, q, r</span>, so <span class=\"mth\">2³ = 8</span> rows.\n        <span class=\"why\">Every atom doubles the table, because each row splits into two cases for the new atom.</span>\n        <div class=\"ar\">تلات قضايا، فـ ٨ صفوف، لأن كل قضية بتضاعف الجدول.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Fill the atoms in the standard order: the first column changes slowest, the last changes fastest.\n        <span class=\"why\">A fixed order means you never skip or repeat a combination, and the marker can follow your table.</span>\n        <div class=\"ar\">نملأ القضايا بترتيب ثابت: أول عمود بيتغير أبطأ، وآخر عمود بيتغير أسرع، عشان ما نكررش أو نسيب احتمال.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Add the inner columns: <span class=\"mth\">p ∨ q</span>, then <span class=\"mth\">¬r</span>, then the implication.\n        <span class=\"why\">Inner expressions first, because the outer connective needs their values.</span>\n        <div class=\"ar\">نضيف الأعمدة الداخلية الأول: (p ∨ q) و ¬r، وبعدين الشرط، لأن الرابط الخارجي محتاج قيمهم.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Read the final column: it is F in rows 1, 3 and 5 only.\n        <span class=\"why\">An implication is false only when its hypothesis is true and its conclusion false, so F appears exactly where p ∨ q is T and ¬r is F, that is where r is T and at least one of p, q is T.</span>\n        <div class=\"ar\">نقرا العمود الأخير: غلط في ٣ صفوف بس، لأن الشرط بيبقى غلط لما الفرض صح والنتيجة غلط، يعني لما r صح وواحد على الأقل من p و q صح.</div></div></div>\n    </div>\n    <div class=\"ttwrap\"><table class=\"tt\">\n      <tr><th>p</th><th>q</th><th>r</th><th>p ∨ q</th><th>¬r</th><th>(p ∨ q) → ¬r</th></tr>\n      <tr><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td class=\"f\">F</td></tr>\n      <tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td></tr>\n      <tr><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td><td class=\"f\">F</td></tr>\n      <tr><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td><td>T</td></tr>\n      <tr><td>F</td><td>T</td><td>T</td><td>T</td><td>F</td><td class=\"f\">F</td></tr>\n      <tr><td>F</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td></tr>\n      <tr><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td></tr>\n      <tr><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td><td>T</td></tr>\n    </table></div>\n    <div class=\"answer\"><b>Conclusion:</b> the proposition is false in 3 of the 8 rows, so it is neither a tautology nor a contradiction.\n      <div class=\"ar\">الخلاصة: الجملة غلط في ٣ صفوف من ٨، فهي مش توتولوجي ولا تناقض.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two results you will read straight off a table all term: if the final column is <b>all T</b> the proposition is a <b>tautology</b>; if it is <b>all F</b> it is a <b>contradiction</b>; if it is mixed it is a <b>contingency</b>. Lecture 2 uses exactly this test.</p>\n  </div>\n  <div class=\"ar\">نتيجتين هتقراهم من الجدول طول الترم: لو العمود الأخير كله T تبقى <b>توتولوجي</b>، ولو كله F تبقى <b>تناقض</b>، ولو مخلوط تبقى <b>احتمالية</b>. والمحاضرة ٢ بتستخدم الاختبار ده بالظبط.</div>\n</div>"
    },
    {
     "id": "bits",
     "title": "البتات وعملياتها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Bit operations and bit strings <span class=\"g\">البتات وعملياتها</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">نفس المنطق، بس على 0 و 1. وده اللي بيخلّي المنطق مفيد للحاسبات فعليًا.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>bit</b> is a binary digit: 0 or 1. A <b>bit string</b> is a sequence of bits, such as <span class=\"mth\">0110 1011</span>. Because 0 and 1 behave like F and T, every logical connective has a bit version applied position by position.</p>\n  </div>\n  <div class=\"ar\"><b>البت</b> رقم ثنائي: ٠ أو ١. و<b>سلسلة البتات</b> سلسلة منهم زي <span class=\"mth\">0110 1011</span>. ولأن ٠ و١ بيعملوا زي F و T، كل رابط منطقي ليه نسخة على البتات بتتطبق خانة بخانة.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>x</th><th>y</th><th>x OR y</th><th>x AND y</th><th>x XOR y</th></tr>\n  <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>\n  <tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr>\n  <tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>\n  <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The table is the same one you built for <span class=\"mth\">∨</span>, <span class=\"mth\">∧</span> and <span class=\"mth\">⊕</span>, with 1 in place of T. <b>NOT</b> flips a single bit: <span class=\"mth\">NOT 0 = 1</span> and <span class=\"mth\">NOT 1 = 0</span>.</p>\n  </div>\n  <div class=\"ar\">الجدول هو نفسه بتاع الفصل والعطف والحصري، بس بـ١ بدل T. و<b>NOT</b> بتقلب البت الواحد: صفر يبقى واحد وواحد يبقى صفر.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>Bitwise operations on two strings</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">A = 1011 0110</span> and <span class=\"mth\">B = 1100 1010</span>. Find <span class=\"mth\">A OR B</span>, <span class=\"mth\">A AND B</span>, <span class=\"mth\">A XOR B</span> and <span class=\"mth\">NOT A</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Line the strings up and work column by column, left to right.\n        <span class=\"why\">Bitwise means the position is fixed: bit 1 of A meets bit 1 of B, never a shift.</span>\n        <div class=\"ar\">نحاذي السلسلتين ونشتغل خانة بخانة. معناها الخانة ثابتة: خانة A الأولى مع خانة B الأولى.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">A OR B = 1111 1110</span>\n        <span class=\"why\">OR gives 1 whenever at least one bit is 1. Only the last column has 0 in both, so it is the only 0.</span>\n        <div class=\"ar\">OR بتدي ١ لو واحد منهم ١. العمود الأخير بس فيه صفر في الاتنين، فهو الصفر الوحيد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">A AND B = 1000 0010</span>\n        <span class=\"why\">AND gives 1 only where both bits are 1: columns 1 and 7.</span>\n        <div class=\"ar\">AND بتدي ١ بس لما الاتنين ١: الخانات ١ و٧.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div><span class=\"mth\">A XOR B = 0111 1100</span> and <span class=\"mth\">NOT A = 0100 1001</span>\n        <span class=\"why\">XOR is 1 where the bits differ, and NOT simply flips every bit of A.</span>\n        <div class=\"ar\">XOR بتدي ١ لما البتين يختلفوا، وNOT بتقلب كل بتات A.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the four operations are the four connectives on bit strings. A common exam check: <span class=\"mth\">A XOR B</span> must equal <span class=\"mth\">(A OR B) AND NOT (A AND B)</span>.\n      <div class=\"ar\">الخلاصة: العمليات الأربعة هي الروابط الأربعة على سلاسل البتات. واختبار بيتكرر: الحصري لازم يساوي (أو) و(نفي الـAND).</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Why it matters.</b> This is not an abstract exercise. Memory, images, network packets and file permissions are all bit strings, and the processor applies AND, OR, XOR and NOT to them millions of times per second. The logic you write on paper is the logic the hardware runs.</p>\n  </div>\n  <div class=\"ar\"><b>وليه دي مهمة؟</b> دي مش تمرين مجرد. الذاكرة والصور وحزم الشبكة وصلاحيات الملفات كلها سلاسل بتات، والمعالج بيطبق عليها AND وOR وXOR وNOT ملايين المرات في الثانية. المنطق اللي بتكتبه على الورق هو نفسه اللي الهاردوير بينفذه.</div>\n</div>"
    },
    {
     "id": "trans",
     "title": "ترجمة الجمل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Translating English into logic <span class=\"g\">ترجمة الجمل</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">أكتر حاجة بتتسأل في الامتحان، وأكتر حاجة بتضيع درجات. الخطوات ثابتة، اتبعها ومش هتغلط.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Translation has a fixed procedure. Do it in this order every time:</p>\n    <ol>\n      <li>Find the <b>atomic</b> propositions and give each one a letter.</li>\n      <li>Find the <b>connective words</b>: and, or, not, if, only if, unless, whenever.</li>\n      <li>Write the symbols following the <b>meaning</b>, not the word order.</li>\n      <li>Check the result by reading it back in English.</li>\n    </ol>\n  </div>\n  <div class=\"ar\">الترجمة ليها خطوات ثابتة، اتبعها بالترتيب: حدد القضايا البسيطة وادّي كل واحدة حرف، بعدين حدد كلمات الربط، بعدين اكتب الرموز حسب <b>المعنى</b> مش حسب ترتيب الكلمات، وفي الآخر اقرا الناتج إنجليزي للتأكد.</div>\n</div>\n\n<dl class=\"law\">\n  <dt>and, but, also</dt><dd><span class=\"mth\">∧</span></dd>\n  <dt>or (at least one)</dt><dd><span class=\"mth\">∨</span></dd>\n  <dt>or ... but not both</dt><dd><span class=\"mth\">⊕</span></dd>\n  <dt>not, it is not the case that</dt><dd><span class=\"mth\">¬</span></dd>\n  <dt>if p then q, p implies q</dt><dd><span class=\"mth\">p → q</span></dd>\n  <dt>p only if q, q if p</dt><dd><span class=\"mth\">p → q</span></dd>\n  <dt>p if and only if q</dt><dd><span class=\"mth\">p ↔ q</span></dd>\n  <dt>neither p nor q</dt><dd><span class=\"mth\">¬p ∧ ¬q</span></dd>\n  <dt>not both p and q</dt><dd><span class=\"mth\">¬(p ∧ q)</span></dd>\n  <dt>p unless q</dt><dd><span class=\"mth\">¬q → p</span></dd>\n</dl>\n\n<div class=\"flag\">\n  <div class=\"ft\">Two translations students get wrong every year</div>\n  <p dir=\"ltr\"><b>\"Neither p nor q\"</b> is <span class=\"mth\">¬p ∧ ¬q</span>: both are false. <b>\"Not both p and q\"</b> is <span class=\"mth\">¬(p ∧ q)</span>: at most one is true, and it is true when one of them is false. They are not the same sentence, and one is the negation of the other's inside.</p>\n  <div class=\"ar\">«لا p ولا q» = نفي الاتنين مع بعض. أما «مش الاتنين مع بعض» = نفي العطف كله، ودي بتسمح بواحد صح. الجملتين مش نفس الحاجة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 9</span><h4>Translate three sentences</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">p</span> = \"You get an A\", <span class=\"mth\">q</span> = \"You do every sheet\", <span class=\"mth\">r</span> = \"You attend every lecture\". Translate:<br>\n      (a) \"You get an A only if you do every sheet.\"<br>\n      (b) \"You get an A if you do every sheet and attend every lecture.\"<br>\n      (c) \"You do not get an A unless you attend every lecture.\"</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) <span class=\"mth\">p → q</span>\n        <span class=\"why\">\"only if\" puts q as a necessary condition for p, so the arrow runs from p to q.</span>\n        <div class=\"ar\">(أ) «only if» بتخلي q شرط لازم لـ p، فالسهم من p لـ q.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) <span class=\"mth\">(q ∧ r) → p</span>\n        <span class=\"why\">\"if ... and ...\" makes the conjunction the hypothesis, and the whole conjunction must be true before the conclusion follows.</span>\n        <div class=\"ar\">(ب) العطف كله هو الفرض، ولازم يتحقق كله قبل النتيجة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(c) <span class=\"mth\">¬r → ¬p</span>, which is equivalent to <span class=\"mth\">p → r</span>\n        <span class=\"why\">\"unless\" means \"if not\": not attending is the condition that blocks the A. Its contrapositive is the cleaner form.</span>\n        <div class=\"ar\">(ج) «unless» معناها «لو مش»: عدم الحضور هو اللي بيمنع الـA. ومعاكسها المضاد أوضح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Read each answer back: \"if you do not attend, you do not get an A\" is the same as \"you get an A only if you attend\".\n        <span class=\"why\">Reading back in English catches a reversed arrow before the marker does.</span>\n        <div class=\"ar\">نقرا الناتج إنجليزي: «لو مش بتحضر مش هتجيب A» هي نفسها «هتجيب A بس لو بتحضر». القراءة العكسية بتكشف السهم المقلوب.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> (a) <span class=\"mth\">p → q</span> · (b) <span class=\"mth\">(q ∧ r) → p</span> · (c) <span class=\"mth\">p → r</span>.\n      <div class=\"ar\">الخلاصة: (أ) p → q، (ب) (q ∧ r) → p، (ج) p → r.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One more pair from the sheet: \"It is raining or it is snowing\" is <span class=\"mth\">p ∨ q</span>, but \"It is raining or it is snowing, but not both\" is <span class=\"mth\">p ⊕ q</span>. \"Hadi studies mathematics and physics\" is <span class=\"mth\">p ∧ q</span>. \"At least one of the students submitted the homework\" is <span class=\"mth\">p ∨ q ∨ r</span> for the three students.</p>\n  </div>\n  <div class=\"ar\">وزوج كمان من الشيت: «بتمطر أو بتتلج» = فصل شامل. «بتمطر أو بتتلج بس مش الاتنين» = فصل حصري. «هادي بيدرس رياضة وفيزيا» = عطف. «واحد على الأقل من الطلبة سلّم الواجب» = فصل على التلاتة.</div>\n</div>"
    },
    {
     "id": "code",
     "title": "المنطق في الكود والبحث",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Logic in code and search <span class=\"g\">المنطق في الكود والبحث</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 Propositional logic</span>\n  <span class=\"lead\">نفس الرموز اللي فوق، بس بأسماء تانية جوه البرنامج وفي مربع البحث.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In a programming language the connectives become operators, and the truth values become booleans. The meaning does not change at all:</p>\n  </div>\n  <div class=\"ar\">في لغة البرمجة الروابط بتبقى معاملات، وقيم الحقيقة بتبقى boolean. المعنى ما بيتغيرش خالص:</div>\n</div>\n\n<dl class=\"law\">\n  <dt>¬p</dt><dd><span class=\"mth\">!p</span> &nbsp;or&nbsp; <span class=\"mth\">not p</span></dd>\n  <dt>p ∧ q</dt><dd><span class=\"mth\">p &amp;&amp; q</span> &nbsp;or&nbsp; <span class=\"mth\">and</span></dd>\n  <dt>p ∨ q</dt><dd><span class=\"mth\">p || q</span> &nbsp;or&nbsp; <span class=\"mth\">or</span></dd>\n  <dt>p → q</dt><dd>written as a condition: <span class=\"mth\">if (p) { q }</span></dd>\n  <dt>p ↔ q</dt><dd><span class=\"mth\">p == q</span> on booleans</dd>\n</dl>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 10</span><h4>From a sentence to a condition</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">A student passes if he scores at least 50 and attends at least 75% of the lectures, or if he has an approved excuse and scores at least 40. Write the condition in logic and in code.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Name the atoms: <span class=\"mth\">s50</span> = score ≥ 50, <span class=\"mth\">a75</span> = attendance ≥ 75%, <span class=\"mth\">e</span> = approved excuse, <span class=\"mth\">s40</span> = score ≥ 40.\n        <span class=\"why\">Each comparison is atomic: it is either true or false, so it deserves one letter.</span>\n        <div class=\"ar\">كل مقارنة قضية بسيطة، فليها حرف واحد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The two routes are joined by \"or\": <span class=\"mth\">(s50 ∧ a75) ∨ (e ∧ s40)</span>\n        <span class=\"why\">\"or\" between two full conditions is disjunction, and each route keeps its own conjunction.</span>\n        <div class=\"ar\">الطريقين متوصلين بـ«أو»، وكل طريق بيحتفظ بعطفه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>In code: <span class=\"mth\">if ((score &gt;= 50 &amp;&amp; att &gt;= 0.75) || (excuse &amp;&amp; score &gt;= 40))</span>\n        <span class=\"why\">The parentheses are not decoration: without them the operator precedence of the language decides for you, and it may not be what the sentence said.</span>\n        <div class=\"ar\">الأقواس مش زينة: من غيرها أسبقية اللغة هي اللي تقرر، وممكن متكونش زي الجملة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Test it on one case: score 45, attendance 80%, no excuse.\n        <span class=\"why\">First route: 45 ≥ 50 is false, so the conjunction is false. Second route: no excuse, false. The whole condition is false, so he does not pass.</span>\n        <div class=\"ar\">اختبار: ٤٥ درجة وحضور ٨٠٪ ومن غير عذر. الطريق الأول غلط، والتاني غلط، فالشرط كله غلط.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the same expression is a proposition on paper and a condition in code. Testing one case by hand catches most precedence mistakes before running anything.\n      <div class=\"ar\">الخلاصة: نفس التعبير قضية على الورق وشرط في الكود. تجربة حالة واحدة باليد بتكشف معظم أخطاء الأقواس.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Boolean search.</b> A search engine accepts the same connectives. <span class=\"mth\">cats AND dogs</span> needs both words, <span class=\"mth\">cats OR dogs</span> needs either, <span class=\"mth\">cats NOT dogs</span> excludes pages with dogs. That is why the operator you type changes the result set, and why the lecture uses search as the everyday example of logic.</p>\n  </div>\n  <div class=\"ar\"><b>البحث المنطقي.</b> محرك البحث بيقبل نفس الروابط. AND معناها الكلمتين موجودين، OR واحدة منهم، NOT بتستبعد الصفحات اللي فيها الكلمة. وعشان كده المشغل اللي بتكتبه بيغيّر النتايج، والدرس بيستخدم البحث كمثال يومي على المنطق.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 1 · quick review</span>\n  <span class=\"lead\">صفحة المراجعة السريعة: الجداول كلها في مكان واحد، والغلطات اللي بتتكرر في الامتحان.</span>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The six connectives in one place</span>\n  <div class=\"fx\">¬p &nbsp;·&nbsp; p ∧ q &nbsp;·&nbsp; p ∨ q &nbsp;·&nbsp; p ⊕ q &nbsp;·&nbsp; p → q &nbsp;·&nbsp; p ↔ q</div>\n  <div class=\"legend\"><span><i>∧</i> both true</span><span><i>∨</i> at least one</span><span><i>⊕</i> exactly one</span><span><i>→</i> false only T→F</span><span><i>↔</i> equal values</span></div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>p</th><th>q</th><th>¬p</th><th>p∧q</th><th>p∨q</th><th>p⊕q</th><th>p→q</th><th>p↔q</th></tr>\n  <tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td></tr>\n  <tr><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td><td>T</td><td>F</td><td>F</td></tr>\n  <tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td><td>F</td></tr>\n  <tr><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td><td>T</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks in this lecture.</b> Read them before the exam, not after:</p>\n    <ol>\n      <li>Treating a false statement as \"not a proposition\". False is a truth value.</li>\n      <li>Calling a question or a command a proposition.</li>\n      <li>Treating <span class=\"mth\">x + 1 = 2</span> as a proposition while <span class=\"mth\">x</span> is free.</li>\n      <li>Reading <span class=\"mth\">∨</span> as exclusive or.</li>\n      <li>Reversing the arrow in \"only if\" or \"unless\".</li>\n      <li>Confusing the converse with the contrapositive: only the contrapositive keeps the truth value.</li>\n      <li>Ignoring precedence and reading <span class=\"mth\">¬p ∧ q</span> as <span class=\"mth\">¬(p ∧ q)</span>.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات في المحاضرة دي:</b> اعتبار الجملة الغلط مش قضية، واعتبار سؤال أو أمر قضية، واعتبار x + 1 = 2 قضية والمتغير حر، وقراءة ∨ كأنها حصرية، وقلب اتجاه «only if» و«unless»، والخبط بين العكس والمعاكس المضاد، وتجاهل أسبقية الروابط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Checklist before you close the lecture.</b> Can you say what a proposition is and give three sentences that are not? Can you build the truth table of any two-variable compound? Can you write the converse, inverse and contrapositive of a sentence? Can you translate \"unless\" and \"only if\" in the right direction? Can you do OR, AND, XOR on two bit strings?</p>\n  </div>\n  <div class=\"ar\"><b>تشيك ليست قبل ما تقفل المحاضرة:</b> تعرف تقول القضية إيه وتدي ٣ جمل مش قضايا؟ تبني جدول حقيقة لأي مركّبة بمتغيرين؟ تكتب العكس والمضاد والمعاكس المضاد؟ تترجم unless و only if في الاتجاه الصح؟ تعمل OR وAND وXOR على سلسلتين بتات؟</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٢ هتبني على ده: التكافؤات المنطقية وقوانين De Morgan، وبعدها المحمولات والمكممات اللي هتحل مشكلة <span class=\"mth\">x + 1 = 2</span>.</p>\n    <p class=\"muted\">الأسئلة تحت المحاضرة دي تغطي القضايا والروابط وجداول الحقيقة والبتات والترجمة.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Which of these sentences is a <b>proposition</b>?",
     "qAr": "أي جملة من دول تعتبر <b>قضية</b>؟",
     "opts": [
      "Get me a glass of milk",
      "What is the time now?",
      "The only odd prime number is 2",
      "God bless you!"
     ],
     "optsAr": [
      "هاتلي كوباية لبن",
      "الساعة كام دلوقتي؟",
      "العدد الأولي الفردي الوحيد هو ٢",
      "ربنا يبارك فيك!"
     ],
     "a": 2,
     "why": "Only the third sentence makes a claim that can be checked. It is a false claim, since 2 is even, but a false statement is still a proposition. The other three are a command, a question and an exclamation.",
     "whyAr": "الجملة التالتة بس هي اللي بتدّعي حاجة ينفع نتأكد منها. وهي غلط لأن ٢ عدد زوجي، بس الجملة الغلط تفضل قضية. التلاتة التانية أمر وسؤال وتعجب.",
     "sec": "prop"
    },
    {
     "type": "mc",
     "q": "What is the truth value of: <span class='mth'>4 + 3 = 7 or 5 is not prime</span>?",
     "qAr": "قيمة الحقيقة لـ: <span class='mth'>4 + 3 = 7 or 5 is not prime</span> إيه؟",
     "opts": [
      "False",
      "True"
     ],
     "optsAr": [
      "غلط",
      "صح"
     ],
     "a": 1,
     "why": "The first part is true (7 = 7). The second part is false, because 5 is prime. An inclusive disjunction needs at least one true part, and it has one, so the whole statement is true.",
     "whyAr": "الجزء الأول صح لأن ٤+٣=٧. والتاني غلط لأن ٥ عدد أولي. الفصل الشامل محتاج جزء واحد صح على الأقل، فهو صح.",
     "sec": "connectives"
    },
    {
     "type": "mc",
     "q": "Let P: I am in Egypt. Q: I love cricket. Then <span class='mth'>q → p</span> is:",
     "qAr": "لو P: أنا في مصر، و Q: بحب الكريكيت، فإن <span class='mth'>q → p</span> هي:",
     "opts": [
      "If I love cricket then I am in Egypt",
      "If I am in Egypt then I love cricket",
      "I am not in Egypt",
      "I love cricket"
     ],
     "optsAr": [
      "لو بحب الكريكيت يبقى أنا في مصر",
      "لو أنا في مصر يبقى بحب الكريكيت",
      "أنا مش في مصر",
      "بحب الكريكيت"
     ],
     "a": 0,
     "why": "The arrow starts at the hypothesis, which is q here, and ends at the conclusion, which is p. So it reads: if I love cricket, then I am in Egypt. Swapping it would give p → q, a different statement.",
     "whyAr": "السهم بيبدأ من الفرض (وهو q هنا) وينتهي بالنتيجة (p)، فبيتقري: لو بحب الكريكيت يبقى أنا في مصر. ولو عكسناه يبقى شرط تاني خالص.",
     "sec": "impl"
    },
    {
     "type": "mc",
     "q": "The statement \"If 9 is prime, then 3 is even\" is:",
     "qAr": "العبارة «لو ٩ عدد أولي يبقى ٣ عدد زوجي» تكون:",
     "opts": [
      "False",
      "True"
     ],
     "optsAr": [
      "غلط",
      "صح"
     ],
     "a": 1,
     "why": "9 is not prime, so the hypothesis is false. An implication is false only when the hypothesis is true and the conclusion false, so with a false hypothesis the whole statement is true. This is vacuous truth.",
     "whyAr": "٩ مش عدد أولي، فالفرض غلط. والشرط غلط بس لما الفرض صح والنتيجة غلط، فبفرض غلط الشرط يبقى صح. ودي الحقيقة الفارغة (vacuous truth).",
     "sec": "impl"
    },
    {
     "type": "mc",
     "q": "Let P: I am in Delhi. Q: Delhi is clean. Then <span class='mth'>q ∧ p</span> is:",
     "qAr": "لو P: أنا في دلهي، و Q: دلهي نضيفة، فإن <span class='mth'>q ∧ p</span> هي:",
     "opts": [
      "Delhi is clean and I am in Delhi",
      "Delhi is not clean or I am in Delhi",
      "I am in Delhi and Delhi is not clean",
      "Delhi is clean but I am in Mumbai"
     ],
     "optsAr": [
      "دلهي نضيفة وأنا في دلهي",
      "دلهي مش نضيفة أو أنا في دلهي",
      "أنا في دلهي ودلهي مش نضيفة",
      "دلهي نضيفة بس أنا في مومباي"
     ],
     "a": 0,
     "why": "Conjunction keeps both parts as they are and joins them with and. Nothing is negated and nothing is replaced.",
     "whyAr": "العطف بيسيب الطرفين زي ما هما وبيوصلهم بـ«و». مفيش نفي ومفيش استبدال.",
     "sec": "connectives"
    },
    {
     "type": "mc",
     "q": "Let P: This is a great website. Q: You should not come back here. The sentence \"This is a great website and you should come back here\" is best represented by:",
     "qAr": "لو P: الموقع ده عظيم، و Q: المفروض ما ترجعش هنا، فإن «الموقع ده عظيم والمفروض ترجع هنا» تتكتب:",
     "opts": [
      "~P ∨ ~Q",
      "P ∧ ~Q",
      "P ∨ Q",
      "P ∧ Q"
     ],
     "optsAr": [
      "نفي P أو نفي Q",
      "P و نفي Q",
      "P أو Q",
      "P و Q"
     ],
     "a": 1,
     "why": "The first part is P unchanged. The second part is the negation of Q, because Q says you should not come back. Joining with and gives P ∧ ¬Q.",
     "whyAr": "الجزء الأول P زي ما هو، والتاني نفي Q لأن Q بتقول «ما ترجعش». والعطف بينهم بيدي P ∧ ¬Q.",
     "sec": "connectives"
    },
    {
     "type": "mc",
     "q": "Which of the following bits is the negation of <span class='mth'>010110</span>?",
     "qAr": "أي سلسلة بتات هي نفي <span class='mth'>010110</span>؟",
     "opts": [
      "111001",
      "001001",
      "101001",
      "111111"
     ],
     "optsAr": [
      "111001",
      "001001",
      "101001",
      "111111"
     ],
     "a": 2,
     "why": "NOT flips every bit in place: 0 becomes 1 and 1 becomes 0, with no shifting. Applying it to 010110 gives 101001.",
     "whyAr": "النفي بيقلب كل بت في مكانه: الصفر واحد والواحد صفر، من غير أي إزاحة. والنتيجة 101001.",
     "sec": "bits"
    },
    {
     "type": "mc",
     "q": "If A is <span class='mth'>10110110</span>, B is <span class='mth'>11100000</span> and C is <span class='mth'>10100000</span>, which relation holds?",
     "qAr": "لو A = <span class='mth'>10110110</span> و B = <span class='mth'>11100000</span> و C = <span class='mth'>10100000</span>، أنهي علاقة صح؟",
     "opts": [
      "C = A or B",
      "C = ~A",
      "C = ~B",
      "C = A and B"
     ],
     "optsAr": [
      "C = A or B",
      "C = نفي A",
      "C = نفي B",
      "C = A and B"
     ],
     "a": 3,
     "why": "Bitwise AND keeps a 1 only where both strings have 1. The two strings share 1s only in positions 1 and 3, which gives exactly 10100000, so C = A AND B.",
     "whyAr": "AND بيسيب ١ بس في الخانات اللي الاتنين فيها ١. المشترك بينهم الخانة الأولى والتالتة، فالناتج 10100000 بالظبط، يعني C = A AND B.",
     "sec": "bits"
    },
    {
     "type": "mc",
     "q": "If A is <span class='mth'>001100</span> and B is <span class='mth'>010101</span>, then <span class='mth'>A XOR B</span> is:",
     "qAr": "لو A = <span class='mth'>001100</span> و B = <span class='mth'>010101</span>، فإن <span class='mth'>A XOR B</span> =",
     "opts": [
      "000000",
      "111111",
      "001101",
      "011001"
     ],
     "optsAr": [
      "000000",
      "111111",
      "001101",
      "011001"
     ],
     "a": 3,
     "why": "XOR gives 1 where the bits differ and 0 where they are the same. Comparing column by column: 0,1,1,0,0,1 which is 011001.",
     "whyAr": "XOR بيدي ١ لما البتين يختلفوا و٠ لما يتفقوا. خانة بخانة: ٠ ١ ١ ٠ ٠ ١، يعني 011001.",
     "sec": "bits"
    },
    {
     "type": "mc",
     "q": "An implication <span class='mth'>p → q</span> is false in exactly one case. Which one?",
     "qAr": "الشرط <span class='mth'>p → q</span> غلط في حالة واحدة بس. أنهي حالة؟",
     "opts": [
      "p true, q true",
      "p true, q false",
      "p false, q true",
      "p false, q false"
     ],
     "optsAr": [
      "p صح و q صح",
      "p صح و q غلط",
      "p غلط و q صح",
      "p غلط و q غلط"
     ],
     "a": 1,
     "why": "An implication is a promise: it fails only when the condition happened and the result did not. When the hypothesis is false, no promise was broken, so the statement stays true.",
     "whyAr": "الشرط وعد: بيسقط بس لما الفرض حصل والنتيجة ما حصلتش. ولو الفرض غلط، مفيش وعد اتخلف، فالجملة تفضل صح.",
     "sec": "impl"
    },
    {
     "type": "mc",
     "q": "The converse of <span class='mth'>p → q</span> is:",
     "qAr": "عكس <span class='mth'>p → q</span> هو:",
     "opts": [
      "¬p → ¬q",
      "¬q → ¬p",
      "q → p",
      "¬q → p"
     ],
     "optsAr": [
      "¬p → ¬q",
      "¬q → ¬p",
      "q → p",
      "¬q → p"
     ],
     "a": 2,
     "why": "The converse swaps the two parts and negates nothing. Negating both parts without swapping gives the inverse, and swapping with negation gives the contrapositive.",
     "whyAr": "العكس بيبدّل الطرفين من غير نفي. أما نفي الطرفين من غير تبديل فده المضاد (inverse)، والتبديل مع النفي هو المعاكس المضاد.",
     "sec": "contra"
    },
    {
     "type": "mc",
     "q": "The contrapositive of <span class='mth'>q → p</span> is:",
     "qAr": "المعاكس المضاد لـ <span class='mth'>q → p</span> هو:",
     "opts": [
      "¬p → ¬q",
      "¬q → ¬p",
      "q → p",
      "¬q → p"
     ],
     "optsAr": [
      "¬p → ¬q",
      "¬q → ¬p",
      "q → p",
      "¬q → p"
     ],
     "a": 0,
     "why": "The contrapositive swaps the two parts and negates both. Here the hypothesis is q and the conclusion is p, so the result is ¬p → ¬q. Watch the order carefully, because it is the opposite of the usual p → q example.",
     "whyAr": "المعاكس المضاد بيبدّل الطرفين وينفي الاتنين. هنا الفرض q والنتيجة p، فالناتج ¬p → ¬q. خد بالك من الترتيب لأنه عكس المثال المعتاد.",
     "sec": "contra"
    },
    {
     "type": "mc",
     "q": "The inverse of <span class='mth'>p → q</span> is:",
     "qAr": "المضاد (inverse) لـ <span class='mth'>p → q</span> هو:",
     "opts": [
      "¬p → ¬q",
      "¬q → ¬p",
      "q → p",
      "¬q → p"
     ],
     "optsAr": [
      "¬p → ¬q",
      "¬q → ¬p",
      "q → p",
      "¬q → p"
     ],
     "a": 0,
     "why": "The inverse negates both parts and keeps the order. It is equivalent to the converse, not to the original, so it can be false while the original is true.",
     "whyAr": "المضاد بينفي الطرفين ويحافظ على الترتيب. وهو متكافئ مع العكس مش مع الأصل، فممكن يبقى غلط والأصل صح.",
     "sec": "contra"
    },
    {
     "type": "mc",
     "q": "\"You pass the exam only if you solve the sheets\" is written in logic as:",
     "qAr": "«هتنجح بس لو حلّيت الشيتات» تتكتب منطقيًا إزاي؟",
     "opts": [
      "solve → pass",
      "pass → solve",
      "¬pass → solve",
      "pass ↔ solve"
     ],
     "optsAr": [
      "حل الشيتات → النجاح",
      "النجاح → حل الشيتات",
      "عدم النجاح → حل الشيتات",
      "النجاح ↔ حل الشيتات"
     ],
     "a": 1,
     "why": "\"A only if B\" makes B a necessary condition for A, so the arrow runs from A to B: passing implies that you solved the sheets. It does not say that solving is enough.",
     "whyAr": "«A بس لو B» بتخلي B شرط لازم لـ A، فالسهم من A لـ B: النجاح بيستلزم إنك حلّيت. وهي ما بتقولش إن الحل كفاية.",
     "sec": "trans"
    },
    {
     "type": "mc",
     "q": "\"I go out unless it rains\" is written as:",
     "qAr": "«هخرج إلا لو بتشتي» تتكتب إزاي؟",
     "opts": [
      "rain → out",
      "out → rain",
      "¬rain → out",
      "¬out → rain"
     ],
     "optsAr": [
      "المطر → الخروج",
      "الخروج → المطر",
      "لا مطر → الخروج",
      "لا خروج → المطر"
     ],
     "a": 2,
     "why": "\"unless\" means \"if not\": the absence of rain is the condition that leads to going out. Equivalently, ¬out → rain, which is its contrapositive.",
     "whyAr": "«unless» معناها «لو مش»: عدم المطر هو الشرط اللي بيؤدي للخروج. وبالتكافؤ ¬out → rain، وهي معاكسها المضاد.",
     "sec": "trans"
    },
    {
     "type": "mc",
     "q": "\"Neither Ali nor Sara passed\" is:",
     "qAr": "«لا علي ولا سارة نجحوا» تتكتب:",
     "opts": [
      "¬p ∧ ¬q",
      "¬(p ∧ q)",
      "¬p ∨ q",
      "p ⊕ q"
     ],
     "optsAr": [
      "¬p ∧ ¬q",
      "¬(p ∧ q)",
      "¬p ∨ q",
      "p ⊕ q"
     ],
     "a": 0,
     "why": "\"Neither ... nor\" denies each one separately: Ali did not pass and Sara did not pass. That is the conjunction of the two negations, not the negation of the conjunction.",
     "whyAr": "«لا ... ولا» بتنفي كل واحد لوحده: علي ما نجحش وسارة ما نجحتش. ودي عطف النفيين، مش نفي العطف.",
     "sec": "trans"
    },
    {
     "type": "mc",
     "q": "\"It is not true that both files are corrupted\" is:",
     "qAr": "«مش صح إن الملفين الاتنين تلفوا» تتكتب:",
     "opts": [
      "¬p ∧ ¬q",
      "¬(p ∧ q)",
      "¬p ∨ ¬q only",
      "p ∧ ¬q"
     ],
     "optsAr": [
      "¬p ∧ ¬q",
      "¬(p ∧ q)",
      "¬p ∨ ¬q بس",
      "p ∧ ¬q"
     ],
     "a": 1,
     "why": "The sentence denies the conjunction as a whole, so the negation sits outside: ¬(p ∧ q). By De Morgan this equals ¬p ∨ ¬q, which allows one file to be corrupted. It is not the same as saying both are fine.",
     "whyAr": "الجملة بتنفي العطف كله، فالنفي بره: ¬(p ∧ q). وبديمورجان بتساوي ¬p ∨ ¬q، يعني ممكن واحد بس يكون تلف. ودي مش زي إن الاتنين سليمين.",
     "sec": "trans"
    },
    {
     "type": "mc",
     "q": "How is <span class='mth'>¬p ∧ q → r</span> read, using the precedence of connectives?",
     "qAr": "إزاي تتقري <span class='mth'>¬p ∧ q → r</span> بأسبقية الروابط؟",
     "opts": [
      "¬(p ∧ q) → r",
      "((¬p) ∧ q) → r",
      "¬(p ∧ (q → r))",
      "(¬p) ∧ (q → r)"
     ],
     "optsAr": [
      "¬(p ∧ q) → r",
      "((¬p) ∧ q) → r",
      "¬(p ∧ (q → r))",
      "(¬p) ∧ (q → r)"
     ],
     "a": 1,
     "why": "Precedence is ¬ first, then ∧, then →. So the negation binds to p alone, the conjunction joins ¬p with q, and the implication comes last.",
     "whyAr": "الأسبقية: النفي الأول، بعده العطف، بعده الشرط. فالنفي بياخد p لوحده، والعطف بيوصل ¬p بـ q، والشرط في الآخر.",
     "sec": "prec"
    },
    {
     "type": "mc",
     "q": "A truth table for four atomic propositions has how many rows?",
     "qAr": "جدول حقيقة لأربع قضايا بسيطة فيه كام صف؟",
     "opts": [
      "4",
      "8",
      "16",
      "32"
     ],
     "optsAr": [
      "٤",
      "٨",
      "١٦",
      "٣٢"
     ],
     "a": 2,
     "why": "Each atom doubles the number of rows, so the count is 2ⁿ. For n = 4 that is 2⁴ = 16 rows.",
     "whyAr": "كل قضية بتضاعف الصفوف، فالعدد 2ⁿ. ولأربع قضايا 2⁴ = ١٦ صف.",
     "sec": "tables"
    },
    {
     "type": "mc",
     "q": "The biconditional <span class='mth'>p ↔ q</span> is true when:",
     "qAr": "التكافؤ <span class='mth'>p ↔ q</span> صح لما:",
     "opts": [
      "at least one of them is true",
      "both of them are true",
      "they have the same truth value",
      "they have different truth values"
     ],
     "optsAr": [
      "واحد منهم على الأقل صح",
      "الاتنين صح",
      "ليهم نفس قيمة الحقيقة",
      "قيمتهم مختلفة"
     ],
     "a": 2,
     "why": "A biconditional is two implications joined by and, so it holds when p and q agree, whether both true or both false. It fails as soon as they differ.",
     "whyAr": "التكافؤ شرطين معطوفين، فبيتحقق لما p و q يتفقوا، سواء الاتنين صح أو الاتنين غلط. وبيسقط بمجرد ما يختلفوا.",
     "sec": "bicond"
    },
    {
     "type": "mc",
     "q": "Which of these is <b>not</b> a proposition?",
     "qAr": "أنهي واحدة من دول <b>مش</b> قضية؟",
     "opts": [
      "2 + 2 = 5",
      "Cairo is in Egypt",
      "x + 1 = 2",
      "Every square is a rectangle"
     ],
     "optsAr": [
      "٢ + ٢ = ٥",
      "القاهرة في مصر",
      "x + 1 = 2",
      "كل مربع مستطيل"
     ],
     "a": 2,
     "why": "x + 1 = 2 has a free variable, so its truth value is not fixed: it is true for x = 1 and false for x = 2. The other three have one definite truth value, including the false first one.",
     "whyAr": "x + 1 = 2 فيها متغير حر، فقيمتها مش ثابتة: صح لو x = 1 وغلط لو x = 2. والتلاتة التانية ليهم قيمة حقيقة واحدة، حتى الأولى الغلط.",
     "sec": "prop"
    },
    {
     "type": "mc",
     "q": "If <span class='mth'>p = T</span> and <span class='mth'>q = T</span>, what is <span class='mth'>p ⊕ q</span>?",
     "qAr": "لو <span class='mth'>p = T</span> و <span class='mth'>q = T</span>، فإن <span class='mth'>p ⊕ q</span> =",
     "opts": [
      "T",
      "F"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 1,
     "why": "Exclusive or is true only when exactly one of the two is true. When both are true it is false, which is exactly what separates it from the inclusive or.",
     "whyAr": "الفصل الحصري صح لما واحد بس يكون صح. ولما الاتنين صح يبقى غلط، وده الفرق بينه وبين الفصل الشامل.",
     "sec": "bits"
    }
   ]
  },
  {
   "n": 2,
   "id": "l2",
   "title": "المنطق ٢ · التكافؤات والمحمولات",
   "en": "Logic 2 · Equivalences, Predicates and Quantifiers",
   "kicker": "المحاضرة ٢ · CHAPTER 1 · EQUIVALENCE + PREDICATES",
   "h1": "التكافؤات المنطقية والمحمولات والمكممات",
   "sub": "قوانين بنبسّط بيها أي تعبير منطقي من غير جداول، وبعدها الأداة اللي بتحوّل «x+1=2» من جملة مفتوحة لقضية ليها قيمة حقيقة.",
   "sections": [
    {
     "id": "equiv",
     "title": "التكافؤ المنطقي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Logical equivalence <span class=\"g\">التكافؤ المنطقي</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.2 Propositional equivalence</span>\n  <span class=\"lead\">قضيتين مختلفتين في الشكل، ومتطابقتين في المعنى. ده أساس كل تبسيط منطقي في المادة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two compound propositions <span class=\"mth\">p</span> and <span class=\"mth\">q</span> are <b>logically equivalent</b> if they have the same truth value in <b>every</b> possible case. We write <span class=\"mth\">p ≡ q</span>. Formally: <span class=\"mth\">p ≡ q</span> when the biconditional <span class=\"mth\">p ↔ q</span> is a tautology.</p>\n  </div>\n  <div class=\"ar\">قضيتين مركّبتين <b>متكافئتين منطقيًا</b> لو ليهم نفس قيمة الحقيقة في <b>كل</b> الحالات. بنكتب <span class=\"mth\">p ≡ q</span>، والتعريف الرسمي: التكافؤ صحيح لما <span class=\"mth\">p ↔ q</span> تكون توتولوجي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The symbol <span class=\"mth\">≡</span> is not a connective inside a proposition; it is a statement <b>about</b> two propositions. So <span class=\"mth\">p ≡ q</span> is either true or false for the pair, while <span class=\"mth\">p ↔ q</span> is a proposition that may be true in some rows and false in others.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">≡</span> مش رابط جوه القضية، هي حكم <b>عن</b> قضيتين. يعني <span class=\"mth\">p ≡ q</span> إما صح أو غلط للزوج، بينما <span class=\"mth\">p ↔ q</span> قضية ممكن تبقى صح في صفوف وغلط في غيرها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>How to prove an equivalence.</b> Two ways, and both appear in the exam:</p>\n    <ol>\n      <li><b>Truth table:</b> compute both columns and show they are identical row by row.</li>\n      <li><b>Laws:</b> transform one side step by step using known equivalences until it becomes the other side. No table needed.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>إزاي تثبت التكافؤ:</b> بطريقتين، والاتنين بييجوا في الامتحان. الأولى جدول حقيقة وتشوف العمودين متطابقين صف بصف. التانية تستخدم القوانين وتحوّل طرف خطوة خطوة لحد ما يبقى الطرف التاني، من غير جدول.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Prove an equivalence with a truth table</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Show that <span class=\"mth\">¬(p → q) ≡ p ∧ ¬q</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Build the columns needed: <span class=\"mth\">p → q</span>, then <span class=\"mth\">¬(p → q)</span>, then <span class=\"mth\">p ∧ ¬q</span>.\n        <span class=\"why\">Each side of the equivalence gets its own final column, with the inner expressions built first.</span>\n        <div class=\"ar\">نبني الأعمدة: الشرط، وبعده نفيه، وبعده الطرف التاني. كل طرف بياخد عمود نهائي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Compare the two final columns row by row.\n        <span class=\"why\">The equivalence is proved only if all four rows match. A single mismatch means the claim is false.</span>\n        <div class=\"ar\">نقارن العمودين صف بصف. التكافؤ يثبت بس لو الأربع صفوف متطابقة. صف واحد مختلف يعني الادعاء غلط.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Both columns read F, T, F, F.\n        <span class=\"why\">Identical columns mean identical truth values in every case, which is the definition of equivalence.</span>\n        <div class=\"ar\">العمودين طلعوا غلط، صح، غلط، غلط. تطابق الأعمدة = تطابق القيم في كل الحالات = تكافؤ.</div></div></div>\n    </div>\n    <div class=\"ttwrap\"><table class=\"tt\">\n      <tr><th>p</th><th>q</th><th>p → q</th><th>¬(p → q)</th><th>¬q</th><th>p ∧ ¬q</th></tr>\n      <tr><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td><td>F</td></tr>\n      <tr class=\"hi\"><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td><td>T</td></tr>\n      <tr><td>F</td><td>T</td><td>T</td><td>F</td><td>F</td><td>F</td></tr>\n      <tr><td>F</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td></tr>\n    </table></div>\n    <div class=\"answer\"><b>Conclusion:</b> the two final columns are identical, so <span class=\"mth\">¬(p → q) ≡ p ∧ ¬q</span>. In words: the only way an implication fails is that the hypothesis holds and the conclusion does not.\n      <div class=\"ar\">الخلاصة: العمودين متطابقين، فالطرفين متكافئين. بالكلام: الشرط بيسقط بس لما الفرض يتحقق والنتيجة لأ.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: equivalent is not the same as \"looks similar\"</div>\n  <p dir=\"ltr\"><span class=\"mth\">p → q</span> and <span class=\"mth\">q → p</span> look similar and are not equivalent. <span class=\"mth\">p → q</span> and <span class=\"mth\">¬q → ¬p</span> look different and <b>are</b> equivalent. Decide by the table or the laws, never by the shape of the sentence.</p>\n  <div class=\"ar\">الشرط وعكسه شكلهم قريب ومش متكافئين، والشرط ومعاكسه المضاد شكلهم مختلف ومتكافئين. الحكم بالجدول أو القوانين، مش بشكل الجملة.</div>\n</div>"
    },
    {
     "id": "taut",
     "title": "التوتولوجي والتناقض",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Tautology and contradiction <span class=\"g\">التوتولوجي والتناقض</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.2 Propositional equivalence</span>\n  <span class=\"lead\">تلات أنواع من القضايا المركّبة، وكل سؤال في الامتحان بيطلب منك تحدد النوع.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>tautology</b> is a compound proposition that is true in every row of its truth table, whatever the values of its parts. A <b>contradiction</b> is false in every row. A <b>contingency</b> is true in some rows and false in others.</p>\n  </div>\n  <div class=\"ar\"><b>التوتولوجي</b> قضية مركّبة صح في كل صفوف جدولها مهما كانت قيم أجزائها. و<b>التناقض</b> غلط في كل الصفوف. و<b>الاحتمالية</b> صح في صفوف وغلط في غيرها.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Type</th><th>Final column</th><th>Example</th></tr>\n  <tr class=\"hi\"><td>Tautology</td><td>all T</td><td>p ∨ ¬p</td></tr>\n  <tr class=\"f\"><td>Contradiction</td><td>all F</td><td>p ∧ ¬p</td></tr>\n  <tr><td>Contingency</td><td>mixed</td><td>p → q</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two simplest examples are worth memorising, because they are used as building blocks later: <span class=\"mth\">p ∨ ¬p</span> says \"either p or not p\", which cannot fail, so it is a tautology. <span class=\"mth\">p ∧ ¬p</span> says \"p and not p\", which cannot hold, so it is a contradiction.</p>\n  </div>\n  <div class=\"ar\">أبسط مثالين يستحقوا الحفظ لأنهم بيستخدموا بعدين كقطع بناء: <span class=\"mth\">p ∨ ¬p</span> معناها «يا p يا مش p»، ومستحيل تسقط، فتوتولوجي. و<span class=\"mth\">p ∧ ¬p</span> معناها «p ومش p»، ومستحيل تتحقق، فتناقض.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Classify a compound</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Classify the proposition <span class=\"mth\">(p ∧ q) → p</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Two atoms, so four rows, plus the column <span class=\"mth\">p ∧ q</span> and the final implication.\n        <span class=\"why\">The conjunction is the hypothesis, so it must be built before the implication.</span>\n        <div class=\"ar\">قضيتين، ف٤ صفوف، ونضيف عمود العطف قبل الشرط لأنه الفرض.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The final column is T in all four rows.\n        <span class=\"why\">The conclusion p is one of the parts of the hypothesis, so whenever the hypothesis holds, p already holds. The implication can never fail.</span>\n        <div class=\"ar\">العمود الأخير صح في الأربع صفوف، لأن النتيجة p جزء من الفرض، فأي مرة الفرض يتحقق تكون p متحققة. فالشرط مستحيل يسقط.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>All T means tautology.\n        <span class=\"why\">That is the definition, read straight off the table.</span>\n        <div class=\"ar\">كله صح يعني توتولوجي، وده التعريف مقروء من الجدول.</div></div></div>\n    </div>\n    <div class=\"ttwrap\"><table class=\"tt\">\n      <tr><th>p</th><th>q</th><th>p ∧ q</th><th>(p ∧ q) → p</th></tr>\n      <tr class=\"hi\"><td>T</td><td>T</td><td>T</td><td>T</td></tr>\n      <tr class=\"hi\"><td>T</td><td>F</td><td>F</td><td>T</td></tr>\n      <tr class=\"hi\"><td>F</td><td>T</td><td>F</td><td>T</td></tr>\n      <tr class=\"hi\"><td>F</td><td>F</td><td>F</td><td>T</td></tr>\n    </table></div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">(p ∧ q) → p</span> is a tautology. This pattern is called simplification: from a conjunction you may always conclude either part.\n      <div class=\"ar\">الخلاصة: الجملة توتولوجي. والنمط ده اسمه التبسيط: من العطف تقدر تستنتج أي طرف.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Why this matters.</b> A tautology is a statement that is true by its form alone, so it needs no facts from the world. That is exactly what a valid argument is: its conclusion follows because the implication from premises to conclusion is a tautology. Lecture 3 builds the proof methods on this idea.</p>\n  </div>\n  <div class=\"ar\"><b>وليه دي مهمة؟</b> التوتولوجي جملة صح بشكلها لوحدها، من غير أي وقائع من العالم. وده بالظبط معنى الاستدلال الصحيح: النتيجة بتلزم لأن الشرط من المقدمات للنتيجة توتولوجي. والمحاضرة ٣ بتبني طرق البرهان على الفكرة دي.</div>\n</div>"
    },
    {
     "id": "demorgan",
     "title": "قوانين ديمورجان",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>De Morgan's laws <span class=\"g\">قوانين ديمورجان</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.2 Propositional equivalence</span>\n  <span class=\"lead\">أشهر قانونين في المنطق، وأكتر حاجة بتتسأل في الورق وفي الكود.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Negating a compound is not the same as negating its parts. De Morgan's laws say how to move a negation <b>inside</b> a conjunction or a disjunction: the connective flips.</p>\n  </div>\n  <div class=\"ar\">نفي القضية المركّبة مش زي نفي أجزائها. قوانين ديمورجان بتقولك تنقل النفي <b>جوّه</b> العطف أو الفصل إزاي: الرابط بيتقلب.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">De Morgan's laws</span>\n  <div class=\"fx\">¬(p ∧ q) &nbsp;≡&nbsp; ¬p ∨ ¬q</div>\n  <div class=\"fx\">¬(p ∨ q) &nbsp;≡&nbsp; ¬p ∧ ¬q</div>\n  <div class=\"legend\"><span><i>∧</i> flips to <i>∨</i></span><span><i>∨</i> flips to <i>∧</i></span><span>both parts get negated</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the first law in English: \"it is not the case that both p and q\" means \"at least one of them is false\". Read the second: \"it is not the case that p or q\" means \"both are false\". The second law is exactly how you deny an \"or\" statement in an argument.</p>\n  </div>\n  <div class=\"ar\">القانون الأول بالكلام: «مش صح إن الاتنين p و q» معناها «واحد منهم على الأقل غلط». والتاني: «مش صح إن p أو q» معناها «الاتنين غلط». والقانون التاني هو بالظبط طريقة نفي جملة فيها «أو» في أي جدال.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Negate a sentence from the sheet</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Write the negation of \"4 is odd or −9 is positive\".</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Name the parts: <span class=\"mth\">p</span> = \"4 is odd\" (F), <span class=\"mth\">q</span> = \"−9 is positive\" (F). The sentence is <span class=\"mth\">p ∨ q</span>.\n        <span class=\"why\">The negation applies to the whole disjunction, not to one side of it.</span>\n        <div class=\"ar\">نسمّي الأجزاء: p = «٤ فردي» (غلط)، q = «−٩ موجب» (غلط). والجملة p ∨ q، والنفي على الفصل كله مش على طرف واحد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Apply De Morgan: <span class=\"mth\">¬(p ∨ q) ≡ ¬p ∧ ¬q</span>\n        <span class=\"why\">The disjunction becomes a conjunction, and each part is negated.</span>\n        <div class=\"ar\">نطبق ديمورجان: الفصل يبقى عطف، وكل طرف بيتنفي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Write it in words: \"4 is not odd and −9 is not positive\", that is, \"4 is even and −9 is negative\".\n        <span class=\"why\">Both negations must be stated, because the original claimed at least one of them was true.</span>\n        <div class=\"ar\">نكتبها بالكلام: «٤ مش فردي و−٩ مش موجب»، يعني «٤ زوجي و−٩ سالب». لازم النفيين الاتنين، لأن الأصل كان بيدّعي واحد على الأقل.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the negation is a conjunction of the two negations. Answering \"4 is even <i>or</i> −9 is negative\" is the classic wrong answer, because it keeps the connective unchanged.\n      <div class=\"ar\">الخلاصة: النفي عطف للنفيين. والغلطة الشائعة إن الطالب يكتب «أو» بدل «و» وهو بينفي.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Generalised form.</b> The law works for any number of parts: <span class=\"mth\">¬(p₁ ∧ p₂ ∧ … ∧ pₙ) ≡ ¬p₁ ∨ ¬p₂ ∨ … ∨ ¬pₙ</span>, and the same with ∧ and ∨ exchanged. In code this is the rule you follow when you flip a condition: <span class=\"mth\">!(a &amp;&amp; b)</span> becomes <span class=\"mth\">!a || !b</span>.</p>\n  </div>\n  <div class=\"ar\"><b>الصيغة العامة:</b> القانون شغال لأي عدد من الأجزاء، بنفس الطريقة مع تبديل ∧ و∨. وفي الكود دي القاعدة لما تقلب شرط: نفي (a و b) يبقى (نفي a) أو (نفي b).</div>\n</div>"
    },
    {
     "id": "identities",
     "title": "جدول المتطابقات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The table of equivalences <span class=\"g\">جدول المتطابقات</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.2 Propositional equivalence</span>\n  <span class=\"lead\">القوانين اللي بتبسّط بيها أي تعبير من غير جدول. الجدول ده هو اللي بيتسأل عليه في الورق.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These are the standard equivalences. Each row is a law you may use in a proof, in either direction, and each one can be checked with a truth table.</p>\n  </div>\n  <div class=\"ar\">دي المتطابقات القياسية. كل سطر قانون تستخدمه في البرهان في أي اتجاه، وكل واحد ينفع تتأكد منه بجدول حقيقة.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Law</th><th>Form</th></tr>\n  <tr><td>Identity</td><td>p ∧ T ≡ p &nbsp;·&nbsp; p ∨ F ≡ p</td></tr>\n  <tr><td>Domination</td><td>p ∨ T ≡ T &nbsp;·&nbsp; p ∧ F ≡ F</td></tr>\n  <tr><td>Idempotent</td><td>p ∨ p ≡ p &nbsp;·&nbsp; p ∧ p ≡ p</td></tr>\n  <tr><td>Double negation</td><td>¬(¬p) ≡ p</td></tr>\n  <tr><td>Commutative</td><td>p ∨ q ≡ q ∨ p &nbsp;·&nbsp; p ∧ q ≡ q ∧ p</td></tr>\n  <tr><td>Associative</td><td>(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)</td></tr>\n  <tr><td>Distributive</td><td>p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)</td></tr>\n  <tr><td>De Morgan</td><td>¬(p ∧ q) ≡ ¬p ∨ ¬q &nbsp;·&nbsp; ¬(p ∨ q) ≡ ¬p ∧ ¬q</td></tr>\n  <tr><td>Absorption</td><td>p ∨ (p ∧ q) ≡ p &nbsp;·&nbsp; p ∧ (p ∨ q) ≡ p</td></tr>\n  <tr><td>Negation</td><td>p ∨ ¬p ≡ T &nbsp;·&nbsp; p ∧ ¬p ≡ F</td></tr>\n</table></div>\n\n<div class=\"flag\">\n  <div class=\"ft\">تصحيح مكتوب في التطبيق: عدد قوانين الجبر المنطقي</div>\n  <p dir=\"ltr\">One question in the course sheets asks for the number of algebraic laws of Boolean algebra and its key says 8. The table above has <b>10 rows</b>, and the groups the course counts as the basic laws are <b>7</b>, not 8. The correction is marked here rather than copied, so you do not memorise a wrong count: count the groups in the table the course gave you, do not trust the key of that question.</p>\n  <div class=\"ar\">في الشيت سؤال بيطلب عدد قوانين الجبر المنطقي والمفتاح بيقول ٨. الجدول اللي فوق فيه ١٠ صفوف، والمجموعات اللي المادة بتعتبرها القوانين الأساسية <b>٧</b> مش ٨. التصحيح متعلّم هنا بدل ما يتنسخ، عشان ما تحفظش عدد غلط: عُدّ المجموعات في الجدول اللي المادة أدّته، ومتثقش في مفتاح السؤال ده.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Simplify with the laws, no table</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Simplify <span class=\"mth\">¬(¬p ∧ q) ∨ q</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>De Morgan inside the bracket: <span class=\"mth\">¬(¬p ∧ q) ≡ ¬(¬p) ∨ ¬q ≡ p ∨ ¬q</span>\n        <span class=\"why\">The negation moves inside, the conjunction flips to a disjunction, and the double negation disappears.</span>\n        <div class=\"ar\">ديمورجان جوه القوس: النفي يدخل جوه، والعطف يبقى فصل، والنفي المزدوج يروح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The expression is now <span class=\"mth\">(p ∨ ¬q) ∨ q</span>\n        <span class=\"why\">Substituting an equivalent part keeps the whole expression equivalent.</span>\n        <div class=\"ar\">التعبير بقى (p ∨ ¬q) ∨ q، واستبدال جزء متكافئ بيحافظ على تكافؤ الكل.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Associative and commutative: <span class=\"mth\">p ∨ (¬q ∨ q) ≡ p ∨ T ≡ T</span>\n        <span class=\"why\">¬q ∨ q is the negation law, which is always true, and anything or true is true by domination.</span>\n        <div class=\"ar\">بالدمج والتبديل: ¬q ∨ q دايماً صح، وأي حاجة أو صح = صح.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the whole expression is a tautology. Each step used one named law, and that naming is what earns the marks, not just the final answer.\n      <div class=\"ar\">الخلاصة: التعبير كله توتولوجي. كل خطوة استخدمت قانون مسمّى، وتسمية القانون هي اللي بتاخد الدرجة مش الناتج بس.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "imp-equiv",
     "title": "تكافؤات الشرط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Equivalences for the conditional <span class=\"g\">تكافؤات الشرط</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.2 Propositional equivalence</span>\n  <span class=\"lead\">كل شرط ينفع يتحول لفصل. التحويل ده هو اللي بيفك معظم أسئلة التبسيط.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The conditional is not a new primitive. It can be written with negation and disjunction, and that rewrite is the most used step in every simplification question.</p>\n  </div>\n  <div class=\"ar\">الشرط مش رابط جديد من الصفر. ينفع يتكتب بالنفي والفصل، والتحويل ده أكتر خطوة مستخدمة في كل أسئلة التبسيط.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Conditional equivalences</span>\n  <div class=\"fx\">p → q &nbsp;≡&nbsp; ¬p ∨ q</div>\n  <div class=\"fx\">¬(p → q) &nbsp;≡&nbsp; p ∧ ¬q</div>\n  <div class=\"fx\">p → q &nbsp;≡&nbsp; ¬q → ¬p</div>\n  <div class=\"fx\">p ∨ q &nbsp;≡&nbsp; ¬p → q</div>\n  <div class=\"fx\">p ↔ q &nbsp;≡&nbsp; (p → q) ∧ (q → p)</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The first line explains the truth table you memorised in Lecture 1: <span class=\"mth\">p → q</span> is false only when <span class=\"mth\">p</span> is true, and in that case <span class=\"mth\">¬p ∨ q</span> reduces to <span class=\"mth\">q</span>, which is false exactly when <span class=\"mth\">q</span> is false. Same single false row, same proposition.</p>\n  </div>\n  <div class=\"ar\">السطر الأول بيفسّر جدول الحقيقة اللي حفظته في المحاضرة ١: الشرط غلط بس لما p صح، وساعتها <span class=\"mth\">¬p ∨ q</span> تبقى q، واللي غلط لما q غلط. نفس الصف الغلط الواحد، فنفس القضية.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>Prove an equivalence from the sheet</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Prove that <span class=\"mth\">(q₁ → q₂) ∧ (q₁ → q₃) ≡ q₁ → (q₂ ∧ q₃)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Rewrite both implications on the left: <span class=\"mth\">(¬q₁ ∨ q₂) ∧ (¬q₁ ∨ q₃)</span>\n        <span class=\"why\">Every implication becomes a disjunction, which puts the expression in a form the distributive law can use.</span>\n        <div class=\"ar\">نحوّل الشرطين الشمال لفصل، فيبقى التعبير في شكل يقدر قانون التوزيع يشتغل عليه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Factor out <span class=\"mth\">¬q₁</span> by the distributive law: <span class=\"mth\">¬q₁ ∨ (q₂ ∧ q₃)</span>\n        <span class=\"why\">The common disjunct is pulled out, the same way a common factor is pulled out in algebra.</span>\n        <div class=\"ar\">ناخد ¬q₁ عامل مشترك بقانون التوزيع، زي ما بناخد عامل مشترك في الجبر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Turn it back into an implication: <span class=\"mth\">q₁ → (q₂ ∧ q₃)</span>\n        <span class=\"why\">The same equivalence used in reverse. This is why the two sides are equivalent.</span>\n        <div class=\"ar\">نرجعه شرط تاني بنفس القانون بالعكس، وعشان كده الطرفين متكافئين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the two statements are equivalent, and the proof is a chain of named laws with no truth table. In words: \"if q₁ then q₂, and if q₁ then q₃\" is the same as \"if q₁ then both q₂ and q₃\".\n      <div class=\"ar\">الخلاصة: الطرفين متكافئين، والبرهان سلسلة قوانين مسمّاة من غير جدول. بالكلام: «لو q₁ يبقى q₂، ولو q₁ يبقى q₃» هي نفسها «لو q₁ يبقى q₂ و q₃ مع بعض».</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: ¬p ∨ q is not ¬(p ∨ q)</div>\n  <p dir=\"ltr\">The negation belongs to <span class=\"mth\">p</span> alone in the first expression. Writing <span class=\"mth\">¬(p ∨ q)</span> changes the meaning completely, and by De Morgan that is <span class=\"mth\">¬p ∧ ¬q</span>.</p>\n  <div class=\"ar\">النفي في التعبير الأول على p لوحده. لو حطيته على القوس كله المعنى بيتغير تمامًا، وبديمورجان يبقى ¬p ∧ ¬q.</div>\n</div>"
    },
    {
     "id": "satisf",
     "title": "قابلية التحقق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Satisfiability <span class=\"g\">قابلية التحقق</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.2 Propositional equivalence</span>\n  <span class=\"lead\">سؤال مختلف عن التوتولوجي: مش «دايماً صح؟» لكن «فيه حالة واحدة على الأقل تخليها صح؟».</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A compound proposition is <b>satisfiable</b> if there is at least one assignment of truth values that makes it true. It is <b>unsatisfiable</b> if it is false under every assignment, which is the same as being a contradiction.</p>\n  </div>\n  <div class=\"ar\">القضية المركّبة <b>قابلة للتحقق</b> لو فيه على الأقل تخصيص واحد للقيم يخليها صح. و<b>غير قابلة للتحقق</b> لو غلط تحت كل التخصيصات، وده معناه إنها تناقض.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Question</th><th>Meaning</th><th>How to answer</th></tr>\n  <tr><td>Is it a tautology?</td><td>true in all rows</td><td>final column all T</td></tr>\n  <tr><td>Is it satisfiable?</td><td>true in at least one row</td><td>find one row with T</td></tr>\n  <tr><td>Is it unsatisfiable?</td><td>false in all rows</td><td>final column all F</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The link between the two ideas: <span class=\"mth\">p</span> is a tautology exactly when <span class=\"mth\">¬p</span> is unsatisfiable. So a single truth table answers both questions: if the final column is all T, the proposition is a tautology and its negation is unsatisfiable.</p>\n  </div>\n  <div class=\"ar\">الرابط بين الفكرتين: p توتولوجي بالظبط لما ¬p غير قابلة للتحقق. فجدول واحد بيجاوب السؤالين: لو العمود الأخير كله T فالقضية توتولوجي ونفيها غير قابل للتحقق.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Satisfiable or not?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Is <span class=\"mth\">(p ∨ q) ∧ (¬p ∨ q) ∧ (¬q)</span> satisfiable?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>The third factor forces <span class=\"mth\">q = F</span>.\n        <span class=\"why\">A conjunction is true only when every factor is true, so any factor that is a single literal fixes its value.</span>\n        <div class=\"ar\">العامل التالت بيفرض q = غلط، لأن العطف صح بس لما كل العوامل صح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>With <span class=\"mth\">q = F</span>: the first factor becomes <span class=\"mth\">p ∨ F ≡ p</span>, so <span class=\"mth\">p = T</span>.\n        <span class=\"why\">The conjunction needs the first factor true as well.</span>\n        <div class=\"ar\">بـ q غلط، العامل الأول يبقى p، فلازم p صح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Check the middle factor with <span class=\"mth\">p = T, q = F</span>: <span class=\"mth\">¬p ∨ q = F ∨ F = F</span>.\n        <span class=\"why\">The assignment that satisfied the other two factors fails this one, so the whole conjunction cannot be true.</span>\n        <div class=\"ar\">نختبر العامل الأوسط: طلع غلط، فالتخصيص اللي حقق التانيين بيسقط هنا، والعطف كله مستحيل يبقى صح.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the proposition is unsatisfiable, so its negation is a tautology. Proving unsatisfiability by forcing values is usually faster than a full table.\n      <div class=\"ar\">الخلاصة: القضية غير قابلة للتحقق، فنفيها توتولوجي. وإثبات عدم التحقق بفرض القيم أسرع عادة من جدول كامل.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "pred",
     "title": "المحمولات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Predicates <span class=\"g\">المحمولات</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.3 Predicates and quantifiers</span>\n  <span class=\"lead\">اللي بيحل مشكلة <span class=\"mth\">x + 1 = 2</span>: جملة فيها متغير، مش قضية، لكن بتبقى قضية أول ما تحدده.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>predicate</b> (or propositional function) is a statement that contains one or more variables, and becomes a proposition once the variables are given values. We write <span class=\"mth\">P(x)</span>, read \"P of x\".</p>\n  </div>\n  <div class=\"ar\"><b>المحمول</b> (أو الدالة القضوية) جملة فيها متغير أو أكتر، وبتتحول لقضية أول ما المتغير ياخد قيمة. بنكتب <span class=\"mth\">P(x)</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example: let <span class=\"mth\">P(x)</span> be \"<span class=\"mth\">x &gt; 3</span>\" with the domain of integers. Then <span class=\"mth\">P(4)</span> is the proposition \"4 &gt; 3\", which is true, and <span class=\"mth\">P(2)</span> is \"2 &gt; 3\", which is false. Before you substitute, <span class=\"mth\">P(x)</span> has no truth value at all.</p>\n  </div>\n  <div class=\"ar\">مثال: <span class=\"mth\">P(x)</span> هي «<span class=\"mth\">x &gt; 3</span>» والمجال أعداد صحيحة. يبقى <span class=\"mth\">P(4)</span> قضية «٤ أكبر من ٣» وصح، و<span class=\"mth\">P(2)</span> «٢ أكبر من ٣» وغلط. وقبل التعويض، <span class=\"mth\">P(x)</span> ملهاش قيمة حقيقة خالص.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A predicate can take more than one variable. <span class=\"mth\">Q(x, y)</span> = \"<span class=\"mth\">x + y = 5</span>\" is a two-place predicate: <span class=\"mth\">Q(2, 3)</span> is true, <span class=\"mth\">Q(1, 1)</span> is false. The number of variables is called the <b>arity</b>.</p>\n  </div>\n  <div class=\"ar\">المحمول ينفع بأكتر من متغير: <span class=\"mth\">Q(x, y)</span> = «x + y = 5» محمول بمتغيرين، و<span class=\"mth\">Q(2, 3)</span> صح و<span class=\"mth\">Q(1, 1)</span> غلط. وعدد المتغيرات اسمه arity.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Why this matters in computing.</b> A predicate is exactly a function that returns true or false, which is what a test in code is: <span class=\"mth\">isEven(n)</span>, <span class=\"mth\">isValid(user)</span>. Calling it with an argument produces a boolean, and calling it with nothing produces nothing useful.</p>\n  </div>\n  <div class=\"ar\"><b>وليه دي مهمة في الحاسبات؟</b> المحمول هو بالظبط دالة بترجع صح أو غلط، وده اللي بيحصل في أي شرط في الكود: isEven(n) أو isValid(user). تناديها بقيمة ترجع boolean، ومن غير قيمة مفيش نتيجة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>Evaluate a predicate</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">P(x)</span> = \"<span class=\"mth\">x² = 4</span>\" with the domain of real numbers. Find the truth value of <span class=\"mth\">P(2)</span>, <span class=\"mth\">P(3)</span> and <span class=\"mth\">P(−2)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div><span class=\"mth\">P(2)</span>: <span class=\"mth\">2² = 4</span> is true.\n        <span class=\"why\">Substituting the value into the predicate produces a proposition, and this one holds.</span>\n        <div class=\"ar\">P(2): ٢² = ٤ صح. التعويض بيحوّل المحمول لقضية، ودي بتتحقق.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">P(3)</span>: <span class=\"mth\">9 = 4</span> is false.\n        <span class=\"why\">A false instance does not make the predicate false everywhere; it only says this value does not satisfy it.</span>\n        <div class=\"ar\">P(3): ٩ = ٤ غلط. القيمة الغلط ما بتخليش المحمول غلط في كل مكان، هي بس بتقول إن القيمة دي مش بتحققه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">P(−2)</span>: <span class=\"mth\">4 = 4</span> is true.\n        <span class=\"why\">More than one value can satisfy the same predicate, which is why the next section needs quantifiers to say how many.</span>\n        <div class=\"ar\">P(−2): ٤ = ٤ صح. أكتر من قيمة ممكن تحقق نفس المحمول، وعشان كده محتاجين المكممات عشان نقول كام واحد.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">P(2)</span> T, <span class=\"mth\">P(3)</span> F, <span class=\"mth\">P(−2)</span> T. The predicate itself has no single truth value, its instances do.\n      <div class=\"ar\">الخلاصة: P(2) صح، P(3) غلط، P(−2) صح. المحمول نفسه ملهوش قيمة حقيقة واحدة، لكن حالاته ليها.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "quant",
     "title": "المكممات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Quantifiers <span class=\"g\">المكممات</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.3 Predicates and quantifiers</span>\n  <span class=\"lead\">مكممان بس في المنطق كله، وكل جملة في الرياضيات مبنية عليهم: «لكل» و«يوجد».</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>quantifier</b> says how many objects of the domain satisfy a predicate. There are two:</p>\n  </div>\n  <div class=\"ar\">المكمم بيقول كام عنصر من المجال بيحقق المحمول. وفيه اتنين:</div>\n</div>\n\n<dl class=\"law\">\n  <dt>∀x P(x)</dt><dd><b>Universal</b>: P(x) is true for <b>every</b> x in the domain</dd>\n  <dt>∃x P(x)</dt><dd><b>Existential</b>: P(x) is true for <b>at least one</b> x in the domain</dd>\n  <dt>∃!x P(x)</dt><dd><b>Uniqueness</b>: true for <b>exactly one</b> x</dd>\n</dl>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Over a <b>finite</b> domain the quantifiers are just long compounds. If the domain is <span class=\"mth\">{1, 2, 3}</span> then <span class=\"mth\">∀x P(x) ≡ P(1) ∧ P(2) ∧ P(3)</span> and <span class=\"mth\">∃x P(x) ≡ P(1) ∨ P(2) ∨ P(3)</span>. Universal is a big AND, existential is a big OR.</p>\n  </div>\n  <div class=\"ar\">على مجال <b>منتهي</b> المكممات مجرد تركيبات طويلة. لو المجال {١، ٢، ٣}، فـ«لكل» = P(1) ∧ P(2) ∧ P(3)، و«يوجد» = P(1) ∨ P(2) ∨ P(3). يعني «لكل» عطف كبير، و«يوجد» فصل كبير.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Statement</th><th>True when</th><th>False when</th></tr>\n  <tr><td>∀x P(x)</td><td>every element satisfies P</td><td>one counterexample exists</td></tr>\n  <tr><td>∃x P(x)</td><td>one witness exists</td><td>no element satisfies P</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That table is the whole method for judging quantified statements: to prove a universal statement false you need <b>one</b> counterexample, and to prove an existential statement true you need <b>one</b> witness. To prove the opposite directions you have to argue about all elements, which is what Lecture 3's proofs are for.</p>\n  </div>\n  <div class=\"ar\">الجدول ده هو كل الطريقة للحكم على العبارات المكممة: لتكذيب «لكل» محتاج <b>مثال مضاد واحد</b>، ولإثبات «يوجد» محتاج <b>شاهد واحد</b>. أما الاتجاهات العكسية فمحتاجة كلام عن كل العناصر، وده شغل براهين المحاضرة ٣.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>Judge two quantified statements</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Domain: real numbers. Decide the truth value of (a) <span class=\"mth\">∀x (x² ≥ 0)</span> and (b) <span class=\"mth\">∀x (x² &gt; 0)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) The square of any real number is non-negative, so it holds for every x.\n        <span class=\"why\">A universal statement is true only if no counterexample exists, and none does here.</span>\n        <div class=\"ar\">(أ) مربع أي عدد حقيقي غير سالب، فبتحقق لكل x. و«لكل» صح بس لو مفيش مثال مضاد، ومفيش هنا.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) Try <span class=\"mth\">x = 0</span>: <span class=\"mth\">0 &gt; 0</span> is false.\n        <span class=\"why\">One counterexample is enough to make a universal statement false, and this is it.</span>\n        <div class=\"ar\">(ب) جرّب x = ٠: يطلع غلط. مثال مضاد واحد كفاية لتكذيب «لكل».</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So (a) is true and (b) is false, and the difference is one value of x.\n        <span class=\"why\">The two statements differ only in the strict inequality, which is exactly what the counterexample exploits.</span>\n        <div class=\"ar\">إذن (أ) صح و(ب) غلط، والفرق كله في قيمة واحدة. الجملتين مختلفين بس في علامة المقارنة، وده اللي المثال المضاد استغله.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> (a) true, (b) false. Never accept a universal statement without asking \"can I find one value that breaks it?\".\n      <div class=\"ar\">الخلاصة: (أ) صح و(ب) غلط. ومتقبلش أي عبارة «لكل» من غير ما تسأل: أقدر ألاقي قيمة واحدة تكسرها؟</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "domain",
     "title": "مجال الخطاب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>The domain of discourse <span class=\"g\">مجال الخطاب</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.3 Predicates and quantifiers</span>\n  <span class=\"lead\">نفس الجملة تبقى صح أو غلط حسب المجال. من غير المجال مفيش قيمة حقيقة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>domain</b> (universe of discourse) is the set of values the variable may take. A quantified statement has no truth value until the domain is fixed, because \"every x\" means different things over the integers, the reals or the students in a class.</p>\n  </div>\n  <div class=\"ar\"><b>المجال</b> هو مجموعة القيم اللي المتغير ياخدها. العبارة المكممة ملهاش قيمة حقيقة لحد ما المجال يتحدد، لأن «كل x» معناها مختلف على الأعداد الصحيحة أو الحقيقية أو طلبة فصل معيّن.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Statement</th><th>Domain</th><th>Value</th></tr>\n  <tr><td>∀x (x² ≥ x)</td><td>integers</td><td>T</td></tr>\n  <tr><td>∀x (x² ≥ x)</td><td>reals between 0 and 1</td><td>F</td></tr>\n  <tr><td>∃x (x² = 2)</td><td>rationals</td><td>F</td></tr>\n  <tr><td>∃x (x² = 2)</td><td>reals</td><td>T</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Look at the third and fourth rows: the same predicate, the same quantifier, and opposite answers, because the domain changed. A rational number squared can never be 2, but a real number squared can.</p>\n  </div>\n  <div class=\"ar\">بص على الصفين التالت والرابع: نفس المحمول ونفس المكمم ونتيجتين متعاكستين، لأن المجال اتغير. مربع العدد النسبي مستحيل يساوي ٢، لكن العدد الحقيقي ممكن.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Two practical rules.</b> First, always write the domain down before answering. Second, if the domain is not stated in a question, say so in your answer instead of assuming the reals, because the marker is testing exactly that.</p>\n  </div>\n  <div class=\"ar\"><b>قاعدتين عمليتين:</b> اكتب المجال قبل ما تجاوب، ولو المجال مش مذكور في السؤال قول كده في إجابتك بدل ما تفترض الأعداد الحقيقية، لأن المصحح بيختبر الحتة دي بالظبط.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 9</span><h4>The same sentence, two domains</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">P(x)</span> = \"<span class=\"mth\">x &gt; 0</span>\". Evaluate <span class=\"mth\">∀x P(x)</span> when the domain is (a) the positive integers and (b) the integers.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) Every positive integer is greater than 0, so it is true.\n        <span class=\"why\">The domain contains only the values that satisfy P, so the universal holds by inspection.</span>\n        <div class=\"ar\">(أ) كل عدد صحيح موجب أكبر من صفر، فصح. المجال كله قيم بتحقق P.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) Take <span class=\"mth\">x = −1</span>, which is an integer and not greater than 0.\n        <span class=\"why\">The domain now includes values outside P, so one of them is a counterexample.</span>\n        <div class=\"ar\">(ب) خد x = −١، عدد صحيح ومش أكبر من صفر. المجال بقى فيه قيم بره P، فواحدة منهم مثال مضاد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So the same statement is true in (a) and false in (b).\n        <span class=\"why\">Nothing about the sentence changed, only the set of allowed values.</span>\n        <div class=\"ar\">نفس الجملة صح في (أ) وغلط في (ب)، واللي اتغير هو مجموعة القيم المسموحة بس.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> always report the domain with the answer. \"∀x (x &gt; 0)\" is not a proposition until the domain is fixed.\n      <div class=\"ar\">الخلاصة: اذكر المجال مع الإجابة. العبارة دي مش قضية لحد ما المجال يتحدد.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "unique",
     "title": "مكمم الوحدانية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Uniqueness quantifier <span class=\"g\">مكمم الوحدانية</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.3 Predicates and quantifiers</span>\n  <span class=\"lead\">«يوجد» لوحدها مش كفاية لما تكون عايز تقول «واحد بس».</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">∃!x P(x)</span> means there is <b>exactly one</b> element of the domain that satisfies <span class=\"mth\">P</span>. It is stronger than <span class=\"mth\">∃x P(x)</span>: existence plus \"no second one\".</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">∃!x P(x)</span> معناها فيه <b>عنصر واحد بالظبط</b> في المجال بيحقق P. وهي أقوى من «يوجد»: وجود + إن مفيش تاني.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Uniqueness in terms of the two basic quantifiers</span>\n  <div class=\"fx\">∃!x P(x) &nbsp;≡&nbsp; ∃x (P(x) ∧ ∀y (P(y) → y = x))</div>\n  <div class=\"legend\"><span><i>∃x</i> there is a witness</span><span><i>∀y</i> and no other element has the property</span></div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Statement</th><th>Domain</th><th>Value</th></tr>\n  <tr><td>∃!x (x + 1 = 0)</td><td>reals</td><td>T</td></tr>\n  <tr><td>∃!x (x² = 4)</td><td>reals</td><td>F</td></tr>\n  <tr><td>∃!x (x² = 4)</td><td>positive integers</td><td>T</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The middle row is the trap: <span class=\"mth\">x² = 4</span> has two solutions over the reals, 2 and −2, so uniqueness fails even though existence holds. Change the domain to positive integers and only 2 remains, so uniqueness holds again.</p>\n  </div>\n  <div class=\"ar\">الصف الأوسط هو الفخ: x² = 4 ليها حلين على الأعداد الحقيقية، ٢ و−٢، فالوحدانية بتسقط مع إن الوجود متحقق. غيّر المجال لأعداد صحيحة موجبة يفضل ٢ بس، فترجع الوحدانية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To prove <span class=\"mth\">∃!x P(x)</span> you must do two things: exhibit one x that works, then show that any other y with the property must equal x. Two steps, and both are needed for full marks.</p>\n  </div>\n  <div class=\"ar\">لإثبات <span class=\"mth\">∃!x P(x)</span> لازم خطوتين: تعرض x واحد بيحقق، وبعدين تبيّن إن أي y تاني بيحقق لازم يساوي x. خطوتين، والاتنين مطلوبين للدرجة الكاملة.</div>\n</div>"
    },
    {
     "id": "trans-q",
     "title": "الترجمة بالمكممات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Translating with quantifiers <span class=\"g\">الترجمة بالمكممات</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.3 Predicates and quantifiers</span>\n  <span class=\"lead\">كل جملة فيها «كل» أو «بعض» أو «مفيش» ليها قالب ثابت. القوالب دي بتتحفظ.</span>\n</div>\n\n<dl class=\"law\">\n  <dt>All A are B</dt><dd>∀x (A(x) → B(x))</dd>\n  <dt>Some A are B</dt><dd>∃x (A(x) ∧ B(x))</dd>\n  <dt>No A are B</dt><dd>∀x (A(x) → ¬B(x)) &nbsp;≡&nbsp; ¬∃x (A(x) ∧ B(x))</dd>\n  <dt>Some A are not B</dt><dd>∃x (A(x) ∧ ¬B(x))</dd>\n  <dt>Only A are B</dt><dd>∀x (B(x) → A(x))</dd>\n</dl>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Look closely at the first two rows, because this is where almost everyone loses marks. \"All A are B\" uses an <b>arrow</b>, not a conjunction. \"Some A are B\" uses a <b>conjunction</b>, not an arrow. Swapping them gives a statement that is true for the wrong reason.</p>\n  </div>\n  <div class=\"ar\">بص على أول سطرين كويس، لأن هنا معظم الطلبة بيضيعوا درجات: «كل A هي B» بتستخدم <b>شرط</b> مش عطف، و«بعض A هي B» بتستخدم <b>عطف</b> مش شرط. لو بدلتهم تطلع جملة صح لسبب غلط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Why the arrow for \"all\"? Because <span class=\"mth\">∀x (A(x) ∧ B(x))</span> claims every element of the domain is an A, which is far too strong. The arrow says only: if it is an A, then it is a B. Why the conjunction for \"some\"? Because an implication would be satisfied by any element that is not an A, so <span class=\"mth\">∃x (A(x) → B(x))</span> becomes true as soon as one non-A exists.</p>\n  </div>\n  <div class=\"ar\">ليه شرط في «كل»؟ لأن العطف بيدّعي إن كل عناصر المجال من النوع A، وده أقوى من المطلوب بكتير. الشرط بيقول بس: لو كان A يبقى B. وليه عطف في «بعض»؟ لأن الشرط بيتحقق بأي عنصر مش A، فالعبارة تبقى صح بمجرد وجود عنصر واحد مش A.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 10</span><h4>Translate four sentences</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Domain: all people. Let <span class=\"mth\">S(x)</span> = \"x is a student\", <span class=\"mth\">M(x)</span> = \"x studies mathematics\". Translate:<br>\n      (a) \"Every student studies mathematics.\"<br>\n      (b) \"Some students study mathematics.\"<br>\n      (c) \"No student studies mathematics.\"<br>\n      (d) \"Some students do not study mathematics.\"</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) <span class=\"mth\">∀x (S(x) → M(x))</span>\n        <span class=\"why\">\"Every\" takes the universal quantifier and an arrow from the category to the property.</span>\n        <div class=\"ar\">(أ) «كل» بتاخد المكمم الشامل وسهم من التصنيف للخاصية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) <span class=\"mth\">∃x (S(x) ∧ M(x))</span>\n        <span class=\"why\">\"Some\" takes the existential quantifier and a conjunction, so the witness must be both a student and a maths student.</span>\n        <div class=\"ar\">(ب) «بعض» بتاخد مكمم الوجود وعطف، فالشاهد لازم يكون طالب ويدرس رياضة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(c) <span class=\"mth\">∀x (S(x) → ¬M(x))</span> or equivalently <span class=\"mth\">¬∃x (S(x) ∧ M(x))</span>\n        <span class=\"why\">\"No A are B\" is the negation of \"some A are B\", and both forms are accepted.</span>\n        <div class=\"ar\">(ج) نفي «بعض A هي B»، والشكلين مقبولين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>(d) <span class=\"mth\">∃x (S(x) ∧ ¬M(x))</span>\n        <span class=\"why\">The witness exists but the property is negated, and it is not the same as (c).</span>\n        <div class=\"ar\">(د) الشاهد موجود والخاصية منفية، وهي مش زي (ج).</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the four sentences differ only in the quantifier and the placement of the negation, and each one is a different claim about the class.\n      <div class=\"ar\">الخلاصة: الأربع جمل مختلفين بس في المكمم ومكان النفي، وكل واحدة ادعاء مختلف عن الفصل.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "neg-q",
     "title": "نفي المكممات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Negating quantified statements <span class=\"g\">نفي المكممات</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.3 Predicates and quantifiers</span>\n  <span class=\"lead\">ديمورجان بس على المكممات: «لكل» تبقى «يوجد» والعكس.</span>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">De Morgan's laws for quantifiers</span>\n  <div class=\"fx\">¬∀x P(x) &nbsp;≡&nbsp; ∃x ¬P(x)</div>\n  <div class=\"fx\">¬∃x P(x) &nbsp;≡&nbsp; ∀x ¬P(x)</div>\n  <div class=\"legend\"><span>the quantifier flips and the negation moves inside</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In words: \"not every student passed\" means \"some student did not pass\". \"Nobody passed\" means \"everybody did not pass\". The quantifier always flips, and the negation always lands on the predicate.</p>\n  </div>\n  <div class=\"ar\">بالكلام: «مش كل الطلبة نجحوا» معناها «فيه طالب ما نجحش». و«مفيش حد نجح» معناها «كل واحد ما نجحش». المكمم بيتقلب دايماً، والنفي بيقع على المحمول.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 11</span><h4>Negate carefully</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Negate: \"Every student in the class has solved every sheet.\" Domain: students and sheets.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Write it with two quantifiers: <span class=\"mth\">∀s ∀h Solved(s, h)</span>\n        <span class=\"why\">\"Every student ... every sheet\" is two universal quantifiers, one for each set of objects.</span>\n        <div class=\"ar\">«كل طالب ... كل شيت» مكممان شاملان، واحد لكل مجموعة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Apply the law twice: <span class=\"mth\">¬∀s ∀h Solved(s, h) ≡ ∃s ¬∀h Solved(s, h) ≡ ∃s ∃h ¬Solved(s, h)</span>\n        <span class=\"why\">Each negation flips one quantifier, from the outside in.</span>\n        <div class=\"ar\">نطبق القانون مرتين، كل نفي بيقلب مكمم واحد من بره لجوه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Read it back: \"There is a student who has not solved some sheet.\"\n        <span class=\"why\">The result is weaker than \"no student solved anything\", which is the mistake to avoid.</span>\n        <div class=\"ar\">نقراها: «فيه طالب ما حلّش شيت معيّن». والنتيجة أضعف من «مفيش طالب حل أي حاجة»، ودي الغلطة اللي لازم تتجنبها.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">∃s ∃h ¬Solved(s, h)</span>. One counterexample student and one counterexample sheet are enough to deny the original claim.\n      <div class=\"ar\">الخلاصة: طالب واحد وشيت واحد كفاية لتكذيب الادعاء الأصلي.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: ¬∀x P(x) is not ∀x ¬P(x)</div>\n  <p dir=\"ltr\">\"Not everyone passed\" and \"everyone did not pass\" are different statements. The first allows some to pass; the second denies it for all. The quantifier must flip, and forgetting the flip is the single most common error in this section.</p>\n  <div class=\"ar\">«مش الكل نجح» و«الكل ما نجحش» جملتين مختلفتين. الأولى بتسمح إن فيه ناس نجحت، والتانية بتنكرها على الكل. المكمم لازم يتقلب، ونسيان القلب أشهر غلطة في القسم ده.</div>\n</div>"
    },
    {
     "id": "bound",
     "title": "المتغيرات الحرة والمقيدة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Free and bound variables <span class=\"g\">المتغيرات الحرة والمقيدة</span></h2>\n  <span class=\"en2\">Lecture 2 · 1.3 Predicates and quantifiers</span>\n  <span class=\"lead\">الفرق بين متغير ليه مكمم ومتغير سايبه من غير مكمم، وهو اللي بيحدد إذا كانت الجملة قضية ولا لأ.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A variable is <b>bound</b> if a quantifier captures it, and <b>free</b> if nothing does. <span class=\"mth\">∀x P(x, y)</span>: the x is bound by ∀, and the y is free. A formula with no free variables is a proposition and has a truth value; a formula with a free variable is still a predicate.</p>\n  </div>\n  <div class=\"ar\">المتغير <b>مقيد</b> لو مكمم بياخده، و<b>حر</b> لو مفيش. في <span class=\"mth\">∀x P(x, y)</span> الـx مقيد بـ∀ والـy حر. الصيغة اللي ملهاش متغيرات حرة قضية وليها قيمة حقيقة، واللي فيها متغير حر تفضل محمول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>scope</b> of a quantifier is the part of the formula it governs. In <span class=\"mth\">∀x (P(x) → Q(x)) ∧ R(x)</span> the quantifier governs only the bracket, so the last <span class=\"mth\">x</span> is free even though the same letter appears. Scope is decided by the brackets, not by the letter.</p>\n  </div>\n  <div class=\"ar\"><b>نطاق</b> المكمم هو الجزء اللي بيحكمه. في المثال، المكمم بيحكم القوس بس، فالـx الأخيرة حرة مع إن نفس الحرف. النطاق بيتحدد بالأقواس مش بالحرف.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 12</span><h4>Mark free and bound</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">For <span class=\"mth\">∃y (P(x, y) ∧ ∀x Q(x))</span>, say which occurrences of each variable are free and which are bound.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>The outer quantifier is <span class=\"mth\">∃y</span>, so every <span class=\"mth\">y</span> inside its brackets is bound.\n        <span class=\"why\">A quantifier binds its variable everywhere in its scope.</span>\n        <div class=\"ar\">المكمم الخارجي ∃y، فكل y جوه أقواسه مقيدة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The <span class=\"mth\">x</span> inside <span class=\"mth\">P(x, y)</span> is free, because the inner <span class=\"mth\">∀x</span> comes after it and governs only <span class=\"mth\">Q(x)</span>.\n        <span class=\"why\">A quantifier does not reach backwards, so an earlier occurrence stays free.</span>\n        <div class=\"ar\">الـx في P(x, y) حرة، لأن ∀x الداخلي بييجي بعدها وبيحكم Q(x) بس. المكمم ما بيرجعش لورا.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>The <span class=\"mth\">x</span> inside <span class=\"mth\">Q(x)</span> is bound by the inner <span class=\"mth\">∀x</span>.\n        <span class=\"why\">Same letter, different scope, different status.</span>\n        <div class=\"ar\">الـx في Q(x) مقيدة بـ∀x الداخلي. نفس الحرف، نطاق مختلف، حكم مختلف.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> y is bound, the first x is free, the second x is bound. Because a free variable remains, the whole formula is a predicate, not a proposition.\n      <div class=\"ar\">الخلاصة: y مقيد، والـx الأولى حرة، والتانية مقيدة. وبما إن فيه متغير حر، فالصيغة محمول مش قضية.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 2 · quick review</span>\n  <span class=\"lead\">صفحة المراجعة: القوانين الأساسية، وأكتر سبع غلطات في المحاضرة دي.</span>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The laws you must have ready</span>\n  <div class=\"fx\">¬(p ∧ q) ≡ ¬p ∨ ¬q &nbsp;·&nbsp; ¬(p ∨ q) ≡ ¬p ∧ ¬q</div>\n  <div class=\"fx\">p → q ≡ ¬p ∨ q &nbsp;·&nbsp; ¬(p → q) ≡ p ∧ ¬q</div>\n  <div class=\"fx\">¬∀x P(x) ≡ ∃x ¬P(x) &nbsp;·&nbsp; ¬∃x P(x) ≡ ∀x ¬P(x)</div>\n  <div class=\"legend\"><span><i>≡</i> true in every case</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks here.</b></p>\n    <ol>\n      <li>Writing <span class=\"mth\">p ≡ q</span> when you only checked one or two rows of the table.</li>\n      <li>Negating a conjunction without flipping the connective (De Morgan).</li>\n      <li>Treating <span class=\"mth\">¬p ∨ q</span> as <span class=\"mth\">¬(p ∨ q)</span>.</li>\n      <li>Answering a quantified question without stating the domain.</li>\n      <li>Using ∧ for \"all A are B\" instead of an arrow.</li>\n      <li>Using an arrow for \"some A are B\" instead of a conjunction.</li>\n      <li>Forgetting to flip the quantifier when negating.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات هنا:</b> الحكم بتكافؤ من غير كل الصفوف، نفي عطف من غير قلب الرابط، اعتبار ¬p ∨ q زي ¬(p ∨ q)، الجواب على سؤال مكمم من غير مجال، استخدام العطف في «كل A هي B»، استخدام الشرط في «بعض A هي B»، ونسيان قلب المكمم عند النفي.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٣: مكمم جوه مكمم، وإزاي ترتيبهم بيغيّر المعنى، وبعدها كل طرق البرهان اللي هتحتاجها لباقي المادة.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: التكافؤات، ديمورجان، التوتولوجي، والمكممات.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A compound proposition that is always true, whatever the values of its parts, is called:",
     "qAr": "القضية المركّبة اللي صح دايماً مهما كانت قيم أجزائها اسمها:",
     "opts": [
      "Contingency",
      "Tautology",
      "Contradiction",
      "Equivalence"
     ],
     "optsAr": [
      "احتمالية",
      "توتولوجي",
      "تناقض",
      "تكافؤ"
     ],
     "a": 1,
     "why": "A tautology is true in every row of its truth table, so it needs no facts about the world. A contingency is true in some rows only, and a contradiction in none.",
     "whyAr": "التوتولوجي صح في كل صفوف جدولها، فمش محتاجة أي وقائع. والاحتمالية صح في بعض الصفوف بس، والتناقض في ولا صف.",
     "sec": "taut"
    },
    {
     "type": "mc",
     "q": "A compound proposition that is always false is called:",
     "qAr": "القضية المركّبة اللي غلط دايماً اسمها:",
     "opts": [
      "Tautology",
      "Contingency",
      "Contradiction",
      "Inference"
     ],
     "optsAr": [
      "توتولوجي",
      "احتمالية",
      "تناقض",
      "استدلال"
     ],
     "a": 2,
     "why": "Always false is the definition of a contradiction, and the simplest example is p ∧ ¬p, which cannot hold.",
     "whyAr": "الغلط الدايم هو تعريف التناقض، وأبسط مثال p ∧ ¬p اللي مستحيل تتحقق.",
     "sec": "taut"
    },
    {
     "type": "mc",
     "q": "A compound proposition that is neither a tautology nor a contradiction is called:",
     "qAr": "القضية اللي مش توتولوجي ولا تناقض اسمها:",
     "opts": [
      "Contingency",
      "Equivalence",
      "Condition",
      "Inference"
     ],
     "optsAr": [
      "احتمالية",
      "تكافؤ",
      "شرط",
      "استدلال"
     ],
     "a": 0,
     "why": "Mixed columns, true in some rows and false in others, is a contingency. p → q is the standard example.",
     "whyAr": "الأعمدة المخلوطة، صح في صفوف وغلط في غيرها، دي احتمالية. والشرط p → q المثال المعتاد.",
     "sec": "taut"
    },
    {
     "type": "mc",
     "q": "If A is any statement, which of the following is a tautology?",
     "qAr": "لو A أي قضية، أنهي واحدة توتولوجي؟",
     "opts": [
      "A ∧ F",
      "A ∨ F",
      "A ∨ ¬A",
      "A ∧ T"
     ],
     "optsAr": [
      "A ∧ غلط",
      "A ∨ غلط",
      "A ∨ ¬A",
      "A ∧ صح"
     ],
     "a": 2,
     "why": "A ∨ ¬A covers both cases, so it is always true. The others depend on A or are always false.",
     "whyAr": "A ∨ ¬A بتغطي الحالتين، فهي صح دايماً. الباقي متوقف على A أو غلط دايماً.",
     "sec": "taut"
    },
    {
     "type": "mc",
     "q": "¬(A ∨ q) ∧ (A ∧ q) is:",
     "qAr": "¬(A ∨ q) ∧ (A ∧ q) تكون:",
     "opts": [
      "Tautology",
      "Contradiction",
      "Contingency",
      "None of the mentioned"
     ],
     "optsAr": [
      "توتولوجي",
      "تناقض",
      "احتمالية",
      "ولا واحد"
     ],
     "a": 1,
     "why": "By De Morgan the first part is ¬A ∧ ¬q, which contradicts the second part A ∧ q, so the conjunction can never hold.",
     "whyAr": "بديمورجان الجزء الأول ¬A ∧ ¬q، وده يناقض الجزء التاني A ∧ q، فالعطف مستحيل يتحقق.",
     "sec": "taut"
    },
    {
     "type": "mc",
     "q": "(A ∨ ¬A) ∨ (q ∨ T) is:",
     "qAr": "(A ∨ ¬A) ∨ (q ∨ T) تكون:",
     "opts": [
      "Tautology",
      "Contradiction",
      "Contingency",
      "None of the mentioned"
     ],
     "optsAr": [
      "توتولوجي",
      "تناقض",
      "احتمالية",
      "ولا واحد"
     ],
     "a": 0,
     "why": "The first bracket is already always true, and a disjunction with a true part is true.",
     "whyAr": "القوس الأول صح دايماً، والفصل مع جزء صح يبقى صح.",
     "sec": "taut"
    },
    {
     "type": "mc",
     "q": "A → (A ∨ q) is:",
     "qAr": "A → (A ∨ q) تكون:",
     "opts": [
      "Tautology",
      "Contradiction",
      "Contingency",
      "None of the mentioned"
     ],
     "optsAr": [
      "توتولوجي",
      "تناقض",
      "احتمالية",
      "ولا واحد"
     ],
     "a": 0,
     "why": "Whenever A is true the conclusion A ∨ q is true, and when A is false the implication is true by the false-hypothesis row. It never fails.",
     "whyAr": "أي مرة A صح تبقى النتيجة A ∨ q صح، ولما A غلط الشرط يبقى صح بصف الفرض الغلط. فمستحيل يسقط.",
     "sec": "taut"
    },
    {
     "type": "mc",
     "q": "Which of these is the negation of \"4 is odd or −9 is positive\"?",
     "qAr": "أنهي واحدة نفي «٤ فردي أو −٩ موجب»؟",
     "opts": [
      "4 is even or −9 is not negative",
      "4 is odd or −9 is not negative",
      "4 is even and −9 is negative",
      "4 is odd and −9 is not negative"
     ],
     "optsAr": [
      "٤ زوجي أو −٩ مش سالب",
      "٤ فردي أو −٩ مش سالب",
      "٤ زوجي و−٩ سالب",
      "٤ فردي و−٩ مش سالب"
     ],
     "a": 2,
     "why": "Negating a disjunction by De Morgan gives a conjunction of the two negations, so the connective flips from or to and.",
     "whyAr": "نفي الفصل بديمورجان بيدي عطف للنفيين، فالرابط يتقلب من «أو» لـ«و».",
     "sec": "demorgan"
    },
    {
     "type": "mc",
     "q": "If A stands for \"I like badminton but hate maths\", then ¬A is:",
     "qAr": "لو A معناها «بحب الريشة بس بكره الرياضة»، فإن ¬A هي:",
     "opts": [
      "I hate badminton and maths",
      "I do not like badminton or maths",
      "I dislike badminton but love maths",
      "I hate badminton or like maths"
     ],
     "optsAr": [
      "بكره الريشة والرياضة",
      "مش بحب الريشة أو الرياضة",
      "مش بحب الريشة بس بحب الرياضة",
      "بكره الريشة أو بحب الرياضة"
     ],
     "a": 3,
     "why": "\"but\" is a conjunction, so the negation is a disjunction of the negations: I do not like badminton OR I do not hate maths, which reads as hating badminton or liking maths.",
     "whyAr": "«but» عطف، فنفيها فصل للنفيين: مش بحب الريشة أو مش بكره الرياضة، واللي بيتقري بكره الريشة أو بحب الرياضة.",
     "sec": "demorgan"
    },
    {
     "type": "mc",
     "q": "The compound statement A ∨ ¬(A ∧ B) is:",
     "qAr": "العبارة A ∨ ¬(A ∧ B) تكون:",
     "opts": [
      "True",
      "False"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 0,
     "why": "By De Morgan ¬(A ∧ B) is ¬A ∨ ¬B, so the statement becomes A ∨ ¬A ∨ ¬B, and A ∨ ¬A is always true.",
     "whyAr": "بديمورجان ¬(A ∧ B) تساوي ¬A ∨ ¬B، فالعبارة تبقى A ∨ ¬A ∨ ¬B، و A ∨ ¬A صح دايماً.",
     "sec": "identities"
    },
    {
     "type": "mc",
     "q": "Which of the following is De Morgan's law?",
     "qAr": "أنهي واحدة قانون ديمورجان؟",
     "opts": [
      "P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R)",
      "¬(P ∧ R) ≡ ¬P ∨ ¬R and ¬(P ∨ R) ≡ ¬P ∧ ¬R",
      "P ∨ ¬P ≡ True and P ∧ ¬P ≡ False",
      "None of the mentioned"
     ],
     "optsAr": [
      "P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R)",
      "¬(P ∧ R) ≡ ¬P ∨ ¬R و ¬(P ∨ R) ≡ ¬P ∧ ¬R",
      "P ∨ ¬P ≡ صح و P ∧ ¬P ≡ غلط",
      "ولا واحد"
     ],
     "a": 1,
     "why": "De Morgan's laws are exactly the two that move a negation inside a conjunction or a disjunction and flip the connective. The first option is distributivity and the third is the negation law.",
     "whyAr": "قوانين ديمورجان هما الاتنين اللي بينقلوا النفي جوّه العطف أو الفصل ويقلبوا الرابط. الأول توزيع والتالت قانون النفي.",
     "sec": "demorgan"
    },
    {
     "type": "mc",
     "q": "p → q is logically equivalent to:",
     "qAr": "p → q متكافئة مع:",
     "opts": [
      "p ∧ ¬q",
      "¬p ∨ q",
      "¬p ∧ q",
      "q → p"
     ],
     "optsAr": [
      "p ∧ ¬q",
      "¬p ∨ q",
      "¬p ∧ q",
      "q → p"
     ],
     "a": 1,
     "why": "The conditional is a disjunction with the negated hypothesis: either p is false or q is true. This is the rewrite used in almost every simplification.",
     "whyAr": "الشرط فصل بين نفي الفرض والنتيجة: يا p غلط يا q صح. والتحويل ده مستخدم في كل تبسيط تقريبًا.",
     "sec": "imp-equiv"
    },
    {
     "type": "mc",
     "q": "¬(p → q) is logically equivalent to:",
     "qAr": "¬(p → q) متكافئة مع:",
     "opts": [
      "¬p ∧ q",
      "p ∧ ¬q",
      "¬p ∨ q",
      "p → ¬q"
     ],
     "optsAr": [
      "¬p ∧ q",
      "p ∧ ¬q",
      "¬p ∨ q",
      "p → ¬q"
     ],
     "a": 1,
     "why": "An implication fails only when the hypothesis holds and the conclusion does not, so its negation is p ∧ ¬q.",
     "whyAr": "الشرط بيسقط بس لما الفرض يتحقق والنتيجة لأ، فنفيه p ∧ ¬q.",
     "sec": "imp-equiv"
    },
    {
     "type": "mc",
     "q": "\"If it rains, then the ground is wet\" is logically equivalent to:",
     "qAr": "«لو بتمطر يبقى الأرض مبلولة» متكافئة مع:",
     "opts": [
      "If the ground is wet then it rains",
      "If the ground is not wet then it does not rain",
      "If it does not rain then the ground is not wet",
      "It rains and the ground is not wet"
     ],
     "optsAr": [
      "لو الأرض مبلولة يبقى بتمطر",
      "لو الأرض مش مبلولة يبقى مش بتمطر",
      "لو مش بتمطر يبقى الأرض مش مبلولة",
      "بتمطر والأرض مش مبلولة"
     ],
     "a": 1,
     "why": "The equivalent form is the contrapositive: swap the parts and negate both. The converse (first option) and the inverse (third option) are not equivalent to the original.",
     "whyAr": "المكافئ هو المعاكس المضاد: تبديل الطرفين ونفيهم. أما العكس (الأول) والمضاد (التالت) فمش متكافئين مع الأصل.",
     "sec": "imp-equiv"
    },
    {
     "type": "mc",
     "q": "Which statement is satisfiable but not a tautology?",
     "qAr": "أنهي عبارة قابلة للتحقق بس مش توتولوجي؟",
     "opts": [
      "p ∨ ¬p",
      "p ∧ ¬p",
      "p ∧ q",
      "¬(p → p)"
     ],
     "optsAr": [
      "p ∨ ¬p",
      "p ∧ ¬p",
      "p ∧ q",
      "¬(p → p)"
     ],
     "a": 2,
     "why": "p ∧ q is true only when both are true, so it is satisfiable and not always true. The first is a tautology, the second and fourth are unsatisfiable.",
     "whyAr": "p ∧ q صح بس لما الاتنين صح، فهي قابلة للتحقق ومش صح دايماً. الأولى توتولوجي، والتانية والرابعة غير قابلتين للتحقق.",
     "sec": "satisf"
    },
    {
     "type": "mc",
     "q": "Let P(x) be \"x > 3\" with the domain of integers. The truth value of P(2) is:",
     "qAr": "لو P(x) هي «x > 3» والمجال أعداد صحيحة، فقيمة P(2):",
     "opts": [
      "True",
      "False",
      "Not a proposition",
      "Undefined"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "مش قضية",
      "غير معرّفة"
     ],
     "a": 1,
     "why": "Substituting 2 gives the proposition 2 > 3, which is false. The predicate itself has no truth value, but its instance does.",
     "whyAr": "التعويض بـ٢ بيدي القضية «٢ > ٣» وهي غلط. المحمول نفسه ملهوش قيمة، لكن حالته ليها.",
     "sec": "pred"
    },
    {
     "type": "mc",
     "q": "∀x P(x) is false exactly when:",
     "qAr": "∀x P(x) غلط بالظبط لما:",
     "opts": [
      "no element satisfies P",
      "at least one element does not satisfy P",
      "every element satisfies P",
      "the domain is empty"
     ],
     "optsAr": [
      "مفيش عنصر بيحقق P",
      "عنصر واحد على الأقل مش بيحقق P",
      "كل عنصر بيحقق P",
      "المجال فاضي"
     ],
     "a": 1,
     "why": "A universal statement is denied by a single counterexample, so one element that fails is enough.",
     "whyAr": "العبارة الشاملة بتتكذب بمثال مضاد واحد، فعنصر واحد بيسقط كفاية.",
     "sec": "quant"
    },
    {
     "type": "mc",
     "q": "∃x P(x) is true exactly when:",
     "qAr": "∃x P(x) صح بالظبط لما:",
     "opts": [
      "every element satisfies P",
      "exactly one element satisfies P",
      "at least one element satisfies P",
      "no element satisfies P"
     ],
     "optsAr": [
      "كل عنصر بيحقق P",
      "عنصر واحد بالظبط بيحقق P",
      "عنصر واحد على الأقل بيحقق P",
      "مفيش عنصر بيحقق P"
     ],
     "a": 2,
     "why": "Existence needs one witness, and it does not say how many. Exactly one is the uniqueness quantifier, which is a stronger claim.",
     "whyAr": "الوجود محتاج شاهد واحد ومش بيحدد العدد. أما «واحد بالظبط» فده مكمم الوحدانية، وهو ادعاء أقوى.",
     "sec": "quant"
    },
    {
     "type": "mc",
     "q": "Over the real numbers, the truth value of ∀x (x² ≥ 0) is:",
     "qAr": "على الأعداد الحقيقية، قيمة ∀x (x² ≥ 0):",
     "opts": [
      "True",
      "False"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 0,
     "why": "The square of any real number is non-negative, so no counterexample exists and the universal statement holds.",
     "whyAr": "مربع أي عدد حقيقي غير سالب، فمفيش مثال مضاد والعبارة الشاملة بتتحقق.",
     "sec": "quant"
    },
    {
     "type": "mc",
     "q": "Over the real numbers, ∀x (x² > 0) is:",
     "qAr": "على الأعداد الحقيقية، ∀x (x² > 0) تكون:",
     "opts": [
      "True",
      "False"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 1,
     "why": "x = 0 is a counterexample, since 0² = 0 is not greater than 0. One counterexample is enough.",
     "whyAr": "x = ٠ مثال مضاد، لأن مربع الصفر مش أكبر من صفر. ومثال واحد كفاية.",
     "sec": "quant"
    },
    {
     "type": "mc",
     "q": "The negation of ∀x P(x) is:",
     "qAr": "نفي ∀x P(x) هو:",
     "opts": [
      "∀x ¬P(x)",
      "∃x ¬P(x)",
      "∃x P(x)",
      "¬∃x P(x)"
     ],
     "optsAr": [
      "∀x ¬P(x)",
      "∃x ¬P(x)",
      "∃x P(x)",
      "¬∃x P(x)"
     ],
     "a": 1,
     "why": "The quantifier flips from universal to existential and the negation moves onto the predicate. Keeping the quantifier and negating inside is the classic error.",
     "whyAr": "المكمم بيتقلب من شامل لوجودي، والنفي بيتحرك على المحمول. إنك تسيب المكمم وتنفي جوه هي الغلطة الكلاسيكية.",
     "sec": "neg-q"
    },
    {
     "type": "mc",
     "q": "\"Every student studies mathematics\" over the domain of all people is:",
     "qAr": "«كل طالب بيدرس رياضة» على مجال كل الناس تكون:",
     "opts": [
      "∀x (S(x) ∧ M(x))",
      "∀x (S(x) → M(x))",
      "∃x (S(x) ∧ M(x))",
      "∃x (S(x) → M(x))"
     ],
     "optsAr": [
      "∀x (S(x) ∧ M(x))",
      "∀x (S(x) → M(x))",
      "∃x (S(x) ∧ M(x))",
      "∃x (S(x) → M(x))"
     ],
     "a": 1,
     "why": "\"All A are B\" needs the universal quantifier with an arrow from the category to the property. A conjunction would wrongly claim that every person is a student.",
     "whyAr": "«كل A هي B» محتاجة المكمم الشامل وسهم من التصنيف للخاصية. والعطف كان هيدّعي إن كل الناس طلبة، وده غلط.",
     "sec": "trans-q"
    },
    {
     "type": "mc",
     "q": "\"Some students study mathematics\" is:",
     "qAr": "«بعض الطلبة بيدرسوا رياضة» تكون:",
     "opts": [
      "∀x (S(x) → M(x))",
      "∃x (S(x) ∧ M(x))",
      "∃x (S(x) → M(x))",
      "∀x (S(x) ∧ M(x))"
     ],
     "optsAr": [
      "∀x (S(x) → M(x))",
      "∃x (S(x) ∧ M(x))",
      "∃x (S(x) → M(x))",
      "∀x (S(x) ∧ M(x))"
     ],
     "a": 1,
     "why": "Existence needs a witness that is both a student and a maths student, so it is a conjunction inside the existential quantifier.",
     "whyAr": "الوجود محتاج شاهد طالب ويدرس رياضة، فالعطف جوه مكمم الوجود.",
     "sec": "trans-q"
    },
    {
     "type": "mc",
     "q": "The negation of \"every student solved every sheet\" is:",
     "qAr": "نفي «كل طالب حلّ كل شيت» هو:",
     "opts": [
      "no student solved any sheet",
      "there is a student who did not solve some sheet",
      "every student did not solve some sheet",
      "some student solved every sheet"
     ],
     "optsAr": [
      "مفيش طالب حل أي شيت",
      "فيه طالب ما حلّش شيت معيّن",
      "كل طالب ما حلّش شيت معيّن",
      "فيه طالب حل كل الشيتات"
     ],
     "a": 1,
     "why": "Negating two universal quantifiers gives two existential quantifiers with the negation on the predicate, so one student and one sheet are enough.",
     "whyAr": "نفي مكممين شاملين بيدي مكممين وجوديين والنفي على المحمول، فطالب واحد وشيت واحد كفاية.",
     "sec": "neg-q"
    }
   ]
  },
  {
   "n": 3,
   "id": "l3",
   "title": "المنطق ٣ · المكممات المتداخلة والبراهين",
   "en": "Logic 3 · Nested Quantifiers and Proofs",
   "kicker": "المحاضرة ٣ · CHAPTER 1 · NESTED QUANTIFIERS + PROOFS",
   "h1": "المكممات المتداخلة وطرق البرهان",
   "sub": "مكمم جوه مكمم، وترتيبهم بيغيّر المعنى. وبعدها كل طرق البرهان اللي هتستخدمها في باقي المادة.",
   "sections": [
    {
     "id": "nested",
     "title": "المكممات المتداخلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Nested quantifiers <span class=\"g\">المكممات المتداخلة</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Nested quantifiers</span>\n  <span class=\"lead\">مكمم جوه مكمم: كل جملة رياضية فيها أكتر من متغير مبنية كده.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>nested quantifier</b> is a quantifier that lies inside the scope of another quantifier. <span class=\"mth\">∀x ∃y P(x, y)</span> has two quantifiers, so the truth of the whole statement depends on both of them, one inside the other.</p>\n  </div>\n  <div class=\"ar\"><b>المكمم المتداخل</b> مكمم جوه نطاق مكمم تاني. في <span class=\"mth\">∀x ∃y P(x, y)</span> فيه مكممين، وصحة العبارة كلها متوقفة عليهم الاتنين، واحد جوه التاني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Take the domain of people and <span class=\"mth\">L(x, y)</span> = \"x likes y\". This predicate alone is not a proposition: it has two free variables. Adding one quantifier leaves one free variable, and adding the second makes it a proposition.</p>\n  </div>\n  <div class=\"ar\">خد مجال الناس و<span class=\"mth\">L(x, y)</span> = «x بيحب y». المحمول ده لوحده مش قضية لأنه فيه متغيرين حرين. أول مكمم بيسيب متغير حر واحد، وتاني مكمم بيحوّلها قضية.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Statement</th><th>Reading</th><th>Free variables</th></tr>\n  <tr><td>L(x, y)</td><td>x likes y</td><td>x, y</td></tr>\n  <tr><td>∃y L(x, y)</td><td>there is someone whom x likes</td><td>x</td></tr>\n  <tr><td>∀x ∃y L(x, y)</td><td>everyone has someone whom they like</td><td>none</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That table is the whole idea: each quantifier removes one free variable. A statement with no free variables left is a proposition, and only then does it make sense to ask whether it is true.</p>\n  </div>\n  <div class=\"ar\">الجدول ده هو الفكرة كلها: كل مكمم بيشيل متغير حر واحد. والعبارة اللي مبقاش فيها متغيرات حرة هي قضية، وساعتها بس ينفع تسأل هي صح ولا غلط.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Evaluate a nested statement over a small domain</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let the domain be <span class=\"mth\">{1, 2, 3}</span> and <span class=\"mth\">P(x, y)</span> = \"<span class=\"mth\">x + y = 4</span>\". Decide the truth value of <span class=\"mth\">∀x ∃y P(x, y)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Read it as a loop: for every x, is there some y that makes x + y = 4?\n        <span class=\"why\">The outer quantifier is the loop; the inner one is a search inside each pass.</span>\n        <div class=\"ar\">اقراها كحلقة: لكل x، هل فيه y بيخلي x + y = 4؟ المكمم الخارجي هو الحلقة، والداخلي بحث جوه كل لفة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>x = 1 needs y = 3, x = 2 needs y = 2, x = 3 needs y = 1, and all three values are in the domain.\n        <span class=\"why\">Each x gets its own y, and a different one is allowed for each x.</span>\n        <div class=\"ar\">x = ١ محتاج y = ٣، وx = ٢ محتاج y = ٢، وx = ٣ محتاج y = ١، والتلاتة موجودين في المجال. كل x بياخد y بتاعه، ويجوز y مختلف لكل x.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Every x succeeded, so the universal statement is true.\n        <span class=\"why\">One failure would have been enough to make it false, and there is none.</span>\n        <div class=\"ar\">كل x نجح، فالعبارة الشاملة صح. وفشل واحد كان كفاية لتكذيبها، ومفيش.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">∀x ∃y P(x, y)</span> is true here. Compare it with <span class=\"mth\">∃y ∀x P(x, y)</span>, which needs one single y working for all x, and that fails here: no y satisfies all three equations at once.\n      <div class=\"ar\">الخلاصة: العبارة صح هنا. وقارنها بـ ∃y ∀x P(x, y) اللي محتاجة y واحد يشتغل مع كل x، ودي بتفشل هنا: مفيش y واحد يحقق التلات معادلات مع بعض.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "order",
     "title": "ترتيب المكممات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The order of quantifiers <span class=\"g\">ترتيب المكممات</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Nested quantifiers</span>\n  <span class=\"lead\">قلب المكممين بيغيّر المعنى تمامًا، إلا في حالة واحدة بس.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The order matters, unless all the quantifiers are universal or all are existential. Two quantifiers of the same type can be swapped freely; two of different types cannot.</p>\n  </div>\n  <div class=\"ar\">الترتيب مهم، إلا لو كل المكممات شاملة أو كلها وجودية. المكممان من نفس النوع ينفع يتبدلوا، لكن من نوعين مختلفين لأ.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">What may be swapped</span>\n  <div class=\"fx\">∀x ∀y P &nbsp;≡&nbsp; ∀y ∀x P</div>\n  <div class=\"fx\">∃x ∃y P &nbsp;≡&nbsp; ∃y ∃x P</div>\n  <div class=\"fx\">∀x ∃y P &nbsp;≢&nbsp; ∃y ∀x P</div>\n  <div class=\"legend\"><span><i>≢</i> not equivalent in general</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The classic example.</b> Domain: all people, <span class=\"mth\">L(x, y)</span> = \"x loves y\".</p>\n    <ul>\n      <li><span class=\"mth\">∀x ∃y L(x, y)</span>: everyone loves somebody. Each person may love a different person.</li>\n      <li><span class=\"mth\">∃y ∀x L(x, y)</span>: there is somebody whom everyone loves. One single person, loved by all.</li>\n    </ul>\n  </div>\n  <div class=\"ar\"><b>المثال الشهير:</b> المجال كل الناس، و<span class=\"mth\">L(x, y)</span> = «x بيحب y». الأولى: كل واحد بيحب حد، وكل واحد ممكن يحب شخص مختلف. والتانية: فيه شخص واحد الكل بيحبه. شخص واحد بس، والكل بيحبه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The second is much stronger: it needs one fixed witness for everybody. The first allows the witness to change with each x. That is what the order encodes: <b>who chooses first</b>. In <span class=\"mth\">∀x ∃y</span> the y may depend on x; in <span class=\"mth\">∃y ∀x</span> the y is chosen before any x is seen.</p>\n  </div>\n  <div class=\"ar\">التانية أقوى بكتير: محتاجة شاهد واحد ثابت للكل. الأولى بتسمح للشاهد يتغير مع كل x. والفرق اللي الترتيب بيشفّره هو <b>مين بيختار الأول</b>: في «لكل ثم يوجد» الـy ممكن يعتمد على x، وفي «يوجد ثم لكل» الـy بيتختار قبل ما نشوف أي x.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>The pair that proves the swap is invalid</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Domain: real numbers, <span class=\"mth\">P(x, y)</span> = \"<span class=\"mth\">x · y = 1</span>\". Evaluate <span class=\"mth\">∀x ∃y P(x, y)</span> and <span class=\"mth\">∃y ∀x P(x, y)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>First statement: for each x, is there a y? If x ≠ 0 take y = 1/x, and the product is 1.\n        <span class=\"why\">The choice of y is allowed to depend on x, so each x gets its own answer.</span>\n        <div class=\"ar\">الأولى: لكل x هل فيه y؟ لو x ≠ ٠ خد y = 1/x والناتج ١. اختيار y مسموح يعتمد على x.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The one gap: x = 0. No y makes 0 · y = 1, so the universal statement fails at x = 0.\n        <span class=\"why\">A single failing x is enough to falsify a universal statement, and this is it.</span>\n        <div class=\"ar\">فيه ثغرة واحدة: x = ٠. مفيش y يخلي ٠ · y = 1، فالعبارة الشاملة بتفشل عند x = ٠. وx واحد فاشل كفاية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Change the domain to the non-zero reals: now the first is true. The second still needs one fixed y with x · y = 1 for every non-zero x, and no single number does that.\n        <span class=\"why\">A fixed y cannot equal 1/x for every x, which is exactly what the swapped order demands.</span>\n        <div class=\"ar\">غيّر المجال للأعداد الحقيقية غير الصفرية: الأولى تبقى صح. لكن التانية لسه محتاجة y ثابت يحقق x · y = 1 لكل x، ومفيش رقم واحد بيعمل كده، لأن y ثابت مستحيل يساوي 1/x لكل x.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> over the non-zero reals, <span class=\"mth\">∀x ∃y P(x, y)</span> is true while <span class=\"mth\">∃y ∀x P(x, y)</span> is false. Same predicate, swapped quantifiers, opposite truth values, so the swap is not a valid equivalence.\n      <div class=\"ar\">الخلاصة: على الأعداد غير الصفرية، الأولى صح والتانية غلط. نفس المحمول، مكممان مقلوبان، وقيمتان متعاكستان، فالتبديل مش تكافؤ صحيح.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "trans-nested",
     "title": "ترجمة المتداخلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Translating nested statements <span class=\"g\">ترجمة المتداخلة</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Nested quantifiers</span>\n  <span class=\"lead\">جملة إنجليزي فيها «كل واحد عنده حد» ليها مكممان. الخطوة الصعبة هي الترتيب.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To translate, follow the English from the outermost claim inward. \"Everyone has someone to rely on\": first \"everyone\", then \"has someone\". That gives <span class=\"mth\">∀x ∃y R(x, y)</span>, where <span class=\"mth\">R(x, y)</span> is \"x relies on y\".</p>\n  </div>\n  <div class=\"ar\">للترجمة، اتبع الجملة من الادعاء الخارجي للداخل: «كل واحد» الأول، وبعدين «عنده حد». فيطلع <span class=\"mth\">∀x ∃y R(x, y)</span>، حيث <span class=\"mth\">R(x, y)</span> = «x بيعتمد على y».</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>English</th><th>Logic</th></tr>\n  <tr><td>Everyone has someone to rely on</td><td>∀x ∃y R(x, y)</td></tr>\n  <tr><td>There is someone whom everyone relies on</td><td>∃y ∀x R(x, y)</td></tr>\n  <tr><td>There is someone who relies on everybody</td><td>∃x ∀y R(x, y)</td></tr>\n  <tr><td>Everyone has someone who relies on them</td><td>∀y ∃x R(x, y)</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the four rows as four different social situations. In the second, one person is relied on by the whole group. In the third, one person relies on the whole group. They look like the same sentence reversed, and they describe opposite kinds of people.</p>\n  </div>\n  <div class=\"ar\">اقرا الأربع صفوف كأربع حالات اجتماعية مختلفة: في التانية شخص واحد الكل بيعتمد عليه، وفي التالتة شخص واحد بيعتمد على الكل. شكلهم جملة واحدة مقلوبة، وبيوصفوا نوعين متعاكسين من الناس.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Translate four ways</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Domain: all people. <span class=\"mth\">L(x, y)</span> = \"x likes y\". Translate: (a) everyone likes someone, (b) someone is liked by everyone, (c) there is someone who likes everyone, (d) everyone is liked by someone.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) <span class=\"mth\">∀x ∃y L(x, y)</span>\n        <span class=\"why\">The subject of the English sentence decides the outer quantifier: \"everyone\" comes first.</span>\n        <div class=\"ar\">(أ) «كل واحد» هو الفاعل، فبياخد المكمم الخارجي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) <span class=\"mth\">∃y ∀x L(x, y)</span>\n        <span class=\"why\">\"is liked by everyone\" makes the liked person the outer witness, and everyone is the inner loop.</span>\n        <div class=\"ar\">(ب) «محبوب من الكل» بتخلي الشخص المحبوب هو الشاهد الخارجي، والكل هو الحلقة الداخلية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(c) <span class=\"mth\">∃x ∀y L(x, y)</span>\n        <span class=\"why\">Here the outer witness is the liker, and the inner loop runs over everyone liked.</span>\n        <div class=\"ar\">(ج) هنا الشاهد الخارجي هو اللي بيحب، والحلقة الداخلية على الكل.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>(d) <span class=\"mth\">∀y ∃x L(x, y)</span>\n        <span class=\"why\">\"everyone is liked\" makes everyone the outer loop, and the liker the inner witness.</span>\n        <div class=\"ar\">(د) «الكل محبوب» بتخلي الكل هو الحلقة الخارجية، واللي بيحب هو الشاهد الداخلي.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> (a) and (b) are different claims, and so are (c) and (d). The order follows the English subject, not the order you happen to say the words.\n      <div class=\"ar\">الخلاصة: (أ) و(ب) ادعاءان مختلفان، وكذلك (ج) و(د). الترتيب بيتبع فاعل الجملة، مش ترتيب الكلام اللي انت قلته.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "neg-nested",
     "title": "نفي المتداخلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Negating nested statements <span class=\"g\">نفي المتداخلة</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Nested quantifiers</span>\n  <span class=\"lead\">كل مكمم بيتقلب، والنفي بيمشي من بره لجوه. واحدة واحدة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The rule from Lecture 2 applies to every quantifier in turn, from the outside in. Each step flips one quantifier and pushes the negation one level deeper.</p>\n  </div>\n  <div class=\"ar\">قانون المحاضرة ٢ بيتطبق على كل مكمم بالترتيب من بره لجوه. كل خطوة بتقلب مكمم واحد وبتنزل النفي مستوى أعمق.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Negating two levels</span>\n  <div class=\"fx\">¬∀x ∃y P(x, y) &nbsp;≡&nbsp; ∃x ¬∃y P(x, y) &nbsp;≡&nbsp; ∃x ∀y ¬P(x, y)</div>\n  <div class=\"legend\"><span>∀ becomes ∃, ∃ becomes ∀, the predicate gets negated</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In English: \"it is not true that everyone likes someone\" becomes \"there is a person who likes nobody\". The negation of a ∀∃ statement is an ∃∀ statement with the predicate negated. Nothing stays as it was.</p>\n  </div>\n  <div class=\"ar\">بالكلام: «مش صح إن كل واحد بيحب حد» تبقى «فيه شخص مش بيحب حد». نفي «لكل يوجد» هو «يوجد لكل» مع نفي المحمول. مفيش حاجة بتفضل زي ما هي.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Negate a real analysis statement</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Negate: <span class=\"mth\">∀ε &gt; 0, ∃n, ∀m ≥ n : |a_m − L| &lt; ε</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Flip the first quantifier: <span class=\"mth\">∃ε &gt; 0, ¬(∃n, ∀m ≥ n : |a_m − L| &lt; ε)</span>\n        <span class=\"why\">The negation enters the formula and the first quantifier changes type.</span>\n        <div class=\"ar\">اقلب المكمم الأول: النفي يدخل والمعكّم الأول يغيّر نوعه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Flip the second: <span class=\"mth\">∃ε &gt; 0, ∀n, ¬(∀m ≥ n : |a_m − L| &lt; ε)</span>\n        <span class=\"why\">Same rule, applied one level deeper.</span>\n        <div class=\"ar\">اقلب التاني بنفس القانون، مستوى أعمق.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Flip the third and negate the inequality: <span class=\"mth\">∃ε &gt; 0, ∀n, ∃m ≥ n : |a_m − L| ≥ ε</span>\n        <span class=\"why\">The negation of \"&lt;\" is \"≥\", and the quantifiers are now ∃∀∃ instead of ∀∃∀.</span>\n        <div class=\"ar\">اقلب التالت وانفي المتباينة: نفي «أصغر من» هو «أكبر من أو يساوي»، والمكممات بقت ∃∀∃ بدل ∀∃∀.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the negation of a convergence statement is a divergence statement, and the mechanical flipping is what produces it correctly. Count the quantifiers before and after: three before, three after, all flipped.\n      <div class=\"ar\">الخلاصة: نفي عبارة التقارب هي عبارة تباعد، والقلب الميكانيكي هو اللي بيطلّعها صح. عُدّ المكممات قبل وبعد: تلاتة وتلاتة، كلهم مقلوبين.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: negating only the last part</div>\n  <p dir=\"ltr\">Writing the negation as <span class=\"mth\">∀ε ∃n ∀m (… ≥ ε)</span> keeps the quantifier order unchanged and produces a different statement. Every quantifier must flip, and the count of each type must swap.</p>\n  <div class=\"ar\">لو كتبت النفي بنفس ترتيب المكممات، هتطلع عبارة مختلفة. كل مكمم لازم يتقلب، وعدد كل نوع لازم يتبدل.</div>\n</div>"
    },
    {
     "id": "exercises",
     "title": "تمارين على المكممات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Quantifier exercises <span class=\"g\">تمارين على المكممات</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Quantifier exercises</span>\n  <span class=\"lead\">تمارين المحاضرة نفسها: تحويل جمل فيها مكممات لأشكال واضحة، وتحديد الصدق.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture gives a set of statements to put into unambiguous English. The method is always the same: name the predicate, fix the domain, then read the quantifiers from the outside in, one at a time.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتدي مجموعة عبارات تحوّلها لإنجليزي واضح. الطريقة واحدة دايماً: سمّي المحمول، حدد المجال، واقرا المكممات من بره لجوه واحد واحد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Worked set.</b> Domain: all people, <span class=\"mth\">R(x, y)</span> = \"x relies on y\".</p>\n  </div>\n  <div class=\"ar\"><b>مجموعة محلولة:</b> المجال كل الناس، و<span class=\"mth\">R(x, y)</span> = «x بيعتمد على y».</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Formula</th><th>Unambiguous English</th></tr>\n  <tr><td>∀x ∃y R(x, y)</td><td>Everyone has someone to rely on</td></tr>\n  <tr><td>∃y ∀x R(x, y)</td><td>There is a poor overburdened soul whom everyone relies upon, including himself</td></tr>\n  <tr><td>∃x ∀y R(x, y)</td><td>There is a needy person who relies upon everybody, including himself</td></tr>\n  <tr><td>∀y ∃x R(x, y)</td><td>Everyone has someone who relies upon them</td></tr>\n</table></div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>From a formula to a sentence and back</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Translate to English and then negate: <span class=\"mth\">∀x ∀y (x ≠ y → ¬R(x, y))</span> where R(x, y) is \"x relies on y\".</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Inner part: if two people are different, the first does not rely on the second.\n        <span class=\"why\">Read the arrow as \"if ... then\", and keep the inequality as the hypothesis.</span>\n        <div class=\"ar\">الجزء الداخلي: لو شخصين مختلفين، الأول مش بيعتمد على التاني.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Both quantifiers are universal, so it says this for every pair: nobody relies on anybody else.\n        <span class=\"why\">Two universals over people cover every ordered pair, including the same person twice, which the inequality excludes.</span>\n        <div class=\"ar\">المكممان شاملان، فبتقول ده لكل زوج: مفيش حد بيعتمد على حد تاني. والمكممان الشاملان بيغطوا كل زوج مرتب، والناس نفسها مستبعدة بالمتباينة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Negate: <span class=\"mth\">∃x ∃y (x ≠ y ∧ R(x, y))</span>\n        <span class=\"why\">Each ∀ flips to ∃, and the negation of the implication is the conjunction of hypothesis and negated conclusion.</span>\n        <div class=\"ar\">النفي: كل «لكل» تبقى «يوجد»، ونفي الشرط عطف للفرض مع نفي النتيجة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the negation is \"there are two different people where one relies on the other\". Two flips, one negated implication, no leftover quantifier untouched.\n      <div class=\"ar\">الخلاصة: النفي هو «فيه شخصين مختلفين واحد بيعتمد على التاني». قلبين، وشرط منفي، ومفيش مكمم سايب زي ما هو.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "direct",
     "title": "البرهان المباشر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Direct proof <span class=\"g\">البرهان المباشر</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Proof</span>\n  <span class=\"lead\">أبسط طريقة برهان: افترض الفرض، واشتغل بالجبر لحد ما توصل للنتيجة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To prove <span class=\"mth\">p → q</span> directly: assume <span class=\"mth\">p</span> is true, then use definitions and algebra to reach <span class=\"mth\">q</span>. You are not asked to explain why the implication is true in general, only to walk from the assumption to the conclusion.</p>\n  </div>\n  <div class=\"ar\">لإثبات <span class=\"mth\">p → q</span> مباشرة: افترض إن p صح، واستخدم التعريفات والجبر لحد ما توصل لـ q. مش مطلوب تشرح ليه الشرط صح عمومًا، مطلوب تمشي من الافتراض للنتيجة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The steps that earn marks: <b>state the assumption</b> in symbols, <b>use a definition</b> to turn it into an equation, do the algebra, then <b>translate back</b> to the property you wanted. Definitions of even and odd are the ones you will use most: n is even means n = 2k for some integer k, and n is odd means n = 2k + 1.</p>\n  </div>\n  <div class=\"ar\">الخطوات اللي بتاخد درجة: اكتب الافتراض بالرموز، استخدم تعريف عشان تحوله لمعادلة، اعمل الجبر، وبعدين ارجع ترجم للخاصية المطلوبة. وتعريفات الزوجي والفردي أكتر حاجة هتستخدمها: الزوجي n = 2k والفردي n = 2k + 1.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Prove a statement about even and odd</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Prove: if x and y are even integers, then x·y is a multiple of 4.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Assume: x = 2a and y = 2b for some integers a and b.\n        <span class=\"why\">This is the definition of even written with symbols, and it is the only way to use the hypothesis in algebra.</span>\n        <div class=\"ar\">الافتراض: x = 2a و y = 2b لأعداد صحيحة a و b. ده تعريف الزوجي بالرموز، وهو الطريق الوحيد لاستخدام الفرض في الجبر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Multiply: x·y = (2a)(2b) = 4ab.\n        <span class=\"why\">Multiplication is commutative, so the two 2s combine into 4.</span>\n        <div class=\"ar\">نضرب: x·y = (2a)(2b) = 4ab، لأن الضرب إبدالي فالاتنين ٢ بيتجمعوا ٤.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>ab is an integer, so 4ab is 4 times an integer.\n        <span class=\"why\">The product of integers is an integer, which is what \"multiple of 4\" means.</span>\n        <div class=\"ar\">ab عدد صحيح، فـ4ab = ٤ × عدد صحيح، وده معنى «مضاعف للـ٤».</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> x·y = 4(ab), so x·y is a multiple of 4. The proof is three lines, and every line is justified by a definition or by algebra.\n      <div class=\"ar\">الخلاصة: x·y = 4(ab)، فحاصل الضرب مضاعف للـ٤. البرهان تلات سطور، وكل سطر مبرر بتعريف أو جبر.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "contrapos",
     "title": "البرهان بالعكس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Proof by contraposition <span class=\"g\">البرهان بالعكس</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Proof</span>\n  <span class=\"lead\">لما الفرض صعب تبدأ بيه، ابدأ بنفي النتيجة. الشرط ومعاكسه المضاد متكافئين.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To prove <span class=\"mth\">p → q</span> by contraposition, prove the equivalent statement <span class=\"mth\">¬q → ¬p</span> instead. You assume the conclusion is false and derive that the hypothesis is false.</p>\n  </div>\n  <div class=\"ar\">لإثبات <span class=\"mth\">p → q</span> بالعكس، اثبت المكافئ <span class=\"mth\">¬q → ¬p</span> بدلًا منه: افترض إن النتيجة غلط، واستنتج إن الفرض غلط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is legal because the two statements are logically equivalent, which you proved with a truth table in Lecture 1. The method is not a trick; it is the same proposition written the other way round.</p>\n  </div>\n  <div class=\"ar\">ده جائز لأن الجملتين متكافئتين منطقيًا، وده اتثبت بجدول الحقيقة في المحاضرة ١. الطريقة مش حيلة، هي نفس القضية مكتوبة بالاتجاه التاني.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>Prove by contraposition</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Prove: if y is even, then y + 1 is odd.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Write the contrapositive: if y + 1 is not odd, then y is not even.\n        <span class=\"why\">Not odd means even, and not even means odd, so the statement becomes: if y + 1 is even then y is odd.</span>\n        <div class=\"ar\">اكتب المعاكس المضاد: لو y + 1 مش فردي يبقى y مش زوجي. و«مش فردي» = زوجي، و«مش زوجي» = فردي، فالعبارة تبقى: لو y + 1 زوجي يبقى y فردي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Assume y + 1 = 2k for some integer k.\n        <span class=\"why\">That is the definition of even applied to y + 1.</span>\n        <div class=\"ar\">افترض y + 1 = 2k لعدد صحيح k، وده تعريف الزوجي مطبّق على y + 1.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Then y = 2k − 1 = 2(k − 1) + 1, which is odd.\n        <span class=\"why\">Writing it as 2 times an integer plus 1 is exactly the definition of odd, with the integer k − 1.</span>\n        <div class=\"ar\">يبقى y = 2k − 1 = 2(k − 1) + 1، وده فردي. الشكل ٢ × عدد صحيح + ١ هو تعريف الفردي بالظبط، والعدد هنا k − 1.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the contrapositive is proved, so the original statement is proved. Notice that we never assumed anything about y being even, which is exactly why the direct route felt awkward.\n      <div class=\"ar\">الخلاصة: المعاكس المضاد اتثبت، فالأصل اتثبت. ولاحظ إننا ما افترضناش أي حاجة عن كون y زوجي، وده سبب إن الطريق المباشر كان متعب.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: contraposition is not contradiction</div>\n  <p dir=\"ltr\">Both start by assuming something negative, but they are different methods. Contraposition proves <span class=\"mth\">¬q → ¬p</span> and stops there. Contradiction assumes <span class=\"mth\">p</span> and <span class=\"mth\">¬q</span> together and derives an impossible statement. Use the name the question asks for.</p>\n  <div class=\"ar\">الاتنين بيبدأوا بافتراض سلبي، لكنهم طريقتين مختلفتين. العكس بيثبت ¬q → ¬p ويقف. التناقض بيفترض p و¬q مع بعض ويوصل لاستحالة. استخدم الاسم اللي السؤال طالبه.</div>\n</div>"
    },
    {
     "id": "contradiction",
     "title": "البرهان بالتناقض",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Proof by contradiction <span class=\"g\">البرهان بالتناقض</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Proof</span>\n  <span class=\"lead\">افترض إن اللي عايز تثبته غلط، وامشي لحد ما توصل لحاجة مستحيلة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To prove a statement by contradiction, assume its negation and show that this assumption leads to a contradiction, such as <span class=\"mth\">r ∧ ¬r</span>. Since the negation cannot hold, the statement must be true.</p>\n  </div>\n  <div class=\"ar\">لإثبات عبارة بالتناقض، افترض نفيها وبيّن إن الافتراض ده بيوصل لتناقض زي <span class=\"mth\">r ∧ ¬r</span>. وبما إن النفي مستحيل، فالعبارة لازم تكون صح.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For an implication <span class=\"mth\">p → q</span>, the assumption is <span class=\"mth\">p ∧ ¬q</span>: the hypothesis holds and the conclusion fails. That is the negation of the implication, which you derived in Lecture 2.</p>\n  </div>\n  <div class=\"ar\">في حالة الشرط <span class=\"mth\">p → q</span> الافتراض يكون <span class=\"mth\">p ∧ ¬q</span>: الفرض متحقق والنتيجة فاشلة. وده نفي الشرط اللي طلعناه في المحاضرة ٢.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>Contradiction from the sheet</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Prove by contradiction: if t is an even integer, then t² is even. (The sheet prints the statement as \"t² is odd\"; that is one of the sheet errors and the corrected statement is the one proved here.)</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Assume the opposite: t is even and t² is not even, so t² is odd.\n        <span class=\"why\">This is the negation of the implication, written with the parity of t² made explicit.</span>\n        <div class=\"ar\">افترض العكس: t زوجي و t² مش زوجي، يعني فردي. وده نفي الشرط مع توضيح نوع t².</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>t even gives t = 2k, so t² = 4k² = 2(2k²).\n        <span class=\"why\">Squaring the definition gives a number that is twice an integer.</span>\n        <div class=\"ar\">t زوجي يعني t = 2k، فـ t² = 4k² = 2(2k²)، وده ضعف عدد صحيح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So t² is even, which contradicts the assumption that t² is odd.\n        <span class=\"why\">We derived both \"t² is even\" and \"t² is odd\", which is the contradiction the method needs.</span>\n        <div class=\"ar\">إذن t² زوجي، وده يناقض افتراض إنه فردي. طلعنا «زوجي» و«فردي» مع بعض، وده التناقض المطلوب.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the assumption fails, so the implication is true. Two things to notice: the sheet's version of this question has a wrong conclusion (t² odd is false for even t), and the proof only works with the corrected statement.\n      <div class=\"ar\">الخلاصة: الافتراض سقط، فالشرط صح. ولاحظ حاجتين: نسخة الشيت من السؤال نتيجتها غلط (t² فردي مستحيلة لو t زوجي)، والبرهان شغال بس مع الصيغة المصححة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "vacuous",
     "title": "الفارغ والتافه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Vacuous and trivial proof <span class=\"g\">البرهان الفارغ والتافه</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Proof</span>\n  <span class=\"lead\">حالتين غريبتين في الشرط، وبييجوا في الامتحان كسؤال «ليه ده برهان؟».</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>vacuous proof</b> proves <span class=\"mth\">p → q</span> by showing that <span class=\"mth\">p</span> is false. If the hypothesis can never hold, the implication is true regardless of <span class=\"mth\">q</span>, because the only false row requires <span class=\"mth\">p</span> true.</p>\n  </div>\n  <div class=\"ar\"><b>البرهان الفارغ</b> بيثبت <span class=\"mth\">p → q</span> بأنه يبيّن إن <span class=\"mth\">p</span> غلط. لو الفرض مستحيل يتحقق، الشرط يبقى صح مهما كانت q، لأن الصف الغلط الوحيد محتاج p صح.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>trivial proof</b> proves <span class=\"mth\">p → q</span> by showing that <span class=\"mth\">q</span> is true. If the conclusion always holds, the implication holds too, whatever the hypothesis.</p>\n  </div>\n  <div class=\"ar\"><b>البرهان التافه</b> بيثبت <span class=\"mth\">p → q</span> بأنه يبيّن إن <span class=\"mth\">q</span> صح. لو النتيجة متحققة دايماً، الشرط يبقى صح مهما كان الفرض.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Method</th><th>What you show</th><th>Example</th></tr>\n  <tr><td>Vacuous</td><td>the hypothesis is false</td><td>If 0 &gt; 1 then 2 = 3</td></tr>\n  <tr><td>Trivial</td><td>the conclusion is true</td><td>If n is odd then n² ≥ 0</td></tr>\n  <tr><td>Direct</td><td>assume p, derive q</td><td>even × even is a multiple of 4</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These are not jokes or loopholes. They are the honest consequence of the truth table, and they appear in real mathematics: \"for every real x, if x² &lt; 0 then x = 7\" is a true statement, proved vacuously, because no real number has a negative square.</p>\n  </div>\n  <div class=\"ar\">دي مش هزار ولا ثغرات، دي نتيجة أمينة لجدول الحقيقة، وبتظهر في رياضيات حقيقية: العبارة «لكل x حقيقي، لو x² أصغر من صفر يبقى x = 7» عبارة صحيحة، وبرهانها فارغ، لأن مفيش عدد حقيقي مربعه سالب.</div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: vacuous truth is still truth</div>\n  <p dir=\"ltr\">Students often mark a vacuously true statement as false because \"the conclusion never happens\". The conclusion does not need to happen: what matters is whether the implication can be false, and with a false hypothesis it cannot.</p>\n  <div class=\"ar\">كتير بيعلّموا العبارة الفارغة غلط لأن «النتيجة ما بتحصلش». النتيجة مش لازم تحصل، المهم هل الشرط ينفع يبقى غلط، وبفرض غلط مستحيل.</div>\n</div>"
    },
    {
     "id": "existence",
     "title": "الوجود والوحدانية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Existence and uniqueness proofs <span class=\"g\">براهين الوجود والوحدانية</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Proof</span>\n  <span class=\"lead\">«فيه» تتثبت بمثال، و«فيه واحد بس» تتثبت بمثال + استبعاد التاني.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>existence proof</b> of <span class=\"mth\">∃x P(x)</span> is a witness: produce a specific value and show it satisfies P. That is a <b>constructive</b> proof. A <b>non-constructive</b> proof shows that something must exist without producing it.</p>\n  </div>\n  <div class=\"ar\"><b>برهان الوجود</b> لـ <span class=\"mth\">∃x P(x)</span> هو شاهد: تعرض قيمة محددة وتبيّن إنها بتحقق P. وده برهان <b>بنائي</b>. أما البرهان <b>غير البنائي</b> فبيثبت إن فيه حاجة لازم تكون موجودة من غير ما يعرضها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>uniqueness proof</b> of <span class=\"mth\">∃!x P(x)</span> has two parts: existence (show a witness) and uniqueness (show that any other element with the property equals the witness).</p>\n  </div>\n  <div class=\"ar\"><b>برهان الوحدانية</b> لـ <span class=\"mth\">∃!x P(x)</span> له جزئين: الوجود (تعرض شاهد)، والوحدانية (تبيّن إن أي عنصر تاني بيحقق الخاصية لازم يساوي الشاهد).</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 9</span><h4>Prove existence and uniqueness</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Prove that there is a unique integer x such that <span class=\"mth\">3x + 6 = 0</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Existence: solve the equation. 3x = −6, so x = −2, which is an integer.\n        <span class=\"why\">Producing the value and checking the arithmetic is the whole existence part.</span>\n        <div class=\"ar\">الوجود: نحل المعادلة: 3x = −6، فيبقى x = −2، وهو عدد صحيح. إنتاج القيمة والتحقق من الحساب هو كل جزء الوجود.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Uniqueness: suppose y is an integer with 3y + 6 = 0.\n        <span class=\"why\">Uniqueness always starts with an arbitrary second candidate, never with the witness itself.</span>\n        <div class=\"ar\">الوحدانية: افترض y عدد صحيح بيحقق 3y + 6 = 0. الوحدانية بتبدأ دايماً بمرشح تاني اعتباطي، مش بالشاهد نفسه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Then 3y = −6, so y = −2 = x.\n        <span class=\"why\">Any candidate is forced to the same value, so there is no second solution.</span>\n        <div class=\"ar\">يبقى 3y = −6، فـ y = −2 = x. أي مرشح بيتفرض عليه نفس القيمة، فمفيش حل تاني.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> x = −2 exists and any other solution equals it, so the solution is unique. Missing the second part is the most common way to lose half the marks on this type of question.\n      <div class=\"ar\">الخلاصة: x = −2 موجود وأي حل تاني بيساويه، فالحل وحيد. ونسيان الجزء التاني أشهر طريقة لتضييع نص الدرجة في النوع ده من الأسئلة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Counterexamples.</b> To disprove <span class=\"mth\">∀x P(x)</span> you give one value where P fails. That is a proof, not a guess: a single counterexample is a complete disproof of a universal claim.</p>\n  </div>\n  <div class=\"ar\"><b>الأمثلة المضادة:</b> لتكذيب <span class=\"mth\">∀x P(x)</span> تدي قيمة واحدة بتفشل فيها P. وده برهان مش تخمين: مثال مضاد واحد تكذيب كامل لادعاء شامل.</div>\n</div>"
    },
    {
     "id": "strategy",
     "title": "استراتيجية البرهان",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Choosing a proof strategy <span class=\"g\">اختيار طريقة البرهان</span></h2>\n  <span class=\"en2\">Lecture 3 · Chapter 1 · Proof</span>\n  <span class=\"lead\">كل الطرق شغالة، بس فيه طريقة بتوفر وقت وطريقة بتلفّ حوالين نفسها.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Before writing anything, decide three things: <b>what is given</b>, <b>what is wanted</b>, and <b>which definitions connect them</b>. Then pick the method that makes the given easy to use.</p>\n  </div>\n  <div class=\"ar\">قبل ما تكتب أي حاجة، قرر تلات حاجات: إيه المعطى، وإيه المطلوب، وأنهي تعريفات بتربط بينهم. وبعدين اختار الطريقة اللي بتخلي المعطى سهل الاستخدام.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Situation</th><th>Best method</th><th>Why</th></tr>\n  <tr><td>The hypothesis gives you an equation to work with</td><td>Direct</td><td>Substitute and do the algebra</td></tr>\n  <tr><td>The conclusion is a negative statement</td><td>Contraposition</td><td>Negating it gives you something positive to use</td></tr>\n  <tr><td>You need to rule out a possibility</td><td>Contradiction</td><td>Assume it holds and break it</td></tr>\n  <tr><td>The hypothesis is impossible</td><td>Vacuous</td><td>Nothing else is needed</td></tr>\n  <tr><td>The claim starts with \"there exists\"</td><td>Constructive</td><td>Produce the witness</td></tr>\n  <tr><td>The claim starts with \"for all\" and looks false</td><td>Counterexample</td><td>One failure disproves it</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Working backwards</b> is the other habit worth having: look at the target and ask what would imply it. If the target is \"n² is odd\", ask what form n must have, and work towards the hypothesis from there.</p>\n  </div>\n  <div class=\"ar\"><b>الشغل بالعكس</b> عادة تانية تستحق: بص على المطلوب واسأل إيه اللي يلزمه. لو المطلوب «n² فردي»، اسأل n لازم يكون شكله إيه، وامشي من هناك ناحية الفرض.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>What a full-mark proof looks like.</b> State the method you are using, write the assumption in symbols, justify each step by a definition or a law, and finish with the exact statement that was asked for. Marks are lost for an unexplained jump far more often than for a wrong idea.</p>\n  </div>\n  <div class=\"ar\"><b>شكل البرهان الكامل:</b> اذكر الطريقة اللي بتستخدمها، اكتب الافتراض بالرموز، برّر كل خطوة بتعريف أو قانون، واختم بنص العبارة المطلوبة بالظبط. الدرجات بتضيع من القفزة غير المبررة أكتر بكتير من الفكرة الغلط.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 3 · quick review</span>\n  <span class=\"lead\">مراجعة المحاضرة: ترتيب المكممات، النفي، والطرق الخمس للبرهان في صفحة واحدة.</span>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Everything in one line each</span>\n  <div class=\"fx\">∀x ∃y P &nbsp;≢&nbsp; ∃y ∀x P</div>\n  <div class=\"fx\">¬∀x P ≡ ∃x ¬P &nbsp;·&nbsp; ¬∃x P ≡ ∀x ¬P</div>\n  <div class=\"fx\">p → q ≡ ¬q → ¬p</div>\n  <div class=\"legend\"><span><i>direct</i> assume p</span><span><i>contrapositive</i> assume ¬q</span><span><i>contradiction</i> assume p ∧ ¬q</span></div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Method</th><th>Assume</th><th>Derive</th></tr>\n  <tr><td>Direct</td><td>p</td><td>q</td></tr>\n  <tr><td>Contraposition</td><td>¬q</td><td>¬p</td></tr>\n  <tr><td>Contradiction</td><td>p ∧ ¬q</td><td>a contradiction</td></tr>\n  <tr><td>Vacuous</td><td>nothing</td><td>p is false</td></tr>\n  <tr><td>Trivial</td><td>nothing</td><td>q is true</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks here.</b></p>\n    <ol>\n      <li>Swapping <span class=\"mth\">∀x ∃y</span> with <span class=\"mth\">∃y ∀x</span> as if they were the same.</li>\n      <li>Negating a nested statement without flipping every quantifier.</li>\n      <li>Negating \"&lt;\" to \"&lt;=\" instead of \"≥\", or \"=\" to \"≠\" inconsistently.</li>\n      <li>Calling a contraposition proof a contradiction proof in the answer.</li>\n      <li>Assuming the negation of the conclusion only, and forgetting to keep the hypothesis, in a contradiction proof.</li>\n      <li>Proving existence and stopping, when uniqueness was also asked.</li>\n      <li>Disproving a universal statement with an argument instead of one counterexample.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات هنا:</b> تبديل «لكل يوجد» بـ«يوجد لكل» كأنهم واحد، نفي متداخلة من غير قلب كل مكمم، نفي «أصغر من» لـ«أصغر أو يساوي» بدل «أكبر أو يساوي»، تسمية برهان العكس تناقضًا، نسيان الفرض في برهان التناقض، الاكتفاء بالوجود لما الوحدانية مطلوبة، ومحاولة تكذيب «لكل» بكلام بدل مثال مضاد واحد.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٤: المجموعات. الرموز والعمليات والمتطابقات، وهي اللغة اللي باقي المادة كلها بتتكلم بيها.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: ترتيب المكممات، النفي، والبراهين.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Over the real numbers, the truth value of ∀n (n + 1 > n) is:",
     "qAr": "على الأعداد الحقيقية، قيمة ∀n (n + 1 > n):",
     "opts": [
      "True",
      "False"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 0,
     "why": "Subtracting n from both sides gives 1 > 0, which holds for every real n, so no counterexample exists.",
     "whyAr": "بطرح n من الطرفين يبقى ١ > ٠، وده صح لكل n حقيقي، فمفيش مثال مضاد.",
     "sec": "exercises"
    },
    {
     "type": "mc",
     "q": "Over the real numbers, the truth value of ∃x (x = x + 7) is:",
     "qAr": "على الأعداد الحقيقية، قيمة ∃x (x = x + 7):",
     "opts": [
      "True",
      "False"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 1,
     "why": "The equation simplifies to 0 = 7, which is impossible, so no real x satisfies it.",
     "whyAr": "المعادلة بتتبسط لـ ٠ = ٧ وهي مستحيلة، فمفيش x حقيقي يحققها.",
     "sec": "exercises"
    },
    {
     "type": "mc",
     "q": "Over the integers, the truth value of ∃n (4n = 3n) is:",
     "qAr": "على الأعداد الصحيحة، قيمة ∃n (4n = 3n):",
     "opts": [
      "True",
      "False"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 0,
     "why": "n = 0 satisfies it, and 0 is an integer, so a witness exists. One witness is enough for an existential statement.",
     "whyAr": "n = ٠ بيحققها، والصفر عدد صحيح، فالشاهد موجود. وشاهد واحد كفاية لعبارة وجودية.",
     "sec": "exercises"
    },
    {
     "type": "mc",
     "q": "∀x ∃y P(x, y) means:",
     "qAr": "∀x ∃y P(x, y) معناها:",
     "opts": [
      "There is one y that works for every x",
      "For every x there is some y, possibly different for each x",
      "For every y there is some x",
      "There is no x with any y"
     ],
     "optsAr": [
      "فيه y واحد يشتغل مع كل x",
      "لكل x فيه y، وممكن يختلف لكل x",
      "لكل y فيه x",
      "مفيش x مع أي y"
     ],
     "a": 1,
     "why": "The outer quantifier runs over x, and the inner one searches for a y inside each x. The y may depend on the x chosen.",
     "whyAr": "المكمم الخارجي بيلف على x، والداخلي بيدور على y جوه كل x. والـy ممكن يعتمد على الـx المختار.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "∃y ∀x P(x, y) means:",
     "qAr": "∃y ∀x P(x, y) معناها:",
     "opts": [
      "Each x has its own y",
      "One single y works for every x",
      "Every y works for some x",
      "No y works for any x"
     ],
     "optsAr": [
      "كل x ليه y بتاعه",
      "فيه y واحد يشتغل مع كل x",
      "كل y بيشتغل مع بعض x",
      "مفيش y بيشتغل مع أي x"
     ],
     "a": 1,
     "why": "The witness y is chosen before any x is seen, so it must be a single fixed value that satisfies the predicate for all x.",
     "whyAr": "الشاهد y بيتختار قبل ما نشوف أي x، فلازم يكون قيمة واحدة ثابتة بتحقق المحمول لكل x.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "With domain the non-zero reals and P(x, y): x·y = 1, which of these is true?",
     "qAr": "المجال أعداد حقيقية غير صفرية و P(x, y): x·y = 1، أنهي واحدة صح؟",
     "opts": [
      "∀x ∃y P(x, y)",
      "∃y ∀x P(x, y)",
      "both",
      "neither"
     ],
     "optsAr": [
      "∀x ∃y P(x, y)",
      "∃y ∀x P(x, y)",
      "الاتنين",
      "ولا واحدة"
     ],
     "a": 0,
     "why": "For each x the value y = 1/x works, but no single fixed y satisfies x·y = 1 for every x, so only the first holds.",
     "whyAr": "لكل x القيمة y = 1/x بتشتغل، لكن مفيش y ثابت يحقق المعادلة لكل x، فالأولى بس صح.",
     "sec": "order"
    },
    {
     "type": "mc",
     "q": "The negation of ∀x ∃y P(x, y) is:",
     "qAr": "نفي ∀x ∃y P(x, y) هو:",
     "opts": [
      "∃x ∀y ¬P(x, y)",
      "∀x ∃y ¬P(x, y)",
      "∃x ∃y ¬P(x, y)",
      "∀x ∀y ¬P(x, y)"
     ],
     "optsAr": [
      "∃x ∀y ¬P(x, y)",
      "∀x ∃y ¬P(x, y)",
      "∃x ∃y ¬P(x, y)",
      "∀x ∀y ¬P(x, y)"
     ],
     "a": 0,
     "why": "Each quantifier flips and the negation lands on the predicate: ∀ becomes ∃, ∃ becomes ∀, P becomes ¬P.",
     "whyAr": "كل مكمم بيتقلب والنفي بيقع على المحمول: «لكل» تبقى «يوجد»، و«يوجد» تبقى «لكل»، وP تبقى ¬P.",
     "sec": "neg-nested"
    },
    {
     "type": "mc",
     "q": "The negation of ∃x ∀y P(x, y) is:",
     "qAr": "نفي ∃x ∀y P(x, y) هو:",
     "opts": [
      "∀x ∃y ¬P(x, y)",
      "∃x ∀y ¬P(x, y)",
      "∀x ∀y ¬P(x, y)",
      "∃x ∃y ¬P(x, y)"
     ],
     "optsAr": [
      "∀x ∃y ¬P(x, y)",
      "∃x ∀y ¬P(x, y)",
      "∀x ∀y ¬P(x, y)",
      "∃x ∃y ¬P(x, y)"
     ],
     "a": 0,
     "why": "The existential becomes universal, the universal becomes existential, and the predicate is negated, keeping the order of the levels.",
     "whyAr": "الوجودي يبقى شامل، والشامل يبقى وجودي، والمحمول يتنفي، مع الحفاظ على ترتيب المستويات.",
     "sec": "neg-nested"
    },
    {
     "type": "mc",
     "q": "To prove p → q directly, you assume:",
     "qAr": "لإثبات p → q مباشرة، بتفترض:",
     "opts": [
      "¬p",
      "p",
      "¬q",
      "p and ¬q"
     ],
     "optsAr": [
      "¬p",
      "p",
      "¬q",
      "p و ¬q"
     ],
     "a": 1,
     "why": "A direct proof starts from the hypothesis p and derives q using definitions and algebra.",
     "whyAr": "البرهان المباشر بيبدأ من الفرض p ويستنتج q بالتعريفات والجبر.",
     "sec": "direct"
    },
    {
     "type": "mc",
     "q": "To prove p → q by contraposition, you assume:",
     "qAr": "لإثبات p → q بالعكس، بتفترض:",
     "opts": [
      "p",
      "¬p",
      "¬q",
      "p and ¬q"
     ],
     "optsAr": [
      "p",
      "¬p",
      "¬q",
      "p و ¬q"
     ],
     "a": 2,
     "why": "Contraposition proves the equivalent statement ¬q → ¬p, so it starts from the negated conclusion.",
     "whyAr": "العكس بيثبت المكافئ ¬q → ¬p، فبيبدأ من نفي النتيجة.",
     "sec": "contrapos"
    },
    {
     "type": "mc",
     "q": "To prove p → q by contradiction, you assume:",
     "qAr": "لإثبات p → q بالتناقض، بتفترض:",
     "opts": [
      "¬q only",
      "p only",
      "p and ¬q",
      "¬p and q"
     ],
     "optsAr": [
      "¬q بس",
      "p بس",
      "p و ¬q",
      "¬p و q"
     ],
     "a": 2,
     "why": "The negation of the implication is p ∧ ¬q, so a contradiction proof assumes both parts and derives an impossibility.",
     "whyAr": "نفي الشرط هو p ∧ ¬q، فبرهان التناقض بيفترض الجزئين ويوصل لاستحالة.",
     "sec": "contradiction"
    },
    {
     "type": "mc",
     "q": "A vacuous proof of p → q works by showing that:",
     "qAr": "البرهان الفارغ لـ p → q بيشتغل بأنه يبيّن إن:",
     "opts": [
      "q is true",
      "p is false",
      "p and q are both true",
      "q is false"
     ],
     "optsAr": [
      "q صح",
      "p غلط",
      "p و q الاتنين صح",
      "q غلط"
     ],
     "a": 1,
     "why": "If the hypothesis can never hold, the implication can never be false, so it is true regardless of the conclusion.",
     "whyAr": "لو الفرض مستحيل يتحقق، الشرط مستحيل يبقى غلط، فيبقى صح مهما كانت النتيجة.",
     "sec": "vacuous"
    },
    {
     "type": "mc",
     "q": "A trivial proof of p → q works by showing that:",
     "qAr": "البرهان التافه لـ p → q بيشتغل بأنه يبيّن إن:",
     "opts": [
      "p is false",
      "q is true",
      "q is false",
      "the implication is false"
     ],
     "optsAr": [
      "p غلط",
      "q صح",
      "q غلط",
      "الشرط غلط"
     ],
     "a": 1,
     "why": "If the conclusion always holds, the implication holds for any hypothesis, because the only false row needs a false conclusion.",
     "whyAr": "لو النتيجة متحققة دايماً، الشرط يبقى صح لأي فرض، لأن الصف الغلط الوحيد محتاج نتيجة غلط.",
     "sec": "vacuous"
    },
    {
     "type": "mc",
     "q": "To disprove ∀x P(x) you need:",
     "qAr": "لتكذيب ∀x P(x) محتاج:",
     "opts": [
      "one counterexample",
      "a proof that P is false for every x",
      "a proof that P is true for one x",
      "an argument in words"
     ],
     "optsAr": [
      "مثال مضاد واحد",
      "إثبات إن P غلط لكل x",
      "إثبات إن P صح لواحد",
      "كلام بالوصف"
     ],
     "a": 0,
     "why": "A universal statement claims every element satisfies P, so a single element that fails is a complete disproof.",
     "whyAr": "العبارة الشاملة بتدّعي إن كل عنصر بيحقق P، فعنصر واحد بيفشل تكذيب كامل.",
     "sec": "strategy"
    },
    {
     "type": "mc",
     "q": "\"If t is an even integer, then t² is odd\" is:",
     "qAr": "«لو t عدد صحيح زوجي يبقى t² فردي» تكون:",
     "opts": [
      "true",
      "false",
      "vacuously true",
      "a tautology"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "صح بشكل فارغ",
      "توتولوجي"
     ],
     "a": 1,
     "why": "The square of an even number is even, so the statement is false and cannot be proved. This is one of the course sheet errors: the conclusion should be t² is even.",
     "whyAr": "مربع الزوجي زوجي، فالعبارة غلط ومستحيل تتثبت. وده واحد من أخطاء الشيت: النتيجة الصح إن t² زوجي.",
     "sec": "strategy"
    },
    {
     "type": "mc",
     "q": "To prove that a solution of 3x + 6 = 0 is unique, the second part of the proof must:",
     "qAr": "لإثبات إن حل 3x + 6 = 0 وحيد، الجزء التاني من البرهان لازم:",
     "opts": [
      "solve the equation again",
      "suppose y is another solution and show y equals the first",
      "show the equation has no solution",
      "check two different values"
     ],
     "optsAr": [
      "يحل المعادلة تاني",
      "يفترض y حل تاني ويبيّن إنه يساوي الأول",
      "يبيّن إن المعادلة ملهاش حل",
      "يجرب قيمتين مختلفتين"
     ],
     "a": 1,
     "why": "Uniqueness is proved by taking an arbitrary second candidate and forcing it to be the same value, not by testing examples.",
     "whyAr": "الوحدانية تتثبت بأخذ مرشح تاني اعتباطي وفرض إنه نفس القيمة، مش بتجربة أمثلة.",
     "sec": "existence"
    },
    {
     "type": "mc",
     "q": "\"There is someone whom everyone relies on\" is written as:",
     "qAr": "«فيه شخص الكل بيعتمد عليه» تتكتب:",
     "opts": [
      "∀x ∃y R(x, y)",
      "∃y ∀x R(x, y)",
      "∃x ∀y R(x, y)",
      "∀y ∃x R(x, y)"
     ],
     "optsAr": [
      "∀x ∃y R(x, y)",
      "∃y ∀x R(x, y)",
      "∃x ∀y R(x, y)",
      "∀y ∃x R(x, y)"
     ],
     "a": 1,
     "why": "The relied-upon person is the outer witness, and everyone is the inner loop, so it is ∃y ∀x.",
     "whyAr": "الشخص اللي الكل بيعتمد عليه هو الشاهد الخارجي، والكل هو الحلقة الداخلية، فتبقى ∃y ∀x.",
     "sec": "trans-nested"
    },
    {
     "type": "mc",
     "q": "\"Everyone has someone to rely on\" is written as:",
     "qAr": "«كل واحد عنده حد يعتمد عليه» تتكتب:",
     "opts": [
      "∀x ∃y R(x, y)",
      "∃y ∀x R(x, y)",
      "∃x ∀y R(x, y)",
      "∀x ∀y R(x, y)"
     ],
     "optsAr": [
      "∀x ∃y R(x, y)",
      "∃y ∀x R(x, y)",
      "∃x ∀y R(x, y)",
      "∀x ∀y R(x, y)"
     ],
     "a": 0,
     "why": "Everyone is the outer loop and the relied-upon person is the inner witness, so each person may rely on a different one.",
     "whyAr": "الكل هو الحلقة الخارجية، والشخص المعتمد عليه هو الشاهد الداخلي، فكل واحد ممكن يعتمد على شخص مختلف.",
     "sec": "trans-nested"
    },
    {
     "type": "mc",
     "q": "In ∀x P(x, y), which variable is free?",
     "qAr": "في ∀x P(x, y)، أنهي متغير حر؟",
     "opts": [
      "x only",
      "y only",
      "both",
      "neither"
     ],
     "optsAr": [
      "x بس",
      "y بس",
      "الاتنين",
      "ولا واحد"
     ],
     "a": 1,
     "why": "The quantifier ∀x binds x, and y is outside its scope, so y stays free and the formula is still a predicate.",
     "whyAr": "المكمم ∀x بيقيد x، والـy بره نطاقه، فتفضل حرة والصيغة تفضل محمول.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "Which of these is a valid way to prove ∃x P(x)?",
     "qAr": "أنهي طريقة صحيحة لإثبات ∃x P(x)؟",
     "opts": [
      "show P is false for one x",
      "produce one value a with P(a) true",
      "show P is true for every x",
      "assume the opposite and stop"
     ],
     "optsAr": [
      "تبيّن إن P غلط لواحد",
      "تعرض قيمة a بحيث P(a) صح",
      "تبيّن إن P صح لكل x",
      "تفترض العكس وتقف"
     ],
     "a": 1,
     "why": "An existential statement is proved by a witness, so producing one value that satisfies P is enough.",
     "whyAr": "العبارة الوجودية تتثبت بشاهد، فعرض قيمة واحدة بتحقق P كفاية.",
     "sec": "existence"
    }
   ]
  },
  {
   "n": 4,
   "id": "l4",
   "title": "المجموعات",
   "en": "Sets",
   "kicker": "المحاضرة ٤ · CHAPTER 2 · SET THEORY",
   "h1": "نظرية المجموعات",
   "sub": "من تعريف المجموعة والرموز، للعمليات ومتطابقاتها، وتمثيلها بالبتات اللي بيوصّلنا للكمبيوتر.",
   "sections": [
    {
     "id": "what",
     "title": "تعريف المجموعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What a set is <span class=\"g\">تعريف المجموعة</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">المجموعة هي الأساس اللي كل حاجة في المادة بتتبني عليه، من العلاقات للجرافات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>set</b> is an unordered collection of zero or more distinct objects. The objects are called <b>elements</b> or <b>members</b> of the set. \"Unordered\" and \"distinct\" are both load bearing.</p>\n  </div>\n  <div class=\"ar\"><b>المجموعة</b> تجميعة غير مرتبة من صفر أو أكتر من العناصر المختلفة. والعناصر بتسمى <b>elements</b> أو <b>members</b>. وكلمتين «غير مرتبة» و«مختلفة» كل واحدة ليها وزنها في التعريف.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Unordered</b> means the order you write the elements in does not matter: <span class=\"mth\">{a, b, c} = {c, a, b}</span>. <b>Distinct</b> means repetition adds nothing: <span class=\"mth\">{a, a, b} = {a, b}</span>.</p>\n  </div>\n  <div class=\"ar\"><b>غير مرتبة</b> يعني ترتيب الكتابة مش مهم: <span class=\"mth\">{a, b, c} = {c, a, b}</span>. و<b>مختلفة</b> يعني التكرار ما بيضيفش: <span class=\"mth\">{a, a, b} = {a, b}</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We write <span class=\"mth\">a ∈ S</span> when a is an element of S, and <span class=\"mth\">a ∉ S</span> when it is not. A set can contain other sets as elements, so <span class=\"mth\">{a, {b, c}}</span> is a set with two elements: the object a and the set {b, c}.</p>\n  </div>\n  <div class=\"ar\">بنكتب <span class=\"mth\">a ∈ S</span> لما a تكون عنصر في S، و<span class=\"mth\">a ∉ S</span> لما تكون مش عنصر. والمجموعة ممكن تحتوي مجموعات تانية كعناصر، فـ<span class=\"mth\">{a, {b, c}}</span> مجموعة فيها عنصرين: الكائن a والمجموعة {b, c}.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The empty set <span class=\"mth\">∅</span> has no elements. It is not the same as <span class=\"mth\">{∅}</span>, which has one element: the empty set itself. That difference is a favourite exam question.</p>\n  </div>\n  <div class=\"ar\">المجموعة الفارغة <span class=\"mth\">∅</span> ملهاش عناصر. وهي مش زي <span class=\"mth\">{∅}</span> اللي فيها عنصر واحد: المجموعة الفارغة نفسها. والفرق ده سؤال محبوب في الامتحان.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Expression</th><th>Number of elements</th></tr>\n  <tr><td>∅</td><td>0</td></tr>\n  <tr><td>{∅}</td><td>1</td></tr>\n  <tr><td>{a, {a}}</td><td>2</td></tr>\n  <tr><td>{∅, {∅}}</td><td>2</td></tr>\n</table></div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Count the elements</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">How many elements does <span class=\"mth\">A = {a, b, c, {a, b}}</span> have, and is <span class=\"mth\">{a, b} ∈ A</span>?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>List the top-level elements separated by commas: a, b, c, {a, b}.\n        <span class=\"why\">Counting is done at the outermost level only, and an inner set counts as one object.</span>\n        <div class=\"ar\">نعد العناصر في المستوى الخارجي بس: a, b, c, {a, b}. والمجموعة الداخلية تُعد كائن واحد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So there are four elements.\n        <span class=\"why\">a and b are elements, and {a, b} is a different element of its own.</span>\n        <div class=\"ar\">فالمجموعة فيها أربع عناصر: a وb عنصرين، و{a, b} عنصر تالت مختلف.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Yes, <span class=\"mth\">{a, b} ∈ A</span>, because it is written as an element of A.\n        <span class=\"why\">Membership asks whether the object appears at the top level, not whether its contents do.</span>\n        <div class=\"ar\">أيوه {a, b} عنصر في A، لأنها مكتوبة كعنصر. العضوية بتسأل هل الكائن موجود في المستوى الخارجي، مش هل محتواه موجود.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> |A| = 4, and <span class=\"mth\">{a, b} ∈ A</span> while <span class=\"mth\">{a} ∉ A</span>. Watch the braces: they change the answer.\n      <div class=\"ar\">الخلاصة: عدد العناصر ٤، و{a, b} عنصر في A بينما {a} مش عنصر. خد بالك من الأقواس، هي اللي بتغير الإجابة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "notation",
     "title": "الرموز وطرق الكتابة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Ways of writing a set <span class=\"g\">طرق كتابة المجموعة</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">طريقتين للكتابة: تسرد العناصر، أو تصف الشرط اللي بيحددها.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>roster method</b> lists the elements inside braces: <span class=\"mth\">S = {2, 3, 5, 7, 11, 13}</span>. It is clear when the set is small, and impossible when the set is large or infinite.</p>\n  </div>\n  <div class=\"ar\"><b>طريقة السرد</b> بتكتب العناصر بين أقواس: <span class=\"mth\">S = {2, 3, 5, 7, 11, 13}</span>. واضحة لما المجموعة صغيرة، ومستحيلة لما تكون كبيرة أو غير منتهية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>set-builder notation</b> describes the elements by a rule: <span class=\"mth\">{x | P(x)}</span> is the set of all x such that P(x) is true. For example <span class=\"mth\">{x ∈ ℤ | 0 &lt; x &lt; 5} = {1, 2, 3, 4}</span>.</p>\n  </div>\n  <div class=\"ar\"><b>طريقة الصياغة</b> بتوصف العناصر بقاعدة: <span class=\"mth\">{x | P(x)}</span> هي مجموعة كل x اللي P(x) صح عندها. مثلًا <span class=\"mth\">{x ∈ ℤ | 0 &lt; x &lt; 5} = {1, 2, 3, 4}</span>.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Reading set-builder notation</span>\n  <div class=\"fx\">{ x ∈ D &nbsp;|&nbsp; P(x) }</div>\n  <div class=\"legend\"><span><i>x</i> the element</span><span><i>D</i> where it comes from</span><span><i>P(x)</i> the condition it must satisfy</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The part after the bar is a <b>predicate</b>, exactly the idea from Lecture 2. That is why set-builder notation needs the domain written first: without it, the same condition describes different sets.</p>\n  </div>\n  <div class=\"ar\">الجزء اللي بعد الشرطة <b>محمول</b>، ونفس فكرة المحاضرة ٢. وعشان كده لازم تكتب المجال الأول، لأنه من غيره نفس الشرط بيوصف مجموعات مختلفة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Convert between the two forms</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Write <span class=\"mth\">A = {x ∈ ℤ | x² &lt; 10}</span> in roster form, and write <span class=\"mth\">B = {−3, −1, 1, 3}</span> in set-builder form.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>For A, test the integers whose square is under 10: 0, ±1, ±2, ±3 work and ±4 does not.\n        <span class=\"why\">The condition x² &lt; 10 bounds how far you need to look, which is why the set is finite even though ℤ is infinite.</span>\n        <div class=\"ar\">لـ A نجرّب الأعداد الصحيحة اللي مربعها أقل من ١٠: ٠ و±١ و±٢ و±٣ تنفع، و±٤ لأ. الشرط بيحدد مدى البحث، وعشان كده المجموعة منتهية مع إن ℤ غير منتهية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So <span class=\"mth\">A = {−3, −2, −1, 0, 1, 2, 3}</span>\n        <span class=\"why\">Roster form lists every element, including 0, which is easy to forget.</span>\n        <div class=\"ar\">إذن A = {−3, −2, −1, 0, 1, 2, 3}، ومتنساش الصفر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>For B, the elements are the odd integers with absolute value less than 4.\n        <span class=\"why\">Look for the shared property, not just the list: all four are odd and small in magnitude.</span>\n        <div class=\"ar\">لـ B العناصر أعداد فردية قيمتها المطلقة أقل من ٤. دوّر على الخاصية المشتركة مش على القايمة بس.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div><span class=\"mth\">B = {x ∈ ℤ | x is odd and |x| &lt; 4}</span>\n        <span class=\"why\">The domain and the predicate together must produce exactly the four elements and nothing else.</span>\n        <div class=\"ar\">B = {x ∈ ℤ | x فردي و|x| &lt; 4}، والمجال مع المحمول لازم يطلعوا الأربع عناصر وبس.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the two forms describe the same sets; the roster is concrete and the builder is general. Any set-builder answer must state its domain, or it is incomplete.\n      <div class=\"ar\">الخلاصة: الصيغتين بيوصفوا نفس المجموعة، السرد ملموس والصياغة عامة. وأي إجابة بصيغة الصياغة لازم تذكر مجالها وإلا تبقى ناقصة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "common",
     "title": "المجموعات المشهورة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Well-known sets <span class=\"g\">المجموعات المشهورة</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">رموز هتستخدمها في كل محاضرة جاية، ولازم تعرف كل واحد فيهم بالظبط.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Symbol</th><th>Name</th><th>Elements</th></tr>\n  <tr><td>ℕ</td><td>Natural numbers</td><td>0, 1, 2, 3, …</td></tr>\n  <tr><td>ℤ</td><td>Integers</td><td>…, −2, −1, 0, 1, 2, …</td></tr>\n  <tr><td>ℤ⁺</td><td>Positive integers</td><td>1, 2, 3, …</td></tr>\n  <tr><td>ℚ</td><td>Rationals</td><td>p/q with q ≠ 0</td></tr>\n  <tr><td>ℝ</td><td>Reals</td><td>all points on the line</td></tr>\n  <tr><td>ℂ</td><td>Complex numbers</td><td>a + bi</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These are nested: every natural number is an integer, every integer is rational, and every rational is real. So <span class=\"mth\">ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ ⊆ ℂ</span>.</p>\n  </div>\n  <div class=\"ar\">المجموعات دي متداخلة: كل عدد طبيعي صحيح، وكل صحيح نسبي، وكل نسبي حقيقي. فبالتالي ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ ⊆ ℂ.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Intervals</b> are sets of reals written with brackets: <span class=\"mth\">[a, b]</span> includes both ends, <span class=\"mth\">(a, b)</span> excludes both, and <span class=\"mth\">[a, b)</span> includes a and excludes b. An interval is a set, so all the operations in this lecture apply to it.</p>\n  </div>\n  <div class=\"ar\"><b>الفترات</b> مجموعات من الأعداد الحقيقية بتتكتب بأقواس: <span class=\"mth\">[a, b]</span> بتحتوي الطرفين، و<span class=\"mth\">(a, b)</span> بتستبعدهم، و<span class=\"mth\">[a, b)</span> بتحتوي a وتستبعد b. والفترة مجموعة، فكل العمليات في المحاضرة دي بتنطبق عليها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two more sets appear constantly: the <b>empty set</b> <span class=\"mth\">∅</span>, and the set of all <b>n-bit strings</b>, which has <span class=\"mth\">2ⁿ</span> elements because each of the n positions is either 0 or 1.</p>\n  </div>\n  <div class=\"ar\">وفيه مجموعتين بيظهروا دايماً: <b>الفارغة</b> <span class=\"mth\">∅</span>، ومجموعة كل <b>سلاسل البتات</b> بطول n، وعددها <span class=\"mth\">2ⁿ</span> لأن كل خانة إما ٠ أو ١.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The set of n-bit strings is the bridge to computing: <span class=\"mth\">{0, 1}³ = {000, 001, 010, 011, 100, 101, 110, 111}</span>, which is exactly the set of all 3-bit patterns a machine can hold.</p>\n  </div>\n  <div class=\"ar\">مجموعة سلاسل البتات هي الكوبري للحاسبات: <span class=\"mth\">{0, 1}³</span> فيها التمانية أنماط كلها، وهي بالظبط كل الأنماط اللي الجهاز يقدر يخزنها في ٣ بتات.</div>\n</div>"
    },
    {
     "id": "equality",
     "title": "المساواة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Set equality <span class=\"g\">المساواة</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">مجموعتين متساويتين لما كل واحدة جوه التانية. مش لما شكلهم زي بعض.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two sets are <b>equal</b> if and only if they contain exactly the same elements. Order and repetition are irrelevant, so <span class=\"mth\">{1, 2, 3} = {3, 2, 1} = {1, 1, 2, 3}</span>.</p>\n  </div>\n  <div class=\"ar\">المجموعتين <b>متساويتين</b> لو وفقط لو كانوا فيهم نفس العناصر بالظبط. الترتيب والتكرار مالهمش دخل، فـ<span class=\"mth\">{1, 2, 3} = {3, 2, 1} = {1, 1, 2, 3}</span>.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The formal test</span>\n  <div class=\"fx\">A = B &nbsp;⇔&nbsp; (A ⊆ B) and (B ⊆ A)</div>\n  <div class=\"legend\"><span>to prove equality, prove both containments</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That formula is the method used for every set equality proof in this course: take an arbitrary element of A and show it is in B, then take an arbitrary element of B and show it is in A.</p>\n  </div>\n  <div class=\"ar\">الصيغة دي هي الطريقة المستخدمة في كل برهان مساواة في المادة: خد عنصر اعتباطي من A وبيّن إنه في B، وبعدين العكس.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Equal is not the same as equivalent. Two sets are equal when they have exactly the same elements, so {a, b} = {b, a}. Two sets are equivalent when they have the same number of elements but different ones, so {1, 2} and {a, b} are equivalent and not equal. {a, b} and {(a, b)} are not equivalent either: the first has two elements, the second has one, an ordered pair.</b> <span class=\"mth\">{a, b}</span> and <span class=\"mth\">{(a, b)}</span> are different objects: the first has two elements, the second has one element, which is an ordered pair. The brackets decide the meaning.</p>\n  </div>\n  <div class=\"ar\"><b>المساواة مش زي التكافؤ.</b> <span class=\"mth\">{a, b}</span> و<span class=\"mth\">{(a, b)}</span> كائنين مختلفين: الأولى فيها عنصرين، والتانية فيها عنصر واحد هو زوج مرتب. الأقواس هي اللي بتحدد المعنى.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Are these sets equal?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Are <span class=\"mth\">A = {x ∈ ℤ | x² = 4}</span> and <span class=\"mth\">B = {−2, 2}</span> equal?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Solve the condition in A: x² = 4 gives x = 2 or x = −2, and both are integers.\n        <span class=\"why\">The domain is ℤ, and both solutions belong to it, so both are kept.</span>\n        <div class=\"ar\">نحل شرط A: x² = 4 بيدي ٢ أو −٢، والاتنين أعداد صحيحة، فالاتنين محتفظ بيهم.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So A = {−2, 2}.\n        <span class=\"why\">Writing A in roster form makes the comparison direct instead of guessing from the description.</span>\n        <div class=\"ar\">إذن A = {−2, 2}، وكتابتها بالسرد بتخلي المقارنة مباشرة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>A and B have the same two elements, so A = B.\n        <span class=\"why\">Equality needs the same elements, and order does not matter, so {−2, 2} equals {2, −2}.</span>\n        <div class=\"ar\">المجموعتين فيهم نفس العنصرين، فمتساويتين. والترتيب مش مهم.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> A = B. Notice the working: turn the description into a list first, then compare. Comparing a description with a list directly is how mistakes happen.\n      <div class=\"ar\">الخلاصة: المجموعتين متساويتين. ولاحظ الشغل: حوّل الوصف لقايمة الأول، وبعدين قارن. المقارنة المباشرة بين وصف وقايمة هي مصدر الغلط.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "subset",
     "title": "المجموعة الجزئية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Subsets <span class=\"g\">المجموعة الجزئية</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">⊆ و⊂ مش نفس الرمز، والفرق بينهم بييجي في سؤال صح/غلط.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">A ⊆ B</span> means every element of A is also an element of B. <span class=\"mth\">A ⊂ B</span> means A ⊆ B and A ≠ B, so B has at least one element that A does not.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">A ⊆ B</span> معناها كل عنصر في A موجود في B. و<span class=\"mth\">A ⊂ B</span> معناها A ⊆ B و A ≠ B، يعني B فيها عنصر واحد على الأقل مش في A.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Fact</th><th>Why</th></tr>\n  <tr><td>∅ ⊆ A for every A</td><td>The empty set has no element that could fail to be in A</td></tr>\n  <tr><td>A ⊆ A for every A</td><td>Every element of A is trivially in A</td></tr>\n  <tr><td>A ⊂ B does not imply B ⊂ A</td><td>Proper containment has a direction</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The empty set is a subset of every set, and it is a subset of itself, but it is not an element of every set. That is the difference between <span class=\"mth\">∅ ⊆ A</span> and <span class=\"mth\">∅ ∈ A</span>, and it is tested constantly.</p>\n  </div>\n  <div class=\"ar\">المجموعة الفارغة جزئية من أي مجموعة، وجزئية من نفسها، لكنها مش عنصر في كل مجموعة. وده الفرق بين <span class=\"mth\">∅ ⊆ A</span> و<span class=\"mth\">∅ ∈ A</span>، وبيتسأل عليه باستمرار.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Decide each relation</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">A = {1, 2, 3}</span>. Decide: (a) <span class=\"mth\">{1, 2} ⊆ A</span>, (b) <span class=\"mth\">{1, 2} ∈ A</span>, (c) <span class=\"mth\">A ⊂ A</span>, (d) <span class=\"mth\">∅ ⊆ A</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) True: both 1 and 2 are elements of A.\n        <span class=\"why\">Subset asks about the contents of the left set, element by element.</span>\n        <div class=\"ar\">(أ) صح: ١ و٢ الاتنين في A. الجزئية بتسأل عن محتوى المجموعة الشمال عنصر عنصر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) False: the set {1, 2} is not listed as an element of A.\n        <span class=\"why\">A contains the numbers 1, 2, 3, not the set {1, 2}.</span>\n        <div class=\"ar\">(ب) غلط: المجموعة {1, 2} مش مكتوبة كعنصر في A. A فيها الأرقام ١ و٢ و٣، مش المجموعة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(c) False: A ⊆ A is true, but ⊂ requires a strict difference.\n        <span class=\"why\">A set is never a proper subset of itself, because the two are equal.</span>\n        <div class=\"ar\">(ج) غلط: A ⊆ A صح، لكن ⊂ بتطلب اختلاف حقيقي، والمجموعة مش جزئية صحيحة من نفسها.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>(d) True: the empty set is a subset of every set.\n        <span class=\"why\">There is no element in ∅ that could fail the test.</span>\n        <div class=\"ar\">(د) صح: الفارغة جزئية من أي مجموعة، لأنه مفيش عنصر فيها ممكن يفشل الاختبار.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> (a) T, (b) F, (c) F, (d) T. The pair (a) and (b) is the distinction to remember: being inside a set is not the same as being one of its elements.\n      <div class=\"ar\">الخلاصة: (أ) صح، (ب) غلط، (ج) غلط، (د) صح. والزوج (أ) و(ب) هو الفرق اللي لازم تفتكره: تكون جوه المجموعة مش زي تكون عنصر فيها.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "power",
     "title": "مجموعة القوى",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The power set <span class=\"g\">مجموعة القوى</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">مجموعة كل المجموعات الجزئية. عددها 2ⁿ، والسؤال عليها بيتكرر كتير.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>power set</b> of A, written <span class=\"mth\">P(A)</span>, is the set of all subsets of A. If A has n elements, then P(A) has <span class=\"mth\">2ⁿ</span> elements, because each element is either included or not.</p>\n  </div>\n  <div class=\"ar\"><b>مجموعة القوى</b> لـ A، ورمزها <span class=\"mth\">P(A)</span>، هي مجموعة كل المجموعات الجزئية من A. لو A فيها n عنصر، فـ P(A) فيها <span class=\"mth\">2ⁿ</span> عنصر، لأن كل عنصر إما داخل أو بره.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>List a power set completely</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find <span class=\"mth\">P({a, b, c})</span> and count its elements.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Start with the subsets of size 0: <span class=\"mth\">∅</span>\n        <span class=\"why\">Always start with the empty set, because it is the subset people forget.</span>\n        <div class=\"ar\">ابدأ بالمجموعة الجزئية بحجم صفر: ∅. دايماً ابدأ بيها لأنها أكتر واحدة بتتنسي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Size 1: {a}, {b}, {c}. Size 2: {a, b}, {a, c}, {b, c}. Size 3: {a, b, c}.\n        <span class=\"why\">Grouping by size guarantees no subset is missed and none is repeated.</span>\n        <div class=\"ar\">حجم ١: تلاتة، وحجم ٢: تلاتة، وحجم ٣: واحدة. التجميع بالحجم بيضمن مفيش ناقص ولا مكرر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Total 1 + 3 + 3 + 1 = 8 = 2³.\n        <span class=\"why\">The count matches the formula, which is a useful check on the listing.</span>\n        <div class=\"ar\">المجموع ٨ = 2³، والعدد بيطابق القانون، وده تشييك مفيد على السرد.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">P({a, b, c}) = {∅, {a}, {b}, {c}, {a, b}, {a, c}, {b, c}, {a, b, c}}</span> with 8 elements. Note that <span class=\"mth\">∅ ∈ P(A)</span> and <span class=\"mth\">A ∈ P(A)</span> always.\n      <div class=\"ar\">الخلاصة: مجموعة القوى فيها ٨ عناصر. ولاحظ إن ∅ و A دايماً عنصرين في P(A).</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"flag\">\n  <div class=\"ft\">The trap: 2ⁿ counts subsets, not elements</div>\n  <p dir=\"ltr\">A set with 4 elements has 16 subsets, not 16 elements. And a set with 3 elements has 8 subsets, so its power set has 8 elements, which makes <span class=\"mth\">P(P(A))</span> have <span class=\"mth\">2⁸ = 256</span> elements. Read what the question asks for.</p>\n  <div class=\"ar\">مجموعة فيها ٤ عناصر ليها ١٦ مجموعة جزئية، مش ١٦ عنصر. ومجموعة فيها ٣ عناصر ليها ٨ مجموعات جزئية، فمجموعة القوى بتاعتها فيها ٨ عناصر، ومجموعة القوى بتاعة دي فيها ٢٥٦. اقرا السؤال بيطلب إيه.</div>\n</div>"
    },
    {
     "id": "cardinality",
     "title": "حجم المجموعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Cardinality <span class=\"g\">حجم المجموعة</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">عدد العناصر، والفرق بينه وبين عدد المجموعات الجزئية.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>cardinality</b> of a finite set A, written <span class=\"mth\">|A|</span>, is the number of distinct elements in it. Repetition does not increase cardinality: <span class=\"mth\">|{a, a, b}| = 2</span>.</p>\n  </div>\n  <div class=\"ar\"><b>حجم المجموعة</b> المنتهية A، ورمزه <span class=\"mth\">|A|</span>، هو عدد العناصر المختلفة فيها. والتكرار ما بيزيدش الحجم: <span class=\"mth\">|{a, a, b}| = 2</span>.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Set</th><th>|A|</th><th>|P(A)|</th></tr>\n  <tr><td>∅</td><td>0</td><td>1</td></tr>\n  <tr><td>{a}</td><td>1</td><td>2</td></tr>\n  <tr><td>{a, b}</td><td>2</td><td>4</td></tr>\n  <tr><td>{a, b, c, d}</td><td>4</td><td>16</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Note the first row: the empty set has cardinality 0, yet its power set has one element, because <span class=\"mth\">P(∅) = {∅}</span>. That single row answers a whole family of true/false questions.</p>\n  </div>\n  <div class=\"ar\">بص على الصف الأول: الفارغة حجمها ٠، ومجموعة القوى بتاعتها فيها عنصر واحد، لأن <span class=\"mth\">P(∅) = {∅}</span>. والصف الواحد ده بيجاوب عيلة كاملة من أسئلة صح/غلط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For infinite sets cardinality needs a different idea, which is why the lecture sticks to finite sets and counting arguments. The counting formulas you will use: subsets of an n-element set, subsets containing a fixed element, and subsets avoiding a fixed element.</p>\n  </div>\n  <div class=\"ar\">للمجموعات غير المنتهية الحجم محتاج فكرة تانية، وعشان كده المحاضرة بتلتزم بالمنتهية وحجج العد. والقوانين اللي هتستخدمها: عدد المجموعات الجزئية لمجموعة فيها n عنصر، واللي بتحتوي عنصر معيّن، واللي بتستبعده.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Count subsets with a condition</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">If <span class=\"mth\">A = {1, 2, 3, 4}</span>, how many subsets of A contain the element 2 but not 3?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Element 2 is forced in, element 3 is forced out.\n        <span class=\"why\">Those two decisions are already made, so they add no choices.</span>\n        <div class=\"ar\">العنصر ٢ مفروض داخل، و٣ مفروض بره. القرارين محسومين، فمش بيضيفوا اختيارات.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The remaining free elements are 1 and 4, and each is either in or out.\n        <span class=\"why\">Only the free elements contribute factors of 2 to the count.</span>\n        <div class=\"ar\">العناصر الحرة الباقية ١ و٤، وكل واحد إما داخل أو بره، فكل واحد بيضيف عامل ٢.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So the number is <span class=\"mth\">2² = 4</span>.\n        <span class=\"why\">Two free elements give four combinations, and the forced ones stay fixed.</span>\n        <div class=\"ar\">فالعدد 2² = ٤، لأن عنصرين حرين بيدّوا ٤ احتمالات، والمفروضين ثابتين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 4 subsets: {2}, {1, 2}, {2, 4}, {1, 2, 4}. The method generalises: count the free elements, then use 2 to their power.\n      <div class=\"ar\">الخلاصة: ٤ مجموعات جزئية: {2} و{1, 2} و{2, 4} و{1, 2, 4}. والطريقة عامة: عد العناصر الحرة وارفع ٢ لأسها.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "cartesian",
     "title": "الضرب الديكارتي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Cartesian product <span class=\"g\">الضرب الديكارتي</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.1 Sets</span>\n  <span class=\"lead\">الزوج المرتب هو اللي بيخلي الترتيب مهم، وهو أساس العلاقات في المحاضرة ٧.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>ordered pair</b> <span class=\"mth\">(a, b)</span> has a first and a second coordinate, and order matters: <span class=\"mth\">(a, b) ≠ (b, a)</span> unless a = b. Compare that with the set <span class=\"mth\">{a, b}</span>, where order does not matter.</p>\n  </div>\n  <div class=\"ar\"><b>الزوج المرتب</b> <span class=\"mth\">(a, b)</span> له إحداثي أول وتاني، والترتيب مهم: <span class=\"mth\">(a, b) ≠ (b, a)</span> إلا لو a = b. وقارن ده بالمجموعة <span class=\"mth\">{a, b}</span> اللي الترتيب فيها مش مهم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>Cartesian product</b> <span class=\"mth\">A × B</span> is the set of all ordered pairs with the first element from A and the second from B: <span class=\"mth\">A × B = {(a, b) | a ∈ A and b ∈ B}</span>.</p>\n  </div>\n  <div class=\"ar\"><b>الضرب الديكارتي</b> <span class=\"mth\">A × B</span> هو مجموعة كل الأزواج المرتبة اللي عنصرها الأول من A والتاني من B.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Size of a product</span>\n  <div class=\"fx\">|A × B| = |A| · |B|</div>\n  <div class=\"legend\"><span>each of the |A| choices pairs with each of the |B| choices</span></div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>Build a product and compare with its reverse</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">A = {1, 2}</span> and <span class=\"mth\">B = {x, y, z}</span>. Find <span class=\"mth\">A × B</span> and <span class=\"mth\">B × A</span>, and say whether they are equal.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Fix the first element of A and run through B: (1, x), (1, y), (1, z).\n        <span class=\"why\">Systematic pairing guarantees you list every combination exactly once.</span>\n        <div class=\"ar\">ثبّت أول عنصر من A ولف على B: (1, x) و(1, y) و(1, z). الترتيب المنظم بيضمن كل تركيبة مرة واحدة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Then the second element of A: (2, x), (2, y), (2, z). So |A × B| = 6.\n        <span class=\"why\">Two choices times three choices gives six pairs, matching the formula.</span>\n        <div class=\"ar\">بعدين العنصر التاني: (2, x) و(2, y) و(2, z). فالحجم ٦ = ٢ × ٣.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">B × A</span> = (x, 1), (x, 2), (y, 1), (y, 2), (z, 1), (z, 2).\n        <span class=\"why\">The first coordinate now comes from B, so the pairs are different objects.</span>\n        <div class=\"ar\">B × A فيها (x, 1) و(x, 2) وهكذا، لأن الإحداثي الأول بقى من B، فالأزواج كائنات مختلفة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>The two sets are not equal, though they have the same size.\n        <span class=\"why\">(1, x) is not the same object as (x, 1), so the elements differ even when the counts agree.</span>\n        <div class=\"ar\">المجموعتين مش متساويتين مع إن الحجم واحد، لأن (1, x) مش نفس (x, 1).</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">A × B ≠ B × A</span> in general. Both have 6 elements, and equal size never implies equal sets.\n      <div class=\"ar\">الخلاصة: الضرب الديكارتي مش إبدالي عمومًا. الاتنين فيهم ٦ عناصر، وتساوي الحجم ما بيعنيش تساوي المجموعتين.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "universal",
     "title": "الشاملة والمتممة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Universal set and complement <span class=\"g\">الشاملة والمتممة</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.2 Set operations</span>\n  <span class=\"lead\">المتممة ملهاش معنى من غير المجموعة الشاملة. حدد الشاملة الأول.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>universal set</b> U is the set of everything under discussion. It is fixed by the problem, not by mathematics: for one question U may be the integers, for another the students in a class.</p>\n  </div>\n  <div class=\"ar\"><b>المجموعة الشاملة</b> U هي كل الحاجات اللي بنتكلم عنها في المسألة. وهي بتتحدد بالسؤال مش بالرياضيات: في سؤال تكون الأعداد الصحيحة، وفي تاني طلبة الفصل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>complement</b> of A, written <span class=\"mth\">Ā</span> or <span class=\"mth\">A'</span>, is everything in U that is not in A: <span class=\"mth\">Ā = {x ∈ U | x ∉ A}</span>.</p>\n  </div>\n  <div class=\"ar\"><b>المتممة</b> لـ A، ورمزها <span class=\"mth\">Ā</span> أو <span class=\"mth\">A'</span>، هي كل اللي في U ومش في A.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Statement</th><th>Value</th></tr>\n  <tr><td>A ∪ Ā</td><td>U</td></tr>\n  <tr><td>A ∩ Ā</td><td>∅</td></tr>\n  <tr><td>double complement (Ā)̄</td><td>A</td></tr>\n  <tr><td>∅̄</td><td>U</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The complement is the operation that makes De Morgan's laws appear again, now for sets: <span class=\"mth\">(A ∪ B)̄ = Ā ∩ B̄</span> and <span class=\"mth\">(A ∩ B)̄ = Ā ∪ B̄</span>. Same law, different objects.</p>\n  </div>\n  <div class=\"ar\">المتممة هي العملية اللي بترجّع قوانين ديمورجان تاني، بس على المجموعات: متممة الاتحاد = تقاطع المتممتين، ومتممة التقاطع = اتحاد المتممتين. نفس القانون، كائنات مختلفة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>Complement depends on U</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">A = {1, 2, 3}</span>. Find Ā when (a) <span class=\"mth\">U = {1, 2, 3, 4, 5}</span> and (b) <span class=\"mth\">U = ℤ</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) Everything in U that is not in A: {4, 5}.\n        <span class=\"why\">The complement is computed by scanning U, not by inventing elements.</span>\n        <div class=\"ar\">(أ) كل اللي في U ومش في A: {4, 5}. المتممة بتتحسب بمسح U، مش باختراع عناصر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) With U = ℤ, Ā is every integer except 1, 2, 3: {…, −2, −1, 0, 4, 5, …}.\n        <span class=\"why\">Same set A, different universe, so a completely different complement.</span>\n        <div class=\"ar\">(ب) بـ U = ℤ، المتممة كل الأعداد الصحيحة ما عدا ١ و٢ و٣. نفس A، وشاملة مختلفة، فمتممة مختلفة تمامًا.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Both answers are correct for their own U, so the answer must state which U it used.\n        <span class=\"why\">An answer without the universal set is incomplete, exactly like a quantified statement without a domain.</span>\n        <div class=\"ar\">الإجابتين صح بالنسبة للـU بتاعتهم، فلازم تذكر الشاملة اللي استخدمتها. والإجابة من غير الشاملة ناقصة، زي عبارة مكممة من غير مجال.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the complement is relative. State U before you compute Ā, in sets exactly as you state the domain before evaluating a quantifier.\n      <div class=\"ar\">الخلاصة: المتممة نسبية. حدد U قبل ما تحسب Ā، زي ما بتحدد المجال قبل ما تقيّم مكمم.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "venn",
     "title": "مخططات فِن",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Venn diagrams <span class=\"g\">مخططات فِن</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.2 Set operations</span>\n  <span class=\"lead\">رسمة بتوضّح العلاقة في نظرة، لكنها مش برهان.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>Venn diagram</b> draws the universal set as a rectangle and the sets as circles inside it. Overlap means shared elements, and the region outside a circle but inside the rectangle is its complement.</p>\n  </div>\n  <div class=\"ar\"><b>مخطط فِن</b> بيرسم المجموعة الشاملة مستطيل والمجموعات دواير جواه. التقاطع معناه عناصر مشتركة، والمنطقة اللي بره الدايرة وجوه المستطيل هي المتممة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two circles that do not overlap are <b>disjoint</b>: their intersection is empty. Two circles where one sits entirely inside the other show a subset relation. A circle touching the rectangle's edge is just a drawing choice and means nothing.</p>\n  </div>\n  <div class=\"ar\">دایرتين مش متقاطعتين <b>منفصلتين</b>: تقاطعهما فاضي. ولما دايرة جوه التانية كاملة، دي علاقة جزئية. أما دايرة ملامسة لحرف المستطيل فدي مجرد اختيار في الرسم وملهاش معنى.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>What a diagram can and cannot do.</b> It is excellent for seeing a relation and for remembering a law. It is not a proof: a drawing shows one arrangement of circles, while a proof must cover every possible set.</p>\n  </div>\n  <div class=\"ar\"><b>الرسمة تنفع في إيه ومتنفعش في إيه:</b> ممتازة لرؤية العلاقة وتذكّر القانون، لكنها مش برهان: الرسمة بتوضّح ترتيب واحد للدواير، والبرهان لازم يغطي كل المجموعات الممكنة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 9</span><h4>Shade the symmetric difference</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Describe the region for <span class=\"mth\">(A − B) ∪ (B − A)</span> in a Venn diagram.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div><span class=\"mth\">A − B</span> is the part of A outside B.\n        <span class=\"why\">Difference removes the overlap, so the shared region is excluded.</span>\n        <div class=\"ar\">A − B هو جزء A اللي بره B، لأن الفرق بيشيل التقاطع.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">B − A</span> is the part of B outside A.\n        <span class=\"why\">Same operation with the roles swapped.</span>\n        <div class=\"ar\">B − A هو جزء B اللي بره A، نفس العملية بالعكس.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Their union is both lune-shaped regions and not the overlap.\n        <span class=\"why\">The union of the two differences covers everything that is in exactly one of the sets.</span>\n        <div class=\"ar\">اتحادهما هو المنطقتين الهلاليتين ومن غير التقاطع. فالاتحاد بيغطي كل حاجة في واحدة بالظبط من المجموعتين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> that shaded region is the <b>symmetric difference</b> <span class=\"mth\">A ⊕ B</span>: elements in exactly one of the two sets. It is the set version of exclusive or from Lecture 1.\n      <div class=\"ar\">الخلاصة: المنطقة دي هي <b>الفرق المتماثل</b> A ⊕ B: العناصر اللي في واحدة بالظبط من المجموعتين. وهي نسخة المجموعات من الفصل الحصري في المحاضرة ١.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "union",
     "title": "الاتحاد والتقاطع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Union and intersection <span class=\"g\">الاتحاد والتقاطع</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.2 Set operations</span>\n  <span class=\"lead\">الاتحاد بيجمع، والتقاطع بياخد المشترك. والاتنين بيشبهوا ∨ و∧.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">A ∪ B = {x | x ∈ A or x ∈ B}</span>: everything in at least one of them. <span class=\"mth\">A ∩ B = {x | x ∈ A and x ∈ B}</span>: everything in both.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">A ∪ B</span> كل اللي في واحدة منهم على الأقل، و<span class=\"mth\">A ∩ B</span> كل اللي في الاتنين مع بعض.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Counting rule for two sets</span>\n  <div class=\"fx\">|A ∪ B| = |A| + |B| − |A ∩ B|</div>\n  <div class=\"legend\"><span>subtract the overlap, because it was counted twice</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That formula is the inclusion-exclusion rule. Adding the two sizes counts the shared elements twice, so the intersection is subtracted once to repair the count.</p>\n  </div>\n  <div class=\"ar\">القانون ده اسمه inclusion-exclusion: جمع الحجمين بيعد العناصر المشتركة مرتين، فبنطرح التقاطع مرة لتصحيح العد.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 10</span><h4>A two-set counting problem</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">In a class of 40 students, 25 study mathematics, 18 study physics, and 10 study both. How many study neither?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Use the rule: <span class=\"mth\">|M ∪ P| = 25 + 18 − 10 = 33</span>\n        <span class=\"why\">The overlap is subtracted because those students were counted in both groups.</span>\n        <div class=\"ar\">نستخدم القانون: ٢٥ + ١٨ − ١٠ = ٣٣، لأن أصحاب التقاطع اتحسبوا مرتين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So 33 students study at least one of the two.\n        <span class=\"why\">The union is exactly the group that studies mathematics or physics.</span>\n        <div class=\"ar\">إذن ٣٣ طالب بيدرسوا واحدة على الأقل من المادتين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Neither = 40 − 33 = 7.\n        <span class=\"why\">The complement of the union inside the class is what is left.</span>\n        <div class=\"ar\">ولا واحدة = ٤٠ − ٣٣ = ٧، ومتممة الاتحاد جوه الفصل هي الباقي.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 7 students study neither. Sketch the two circles before computing: the four regions are mathematics only, physics only, both, neither, and their sizes must add to 40.\n      <div class=\"ar\">الخلاصة: ٧ طلبة مش بيدرسوا ولا واحدة. ارسم الدایرتين قبل الحساب: المناطق أربع، ومجموعهم لازم يساوي ٤٠.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two special cases worth naming: if <span class=\"mth\">A ∩ B = ∅</span> the sets are <b>disjoint</b>, and then <span class=\"mth\">|A ∪ B| = |A| + |B|</span>. If one set is inside the other, the union is the larger one and the intersection is the smaller one.</p>\n  </div>\n  <div class=\"ar\">حالتين خاصتين: لو التقاطع فاضي فالمجموعتين <b>منفصلتين</b>، والحجم بيبقى مجموع الحجمين. ولو واحدة جوه التانية، فالاتحاد هو الأكبر والتقاطع هو الأصغر.</div>\n</div>"
    },
    {
     "id": "difference",
     "title": "الفرق والفرق المتماثل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Difference and symmetric difference <span class=\"g\">الفرق والفرق المتماثل</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.2 Set operations</span>\n  <span class=\"lead\">الفرق ليه اتجاه، والفرق المتماثل ملوش اتجاه. متخلطهمش.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">A − B = {x | x ∈ A and x ∉ B}</span>: elements of A that are not in B. The difference is <b>not symmetric</b>: <span class=\"mth\">A − B</span> and <span class=\"mth\">B − A</span> are different sets in general.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">A − B</span> عناصر A اللي مش في B. والفرق <b>مش متماثل</b>: A − B و B − A مجموعتين مختلفتين عمومًا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>symmetric difference</b> <span class=\"mth\">A ⊕ B = (A − B) ∪ (B − A)</span> takes both directions: elements in exactly one of the two sets. This one <b>is</b> symmetric: <span class=\"mth\">A ⊕ B = B ⊕ A</span>.</p>\n  </div>\n  <div class=\"ar\"><b>الفرق المتماثل</b> <span class=\"mth\">A ⊕ B</span> بياخد الاتجاهين: العناصر اللي في واحدة بالظبط. وده <b>متماثل</b>: A ⊕ B = B ⊕ A.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Operation</th><th>Contains</th><th>Symmetric?</th></tr>\n  <tr><td>A − B</td><td>A only</td><td>No</td></tr>\n  <tr><td>A ∪ B</td><td>in A or B or both</td><td>Yes</td></tr>\n  <tr><td>A ∩ B</td><td>in A and B</td><td>Yes</td></tr>\n  <tr><td>A ⊕ B</td><td>in exactly one</td><td>Yes</td></tr>\n</table></div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 11</span><h4>Compute all four operations</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">A = {1, 2, 3, 4}</span> and <span class=\"mth\">B = {3, 4, 5}</span>. Find <span class=\"mth\">A − B</span>, <span class=\"mth\">B − A</span>, <span class=\"mth\">A ∩ B</span> and <span class=\"mth\">A ⊕ B</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Intersection first, because the other answers depend on it: <span class=\"mth\">A ∩ B = {3, 4}</span>\n        <span class=\"why\">Both differences remove the overlap, so knowing it makes the rest mechanical.</span>\n        <div class=\"ar\">التقاطع الأول لأن باقي الإجابات بتعتمد عليه: {3, 4}. والفرقين بيشيلوا التقاطع، فمعرفته بتخلي الباقي ميكانيكي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">A − B = {1, 2}</span> and <span class=\"mth\">B − A = {5}</span>\n        <span class=\"why\">Each difference keeps only the elements that belong to the first set and not the second.</span>\n        <div class=\"ar\">A − B = {1, 2} و B − A = {5}، كل فرق بياخد عناصر المجموعة الأولى اللي مش في التانية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">A ⊕ B = {1, 2} ∪ {5} = {1, 2, 5}</span>\n        <span class=\"why\">The symmetric difference is the union of the two one-sided differences.</span>\n        <div class=\"ar\">الفرق المتماثل اتحاد الفرقين الأحاديين = {1, 2, 5}.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> A − B = {1, 2}, B − A = {5}, A ∩ B = {3, 4}, A ⊕ B = {1, 2, 5}. A quick check: the three pieces A − B, B − A and A ∩ B are disjoint and their union is A ∪ B.\n      <div class=\"ar\">الخلاصة: الفرقين والتقاطع والفرق المتماثل زي ما فوق. وتشييك سريع: الأجزاء التلاتة (A − B) و(B − A) و(A ∩ B) منفصلة واتحادهم هو A ∪ B.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "identities",
     "title": "متطابقات المجموعات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Set identities <span class=\"g\">متطابقات المجموعات</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.2 Set operations</span>\n  <span class=\"lead\">نفس جدول قوانين المنطق، بس بـ∪ و∩ والمتممة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Set identities are the logical equivalences in disguise: <span class=\"mth\">∪</span> behaves like <span class=\"mth\">∨</span>, <span class=\"mth\">∩</span> like <span class=\"mth\">∧</span>, and the complement like negation.</p>\n  </div>\n  <div class=\"ar\">متطابقات المجموعات هي نفس تكافؤات المنطق متنكرة: الاتحاد بيعمل زي «أو»، والتقاطع زي «و»، والمتممة زي النفي.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Law</th><th>Set form</th></tr>\n  <tr><td>Identity</td><td>A ∪ ∅ = A &nbsp;·&nbsp; A ∩ U = A</td></tr>\n  <tr><td>Domination</td><td>A ∪ U = U &nbsp;·&nbsp; A ∩ ∅ = ∅</td></tr>\n  <tr><td>Idempotent</td><td>A ∪ A = A &nbsp;·&nbsp; A ∩ A = A</td></tr>\n  <tr><td>Commutative</td><td>A ∪ B = B ∪ A &nbsp;·&nbsp; A ∩ B = B ∩ A</td></tr>\n  <tr><td>Associative</td><td>(A ∪ B) ∪ C = A ∪ (B ∪ C)</td></tr>\n  <tr><td>Distributive</td><td>A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)</td></tr>\n  <tr><td>De Morgan</td><td>(A ∪ B)̄ = Ā ∩ B̄ &nbsp;·&nbsp; (A ∩ B)̄ = Ā ∪ B̄</td></tr>\n  <tr><td>Absorption</td><td>A ∪ (A ∩ B) = A &nbsp;·&nbsp; A ∩ (A ∪ B) = A</td></tr>\n  <tr><td>Complement</td><td>A ∪ Ā = U &nbsp;·&nbsp; A ∩ Ā = ∅</td></tr>\n</table></div>\n\n<div class=\"flag\">\n  <div class=\"ft\">تصحيح مكتوب في التطبيق: عدد قوانين الجبر على المجموعات</div>\n  <p dir=\"ltr\">The sheet section headed \"Algebraic Laws on Sets\" counts the laws as 8 and the key follows it. The table the course prints has <b>9 rows</b>, and the basic groups are <b>7</b>, not 8. The count is corrected here instead of copied, so the app does not teach a wrong number.</p>\n  <div class=\"ar\">في الشيت قسم اسمه «Algebraic Laws on Sets» بيعتبر القوانين ٨ والمفتاح بيمشي على كده. الجدول اللي المادة مطبوعة فيه فيه <b>٩ صفوف</b>، والمجموعات الأساسية <b>٧</b> مش ٨. العدد مصحح هنا بدل ما يتنسخ، عشان التطبيق ما يعلّمش رقم غلط.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 12</span><h4>Prove an identity with laws</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Prove that <span class=\"mth\">A ∪ (A ∩ B) = A</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Rewrite the intersection as a product of a universal set: <span class=\"mth\">A ∩ B = A ∩ B</span>, and <span class=\"mth\">A = A ∩ U</span>.\n        <span class=\"why\">The identity law lets you introduce U without changing the set, which is what makes factoring possible.</span>\n        <div class=\"ar\">نستخدم قانون المحايدة: A = A ∩ U، وده اللي بيسمح بالتحليل.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">A ∪ (A ∩ B) = (A ∩ U) ∪ (A ∩ B)</span>\n        <span class=\"why\">Substituting an equal set keeps the expression equal.</span>\n        <div class=\"ar\">استبدال مجموعة مساوية بيحافظ على المساواة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Distribute: <span class=\"mth\">A ∩ (U ∪ B) = A ∩ U = A</span>\n        <span class=\"why\">U ∪ B = U by domination, then A ∩ U = A by identity.</span>\n        <div class=\"ar\">التوزيع: A ∩ (U ∪ B)، و U ∪ B = U بالمهيمنة، و A ∩ U = A بالمحايدة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the absorption law is proved. Naming each law at each step is what makes the proof checkable, exactly as in the logical equivalences.\n      <div class=\"ar\">الخلاصة: قانون الامتصاص اتثبت. وتسمية القانون في كل خطوة هي اللي بتخلي البرهان قابل للمراجعة، زي ما عملنا في التكافؤات المنطقية.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "bitrep",
     "title": "تمثيل المجموعات بالبتات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Sets as bit strings <span class=\"g\">تمثيل المجموعات بالبتات</span></h2>\n  <span class=\"en2\">Lecture 4 · Chapter 2 · 2.2 Set operations</span>\n  <span class=\"lead\">الطريقة اللي بيخزّن بيها الكمبيوتر المجموعات فعليًا، وبتخلي العمليات عمليات بتات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Fix the universal set and list its elements in an order. Then a subset is a bit string of the same length: bit i is 1 if element i is in the subset, and 0 if it is not.</p>\n  </div>\n  <div class=\"ar\">ثبّت المجموعة الشاملة ورتّب عناصرها. بعد كده أي مجموعة جزئية تبقى سلسلة بتات بنفس الطول: البت رقم i يساوي ١ لو العنصر موجود و٠ لو مش موجود.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The payoff is that set operations become bit operations, which the processor does in one instruction: union is bitwise OR, intersection is bitwise AND, and complement is bitwise NOT.</p>\n  </div>\n  <div class=\"ar\">المكسب إن عمليات المجموعات بقت عمليات بتات، والمعالج بينفذها في تعليمة واحدة: الاتحاد OR، والتقاطع AND، والمتممة NOT.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Set operation</th><th>Bit operation</th></tr>\n  <tr><td>A ∪ B</td><td>A OR B</td></tr>\n  <tr><td>A ∩ B</td><td>A AND B</td></tr>\n  <tr><td>Ā</td><td>NOT A</td></tr>\n  <tr><td>A ⊕ B</td><td>A XOR B</td></tr>\n</table></div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 13</span><h4>Do set algebra with bits</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">U = {1, 2, 3, 4, 5}</span>, <span class=\"mth\">A = {1, 3, 5}</span> and <span class=\"mth\">B = {2, 3}</span>. Find <span class=\"mth\">A ∪ B</span>, <span class=\"mth\">A ∩ B</span> and <span class=\"mth\">Ā</span> using bit strings.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Write the strings in the order 1, 2, 3, 4, 5: A = 10101 and B = 01100.\n        <span class=\"why\">The order must be fixed once for all sets, or the strings are meaningless.</span>\n        <div class=\"ar\">نكتب السلاسل بترتيب ١، ٢، ٣، ٤، ٥: A = 10101 و B = 01100. والترتيب لازم يتثبت لكل المجموعات وإلا السلاسل تبقى بلا معنى.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>A OR B = 11101, so A ∪ B = {1, 2, 3, 5}.\n        <span class=\"why\">OR puts a 1 wherever either string has a 1.</span>\n        <div class=\"ar\">A OR B = 11101، فالاتحاد {1, 2, 3, 5}، لأن OR بتحط ١ في أي خانة فيها ١.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>A AND B = 00100, so A ∩ B = {3}.\n        <span class=\"why\">AND keeps a 1 only where both strings have a 1, and only position 3 qualifies.</span>\n        <div class=\"ar\">A AND B = 00100، فالتقاطع {3}، لأن AND بتحتفظ بالـ١ بس لما الاتنين ١.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>NOT A = 01010, so Ā = {2, 4}.\n        <span class=\"why\">NOT flips every bit, which is exactly the complement inside U.</span>\n        <div class=\"ar\">NOT A = 01010، فالمتممة {2, 4}، لأن NOT بتقلب كل بت، وده بالظبط المتممة جوه U.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the three operations match exactly. This is why a computer can store a set of up to 64 elements in one integer and test membership with a single bit check.\n      <div class=\"ar\">الخلاصة: العمليات التلاتة متطابقة. وعشان كده الكمبيوتر يقدر يخزن مجموعة لحد ٦٤ عنصر في عدد صحيح واحد ويختبر العضوية بفحص بت واحد.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٥</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 4 · quick review</span>\n  <span class=\"lead\">مراجعة المجموعات: الرموز، العمليات، والقوانين اللي بيتسأل عليها.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Symbol</th><th>Means</th></tr>\n  <tr><td>∈ / ∉</td><td>is / is not an element</td></tr>\n  <tr><td>⊆ / ⊂</td><td>subset / proper subset</td></tr>\n  <tr><td>∪ / ∩</td><td>union / intersection</td></tr>\n  <tr><td>− / ⊕</td><td>difference / symmetric difference</td></tr>\n  <tr><td>Ā</td><td>complement in U</td></tr>\n  <tr><td>|A| / P(A)</td><td>cardinality / power set</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks here.</b></p>\n    <ol>\n      <li>Confusing <span class=\"mth\">∈</span> with <span class=\"mth\">⊆</span>: an element is not a subset.</li>\n      <li>Forgetting that <span class=\"mth\">∅ ⊆ A</span> is always true, while <span class=\"mth\">∅ ∈ A</span> is usually false.</li>\n      <li>Counting the elements of <span class=\"mth\">P(A)</span> as |A| instead of <span class=\"mth\">2^|A|</span>.</li>\n      <li>Writing a complement without stating the universal set.</li>\n      <li>Assuming <span class=\"mth\">A − B = B − A</span>.</li>\n      <li>Forgetting to subtract the intersection in a counting problem.</li>\n      <li>Proving a set identity with a diagram only, when a law-by-law proof is asked.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات هنا:</b> الخبط بين ∈ و⊆، نسيان إن ∅ جزئية من أي مجموعة بينما عضويتها نادرة، عد عناصر مجموعة القوى بـ|A| بدل 2^|A|، كتابة متممة من غير شاملة، افتراض إن الفرق إبدالي، نسيان طرح التقاطع في مسائل العد، والاكتفاء بالرسمة لما المطلوب برهان بالقوانين.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٥: الدوال والمتتابعات والمصفوفات. العلاقة بين مجموعتين، والأنواع الخاصة (واحد-لواحد، شامل، تقابل)، وبعدها المتتابعات والمصفوفات.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: رموز المجموعات، العمليات، القوى، والعد.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The set {x : x is an integer neither positive nor negative} is:",
     "qAr": "المجموعة {x : x عدد صحيح لا موجب ولا سالب} تكون:",
     "opts": [
      "Empty",
      "Non-empty",
      "Finite",
      "Non-empty and finite"
     ],
     "optsAr": [
      "فاضية",
      "غير فاضية",
      "منتهية",
      "غير فاضية ومنتهية"
     ],
     "a": 3,
     "why": "The only integer that is neither positive nor negative is 0, so the set is {0}: it has one element, so it is non-empty and finite.",
     "whyAr": "العدد الصحيح الوحيد اللي مش موجب ولا سالب هو الصفر، فالمجموعة {0}: فيها عنصر واحد، فهي غير فاضية ومنتهية.",
     "sec": "notation"
    },
    {
     "type": "mc",
     "q": "The set {x : x is a real number between 1 and 2} is:",
     "qAr": "المجموعة {x : x عدد حقيقي بين ١ و٢} تكون:",
     "opts": [
      "Infinite",
      "Finite",
      "Empty",
      "None of the mentioned"
     ],
     "optsAr": [
      "غير منتهية",
      "منتهية",
      "فاضية",
      "ولا واحد"
     ],
     "a": 0,
     "why": "Between any two distinct reals there are infinitely many more reals, so the set has infinitely many elements.",
     "whyAr": "بين أي عددين حقيقيين مختلفين فيه عدد لا نهائي من الأعداد الحقيقية، فالمجموعة غير منتهية.",
     "sec": "notation"
    },
    {
     "type": "mc",
     "q": "The set {1, 5, 15, 25, …} in set-builder form is:",
     "qAr": "المجموعة {1, 5, 15, 25, …} بصيغة الصياغة:",
     "opts": [
      "{x : x = 1 or x = 5n, n real}",
      "{x : x = 1 or x = 5n, n integer}",
      "{x : x = 1 or x = 5n, n odd natural}",
      "{x : x = 5n, n natural}"
     ],
     "optsAr": [
      "{x : x = 1 أو x = 5n، n حقيقي}",
      "{x : x = 1 أو x = 5n، n صحيح}",
      "{x : x = 1 أو x = 5n، n طبيعي فردي}",
      "{x : x = 5n، n طبيعي}"
     ],
     "a": 2,
     "why": "The terms after 1 are 5, 15, 25, which are 5 times the odd naturals 1, 3, 5, so the multiplier must be restricted to odd natural numbers.",
     "whyAr": "الحدود بعد ١ هي ٥ و١٥ و٢٥، ودي ٥ × الأعداد الطبيعية الفردية ١ و٣ و٥، فلازم نحصر المضروب في طبيعي فردي.",
     "sec": "notation"
    },
    {
     "type": "mc",
     "q": "The number of elements of the power set of {a, b}, where a and b are distinct, is:",
     "qAr": "عدد عناصر مجموعة القوى لـ {a, b} لما a و b مختلفين:",
     "opts": [
      "3",
      "4",
      "2",
      "5"
     ],
     "optsAr": [
      "٣",
      "٤",
      "٢",
      "٥"
     ],
     "a": 1,
     "why": "The subsets are ∅, {a}, {b}, {a, b}: four of them, which matches 2² for a two-element set.",
     "whyAr": "المجموعات الجزئية ∅ و{a} و{b} و{a, b}: أربعة، وده يطابق 2² لمجموعة فيها عنصرين.",
     "sec": "power"
    },
    {
     "type": "mc",
     "q": "Which of these is a subset of {1, 2, 3, 4}?",
     "qAr": "أنهي واحدة مجموعة جزئية من {1, 2, 3, 4}؟",
     "opts": [
      "{1, 2}",
      "{1, 2, 3}",
      "{1}",
      "All of the mentioned"
     ],
     "optsAr": [
      "{1, 2}",
      "{1, 2, 3}",
      "{1}",
      "كل المذكور"
     ],
     "a": 3,
     "why": "Every element of each listed set is in {1, 2, 3, 4}, so all three are subsets.",
     "whyAr": "كل عناصر كل مجموعة من المذكور موجودة في {1, 2, 3, 4}، فالتلاتة مجموعات جزئية.",
     "sec": "subset"
    },
    {
     "type": "mc",
     "q": "If A = {∅, {∅}, 2, {2, ∅}, 3}, which statement is true?",
     "qAr": "لو A = {∅, {∅}, 2, {2, ∅}, 3}، أنهي عبارة صح؟",
     "opts": [
      "{{∅, {∅}} ∈ A",
      "{2} ∈ A",
      "∅ ∈ A",
      "3 ⊂ A"
     ],
     "optsAr": [
      "{{∅, {∅}} ∈ A",
      "{2} ∈ A",
      "∅ ∈ A",
      "3 ⊂ A"
     ],
     "a": 2,
     "why": "∅ is written as an element of A, so ∅ ∈ A. The set {2} is not listed as an element, and 3 is an element, not a subset.",
     "whyAr": "∅ مكتوبة كعنصر في A، ف∅ ∈ A. أما {2} فمش مكتوبة كعنصر، و3 عنصر مش مجموعة جزئية.",
     "sec": "subset"
    },
    {
     "type": "mc",
     "q": "The set {x : x ∈ ℕ and x is prime} is:",
     "qAr": "المجموعة {x : x ∈ ℕ و x أولي} تكون:",
     "opts": [
      "Infinite",
      "Finite",
      "Empty",
      "Not a set"
     ],
     "optsAr": [
      "غير منتهية",
      "منتهية",
      "فاضية",
      "مش مجموعة"
     ],
     "a": 0,
     "why": "There are infinitely many primes, which Euclid proved, so the set is infinite.",
     "whyAr": "الأعداد الأولية غير منتهية، وده أثبته إقليدس، فالمجموعة غير منتهية.",
     "sec": "notation"
    },
    {
     "type": "mc",
     "q": "{x : x is a positive prime number which divides 72} in roster form is:",
     "qAr": "{x : x عدد أولي موجب يقسم ٧٢} بالسرد:",
     "opts": [
      "{2, 3, 5}",
      "{2, 3, 6}",
      "{2, 3}",
      "{∅}"
     ],
     "optsAr": [
      "{2, 3, 5}",
      "{2, 3, 6}",
      "{2, 3}",
      "{∅}"
     ],
     "a": 2,
     "why": "72 = 2³ · 3², so the only prime divisors are 2 and 3. 5 does not divide 72 and 6 is not prime.",
     "whyAr": "٧٢ = 2³ × 3²، فالقواسم الأولية ٢ و٣ بس. و٥ مش بيقسم ٧٢ و٦ مش أولي.",
     "sec": "notation"
    },
    {
     "type": "mc",
     "q": "The power set of the empty set has exactly how many elements?",
     "qAr": "مجموعة القوى للمجموعة الفارغة فيها كام عنصر بالظبط؟",
     "opts": [
      "One",
      "Two",
      "Zero",
      "Three"
     ],
     "optsAr": [
      "واحد",
      "اتنين",
      "صفر",
      "تلاتة"
     ],
     "a": 0,
     "why": "The only subset of ∅ is ∅ itself, so P(∅) = {∅}, which has one element. The empty set has cardinality 0 but its power set does not.",
     "whyAr": "المجموعة الجزئية الوحيدة للفارغة هي نفسها، فـ P(∅) = {∅} وفيها عنصر واحد. الفارغة حجمها صفر لكن مجموعة القوى بتاعتها لأ.",
     "sec": "power"
    },
    {
     "type": "mc",
     "q": "The Cartesian product of A = {1, 2} and B = {a, b} is:",
     "qAr": "الضرب الديكارتي لـ A = {1, 2} و B = {a, b} هو:",
     "opts": [
      "{(1, a), (1, b), (2, a), (b, b)}",
      "{(1, 1), (2, 2), (a, a), (b, b)}",
      "{(1, a), (1, b), (2, a), (2, b)}",
      "{(1, 1), (a, a), (2, a), (1, b)}"
     ],
     "optsAr": [
      "{(1, a), (1, b), (2, a), (b, b)}",
      "{(1, 1), (2, 2), (a, a), (b, b)}",
      "{(1, a), (1, b), (2, a), (2, b)}",
      "{(1, 1), (a, a), (2, a), (1, b)}"
     ],
     "a": 2,
     "why": "Every first coordinate comes from A and every second from B, giving four pairs in a systematic order.",
     "whyAr": "كل إحداثي أول من A وكل تاني من B، فبيطلعوا أربع أزواج بترتيب منظم.",
     "sec": "cartesian"
    },
    {
     "type": "mc",
     "q": "B × A is equal to A × B:",
     "qAr": "B × A تساوي A × B:",
     "opts": [
      "True",
      "False"
     ],
     "optsAr": [
      "صح",
      "غلط"
     ],
     "a": 1,
     "why": "The pairs have their coordinates swapped, so (1, a) becomes (a, 1). They have the same size but are different sets.",
     "whyAr": "الأزواج إحداثياتها مقلوبة، فـ(1, a) تبقى (a, 1). الحجم واحد لكن المجموعتين مختلفتين.",
     "sec": "cartesian"
    },
    {
     "type": "mc",
     "q": "The cardinality of the set of odd positive integers less than 10 is:",
     "qAr": "حجم مجموعة الأعداد الصحيحة الموجبة الفردية الأقل من ١٠:",
     "opts": [
      "10",
      "5",
      "3",
      "20"
     ],
     "optsAr": [
      "١٠",
      "٥",
      "٣",
      "٢٠"
     ],
     "a": 1,
     "why": "The set is {1, 3, 5, 7, 9}, which has five elements.",
     "whyAr": "المجموعة {1, 3, 5, 7, 9} وفيها خمس عناصر.",
     "sec": "cardinality"
    },
    {
     "type": "mc",
     "q": "Which two sets are equal?",
     "qAr": "أنهي مجموعتين متساويتين؟",
     "opts": [
      "{1, 2} and {1}",
      "{1, 2} and {1, 2, 3}",
      "{1, 2, 3} and {2, 1, 3}",
      "{1, 2, 4} and {1, 2, 3}"
     ],
     "optsAr": [
      "{1, 2} و {1}",
      "{1, 2} و {1, 2, 3}",
      "{1, 2, 3} و {2, 1, 3}",
      "{1, 2, 4} و {1, 2, 3}"
     ],
     "a": 2,
     "why": "The third pair has the same three elements in a different order, and order does not matter for sets.",
     "whyAr": "الزوج التالت فيه نفس التلات عناصر بترتيب مختلف، والترتيب مش مهم في المجموعات.",
     "sec": "equality"
    },
    {
     "type": "mc",
     "q": "The cardinality of the power set of {0, 1, 2} is:",
     "qAr": "حجم مجموعة القوى لـ {0, 1, 2}:",
     "opts": [
      "8",
      "6",
      "7",
      "9"
     ],
     "optsAr": [
      "٨",
      "٦",
      "٧",
      "٩"
     ],
     "a": 0,
     "why": "The set has three elements, so the power set has 2³ = 8 elements.",
     "whyAr": "المجموعة فيها تلات عناصر، فمجموعة القوى فيها 2³ = ٨.",
     "sec": "power"
    },
    {
     "type": "mc",
     "q": "The members of S = {x | x is the square of an integer and x &lt; 100} are:",
     "qAr": "عناصر S = {x | x مربع عدد صحيح و x &lt; 100} هي:",
     "opts": [
      "{0, 2, 4, 5, 9, 58, 49, 56, 99, 12}",
      "{0, 1, 4, 9, 16, 25, 36, 49, 64, 81}",
      "{1, 4, 9, 16, 25, 36, 64, 81, 85, 99}",
      "{0, 1, 4, 9, 16, 25, 36, 49, 64, 121}"
     ],
     "optsAr": [
      "{0, 2, 4, 5, 9, 58, 49, 56, 99, 12}",
      "{0, 1, 4, 9, 16, 25, 36, 49, 64, 81}",
      "{1, 4, 9, 16, 25, 36, 64, 81, 85, 99}",
      "{0, 1, 4, 9, 16, 25, 36, 49, 64, 121}"
     ],
     "a": 1,
     "why": "The squares below 100 are 0² up to 9², which is ten values, and 10² = 100 is excluded because the condition is strict.",
     "whyAr": "المربعات الأقل من ١٠٠ من 0² لـ9²، وعددها عشرة، و10² = ١٠٠ مستبعدة لأن الشرط صارم.",
     "sec": "notation"
    },
    {
     "type": "mc",
     "q": "The union of {1, 2, 5} and {1, 2, 6} is:",
     "qAr": "اتحاد {1, 2, 5} و {1, 2, 6} هو:",
     "opts": [
      "{1, 2, 6, 1}",
      "{1, 2, 5, 6}",
      "{1, 2, 1, 2}",
      "{1, 5, 6, 3}"
     ],
     "optsAr": [
      "{1, 2, 6, 1}",
      "{1, 2, 5, 6}",
      "{1, 2, 1, 2}",
      "{1, 5, 6, 3}"
     ],
     "a": 1,
     "why": "The union collects every element from both sets once, so 1 and 2 appear once and 5 and 6 are added.",
     "whyAr": "الاتحاد بياخد كل عنصر من المجموعتين مرة واحدة، فـ١ و٢ يظهروا مرة، و٥ و٦ يتضافوا.",
     "sec": "union"
    },
    {
     "type": "mc",
     "q": "The intersection of {1, 2, 5} and {1, 2, 6} is:",
     "qAr": "تقاطع {1, 2, 5} و {1, 2, 6} هو:",
     "opts": [
      "{1, 2}",
      "{5, 6}",
      "{2, 5}",
      "{1, 6}"
     ],
     "optsAr": [
      "{1, 2}",
      "{5, 6}",
      "{2, 5}",
      "{1, 6}"
     ],
     "a": 0,
     "why": "Only 1 and 2 belong to both sets, so the intersection is {1, 2}.",
     "whyAr": "١ و٢ بس موجودين في المجموعتين، فالتقاطع {1, 2}.",
     "sec": "union"
    },
    {
     "type": "mc",
     "q": "Two sets are disjoint when which of these is the empty set?",
     "qAr": "المجموعتين منفصلتين لما أنهي عملية تكون المجموعة الفارغة؟",
     "opts": [
      "Union",
      "Difference",
      "Intersection",
      "Complement"
     ],
     "optsAr": [
      "الاتحاد",
      "الفرق",
      "التقاطع",
      "المتممة"
     ],
     "a": 2,
     "why": "Disjoint means they share no elements, which is exactly the statement that their intersection is empty.",
     "whyAr": "الانفصال معناه إن مفيش عناصر مشتركة، وده بالظبط إن التقاطع فاضي.",
     "sec": "union"
    },
    {
     "type": "mc",
     "q": "Which two sets are disjoint?",
     "qAr": "أنهي مجموعتين منفصلتين؟",
     "opts": [
      "{1, 3, 5} and {1, 3, 6}",
      "{1, 2, 3} and {1, 2, 3}",
      "{1, 3, 5} and {2, 3, 4}",
      "{1, 3, 5} and {2, 4, 6}"
     ],
     "optsAr": [
      "{1, 3, 5} و {1, 3, 6}",
      "{1, 2, 3} و {1, 2, 3}",
      "{1, 3, 5} و {2, 3, 4}",
      "{1, 3, 5} و {2, 4, 6}"
     ],
     "a": 3,
     "why": "The fourth pair shares no element, so its intersection is empty. The others all share at least one element.",
     "whyAr": "الزوج الرابع مفيش بينهم عنصر مشترك، فتقاطعهما فاضي. والباقي فيهم عنصر مشترك على الأقل.",
     "sec": "union"
    },
    {
     "type": "mc",
     "q": "The difference of {1, 2, 3} and {1, 2, 5} is:",
     "qAr": "الفرق بين {1, 2, 3} و {1, 2, 5}:",
     "opts": [
      "{1}",
      "{5}",
      "{3}",
      "{2}"
     ],
     "optsAr": [
      "{1}",
      "{5}",
      "{3}",
      "{2}"
     ],
     "a": 2,
     "why": "The difference keeps the elements of the first set that are not in the second, and only 3 qualifies.",
     "whyAr": "الفرق بياخد عناصر المجموعة الأولى اللي مش في التانية، و٣ بس هو اللي ينطبق.",
     "sec": "difference"
    },
    {
     "type": "mc",
     "q": "The union of the bit strings 1111100000 and 1010101010 is:",
     "qAr": "اتحاد سلسلتي البتات 1111100000 و 1010101010 هو:",
     "opts": [
      "1010100000",
      "1010101101",
      "1111111100",
      "1111101010"
     ],
     "optsAr": [
      "1010100000",
      "1010101101",
      "1111111100",
      "1111101010"
     ],
     "a": 3,
     "why": "Bitwise OR puts a 1 wherever either string has a 1, giving 1111101010 column by column.",
     "whyAr": "OR بتات بتحط ١ في أي خانة فيها ١ في أي سلسلة، فالناتج 1111101010 خانة بخانة.",
     "sec": "bitrep"
    },
    {
     "type": "mc",
     "q": "The difference of a set A with the null set is:",
     "qAr": "الفرق بين مجموعة A والمجموعة الخالية:",
     "opts": [
      "A",
      "∅",
      "U",
      "Ā"
     ],
     "optsAr": [
      "A",
      "∅",
      "U",
      "Ā"
     ],
     "a": 0,
     "why": "Nothing is removed when subtracting the empty set, because it contains no elements to exclude.",
     "whyAr": "مفيش حاجة بتتشال لما تطرح المجموعة الفارغة، لأنها ملهاش عناصر تستبعدها.",
     "sec": "difference"
    }
   ]
  },
  {
   "n": 5,
   "id": "l5",
   "title": "الدوال والمتتابعات والمصفوفات",
   "en": "Functions, Sequences and Matrices",
   "kicker": "المحاضرة ٥ · CHAPTER 1 · FUNCTIONS AND SEQUENCES",
   "h1": "الدوال والمتتابعات والمصفوفات",
   "sub": "الدالة كقاعدة، واحد-لواحد وشامل وتقابل وعكسية، وبعدها المتتابعات والمصفوفات وعملياتها.",
   "sections": [
    {
     "id": "what",
     "title": "تعريف الدالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What a function is <span class=\"g\">تعريف الدالة</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">قاعدة بتدي كل مدخل مسموح مخرج واحد بالظبط. الكلمة المهمة: واحد.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Let A and B be non-empty sets. A <b>function</b> from A to B assigns to <b>each</b> element of A <b>exactly one</b> element of B. We write <span class=\"mth\">f : A → B</span> and <span class=\"mth\">f(a) = b</span>.</p>\n  </div>\n  <div class=\"ar\">لو A و B مجموعتين غير فاضيتين، <b>الدالة</b> من A إلى B بتخصص <b>لكل</b> عنصر في A <b>عنصر واحد بالظبط</b> في B. بنكتب <span class=\"mth\">f : A → B</span> و<span class=\"mth\">f(a) = b</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two conditions make it a function, and both can fail: every allowed input must produce an output, and no input may produce two different outputs. One input with no output is not a function, and one input with two outputs is not a function either.</p>\n  </div>\n  <div class=\"ar\">شرطين لازم يتحققوا، والاتنين ينفع يفشلوا: كل مدخل مسموح لازم يطلع مخرج، ومفيش مدخل يطلع منه مخرجين مختلفين. مدخل من غير مخرج مش دالة، ومدخل بمخرجين كمان مش دالة.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Rule</th><th>Function?</th><th>Why</th></tr>\n  <tr><td>Each student → his ID number</td><td>Yes</td><td>One ID per student</td></tr>\n  <tr><td>Each student → his phone numbers</td><td>No</td><td>One student may have two numbers</td></tr>\n  <tr><td>Each ID → the student holding it</td><td>Yes</td><td>IDs are unique</td></tr>\n  <tr><td>Each person → his children</td><td>No</td><td>Several outputs for one input</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>In code.</b> A function in mathematics is exactly a method with an argument and a return value. <span class=\"mth\">monthName(3) = \"March\"</span>: one argument, one answer, every time. A method that returns a different value for the same argument on different calls is not a mathematical function.</p>\n  </div>\n  <div class=\"ar\"><b>في الكود:</b> الدالة الرياضية هي بالظبط ميثود ليها باراميتر وقيمة راجعة. <span class=\"mth\">monthName(3) = \"March\"</span>: مدخل واحد وإجابة واحدة كل مرة. أما ميثود بترجع قيمة مختلفة لنفس المدخل في كل نداء فمش دالة رياضية.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Is this a function?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let A = {1, 2, 3} and B = {a, b, c}. Decide whether each relation is a function from A to B:<br>\n      (a) {(1, a), (2, b), (3, c)} &nbsp; (b) {(1, a), (2, a), (3, a)} &nbsp; (c) {(1, a), (1, b), (2, c), (3, c)} &nbsp; (d) {(1, a), (2, b)}</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) Each of 1, 2, 3 appears exactly once, so it is a function.\n        <span class=\"why\">Every input has one output, which is the whole requirement.</span>\n        <div class=\"ar\">(أ) كل من ١ و٢ و٣ ظهر مرة واحدة، فدالة. كل مدخل ليه مخرج واحد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(b) All three inputs map to a, and that is allowed.\n        <span class=\"why\">Nothing forbids two inputs sharing one output; only two outputs for one input is forbidden.</span>\n        <div class=\"ar\">(ب) التلات مدخلات بيروحوا لـ a، وده مسموح. مفيش منع إن مدخلين يشتركوا في مخرج، الممنوع مخرجين لمدخل واحد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(c) Input 1 has two outputs, a and b, so it is not a function.\n        <span class=\"why\">\"Exactly one\" is violated, which is the most common failure.</span>\n        <div class=\"ar\">(ج) المدخل ١ ليه مخرجين، فمش دالة. «واحد بالظبط» اتنقضت، وده أشهر إخفاق.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>(d) Input 3 has no output, so it is not a function from A.\n        <span class=\"why\">Every element of the domain must be assigned, not just some of them.</span>\n        <div class=\"ar\">(د) المدخل ٣ ملهوش مخرج، فمش دالة من A، لأن كل عناصر المجال لازم تتخصص مش بعضها.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> (a) and (b) are functions, (c) and (d) are not. Both failures are tested: too many outputs for one input, and a missing input.\n      <div class=\"ar\">الخلاصة: (أ) و(ب) دوال، و(ج) و(د) لأ. والإخفاقين بيتسألوا: مخرجين لمدخل، ومدخل من غير مخرج.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "domain",
     "title": "المجال والمجال المقابل والمدى",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Domain, codomain, range <span class=\"g\">المجال والمجال المقابل والمدى</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">تلات كلمات، وأكتر غلطة إن الطالب يخلط بين المجال المقابل والمدى.</span>\n</div>\n\n<dl class=\"law\">\n  <dt>Domain</dt><dd>the set of allowed inputs, A</dd>\n  <dt>Codomain</dt><dd>the declared set of possible outputs, B</dd>\n  <dt>Range</dt><dd>the outputs that actually occur, a subset of B</dd>\n  <dt>Image of a</dt><dd>the element f(a) in B</dd>\n  <dt>Preimage of b</dt><dd>every a with f(a) = b</dd>\n</dl>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The codomain is a <b>declaration</b>; the range is a <b>fact</b>. The range is always a subset of the codomain and may be strictly smaller. Declaring <span class=\"mth\">f : ℝ → ℝ</span> with <span class=\"mth\">f(x) = x²</span> gives range <span class=\"mth\">[0, ∞)</span>, not all of ℝ.</p>\n  </div>\n  <div class=\"ar\">المجال المقابل <b>إعلان</b>، والمدى <b>واقع</b>. المدى دايماً مجموعة جزئية من المجال المقابل وممكن يكون أصغر. لو أعلنا <span class=\"mth\">f : ℝ → ℝ</span> و<span class=\"mth\">f(x) = x²</span>، فالمدى <span class=\"mth\">[0, ∞)</span> مش كل ℝ.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Find the range</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">f : ℝ → ℝ</span>, <span class=\"mth\">f(x) = x² + 1</span>. Find the domain, codomain, range and the preimage of 5.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Domain is ℝ, because every real can be squared and added to 1.\n        <span class=\"why\">The domain is stated by the arrow notation, and nothing in the formula restricts it here.</span>\n        <div class=\"ar\">المجال ℝ، لأن أي عدد حقيقي ينفع يتربع ويتضاف له ١. والمجال مذكور في الترميز، والformula مش بتحظره.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Codomain is ℝ as declared, but the range is <span class=\"mth\">[1, ∞)</span> because x² ≥ 0.\n        <span class=\"why\">The smallest output happens at x = 0, and every larger value is reachable.</span>\n        <div class=\"ar\">المجال المقابل ℝ زي ما اتعلن، لكن المدى [1, ∞) لأن x² ≥ 0. أصغر مخرج عند x = 0، وأي قيمة أكبر منه ممكنة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Preimage of 5: solve x² + 1 = 5, so x² = 4, so x = 2 or x = −2.\n        <span class=\"why\">A preimage can be more than one element, which is why the definition is a set.</span>\n        <div class=\"ar\">السابقة لـ٥: نحل x² + 1 = 5، فيبقى x² = 4، فـx = 2 أو −2. والسابقة ممكن تكون أكتر من عنصر، وعشان كده تعريفها مجموعة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> domain ℝ, codomain ℝ, range [1, ∞), preimage of 5 is {−2, 2}. The range is smaller than the codomain, and that difference is exactly what the next sections measure.\n      <div class=\"ar\">الخلاصة: المجال ℝ، والمقابل ℝ، والمدى [1, ∞)، وسابقة ٥ هي {−2, 2}. والمدى أصغر من المقابل، والفرق ده هو اللي الأقسام الجاية بتقيسه.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "notation",
     "title": "الترميز والتساوي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Notation and equality <span class=\"g\">الترميز والتساوي</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">دالتين متساويتين لازم يكون ليهم نفس المجال ونفس المخرج عند كل عنصر.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two functions f and g are <b>equal</b> when they have the same domain, the same codomain, and <span class=\"mth\">f(x) = g(x)</span> for every x in that domain. All three conditions matter.</p>\n  </div>\n  <div class=\"ar\">الدالتين f و g <b>متساويتين</b> لما يكون ليهم نفس المجال ونفس المجال المقابل و<span class=\"mth\">f(x) = g(x)</span> لكل x في المجال. والتلات شروط مهمين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So <span class=\"mth\">f(x) = x</span> on ℝ and <span class=\"mth\">g(x) = x</span> on [0, 1] are different functions, even though the formula is identical, because the domains differ.</p>\n  </div>\n  <div class=\"ar\">يعني <span class=\"mth\">f(x) = x</span> على ℝ و<span class=\"mth\">g(x) = x</span> على [0, 1] دالتين مختلفتين مع إن الصيغة واحدة، لأن المجال مختلف.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Also, the same function can be written in more than one way: <span class=\"mth\">f(x) = (x + 1)²</span> and <span class=\"mth\">g(x) = x² + 2x + 1</span> are the same function on ℝ, because the algebra makes them equal at every x.</p>\n  </div>\n  <div class=\"ar\">ونفس الدالة ينفع تتكتب بأكتر من شكل: <span class=\"mth\">f(x) = (x + 1)²</span> و<span class=\"mth\">g(x) = x² + 2x + 1</span> نفس الدالة على ℝ، لأن الجبر بيخليهم متساويين عند كل x.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Combining functions</b> gives new ones: <span class=\"mth\">(f + g)(x) = f(x) + g(x)</span>, and the same for subtraction and multiplication. Division is allowed only where <span class=\"mth\">g(x) ≠ 0</span>, and that restriction shrinks the domain.</p>\n  </div>\n  <div class=\"ar\"><b>دمج الدوال</b> بيدي دوال جديدة: <span class=\"mth\">(f + g)(x) = f(x) + g(x)</span>، ونفس الكلام للطرح والضرب. أما القسمة فمسموحة بس لما <span class=\"mth\">g(x) ≠ 0</span>، والشرط ده بيقلّص المجال.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Are these the same function?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Are <span class=\"mth\">f(x) = x²/x</span> and <span class=\"mth\">g(x) = x</span> the same function on ℝ?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Simplify f where it is defined: for x ≠ 0, x²/x = x.\n        <span class=\"why\">The simplification is valid only on the part of the domain where the expression exists.</span>\n        <div class=\"ar\">نبسط f حيث تكون معرّفة: لـ x ≠ 0، x²/x = x. والتبسيط صحيح بس على الجزء اللي التعبير موجود فيه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>At x = 0, f is undefined, so the domain of f is ℝ − {0}.\n        <span class=\"why\">Division by zero removes a point from the domain, and the domain is part of the function's identity.</span>\n        <div class=\"ar\">عند x = 0، الدالة f غير معرّفة، فمجالها ℝ − {0}. والقسمة على صفر بتشيل نقطة من المجال، والمجال جزء من هوية الدالة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So f and g agree on ℝ − {0} but have different domains, so they are not equal as functions.\n        <span class=\"why\">Equality requires the same domain, not just the same values where both are defined.</span>\n        <div class=\"ar\">فـ f و g متفقين على ℝ − {0} لكن مجالاتهم مختلفة، فمش متساويين كدوال. التساوي بيطلب نفس المجال، مش نفس القيم حيث الاتنين معرّفين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> f ≠ g. If the question had restricted both to ℝ − {0}, they would be equal. Always check the domain before comparing formulas.\n      <div class=\"ar\">الخلاصة: مش متساويين. ولو السؤال حصر الاتنين على ℝ − {0} كانوا بقوا متساويين. راجع المجال قبل ما تقارن الصيغ.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "image",
     "title": "صورة مجموعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Image of a set <span class=\"g\">صورة مجموعة</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">تطبيق الدالة على مجموعة كاملة، مش على عنصر واحد.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>image</b> of a subset S of the domain, written <span class=\"mth\">f(S)</span>, is the set of all outputs you get by applying f to the elements of S: <span class=\"mth\">f(S) = {f(x) | x ∈ S}</span>.</p>\n  </div>\n  <div class=\"ar\"><b>صورة</b> مجموعة جزئية S من المجال، ورمزها <span class=\"mth\">f(S)</span>، هي مجموعة كل المخرجات اللي بتطلع من تطبيق f على عناصر S.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The image of the whole domain is the range. That single sentence connects this section to the previous one: <span class=\"mth\">f(A)</span> is what \"range\" means.</p>\n  </div>\n  <div class=\"ar\">صورة المجال كله هي المدى. الجملة الواحدة دي بتربط القسم ده باللي قبله: <span class=\"mth\">f(A)</span> هي معنى «المدى».</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Image of a small set</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">f(x) = x²</span> with domain ℝ, and <span class=\"mth\">S = {−2, −1, 0, 1, 2}</span>. Find <span class=\"mth\">f(S)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Apply f to each element: 4, 1, 0, 1, 4.\n        <span class=\"why\">The image is built by evaluating, not by guessing.</span>\n        <div class=\"ar\">نطبق f على كل عنصر: ٤، ١، ٠، ١، ٤. الصورة بتتبني بالتقييم مش بالتخمين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Collect them as a set, so repeats collapse: {0, 1, 4}.\n        <span class=\"why\">An image is a set, so duplicates are not listed twice.</span>\n        <div class=\"ar\">نجمعهم كمجموعة، فالتكرار يتشال: {0, 1, 4}. الصورة مجموعة، فالمكرر ما يتكتبش مرتين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So five inputs gave three outputs, which shows that different inputs can share an output.\n        <span class=\"why\">That sharing is exactly what stops a function from being one-to-one, the next topic.</span>\n        <div class=\"ar\">خمس مدخلات طلّعوا تلات مخرجات، وده يوضّح إن مدخلات مختلفة ممكن تشترك في مخرج. والاشتراك ده هو اللي بيمنع الدالة تكون واحد-لواحد، وده الموضوع الجاي.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> f(S) = {0, 1, 4}. Note the size dropped from 5 to 3, and that shrinkage is information about the function, not an error.\n      <div class=\"ar\">الخلاصة: الصورة {0, 1, 4}. الحجم نزل من ٥ لـ٣، والانخفاض ده معلومة عن الدالة مش غلطة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "injective",
     "title": "واحد-لواحد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>One-to-one (injective) <span class=\"g\">واحد-لواحد</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">مفيش مدخلين مختلفين بيطلعوا نفس المخرج. اختبارها سطر واحد.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A function is <b>one-to-one</b> (injective) when different inputs always give different outputs: if <span class=\"mth\">f(a) = f(b)</span> then <span class=\"mth\">a = b</span>. Equivalently, no output is used twice.</p>\n  </div>\n  <div class=\"ar\">الدالة <b>واحد-لواحد</b> لما المدخلات المختلفة تدي دايماً مخرجات مختلفة: لو <span class=\"mth\">f(a) = f(b)</span> يبقى <span class=\"mth\">a = b</span>. وبطريقة تانية: مفيش مخرج بيتكرر.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The test</span>\n  <div class=\"fx\">f(a) = f(b) &nbsp;⟹&nbsp; a = b</div>\n  <div class=\"legend\"><span>prove this for every a, b in the domain</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Quick test over the reals.</b> If the graph of f is strictly increasing or strictly decreasing, f is one-to-one. If you can find two different x values with the same output, it is not.</p>\n  </div>\n  <div class=\"ar\"><b>اختبار سريع على الأعداد الحقيقية:</b> لو الرسم بيزيد أو بيقل بشكل صارم، فالدالة واحد-لواحد. ولو لقيت قيمتين مختلفتين لنفس المخرج، فمش واحد-لواحد.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>Prove one-to-one</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Show that <span class=\"mth\">f(x) = 3x + 2</span> on ℝ is one-to-one.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Assume <span class=\"mth\">f(a) = f(b)</span>, that is <span class=\"mth\">3a + 2 = 3b + 2</span>.\n        <span class=\"why\">The definition starts from equal outputs, never from equal inputs, because equal inputs always give equal outputs.</span>\n        <div class=\"ar\">افترض f(a) = f(b)، يعني 3a + 2 = 3b + 2. التعريف بيبدأ من تساوي المخرجات، مش من تساوي المدخلات، لأن المدخلات المتساوية دايماً بتدي مخرجات متساوية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Subtract 2: <span class=\"mth\">3a = 3b</span>, then divide by 3: <span class=\"mth\">a = b</span>.\n        <span class=\"why\">Each algebraic step is reversible here, which is what makes the implication valid.</span>\n        <div class=\"ar\">نطرح ٢: 3a = 3b، ونقسم على ٣: a = b. كل خطوة جبرية قابلة للعكس، وده اللي بيخلي اللزوم صحيح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So equal outputs force equal inputs, which is the definition.\n        <span class=\"why\">That is the complete proof; nothing else is needed.</span>\n        <div class=\"ar\">فتساوي المخرجات بيفرض تساوي المدخلات، وده التعريف. وده البرهان كامل ومش محتاج حاجة تانية.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> f is one-to-one. For comparison, <span class=\"mth\">g(x) = x²</span> is not, because <span class=\"mth\">g(2) = g(−2) = 4</span> with <span class=\"mth\">2 ≠ −2</span>.\n      <div class=\"ar\">الخلاصة: الدالة واحد-لواحد. وللمقارنة، g(x) = x² مش كده، لأن g(2) = g(−2) = 4 مع إن ٢ ≠ −2.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "surjective",
     "title": "شامل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Onto (surjective) <span class=\"g\">شامل</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">كل عنصر في المجال المقابل حد وصله. المدى بيغطي المقابل كله.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A function <span class=\"mth\">f : A → B</span> is <b>onto</b> (surjective) when every element of B is the image of at least one element of A: for every <span class=\"mth\">b ∈ B</span> there is <span class=\"mth\">a ∈ A</span> with <span class=\"mth\">f(a) = b</span>.</p>\n  </div>\n  <div class=\"ar\">الدالة <span class=\"mth\">f : A → B</span> <b>شاملة</b> لما كل عنصر في B يكون صورة عنصر واحد على الأقل من A: لكل <span class=\"mth\">b ∈ B</span> فيه <span class=\"mth\">a ∈ A</span> بحيث <span class=\"mth\">f(a) = b</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Being onto is a statement about the <b>codomain</b>: it says the range equals the codomain. Change the codomain and the answer changes, even with the same formula.</p>\n  </div>\n  <div class=\"ar\">«شامل» حكم على <b>المجال المقابل</b>: معناه إن المدى يساوي المقابل. غيّر المقابل والإجابة تتغير، حتى بنفس الصيغة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Same formula, two codomains</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Is <span class=\"mth\">f(x) = 2x + 1</span> onto when (a) <span class=\"mth\">f : ℝ → ℝ</span> and (b) <span class=\"mth\">f : ℤ → ℤ</span>?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>(a) Take any real b and solve 2x + 1 = b, giving x = (b − 1)/2, which is real.\n        <span class=\"why\">Producing a formula for the preimage proves that every b is hit.</span>\n        <div class=\"ar\">(أ) خد أي b حقيقي وحل 2x + 1 = b، فيطلع x = (b − 1)/2 وهو حقيقي. إنتاج صيغة للسابقة بيثبت إن كل b بيتوصل.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So over ℝ it is onto.\n        <span class=\"why\">Every codomain element has a preimage in the domain.</span>\n        <div class=\"ar\">فالدالة شاملة على ℝ، لأن كل عنصر في المقابل ليه سابقة في المجال.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>(b) Over ℤ, take b = 4: x = 3/2 is not an integer, so 4 has no preimage in ℤ.\n        <span class=\"why\">One missed codomain element is enough to make the function not onto.</span>\n        <div class=\"ar\">(ب) على ℤ خد b = 4: x = 3/2 مش عدد صحيح، فـ٤ ملهاش سابقة في ℤ. وعنصر واحد مفقود كفاية لإسقاط الشمول.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> onto over ℝ, not onto over ℤ. The formula did not change; the codomain did. Always read the arrow before answering.\n      <div class=\"ar\">الخلاصة: شاملة على ℝ ومش شاملة على ℤ. الصيغة ما اتغيرتش، والمجال المقابل هو اللي اتغير. اقرا السهم قبل ما تجاوب.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "bijection",
     "title": "التقابل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Bijection <span class=\"g\">التقابل</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">واحد-لواحد وشامل مع بعض. وده الشرط اللي بيسمح بالدالة العكسية.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A function is a <b>bijection</b> when it is both one-to-one and onto. Then every element of B is hit exactly once: no output is missed and none is repeated.</p>\n  </div>\n  <div class=\"ar\">الدالة <b>تقابل</b> لما تكون واحد-لواحد وشاملة مع بعض. وساعتها كل عنصر في B بيتوصل مرة واحدة بالظبط: مفيش مخرج ناقص ولا مكرر.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Function</th><th>1-1</th><th>Onto</th><th>Bijection</th></tr>\n  <tr><td>f : ℝ → ℝ, x + 1</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>\n  <tr><td>f : ℝ → ℝ, x²</td><td>No</td><td>No</td><td>No</td></tr>\n  <tr><td>f : ℝ → [0, ∞), x²</td><td>No</td><td>Yes</td><td>No</td></tr>\n  <tr><td>f : [0, ∞) → [0, ∞), x²</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the table row by row: the formula <span class=\"mth\">x²</span> appears three times with three different verdicts, because the domain and codomain change. That is why every question about these properties must state both sets.</p>\n  </div>\n  <div class=\"ar\">اقرا الجدول صف صف: نفس الصيغة x² ظهرت تلات مرات بتلات أحكام مختلفة، لأن المجال والمقابل بيتغيروا. وعشان كده أي سؤال عن الخصائص دي لازم يذكر المجموعتين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For finite sets of the same size, one-to-one already implies onto, and onto already implies one-to-one. For infinite sets that shortcut fails, which is why the course states both properties separately.</p>\n  </div>\n  <div class=\"ar\">للمجموعات المنتهية بنفس الحجم، واحد-لواحد بتلزم الشمول، والشمول بيلزم واحد-لواحد. أما للمجموعات غير المنتهية فالمختصر ده بيفشل، وعشان كده المادة بتذكر الخاصيتين كل واحدة لوحدها.</div>\n</div>"
    },
    {
     "id": "inverse",
     "title": "الدالة العكسية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Inverse functions <span class=\"g\">الدالة العكسية</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">الدالة العكسية بتلغي الدالة: بتاخد المخرج وترجّع المدخل.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If <span class=\"mth\">f : A → B</span> is a bijection, its <b>inverse</b> <span class=\"mth\">f⁻¹ : B → A</span> sends each output back to its input: <span class=\"mth\">f⁻¹(b) = a</span> exactly when <span class=\"mth\">f(a) = b</span>.</p>\n  </div>\n  <div class=\"ar\">لو <span class=\"mth\">f : A → B</span> تقابل، فـ<b>العكسية</b> <span class=\"mth\">f⁻¹ : B → A</span> بترجّع كل مخرج لمدخله: <span class=\"mth\">f⁻¹(b) = a</span> بالظبط لما <span class=\"mth\">f(a) = b</span>.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">What cancelling means</span>\n  <div class=\"fx\">f⁻¹(f(a)) = a &nbsp;·&nbsp; f(f⁻¹(b)) = b</div>\n  <div class=\"legend\"><span>both directions must return the original element</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An inverse exists only for a bijection. If f is not one-to-one, one output has two preimages and the inverse cannot choose; if f is not onto, some b has no preimage at all and the inverse has nothing to return.</p>\n  </div>\n  <div class=\"ar\">العكسية موجودة للتقابل بس. لو الدالة مش واحد-لواحد، فمخرج واحد ليه سابقتين والعكسية مش هتعرف تختار. ولو مش شاملة، ففيه b ملهاش سابقة والعكسية ملهاش حاجة ترجّعها.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>Find an inverse</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find the inverse of <span class=\"mth\">f(x) = 3x + 2</span> on ℝ.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Write <span class=\"mth\">y = 3x + 2</span>.\n        <span class=\"why\">Naming the output y turns the function into an equation you can solve.</span>\n        <div class=\"ar\">نكتب y = 3x + 2، وتسمية المخرج y بتحوّل الدالة لمعادلة تنفع تحلها.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Solve for x: <span class=\"mth\">x = (y − 2)/3</span>.\n        <span class=\"why\">Solving expresses the input in terms of the output, which is exactly what the inverse must do.</span>\n        <div class=\"ar\">نحل لـx: x = (y − 2)/3. الحل بيعبّر عن المدخل بدلالة المخرج، وده بالظبط شغل العكسية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Swap the name: <span class=\"mth\">f⁻¹(x) = (x − 2)/3</span>.\n        <span class=\"why\">The inverse is a function of x, so the variable is renamed at the end, not during the solving.</span>\n        <div class=\"ar\">نبدل الاسم: f⁻¹(x) = (x − 2)/3. العكسية دالة في x، فالمتغير بيتسمى في الآخر مش أثناء الحل.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Check: <span class=\"mth\">f⁻¹(f(4)) = f⁻¹(14) = 12/3 = 4</span>.\n        <span class=\"why\">One check in each direction catches most algebra slips.</span>\n        <div class=\"ar\">نتشيك: f⁻¹(f(4)) = f⁻¹(14) = 12/3 = 4. تشييك واحد في كل اتجاه بيكشف معظم أخطاء الجبر.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">f⁻¹(x) = (x − 2)/3</span>. The inverse of a linear function is linear, and the inverse of a bijection is a bijection.\n      <div class=\"ar\">الخلاصة: العكسية (x − 2)/3. وعكسية الدالة الخطية خطية، وعكسية التقابل تقابل.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "compose",
     "title": "التركيب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Composition <span class=\"g\">التركيب</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">دالة جوه دالة. الترتيب مهم، والـ(قراءة من اليمين) هي اللي بتحدد الناتج.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>composition</b> <span class=\"mth\">(f ∘ g)(x) = f(g(x))</span> applies g first and f to the result. The function nearest the x acts first, which is why reading goes right to left.</p>\n  </div>\n  <div class=\"ar\"><b>التركيب</b> <span class=\"mth\">(f ∘ g)(x) = f(g(x))</span> بيطبق g الأول وبعدين f على الناتج. الدالة الأقرب لـx هي اللي بتشتغل الأول، وعشان كده بنقرا من اليمين للشمال.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Composition is not commutative in general: <span class=\"mth\">f ∘ g</span> and <span class=\"mth\">g ∘ f</span> are usually different functions, and one of them may not even be defined for the same inputs.</p>\n  </div>\n  <div class=\"ar\">التركيب مش إبدالي عمومًا: <span class=\"mth\">f ∘ g</span> و<span class=\"mth\">g ∘ f</span> عادةً دالتين مختلفتين، وممكن واحدة منهم أصلًا مش معرّفة لنفس المدخلات.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>Compose both ways</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">f(x) = x + 3</span> and <span class=\"mth\">g(x) = x²</span> on ℝ. Find <span class=\"mth\">(f ∘ g)(x)</span> and <span class=\"mth\">(g ∘ f)(x)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div><span class=\"mth\">(f ∘ g)(x) = f(g(x)) = f(x²) = x² + 3</span>\n        <span class=\"why\">g acts first, and its output becomes the input of f.</span>\n        <div class=\"ar\">g بتشتغل الأول، وناتجها بيبقى مدخل f.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">(g ∘ f)(x) = g(f(x)) = g(x + 3) = (x + 3)²</span>\n        <span class=\"why\">Now f acts first, and its output is squared.</span>\n        <div class=\"ar\">هنا f بتشتغل الأول، وناتجها بيتربع.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>They are different: at x = 1 the first gives 4 and the second gives 16.\n        <span class=\"why\">One numerical difference is enough to prove the two functions are not equal.</span>\n        <div class=\"ar\">الاتنين مختلفين: عند x = 1 الأولى ٤ والتانية ١٦. فرق عددي واحد كفاية لإثبات إن الدالتين مش متساويتين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">f ∘ g ≠ g ∘ f</span>. The order is part of the meaning, exactly as in a pipeline where each stage feeds the next.\n      <div class=\"ar\">الخلاصة: التركيب مش إبدالي. الترتيب جزء من المعنى، زي خط إنتاج كل مرحلة بتغذي اللي بعدها.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Link to the inverse.</b> For a bijection, composing with its inverse in either order returns the input: <span class=\"mth\">f⁻¹ ∘ f = id</span> and <span class=\"mth\">f ∘ f⁻¹ = id</span>. That identity function is the next section.</p>\n  </div>\n  <div class=\"ar\"><b>الربط بالعكسية:</b> في التقابل، التركيب مع العكسية في أي اتجاه بيرجّع المدخل. ودالة المحايدة دي هي القسم الجاي.</div>\n</div>"
    },
    {
     "id": "identity",
     "title": "الدالة المحايدة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>The identity function <span class=\"g\">الدالة المحايدة</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">الدالة اللي مبتعملش حاجة: بتاخد x وترجّع x.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>identity function</b> on A is <span class=\"mth\">id_A(x) = x</span> for every x in A. It is a bijection from A to A, and it is the neutral element of composition: <span class=\"mth\">f ∘ id = f</span> and <span class=\"mth\">id ∘ f = f</span>.</p>\n  </div>\n  <div class=\"ar\"><b>الدالة المحايدة</b> على A هي <span class=\"mth\">id_A(x) = x</span> لكل x في A. وهي تقابل من A لـA، وهي العنصر المحايد في التركيب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It plays the role that 1 plays in multiplication and 0 in addition: composing with it changes nothing. That is why the inverse pair is written <span class=\"mth\">f⁻¹ ∘ f = id</span>, \"the composition returns the identity\".</p>\n  </div>\n  <div class=\"ar\">بتلعب دور الـ١ في الضرب والـ٠ في الجمع: التركيب معاها ما بيغيرش حاجة. وعشان كده زوج العكسية بيتكتب <span class=\"mth\">f⁻¹ ∘ f = id</span>، يعني «التركيب بيرجّع المحايدة».</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>In code.</b> The identity function is the function that returns its argument: <span class=\"mth\">id = x =&gt; x</span>. It looks useless and it appears everywhere in functional code as the do-nothing step that keeps a pipeline well typed.</p>\n  </div>\n  <div class=\"ar\"><b>في الكود:</b> الدالة المحايدة هي اللي بترجّع باراميترها زي ما هو. شكلها بلا فايدة وبتظهر في كل مكان في البرمجة الوظيفية كخطوة «من غير تغيير» بتحافظ على نوع السلسلة.</div>\n</div>"
    },
    {
     "id": "graphs",
     "title": "الرسوم البيانية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Graphs of functions <span class=\"g\">الرسوم البيانية</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">اختبار الخط الرأسي بيقول دالة ولا لأ، والخط الأفقي بيقول واحد-لواحد ولا لأ.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The graph of <span class=\"mth\">f : ℝ → ℝ</span> is the set of points <span class=\"mth\">(x, f(x))</span>. Because a function gives one output per input, no vertical line can meet the graph twice.</p>\n  </div>\n  <div class=\"ar\">رسم <span class=\"mth\">f : ℝ → ℝ</span> هو مجموعة النقط <span class=\"mth\">(x, f(x))</span>. ولأن الدالة بتدي مخرج واحد لكل مدخل، مفيش خط رأسي يقطع الرسم مرتين.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Test</th><th>What it proves</th></tr>\n  <tr><td>Vertical line meets the graph once</td><td>It is a function</td></tr>\n  <tr><td>Horizontal line meets the graph once</td><td>It is one-to-one</td></tr>\n  <tr><td>Every horizontal line in the codomain meets it</td><td>It is onto</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The vertical line test fails for a circle, which is why a circle is a relation and not a function. The horizontal line test fails for a parabola, which is why <span class=\"mth\">x²</span> is not one-to-one on ℝ.</p>\n  </div>\n  <div class=\"ar\">اختبار الخط الرأسي بيفشل مع الدايرة، وعشان كده الدايرة علاقة مش دالة. والخط الأفقي بيفشل مع القطع المكافئ، وعشان كده x² مش واحد-لواحد على ℝ.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Restricting the domain can fix both failures: <span class=\"mth\">x²</span> on <span class=\"mth\">[0, ∞)</span> passes the horizontal test, so it becomes one-to-one and gains an inverse, the square root.</p>\n  </div>\n  <div class=\"ar\">حصر المجال بيصلّح الإخفاقين: x² على [0, ∞) بتنجح في اختبار الأفقي، فتبقى واحد-لواحد ويكون ليها عكسية، وهي الجذر التربيعي.</div>\n</div>"
    },
    {
     "id": "floor",
     "title": "الأرضية والسقف والمضروب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Floor, ceiling, factorial <span class=\"g\">الأرضية والسقف والمضروب</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Functions</span>\n  <span class=\"lead\">تلات دوال بتتحسب كتير في الخوارزميات، وكل واحدة ليها تعريف دقيق.</span>\n</div>\n\n<dl class=\"law\">\n  <dt>⌊x⌋</dt><dd>floor: the greatest integer ≤ x</dd>\n  <dt>⌈x⌉</dt><dd>ceiling: the smallest integer ≥ x</dd>\n  <dt>n!</dt><dd>factorial: n · (n−1) · … · 1, with 0! = 1</dd>\n</dl>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For a positive non-integer, floor goes down and ceiling goes up: <span class=\"mth\">⌊2.7⌋ = 2</span> and <span class=\"mth\">⌈2.7⌉ = 3</span>. For a negative number, \"down\" means more negative: <span class=\"mth\">⌊−2.3⌋ = −3</span>, not −2.</p>\n  </div>\n  <div class=\"ar\">لعدد موجب مش صحيح، الأرضية بتنزل والسقف بيطلع: <span class=\"mth\">⌊2.7⌋ = 2</span> و<span class=\"mth\">⌈2.7⌉ = 3</span>. أما للعدد السالب فـ«النزول» معناه أكثر سلبية: <span class=\"mth\">⌊−2.3⌋ = −3</span> مش −2.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If x is already an integer, all four coincide: <span class=\"mth\">⌊x⌋ = ⌈x⌉ = x</span>. That is why the definitions say \"greatest integer ≤ x\" rather than \"remove the decimals\", which is wrong for negatives.</p>\n  </div>\n  <div class=\"ar\">لو x عدد صحيح، فالأربعة بيتفقوا: الأرضية = السقف = x. وعشان كده التعريف بيقول «أكبر عدد صحيح ≤ x» مش «شيل الكسر»، لأن التانية غلط في السالب.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 9</span><h4>Evaluate floor, ceiling and factorial</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Evaluate <span class=\"mth\">⌊7/2⌋</span>, <span class=\"mth\">⌈7/2⌉</span>, <span class=\"mth\">⌊−1/2⌋</span> and <span class=\"mth\">5!</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div><span class=\"mth\">7/2 = 3.5</span>, so <span class=\"mth\">⌊3.5⌋ = 3</span> and <span class=\"mth\">⌈3.5⌉ = 4</span>.\n        <span class=\"why\">The floor is the integer below, the ceiling the integer above.</span>\n        <div class=\"ar\">7/2 = 3.5، فالأرضية ٣ والسقف ٤.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">−1/2 = −0.5</span>, and the greatest integer ≤ −0.5 is −1.\n        <span class=\"why\">Moving toward zero would give 0, which is greater than −0.5 and therefore not allowed.</span>\n        <div class=\"ar\">−1/2 = −0.5، وأكبر عدد صحيح ≤ −0.5 هو −1. التحرك ناحية الصفر كان هيدي ٠، و٠ أكبر من −0.5 فمش مسموح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">5! = 5 · 4 · 3 · 2 · 1 = 120</span>\n        <span class=\"why\">Multiply down to 1, and do not stop at 2.</span>\n        <div class=\"ar\">نضرب نازل لحد ١، ومتوقفش عند ٢.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 3, 4, −1, 120. In computing these appear constantly: <span class=\"mth\">⌈n/2⌉</span> is the height of a balanced binary tree with n leaves, and the floor is used in hashing and indexing.\n      <div class=\"ar\">الخلاصة: ٣ و٤ و−١ و١٢٠. وفي الحاسبات بيظهروا دايماً: السقف لـn/2 هو ارتفاع شجرة ثنائية متوازنة، والأرضية بتستخدم في الهاش والفهرسة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "sequences",
     "title": "المتتابعات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Sequences <span class=\"g\">المتتابعات</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Sequences</span>\n  <span class=\"lead\">دالة مجالها أعداد صحيحة: كل موضع ليه قيمة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>sequence</b> is a function whose domain is a set of integers, usually <span class=\"mth\">{1, 2, 3, …}</span> or <span class=\"mth\">{0, 1, 2, …}</span>. We write <span class=\"mth\">a₁, a₂, a₃, …</span> and call <span class=\"mth\">aₙ</span> the general term.</p>\n  </div>\n  <div class=\"ar\"><b>المتتابعة</b> دالة مجالها أعداد صحيحة، عادةً {1, 2, 3, …} أو {0, 1, 2, …}. بنكتب <span class=\"mth\">a₁, a₂, a₃, …</span> و<span class=\"mth\">aₙ</span> اسمها الحد العام.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two ways to define one: a <b>closed formula</b> such as <span class=\"mth\">aₙ = 2n + 1</span>, or a <b>recurrence</b> such as <span class=\"mth\">aₙ = aₙ₋₁ + 2</span> with a starting value. The first computes any term directly; the second needs the previous ones.</p>\n  </div>\n  <div class=\"ar\">طريقتين لتعريفها: <b>صيغة مغلقة</b> زي <span class=\"mth\">aₙ = 2n + 1</span>، أو <b>علاقة متكررة</b> زي <span class=\"mth\">aₙ = aₙ₋₁ + 2</span> مع قيمة بداية. الأولى بتحسب أي حد مباشرة، والتانية محتاجة الحدود السابقة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 10</span><h4>From a formula to terms</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Write the first four terms of <span class=\"mth\">aₙ = n² − 1</span> for n ≥ 1, and find <span class=\"mth\">a₁₀</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Substitute n = 1, 2, 3, 4: 0, 3, 8, 15.\n        <span class=\"why\">The index is the input and the value is the output, exactly like any function.</span>\n        <div class=\"ar\">نعوّض n = ١، ٢، ٣، ٤: ٠، ٣، ٨، ١٥. الفهرس هو المدخل والقيمة هي المخرج، زي أي دالة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The differences are 3, 5, 7, which increase by 2 each time.\n        <span class=\"why\">A constant second difference means the formula is quadratic, which matches n².</span>\n        <div class=\"ar\">الفروق ٣ و٥ و٧، بتزيد ٢ كل مرة. ثبات الفرق التاني معناه إن الصيغة تربيعية، وده يطابق n².</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">a₁₀ = 100 − 1 = 99</span>\n        <span class=\"why\">A closed formula gives any term without computing the nine before it.</span>\n        <div class=\"ar\">a₁₀ = ١٠٠ − ١ = ٩٩، والصيغة المغلقة بتدي أي حد من غير حساب اللي قبله.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the terms are 0, 3, 8, 15, … and a₁₀ = 99. This sequence is the topic of Lecture 6, where recurrences and closed formulas are connected properly.\n      <div class=\"ar\">الخلاصة: الحدود ٠ و٣ و٨ و١٥، وa₁₀ = ٩٩. والمتتابعة دي موضوع المحاضرة ٦، اللي بتربط العلاقات المتكررة بالصيغ المغلقة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "arith-geo",
     "title": "الحسابية والهندسية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Arithmetic and geometric progressions <span class=\"g\">الحسابية والهندسية</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Sequences</span>\n  <span class=\"lead\">الفرق الثابت أو النسبة الثابتة، والقانون اللي بيجمع أي عدد من الحدود.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Type</th><th>Rule</th><th>General term</th><th>Sum of n terms</th></tr>\n  <tr><td>Arithmetic</td><td>add d each step</td><td>a + (n−1)d</td><td>n(2a + (n−1)d)/2</td></tr>\n  <tr><td>Geometric</td><td>multiply by r each step</td><td>a·rⁿ⁻¹</td><td>a(rⁿ − 1)/(r − 1), r ≠ 1</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The difference between them is addition versus multiplication: <span class=\"mth\">2, 5, 8, 11</span> is arithmetic with d = 3, and <span class=\"mth\">2, 6, 18, 54</span> is geometric with r = 3. Both grow, and the geometric one grows much faster.</p>\n  </div>\n  <div class=\"ar\">الفرق بينهم جمع مقابل ضرب: ٢، ٥، ٨، ١١ حسابية بفرق ٣، و٢، ٦، ١٨، ٥٤ هندسية بنسبة ٣. الاتنين بيكبروا، والهندسية بتكبر أسرع بكتير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Both sum formulas come from one trick: pair the first term with the last, the second with the second last, and notice every pair has the same total. That is why the arithmetic sum is (number of terms) × (average of the ends).</p>\n  </div>\n  <div class=\"ar\">قانوني المجموع جايين من حيلة واحدة: اجمع الحد الأول مع الأخير، والتاني مع قبل الأخير، ولاحظ إن كل زوج ليه نفس المجموع. وعشان كده مجموع الحسابية = عدد الحدود × متوسط الطرفين.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 11</span><h4>Sum both kinds</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find the sum of the first 20 terms of the arithmetic sequence 3, 7, 11, … and the sum of the first 6 terms of the geometric sequence 2, 6, 18, …</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Arithmetic: a = 3, d = 4, n = 20, so the sum is 20(2·3 + 19·4)/2.\n        <span class=\"why\">Substituting into the formula avoids adding twenty numbers by hand.</span>\n        <div class=\"ar\">الحسابية: a = ٣ و d = ٤ و n = ٢٠، فالمجموع ٢٠(٦ + ٧٦)/٢.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>= 10 × 82 = 820.\n        <span class=\"why\">The factor n/2 = 10 multiplies the whole bracket.</span>\n        <div class=\"ar\">= ١٠ × ٨٢ = ٨٢٠، لأن n/2 = ١٠ بتضرب القوس كله.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Geometric: a = 2, r = 3, n = 6, so the sum is 2(3⁶ − 1)/(3 − 1) = 2(729 − 1)/2 = 728.\n        <span class=\"why\">3⁶ = 729, and the division by r − 1 = 2 cancels the factor 2 outside.</span>\n        <div class=\"ar\">الهندسية: a = ٢ و r = ٣ و n = ٦، فالمجموع 2(729 − 1)/2 = ٧٢٨.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 820 and 728. Check the growth: six geometric terms already sum to almost as much as twenty arithmetic terms, which is the point of the comparison.\n      <div class=\"ar\">الخلاصة: ٨٢٠ و٧٢٨. وقارن النمو: ستة حدود هندسية مجموعها قريب من عشرين حد حسابي، وده مغزى المقارنة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "matrices",
     "title": "المصفوفات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٥</span>\n  <h2>Matrices <span class=\"g\">المصفوفات</span></h2>\n  <span class=\"en2\">Lecture 5 · Chapter 1 · Matrices</span>\n  <span class=\"lead\">جدول أرقام، وعملياته ليها قواعد ثابتة. الضرب مش زي الجمع.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>matrix</b> is a rectangular array of numbers. An m × n matrix has m rows and n columns. Two matrices are equal only when they have the same size and the same entry in every position.</p>\n  </div>\n  <div class=\"ar\"><b>المصفوفة</b> جدول أرقام مستطيل. مصفوفة m × n ليها m صف و n عمود. ومصفوفتين متساويتين بس لما يكونوا بنفس الحجم وكل عنصر في مكانه متساوي.</div>\n</div>\n\n<dl class=\"law\">\n  <dt>A + B</dt><dd>add entry by entry, same size only</dd>\n  <dt>cA</dt><dd>multiply every entry by the scalar c</dd>\n  <dt>A·B</dt><dd>row of A times column of B, sizes must match</dd>\n  <dt>Aᵀ</dt><dd>transpose: rows become columns</dd>\n  <dt>I</dt><dd>identity matrix: 1s on the diagonal, 0 elsewhere</dd>\n</dl>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Matrix multiplication is not commutative.</b> In general <span class=\"mth\">AB ≠ BA</span>, and one of the products may not even be defined, because the inner sizes must agree: <span class=\"mth\">A(m × n)</span> times <span class=\"mth\">B(n × p)</span> gives an <span class=\"mth\">m × p</span> matrix.</p>\n  </div>\n  <div class=\"ar\"><b>ضرب المصفوفات مش إبدالي.</b> عمومًا AB ≠ BA، وممكن واحد من الضربين مش معرّف أصلًا، لأن الأبعاد الداخلية لازم تتطابق: A بحجم m × n في B بحجم n × p بيدي m × p.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 12</span><h4>Multiply two matrices</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">A = [[1, 2], [3, 4]]</span> and <span class=\"mth\">B = [[0, 1], [1, 0]]</span>. Find <span class=\"mth\">AB</span> and <span class=\"mth\">BA</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Entry (1,1) of AB: row 1 of A · column 1 of B = 1·0 + 2·1 = 2.\n        <span class=\"why\">Each entry is a dot product of a row and a column, not a single multiplication.</span>\n        <div class=\"ar\">العنصر (١،١): صف ١ من A في عمود ١ من B = ٠ + ٢ = ٢. كل عنصر حاصل ضرب قياسي لصف وعمود، مش ضرب واحد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Continuing: <span class=\"mth\">AB = [[2, 1], [4, 3]]</span>\n        <span class=\"why\">Four entries, each a row-column dot product.</span>\n        <div class=\"ar\">نكمل: AB = [[2, 1], [4, 3]]، أربع عناصر وكل واحد حاصل ضرب صف في عمود.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">BA = [[3, 4], [1, 2]]</span>, which is different from AB.\n        <span class=\"why\">B swaps the columns of A, so the order of the operation matters.</span>\n        <div class=\"ar\">BA = [[3, 4], [1, 2]] وهي مختلفة عن AB، لأن B بتبدل أعمدة A، فترتيب العملية مهم.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> AB ≠ BA even for these small matrices. The identity matrix I is the exception that behaves like 1: <span class=\"mth\">AI = IA = A</span>.\n      <div class=\"ar\">الخلاصة: AB ≠ BA حتى للمصفوفات الصغيرة دي. والمحايدة I هي الاستثناء اللي بتعمل زي الـ١: AI = IA = A.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٦</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 5 · quick review</span>\n  <span class=\"lead\">مراجعة الدوال والمتتابعات والمصفوفات في صفحة واحدة.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Property</th><th>Test</th><th>Needs</th></tr>\n  <tr><td>Is a function</td><td>one output per input</td><td>every input assigned</td></tr>\n  <tr><td>One-to-one</td><td>f(a) = f(b) ⟹ a = b</td><td>no repeated outputs</td></tr>\n  <tr><td>Onto</td><td>every b has a preimage</td><td>range = codomain</td></tr>\n  <tr><td>Bijection</td><td>both of the above</td><td>inverse exists</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks here.</b></p>\n    <ol>\n      <li>Confusing the codomain with the range.</li>\n      <li>Calling a relation a function when one input has two outputs.</li>\n      <li>Proving one-to-one by testing one example instead of using the definition.</li>\n      <li>Answering \"onto\" without checking which codomain the question declared.</li>\n      <li>Writing an inverse for a function that is not a bijection.</li>\n      <li>Reading <span class=\"mth\">f ∘ g</span> left to right, so applying f first.</li>\n      <li>Computing floor of a negative number by dropping the sign.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات هنا:</b> الخبط بين المجال المقابل والمدى، تسمية علاقة دالة مع إن مدخل ليه مخرجين، إثبات واحد-لواحد بمثال بدل التعريف، الحكم بالشمول من غير مراجعة المقابل المعلن، كتابة عكسية لدالة مش تقابل، قراءة f ∘ g من الشمال لليمين، وحساب الأرضية لعدد سالب بإسقاط الإشارة.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٦: العلاقات المتكررة والاستقراء. إزاي المتتابعة تتعرّف بقاعدة بترجع لنفسها، وإزاي توصل منها لصيغة مغلقة وتثبتها.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: الدوال، واحد-لواحد، الشمول، التركيب، والمتتابعات.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A rule that sends each student to all his phone numbers is:",
     "qAr": "قاعدة بتبعت كل طالب لكل أرقام تليفونه تكون:",
     "opts": [
      "a function",
      "not a function",
      "a bijection",
      "an inverse"
     ],
     "optsAr": [
      "دالة",
      "مش دالة",
      "تقابل",
      "عكسية"
     ],
     "a": 1,
     "why": "One student may have two numbers, so one input produces two outputs. A function must give exactly one output per input.",
     "whyAr": "الطالب ممكن يكون ليه رقمين، فالمدخل الواحد بيدي مخرجين. والدالة لازم تدي مخرج واحد بالظبط لكل مدخل.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "For f : ℝ → ℝ with f(x) = x² + 1, the range is:",
     "qAr": "للدالة f : ℝ → ℝ حيث f(x) = x² + 1، المدى هو:",
     "opts": [
      "ℝ",
      "[1, ∞)",
      "[0, ∞)",
      "(1, ∞)"
     ],
     "optsAr": [
      "ℝ",
      "[1, ∞)",
      "[0, ∞)",
      "(1, ∞)"
     ],
     "a": 1,
     "why": "x² is at least 0, so f(x) is at least 1, and every value from 1 upward is reached. The codomain is ℝ but the range is smaller.",
     "whyAr": "x² على الأقل ٠، فـf(x) على الأقل ١، وكل قيمة من ١ وطالع بتتحقق. والمجال المقابل ℝ لكن المدى أصغر.",
     "sec": "domain"
    },
    {
     "type": "mc",
     "q": "The codomain of a function is:",
     "qAr": "المجال المقابل للدالة هو:",
     "opts": [
      "the set of outputs that actually occur",
      "the declared set of possible outputs",
      "the set of inputs",
      "the set of preimages"
     ],
     "optsAr": [
      "مجموعة المخرجات اللي بتتحقق فعلاً",
      "المجموعة المعلنة للمخرجات الممكنة",
      "مجموعة المدخلات",
      "مجموعة السوابق"
     ],
     "a": 1,
     "why": "The codomain is declared by the arrow notation, while the range is what actually comes out. The range is always a subset of the codomain.",
     "whyAr": "المجال المقابل بيتعلن في الترميز، أما المدى فهو اللي بيطلع فعلاً. والمدى دايماً مجموعة جزئية من المقابل.",
     "sec": "domain"
    },
    {
     "type": "mc",
     "q": "f(x) = x²/x and g(x) = x are:",
     "qAr": "f(x) = x²/x و g(x) = x تكونان:",
     "opts": [
      "equal functions on ℝ",
      "different because the domains differ",
      "equal only at x = 0",
      "both undefined everywhere"
     ],
     "optsAr": [
      "دالتين متساويتين على ℝ",
      "مختلفتين لأن المجالين مختلفين",
      "متساويتين عند x = 0 بس",
      "غير معرّفتين في كل مكان"
     ],
     "a": 1,
     "why": "f is undefined at x = 0, so its domain is ℝ − {0}, while g is defined on all of ℝ. Equal functions must share the same domain.",
     "whyAr": "f غير معرّفة عند x = 0 فمجالها ℝ − {0}، بينما g معرّفة على ℝ كلها. والدوال المتساوية لازم يكون مجالها واحد.",
     "sec": "notation"
    },
    {
     "type": "mc",
     "q": "To prove that f is one-to-one you must show:",
     "qAr": "لإثبات إن f واحد-لواحد لازم تبيّن:",
     "opts": [
      "f(a) = f(b) whenever a = b",
      "a = b whenever f(a) = f(b)",
      "f is increasing",
      "one example with different outputs"
     ],
     "optsAr": [
      "f(a) = f(b) كلما a = b",
      "a = b كلما f(a) = f(b)",
      "إن f تزايدية",
      "مثال واحد بمخرجات مختلفة"
     ],
     "a": 1,
     "why": "The definition starts from equal outputs and forces equal inputs. The first option is trivially true for every function and proves nothing.",
     "whyAr": "التعريف بيبدأ من تساوي المخرجات ويفرض تساوي المدخلات. والخيار الأول صحيح بشكل بديهي لأي دالة وما بيثبتش حاجة.",
     "sec": "injective"
    },
    {
     "type": "mc",
     "q": "f(x) = 2x + 1 on ℝ is:",
     "qAr": "f(x) = 2x + 1 على ℝ تكون:",
     "opts": [
      "one-to-one only",
      "onto only",
      "a bijection",
      "neither"
     ],
     "optsAr": [
      "واحد-لواحد بس",
      "شاملة بس",
      "تقابل",
      "ولا واحدة"
     ],
     "a": 2,
     "why": "2a + 1 = 2b + 1 gives a = b, and for any real y the value x = (y − 1)/2 is a preimage, so it is both.",
     "whyAr": "من 2a + 1 = 2b + 1 يبقى a = b، ولأي y حقيقي فيه x = (y − 1)/2 كسابقة، فهي الاتنين.",
     "sec": "injective"
    },
    {
     "type": "mc",
     "q": "f(x) = 2x + 1 from ℤ to ℤ is:",
     "qAr": "f(x) = 2x + 1 من ℤ إلى ℤ تكون:",
     "opts": [
      "a bijection",
      "one-to-one but not onto",
      "onto but not one-to-one",
      "neither"
     ],
     "optsAr": [
      "تقابل",
      "واحد-لواحد ومش شاملة",
      "شاملة ومش واحد-لواحد",
      "ولا واحدة"
     ],
     "a": 1,
     "why": "Equal outputs still force equal inputs, so it is one-to-one. But even numbers have no integer preimage, since (4 − 1)/2 is not an integer, so it is not onto.",
     "whyAr": "تساوي المخرجات لسه بيفرض تساوي المدخلات، فهي واحد-لواحد. لكن الأعداد الزوجية ملهاش سابقة صحيحة، فمش شاملة.",
     "sec": "injective"
    },
    {
     "type": "mc",
     "q": "A function has an inverse if and only if it is:",
     "qAr": "الدالة ليها عكسية إذا وفقط إذا كانت:",
     "opts": [
      "one-to-one",
      "onto",
      "a bijection",
      "linear"
     ],
     "optsAr": [
      "واحد-لواحد",
      "شاملة",
      "تقابل",
      "خطية"
     ],
     "a": 2,
     "why": "One-to-one gives a unique preimage and onto guarantees that a preimage exists at all, so both are needed together.",
     "whyAr": "واحد-لواحد بتضمن سابقة وحيدة، والشمول بيضمن إن السابقة موجودة أصلًا، فالاتنين مطلوبين مع بعض.",
     "sec": "inverse"
    },
    {
     "type": "mc",
     "q": "The inverse of f(x) = 3x + 2 is:",
     "qAr": "عكسية f(x) = 3x + 2 هي:",
     "opts": [
      "(x + 2)/3",
      "(x − 2)/3",
      "3x − 2",
      "1/(3x + 2)"
     ],
     "optsAr": [
      "(x + 2)/3",
      "(x − 2)/3",
      "3x − 2",
      "1/(3x + 2)"
     ],
     "a": 1,
     "why": "Solve y = 3x + 2 for x: x = (y − 2)/3, then rename y to x. The reciprocal 1/(3x + 2) is not the inverse function.",
     "whyAr": "نحل y = 3x + 2 لـx: x = (y − 2)/3 وبعدين نبدل الاسم. والمقلوب 1/(3x+2) مش الدالة العكسية.",
     "sec": "inverse"
    },
    {
     "type": "mc",
     "q": "If f(x) = x + 3 and g(x) = x², then (f ∘ g)(x) is:",
     "qAr": "لو f(x) = x + 3 و g(x) = x²، فإن (f ∘ g)(x) =",
     "opts": [
      "x² + 3",
      "(x + 3)²",
      "x² + 3x",
      "x³ + 3"
     ],
     "optsAr": [
      "x² + 3",
      "(x + 3)²",
      "x² + 3x",
      "x³ + 3"
     ],
     "a": 0,
     "why": "Composition applies g first, so x becomes x², and then f adds 3, giving x² + 3.",
     "whyAr": "التركيب بيطبق g الأول، فـx تبقى x²، وبعدين f تضيف ٣، فيطلع x² + 3.",
     "sec": "compose"
    },
    {
     "type": "mc",
     "q": "(f ∘ g)(x) and (g ∘ f)(x) are:",
     "qAr": "(f ∘ g)(x) و (g ∘ f)(x) تكونان:",
     "opts": [
      "always equal",
      "usually different",
      "equal only at x = 0",
      "both undefined"
     ],
     "optsAr": [
      "متساويتين دايماً",
      "مختلفتين عادةً",
      "متساويتين عند x = 0 بس",
      "غير معرّفتين"
     ],
     "a": 1,
     "why": "Composition is not commutative in general: with f(x) = x + 3 and g(x) = x², one gives x² + 3 and the other (x + 3)².",
     "whyAr": "التركيب مش إبدالي عمومًا: بـf(x) = x + 3 و g(x) = x²، واحدة بتدي x² + 3 والتانية (x + 3)².",
     "sec": "compose"
    },
    {
     "type": "mc",
     "q": "The identity function on A satisfies:",
     "qAr": "الدالة المحايدة على A تحقق:",
     "opts": [
      "id(x) = 0",
      "id(x) = 1",
      "id(x) = x",
      "id(x) = −x"
     ],
     "optsAr": [
      "id(x) = 0",
      "id(x) = 1",
      "id(x) = x",
      "id(x) = −x"
     ],
     "a": 2,
     "why": "The identity returns its argument unchanged, which makes it the neutral element of composition.",
     "whyAr": "المحايدة بترجّع مدخلها زي ما هو، وعشان كده هي العنصر المحايد في التركيب.",
     "sec": "identity"
    },
    {
     "type": "mc",
     "q": "A graph represents a function when:",
     "qAr": "الرسم بيمثل دالة لما:",
     "opts": [
      "every horizontal line meets it once",
      "no vertical line meets it twice",
      "it passes through the origin",
      "it is a straight line"
     ],
     "optsAr": [
      "كل خط أفقي يقطعه مرة",
      "مفيش خط رأسي يقطعه مرتين",
      "بيعدي من نقطة الأصل",
      "هو خط مستقيم"
     ],
     "a": 1,
     "why": "One output per input means a vertical line cannot hit two points, which is the vertical line test.",
     "whyAr": "مخرج واحد لكل مدخل معناه إن الخط الرأسي مستحيل يقطع نقطتين، وده اختبار الخط الرأسي.",
     "sec": "graphs"
    },
    {
     "type": "mc",
     "q": "The value of ⌊−2.3⌋ is:",
     "qAr": "قيمة ⌊−2.3⌋ هي:",
     "opts": [
      "−2",
      "−3",
      "2",
      "−2.3"
     ],
     "optsAr": [
      "−2",
      "−3",
      "2",
      "−2.3"
     ],
     "a": 1,
     "why": "The floor is the greatest integer less than or equal to −2.3, and −3 is below it while −2 is above it.",
     "whyAr": "الأرضية أكبر عدد صحيح أصغر من أو يساوي −2.3، و−3 تحته و−2 فوقه.",
     "sec": "floor"
    },
    {
     "type": "mc",
     "q": "The value of ⌈7/2⌉ is:",
     "qAr": "قيمة ⌈7/2⌉ هي:",
     "opts": [
      "3",
      "3.5",
      "4",
      "7"
     ],
     "optsAr": [
      "3",
      "3.5",
      "4",
      "7"
     ],
     "a": 2,
     "why": "7/2 = 3.5, and the ceiling is the smallest integer greater than or equal to it, which is 4.",
     "whyAr": "7/2 = 3.5، والسقف أصغر عدد صحيح أكبر من أو يساوي، وهو ٤.",
     "sec": "floor"
    },
    {
     "type": "mc",
     "q": "5! equals:",
     "qAr": "5! تساوي:",
     "opts": [
      "25",
      "120",
      "60",
      "720"
     ],
     "optsAr": [
      "٢٥",
      "١٢٠",
      "٦٠",
      "٧٢٠"
     ],
     "a": 1,
     "why": "5! = 5 · 4 · 3 · 2 · 1 = 120. The value 720 is 6!.",
     "whyAr": "5! = ٥ × ٤ × ٣ × ٢ × ١ = ١٢٠، و٧٢٠ هي 6!.",
     "sec": "floor"
    },
    {
     "type": "mc",
     "q": "A sequence is:",
     "qAr": "المتتابعة هي:",
     "opts": [
      "a function whose domain is a set of integers",
      "a set of unordered elements",
      "a relation on a set",
      "a matrix with one row"
     ],
     "optsAr": [
      "دالة مجالها أعداد صحيحة",
      "مجموعة عناصر غير مرتبة",
      "علاقة على مجموعة",
      "مصفوفة بصف واحد"
     ],
     "a": 0,
     "why": "A sequence assigns a value to each index, which is exactly a function with an integer domain.",
     "whyAr": "المتتابعة بتخصص قيمة لكل فهرس، وده بالظبط دالة مجالها أعداد صحيحة.",
     "sec": "sequences"
    },
    {
     "type": "mc",
     "q": "The sequence 2, 6, 18, 54 is:",
     "qAr": "المتتابعة ٢، ٦، ١٨، ٥٤ هي:",
     "opts": [
      "arithmetic with d = 4",
      "geometric with r = 3",
      "arithmetic with d = 3",
      "neither"
     ],
     "optsAr": [
      "حسابية بفرق ٤",
      "هندسية بنسبة ٣",
      "حسابية بفرق ٣",
      "ولا واحدة"
     ],
     "a": 1,
     "why": "Each term is the previous one multiplied by 3, which is the definition of a geometric sequence.",
     "whyAr": "كل حد = اللي قبله × ٣، وده تعريف المتتابعة الهندسية.",
     "sec": "arith-geo"
    },
    {
     "type": "mc",
     "q": "The sum of the first 20 terms of 3, 7, 11, … is:",
     "qAr": "مجموع أول ٢٠ حد من ٣، ٧، ١١، … هو:",
     "opts": [
      "820",
      "800",
      "1640",
      "410"
     ],
     "optsAr": [
      "٨٢٠",
      "٨٠٠",
      "١٦٤٠",
      "٤١٠"
     ],
     "a": 0,
     "why": "With a = 3, d = 4, n = 20: sum = 20(2·3 + 19·4)/2 = 10 × 82 = 820.",
     "whyAr": "بـa = ٣ و d = ٤ و n = ٢٠: المجموع = ٢٠(٦ + ٧٦)/٢ = ١٠ × ٨٢ = ٨٢٠.",
     "sec": "arith-geo"
    },
    {
     "type": "mc",
     "q": "For matrices A and B, which statement is true in general?",
     "qAr": "للمصفوفتين A و B، أنهي عبارة صح عمومًا؟",
     "opts": [
      "AB = BA always",
      "AB = BA when both are 2×2",
      "AB ≠ BA in general",
      "AB is always defined"
     ],
     "optsAr": [
      "AB = BA دايماً",
      "AB = BA لما الاتنين 2×2",
      "AB ≠ BA عمومًا",
      "AB معرّف دايماً"
     ],
     "a": 2,
     "why": "Matrix multiplication is not commutative, and it may not even be defined when the inner dimensions do not match.",
     "whyAr": "ضرب المصفوفات مش إبدالي، وممكن يكون غير معرّف أصلًا لو الأبعاد الداخلية مش متطابقة.",
     "sec": "matrices"
    },
    {
     "type": "mc",
     "q": "The transpose of a matrix:",
     "qAr": "تبديل المصفوفة (transpose):",
     "opts": [
      "turns rows into columns",
      "multiplies every entry by −1",
      "swaps the first and last row only",
      "is always equal to the original"
     ],
     "optsAr": [
      "بيحوّل الصفوف لأعمدة",
      "بيضرب كل عنصر في −1",
      "بيبدل أول صف بآخر صف بس",
      "دايماً بيساوي الأصل"
     ],
     "a": 0,
     "why": "The transpose writes row i as column i, so an m × n matrix becomes n × m. A matrix equal to its transpose is symmetric.",
     "whyAr": "التبديل بيكتب الصف i كعمود i، فمصفوفة m × n تبقى n × m. والمصفوفة اللي بتساوي تبديلها اسمها متماثلة.",
     "sec": "matrices"
    }
   ]
  },
  {
   "n": 6,
   "id": "l6",
   "title": "العلاقات المتكررة والاستقراء",
   "en": "Recurrence Relations and Induction",
   "kicker": "المحاضرة ٦ · CHAPTER 2 · RECURRENCE RELATIONS",
   "h1": "العلاقات المتكررة والاستقراء الرياضي",
   "sub": "متتابعة متعرّفة بأول حدودها وقاعدة بتبني الباقي، وإزاي توصل منها لصيغة مغلقة، والاستقراء اللي بيثبتها.",
   "sections": [
    {
     "id": "what",
     "title": "العودية والعلاقة المتكررة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Recursion and recurrence relations <span class=\"g\">العودية والعلاقة المتكررة</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · Recurrence relations</span>\n  <span class=\"lead\">تعريف الشيء بنسخة أصغر منه، وقاعدة بتبني الحد الجديد من اللي قبله.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>recurrence relation</b> for a sequence defines each term using one or more earlier terms. It needs <b>initial conditions</b>: the starting values that let the rule begin.</p>\n  </div>\n  <div class=\"ar\"><b>العلاقة المتكررة</b> للمتتابعة بتعرّف كل حد باستخدام حدود سابقة. ومحتاجة <b>شروط بداية</b>: القيم اللي القاعدة تبدأ منها.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">A recurrence plus its initial conditions</span>\n  <div class=\"fx\">aₙ = aₙ₋₁ + 3, &nbsp; a₁ = 2</div>\n  <div class=\"legend\"><span><i>aₙ = aₙ₋₁ + 3</i> the rule</span><span><i>a₁ = 2</i> where it starts</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Without the initial conditions the rule produces infinitely many sequences: the same rule with a different start gives a different sequence. That is why every recurrence question comes with its starting values, and why leaving them out is an incomplete definition.</p>\n  </div>\n  <div class=\"ar\">من غير شروط البداية القاعدة بتنتج عدد لا نهائي من المتتابعات: نفس القاعدة ببداية مختلفة بتدي متتابعة مختلفة. وعشان كده كل سؤال عن العلاقات المتكررة بيجي بشروط بدايته، ونسيانها تعريف ناقص.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Everyday intuition.</b> A folder contains a subfolder with the same structure, which contains another. You understand the whole tree by understanding one level and the rule \"the same again, smaller\". That is recursion.</p>\n  </div>\n  <div class=\"ar\"><b>حدس يومي:</b> فولدر جواه فولدر بنفس الشكل، وجواه تاني. بتفهم الشجرة كلها لما تفهم مستوى واحد والقاعدة «نفس الحاجة، أصغر». ده هو العودية.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Build a sequence from its recurrence</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">aₙ = 2aₙ₋₁ + 1</span> with <span class=\"mth\">a₁ = 1</span>. Write the first five terms.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>a₁ = 1 from the initial condition.\n        <span class=\"why\">The start is given, not computed, and every later step depends on it.</span>\n        <div class=\"ar\">a₁ = ١ من شرط البداية، والبداية معطاة مش محسوبة، وكل خطوة بعدها تعتمد عليها.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>a₂ = 2·1 + 1 = 3, a₃ = 2·3 + 1 = 7.\n        <span class=\"why\">Each term uses only the term immediately before it.</span>\n        <div class=\"ar\">a₂ = ٢·١ + ١ = ٣، وa₃ = ٢·٣ + ١ = ٧. كل حد بيستخدم اللي قبله بس.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>a₄ = 15, a₅ = 31.\n        <span class=\"why\">The pattern 1, 3, 7, 15, 31 is each power of two minus 1, which is the closed formula you will prove later.</span>\n        <div class=\"ar\">a₄ = ١٥ وa₅ = ٣١. النمط ١، ٣، ٧، ١٥، ٣١ هو كل قوة للـ٢ ناقص ١، ودي الصيغة المغلقة اللي هتتثبت بعدين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 1, 3, 7, 15, 31. Computing terms is mechanical; the real work is finding and proving the closed formula.\n      <div class=\"ar\">الخلاصة: ١، ٣، ٧، ١٥، ٣١. حساب الحدود ميكانيكي، والشغل الحقيقي هو إيجاد الصيغة المغلقة وإثباتها.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "terms",
     "title": "حساب الحدود",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Computing the terms <span class=\"g\">حساب الحدود</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.1.1</span>\n  <span class=\"lead\">لما القاعدة ترجع لحدين ورا، محتاج شرطين بداية مش واحد.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If the rule reaches back <b>one</b> term, one initial condition is enough. If it reaches back <b>two</b> terms, you need two, because the second term cannot be computed from the first alone.</p>\n  </div>\n  <div class=\"ar\">لو القاعدة بترجع لحد واحد ورا، شرط بداية واحد كفاية. ولو بترجع لحدين، محتاج اتنين، لأن الحد التاني مش بيتحسب من الأول لوحده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example: <span class=\"mth\">aₙ = aₙ₋₁ + aₙ₋₂</span> with <span class=\"mth\">a₁ = 1, a₂ = 3</span> gives 1, 3, 4, 7, 11, 18, … Each term is the sum of the two before it.</p>\n  </div>\n  <div class=\"ar\">مثال: <span class=\"mth\">aₙ = aₙ₋₁ + aₙ₋₂</span> بـ<span class=\"mth\">a₁ = 1, a₂ = 3</span> بتدي ١، ٣، ٤، ٧، ١١، ١٨، … وكل حد مجموع اللي قبله.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>How many starting values are needed?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">For <span class=\"mth\">aₙ = 3aₙ₋₁ − 2aₙ₋₃</span>, how many initial conditions are required?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Find the deepest index the rule refers to: it uses aₙ₋₁ and aₙ₋₃.\n        <span class=\"why\">The count of starting values is set by the furthest back reference, not by the number of terms in the formula.</span>\n        <div class=\"ar\">دوّر على أبعد فهرس بترجع له القاعدة: بتستخدم aₙ₋₁ و aₙ₋₃. عدد شروط البداية بيتحدد بأبعد رجوع، مش بعدد الحدود في الصيغة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>The furthest back is three steps, so three initial conditions are needed: a₁, a₂, a₃.\n        <span class=\"why\">Each earlier term needed to start the chain must be supplied explicitly.</span>\n        <div class=\"ar\">أبعد رجوع تلات خطوات، فمحتاج تلات شروط بداية: a₁ وa₂ وa₃. كل حد سابق لازم لتشغيل السلسلة لازم يتعطى صريح.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>With only a₁ and a₂, computing a₄ needs a₁ which is known and a₃ which is not, so the chain stops.\n        <span class=\"why\">A missing value anywhere earlier makes every later term unreachable.</span>\n        <div class=\"ar\">بـa₁ وa₂ بس، حساب a₄ محتاج a₃ وهو مش معروف، فالسلسلة تقف. وأي قيمة ناقصة بتمنع كل اللي بعدها.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> three. The general rule: the number of initial conditions equals the largest step back in the recurrence.\n      <div class=\"ar\">الخلاصة: تلاتة. والقاعدة العامة: عدد شروط البداية = أكبر خطوة رجوع في العلاقة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "solution",
     "title": "هل دي حل؟",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Is a given sequence a solution? <span class=\"g\">هل دي حل؟</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.1.2</span>\n  <span class=\"lead\">سؤال بيتكرر: عوّض الصيغة في العلاقة، ولو الطرفين اتساووا لكل n تبقى حل.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A sequence is a <b>solution</b> of a recurrence if its terms satisfy the relation for every n in range, and also satisfy the initial conditions. Two checks: the relation, then the start.</p>\n  </div>\n  <div class=\"ar\">المتتابعة <b>حل</b> للعلاقة لو حدودها بتحقق العلاقة لكل n، وكمان بتحقق شروط البداية. تشييكين: العلاقة، وبعدها البداية.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Verify a solution</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Show that <span class=\"mth\">aₙ = 3 · 2ⁿ</span> is a solution of <span class=\"mth\">aₙ = 2aₙ₋₁</span> with <span class=\"mth\">a₀ = 3</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Check the initial condition: a₀ = 3 · 2⁰ = 3. ✓\n        <span class=\"why\">A solution must match the starting value, not only the rule.</span>\n        <div class=\"ar\">نتشيك شرط البداية: a₀ = ٣ · ١ = ٣. ✓ ولازم الحل يطابق البداية مش القاعدة بس.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Substitute into the rule: LHS = 3 · 2ⁿ, and RHS = 2(3 · 2ⁿ⁻¹) = 3 · 2ⁿ.\n        <span class=\"why\">Substituting the formula into both sides is the only honest test.</span>\n        <div class=\"ar\">نعوّض في القاعدة: الطرف الشمال 3 · 2ⁿ، واليمين 2(3 · 2ⁿ⁻¹) = 3 · 2ⁿ. والتعويض في الطرفين هو الاختبار الأمين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Both sides are identical for every n, so the sequence is a solution.\n        <span class=\"why\">Equality as expressions, not just for one value of n, is what proves it.</span>\n        <div class=\"ar\">الطرفين متطابقين لكل n، فالمتتابعة حل. والمساواة كتعبير مش لقيمة واحدة هي اللي بتثبت.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> it is a solution. By contrast <span class=\"mth\">aₙ = 3 · 3ⁿ</span> satisfies the rule but not the initial condition, so it solves a different problem.\n      <div class=\"ar\">الخلاصة: دي حل. وعلى العكس، 3 · 3ⁿ بتحقق القاعدة لكن مش شرط البداية، فبتحل مسألة تانية.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "functions",
     "title": "الدوال المعرّفة عوديًا",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Recursively defined functions <span class=\"g\">الدوال المعرّفة عوديًا</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.2</span>\n  <span class=\"lead\">دالة معرّفة بقيمة أساسية وقاعدة بترجع لنفسها.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>recursively defined function</b> has two parts: a <b>basis step</b> giving the value at the smallest input, and a <b>recursive step</b> giving the value at n in terms of smaller inputs.</p>\n  </div>\n  <div class=\"ar\">الدالة <b>المعرّفة عوديًا</b> ليها جزءين: <b>خطوة أساس</b> بتدي القيمة عند أصغر مدخل، و<b>خطوة عودية</b> بتدي القيمة عند n بدلالة مدخلات أصغر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example: <span class=\"mth\">f(0) = 1</span> and <span class=\"mth\">f(n) = n · f(n−1)</span> for n ≥ 1. This is the factorial, defined without writing the product out.</p>\n  </div>\n  <div class=\"ar\">مثال: <span class=\"mth\">f(0) = 1</span> و<span class=\"mth\">f(n) = n · f(n−1)</span> لـn ≥ 1. ده المضروب معرّف من غير ما نكتب حاصل الضرب كله.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Another: <span class=\"mth\">f(0) = 0, f(n) = f(n−1) + n</span> gives the sum of the first n integers, and its closed form is <span class=\"mth\">n(n+1)/2</span>. The recursive definition is the one a computer can run directly.</p>\n  </div>\n  <div class=\"ar\">ومثال تاني: <span class=\"mth\">f(0) = 0, f(n) = f(n−1) + n</span> بيدي مجموع أول n عدد صحيح، وصيغته المغلقة n(n+1)/2. والتعريف العودي هو اللي الكمبيوتر ينفذه مباشرة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Evaluate a recursive function</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let <span class=\"mth\">f(0) = 2</span> and <span class=\"mth\">f(n) = 3f(n−1) − 1</span>. Find <span class=\"mth\">f(3)</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Unwind from the base: f(1) = 3·2 − 1 = 5.\n        <span class=\"why\">Recursion must reach the basis before anything can be computed.</span>\n        <div class=\"ar\">نبدأ من الأساس: f(1) = ٣·٢ − ١ = ٥. والعودية لازم توصل للأساس قبل أي حساب.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>f(2) = 3·5 − 1 = 14, then f(3) = 3·14 − 1 = 41.\n        <span class=\"why\">Each step uses the value just computed, in order.</span>\n        <div class=\"ar\">f(2) = ٣·٥ − ١ = ١٤، وبعدين f(3) = ٣·١٤ − ١ = ٤١. كل خطوة بتستخدم اللي حسبناها بالترتيب.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So f(3) = 41.\n        <span class=\"why\">The order matters: computing f(3) before f(2) is impossible.</span>\n        <div class=\"ar\">إذن f(3) = ٤١، والترتيب مهم: مستحيل تحسب f(3) قبل f(2).</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 41. In code this is a recursive call with a base case; without the base case the recursion never stops, which is the stack overflow every programmer meets.\n      <div class=\"ar\">الخلاصة: ٤١. وفي الكود دي نداء عودي بحالة أساس، ومن غير حالة الأساس العودية ما بتوقفش، وده الـstack overflow اللي كل مبرمج يقابله.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "sequences",
     "title": "المتتابعات والمجموعات عوديًا",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Recursively defined sets and strings <span class=\"g\">المجموعات والسلاسل عوديًا</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.3 و2.4</span>\n  <span class=\"lead\">نفس الفكرة على المجموعات والسلاسل: أساس وقاعدة بتولّد الجديد.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A set is defined recursively by listing <b>basis elements</b> and giving <b>rules</b> that produce new elements from ones already in the set. Nothing else belongs to the set.</p>\n  </div>\n  <div class=\"ar\">المجموعة بتتعرّف عوديًا بسرد <b>عناصر الأساس</b> وإعطاء <b>قواعد</b> بتولّد عناصر جديدة من اللي موجود. ومفيش حاجة تانية تنتمي للمجموعة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example: the set S of strings over <span class=\"mth\">{0, 1}</span> that start with 0 and end with 1 can be built by: base \"01\" ∈ S, and if w ∈ S then \"0w\" ∈ S and \"w1\" ∈ S. Starting from 01 you generate 001, 011, 0001, 0011, …</p>\n  </div>\n  <div class=\"ar\">مثال: مجموعة السلاسل على {0, 1} اللي تبدأ بـ٠ وتنتهي بـ١: الأساس \"01\" في S، ولو w في S يبقى \"0w\" و\"w1\" في S. ومن 01 تولّد 001 و011 و0001 و0011…</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is exactly how a programming language's syntax is defined: a base of atoms, and production rules that build bigger expressions from smaller ones. Every parser you will ever use follows a recursive definition.</p>\n  </div>\n  <div class=\"ar\">وده بالظبط كيف بيتعرّف نحو أي لغة برمجة: أساس من العناصر الذرية، وقواعد إنتاج بتبني تعبيرات أكبر من أصغر. وأي parser هتستخدمه بيمشي على تعريف عودي.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>Generate elements</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let S be defined by: 3 ∈ S, and if x ∈ S then x + 4 ∈ S. List the first five elements and describe S.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>From 3: 7, 11, 15, 19 by repeated application.\n        <span class=\"why\">Each application uses an element already known to be in S.</span>\n        <div class=\"ar\">من ٣: ٧ و١١ و١٥ و١٩ بتطبيق متكرر. كل تطبيق بيستخدم عنصر معروف إنه في S.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So S contains 3, 7, 11, 15, 19, …\n        <span class=\"why\">The rule only adds, so nothing smaller than 3 ever appears.</span>\n        <div class=\"ar\">فالمجموعة فيها ٣ و٧ و١١ و١٥ و١٩، والقاعدة بتضيف بس، فمفيش عنصر أصغر من ٣.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Closed form: S = {4k + 3 | k ≥ 0}.\n        <span class=\"why\">Every element is 3 plus a multiple of 4, which is the same rule written as a formula.</span>\n        <div class=\"ar\">الصيغة المغلقة: S = {4k + 3 | k ≥ 0}، لأن كل عنصر ٣ + مضاعف للـ٤، ودي نفس القاعدة مكتوبة صيغة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> S = {3, 7, 11, 15, 19, …} = {4k + 3 | k ≥ 0}. Writing the closed form is what makes it possible to test membership without generating terms.\n      <div class=\"ar\">الخلاصة: المجموعة هي 3 و7 و11 و15 و19، أي {4k + 3 | k ≥ 0}. وكتابة الصيغة المغلقة هي اللي بتخلي اختبار العضوية ممكن من غير توليد حدود.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "iteration",
     "title": "التكرار للوصول لصيغة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>From a recurrence to a formula: iteration <span class=\"g\">التكرار للوصول لصيغة</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.5</span>\n  <span class=\"lead\">تفك العلاقة لحد ما توصل للأساس، وتلاقي النمط، وتكتب الصيغة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Iteration</b> means substituting the recurrence into itself repeatedly until a pattern appears: <span class=\"mth\">aₙ = aₙ₋₁ + d = aₙ₋₂ + 2d = … = a₁ + (n−1)d</span>.</p>\n  </div>\n  <div class=\"ar\"><b>التكرار</b> معناه تعويض العلاقة في نفسها مرارًا لحد ما يظهر نمط: <span class=\"mth\">aₙ = aₙ₋₁ + d = aₙ₋₂ + 2d = … = a₁ + (n−1)d</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The count of steps must be justified: after k substitutions the index has dropped by k, so to reach the base case you need n − 1 substitutions. That count is where marks are lost.</p>\n  </div>\n  <div class=\"ar\">عدد الخطوات لازم يتبرر: بعد k تعويض الفهرس نزل بمقدار k، فللوصول للأساس محتاج n − 1 تعويض. والعد ده هو مكان ضياع الدرجات.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Iterate to a closed form</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Solve <span class=\"mth\">aₙ = aₙ₋₁ + 3</span> with <span class=\"mth\">a₁ = 2</span> by iteration.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>aₙ = aₙ₋₁ + 3, and aₙ₋₁ = aₙ₋₂ + 3, so aₙ = aₙ₋₂ + 6.\n        <span class=\"why\">Each substitution adds another 3, which is the pattern being built.</span>\n        <div class=\"ar\">aₙ = aₙ₋₁ + 3، وaₙ₋₁ = aₙ₋₂ + 3، فـaₙ = aₙ₋₂ + ٦. كل تعويض بيضيف ٣ تانية، وده النمط اللي بيتبني.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>After k steps: aₙ = aₙ₋ₖ + 3k.\n        <span class=\"why\">Generalising the pattern is the key step, and it must be stated before using it.</span>\n        <div class=\"ar\">بعد k خطوة: aₙ = aₙ₋ₖ + 3k. تعميم النمط هو الخطوة المفتاحية ولازم تتكتب قبل استخدامها.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Take k = n − 1 to reach a₁: aₙ = a₁ + 3(n − 1) = 2 + 3n − 3 = 3n − 1.\n        <span class=\"why\">Stopping exactly at the base case is what turns the pattern into a formula.</span>\n        <div class=\"ar\">خد k = n − 1 للوصول لـa₁: aₙ = a₁ + 3(n − 1) = 3n − 1. والتوقف عند الأساس بالظبط هو اللي بيحوّل النمط لصيغة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Check: n = 1 gives 2 ✓, n = 2 gives 5, and the sequence is 2, 5, 8, … ✓\n        <span class=\"why\">A quick check on two terms catches most counting errors.</span>\n        <div class=\"ar\">تشييك: n = ١ بيدي ٢ ✓، وn = ٢ بيدي ٥، والمتتابعة ٢، ٥، ٨… ✓ التشييك على حدين بيكشف معظم أخطاء العد.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">aₙ = 3n − 1</span>. Iteration finds the formula; it does not prove it for all n, and that is the job of the induction in the next section.\n      <div class=\"ar\">الخلاصة: aₙ = 3n − 1. التكرار بيلاقي الصيغة، لكنه ما بيثبتهاش لكل n، وده شغل الاستقراء في القسم الجاي.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "induction",
     "title": "الاستقراء الرياضي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Mathematical induction <span class=\"g\">الاستقراء الرياضي</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.6</span>\n  <span class=\"lead\">خطوتين: الأساس، وخطوة الاستقراء. من غير الاتنين البرهان ناقص.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Induction</b> proves a statement P(n) for all n ≥ n₀ in two steps: the <b>basis</b> proves P(n₀), and the <b>inductive step</b> proves that P(k) implies P(k+1) for an arbitrary k ≥ n₀.</p>\n  </div>\n  <div class=\"ar\"><b>الاستقراء</b> بيثبت P(n) لكل n ≥ n₀ بخطوتين: <b>الأساس</b> بيثبت P(n₀)، و<b>خطوة الاستقراء</b> بتثبت إن P(k) تلزم P(k+1) لأي k ≥ n₀.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The shape of the proof</span>\n  <div class=\"fx\">P(n₀) &nbsp;and&nbsp; (P(k) ⟹ P(k+1)) &nbsp;⟹&nbsp; ∀n ≥ n₀, P(n)</div>\n  <div class=\"legend\"><span>like dominoes: the first falls, and each one knocks the next</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The domino picture is exact: the basis knocks over the first domino, and the inductive step guarantees every domino knocks the next. Without the basis nothing starts; without the step the chain breaks.</p>\n  </div>\n  <div class=\"ar\">صورة الدومينو دقيقة: الأساس بيوقع أول حجر، وخطوة الاستقراء بتضمن إن كل حجر يوقع اللي بعده. من غير الأساس مفيش بداية، ومن غير الخطوة السلسلة تتقطع.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>Induction on a sum</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Prove by induction that <span class=\"mth\">1 + 2 + … + n = n(n+1)/2</span> for all n ≥ 1.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Basis n = 1: LHS = 1, RHS = 1·2/2 = 1 ✓\n        <span class=\"why\">The basis is a direct check, not an assumption.</span>\n        <div class=\"ar\">الأساس n = ١: الشمال ١، واليمين ١·٢/٢ = ١ ✓ والأساس تشييك مباشر مش افتراض.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Assume the statement for k: 1 + … + k = k(k+1)/2.\n        <span class=\"why\">This assumption is the induction hypothesis, and it is used once, deliberately.</span>\n        <div class=\"ar\">افترض العبارة لـk: 1 + … + k = k(k+1)/2. والافتراض ده هو فرض الاستقراء وبيستخدم مرة واحدة بقصد.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Then 1 + … + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2.\n        <span class=\"why\">Adding the next term and factoring (k+1) produces exactly the statement for k+1.</span>\n        <div class=\"ar\">بعدين نجمع الحد الجاي وناخد (k+1) عامل مشترك، فيطلع بالظبط نص العبارة لـk+1.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>That is the statement for k+1, so the inductive step holds.\n        <span class=\"why\">Ending with the exact form of P(k+1) is the required conclusion.</span>\n        <div class=\"ar\">ودي العبارة لـk+1، فخطوة الاستقراء صح. والانتهاء بالشكل الدقيق لـP(k+1) هو الخاتمة المطلوبة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> by induction the formula holds for every n ≥ 1. Two steps, both named, and the hypothesis used exactly once.\n      <div class=\"ar\">الخلاصة: بالاستقراء الصيغة صح لكل n ≥ ١. خطوتين، الاتنين مسمّيين، والفرض مستخدم مرة واحدة بالظبط.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "towers",
     "title": "برج هانوي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Towers of Hanoi <span class=\"g\">برج هانوي</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.7</span>\n  <span class=\"lead\">أشهر مثال على العلاقة المتكررة، ومكان ظهورها في تحليل الخوارزميات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The puzzle: n disks of different sizes on one peg, and the task is to move them all to another peg, one disk at a time, never placing a larger disk on a smaller one. Let H(n) be the minimum number of moves.</p>\n  </div>\n  <div class=\"ar\">اللغز: n قرص بأحجام مختلفة على عمود، والمطلوب نقلهم لعمود تاني، قرص واحد كل مرة، وممنوع تحط قرص أكبر على أصغر. وH(n) أقل عدد حركات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The recurrence: to move n disks you must move the top n−1 to the spare peg, move the largest once, then move the n−1 onto it. So <span class=\"mth\">H(n) = 2H(n−1) + 1</span> with <span class=\"mth\">H(1) = 1</span>.</p>\n  </div>\n  <div class=\"ar\">العلاقة: لنقل n قرص لازم تنقل n−1 فوق لعمود مساعد، وتنقل الأكبر مرة، وبعدين تنقل n−1 عليه. فـ<span class=\"mth\">H(n) = 2H(n−1) + 1</span> بـ<span class=\"mth\">H(1) = 1</span>.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>Solve the Towers recurrence</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Solve <span class=\"mth\">H(n) = 2H(n−1) + 1</span>, <span class=\"mth\">H(1) = 1</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Iterate: H(n) = 2H(n−1) + 1 = 4H(n−2) + 2 + 1 = 8H(n−3) + 4 + 2 + 1.\n        <span class=\"why\">Each substitution doubles the previous term and adds one more 1.</span>\n        <div class=\"ar\">التكرار: كل تعويض بيضاعف الحد السابق وبيضيف ١ كمان.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>After k steps: H(n) = 2ᵏH(n−k) + (2ᵏ − 1).\n        <span class=\"why\">The added ones form the sum 1 + 2 + 4 + … + 2ᵏ⁻¹, which equals 2ᵏ − 1.</span>\n        <div class=\"ar\">بعد k خطوة: H(n) = 2ᵏH(n−k) + (2ᵏ − 1)، والواحدات المتجمعة مجموعها 1 + 2 + 4 + … = 2ᵏ − 1.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Take k = n − 1: H(n) = 2ⁿ⁻¹·1 + 2ⁿ⁻¹ − 1 = 2ⁿ − 1.\n        <span class=\"why\">Reaching the base case H(1) = 1 turns the pattern into a closed formula.</span>\n        <div class=\"ar\">خد k = n − 1: H(n) = 2ⁿ⁻¹ + 2ⁿ⁻¹ − 1 = 2ⁿ − 1. والوصول للأساس بيحوّل النمط لصيغة مغلقة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Check: H(1) = 1, H(2) = 3, H(3) = 7 ✓\n        <span class=\"why\">The formula matches the manual count for small n.</span>\n        <div class=\"ar\">تشييك: ١ و٣ و٧ ✓ والصيغة بتطابق العد اليدوي للأعداد الصغيرة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> <span class=\"mth\">H(n) = 2ⁿ − 1</span>. For 64 disks that is about 1.8 × 10¹⁹ moves, which is why the puzzle is a lesson in exponential growth rather than a practical task.\n      <div class=\"ar\">الخلاصة: H(n) = 2ⁿ − 1. ولـ٦٤ قرص يبقى حوالي 1.8 × 10¹⁹ حركة، وعشان كده اللغز درس في النمو الأسي مش مهمة عملية.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "fibonacci",
     "title": "فيبوناتشي ولوكاس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Fibonacci and Lucas <span class=\"g\">فيبوناتشي ولوكاس</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.7</span>\n  <span class=\"lead\">نفس القاعدة، بدايتين مختلفتين، متتابعتين مختلفتين.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Both sequences use the same rule <span class=\"mth\">aₙ = aₙ₋₁ + aₙ₋₂</span>, and differ only in the starting values: Fibonacci starts 1, 1 and Lucas starts 2, 1.</p>\n  </div>\n  <div class=\"ar\">الاتنين بيستخدموا نفس القاعدة <span class=\"mth\">aₙ = aₙ₋₁ + aₙ₋₂</span>، والفرق بس في البداية: فيبوناتشي يبدأ ١، ١ ولوكاس يبدأ ٢، ١.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Sequence</th><th>First terms</th></tr>\n  <tr><td>Fibonacci</td><td>1, 1, 2, 3, 5, 8, 13, 21, …</td></tr>\n  <tr><td>Lucas</td><td>2, 1, 3, 4, 7, 11, 18, 29, …</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is the clearest illustration of why initial conditions are part of the definition: one rule, two legitimate but different sequences. A question that says \"the Fibonacci recurrence\" without starting values has not defined a sequence.</p>\n  </div>\n  <div class=\"ar\">ده أوضح توضيح ليه شروط البداية جزء من التعريف: قاعدة واحدة، ومتتابعتين صح ومختلفتين. وسؤال بيقول «قاعدة فيبوناتشي» من غير بداية ما عرّفش متتابعة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Fibonacci appears in computing in real places: the Fibonacci search technique, the analysis of Euclid's algorithm, and the growth of populations or of recursive call trees. Its closed form involves the golden ratio.</p>\n  </div>\n  <div class=\"ar\">فيبوناتشي بتظهر في الحاسبات فعلاً: تقنية البحث الفيبوناتشي، وتحليل خوارزمية إقليدس، ونمو الجماعات أو شجرة النداءات العودية. وصيغتها المغلقة فيها النسبة الذهبية.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 9</span><h4>Generate and compare</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Write the first six terms of the sequence with <span class=\"mth\">a₁ = 2, a₂ = 5</span> and <span class=\"mth\">aₙ = aₙ₋₁ + aₙ₋₂</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>a₁ = 2, a₂ = 5 from the initial conditions.\n        <span class=\"why\">Two starting values are needed because the rule reaches back two terms.</span>\n        <div class=\"ar\">a₁ = ٢ وa₂ = ٥ من شروط البداية، والشرطين مطلوبين لأن القاعدة بترجع حدين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>a₃ = 7, a₄ = 12, a₅ = 19, a₆ = 31.\n        <span class=\"why\">Each term is the sum of the previous two, applied in order.</span>\n        <div class=\"ar\">كل حد مجموع اللي قبله، بالترتيب.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So the sequence is 2, 5, 7, 12, 19, 31, … which is neither Fibonacci nor Lucas.\n        <span class=\"why\">Different starting values give a different sequence from the same rule.</span>\n        <div class=\"ar\">فالمتتابعة ٢، ٥، ٧، ١٢، ١٩، ٣١، وهي لا فيبوناتشي ولا لوكاس، لأن البداية مختلفة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 2, 5, 7, 12, 19, 31. The rule alone never determines the sequence; the pair of starting values does.\n      <div class=\"ar\">الخلاصة: ٢، ٥، ٧، ١٢، ١٩، ٣١. القاعدة لوحدها ما بتحددش المتتابعة، اللي بيحددها هو زوج البداية.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "complexity",
     "title": "أين تظهر في الحاسبات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Where recurrences appear in computing <span class=\"g\">أين تظهر في الحاسبات</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2 · 2.7</span>\n  <span class=\"lead\">زمن الخوارزميات العودية بيتحسب بعلاقة متكررة، وحلها هو اللي بيقول كفاءتها.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A recursive algorithm's running time is naturally a recurrence. Merge sort splits the array in half, sorts each half, and merges: <span class=\"mth\">T(n) = 2T(n/2) + n</span>.</p>\n  </div>\n  <div class=\"ar\">زمن الخوارزمية العودية بيتكتب طبيعي كعلاقة متكررة. الترتيب بالدمج بيقسم المصفوفة نصين، بيرتب كل نص، وبيدمج: <span class=\"mth\">T(n) = 2T(n/2) + n</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Solving it gives <span class=\"mth\">T(n) = n log n</span>, which is why merge sort is preferred over the quadratic sorts for large inputs. The recurrence is not decoration: it is the analysis.</p>\n  </div>\n  <div class=\"ar\">حلها بيدي <span class=\"mth\">T(n) = n log n</span>، وعشان كده الترتيب بالدمج أفضل من الخوارزميات التربيعية للمدخلات الكبيرة. والعلاقة المتكررة مش زينة، هي التحليل نفسه.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Algorithm</th><th>Recurrence</th><th>Solution</th></tr>\n  <tr><td>Linear search</td><td>T(n) = T(n−1) + 1</td><td>n</td></tr>\n  <tr><td>Binary search</td><td>T(n) = T(n/2) + 1</td><td>log n</td></tr>\n  <tr><td>Merge sort</td><td>T(n) = 2T(n/2) + n</td><td>n log n</td></tr>\n  <tr><td>Hanoi</td><td>H(n) = 2H(n−1) + 1</td><td>2ⁿ − 1</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the table as a ladder of growth: linear, logarithmic, linearithmic, exponential. Recognising which recurrence produces which growth is the practical skill this section gives you.</p>\n  </div>\n  <div class=\"ar\">اقرا الجدول كسلّم نمو: خطي، لوغاريتمي، خطي-لوغاريتمي، أسي. والتعرف على أي علاقة بتدي أي نمو هو المهارة العملية من القسم ده.</div>\n</div>"
    },
    {
     "id": "mistakes",
     "title": "أخطاء شائعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Common mistakes in recurrences <span class=\"g\">أخطاء شائعة في العلاقات المتكررة</span></h2>\n  <span class=\"en2\">Lecture 6 · Chapter 2</span>\n  <span class=\"lead\">سبع غلطات بتتكرر في الشيت والامتحان، وكلها قابلة للتجنب.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <ol>\n      <li>Writing a recurrence without its initial conditions, which leaves infinitely many sequences.</li>\n      <li>Supplying one starting value for a rule that reaches back two terms.</li>\n      <li>Checking a candidate solution at one value of n instead of substituting it into both sides for all n.</li>\n      <li>Iterating and stopping one step early or late, so the coefficient of the base term is wrong.</li>\n      <li>Proving only the inductive step, and never checking the basis.</li>\n      <li>Using the induction hypothesis for k+1 instead of assuming it for k.</li>\n      <li>Assuming the pattern seen in the first few terms holds for all n without proving it.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات:</b> علاقة من غير شروط بداية، شرط بداية واحد لقاعدة بترجع حدين، تشييك حل عند قيمة واحدة بدل التعويض في الطرفين، وقفة مبكرة أو متأخرة في التكرار فمعامل الأساس يطلع غلط، إثبات خطوة الاستقراء بس من غير الأساس، استخدام فرض الاستقراء لـk+1 بدل افتراضه لـk، وافتراض إن النمط في أول حدود صح لكل n من غير برهان.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last one is the most expensive: a pattern in four terms is evidence, not proof. That is exactly why induction exists, and why the exam asks for both the formula and its proof.</p>\n  </div>\n  <div class=\"ar\">الأخيرة هي الأغلى: نمط في أربع حدود دليل مش برهان. وعشان كده الاستقراء موجود، وعشان كده الامتحان بيطلب الصيغة وبرهانها مع بعض.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة سريعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap <span class=\"g\">مراجعة سريعة</span></h2>\n  <span class=\"en2\">Lecture 6 · quick review</span>\n  <span class=\"lead\">العلاقة، شروط البداية، التكرار، والاستقراء: أربع خطوات بتغطي المحاضرة كلها.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Step</th><th>What you do</th></tr>\n  <tr><td>Define</td><td>write the rule and the initial conditions</td></tr>\n  <tr><td>Compute</td><td>generate terms to see the pattern</td></tr>\n  <tr><td>Solve</td><td>iterate to a closed formula</td></tr>\n  <tr><td>Prove</td><td>basis + inductive step</td></tr>\n</table></div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The formulas from this lecture</span>\n  <div class=\"fx\">1 + 2 + … + n = n(n+1)/2</div>\n  <div class=\"fx\">H(n) = 2ⁿ − 1 &nbsp;·&nbsp; T(n) = 2T(n/2) + n = n log n</div>\n  <div class=\"legend\"><span>every one of them needs an induction proof, not just a pattern</span></div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٧: العلاقات. الأزواج المرتبة، الخصائص الخمس، وعلاقات التكافؤ، وهي تمهيد للجرافات.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: العلاقات المتكررة، التكرار، والاستقراء.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A recurrence relation without initial conditions:",
     "qAr": "العلاقة المتكررة من غير شروط بداية:",
     "opts": [
      "defines one sequence",
      "defines infinitely many sequences",
      "is not a relation",
      "always has a closed form"
     ],
     "optsAr": [
      "بتعرّف متتابعة واحدة",
      "بتعرّف عدد لا نهائي من المتتابعات",
      "مش علاقة",
      "دايماً ليها صيغة مغلقة"
     ],
     "a": 1,
     "why": "The same rule with different starting values produces different sequences, so the initial conditions are part of the definition.",
     "whyAr": "نفس القاعدة ببدايات مختلفة بتدي متتابعات مختلفة، فشروط البداية جزء من التعريف.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "For aₙ = 2aₙ₋₁ + 1 with a₁ = 1, the first four terms are:",
     "qAr": "لـaₙ = 2aₙ₋₁ + 1 مع a₁ = 1، أول أربع حدود هي:",
     "opts": [
      "1, 2, 3, 4",
      "1, 3, 7, 15",
      "1, 4, 9, 16",
      "2, 5, 11, 23"
     ],
     "optsAr": [
      "١، ٢، ٣، ٤",
      "١، ٣، ٧، ١٥",
      "١، ٤، ٩، ١٦",
      "٢، ٥، ١١، ٢٣"
     ],
     "a": 1,
     "why": "Each term is twice the previous plus one: 2·1+1 = 3, 2·3+1 = 7, 2·7+1 = 15.",
     "whyAr": "كل حد ضعف اللي قبله + ١: ٣ ثم ٧ ثم ١٥.",
     "sec": "terms"
    },
    {
     "type": "mc",
     "q": "For aₙ = aₙ₋₁ + aₙ₋₂, how many initial conditions are required?",
     "qAr": "لـaₙ = aₙ₋₁ + aₙ₋₂، كام شرط بداية مطلوب؟",
     "opts": [
      "one",
      "two",
      "three",
      "none"
     ],
     "optsAr": [
      "واحد",
      "اتنين",
      "تلاتة",
      "ولا واحد"
     ],
     "a": 1,
     "why": "The rule reaches back two terms, and the second term cannot be computed from the first alone.",
     "whyAr": "القاعدة بترجع حدين، والحد التاني مش بيتحسب من الأول لوحده.",
     "sec": "terms"
    },
    {
     "type": "mc",
     "q": "To show that aₙ = 3·2ⁿ solves aₙ = 2aₙ₋₁ with a₀ = 3, you must:",
     "qAr": "لإثبات إن aₙ = 3·2ⁿ حل لـaₙ = 2aₙ₋₁ مع a₀ = 3، لازم:",
     "opts": [
      "check n = 1 only",
      "check the initial condition and substitute into both sides for all n",
      "find the closed form again",
      "compute ten terms"
     ],
     "optsAr": [
      "تتشيك عند n = 1 بس",
      "تتشيك شرط البداية وتعوّض في الطرفين لكل n",
      "تلاقي الصيغة المغلقة تاني",
      "تحسب عشرة حدود"
     ],
     "a": 1,
     "why": "A solution must satisfy both the recurrence as an identity and the starting value, so both checks are required.",
     "whyAr": "الحل لازم يحقق العلاقة كتطابق وشرط البداية، فالتشييكين مطلوبين.",
     "sec": "solution"
    },
    {
     "type": "mc",
     "q": "In a recursively defined function, the basis step:",
     "qAr": "في الدالة المعرّفة عوديًا، خطوة الأساس:",
     "opts": [
      "gives the value at the smallest input",
      "gives the rule for n+1",
      "is optional",
      "proves the formula by induction"
     ],
     "optsAr": [
      "بتدي القيمة عند أصغر مدخل",
      "بتدي القاعدة لـn+1",
      "اختيارية",
      "بتثبت الصيغة بالاستقراء"
     ],
     "a": 0,
     "why": "The basis anchors the recursion. Without it the recursive step has nothing to build on, which in code is infinite recursion.",
     "whyAr": "الأساس بيثبّت العودية. من غيره الخطوة العودية ملهاش قاعدة تبني عليها، وفي الكود ده عودية لا نهائية.",
     "sec": "functions"
    },
    {
     "type": "mc",
     "q": "If f(0) = 2 and f(n) = 3f(n−1) − 1, then f(2) is:",
     "qAr": "لو f(0) = 2 و f(n) = 3f(n−1) − 1، فإن f(2) =",
     "opts": [
      "5",
      "14",
      "41",
      "11"
     ],
     "optsAr": [
      "٥",
      "١٤",
      "٤١",
      "١١"
     ],
     "a": 1,
     "why": "f(1) = 3·2 − 1 = 5, then f(2) = 3·5 − 1 = 14.",
     "whyAr": "f(1) = ٥، وبعدين f(2) = ٣·٥ − ١ = ١٤.",
     "sec": "functions"
    },
    {
     "type": "mc",
     "q": "Iterating aₙ = aₙ₋₁ + 3 with a₁ = 2 gives:",
     "qAr": "تكرار aₙ = aₙ₋₁ + 3 مع a₁ = 2 بيدي:",
     "opts": [
      "aₙ = 2n",
      "aₙ = 3n − 1",
      "aₙ = 3n + 2",
      "aₙ = 2·3ⁿ"
     ],
     "optsAr": [
      "aₙ = 2n",
      "aₙ = 3n − 1",
      "aₙ = 3n + 2",
      "aₙ = 2·3ⁿ"
     ],
     "a": 1,
     "why": "After n−1 substitutions, aₙ = a₁ + 3(n−1) = 2 + 3n − 3 = 3n − 1.",
     "whyAr": "بعد n−1 تعويض: aₙ = ٢ + ٣(n−1) = 3n − 1.",
     "sec": "iteration"
    },
    {
     "type": "mc",
     "q": "Mathematical induction requires:",
     "qAr": "الاستقراء الرياضي بيطلب:",
     "opts": [
      "the inductive step only",
      "the basis only",
      "the basis and the inductive step",
      "a truth table"
     ],
     "optsAr": [
      "خطوة الاستقراء بس",
      "الأساس بس",
      "الأساس وخطوة الاستقراء",
      "جدول حقيقة"
     ],
     "a": 2,
     "why": "The basis starts the chain and the inductive step carries it forward; either one alone proves nothing.",
     "whyAr": "الأساس بيبدأ السلسلة وخطوة الاستقراء بتمشيها، وواحدة لوحدها ما بتثبتش حاجة.",
     "sec": "induction"
    },
    {
     "type": "mc",
     "q": "In the inductive step you assume the statement is true for:",
     "qAr": "في خطوة الاستقراء بتفترض إن العبارة صح لـ:",
     "opts": [
      "n = 1",
      "an arbitrary k",
      "k + 1",
      "all n already"
     ],
     "optsAr": [
      "n = 1",
      "k اعتباطي",
      "k + 1",
      "كل n من البداية"
     ],
     "a": 1,
     "why": "You assume P(k) for an arbitrary k and prove P(k+1). Assuming P(k+1) is assuming what you want to prove.",
     "whyAr": "بتفترض P(k) لـk اعتباطي وتثبت P(k+1). أما افتراض P(k+1) فده افتراض المطلوب إثباته.",
     "sec": "induction"
    },
    {
     "type": "mc",
     "q": "The sum 1 + 2 + … + n equals:",
     "qAr": "المجموع 1 + 2 + … + n يساوي:",
     "opts": [
      "n(n+1)/2",
      "n²",
      "n(n−1)/2",
      "2n"
     ],
     "optsAr": [
      "n(n+1)/2",
      "n²",
      "n(n−1)/2",
      "2n"
     ],
     "a": 0,
     "why": "For n = 4 the sum is 10 and 4·5/2 = 10, and the induction proof in the lecture establishes it for all n.",
     "whyAr": "لـn = ٤ المجموع ١٠ و4·5/2 = ١٠، وبرهان الاستقراء في المحاضرة بيثبتها لكل n.",
     "sec": "induction"
    },
    {
     "type": "mc",
     "q": "For the Towers of Hanoi, H(n) = 2H(n−1) + 1 with H(1) = 1 gives:",
     "qAr": "لبرج هانوي، H(n) = 2H(n−1) + 1 مع H(1) = 1 بيدي:",
     "opts": [
      "H(n) = n²",
      "H(n) = 2ⁿ − 1",
      "H(n) = 2n − 1",
      "H(n) = n log n"
     ],
     "optsAr": [
      "H(n) = n²",
      "H(n) = 2ⁿ − 1",
      "H(n) = 2n − 1",
      "H(n) = n log n"
     ],
     "a": 1,
     "why": "Iterating gives H(n) = 2ⁿ⁻¹H(1) + (2ⁿ⁻¹ − 1) = 2ⁿ − 1, which matches the manual counts 1, 3, 7.",
     "whyAr": "التكرار بيدي H(n) = 2ⁿ − 1، وده يطابق العد اليدوي ١ و٣ و٧.",
     "sec": "towers"
    },
    {
     "type": "mc",
     "q": "Fibonacci and Lucas sequences differ in:",
     "qAr": "متتابعتي فيبوناتشي ولوكاس بيختلفوا في:",
     "opts": [
      "the recurrence rule",
      "the initial values",
      "the type of numbers",
      "nothing"
     ],
     "optsAr": [
      "قاعدة التكرار",
      "القيم الابتدائية",
      "نوع الأعداد",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "Both use aₙ = aₙ₋₁ + aₙ₋₂, but Fibonacci starts 1, 1 and Lucas starts 2, 1.",
     "whyAr": "الاتنين بيستخدموا نفس القاعدة، لكن فيبوناتشي يبدأ ١، ١ ولوكاس ٢، ١.",
     "sec": "fibonacci"
    },
    {
     "type": "mc",
     "q": "The running time of merge sort satisfies:",
     "qAr": "زمن تشغيل الترتيب بالدمج يحقق:",
     "opts": [
      "T(n) = T(n−1) + 1",
      "T(n) = 2T(n/2) + n",
      "T(n) = T(n/2) + 1",
      "T(n) = 2T(n−1) + 1"
     ],
     "optsAr": [
      "T(n) = T(n−1) + 1",
      "T(n) = 2T(n/2) + n",
      "T(n) = T(n/2) + 1",
      "T(n) = 2T(n−1) + 1"
     ],
     "a": 1,
     "why": "It sorts two halves and merges them in linear time, and the solution is n log n.",
     "whyAr": "بيرتب نصين ويدمجهم في زمن خطي، والحل n log n.",
     "sec": "complexity"
    },
    {
     "type": "mc",
     "q": "A pattern observed in the first four terms of a sequence:",
     "qAr": "نمط ملاحظ في أول أربع حدود:",
     "opts": [
      "proves the formula for all n",
      "is evidence but needs a proof",
      "is enough for an exam answer",
      "contradicts the recurrence"
     ],
     "optsAr": [
      "يثبت الصيغة لكل n",
      "دليل لكنه محتاج برهان",
      "كافي لإجابة الامتحان",
      "يناقض العلاقة"
     ],
     "a": 1,
     "why": "A finite number of cases never proves a statement about all n, which is exactly what induction is for.",
     "whyAr": "عدد منتهي من الحالات ما بيثبتش عبارة عن كل n، وده بالظبط سبب وجود الاستقراء.",
     "sec": "mistakes"
    }
   ]
  },
  {
   "n": 7,
   "id": "l7",
   "title": "العلاقات",
   "en": "Relations",
   "kicker": "المحاضرة ٧ · CHAPTER 3 · RELATIONS",
   "h1": "العلاقات وخصائصها",
   "sub": "العلاقة كمجموعة أزواج مرتبة، تمثيلها بالأسهم والمصفوفة، وخصائصها الخمس، وعلاقات التكافؤ.",
   "sections": [
    {
     "id": "pairs",
     "title": "الأزواج المرتبة والعلاقات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Relations as sets of pairs <span class=\"g\">العلاقة كمجموعة أزواج</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · Relations</span>\n  <span class=\"lead\">العلاقة مجموعة جزئية من الضرب الديكارتي: بتختار أزواج معيّنة من كل الأزواج الممكنة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>binary relation</b> R from A to B is a subset of <span class=\"mth\">A × B</span>. If <span class=\"mth\">(a, b) ∈ R</span> we write <span class=\"mth\">a R b</span> and say a is related to b. A relation <b>on</b> a set A is a subset of <span class=\"mth\">A × A</span>.</p>\n  </div>\n  <div class=\"ar\"><b>العلاقة الثنائية</b> R من A إلى B هي مجموعة جزئية من <span class=\"mth\">A × B</span>. ولو <span class=\"mth\">(a, b) ∈ R</span> بنكتب <span class=\"mth\">a R b</span> ونقول a مرتبط بـb. والعلاقة <b>على</b> مجموعة A هي مجموعة جزئية من <span class=\"mth\">A × A</span>.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">How many relations are there?</span>\n  <div class=\"fx\">|A| = n &nbsp;⟹&nbsp; |A × A| = n² &nbsp;⟹&nbsp; 2^(n²) relations</div>\n  <div class=\"legend\"><span>each of the n² pairs is either in the relation or not</span></div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>n</th><th>pairs</th><th>relations</th></tr>\n  <tr><td>1</td><td>1</td><td>2</td></tr>\n  <tr><td>2</td><td>4</td><td>16</td></tr>\n  <tr><td>3</td><td>9</td><td>512</td></tr>\n  <tr><td>4</td><td>16</td><td>65,536</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That count is the same 2ⁿ idea from the power set: a relation is a choice, for each ordered pair, of whether it is included. Even a four-element set has 65,536 possible relations on it.</p>\n  </div>\n  <div class=\"ar\">العد ده هو نفس فكرة 2ⁿ من مجموعة القوى: العلاقة اختيار لكل زوج مرتب هل هو داخل ولا لأ. ومجموعة فيها أربع عناصر ليها ٦٥٥٣٦ علاقة ممكنة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Write a relation and count it</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let A = {1, 2, 3} and R = {(a, b) ∈ A × A | a &lt; b}. List R and say how many relations exist on A.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>List all pairs with the first element smaller: (1,2), (1,3), (2,3).\n        <span class=\"why\">The condition decides membership pair by pair, so checking every pair is the method.</span>\n        <div class=\"ar\">نكتب كل الأزواج اللي عنصرها الأول أصغر: (1,2) و(1,3) و(2,3). الشرط بيقرر العضوية زوج زوج، فمراجعة كل زوج هي الطريقة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Pairs like (1,1) are excluded because 1 &lt; 1 is false.\n        <span class=\"why\">A strict inequality excludes every pair whose coordinates are equal.</span>\n        <div class=\"ar\">الأزواج زي (1,1) مستبعدة لأن ١ &lt; ١ غلط، والمتباينة الصارمة بتستبعد كل زوج متساوي الإحداثيات.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>|A| = 3, so there are 3² = 9 pairs and 2⁹ = 512 relations on A.\n        <span class=\"why\">The total counts all choices; R is just one of those 512.</span>\n        <div class=\"ar\">|A| = ٣، ففيها ٩ أزواج و٥١٢ علاقة على A. والعدد ده بيعد كل الاختيارات، وR واحدة منهم.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> R = {(1,2), (1,3), (2,3)}, and there are 512 relations on A. This particular one is the \"less than\" relation.\n      <div class=\"ar\">الخلاصة: R = {(1,2), (1,3), (2,3)}، وفيه ٥١٢ علاقة على A. والعلاقة دي هي علاقة «أصغر من».</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "digraph",
     "title": "التمثيل بالأسهم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Representing relations with arrows <span class=\"g\">التمثيل بالأسهم</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.1.1</span>\n  <span class=\"lead\">كل عنصر دايرة، وكل زوج سهم. الحلقة على نفسها ليها معنى.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In a <b>directed graph</b> for a relation on A, each element of A is a vertex, and each pair <span class=\"mth\">(a, b) ∈ R</span> is an arrow from a to b. A pair <span class=\"mth\">(a, a)</span> becomes a loop on that vertex.</p>\n  </div>\n  <div class=\"ar\">في <b>الرسم الموجه</b> لعلاقة على A، كل عنصر دايرة، وكل زوج <span class=\"mth\">(a, b) ∈ R</span> سهم من a لـb. والزوج <span class=\"mth\">(a, a)</span> بيبقى حلقة على نفس الدايرة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The arrow direction is the whole information: <span class=\"mth\">(1, 2)</span> and <span class=\"mth\">(2, 1)</span> are different pairs, and a relation may contain one without the other. Two arrows between the same pair is not the same as one.</p>\n  </div>\n  <div class=\"ar\">اتجاه السهم هو المعلومة كلها: (1, 2) و(2, 1) زوجين مختلفين، والعلاقة ممكن تحتوي واحد من غير التاني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Drawing the arrows is how you spot the five properties quickly: loops everywhere means reflexive, arrows always coming back means symmetric, and so on. The next sections name each one.</p>\n  </div>\n  <div class=\"ar\">رسم الأسهم هو أسرع طريقة تكتشف بيها الخصائص الخمس: حلقات على كل عنصر تعني انعكاسية، وأسهم بترجع دايماً تعني تماثلية، وهكذا. والأقسام الجاية بتسمّي كل واحدة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Draw a relation</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Draw the directed graph of R = {(1,1), (1,2), (2,3), (3,1)} on A = {1, 2, 3}.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Three vertices, 1, 2 and 3.\n        <span class=\"why\">Every element of A appears as a vertex, even if it has no arrows.</span>\n        <div class=\"ar\">تلات دواير: ١ و٢ و٣. كل عنصر في A بيظهر كدايرة حتى لو مفيش أسهم عليه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>(1,1) is a loop on 1, (1,2) is an arrow 1→2, (2,3) is 2→3, (3,1) is 3→1.\n        <span class=\"why\">Each pair becomes exactly one arrow in the stated direction.</span>\n        <div class=\"ar\">(1,1) حلقة على ١، و(1,2) سهم من ١ لـ٢، و(2,3) من ٢ لـ٣، و(3,1) من ٣ لـ١.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>The result is a triangle 1→2→3→1 with a loop on 1.\n        <span class=\"why\">Reading the arrows as a picture makes the cycle visible immediately.</span>\n        <div class=\"ar\">الناتج مثلث ١→٢→٣→١ مع حلقة على ١، وقراءة الأسهم كصورة بتوضّح الدورة على طول.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> the drawing shows a cycle, which already tells you the relation is not antisymmetric or a partial order. Pictures are for spotting, proofs still need the definitions.\n      <div class=\"ar\">الخلاصة: الرسمة بتوضّح دورة، وده بيقول على طول إن العلاقة مش ضد-تماثلية ولا ترتيب جزئي. والرسمة للاكتشاف، والبرهان لسه محتاج التعريفات.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "matrix",
     "title": "التمثيل بالمصفوفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The zero-one matrix <span class=\"g\">المصفوفة الصفرية-الواحدية</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.1.1</span>\n  <span class=\"lead\">نفس العلاقة في جدول: صف للعنصر الأول، عمود للتاني، و١ معناه الزوج موجود.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Order the elements of A. The matrix of R has entry 1 in row i, column j when <span class=\"mth\">(aᵢ, aⱼ) ∈ R</span>, and 0 otherwise. It is a square matrix of size |A|.</p>\n  </div>\n  <div class=\"ar\">رتّب عناصر A. مصفوفة R فيها ١ في الصف i والعمود j لما <span class=\"mth\">(aᵢ, aⱼ) ∈ R</span>، وصفر غير كده. وهي مصفوفة مربعة بحجم |A|.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Property</th><th>Matrix shape</th></tr>\n  <tr><td>Reflexive</td><td>all diagonal entries are 1</td></tr>\n  <tr><td>Symmetric</td><td>matrix equals its transpose</td></tr>\n  <tr><td>Antisymmetric</td><td>no pair of 1s mirrored off the diagonal</td></tr>\n  <tr><td>Irreflexive</td><td>all diagonal entries are 0</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The matrix view turns each property into a pattern check, which is faster than reading pairs for larger sets. The drawing is for intuition, the matrix is for computing.</p>\n  </div>\n  <div class=\"ar\">نظرة المصفوفة بتحوّل كل خاصية لفحص نمط، وده أسرع من قراءة الأزواج للمجموعات الكبيرة. الرسمة للحدس، والمصفوفة للحساب.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Build the matrix and read a property</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">For R = {(1,1), (1,2), (2,1), (3,3)} on A = {1, 2, 3}, build the matrix and decide whether R is symmetric.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Rows and columns in the order 1, 2, 3.\n        <span class=\"why\">The order must be fixed and stated, or the matrix has no meaning.</span>\n        <div class=\"ar\">الصفوف والأعمدة بترتيب ١، ٢، ٣. والترتيب لازم يتثبت ويتذكر وإلا المصفوفة ملهاش معنى.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Row 1: 1, 1, 0. Row 2: 1, 0, 0. Row 3: 0, 0, 1.\n        <span class=\"why\">Each row records which second coordinates pair with that first coordinate.</span>\n        <div class=\"ar\">الصف ١: ١، ١، ٠. والصف ٢: ١، ٠، ٠. والصف ٣: ٠، ٠، ١.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Compare entry (1,2) = 1 with (2,1) = 1: they match, and the diagonal is symmetric with itself.\n        <span class=\"why\">Symmetry is exactly the statement that the matrix equals its transpose.</span>\n        <div class=\"ar\">نقارن (1,2) = ١ مع (2,1) = ١: متطابقين، والقطر متماثل مع نفسه. فالتماثل بالظبط إن المصفوفة تساوي تبديلها.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> R is symmetric. It is also reflexive, since all three diagonal entries are 1. The matrix answered both questions in one look.\n      <div class=\"ar\">الخلاصة: العلاقة تماثلية، وهي كمان انعكاسية لأن التلات عناصر القطرية كلها ١. والمصفوفة جاوبت السؤالين بنظرة واحدة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "compinv",
     "title": "المتممة والمعكوسة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Complement and inverse relation <span class=\"g\">المتممة والمعكوسة</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.2</span>\n  <span class=\"lead\">عمليتين على العلاقة: تعكس كل زوج، أو تاخد اللي مش موجود.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>inverse</b> relation <span class=\"mth\">R⁻¹</span> swaps every pair: <span class=\"mth\">(b, a) ∈ R⁻¹</span> exactly when <span class=\"mth\">(a, b) ∈ R</span>. The <b>complement</b> <span class=\"mth\">R̄</span> contains every pair of <span class=\"mth\">A × A</span> that is not in R.</p>\n  </div>\n  <div class=\"ar\"><b>المعكوسة</b> <span class=\"mth\">R⁻¹</span> بتقلب كل زوج، و<b>المتممة</b> <span class=\"mth\">R̄</span> فيها كل أزواج <span class=\"mth\">A × A</span> اللي مش في R.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In the matrix, the inverse is the transpose and the complement flips every 0 to 1 and every 1 to 0. Two operations, two simple matrix moves.</p>\n  </div>\n  <div class=\"ar\">في المصفوفة، المعكوسة هي التبديل، والمتممة بتقلب كل ٠ لـ١ وكل ١ لـ٠. عمليتين، وحركتين بسيطتين على المصفوفة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Compute both</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Let R = {(1,1), (1,2), (2,3)} on A = {1, 2, 3}. Find <span class=\"mth\">R⁻¹</span> and <span class=\"mth\">R̄</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Inverse: swap each pair, giving {(1,1), (2,1), (3,2)}.\n        <span class=\"why\">Every pair is reversed, and the order of the coordinates matters.</span>\n        <div class=\"ar\">المعكوسة: نقلب كل زوج، فتبقى {(1,1), (2,1), (3,2)}. كل زوج بيتقلب، وترتيب الإحداثيات مهم.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Complement: A × A has 9 pairs, and R has 3, so the complement has 6.\n        <span class=\"why\">The complement is taken inside A × A, so its size is 9 minus the size of R.</span>\n        <div class=\"ar\">المتممة: A × A فيها ٩ أزواج وR فيها ٣، فالمتممة ٦. والمتممة بتتحسب جوه A × A، فحجمها ٩ ناقص حجم R.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So R̄ = {(1,3), (2,1), (2,2), (3,1), (3,2), (3,3)}.\n        <span class=\"why\">Listing all nine pairs and removing R's three is the reliable way.</span>\n        <div class=\"ar\">فالمتممة هي الأزواج الستة الباقية. وسرد التسعة وشيل التلاتة بتاعة R هو الطريق الأمين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> R⁻¹ has 3 pairs and R̄ has 6. Note that the inverse does not change the size, while the complement is the complement of that size.\n      <div class=\"ar\">الخلاصة: المعكوسة فيها ٣ أزواج والمتممة ٦. والمعكوسة ما بتغيرش الحجم، أما المتممة فمكمّلة للحجم.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "powers",
     "title": "التركيب وقوى العلاقة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Composite and powers of a relation <span class=\"g\">التركيب وقوى العلاقة</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.3</span>\n  <span class=\"lead\">R∘R معناها: فين توصل بعد خطوتين في العلاقة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>composite</b> <span class=\"mth\">S ∘ R</span> contains <span class=\"mth\">(a, c)</span> when there is some b with <span class=\"mth\">(a, b) ∈ R</span> and <span class=\"mth\">(b, c) ∈ S</span>. The powers <span class=\"mth\">Rⁿ</span> are R composed with itself n times.</p>\n  </div>\n  <div class=\"ar\"><b>التركيب</b> <span class=\"mth\">S ∘ R</span> فيه <span class=\"mth\">(a, c)</span> لما يكون فيه b بحيث <span class=\"mth\">(a, b) ∈ R</span> و<span class=\"mth\">(b, c) ∈ S</span>. والقوى <span class=\"mth\">Rⁿ</span> هي تركيب R مع نفسها n مرة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So <span class=\"mth\">R²</span> answers \"is there a path of length two?\", and <span class=\"mth\">R*</span>, the transitive closure, answers \"is there any path at all?\". That is the bridge to graph reachability in the next lecture.</p>\n  </div>\n  <div class=\"ar\">فـ<span class=\"mth\">R²</span> بتجاوب «هل فيه مسار بطول ٢؟»، والإغلاق التعدي بيسأل «هل فيه أي مسار أصلًا؟». والكوبري ده بيوصّلنا لقابلية الوصول في الجرافات في المحاضرة الجاية.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>Compute R²</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">For R = {(1,2), (2,3), (3,1)} on {1, 2, 3}, find <span class=\"mth\">R²</span>.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>From 1 you reach 2, and from 2 you reach 3, so (1,3) ∈ R².\n        <span class=\"why\">Chain two pairs where the second coordinate of one matches the first of the other.</span>\n        <div class=\"ar\">من ١ توصل ٢، ومن ٢ توصل ٣، فـ(1,3) في R². بنسلسل زوجين بحيث إحداثي الأول التاني يساوي إحداثي التاني الأول.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Similarly (2,1) from 2→3→1, and (3,2) from 3→1→2.\n        <span class=\"why\">The same chaining rule applied at each starting vertex.</span>\n        <div class=\"ar\">وبنفس الطريقة (2,1) و(3,2).</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So R² = {(1,3), (2,1), (3,2)}.\n        <span class=\"why\">Each element of R² is a path of exactly two steps in the original relation.</span>\n        <div class=\"ar\">فـR² = {(1,3), (2,1), (3,2)}، وكل عنصر فيها مسار بخطوتين بالظبط في العلاقة الأصلية.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> R² has three pairs, and R³ would return to the diagonal. Powers of a relation are exactly walks of that length, which is why the same idea reappears with graphs.\n      <div class=\"ar\">الخلاصة: R² فيها تلات أزواج، وR³ هترجع للقطر. وقوى العلاقة هي بالظبط المسارات بالطول ده، وعشان كده نفس الفكرة ترجع مع الجرافات.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "props",
     "title": "الخصائص الخمس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The five properties of relations <span class=\"g\">الخصائص الخمس</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.4</span>\n  <span class=\"lead\">خمس خصائص، كل واحدة تعريف بكلمة واحدة: انعكاسية، تماثلية، ضد-تماثلية، تعدية، لا-انعكاسية.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Property</th><th>Condition</th></tr>\n  <tr><td>Reflexive</td><td>(a, a) ∈ R for every a</td></tr>\n  <tr><td>Irreflexive</td><td>(a, a) ∉ R for every a</td></tr>\n  <tr><td>Symmetric</td><td>(a, b) ∈ R ⟹ (b, a) ∈ R</td></tr>\n  <tr><td>Antisymmetric</td><td>(a, b) ∈ R and (b, a) ∈ R ⟹ a = b</td></tr>\n  <tr><td>Transitive</td><td>(a, b), (b, c) ∈ R ⟹ (a, c) ∈ R</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Symmetric and antisymmetric are not opposites.</b> A relation can be both (the equality relation) or neither (the \"less than or equal\" on a set with two distinct comparable elements is antisymmetric but not symmetric). Learn the two definitions separately.</p>\n  </div>\n  <div class=\"ar\"><b>التماثلية وضد-التماثلية مش متعاكستين.</b> العلاقة ممكن تكون الاتنين (علاقة التساوي) أو ولا واحدة. اتعلم التعريفين كل واحد لوحده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The transitive property is the one that needs a real check, because it quantifies over a third element: for every pair of pairs that chain, the shortcut must also be present.</p>\n  </div>\n  <div class=\"ar\">خاصية التعدية هي اللي محتاجة فحص حقيقي، لأنها بتحكم على عنصر تالت: لكل زوجين بيتسلسلوا، لازم الاختصار يكون موجود كمان.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Check all five properties</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Test R = {(1,1), (2,2), (3,3), (1,2), (2,1)} on {1, 2, 3} for the five properties.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Reflexive: (1,1), (2,2), (3,3) are all present. ✓\n        <span class=\"why\">Every element must have its own loop, not just some of them.</span>\n        <div class=\"ar\">انعكاسية: الحلقات التلاتة موجودة ✓ وكل عنصر لازم تكون له حلقته مش بعضهم.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Symmetric: (1,2) comes with (2,1). ✓\n        <span class=\"why\">Every off-diagonal pair must be matched by its reverse.</span>\n        <div class=\"ar\">تماثلية: (1,2) معاها (2,1) ✓ وكل زوج بره القطر لازم يكون معاه عكسه.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Antisymmetric: (1,2) and (2,1) are both present with 1 ≠ 2, so it fails.\n        <span class=\"why\">A single mirrored pair of distinct elements breaks antisymmetry.</span>\n        <div class=\"ar\">ضد-تماثلية: (1,2) و(2,1) موجودين و١ ≠ ٢، فبتفشل. زوج واحد متبادل لعنصرين مختلفين بيسقطها.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Transitive: chains like (1,2) then (2,1) require (1,1), which is present. Checking all chains, it holds. ✓\n        <span class=\"why\">Transitivity must be checked for every chaining pair, and here the diagonal fills the gaps.</span>\n        <div class=\"ar\">تعدية: سلاسل زي (1,2) ثم (2,1) بتطلب (1,1) وهي موجودة. وبفحص كل السلاسل، بتتحقق ✓ والتعدية لازم تتفحص لكل زوجين بيتسلسلوا.</div></div></div>\n      <div class=\"step\"><span class=\"k\">5</span><div>Irreflexive fails, because the diagonal is full.\n        <span class=\"why\">Irreflexive requires no loops at all, which is the opposite of reflexive.</span>\n        <div class=\"ar\">لا-انعكاسية بتفشل لأن القطر مليان. وهي بتطلب مفيش حلقات خالص، عكس الانعكاسية.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> reflexive, symmetric, transitive; not antisymmetric, not irreflexive. This is the shape of an equivalence relation, which is the next section.\n      <div class=\"ar\">الخلاصة: انعكاسية وتماثلية وتعدية، ومش ضد-تماثلية ولا لا-انعكاسية. والشكل ده هو علاقة التكافؤ، وده القسم الجاي.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "equiv",
     "title": "علاقات التكافؤ",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Equivalence relations <span class=\"g\">علاقات التكافؤ</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.5</span>\n  <span class=\"lead\">تلات خصائص مع بعض: انعكاسية وتماثلية وتعدية. ودي بتقسم المجموعة لفئات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A relation is an <b>equivalence relation</b> when it is reflexive, symmetric and transitive. It behaves like equality: it groups elements that are \"the same\" in some respect.</p>\n  </div>\n  <div class=\"ar\">العلاقة <b>تكافؤ</b> لما تكون انعكاسية وتماثلية وتعدية. وبتتصرف زي التساوي: بتجمّع العناصر اللي «زي بعض» في ناحية معيّنة.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Relation on ℤ</th><th>Equivalence?</th><th>Why</th></tr>\n  <tr><td>a = b</td><td>Yes</td><td>All three properties hold</td></tr>\n  <tr><td>a ≤ b</td><td>No</td><td>Not symmetric</td></tr>\n  <tr><td>a ≡ b (mod 3)</td><td>Yes</td><td>Same remainder: all three hold</td></tr>\n  <tr><td>a &lt; b</td><td>No</td><td>Not reflexive, not symmetric</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Congruence modulo m is the standard example: two integers are related when they leave the same remainder on division by m. That relation is why clocks work: 14 and 2 are the same time modulo 12.</p>\n  </div>\n  <div class=\"ar\">التطابق بمعامل m هو المثال القياسي: عددين مرتبطين لما يدّوا نفس الباقي في القسمة على m. والعلاقة دي هي سبب إن الساعات بتشتغل: ١٤ و٢ نفس الوقت بمعامل ١٢.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>Prove a relation is an equivalence</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Show that a ≡ b (mod 3) on ℤ is an equivalence relation.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Reflexive: a − a = 0 = 3·0, so 3 divides it, so a ≡ a. ✓\n        <span class=\"why\">The definition is 3 | (a − b), so every check reduces to divisibility.</span>\n        <div class=\"ar\">انعكاسية: a − a = ٠ = ٣·٠، فـ٣ بتقسمه، فـa ≡ a ✓ والتعريف هو ٣ تقسم (a − b)، فكل تشييك بيرجع للقسمة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Symmetric: if 3 | (a − b) then 3 | (b − a), because the sign does not affect divisibility. ✓\n        <span class=\"why\">Negating a multiple of 3 gives another multiple of 3.</span>\n        <div class=\"ar\">تماثلية: لو ٣ قاسم (a − b) يبقى ٣ قاسم (b − a)، لأن الإشارة مش بتأثر على القسمة ✓</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Transitive: if 3 | (a − b) and 3 | (b − c), then 3 | (a − c) because (a − c) = (a − b) + (b − c). ✓\n        <span class=\"why\">The sum of two multiples of 3 is a multiple of 3, and writing the sum explicitly is the proof.</span>\n        <div class=\"ar\">تعدية: مجموع مضاعفين للـ٣ مضاعف للـ٣، وكتابة المجموع صريح هو البرهان ✓</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> all three properties hold, so congruence modulo 3 is an equivalence relation. The same three lines prove it for any modulus m.\n      <div class=\"ar\">الخلاصة: التلات خصائص بتتحقق، فالتطابق بمعامل ٣ علاقة تكافؤ. ونفس التلات سطور بتثبتها لأي معامل m.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "classes",
     "title": "فئات التكافؤ",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Equivalence classes <span class=\"g\">فئات التكافؤ</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.5</span>\n  <span class=\"lead\">علاقة التكافؤ بتقسّم المجموعة لخانات، وكل خانة هي فئة.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>equivalence class</b> of a, written <span class=\"mth\">[a]</span>, is the set of all elements related to a. The classes of an equivalence relation <b>partition</b> the set: every element is in exactly one class, and no two classes overlap.</p>\n  </div>\n  <div class=\"ar\"><b>فئة التكافؤ</b> لـa، ورمزها <span class=\"mth\">[a]</span>، هي مجموعة كل العناصر المرتبطة بـa. وفئات علاقة التكافؤ <b>بتقسّم</b> المجموعة: كل عنصر في فئة واحدة بالظبط، ومفيش فئتين بيتقاطعوا.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Class mod 3</th><th>Elements</th></tr>\n  <tr><td>[0]</td><td>…, −3, 0, 3, 6, …</td></tr>\n  <tr><td>[1]</td><td>…, −2, 1, 4, 7, …</td></tr>\n  <tr><td>[2]</td><td>…, −1, 2, 5, 8, …</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three classes, and every integer is in exactly one of them. That is what a partition means: the classes cover the set and do not overlap. Hashing uses exactly this idea, mapping every key to one of m buckets.</p>\n  </div>\n  <div class=\"ar\">تلات فئات، وكل عدد صحيح في واحدة منهم بالظبط. وده معنى التقسيم: الفئات بتغطي المجموعة وما بتتقاطعش. والهاش بيستخدم نفس الفكرة، حيث كل مفتاح بيروح لواحد من m صناديق.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>List the classes</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">List the equivalence classes of congruence modulo 4 on {0, 1, 2, …, 11}.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Group by remainder: [0] = {0, 4, 8}, [1] = {1, 5, 9}.\n        <span class=\"why\">Two numbers are in the same class exactly when their remainders match.</span>\n        <div class=\"ar\">نجمّع بالباقي: [0] = {0, 4, 8} و[1] = {1, 5, 9}، والعددين في نفس الفئة بالظبط لما باقيهم يتساوى.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>[2] = {2, 6, 10}, [3] = {3, 7, 11}.\n        <span class=\"why\">Continuing the same rule until every element is placed.</span>\n        <div class=\"ar\">[2] = {2, 6, 10} و[3] = {3, 7, 11}، بنفس القاعدة لحد ما كل عنصر يتوزع.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Four classes, each with 3 elements, total 12 ✓\n        <span class=\"why\">The sizes must add to the size of the set, which is the check that the partition is complete.</span>\n        <div class=\"ar\">أربع فئات، كل واحدة ٣ عناصر، والمجموع ١٢ ✓ والأحجام لازم تجمع لحجم المجموعة، وده التشييك إن التقسيم كامل.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> four classes of size 3. The number of classes equals the modulus, and the partition property is what makes modular arithmetic well defined.\n      <div class=\"ar\">الخلاصة: أربع فئات كل واحدة ٣ عناصر. وعدد الفئات = المعامل، وخاصية التقسيم هي اللي بتخلي الحساب النمطي معرّف بشكل سليم.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "nary",
     "title": "العلاقات n-ary وقواعد البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>n-ary relations and databases <span class=\"g\">العلاقات n-ary وقواعد البيانات</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.6</span>\n  <span class=\"lead\">من الزوج للجدول: العلاقة ممكن تكون على n عنصر، وده أصل قاعدة البيانات العلائقية.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>n-ary relation</b> is a subset of <span class=\"mth\">A₁ × A₂ × … × Aₙ</span>: its elements are n-tuples, not pairs. A student record (id, name, major) is a 3-ary relation on three sets.</p>\n  </div>\n  <div class=\"ar\"><b>العلاقة n-ary</b> مجموعة جزئية من <span class=\"mth\">A₁ × A₂ × … × Aₙ</span>: عناصرها n-tuple مش أزواج. وسجل الطالب (رقم، اسم، تخصص) علاقة ثلاثية على تلات مجموعات.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Relational term</th><th>Meaning here</th></tr>\n  <tr><td>Relation</td><td>the table</td></tr>\n  <tr><td>Tuple</td><td>a row</td></tr>\n  <tr><td>Attribute</td><td>a column</td></tr>\n  <tr><td>Primary key</td><td>a column whose values are unique</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>primary key</b> is a set of attributes that determines the tuple uniquely: no two rows share the same key. Selection keeps rows that match a condition, and projection keeps only chosen columns.</p>\n  </div>\n  <div class=\"ar\"><b>المفتاح الأساسي</b> مجموعة خصائص بتحدد السجل بشكل وحيد: مفيش صفين بنفس المفتاح. والاختيار (selection) بيسيب الصفوف اللي تحقق شرط، والإسقاط (projection) بيسيب أعمدة معيّنة بس.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is not an analogy: SQL tables are literally n-ary relations, and the operations the lecture defines (select, project, join) are the algebra every database engine implements.</p>\n  </div>\n  <div class=\"ar\">دي مش تشبيه: جداول SQL هي حرفيًا علاقات n-ary، والعمليات اللي المحاضرة بتعرّفها (اختيار، إسقاط، ربط) هي الجبر اللي كل محرك قاعدة بيانات بينفذه.</div>\n</div>"
    },
    {
     "id": "poset",
     "title": "الترتيب الجزئي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Partial orders <span class=\"g\">الترتيب الجزئي</span></h2>\n  <span class=\"en2\">Lecture 7 · Chapter 3 · 3.4</span>\n  <span class=\"lead\">انعكاسية وضد-تماثلية وتعدية: ترتيب، بس مش بالضرورة بين كل عنصرين.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A relation that is reflexive, antisymmetric and transitive is a <b>partial order</b>. It orders some pairs, and may leave two elements incomparable, which is why it is \"partial\" rather than total.</p>\n  </div>\n  <div class=\"ar\">العلاقة اللي انعكاسية وضد-تماثلية وتعدية اسمها <b>ترتيب جزئي</b>. بترتب بعض الأزواج، وممكن تسيب عنصرين غير متقارنين، وعشان كده اسمها «جزئي» مش كلي.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Relation on a set</th><th>Partial order?</th></tr>\n  <tr><td>≤ on ℤ</td><td>Yes (and total)</td></tr>\n  <tr><td>⊆ on subsets of A</td><td>Yes, but not total</td></tr>\n  <tr><td>| (divides) on ℤ⁺</td><td>Yes, not total</td></tr>\n  <tr><td>= on any set</td><td>Yes, and it is also an equivalence</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Subset inclusion is the standard example of a partial order that is not total: {1} and {2} are incomparable, since neither is a subset of the other. Comparability is not required.</p>\n  </div>\n  <div class=\"ar\">الاحتواء بين المجموعات هو المثال القياسي لترتيب جزئي مش كلي: {1} و{2} غير متقارنين، لأن ولا واحدة جزئية من التانية. والتقارن مش شرط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Note the pattern: equivalence and partial order use the same three properties with one swap. Equivalence needs symmetric, partial order needs antisymmetric, and both need reflexive and transitive.</p>\n  </div>\n  <div class=\"ar\">لاحظ النمط: التكافؤ والترتيب الجزئي بيستخدموا نفس التلات خصائص بتبديل واحد. التكافؤ محتاج تماثلية، والترتيب الجزئي محتاج ضد-تماثلية، والاتنين محتاجين انعكاسية وتعدية.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 7 · quick review</span>\n  <span class=\"lead\">مراجعة العلاقات: الخصائص الخمس، التكافؤ، والترتيب الجزئي في صفحة.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Concept</th><th>Needs</th></tr>\n  <tr><td>Equivalence relation</td><td>reflexive + symmetric + transitive</td></tr>\n  <tr><td>Partial order</td><td>reflexive + antisymmetric + transitive</td></tr>\n  <tr><td>Partition</td><td>classes of an equivalence relation</td></tr>\n  <tr><td>Relation count</td><td>2^(n²) on an n-element set</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks here.</b></p>\n    <ol>\n      <li>Thinking symmetric and antisymmetric are opposites.</li>\n      <li>Checking reflexivity on one element instead of all of them.</li>\n      <li>Forgetting that transitivity needs a third element.</li>\n      <li>Confusing <span class=\"mth\">R⁻¹</span> (swap the pairs) with <span class=\"mth\">R̄</span> (everything not in R).</li>\n      <li>Counting relations as n² instead of <span class=\"mth\">2^(n²)</span>.</li>\n      <li>Calling a relation an equivalence when it fails transitivity.</li>\n      <li>Assuming a partial order must compare every pair.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات هنا:</b> اعتبار التماثلية وضد-التماثلية متعاكستين، فحص الانعكاسية على عنصر واحد، نسيان إن التعدية محتاجة عنصر تالت، الخبط بين المعكوسة والمتممة، عد العلاقات بـn² بدل 2^(n²)، تسمية علاقة تكافؤ وهي فاشلة في التعدية، وافتراض إن الترتيب الجزئي لازم يقارن كل زوج.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٨: الجرافات. الرؤوس والحواف والدرجة، وبعدها أويلر وهاميلتون.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: العلاقات، الخصائص، والتكافؤ.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A relation on a set A with 3 elements can be any of:",
     "qAr": "العلاقة على مجموعة A فيها ٣ عناصر ممكن تكون أي من:",
     "opts": [
      "9 relations",
      "512 relations",
      "6 relations",
      "8 relations"
     ],
     "optsAr": [
      "٩ علاقات",
      "٥١٢ علاقة",
      "٦ علاقات",
      "٨ علاقات"
     ],
     "a": 1,
     "why": "A × A has 9 pairs and each pair is either in or out, so the count is 2⁹ = 512.",
     "whyAr": "A × A فيها ٩ أزواج وكل زوج إما داخل أو بره، فالعدد 2⁹ = ٥١٢.",
     "sec": "pairs"
    },
    {
     "type": "mc",
     "q": "In the zero-one matrix of a relation, a reflexive relation has:",
     "qAr": "في مصفوفة العلاقة، العلاقة الانعكاسية ليها:",
     "opts": [
      "all diagonal entries 1",
      "all diagonal entries 0",
      "a symmetric matrix",
      "no loops"
     ],
     "optsAr": [
      "كل عناصر القطر ١",
      "كل عناصر القطر ٠",
      "مصفوفة متماثلة",
      "مفيش حلقات"
     ],
     "a": 0,
     "why": "Reflexive means (a, a) is in R for every a, which is exactly the diagonal being all ones.",
     "whyAr": "الانعكاسية معناها (a, a) في R لكل a، وده بالظبط إن القطر كله ١.",
     "sec": "matrix"
    },
    {
     "type": "mc",
     "q": "The inverse relation R⁻¹ is obtained by:",
     "qAr": "العلاقة المعكوسة R⁻¹ بتتحصل بـ:",
     "opts": [
      "swapping the two coordinates of every pair",
      "removing the diagonal",
      "taking all pairs not in R",
      "composing R with itself"
     ],
     "optsAr": [
      "قلب إحداثيات كل زوج",
      "شيل القطر",
      "أخذ كل الأزواج اللي مش في R",
      "تركيب R مع نفسها"
     ],
     "a": 0,
     "why": "R⁻¹ contains (b, a) exactly when R contains (a, b), which in the matrix is the transpose.",
     "whyAr": "R⁻¹ فيها (b, a) بالظبط لما R فيها (a, b)، وده في المصفوفة هو التبديل.",
     "sec": "compinv"
    },
    {
     "type": "mc",
     "q": "The complement R̄ contains:",
     "qAr": "المتممة R̄ فيها:",
     "opts": [
      "the reversed pairs",
      "all pairs of A × A not in R",
      "the diagonal only",
      "R composed with itself"
     ],
     "optsAr": [
      "الأزواج المقلوبة",
      "كل أزواج A × A اللي مش في R",
      "القطر بس",
      "R مركبة مع نفسها"
     ],
     "a": 1,
     "why": "The complement is taken inside A × A, so it holds every pair the relation does not.",
     "whyAr": "المتممة بتتحسب جوه A × A، فبتشيل كل زوج مش موجود في العلاقة.",
     "sec": "compinv"
    },
    {
     "type": "mc",
     "q": "If R = {(1,2), (2,3), (3,1)}, then R² contains:",
     "qAr": "لو R = {(1,2), (2,3), (3,1)}، فإن R² فيها:",
     "opts": [
      "(1,3), (2,1), (3,2)",
      "(1,2), (2,3), (3,1)",
      "(1,1), (2,2), (3,3)",
      "nothing"
     ],
     "optsAr": [
      "(1,3), (2,1), (3,2)",
      "(1,2), (2,3), (3,1)",
      "(1,1), (2,2), (3,3)",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "Chaining two steps: 1→2→3 gives (1,3), and the same for the other two starting points.",
     "whyAr": "تسلسل خطوتين: ١→٢→٣ بيدي (1,3)، ونفس الكلام للنقطتين التانيتين.",
     "sec": "powers"
    },
    {
     "type": "mc",
     "q": "A relation is symmetric when:",
     "qAr": "العلاقة تماثلية لما:",
     "opts": [
      "(a, b) ∈ R implies (b, a) ∈ R",
      "(a, b) and (b, a) both imply a = b",
      "(a, a) ∈ R for all a",
      "(a, b), (b, c) imply (a, c)"
     ],
     "optsAr": [
      "(a, b) ∈ R تلزم (b, a) ∈ R",
      "(a, b) و(b, a) يلزموا a = b",
      "(a, a) ∈ R لكل a",
      "(a, b) و(b, c) يلزموا (a, c)"
     ],
     "a": 0,
     "why": "Symmetry requires the reverse pair whenever a pair is present. The second option is antisymmetry.",
     "whyAr": "التماثلية بتطلب الزوج العكسي كلما وُجد زوج. والخيار التاني هو ضد-التماثلية.",
     "sec": "props"
    },
    {
     "type": "mc",
     "q": "A relation is antisymmetric when:",
     "qAr": "العلاقة ضد-تماثلية لما:",
     "opts": [
      "(a, b) ∈ R implies (b, a) ∈ R",
      "(a, b) and (b, a) in R imply a = b",
      "no pair is in R",
      "(a, a) ∈ R for all a"
     ],
     "optsAr": [
      "(a, b) ∈ R تلزم (b, a) ∈ R",
      "(a, b) و(b, a) في R يلزمهم a = b",
      "مفيش زوج في R",
      "(a, a) ∈ R لكل a"
     ],
     "a": 1,
     "why": "Antisymmetry forbids two distinct elements being related in both directions. It does not forbid symmetry in general.",
     "whyAr": "ضد-التماثلية بتمنع إن عنصرين مختلفين يكونوا مرتبطين في الاتجاهين، وهي مش بتمنع التماثل عمومًا.",
     "sec": "props"
    },
    {
     "type": "mc",
     "q": "A relation is transitive when:",
     "qAr": "العلاقة تعدية لما:",
     "opts": [
      "(a, b) ∈ R implies (b, a) ∈ R",
      "(a, b) and (b, c) in R imply (a, c) in R",
      "(a, a) ∈ R for all a",
      "it has no loops"
     ],
     "optsAr": [
      "(a, b) ∈ R تلزم (b, a) ∈ R",
      "(a, b) و(b, c) في R يلزموا (a, c) في R",
      "(a, a) ∈ R لكل a",
      "مفيش حلقات"
     ],
     "a": 1,
     "why": "Transitivity says a two-step connection forces the shortcut to be present too.",
     "whyAr": "التعدية بتقول إن الاتصال بخطوتين بيفرض وجود الاختصار كمان.",
     "sec": "props"
    },
    {
     "type": "mc",
     "q": "An equivalence relation must be:",
     "qAr": "علاقة التكافؤ لازم تكون:",
     "opts": [
      "reflexive, symmetric, transitive",
      "reflexive, antisymmetric, transitive",
      "symmetric only",
      "transitive only"
     ],
     "optsAr": [
      "انعكاسية، تماثلية، تعدية",
      "انعكاسية، ضد-تماثلية، تعدية",
      "تماثلية بس",
      "تعدية بس"
     ],
     "a": 0,
     "why": "All three are required together, and failing any one of them disqualifies the relation.",
     "whyAr": "التلاتة مطلوبين مع بعض، وفشل واحدة منهم بيخرج العلاقة.",
     "sec": "equiv"
    },
    {
     "type": "mc",
     "q": "Congruence modulo 3 on the integers is:",
     "qAr": "التطابق بمعامل ٣ على الأعداد الصحيحة:",
     "opts": [
      "a partial order",
      "an equivalence relation",
      "neither",
      "a function"
     ],
     "optsAr": [
      "ترتيب جزئي",
      "علاقة تكافؤ",
      "ولا واحدة",
      "دالة"
     ],
     "a": 1,
     "why": "It is reflexive, symmetric and transitive, and its classes are the three remainders 0, 1, 2.",
     "whyAr": "هي انعكاسية وتماثلية وتعدية، وفئاتها هي البواقي التلاتة ٠ و١ و٢.",
     "sec": "equiv"
    },
    {
     "type": "mc",
     "q": "The equivalence classes of a relation on a set:",
     "qAr": "فئات التكافؤ لعلاقة على مجموعة:",
     "opts": [
      "overlap freely",
      "partition the set",
      "are all singletons",
      "are all the same size always"
     ],
     "optsAr": [
      "بتتقاطع بحرية",
      "بتقسّم المجموعة",
      "كلها عناصر مفردة",
      "بنفس الحجم دايماً"
     ],
     "a": 1,
     "why": "Every element lies in exactly one class, and distinct classes are disjoint, which is the definition of a partition.",
     "whyAr": "كل عنصر في فئة واحدة بالظبط، والفئات المختلفة منفصلة، وده تعريف التقسيم.",
     "sec": "classes"
    },
    {
     "type": "mc",
     "q": "In a relational database, a tuple corresponds to:",
     "qAr": "في قاعدة بيانات علائقية، الـtuple يقابل:",
     "opts": [
      "a row",
      "a column",
      "a table",
      "a key"
     ],
     "optsAr": [
      "صف",
      "عمود",
      "جدول",
      "مفتاح"
     ],
     "a": 0,
     "why": "The table is the relation, a row is a tuple, a column is an attribute, and a primary key identifies a row uniquely.",
     "whyAr": "الجدول هو العلاقة، والصف tuple، والعمود خاصية، والمفتاح الأساسي بيحدد الصف بشكل وحيد.",
     "sec": "nary"
    },
    {
     "type": "mc",
     "q": "A partial order must be:",
     "qAr": "الترتيب الجزئي لازم يكون:",
     "opts": [
      "reflexive, symmetric, transitive",
      "reflexive, antisymmetric, transitive",
      "irreflexive and symmetric",
      "symmetric and transitive"
     ],
     "optsAr": [
      "انعكاسية، تماثلية، تعدية",
      "انعكاسية، ضد-تماثلية، تعدية",
      "لا-انعكاسية وتماثلية",
      "تماثلية وتعدية"
     ],
     "a": 1,
     "why": "Subset inclusion is the model: reflexive, antisymmetric and transitive, without requiring every pair to be comparable.",
     "whyAr": "الاحتواء بين المجموعات هو النموذج: انعكاسية وضد-تماثلية وتعدية، من غير اشتراط تقارن كل زوج.",
     "sec": "poset"
    },
    {
     "type": "mc",
     "q": "Subset inclusion on the subsets of a set with two elements is:",
     "qAr": "الاحتواء على المجموعات الجزئية لمجموعة فيها عنصرين:",
     "opts": [
      "a total order",
      "a partial order that is not total",
      "an equivalence relation",
      "not a relation"
     ],
     "optsAr": [
      "ترتيب كلي",
      "ترتيب جزئي مش كلي",
      "علاقة تكافؤ",
      "مش علاقة"
     ],
     "a": 1,
     "why": "{1} and {2} are incomparable, so some pairs are not related, which is exactly what makes it partial.",
     "whyAr": "{1} و{2} غير متقارنين، فبعض الأزواج مش مرتبطة، وده بالظبط اللي بيخليه جزئي.",
     "sec": "poset"
    },
    {
     "type": "mc",
     "q": "A relation that is reflexive and symmetric but not transitive is:",
     "qAr": "علاقة انعكاسية وتماثلية بس مش تعدية:",
     "opts": [
      "an equivalence relation",
      "not an equivalence relation",
      "a partial order",
      "a function"
     ],
     "optsAr": [
      "علاقة تكافؤ",
      "مش علاقة تكافؤ",
      "ترتيب جزئي",
      "دالة"
     ],
     "a": 1,
     "why": "Equivalence requires all three properties, so failing transitivity is enough to disqualify it.",
     "whyAr": "التكافؤ بيطلب التلات خصائص، ففشل التعدية كفاية لإخراجها.",
     "sec": "props"
    }
   ]
  },
  {
   "n": 8,
   "id": "l8",
   "title": "الجرافات",
   "en": "Graphs",
   "kicker": "المحاضرة ٨ · CHAPTER 6 · GRAPH THEORY",
   "h1": "الجرافات: المصطلحات والمسارات والدوائر",
   "sub": "الجراف كرؤوس وحواف، الدرجة ونظرية المصافحة، تمثيله، المسارات والاتصال، وأويلر وهاميلتون.",
   "sections": [
    {
     "id": "terms",
     "title": "الجراف والمصطلحات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Graphs and terminology <span class=\"g\">الجراف والمصطلحات</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.1 Graphs</span>\n  <span class=\"lead\">رؤوس وحواف: أبسط تعريف وأهمه، وكل اللي بعده مبني عليه.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>graph</b> G = (V, E) consists of a set V of <b>vertices</b> and a set E of <b>edges</b>. Each edge connects two vertices, called its <b>endpoints</b>. In a simple graph no two vertices are joined twice and no edge starts and ends at the same vertex.</p>\n  </div>\n  <div class=\"ar\"><b>الجراف</b> G = (V, E) فيه مجموعة <b>رؤوس</b> V ومجموعة <b>حواف</b> E. وكل حافة بتوصل رأسين اسمهم <b>نهايات الحافة</b>. وفي الجراف البسيط مفيش رأسين موصولين مرتين ولا حافة بتبدأ وتنتهي عند نفس الرأس.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Term</th><th>Meaning</th></tr>\n  <tr><td>Adjacent</td><td>two vertices joined by an edge</td></tr>\n  <tr><td>Incident</td><td>an edge and one of its endpoints</td></tr>\n  <tr><td>Loop</td><td>an edge from a vertex to itself</td></tr>\n  <tr><td>Isolated vertex</td><td>degree 0</td></tr>\n  <tr><td>Pendant vertex</td><td>degree 1</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two graphs are <b>isomorphic</b> when one can be redrawn as the other: there is a one-to-one correspondence of vertices that preserves adjacency. The drawing may look completely different and the graphs are still the same graph.</p>\n  </div>\n  <div class=\"ar\">جرافين <b>متشاكلين</b> (isomorphic) لما ينفع ترسم واحد زي التاني: فيه تقابل واحد-لواحد بين الرؤوس بيحافظ على التجاور. والرسم ممكن يبقى مختلف تمامًا والجرافين لسه نفس الجراف.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That last point matters in exams: a question may show two very different pictures and ask whether they are the same graph. The answer depends on degrees and adjacency, not on the drawing.</p>\n  </div>\n  <div class=\"ar\">النقطة دي مهمة في الامتحان: ممكن السؤال يعرض صورتين مختلفتين خالص ويسأل هل هما نفس الجراف. والإجابة بتعتمد على الدرجات والتجاور مش على الرسمة.</div>\n</div>"
    },
    {
     "id": "degree",
     "title": "الدرجة وأنواع الرؤوس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Degree of a vertex <span class=\"g\">درجة الرأس</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.1 Graphs</span>\n  <span class=\"lead\">عدد الحواف اللي على الرأس. الحلقة بتتحسب مرتين.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>degree</b> of a vertex, deg(v), is the number of edges incident to it. A <b>loop</b> contributes 2, because it has both endpoints at the same vertex.</p>\n  </div>\n  <div class=\"ar\"><b>درجة الرأس</b> هي عدد الحواف اللي عليه. و<b>الحلقة</b> بتتحسب ٢، لأن طرفيها عند نفس الرأس.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Vertex type</th><th>Degree</th></tr>\n  <tr><td>Isolated</td><td>0</td></tr>\n  <tr><td>Pendant (leaf)</td><td>1</td></tr>\n  <tr><td>Ordinary</td><td>2 or more</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The degree sequence lists the degrees of all vertices, usually in descending order. Two isomorphic graphs must have the same degree sequence, which is why it is the first thing to compare.</p>\n  </div>\n  <div class=\"ar\">متتابعة الدرجات بتسرد درجات كل الرؤوس، عادةً تنازليًا. والجرافين المتشاكلين لازم يكون ليهم نفس متتابعة الدرجات، وعشان كده هي أول حاجة نقارن بيها.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Find all degrees</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">A graph has vertices a, b, c, d with edges ab, ac, ad, bc. Find the degree of each vertex and the degree sequence.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>a is in ab, ac, ad, so deg(a) = 3.\n        <span class=\"why\">Count the edges touching the vertex, not the neighbours only.</span>\n        <div class=\"ar\">a في ab وac وad، فدرجتها ٣. بنعد الحواف اللي على الرأس مش الجيران بس.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>b is in ab and bc, so deg(b) = 2. c is in ac and bc, so deg(c) = 2. d is only in ad, so deg(d) = 1.\n        <span class=\"why\">d is pendant, which is worth noticing: it can only be an endpoint of a path.</span>\n        <div class=\"ar\">b في ab وbc فدرجتها ٢، وc زي كده، وd في ad بس فدرجتها ١. وd رأس معلّق، وده يستحق الملاحظة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Degree sequence: 3, 2, 2, 1, and the sum is 8.\n        <span class=\"why\">The sum matters because it must be even, as the handshake theorem says.</span>\n        <div class=\"ar\">متتابعة الدرجات ٣، ٢، ٢، ١ ومجموعها ٨. والمجموع مهم لأنه لازم يكون زوجي حسب نظرية المصافحة.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> degrees 3, 2, 2, 1 with sum 8, which equals twice the number of edges (4 edges). That relation is not a coincidence.\n      <div class=\"ar\">الخلاصة: الدرجات ٣ و٢ و٢ و١ ومجموعها ٨ = ضعف عدد الحواف (٤). والعلاقة دي مش صدفة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "handshake",
     "title": "نظرية المصافحة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The handshaking theorem <span class=\"g\">نظرية المصافحة</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.1.1</span>\n  <span class=\"lead\">مجموع الدرجات = ضعف عدد الحواف. ومنها نتيجة قوية عن الرؤوس الفردية.</span>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Handshaking</span>\n  <div class=\"fx\">Σ deg(v) = 2|E|</div>\n  <div class=\"legend\"><span>every edge has two endpoints, so it adds 2 to the total</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two consequences follow immediately. First, the sum of all degrees is always <b>even</b>. Second, the number of vertices with <b>odd</b> degree must be even, because an odd sum could not come from an even total.</p>\n  </div>\n  <div class=\"ar\">نتيجتين فوريتين: مجموع الدرجات دايماً <b>زوجي</b>، وعدد الرؤوس ذات الدرجة <b>الفردية</b> لازم يكون زوجي، لأن مجموع فردي مستحيل يطلع من إجمالي زوجي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That second consequence is the fastest way to answer \"does such a graph exist?\" questions. A degree sequence with an odd number of odd entries cannot be a graph, whatever else it looks like.</p>\n  </div>\n  <div class=\"ar\">النتيجة التانية أسرع طريقة للإجابة على أسئلة «هل الجراف ده موجود؟». أي متتابعة درجات فيها عدد فردي من الدرجات الفردية مستحيل تكون جراف، مهما كان شكلها.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>How many edges?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">A graph has 6 vertices, each of degree 10. How many edges does it have?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Sum of degrees = 6 × 10 = 60.\n        <span class=\"why\">Every vertex contributes its degree, and here they are all equal.</span>\n        <div class=\"ar\">مجموع الدرجات = ٦ × ١٠ = ٦٠، لأن كل رأس بيساهم بدرجته وكلهم متساويين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>By handshaking, 60 = 2|E|, so |E| = 30.\n        <span class=\"why\">The total counts each edge twice, once at each endpoint.</span>\n        <div class=\"ar\">بنظرية المصافحة ٦٠ = ٢|E|، فـ|E| = ٣٠. والمجموع بيعد كل حافة مرتين، مرة عند كل طرف.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Check the parity: 6 odd vertices, an even count, so nothing contradicts the theorem.\n        <span class=\"why\">The parity check is a quick sanity test on any degree sequence.</span>\n        <div class=\"ar\">نتشيك الزوجية: ٦ رؤوس فردية وده عدد زوجي، فمفيش تعارض مع النظرية.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 30 edges. Note that 6 vertices each of degree 10 requires loops or repeated edges in a simple graph, since a simple graph on 6 vertices has maximum degree 5.\n      <div class=\"ar\">الخلاصة: ٣٠ حافة. ولاحظ إن ٦ رؤوس بدرجة ١٠ محتاجة حلقات أو حواف مكررة في جراف بسيط، لأن أقصى درجة في جراف بسيط بـ٦ رؤوس هي ٥.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "special",
     "title": "جرافات خاصة وأشجار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Special graphs and subgraphs <span class=\"g\">جرافات خاصة وأشجار</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.1</span>\n  <span class=\"lead\">أنواع بتتكرر في كل سؤال: كامل، دائري، ثنائي، وشجرة.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Graph</th><th>Definition</th><th>Edges</th></tr>\n  <tr><td>Kₙ complete</td><td>every pair joined</td><td>n(n−1)/2</td></tr>\n  <tr><td>Cₙ cycle</td><td>a single closed ring</td><td>n</td></tr>\n  <tr><td>Wₙ wheel</td><td>cycle plus a centre joined to all</td><td>2n</td></tr>\n  <tr><td>Qₙ hypercube</td><td>bit strings of length n, differ in one bit</td><td>n·2ⁿ⁻¹</td></tr>\n  <tr><td>Tree</td><td>connected and has no cycles</td><td>n−1</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>subgraph</b> of G is a graph whose vertices and edges are all in G. An <b>induced</b> subgraph keeps every edge of G between the chosen vertices; a general subgraph may drop some of them.</p>\n  </div>\n  <div class=\"ar\"><b>الجراف الجزئي</b> رؤوسه وحوافه كلها من G. والجراف <b>المستحث</b> بيحتفظ بكل حواف G بين الرؤوس المختارة، أما الجزئي العام فممكن يسيب بعضها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>tree</b> is the connected graph with no cycles, and it always has exactly n − 1 edges for n vertices. That single fact answers a large family of counting questions.</p>\n  </div>\n  <div class=\"ar\"><b>الشجرة</b> جراف متصل بلا دورات، ودايماً ليها n − 1 حافة لـn رأس. والحقيقة الواحدة دي بتجاوب عيلة كبيرة من أسئلة العد.</div>\n</div>"
    },
    {
     "id": "represent",
     "title": "تمثيل الجرافات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Representing graphs <span class=\"g\">تمثيل الجرافات</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.1</span>\n  <span class=\"lead\">مصفوفة تجاور، مصفوفة ارتباط، أو قوائم: كل واحدة ليها استخدام.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>adjacency matrix</b> of a graph with n vertices is an n × n zero-one matrix with 1 in position (i, j) when vertices i and j are joined. For an undirected graph the matrix is symmetric.</p>\n  </div>\n  <div class=\"ar\"><b>مصفوفة التجاور</b> لجراف بـn رأس هي مصفوفة n × n من ٠ و١، فيها ١ في (i, j) لما الرأسين i و j متوصلين. وفي الجراف غير الموجه المصفوفة متماثلة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>incidence matrix</b> has a row per vertex and a column per edge, with a 1 marking which vertices that edge touches. An <b>adjacency list</b> stores, for each vertex, only its neighbours.</p>\n  </div>\n  <div class=\"ar\"><b>مصفوفة الارتباط</b> فيها صف لكل رأس وعمود لكل حافة، والـ١ بتحدد الرؤوس اللي الحافة بتلمسها. و<b>قوائم التجاور</b> بتخزن لكل رأس جيرانه بس.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Representation</th><th>Good for</th><th>Cost</th></tr>\n  <tr><td>Adjacency matrix</td><td>testing if an edge exists</td><td>n² space</td></tr>\n  <tr><td>Adjacency list</td><td>sparse graphs, walking neighbours</td><td>n + m space</td></tr>\n  <tr><td>Incidence matrix</td><td>relating edges to vertices</td><td>n × m space</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is the same trade-off you meet in data structures: a dense table answers one question in constant time and wastes memory, a list saves memory and costs a scan. The choice depends on the graph, not on taste.</p>\n  </div>\n  <div class=\"ar\">ده نفس المقايضة اللي بتقابلها في هياكل البيانات: الجدول الكثيف بيجاوب سؤال واحد في زمن ثابت وبيضيع ذاكرة، والقوايم بتوفر ذاكرة وتكلف مسح. والاختيار بيعتمد على الجراف مش على الذوق.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Build an adjacency matrix</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Build the adjacency matrix of the graph with vertices 1, 2, 3, 4 and edges 12, 23, 34, 41.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Row 1 has 1s at columns 2 and 4, because 1 is joined to 2 and 4.\n        <span class=\"why\">Each row records that vertex's neighbours.</span>\n        <div class=\"ar\">الصف ١ فيه ١ في العمودين ٢ و٤، لأن ١ متوصل بـ٢ و٤.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Rows 2, 3, 4 follow the same pattern, giving a matrix with 1s just off the diagonal in a ring.\n        <span class=\"why\">The graph is a 4-cycle, so each vertex has exactly two neighbours.</span>\n        <div class=\"ar\">الصفوف التانية بنفس النمط، فالمصفوفة فيها ١ جنب القطر في شكل حلقة، لأن الجراف دورة رباعية وكل رأس ليه جارين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>The diagonal is all 0, so there are no loops, and the matrix is symmetric.\n        <span class=\"why\">Zero diagonal means no vertex is joined to itself, and symmetry is expected for an undirected graph.</span>\n        <div class=\"ar\">القطر كله صفر يعني مفيش حلقات، والمصفوفة متماثلة وده متوقع للجراف غير الموجه.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> each row sums to the degree of that vertex, which is a useful check on any adjacency matrix you build.\n      <div class=\"ar\">الخلاصة: مجموع كل صف = درجة الرأس، وده تشييك مفيد على أي مصفوفة تجاور تبنيها.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "paths",
     "title": "المسارات والاتصال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Walks, paths and connectivity <span class=\"g\">المسارات والاتصال</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.1</span>\n  <span class=\"lead\">مشي، مسار، مسار بسيط: تلات كلمات بمعاني مختلفة لازم تتفرق.</span>\n</div>\n\n<dl class=\"law\">\n  <dt>Walk</dt><dd>a sequence of vertices and edges, repeats allowed</dd>\n  <dt>Path</dt><dd>a walk with no repeated edge</dd>\n  <dt>Simple path</dt><dd>a walk with no repeated vertex</dd>\n  <dt>Circuit</dt><dd>a closed walk, start = end</dd>\n  <dt>Connected</dt><dd>a path exists between every pair of vertices</dd>\n</dl>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>length</b> of a walk is the number of edges in it. A graph is <b>connected</b> when you can get from any vertex to any other; otherwise it splits into <b>components</b>, each of which is connected on its own.</p>\n  </div>\n  <div class=\"ar\"><b>طول</b> المشي هو عدد الحواف فيه. والجراف <b>متصل</b> لما تقدر توصل من أي رأس لأي رأس تاني، وإلا بينقسم لـ<b>مكونات</b>، كل واحدة متصلة لوحدها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The adjacency matrix connects back to the powers of a relation: the (i, j) entry of Aᵏ counts the walks of length k from i to j. That is why reachability can be computed by repeated matrix multiplication.</p>\n  </div>\n  <div class=\"ar\">مصفوفة التجاور بتربط بالقوى: العنصر (i, j) في Aᵏ بيعد المسارات بطول k من i لـj. وعشان كده قابلية الوصول بتتحسب بضرب المصفوفات المتكرر.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Count walks of length 2</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">In the 4-cycle 1–2–3–4–1, how many walks of length 2 go from vertex 1 to vertex 1, and from 1 to 2?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Walks of length 2 from 1 back to 1: 1–2–1 and 1–4–1, so two.\n        <span class=\"why\">Each walk goes out and comes back along a different edge.</span>\n        <div class=\"ar\">مسارات بطول ٢ من ١ لـ١: ١–٢–١ و١–٤–١، فاتنين، لأن كل مسار بيطلع ويرجع بحافة مختلفة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>From 1 to 2: 1–4–3–2 is length 3, not 2. The only length-2 routes need a common neighbour, and 1 and 2 share none.\n        <span class=\"why\">A length-2 walk from a to b exists only if a and b have a common neighbour.</span>\n        <div class=\"ar\">من ١ لـ٢: ١–٤–٣–٢ طوله ٣ مش ٢. وأي مسار بطول ٢ محتاج جار مشترك، و١ و٢ مالهمش جار مشترك.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So the answer is 2 walks from 1 to 1 and 0 walks of length 2 from 1 to 2.\n        <span class=\"why\">Counting walks is a matrix computation: it is the (1,1) and (1,2) entries of A².</span>\n        <div class=\"ar\">فالإجابة: ٢ من ١ لـ١ وصفر من ١ لـ٢ بطول ٢. وعد المسارات حساب مصفوفة: العنصرين (1,1) و(1,2) من A².</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 2 and 0. This is the graph version of R² from Lecture 7, and the same counting idea powers search algorithms.\n      <div class=\"ar\">الخلاصة: ٢ و٠. وده نسخة الجراف من R² في المحاضرة ٧، ونفس فكرة العد هي أساس خوارزميات البحث.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "euler",
     "title": "مسارات ودوائر أويلر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Euler paths and circuits <span class=\"g\">مسارات ودوائر أويلر</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.2</span>\n  <span class=\"lead\">تلف كل حافة مرة واحدة بالظبط. والشرط كله في الدرجات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>Euler circuit</b> uses every edge exactly once and returns to the start. An <b>Euler path</b> uses every edge exactly once without returning. Both require the graph to be connected apart from isolated vertices.</p>\n  </div>\n  <div class=\"ar\"><b>دائرة أويلر</b> بتستخدم كل حافة مرة واحدة بالظبط وترجع لنقطة البداية. و<b>مسار أويلر</b> بيستخدم كل حافة مرة واحدة من غير رجوع. والاتنين محتاجين الجراف يكون متصل ما عدا الرؤوس المعزولة.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Condition</th><th>Conclusion</th></tr>\n  <tr><td>every degree even</td><td>Euler circuit exists</td></tr>\n  <tr><td>exactly two odd degrees</td><td>Euler path exists, not a circuit</td></tr>\n  <tr><td>four or more odd degrees</td><td>neither exists</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Why the parity rule works: every time you enter a vertex you must leave it, so edges are used in pairs. An odd degree forces the path to start or end there, and a path has only two ends.</p>\n  </div>\n  <div class=\"ar\">ليه قاعدة الزوجية شغالة: كل مرة تدخل رأس لازم تخرج منه، فالحواف بتستخدم أزواج. والدرجة الفردية بتفرض إن المسار يبدأ أو ينتهي عندها، والمسار ليه طرفين بس.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>Decide for a given graph</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">A connected graph has degrees 4, 4, 2, 2, 2, 2. Does it have an Euler circuit?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>List the degrees: 4, 4, 2, 2, 2, 2. All are even.\n        <span class=\"why\">The test depends only on the parity of the degrees, not on the drawing.</span>\n        <div class=\"ar\">الدرجات: ٤، ٤، ٢، ٢، ٢، ٢، وكلها زوجية. والاختبار بيعتمد على زوجية الدرجات مش على الرسمة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>No odd degrees at all, so every time you enter a vertex you can leave it.\n        <span class=\"why\">That is exactly the condition that lets the walk continue until all edges are used.</span>\n        <div class=\"ar\">مفيش أي درجة فردية، فكل مرة تدخل رأس تقدر تخرج منه، وده بالظبط الشرط اللي بيسمح للمشي يكمل لحد ما كل الحواف تستخدم.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>The graph is connected, so an Euler circuit exists.\n        <span class=\"why\">Connectivity must be checked separately, because a disconnected graph can have even degrees and still fail.</span>\n        <div class=\"ar\">الجراف متصل، فدائرة أويلر موجودة. والاتصال لازم يتفحص لوحده، لأن جراف منفصل ممكن تكون درجاته زوجية وبرضه ما يتحققش.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> yes, an Euler circuit exists. If exactly two vertices had odd degree, the answer would be an Euler path but not a circuit.\n      <div class=\"ar\">الخلاصة: أيوه، دائرة أويلر موجودة. ولو كان فيه رأسين بس بدرجة فردية، كانت الإجابة مسار أويلر مش دائرة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "hamilton",
     "title": "مسارات ودوائر هاميلتون",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Hamiltonian paths and circuits <span class=\"g\">هاميلتون</span></h2>\n  <span class=\"en2\">Lecture 8 · Chapter 6 · 6.3</span>\n  <span class=\"lead\">كل رأس مرة واحدة، مش كل حافة. وده اللي بيخليها أصعب من أويلر.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>Hamiltonian path</b> visits every vertex exactly once. A <b>Hamiltonian circuit</b> does that and returns to the start. The condition is about vertices, while Euler's condition is about edges.</p>\n  </div>\n  <div class=\"ar\"><b>مسار هاميلتون</b> بيمر على كل رأس مرة واحدة بالظبط. و<b>دائرة هاميلتون</b> بتعمل كده وترجع للبداية. والشرط هنا على الرؤوس، بينما شرط أويلر على الحواف.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Question</th><th>Uses</th><th>Simple test?</th></tr>\n  <tr><td>Euler</td><td>every edge once</td><td>Yes: degree parity</td></tr>\n  <tr><td>Hamilton</td><td>every vertex once</td><td>No simple necessary-and-sufficient test</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That asymmetry is the important lesson: Euler has a clean test, Hamilton does not. Deciding whether a Hamiltonian circuit exists is a hard problem, and that hardness is the root of the travelling salesman problem.</p>\n  </div>\n  <div class=\"ar\">عدم التماثل ده هو الدرس المهم: أويلر ليه اختبار واضح، وهاميلتون مفيش. وتحديد وجود دائرة هاميلتون مسألة صعبة، والصعوبة دي هي أصل مسألة البائع المتجول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Useful sufficient conditions to remember: the complete graph Kₙ always has one, and a graph where every vertex has degree at least n/2 always has one. These are enough for exams, not necessary in general.</p>\n  </div>\n  <div class=\"ar\">شروط كافية تستحق التذكر: الجراف الكامل Kₙ دايماً فيه واحدة، وأي جراف كل رأس فيه درجة n/2 على الأقل دايماً فيه واحدة. ودي كافية للامتحان ومش لازمة عمومًا.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Euler versus Hamilton on the same graph</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Take the 4-cycle 1–2–3–4–1. Does it have an Euler circuit? A Hamiltonian circuit?</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Degrees are all 2, so every degree is even and the graph is connected.\n        <span class=\"why\">Both conditions for an Euler circuit are satisfied.</span>\n        <div class=\"ar\">كل الدرجات ٢، فكلها زوجية والجراف متصل، والشرطين لدائرة أويلر متحققين.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So an Euler circuit exists: go around the ring once.\n        <span class=\"why\">Using every edge once and returning is exactly going around the cycle.</span>\n        <div class=\"ar\">فدائرة أويلر موجودة: لف حول الحلقة مرة واحدة، لأن استخدام كل حافة مرة والرجوع هو بالظبط اللف.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>A Hamiltonian circuit also exists: 1–2–3–4–1 visits each vertex once and returns.\n        <span class=\"why\">Here the same route satisfies both definitions, which happens often on small cycles.</span>\n        <div class=\"ar\">ودائرة هاميلتون كمان موجودة: ١–٢–٣–٤–١ بتمر على كل رأس مرة وترجع. وهنا نفس الطريق بيحقق التعريفين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> both exist here. The distinction shows up on graphs where one exists and the other does not, so always check which one the question asks for.\n      <div class=\"ar\">الخلاصة: الاتنين موجودين هنا. والفرق بيظهر في جرافات واحدة موجودة فيها والتانية لأ، فدائماً راجع السؤال بيطلب أنهي واحدة.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 8 · quick review</span>\n  <span class=\"lead\">مراجعة الجرافات: الدرجات، المصافحة، أويلر وهاميلتون في صفحة.</span>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">Everything in one line each</span>\n  <div class=\"fx\">Σ deg(v) = 2|E| &nbsp;·&nbsp; tree: |E| = |V| − 1</div>\n  <div class=\"fx\">Euler circuit ⟺ all degrees even &nbsp;·&nbsp; Euler path ⟺ exactly two odd</div>\n  <div class=\"legend\"><span>Hamilton has no parity test, so check the definition</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks here.</b></p>\n    <ol>\n      <li>Counting a loop as degree 1 instead of 2.</li>\n      <li>Forgetting that the handshaking sum must be even.</li>\n      <li>Reading a degree sequence with an odd number of odd entries as a valid graph.</li>\n      <li>Confusing adjacency with incidence matrices.</li>\n      <li>Calling a walk a path when edges repeat.</li>\n      <li>Testing Euler conditions on a disconnected graph and ignoring connectivity.</li>\n      <li>Applying the degree-parity test to a Hamiltonian question.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات هنا:</b> حساب الحلقة ١ بدل ٢، نسيان إن مجموع المصافحة لازم زوجي، اعتبار متتابعة فيها عدد فردي من الدرجات الفردية جراف صحيح، الخبط بين مصفوفة التجاور والارتباط، تسمية مشي فيه حواف مكررة مسار، اختبار أويلر على جراف منفصل من غير فحص الاتصال، وتطبيق اختبار الزوجية على سؤال هاميلتون.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">➡️</div>\n  <div>\n    <b>اللي جاي</b>\n    <p>المحاضرة ٩: نظرية الأعداد. القسمة والـmod والأولية وgcd، وهي اللي بتقوم عليها التشفير.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: الدرجات، أويلر، هاميلتون، والتمثيل.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The degree of a vertex is:",
     "qAr": "درجة الرأس هي:",
     "opts": [
      "the number of edges incident to it",
      "the number of vertices in the graph",
      "the number of loops only",
      "the number of components"
     ],
     "optsAr": [
      "عدد الحواف اللي عليه",
      "عدد رؤوس الجراف",
      "عدد الحلقات بس",
      "عدد المكونات"
     ],
     "a": 0,
     "why": "Degree counts incident edges, and a loop counts twice because both its endpoints are at that vertex.",
     "whyAr": "الدرجة بتعد الحواف اللي على الرأس، والحلقة بتتحسب مرتين لأن طرفيها عند نفس الرأس.",
     "sec": "terms"
    },
    {
     "type": "mc",
     "q": "A loop contributes to the degree of its vertex:",
     "qAr": "الحلقة بتضيف لدرجة رأسها:",
     "opts": [
      "1",
      "2",
      "0",
      "3"
     ],
     "optsAr": [
      "١",
      "٢",
      "٠",
      "٣"
     ],
     "a": 1,
     "why": "A loop has both endpoints at the same vertex, so it adds 2 to the handshaking sum.",
     "whyAr": "الحلقة طرفيها عند نفس الرأس، فبتضيف ٢ لمجموع المصافحة.",
     "sec": "degree"
    },
    {
     "type": "mc",
     "q": "A vertex of degree 1 is called:",
     "qAr": "الرأس اللي درجته ١ اسمه:",
     "opts": [
      "isolated",
      "pendant",
      "loop",
      "component"
     ],
     "optsAr": [
      "معزول",
      "معلّق",
      "حلقة",
      "مكوّن"
     ],
     "a": 1,
     "why": "Degree 1 is a pendant vertex (a leaf). Degree 0 is isolated.",
     "whyAr": "الدرجة ١ اسمها رأس معلّق، والدرجة ٠ اسمها معزول.",
     "sec": "degree"
    },
    {
     "type": "mc",
     "q": "By the handshaking theorem, the sum of all degrees equals:",
     "qAr": "بنظرية المصافحة، مجموع كل الدرجات يساوي:",
     "opts": [
      "|E|",
      "2|E|",
      "|V|",
      "|V| + |E|"
     ],
     "optsAr": [
      "|E|",
      "٢|E|",
      "|V|",
      "|V| + |E|"
     ],
     "a": 1,
     "why": "Every edge has two endpoints, so it contributes 1 to the degree of each and 2 to the total.",
     "whyAr": "كل حافة ليها طرفين، فبتضيف ١ لدرجة كل طرف و٢ للمجموع.",
     "sec": "handshake"
    },
    {
     "type": "mc",
     "q": "A graph with 6 vertices, each of degree 10, has how many edges?",
     "qAr": "جراف بـ٦ رؤوس، كل رأس درجته ١٠، فيه كام حافة؟",
     "opts": [
      "60",
      "30",
      "15",
      "10"
     ],
     "optsAr": [
      "٦٠",
      "٣٠",
      "١٥",
      "١٠"
     ],
     "a": 1,
     "why": "The degree sum is 60, and 60 = 2|E| gives |E| = 30.",
     "whyAr": "مجموع الدرجات ٦٠، ومن ٦٠ = ٢|E| يبقى |E| = ٣٠.",
     "sec": "handshake"
    },
    {
     "type": "mc",
     "q": "A degree sequence with three vertices of odd degree:",
     "qAr": "متتابعة درجات فيها تلات رؤوس بدرجة فردية:",
     "opts": [
      "is a valid graph",
      "cannot be a graph",
      "must be a tree",
      "must be connected"
     ],
     "optsAr": [
      "جراف صحيح",
      "مستحيل تكون جراف",
      "لازم تكون شجرة",
      "لازم تكون متصلة"
     ],
     "a": 1,
     "why": "The number of odd-degree vertices must be even, because the degree sum is even.",
     "whyAr": "عدد الرؤوس ذات الدرجة الفردية لازم يكون زوجي، لأن مجموع الدرجات زوجي.",
     "sec": "handshake"
    },
    {
     "type": "mc",
     "q": "The complete graph Kₙ has how many edges?",
     "qAr": "الجراف الكامل Kₙ فيه كام حافة؟",
     "opts": [
      "n",
      "n(n−1)/2",
      "n²",
      "2n"
     ],
     "optsAr": [
      "n",
      "n(n−1)/2",
      "n²",
      "2n"
     ],
     "a": 1,
     "why": "Every pair of the n vertices is joined once, which gives n(n−1)/2 edges.",
     "whyAr": "كل زوج من الرؤوس متوصل مرة واحدة، فالناتج n(n−1)/2.",
     "sec": "special"
    },
    {
     "type": "mc",
     "q": "A tree with n vertices has:",
     "qAr": "الشجرة بـn رأس فيها:",
     "opts": [
      "n edges",
      "n − 1 edges",
      "n + 1 edges",
      "2n edges"
     ],
     "optsAr": [
      "n حافة",
      "n − 1 حافة",
      "n + 1 حافة",
      "2n حافة"
     ],
     "a": 1,
     "why": "A tree is connected with no cycles, and that forces exactly n − 1 edges.",
     "whyAr": "الشجرة متصلة بلا دورات، وده بيفرض n − 1 حافة بالظبط.",
     "sec": "special"
    },
    {
     "type": "mc",
     "q": "In an adjacency matrix, a row sums to:",
     "qAr": "في مصفوفة التجاور، مجموع الصف يساوي:",
     "opts": [
      "the degree of that vertex",
      "the number of edges",
      "the number of vertices",
      "always 1"
     ],
     "optsAr": [
      "درجة الرأس",
      "عدد الحواف",
      "عدد الرؤوس",
      "دايماً ١"
     ],
     "a": 0,
     "why": "Each 1 in the row is a neighbour, so the row total is exactly the degree.",
     "whyAr": "كل ١ في الصف تعني جار، فمجموع الصف هو الدرجة بالظبط.",
     "sec": "represent"
    },
    {
     "type": "mc",
     "q": "A walk in which no edge repeats is called:",
     "qAr": "المشي اللي مفيش حافة بتتكرر فيه اسمه:",
     "opts": [
      "a path",
      "a circuit",
      "a component",
      "a cycle"
     ],
     "optsAr": [
      "مسار",
      "دائرة",
      "مكوّن",
      "دورة"
     ],
     "a": 0,
     "why": "A path allows repeated vertices but not repeated edges. A simple path forbids repeated vertices as well.",
     "whyAr": "المسار بيسمح بتكرار الرؤوس ويمنع تكرار الحواف، والمسار البسيط بيمنع تكرار الرؤوس كمان.",
     "sec": "paths"
    },
    {
     "type": "mc",
     "q": "A graph has an Euler circuit exactly when:",
     "qAr": "الجراف فيه دائرة أويلر بالظبط لما:",
     "opts": [
      "all degrees are even",
      "exactly two degrees are odd",
      "all degrees are odd",
      "it has no loops"
     ],
     "optsAr": [
      "كل الدرجات زوجية",
      "فيه درجتين فرديتين بالظبط",
      "كل الدرجات فردية",
      "مفيش حلقات"
     ],
     "a": 0,
     "why": "Entering and leaving uses edges in pairs, so all degrees must be even. Two odd degrees give a path, not a circuit.",
     "whyAr": "الدخول والخروج بيستهلك الحواف أزواج، فكل الدرجات لازم تكون زوجية. ودرجتين فرديتين بتدّي مسار مش دائرة.",
     "sec": "euler"
    },
    {
     "type": "mc",
     "q": "A graph has an Euler path but not an Euler circuit when:",
     "qAr": "الجراف فيه مسار أويلر ومش دائرة أويلر لما:",
     "opts": [
      "all degrees are even",
      "exactly two vertices have odd degree",
      "four vertices have odd degree",
      "it is disconnected"
     ],
     "optsAr": [
      "كل الدرجات زوجية",
      "فيه رأسين بالظبط درجة فردية",
      "أربع رؤوس درجة فردية",
      "يكون منفصل"
     ],
     "a": 1,
     "why": "The two odd vertices must be the start and the end of the path, so the path cannot close into a circuit.",
     "whyAr": "الرأسين الفرديين لازم يكونوا بداية ونهاية المسار، فالمسار مستحيل يقفل دائرة.",
     "sec": "euler"
    },
    {
     "type": "mc",
     "q": "A Hamiltonian path visits:",
     "qAr": "مسار هاميلتون بيمر على:",
     "opts": [
      "every edge once",
      "every vertex once",
      "every edge at least once",
      "only the pendant vertices"
     ],
     "optsAr": [
      "كل حافة مرة",
      "كل رأس مرة",
      "كل حافة مرة على الأقل",
      "الرؤوس المعلقة بس"
     ],
     "a": 1,
     "why": "Hamilton is about vertices, while Euler is about edges. Mixing them up is the usual error.",
     "whyAr": "هاميلتون عن الرؤوس وأويلر عن الحواف، والخبط بينهم هو الغلطة المعتادة.",
     "sec": "hamilton"
    },
    {
     "type": "mc",
     "q": "Deciding whether a graph has a Hamiltonian circuit:",
     "qAr": "تحديد هل الجراف فيه دائرة هاميلتون:",
     "opts": [
      "has a simple parity test like Euler",
      "is a hard problem with no simple test",
      "depends only on the number of edges",
      "is always true for connected graphs"
     ],
     "optsAr": [
      "ليه اختبار زوجية بسيط زي أويلر",
      "مسألة صعبة بلا اختبار بسيط",
      "بيعتمد على عدد الحواف بس",
      "صح دايماً للجرافات المتصلة"
     ],
     "a": 1,
     "why": "There is no simple necessary-and-sufficient condition, and that difficulty underlies the travelling salesman problem.",
     "whyAr": "مفيش شرط بسيط لازم وكافي، والصعوبة دي هي أصل مسألة البائع المتجول.",
     "sec": "hamilton"
    },
    {
     "type": "mc",
     "q": "The hypercube Qₙ is built from:",
     "qAr": "الهايبركيوب Qₙ مبني من:",
     "opts": [
      "all n-bit strings, joined when they differ in one bit",
      "all subsets, joined when disjoint",
      "a single cycle of length n",
      "n isolated vertices"
     ],
     "optsAr": [
      "كل سلاسل البتات بطول n، متوصلين لما يختلفوا في بت واحد",
      "كل المجموعات الجزئية، متوصلين لما تكون منفصلة",
      "دورة واحدة بطول n",
      "n رأس معزول"
     ],
     "a": 0,
     "why": "Its vertices are the 2ⁿ bit strings, and edges join strings at Hamming distance 1, which is the structure of a parallel machine's network.",
     "whyAr": "رؤوسه هي 2ⁿ سلسلة بتات، والحواف بتوصل السلاسل اللي مسافة هامنج بينهم ١، وده تركيب شبكة الآلة المتوازية.",
     "sec": "special"
    }
   ]
  },
  {
   "n": 9,
   "id": "l9",
   "title": "نظرية الأعداد",
   "en": "Number Theory",
   "kicker": "المحاضرة ٩ · NUMBER THEORY · THE FUNDAMENTALS",
   "h1": "نظرية الأعداد: القسمة والأولية وgcd",
   "sub": "قسمة الأعداد، الـmod والتطابق، الأعداد الأولية، وgcd وlcm وخوارزمية إقليدس.",
   "sections": [
    {
     "id": "division",
     "title": "القسمة وخوارزمية القسمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>The division algorithm <span class=\"g\">خوارزمية القسمة</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory · 1. The integers and division</span>\n  <span class=\"lead\">أي قسمة ليها خارج وباقي وحيدين، والباقي دايماً غير سالب وأقل من المقسوم عليه.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For integers a and d with d &gt; 0 there exist <b>unique</b> integers q and r such that <span class=\"mth\">a = dq + r</span> and <span class=\"mth\">0 ≤ r &lt; d</span>. Here q is the quotient and r the remainder.</p>\n  </div>\n  <div class=\"ar\">لأي عددين صحيحين a و d حيث d &gt; 0 فيه عددين صحيحين <b>وحيدين</b> q و r بحيث <span class=\"mth\">a = dq + r</span> و<span class=\"mth\">0 ≤ r &lt; d</span>. و q هو الخارج و r الباقي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If <span class=\"mth\">r = 0</span> we say d <b>divides</b> a, written <span class=\"mth\">d | a</span>. That is the basic vocabulary of the whole lecture: 3 | 12 because 12 = 3·4 + 0, but 5 ∤ 12.</p>\n  </div>\n  <div class=\"ar\">لو <span class=\"mth\">r = 0</span> بنقول d <b>بتقسم</b> a ونكتب <span class=\"mth\">d | a</span>. وده أساس مفردات المحاضرة كلها: ٣ تقسم ١٢ لأن ١٢ = ٣·٤ + ٠، لكن ٥ مش بتقسم ١٢.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The remainder is always non-negative, even when a is negative. That is the single most common trap: −11 divided by 3 gives q = −4 and r = 1, not q = −3 and r = −2.</p>\n  </div>\n  <div class=\"ar\">الباقي دايماً غير سالب حتى لو a سالب. وده أشهر فخ: −١١ على ٣ بيدي q = −4 و r = 1، مش q = −3 و r = −2.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Divide a negative number</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Write −11 = 3q + r with 0 ≤ r &lt; 3.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Find the largest multiple of 3 that does not exceed −11: that is −12 = 3(−4).\n        <span class=\"why\">Going to −9 would exceed −11, so the quotient must be −4.</span>\n        <div class=\"ar\">نلاقي أكبر مضاعف للـ٣ مش أكبر من −11: وهو −12 = ٣(−٤). والذهاب لـ−9 هيعدي −11، فالخارج لازم يكون −4.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Then r = −11 − (−12) = 1.\n        <span class=\"why\">The remainder is what is left after subtracting the multiple, and it must be non-negative.</span>\n        <div class=\"ar\">يبقى r = −11 − (−12) = 1، والباقي هو اللي فاضل بعد طرح المضاعف ولازم يكون غير سالب.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Check: 3(−4) + 1 = −12 + 1 = −11 ✓ and 0 ≤ 1 &lt; 3 ✓\n        <span class=\"why\">Both conditions of the theorem must hold, not just the equation.</span>\n        <div class=\"ar\">تشييك: ٣(−٤) + ١ = −11 ✓ و ٠ ≤ ١ &lt; ٣ ✓ والشرطين لازم يتحققوا مش المعادلة بس.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> q = −4, r = 1. Writing r = −2 would satisfy the equation but break the range condition, and that is exactly why the theorem states the range.\n      <div class=\"ar\">الخلاصة: q = −4 و r = 1. وكتابة r = −2 كانت هتحقق المعادلة وتكسر شرط المدى، وعشان كده النظرية بتنص على المدى.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "mod",
     "title": "الـmod",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The mod operator <span class=\"g\">الـmod</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory</span>\n  <span class=\"lead\">mod بترجّع الباقي، div بترجّع الخارج. والاتنين من نفس القسمة.</span>\n</div>\n\n<dl class=\"law\">\n  <dt>a mod d</dt><dd>the remainder r in a = dq + r</dd>\n  <dt>a div d</dt><dd>the quotient q in the same equation</dd>\n</dl>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The relation between them</span>\n  <div class=\"fx\">a = d · (a div d) + (a mod d) &nbsp;·&nbsp; a mod d = a − d⌊a/d⌋</div>\n  <div class=\"legend\"><span>the floor in the second formula is why negatives behave correctly</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The floor formula explains the negative case: <span class=\"mth\">−11 mod 3 = −11 − 3⌊−3.67⌋ = −11 − 3(−4) = 1</span>. Without the floor, the answer would come out negative and wrong.</p>\n  </div>\n  <div class=\"ar\">صيغة الأرضية بتفسّر حالة السالب: <span class=\"mth\">−11 mod 3 = −11 − 3(−4) = 1</span>. ومن غير الأرضية الإجابة تطلع سالبة وغلط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In programming, <span class=\"mth\">%</span> is mod but its sign convention varies by language: in C and Java the result of a negative dividend is negative, in Python it is non-negative. That difference causes real bugs when code is ported.</p>\n  </div>\n  <div class=\"ar\">في البرمجة، <span class=\"mth\">%</span> هو الـmod لكن اصطلاح الإشارة بيختلف بين اللغات: في C وJava ناتج المقسوم السالب سالب، وفي Python غير سالب. والفرق ده بيعمل أخطاء حقيقية لما الكود يتنقل بين اللغات.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Compute mod and div</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find 17 mod 5, 17 div 5, and 5 mod 17.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>17 = 5·3 + 2, so 17 div 5 = 3 and 17 mod 5 = 2.\n        <span class=\"why\">The quotient and remainder come from the same division, so compute one and check the other.</span>\n        <div class=\"ar\">17 = ٥·٣ + ٢، فـ17 div 5 = ٣ و17 mod 5 = ٢. الخارج والباقي من نفس القسمة، فاحسب واحد واتشيك على التاني.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>5 = 17·0 + 5, so 5 div 17 = 0 and 5 mod 17 = 5.\n        <span class=\"why\">When the divisor is larger, the quotient is 0 and the number itself is the remainder.</span>\n        <div class=\"ar\">5 = ١٧·٠ + ٥، فـ5 div 17 = ٠ و5 mod 17 = ٥. ولما المقسوم عليه أكبر، الخارج صفر والعدد نفسه هو الباقي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Check the ranges: 2 &lt; 5 ✓ and 5 &lt; 17 ✓\n        <span class=\"why\">The remainder must always be smaller than the divisor, which catches most slips.</span>\n        <div class=\"ar\">نتشيك المدى: ٢ &lt; ٥ ✓ و٥ &lt; ١٧ ✓ والباقي لازم يكون أصغر من المقسوم عليه، وده بيكشف معظم الأخطاء.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 2, 3, 5. The mod operator is used constantly in computing: hashing, circular buffers, day-of-week calculations and checksums all rely on it.\n      <div class=\"ar\">الخلاصة: ٢ و٣ و٥. والـmod مستخدم باستمرار في الحاسبات: الهاش والباферات الدائرية وحساب أيام الأسبوع والمجاميع الاختبارية كلها بتعتمد عليه.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "congruence",
     "title": "التطابق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Congruence <span class=\"g\">التطابق</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory · 2. Congruence</span>\n  <span class=\"lead\">عددين متطابقين بمعامل m لو الفرق بينهم بيقبل القسمة على m.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We write <span class=\"mth\">a ≡ b (mod m)</span> when <span class=\"mth\">m | (a − b)</span>. Equivalently, a and b leave the same remainder on division by m. The symbol ≡ is not equality; it is equality after reducing modulo m.</p>\n  </div>\n  <div class=\"ar\">بنكتب <span class=\"mth\">a ≡ b (mod m)</span> لما <span class=\"mth\">m | (a − b)</span>. وبطريقة تانية: a و b بيدّوا نفس الباقي في القسمة على m. والرمز ≡ مش تساوي، هو تساوي بعد الاختزال بمعامل m.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Congruence behaves like equality in arithmetic: you may add, subtract and multiply congruent numbers and keep the congruence. Division is different and needs a coprimality condition, which is why it is not listed here.</p>\n  </div>\n  <div class=\"ar\">التطابق بيتصرف زي التساوي في الحساب: ينفع تجمع وتطرح وتضرب عددين متطابقين ويفضل التطابق. أما القسمة فمختلفة ومحتاجة شرط تعامل أولي، وعشان كده مش مذكورة هنا.</div>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Statement</th><th>Value</th></tr>\n  <tr><td>17 ≡ 2 (mod 5)</td><td>true: 5 | 15</td></tr>\n  <tr><td>17 ≡ 3 (mod 5)</td><td>false: 5 ∤ 14</td></tr>\n  <tr><td>−11 ≡ 1 (mod 3)</td><td>true: 3 | −12</td></tr>\n  <tr><td>a ≡ a (mod m)</td><td>always true</td></tr>\n</table></div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 3</span><h4>Work inside a congruence</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find <span class=\"mth\">7²⁰ mod 5</span> without computing 7²⁰.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>Reduce the base: 7 ≡ 2 (mod 5), because 7 − 2 = 5.\n        <span class=\"why\">Replacing a number by a congruent one is allowed in multiplication, which is the whole point of congruences.</span>\n        <div class=\"ar\">نختزل الأساس: ٧ ≡ ٢ (بمعامل ٥)، لأن ٧ − ٢ = ٥. واستبدال عدد بآخر متطابق مسموح في الضرب، وده كل مغزى التطابق.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So 7²⁰ ≡ 2²⁰ (mod 5). Now find the cycle of powers of 2 mod 5: 2, 4, 3, 1, then repeats.\n        <span class=\"why\">Powers eventually cycle, and the cycle length is what makes large exponents easy.</span>\n        <div class=\"ar\">فـ7²⁰ ≡ 2²⁰. نلاقي دورة قوى ٢ بمعامل ٥: ٢، ٤، ٣، ١ وبعدها تتكرر. والقوى بتدخل دورة، وطول الدورة هو اللي بيسهّل الأسس الكبيرة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>The cycle has length 4, and 20 = 4·5, so 2²⁰ ≡ 1 (mod 5).\n        <span class=\"why\">A multiple of the cycle length lands on the last element of the cycle, which is 1.</span>\n        <div class=\"ar\">الدورة طولها ٤، و٢٠ = ٤·٥، فـ2²⁰ ≡ ١. ومضاعف طول الدورة بيقع على آخر عنصر في الدورة، وهو ١.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 7²⁰ mod 5 = 1. This technique is the basis of modular exponentiation, which every encryption library uses.\n      <div class=\"ar\">الخلاصة: 7²⁰ mod 5 = ١. والتقنية دي أساس الرفع النمطي للأس، وكل مكتبة تشفير بتستخدمه.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "primes",
     "title": "الأعداد الأولية والتحليل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Primes and factorisation <span class=\"g\">الأولية والتحليل</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory · 3. Primes</span>\n  <span class=\"lead\">العدد الأولي مش بيقبل قسمة إلا على ١ ونفسه، وكل عدد ليه تحليل وحيد.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An integer p &gt; 1 is <b>prime</b> if its only positive divisors are 1 and p. Otherwise it is <b>composite</b>. The <b>fundamental theorem of arithmetic</b> says every integer greater than 1 factors uniquely into primes, apart from the order.</p>\n  </div>\n  <div class=\"ar\">العدد p &gt; 1 <b>أولي</b> لو قواسمه الموجبة ١ و p بس، وغير كده <b>مركّب</b>. و<b>النظرية الأساسية في الحساب</b> بتقول إن كل عدد أكبر من ١ ليه تحليل وحيد لعوامل أولية، ما عدا الترتيب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To test primality you only need to try divisors up to <span class=\"mth\">√n</span>: if n = a·b with a ≤ b, then a ≤ √n. That is why the trial division test stops early, and why it is fast enough for exam-sized numbers.</p>\n  </div>\n  <div class=\"ar\">لاختبار الأولية يكفي تجرب القواسم لحد <span class=\"mth\">√n</span>: لو n = a·b و a ≤ b يبقى a ≤ √n. وعشان كده الاختبار بيوقف بدري، وبيبقى سريع كفاية لأعداد الامتحان.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 4</span><h4>Factorise and test</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Factorise 360 into primes, and decide whether 97 is prime.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>360 = 36 × 10 = (2²·3²)(2·5).\n        <span class=\"why\">Splitting into familiar products and then factoring each part is faster than dividing by 2 repeatedly.</span>\n        <div class=\"ar\">360 = 36 × 10 = (2²·3²)(2·5). التقسيم لمنتجات مألوفة أسرع من القسمة على ٢ مرارًا.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>So 360 = 2³ · 3² · 5, and the factorisation is unique up to order.\n        <span class=\"why\">Collecting equal primes into powers is the standard form the theorem refers to.</span>\n        <div class=\"ar\">إذن 360 = 2³ · 3² · 5، والتحليل وحيد ما عدا الترتيب. وتجميع الأولياء المتساوية في قوى هو الشكل القياسي في النظرية.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>For 97: √97 ≈ 9.8, so test primes 2, 3, 5, 7.\n        <span class=\"why\">Testing beyond √n is unnecessary, because a factor pair always has one member below the root.</span>\n        <div class=\"ar\">لـ٩٧: الجذر حوالي ٩٫٨، فنجرب ٢ و٣ و٥ و٧. والتجربة بعد الجذر مش لازمة، لأن أي زوج عوامل فيه واحد تحت الجذر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>97 is odd, digit sum 16 not divisible by 3, does not end in 0 or 5, and 97 = 7·13 + 6, so none divides it. 97 is prime.\n        <span class=\"why\">Each quick divisibility rule eliminates one candidate, and none is left.</span>\n        <div class=\"ar\">٩٧ فردي، ومجموع أرقامه ١٦ مش بيقبل القسمة على ٣، ومش بينتهي بـ٠ أو ٥، و٩٧ = ٧·١٣ + ٦، فمفيش واحد بيقسمه. فـ٩٧ أولي.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 360 = 2³·3²·5 and 97 is prime. Trial division up to √n is the honest method, and the shortcuts above only remove candidates faster.\n      <div class=\"ar\">الخلاصة: ٣٦٠ = 2³·3²·5 و٩٧ أولي. والقسمة التجريبية لحد الجذر هي الطريقة الأمينة، والاختصارات بتشيل مرشحين أسرع بس.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "gcd",
     "title": "القاسم المشترك الأكبر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Greatest common divisor <span class=\"g\">القاسم المشترك الأكبر</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory · 4. GCD</span>\n  <span class=\"lead\">أكبر عدد بيقسم الاتنين. وسهل جدًا لو عندك التحليل.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>greatest common divisor</b> gcd(a, b) is the largest positive integer dividing both a and b. Two integers are <b>relatively prime</b> when gcd(a, b) = 1.</p>\n  </div>\n  <div class=\"ar\"><b>القاسم المشترك الأكبر</b> gcd(a, b) هو أكبر عدد صحيح موجب بيقسم a و b. والعددين <b>متعاملان أوليًا</b> لما gcd(a, b) = 1.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">From the prime factorisation</span>\n  <div class=\"fx\">gcd takes the smallest power of each shared prime</div>\n  <div class=\"fx\">lcm takes the largest power of each prime</div>\n  <div class=\"legend\"><span>gcd(12, 18): 12 = 2²·3, 18 = 2·3², so gcd = 2·3 = 6</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Factorization is fine for small numbers and hopeless for the large ones used in cryptography, which is exactly why the Euclidean algorithm exists. That is the next section but one.</p>\n  </div>\n  <div class=\"ar\">التحليل مناسب للأعداد الصغيرة ومستحيل مع الأعداد الكبيرة المستخدمة في التشفير، وعشان كده خوارزمية إقليدس موجودة، وهي القسم اللي بعد الجاي.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 5</span><h4>Find a gcd from factorisation</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find gcd(360, 84).</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>360 = 2³ · 3² · 5 and 84 = 2² · 3 · 7.\n        <span class=\"why\">Both factorisations are needed before any comparison.</span>\n        <div class=\"ar\">٣٦٠ = 2³·3²·5 و٨٤ = 2²·3·7، والتحليلين مطلوبين قبل أي مقارنة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>Shared primes: 2 and 3. Take the smallest powers: 2² and 3.\n        <span class=\"why\">A common divisor cannot contain more of a prime than the smaller of the two amounts.</span>\n        <div class=\"ar\">الأولياء المشتركة ٢ و٣. ناخد أصغر قوى: 2² و3، لأن القاسم المشترك ما يقدرش يحتوي كمية أكبر من الأصغر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>gcd = 2² · 3 = 12.\n        <span class=\"why\">Multiply the chosen powers, and check that 12 divides both numbers.</span>\n        <div class=\"ar\">gcd = 4 · 3 = ١٢، ونتشيك إن ١٢ بيقسم الاتنين.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> gcd(360, 84) = 12. For comparison lcm = 2³·3²·5·7 = 2520, and gcd × lcm = 360 × 84.\n      <div class=\"ar\">الخلاصة: gcd = ١٢. وللمقارنة lcm = 2³·3²·5·7 = ٢٥٢٠، وgcd × lcm = 360 × 84.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "lcm",
     "title": "المضاعف المشترك الأصغر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Least common multiple <span class=\"g\">المضاعف المشترك الأصغر</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory · 4. LCM</span>\n  <span class=\"lead\">أصغر عدد الاتنين بيقسموه، والعلاقة مع gcd تحفظ وقتك.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>least common multiple</b> lcm(a, b) is the smallest positive integer divisible by both a and b.</p>\n  </div>\n  <div class=\"ar\"><b>المضاعف المشترك الأصغر</b> lcm(a, b) هو أصغر عدد صحيح موجب بيقبل القسمة على a و b.</div>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The link between them</span>\n  <div class=\"fx\">gcd(a, b) · lcm(a, b) = a · b</div>\n  <div class=\"legend\"><span>so one of them gives the other immediately</span></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>From the formula, lcm = ab / gcd. That is usually faster than factorising, and it is the reason the Euclidean algorithm also solves the lcm problem.</p>\n  </div>\n  <div class=\"ar\">من القانون lcm = ab / gcd، وده عادةً أسرع من التحليل، وهو السبب إن خوارزمية إقليدس بتحل مسألة الـlcm كمان.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 6</span><h4>Find an lcm both ways</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find lcm(12, 18).</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>By factors: 12 = 2²·3, 18 = 2·3², so lcm = 2²·3² = 36.\n        <span class=\"why\">The lcm takes the largest power of every prime that appears at all.</span>\n        <div class=\"ar\">بالتحليل: lcm = 2²·3² = ٣٦، لأنه بياخد أكبر قوة لكل أولي ظاهر.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>By the formula: gcd(12, 18) = 6, so lcm = 12·18/6 = 36 ✓\n        <span class=\"why\">Both methods must agree, which is a useful check under exam pressure.</span>\n        <div class=\"ar\">بالقانون: gcd = ٦، فـlcm = 12·18/6 = ٣٦ ✓ والطريقتين لازم يتفقوا، وده تشييك مفيد في الامتحان.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>Check: 36/12 = 3 and 36/18 = 2, both integers, and no smaller number works.\n        <span class=\"why\">Divisibility is necessary and minimality is what makes it the least.</span>\n        <div class=\"ar\">تشييك: ٣٦/١٢ = ٣ و٣٦/١٨ = ٢، والاتنين صحيحين، ومفيش أصغر ينفع.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 36. A practical use: two periodic events with periods 12 and 18 repeat together every 36 units, which is the scheduling question the lcm answers.\n      <div class=\"ar\">الخلاصة: ٣٦. واستخدام عملي: حدثين دوريين بفترة ١٢ و١٨ بيتكرروا مع بعض كل ٣٦ وحدة، ودي مسألة الجدولة اللي الـlcm بيجاوبها.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "euclid",
     "title": "خوارزمية إقليدس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The Euclidean algorithm <span class=\"g\">خوارزمية إقليدس</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory · 5. Euclidean algorithm</span>\n  <span class=\"lead\">قسمة متكررة، والباقي الأخير غير الصفري هو الـgcd. من غير أي تحليل.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The algorithm rests on one fact: <span class=\"mth\">gcd(a, b) = gcd(b, a mod b)</span>. Repeatedly replace the pair by (b, a mod b) until the remainder is 0; the last non-zero remainder is the gcd.</p>\n  </div>\n  <div class=\"ar\">الخوارزمية قايمة على حقيقة واحدة: <span class=\"mth\">gcd(a, b) = gcd(b, a mod b)</span>. نكرر استبدال الزوج بـ(b, a mod b) لحد ما الباقي يبقى صفر، وآخر باقي غير صفري هو الـgcd.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 7</span><h4>Run the algorithm</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Find gcd(252, 105) by the Euclidean algorithm.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>252 = 105·2 + 42.\n        <span class=\"why\">Write the division with quotient and remainder explicitly, since the remainder becomes the next divisor.</span>\n        <div class=\"ar\">252 = ١٠٥·٢ + ٤٢، ونكتب القسمة بالخارج والباقي صريحة، لأن الباقي بيبقى المقسوم عليه الجاي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>105 = 42·2 + 21.\n        <span class=\"why\">Each step shrinks the numbers, which is why the algorithm always terminates.</span>\n        <div class=\"ar\">105 = ٤٢·٢ + ٢١، وكل خطوة بتصغّر الأعداد، وعشان كده الخوارزمية بتخلص دايماً.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>42 = 21·2 + 0, so the last non-zero remainder is 21.\n        <span class=\"why\">The zero remainder marks the end, and the previous remainder is the answer.</span>\n        <div class=\"ar\">42 = ٢١·٢ + ٠، فآخر باقي غير صفري هو ٢١. والباقي الصفري بينهي، واللي قبله هو الإجابة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Check: 252/21 = 12 and 105/21 = 5, both integers ✓\n        <span class=\"why\">Verifying that the answer divides both numbers catches arithmetic slips.</span>\n        <div class=\"ar\">تشييك: ٢٥٢/٢١ = ١٢ و١٠٥/٢١ = ٥، والاتنين صحيحين ✓ والتشييك بيكشف أخطاء الحساب.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> gcd(252, 105) = 21. Three divisions replaced a full factorisation, and for 100-digit numbers that difference is the whole game.\n      <div class=\"ar\">الخلاصة: gcd = ٢١. تلات قسمات بدل تحليل كامل، وللأعداد بـ١٠٠ رقم الفرق ده هو كل الفرق.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "lincomb",
     "title": "gcd كتركيبة خطية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>GCD as a linear combination <span class=\"g\">gcd كتركيبة خطية</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory · 6. GCD as linear combination</span>\n  <span class=\"lead\">الـgcd ينفع يتكتب sa + tb، والمعاملات دي هي اللي بتدخل في التشفير.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Bézout's identity: there exist integers s and t with <span class=\"mth\">gcd(a, b) = s·a + t·b</span>. The extended Euclidean algorithm produces s and t while computing the gcd.</p>\n  </div>\n  <div class=\"ar\">متطابقة بزو: فيه عددين صحيحين s و t بحيث <span class=\"mth\">gcd(a, b) = s·a + t·b</span>. وخوارزمية إقليدس الممتدة بتطلّع s و t أثناء حساب الـgcd.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Method: run the Euclidean algorithm, then back-substitute upwards. Each remainder is rewritten in terms of the two before it until only a and b remain.</p>\n  </div>\n  <div class=\"ar\">الطريقة: شغّل خوارزمية إقليدس، وبعدين عوّض بالعكس لفوق. كل باقي بيتكتب بدلالة اللي قبله لحد ما يفضل a و b بس.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 8</span><h4>Back-substitute</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Express gcd(252, 105) = 21 as s·252 + t·105.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>From the algorithm: 21 = 105 − 42·2.\n        <span class=\"why\">Start from the equation where the gcd appears as a remainder.</span>\n        <div class=\"ar\">من الخوارزمية: ٢١ = ١٠٥ − ٤٢·٢. نبدأ من المعادلة اللي الـgcd ظهر فيها كباقي.</div></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>And 42 = 252 − 105·2, so 21 = 105 − 2(252 − 105·2) = 105·5 − 252·2.\n        <span class=\"why\">Substituting the previous remainder replaces 42 with an expression in 252 and 105.</span>\n        <div class=\"ar\">و٤٢ = ٢٥٢ − ١٠٥·٢، فـ٢١ = ١٠٥·٥ − ٢٥٢·٢. التعويض بيستبدل ٤٢ بتعبير في ٢٥٢ و١٠٥.</div></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>So s = −2 and t = 5.\n        <span class=\"why\">Reading the coefficients off the final line gives the identity.</span>\n        <div class=\"ar\">إذن s = −2 و t = 5، وقراءة المعاملات من السطر الأخير بتدي المتطابقة.</div></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>Check: −2·252 + 5·105 = −504 + 525 = 21 ✓\n        <span class=\"why\">The check is one multiplication and catches sign errors, which are the usual slip here.</span>\n        <div class=\"ar\">تشييك: −٥٠٤ + ٥٢٥ = ٢١ ✓ والتشييك ضربة واحدة وبيكشف أخطاء الإشارة، وهي الغلطة المعتادة هنا.</div></div></div>\n    </div>\n    <div class=\"answer\"><b>Conclusion:</b> 21 = −2·252 + 5·105. This identity is what makes modular inverses computable, and modular inverses are what RSA decryption needs.\n      <div class=\"ar\">الخلاصة: ٢١ = −٢·٢٥٢ + ٥·١٠٥. والمتطابقة دي هي اللي بتخلي المقلوب النمطي قابل للحساب، والمقلوب النمطي هو اللي فك تشفير RSA محتاجه.</div>\n    </div>\n    <div class=\"ex-foot\">\n      <button class=\"cbtn sm\" data-next>Next step ▸</button>\n      <button class=\"cbtn sm ghost\" data-all>Show all steps</button>\n      <button class=\"cbtn sm ghost\" data-reset>From the start</button>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "apps",
     "title": "تطبيقات في الحاسبات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Where number theory is used <span class=\"g\">تطبيقات في الحاسبات</span></h2>\n  <span class=\"en2\">Lecture 9 · Number theory</span>\n  <span class=\"lead\">مش رياضة مجردة: الهاش والتشفير والتحقق من الأخطاء كلهم مبنيين على الـmod.</span>\n</div>\n\n<div class=\"ttwrap\"><table class=\"tt\">\n  <tr><th>Application</th><th>Uses</th></tr>\n  <tr><td>Hashing</td><td>key mod table size</td></tr>\n  <tr><td>Checksums</td><td>modular sums over the data</td></tr>\n  <tr><td>ISBN / ID check digits</td><td>weighted sum mod 11</td></tr>\n  <tr><td>RSA encryption</td><td>modular exponentiation with large primes</td></tr>\n  <tr><td>Circular buffers</td><td>index mod capacity</td></tr>\n</table></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The RSA idea in one paragraph: pick two large primes p and q, publish n = pq, and keep the factorisation secret. Encryption is a modular exponentiation; decryption needs the factors. Factoring a 2048-bit n is infeasible, and that infeasibility is the security.</p>\n  </div>\n  <div class=\"ar\">فكرة RSA في فقرة: اختر عددين أوليين كبيرين p و q، وانشر n = pq، واحتفظ بالتحليل سر. التشفير رفع نمطي لأس، وفك التشفير محتاج العوامل. وتحليل n بطول ٢٠٤٨ بت مستحيل عمليًا، والاستحالة دي هي الأمان.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice the through-line: the Euclidean algorithm is fast, factorisation is slow, and modern security is built exactly on that gap between two problems that look similar.</p>\n  </div>\n  <div class=\"ar\">لاحظ الخيط الرابط: خوارزمية إقليدس سريعة، والتحليل بطيء، والأمان الحديث مبني بالظبط على الفجوة بين مسألتين شكلهم متشابه.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": true,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 9 · quick review</span>\n  <span class=\"lead\">مراجعة نظرية الأعداد: القسمة، التطابق، الأولية، وgcd في صفحة.</span>\n</div>\n\n<div class=\"formula\">\n  <span class=\"lbl\">The whole lecture in four lines</span>\n  <div class=\"fx\">a = dq + r, &nbsp; 0 ≤ r &lt; d</div>\n  <div class=\"fx\">a ≡ b (mod m) &nbsp;⟺&nbsp; m | (a − b)</div>\n  <div class=\"fx\">gcd(a, b) = gcd(b, a mod b)</div>\n  <div class=\"fx\">gcd(a, b) · lcm(a, b) = a · b</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>The seven mistakes that cost marks here.</b></p>\n    <ol>\n      <li>Giving a negative remainder for a negative dividend.</li>\n      <li>Treating <span class=\"mth\">≡</span> as ordinary equality and dividing both sides freely.</li>\n      <li>Testing primality beyond <span class=\"mth\">√n</span> or stopping too early.</li>\n      <li>Taking the largest power for gcd instead of the smallest.</li>\n      <li>Stopping the Euclidean algorithm one step late, at the zero remainder.</li>\n      <li>Forgetting a sign while back-substituting for the linear combination.</li>\n      <li>Assuming gcd × lcm = a + b instead of a · b.</li>\n    </ol>\n  </div>\n  <div class=\"ar\"><b>سبع غلطات بتضيع درجات هنا:</b> باقي سالب لمقسوم سالب، معاملة ≡ كأنها تساوي عادي والقسمة على الطرفين بحرية، اختبار الأولية بعد الجذر أو التوقف بدري، أخذ أكبر قوة للـgcd بدل الأصغر، إيقاف إقليدس متأخر خطوة عند الباقي الصفري، نسيان إشارة في التعويض العكسي، وافتراض إن gcd × lcm = a + b بدل a · b.</div>\n</div>\n\n<div class=\"callout\">\n  <div class=\"ic\">✅</div>\n  <div>\n    <b>خلاصة المادة</b>\n    <p>دي آخر محاضرة في الرياضيات. لو خلصت التسعة، عندك المنطق والمجموعات والدوال والعلاقات المتكررة والعلاقات والجرافات ونظرية الأعداد، وده اللي بيغطي امتحان الرياضيات ١.</p>\n    <p class=\"muted\">أسئلة المحاضرة دي تحت: القسمة، التطابق، الأولية، وgcd.</p>\n  </div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Writing −11 = 3q + r with 0 ≤ r &lt; 3 gives:",
     "qAr": "كتابة −11 = 3q + r حيث 0 ≤ r &lt; 3 بتدي:",
     "opts": [
      "q = −3, r = −2",
      "q = −4, r = 1",
      "q = −3, r = 2",
      "q = 4, r = 1"
     ],
     "optsAr": [
      "q = −3 و r = −2",
      "q = −4 و r = 1",
      "q = −3 و r = 2",
      "q = 4 و r = 1"
     ],
     "a": 1,
     "why": "The largest multiple of 3 not exceeding −11 is −12 = 3(−4), leaving r = 1, which satisfies the non-negative range.",
     "whyAr": "أكبر مضاعف للـ٣ مش أكبر من −11 هو −12، فيتبقى ١، وده يحقق شرط عدم السالبية.",
     "sec": "division"
    },
    {
     "type": "mc",
     "q": "17 mod 5 and 17 div 5 are:",
     "qAr": "17 mod 5 و 17 div 5 هما:",
     "opts": [
      "2 and 3",
      "3 and 2",
      "2 and 5",
      "5 and 2"
     ],
     "optsAr": [
      "٢ و٣",
      "٣ و٢",
      "٢ و٥",
      "٥ و٢"
     ],
     "a": 0,
     "why": "17 = 5·3 + 2, so the remainder is 2 and the quotient is 3.",
     "whyAr": "17 = ٥·٣ + ٢، فالباقي ٢ والخارج ٣.",
     "sec": "mod"
    },
    {
     "type": "mc",
     "q": "5 mod 17 equals:",
     "qAr": "5 mod 17 تساوي:",
     "opts": [
      "0",
      "5",
      "17",
      "12"
     ],
     "optsAr": [
      "٠",
      "٥",
      "١٧",
      "١٢"
     ],
     "a": 1,
     "why": "5 = 17·0 + 5, so the quotient is 0 and the number itself is the remainder.",
     "whyAr": "5 = ١٧·٠ + ٥، فالحاصل صفر والعدد نفسه هو الباقي.",
     "sec": "mod"
    },
    {
     "type": "mc",
     "q": "17 ≡ 2 (mod 5) is true because:",
     "qAr": "17 ≡ 2 (mod 5) صح لأن:",
     "opts": [
      "5 divides 17 + 2",
      "5 divides 17 − 2",
      "17 and 2 are both odd",
      "17 > 2"
     ],
     "optsAr": [
      "٥ تقسم ١٧ + ٢",
      "٥ تقسم ١٧ − ٢",
      "١٧ و٢ الاتنين فرديين",
      "١٧ > ٢"
     ],
     "a": 1,
     "why": "The definition is m | (a − b), and 17 − 2 = 15 is divisible by 5.",
     "whyAr": "التعريف هو m تقسم (a − b)، و17 − 2 = 15 بيقبل القسمة على ٥.",
     "sec": "congruence"
    },
    {
     "type": "mc",
     "q": "7²⁰ mod 5 equals:",
     "qAr": "7²⁰ mod 5 تساوي:",
     "opts": [
      "1",
      "2",
      "4",
      "0"
     ],
     "optsAr": [
      "١",
      "٢",
      "٤",
      "٠"
     ],
     "a": 0,
     "why": "7 ≡ 2 (mod 5), and powers of 2 mod 5 cycle 2, 4, 3, 1 with period 4. Since 20 is a multiple of 4, the result is 1.",
     "whyAr": "٧ ≡ ٢ بمعامل ٥، وقوى ٢ بمعامل ٥ دورة طولها ٤: ٢، ٤، ٣، ١. و٢٠ مضاعف للـ٤، فالناتج ١.",
     "sec": "congruence"
    },
    {
     "type": "mc",
     "q": "The prime factorisation of 360 is:",
     "qAr": "تحليل ٣٦٠ لعوامل أولية هو:",
     "opts": [
      "2³ · 3² · 5",
      "2² · 3² · 5",
      "2³ · 3 · 5",
      "2⁴ · 3 · 5"
     ],
     "optsAr": [
      "2³ · 3² · 5",
      "2² · 3² · 5",
      "2³ · 3 · 5",
      "2⁴ · 3 · 5"
     ],
     "a": 0,
     "why": "360 = 8 · 9 · 5 = 2³ · 3² · 5, and the factorisation is unique up to order.",
     "whyAr": "360 = ٨ · ٩ · ٥ = 2³·3²·5، والتحليل وحيد ما عدا الترتيب.",
     "sec": "primes"
    },
    {
     "type": "mc",
     "q": "To test whether 97 is prime, trial division needs to check primes up to:",
     "qAr": "لاختبار أولية ٩٧ بالقسمة التجريبية، نجرب الأولياء لحد:",
     "opts": [
      "97",
      "about 9",
      "about 50",
      "about 30"
     ],
     "optsAr": [
      "٩٧",
      "حوالي ٩",
      "حوالي ٥٠",
      "حوالي ٣٠"
     ],
     "a": 1,
     "why": "Only divisors up to √97 ≈ 9.8 matter, because any factor pair has one member at or below the root.",
     "whyAr": "يكفي القواسم لحد جذر ٩٧ ≈ ٩٫٨، لأن أي زوج عوامل فيه واحد عند الجذر أو تحته.",
     "sec": "primes"
    },
    {
     "type": "mc",
     "q": "gcd(360, 84) is:",
     "qAr": "gcd(360, 84) تساوي:",
     "opts": [
      "6",
      "12",
      "24",
      "36"
     ],
     "optsAr": [
      "٦",
      "١٢",
      "٢٤",
      "٣٦"
     ],
     "a": 1,
     "why": "360 = 2³·3²·5 and 84 = 2²·3·7, so the gcd takes the smallest shared powers: 2²·3 = 12.",
     "whyAr": "٣٦٠ = 2³·3²·5 و٨٤ = 2²·3·7، فـgcd بياخد أصغر قوى مشتركة: 2²·3 = ١٢.",
     "sec": "gcd"
    },
    {
     "type": "mc",
     "q": "lcm(12, 18) is:",
     "qAr": "lcm(12, 18) تساوي:",
     "opts": [
      "36",
      "6",
      "72",
      "216"
     ],
     "optsAr": [
      "٣٦",
      "٦",
      "٧٢",
      "٢١٦"
     ],
     "a": 0,
     "why": "12 = 2²·3 and 18 = 2·3², so the lcm takes the largest powers: 2²·3² = 36. Also 12·18/6 = 36.",
     "whyAr": "١٢ = 2²·3 و١٨ = 2·3²، فـlcm بياخد أكبر قوى: 2²·3² = ٣٦، وكمان 12·18/6 = ٣٦.",
     "sec": "lcm"
    },
    {
     "type": "mc",
     "q": "gcd(a, b) · lcm(a, b) equals:",
     "qAr": "gcd(a, b) · lcm(a, b) تساوي:",
     "opts": [
      "a + b",
      "a · b",
      "a − b",
      "1"
     ],
     "optsAr": [
      "a + b",
      "a · b",
      "a − b",
      "١"
     ],
     "a": 1,
     "why": "The product of the gcd and lcm of two positive integers equals the product of the integers.",
     "whyAr": "حاصل ضرب الـgcd والـlcm لعددين موجبين يساوي حاصل ضربهما.",
     "sec": "gcd"
    },
    {
     "type": "mc",
     "q": "In the Euclidean algorithm, gcd(a, b) equals:",
     "qAr": "في خوارزمية إقليدس، gcd(a, b) تساوي:",
     "opts": [
      "gcd(a + b, a − b)",
      "gcd(b, a mod b)",
      "gcd(a mod b, b mod a)",
      "a mod b"
     ],
     "optsAr": [
      "gcd(a + b, a − b)",
      "gcd(b, a mod b)",
      "gcd(a mod b, b mod a)",
      "a mod b"
     ],
     "a": 1,
     "why": "The algorithm replaces the pair by (b, a mod b) and repeats until the remainder is zero.",
     "whyAr": "الخوارزمية بتستبدل الزوج بـ(b, a mod b) وتكرر لحد ما الباقي يبقى صفر.",
     "sec": "euclid"
    },
    {
     "type": "mc",
     "q": "gcd(252, 105) by the Euclidean algorithm is:",
     "qAr": "gcd(252, 105) بخوارزمية إقليدس تساوي:",
     "opts": [
      "21",
      "7",
      "3",
      "42"
     ],
     "optsAr": [
      "٢١",
      "٧",
      "٣",
      "٤٢"
     ],
     "a": 0,
     "why": "252 = 105·2 + 42, 105 = 42·2 + 21, 42 = 21·2 + 0, so the last non-zero remainder is 21.",
     "whyAr": "252 = 105·2 + 42، و105 = 42·2 + 21، و42 = 21·2 + 0، فآخر باقي غير صفري ٢١.",
     "sec": "euclid"
    },
    {
     "type": "mc",
     "q": "Expressing gcd(252, 105) = 21 as s·252 + t·105 gives:",
     "qAr": "كتابة gcd(252, 105) = 21 على شكل s·252 + t·105 بتدي:",
     "opts": [
      "s = 2, t = −5",
      "s = −2, t = 5",
      "s = 1, t = −1",
      "s = 21, t = 0"
     ],
     "optsAr": [
      "s = 2 و t = −5",
      "s = −2 و t = 5",
      "s = 1 و t = −1",
      "s = 21 و t = 0"
     ],
     "a": 1,
     "why": "Back-substitution gives 21 = 105·5 − 252·2, so s = −2 and t = 5.",
     "whyAr": "التعويض العكسي بيدي 21 = 105·5 − 252·2، فـs = −2 و t = 5.",
     "sec": "lincomb"
    },
    {
     "type": "mc",
     "q": "Two integers a and b are relatively prime when:",
     "qAr": "العددين a و b متعاملان أوليًا لما:",
     "opts": [
      "both are prime",
      "gcd(a, b) = 1",
      "a · b is prime",
      "a divides b"
     ],
     "optsAr": [
      "الاتنين أوليين",
      "gcd(a, b) = ١",
      "حاصل ضربهم أولي",
      "a تقسم b"
     ],
     "a": 1,
     "why": "Relative primality means they share no common factor above 1, which is gcd = 1. Neither number has to be prime itself.",
     "whyAr": "التعامل الأولي معناه إن مفيش قاسم مشترك أكبر من ١، أي gcd = ١، ومش شرط إن أي منهم يكون أولي.",
     "sec": "gcd"
    },
    {
     "type": "mc",
     "q": "RSA encryption relies on the fact that:",
     "qAr": "تشفير RSA بيعتمد على إن:",
     "opts": [
      "factoring large numbers is hard while modular exponentiation is easy",
      "addition is hard",
      "gcd is slow to compute",
      "primes are rare"
     ],
     "optsAr": [
      "تحليل الأعداد الكبيرة صعب بينما الرفع النمطي سهل",
      "الجمع صعب",
      "حساب gcd بطيء",
      "الأولياء نادرة"
     ],
     "a": 0,
     "why": "Encryption is a modular exponentiation anyone can do, while recovering the key needs the factorisation of a large n, which is infeasible.",
     "whyAr": "التشفير رفع نمطي أي حد يقدر يعمله، أما استرجاع المفتاح فمحتاج تحليل n الكبير، وده مستحيل عمليًا.",
     "sec": "apps"
    }
   ]
  }
 ]
};
  var i = -1;
  (window.STUDY.subjects || []).forEach(function (s, k) { if (s.id === 'math') i = k; });
  if (i >= 0) window.STUDY.subjects[i] = SUBJ;
  else window.STUDY.subjects.push(SUBJ);
})();
