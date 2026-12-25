/* data/computing.js — محتوى مادة مقدمة الحاسبات */
window.STUDY = window.STUDY || { subjects: [] };
(function () {
  var SUBJ = {
 "id": "programming",
 "name": "البرمجة",
 "en": "Programming (C#)",
 "short": "البرمجة",
 "ready": false,
 "color": "amber",
 "desc": "البرمجة بـ C#: مقدمة، بناء الجملة، أنواع البيانات، المعاملات، التفريغ، الحلقات، المصفوفات، الدوال، تتبّع الكود، تمارين وبنك أسئلة.",
 "meta": {
  "uni": "جامعة المنصورة · كلية الحاسبات والمعلومات",
  "staff": "د. محمد حجاج زيان",
  "source": "سلايدات C# Lec01–Lec07 + CH07 Arrays + CH08 Methods + شيتات وامتحانات"
 },
 "tools": [],
 "note": "المحتوى بيتكتب محاضرة محاضرة من ملفات المنهج.",
 "lectures": [
  {
   "n": 1,
   "id": "l1",
   "title": "مقدمة في البرمجة",
   "en": "Introduction · Problem, Algorithm, Program",
   "kicker": "المحاضرة ١ · CS101 · PROGRAMMING",
   "h1": "من المشكلة للبرنامج: الخوارزمية قبل الكود",
   "sub": "البرمجة واللغة والمبرمج والبرنامج، حل المشكلات، الخوارزمية، والـ flowchart والـ pseudocode.",
   "sections": [
    {
     "id": "concepts",
     "title": "البرمجة واللغة والمبرمج والبرنامج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Programming, language, programmer, program <span class=\"g\">البرمجة واللغة والمبرمج والبرنامج</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1</span>\n  <span class=\"lead\">أربع كلمات بتتخلط في الامتحان.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Programming</b> is the process of writing instructions and commands, using a programming language, to guide a computer or any other device in how to deal with data.</p>\n  </div>\n  <div class=\"ar\"><b>البرمجة</b> هي عملية كتابة تعليمات وأوامر، بلغة برمجة، لتوجيه الكمبيوتر أو أي جهاز تاني في التعامل مع البيانات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>programming language</b> is a set of rules and words for writing instructions and commands that a computer or any other device can understand and execute.</p>\n  </div>\n  <div class=\"ar\"><b>لغة البرمجة</b> هي مجموعة قواعد وكلمات لكتابة تعليمات وأوامر يقدر الكمبيوتر أو أي جهاز تاني يفهمها وينفّذها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>programmer</b> is a person skilled in writing instructions and commands to solve problems. A <b>program</b> is the finished set of instructions and commands that a computer executes to carry out a specific task.</p>\n  </div>\n  <div class=\"ar\"><b>المبرمج</b> شخص ماهر في كتابة التعليمات والأوامر لحل المشكلات. و<b>البرنامج</b> هو المجموعة النهائية من التعليمات والأوامر اللي الكمبيوتر بينفّذها لتنفيذ مهمة معينة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the four again and notice what each one names: the activity (programming), the tool (language), the person (programmer) and the product (program).</p>\n  </div>\n  <div class=\"ar\">اقرا الأربعة تاني ولاحظ كل واحدة بتسمي إيه: النشاط (البرمجة)، والأداة (اللغة)، والشخص (المبرمج)، والناتج (البرنامج).</div>\n</div>"
    },
    {
     "id": "journey",
     "title": "من المشكلة للبرنامج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>From problem to program <span class=\"g\">من المشكلة للبرنامج</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.2</span>\n  <span class=\"lead\">تلات خطوات، وكل واحدة سؤال.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A program is not written just to write code, it exists to solve a real problem, and that is why the journey always starts with the problem itself.</p>\n  </div>\n  <div class=\"ar\">البرنامج مش مكتوب لمجرد كتابة كود، هو موجود ليحل مشكلة حقيقية، وعشان كده الرحلة بتبدأ دايمًا من المشكلة نفسها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Problem (what)</b>: define clearly what needs solving before touching any code. <b>Algorithm (how)</b>: work out how to get from input to output, the logical steps, independent of any language. <b>Program (with what)</b>: translate those steps into actual syntax, what the computer runs.</p>\n  </div>\n  <div class=\"ar\"><b>المشكلة (إيه)</b>: حدّد بوضوح إيه المطلوب حلّه قبل ما تلمس أي كود. و<b>الخوارزمية (إزاي)</b>: حدّد إزاي توصل من الإدخال للإخراج، الخطوات المنطقية، مستقلة عن أي لغة. و<b>البرنامج (بإيه)</b>: ترجم الخطوات دي لصيغة فعلية، اللي الكمبيوتر بينفّذها.</div>\n</div>\n<figure class=\"fig\">\n<svg viewBox=\"0 0 320 132\" width=\"100%\" role=\"img\" aria-label=\"Problem then algorithm then program\">\n  <defs><marker id=\"p1a\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"8\" y=\"34\" width=\"92\" height=\"52\" rx=\"9\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"54\" y=\"55\" fill=\"#efe6ff\" font-size=\"11\" text-anchor=\"middle\">PROBLEM</text>\n  <text x=\"54\" y=\"70\" fill=\"#c3b0e0\" font-size=\"9\" text-anchor=\"middle\">what to solve</text>\n  <rect x=\"114\" y=\"34\" width=\"92\" height=\"52\" rx=\"9\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"160\" y=\"55\" fill=\"#d7f5ef\" font-size=\"11\" text-anchor=\"middle\">ALGORITHM</text>\n  <text x=\"160\" y=\"70\" fill=\"#9fc9c2\" font-size=\"9\" text-anchor=\"middle\">how, no language</text>\n  <rect x=\"220\" y=\"34\" width=\"92\" height=\"52\" rx=\"9\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"266\" y=\"55\" fill=\"#e6ecff\" font-size=\"11\" text-anchor=\"middle\">PROGRAM</text>\n  <text x=\"266\" y=\"70\" fill=\"#aab6dd\" font-size=\"9\" text-anchor=\"middle\">C# syntax</text>\n  <line x1=\"102\" y1=\"60\" x2=\"112\" y2=\"60\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#p1a)\"/>\n  <line x1=\"208\" y1=\"60\" x2=\"218\" y2=\"60\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#p1a)\"/>\n  <text x=\"160\" y=\"112\" fill=\"#8fa3bd\" font-size=\"9.5\" text-anchor=\"middle\">each step can be checked on its own</text>\n</svg>\n<figcaption>الرحلة: مشكلة ← خوارزمية ← برنامج. لو المشكلة مش واضحة، الخطوتين اللي بعدها بيبقوا غلط.</figcaption>\n</figure>"
    },
    {
     "id": "solving",
     "title": "حل المشكلات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Problem solving <span class=\"g\">حل المشكلات</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.3</span>\n  <span class=\"lead\">input و process و output.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Problem solving</b> is the thinking process used to understand, plan and solve a problem. It is the foundation of creating any algorithm, and it includes understanding the problem, identifying inputs and outputs, creating a step-by-step plan (the algorithm), and testing and optimizing that algorithm.</p>\n  </div>\n  <div class=\"ar\"><b>حل المشكلات</b> هو عملية التفكير المستخدمة لفهم المشكلة وتخطيطها وحلها. وهو أساس إنشاء أي خوارزمية، وبيشمل فهم المشكلة، وتحديد المدخلات والمخرجات، وعمل خطة خطوة بخطوة (الخوارزمية)، واختبار الخوارزمية وتحسينها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The framework the slides give: <b>Input</b> is what the problem gives you, <b>Process</b> is what you must do to solve it, and <b>Output</b> is what the problem asks for. Example: given three numbers, find their average. Input: the three numbers. Process: compute the average. Output: the average.</p>\n  </div>\n  <div class=\"ar\">الإطار اللي بتديه السلايد: <b>الإدخال</b> هو اللي المشكلة بتديه لك، و<b>العملية</b> هو اللي لازم تعمله لحلها، و<b>الإخراج</b> هو اللي المشكلة بتطلبه. مثال: معاك تلات أرقام، هات المتوسط. الإدخال: التلات أرقام. العملية: احسب المتوسط. الإخراج: المتوسط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Second example, harder: a phone book sorted alphabetically by name, and a specific name to search for. Find that person phone number, and if the name does not appear, report that it was not found.</p>\n  </div>\n  <div class=\"ar\">المثال التاني، أصعب: دفتر تليفونات مرتب أبجديًا بالأسماء، وعندك اسم معين تدوّر عليه. هات رقم تليفون الشخص ده، ولو الاسم مش موجود، بلّغ إنه مش موجود.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice that the phone book example has two outputs, not one: a number, or a report that there is no number. Missing the second case is the most common way a beginner gets it wrong.</p>\n  </div>\n  <div class=\"ar\">لاحظ إن مثال دفتر التليفونات ليه إخراجين مش واحد: رقم، أو بلاغ إن مفيش رقم. نسيان الحالة التانية هو أشهر طريقة يغلط بيها المبتدئ.</div>\n</div>"
    },
    {
     "id": "algo",
     "title": "الخوارزمية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The algorithm <span class=\"g\">الخوارزمية</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.4</span>\n  <span class=\"lead\">منطق، مش كود.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>algorithm</b> is a step-by-step procedure to solve a problem in a <b>finite number of steps</b>. It is independent of any programming language: it is the logic, not the code. It is usually first written in natural language, then formalized more precisely, most often as pseudocode or a flowchart.</p>\n  </div>\n  <div class=\"ar\"><b>الخوارزمية</b> إجراء خطوة بخطوة لحل مشكلة في <b>عدد محدود من الخطوات</b>. وهي مستقلة عن أي لغة برمجة: هي المنطق مش الكود. وعادةً بتتكتب الأول بلغة طبيعية، وبعدين بتتصاغم بدقة أكتر، غالبًا كـ pseudocode أو flowchart.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The phrase to memorize is <b>finite</b>. A procedure that can run forever is not an algorithm.</p>\n  </div>\n  <div class=\"ar\">الجملة اللي تحفظها هي <b>عدد محدود</b>. أي إجراء ممكن يشتغل للأبد مش خوارزمية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For the phone book, the slides show three candidate algorithms written in plain English, all of them before any structuring as pseudocode or a flowchart.</p>\n  </div>\n  <div class=\"ar\">لدفتر التليفونات، السلايد بتعرض تلات خوارزميات مرشحة مكتوبة بإنجليزي عادي، كلها قبل أي صياغة كـ pseudocode أو flowchart.</div>\n</div>"
    },
    {
     "id": "twoways",
     "title": "flowchart ولا pseudocode",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Flowchart or pseudocode <span class=\"g\">flowchart ولا pseudocode</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.5</span>\n  <span class=\"lead\">نفس المنطق، شكلين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>flowchart</b> is a graphical representation of an algorithm using symbols and arrows to show the flow of steps. <b>Pseudocode</b> is a textual representation that looks like code but is not bound to any specific programming language.</p>\n  </div>\n  <div class=\"ar\">الـ <b>flowchart</b> تمثيل رسومي للخوارزمية باستخدام رموز وأسهم بتوضح مسار الخطوات. و<b>الـ pseudocode</b> تمثيل نصي شكله زي الكود لكنه مش مرتبط بأي لغة برمجة معينة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th></th><th>Flowchart</th><th>Pseudocode</th></tr>\n    <tr><td>Type</td><td>graphical</td><td>textual</td></tr>\n    <tr><td>Uses</td><td>symbols and arrows</td><td>plain-language, code-like statements</td></tr>\n    <tr><td>Shows</td><td>flow of steps visually</td><td>logic of steps in words</td></tr>\n    <tr><td>Bound to a language?</td><td>no</td><td>no</td></tr>\n    <tr><td>Best for</td><td>simple algorithms</td><td>simple and complex algorithms</td></tr>\n  </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last row is the one that gets tested: a flowchart is easier to read but harder to maintain once the algorithm grows, so for complex logic the slides prefer pseudocode.</p>\n  </div>\n  <div class=\"ar\">آخر صف هو اللي بيتسأل: الـ flowchart أسهل في القراءة لكن أصعب في الصيانة لما الخوارزمية تكبر، ففي المنطق المعقد السلايد بتفضّل الـ pseudocode.</div>\n</div>"
    },
    {
     "id": "symbols",
     "title": "رموز الـ flowchart",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Flowchart symbols <span class=\"g\">رموز الـ flowchart</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.6</span>\n  <span class=\"lead\">خمس رموز تكفي كل حاجة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The notation the slides use: <b>Terminator</b> marks the starting or ending point of the system. <b>Process</b> is a box that indicates some particular operation. <b>Decision</b> is a diamond that represents a decision or branching point, and the lines coming out of it indicate different possible situations leading to different sub-processes. <b>Data Input/Output</b> is where data enters or leaves; an input might be an order from a customer and an output can be a product to be delivered. <b>Arrow</b> lines represent the flow of the sequence and the direction of a process.</p>\n  </div>\n  <div class=\"ar\">الرموز اللي بتستخدمها السلايد: <b>Terminator</b> بيحدد نقطة البداية أو النهاية. و<b>Process</b> مربع بيمثل عملية معينة. و<b>Decision</b> معيّن بيمثل نقطة قرار أو تفرّع، والخطوط الخارجة منه بتمثل احتمالات مختلفة بتوصل لعمليات تانية. و<b>Data Input/Output</b> هو مكان دخول أو خروج البيانات؛ الإدخال ممكن يكون طلب من عميل والإخراج منتج بيتسلّم. و<b>Arrow</b> الخطوط بتمثل مسار التسلسل واتجاه العملية.</div>\n</div>\n<figure class=\"fig\">\n<svg viewBox=\"0 0 320 200\" width=\"100%\" role=\"img\" aria-label=\"Flowchart of average of three numbers\">\n  <defs><marker id=\"p1b\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"118\" y=\"6\" width=\"84\" height=\"26\" rx=\"13\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"160\" y=\"23\" fill=\"#efe6ff\" font-size=\"10\" text-anchor=\"middle\">START</text>\n  <rect x=\"96\" y=\"46\" width=\"128\" height=\"26\" rx=\"6\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"160\" y=\"63\" fill=\"#d7f5ef\" font-size=\"9.5\" text-anchor=\"middle\">read a, b, c</text>\n  <rect x=\"96\" y=\"86\" width=\"128\" height=\"26\" rx=\"6\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"160\" y=\"103\" fill=\"#d7f5ef\" font-size=\"9.5\" text-anchor=\"middle\">sum = a + b + c</text>\n  <rect x=\"96\" y=\"126\" width=\"128\" height=\"26\" rx=\"6\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"160\" y=\"143\" fill=\"#e6ecff\" font-size=\"9.5\" text-anchor=\"middle\">avg = sum / 3</text>\n  <rect x=\"96\" y=\"166\" width=\"128\" height=\"26\" rx=\"6\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"160\" y=\"183\" fill=\"#e6ecff\" font-size=\"9.5\" text-anchor=\"middle\">print avg</text>\n  <line x1=\"160\" y1=\"32\" x2=\"160\" y2=\"44\" stroke=\"#9be7d6\" stroke-width=\"2\" marker-end=\"url(#p1b)\"/>\n  <line x1=\"160\" y1=\"72\" x2=\"160\" y2=\"84\" stroke=\"#9be7d6\" stroke-width=\"2\" marker-end=\"url(#p1b)\"/>\n  <line x1=\"160\" y1=\"112\" x2=\"160\" y2=\"124\" stroke=\"#9be7d6\" stroke-width=\"2\" marker-end=\"url(#p1b)\"/>\n  <line x1=\"160\" y1=\"152\" x2=\"160\" y2=\"164\" stroke=\"#9be7d6\" stroke-width=\"2\" marker-end=\"url(#p1b)\"/>\n</svg>\n<figcaption>متوسط تلات أرقام: بداية، قراءة، جمع، قسمة، طباعة. مفيش قرار هنا، فكله مربعات.</figcaption>\n</figure>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The second example in the slides adds a decision: input the score of a student, print \"Pass\" if the score is equal to or greater than 50, otherwise print \"fail\". That is where the diamond appears, and it is the same shape you will use for every if statement later in the course.</p>\n  </div>\n  <div class=\"ar\">المثال التاني في السلايد بيضيف قرار: اقرا درجة الطالب، واطبع Pass لو الدرجة أكبر من أو تساوي خمسين، غير كده اطبع fail. هنا يظهر المعيّن، وهو نفس الشكل اللي هتستخدمه مع كل if بعدين في المادة.</div>\n</div>"
    },
    {
     "id": "program",
     "title": "البرنامج تاني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The program, revisited <span class=\"g\">البرنامج، تاني</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.7</span>\n  <span class=\"lead\">خمس جمل بتعرّف البرنامج.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A program is a set of instructions that, when executed, tells the computer what to do and produces a desired result. It is written in a programming language such as C#, Python, Java or C++. It is the implementation of an algorithm: it translates the algorithm step-by-step solution into instructions that a computer can execute. A program uses <b>variables</b> to store data such as numbers, text or other types of information, and it contains <b>statements</b>, which are instructions that tell the computer how to process and manipulate the data stored in variables.</p>\n  </div>\n  <div class=\"ar\">البرنامج مجموعة تعليمات، لما تتنفّذ، بتقول للكمبيوتر يعمل إيه وبتطلع نتيجة مطلوبة. وبيتكتب بلغة برمجة زي C# أو Python أو Java أو C++. وهو تنفيذ للخوارزمية: بيترجم حل الخوارزمية خطوة بخطوة لتعليمات يقدر الكمبيوتر ينفّذها. والبرنامج بيستخدم <b>variables</b> لتخزين البيانات زي الأرقام والنصوص وغيرها، وفيه <b>statements</b>، وهي التعليمات اللي بتقول للكمبيوتر إزاي يعالج ويتعامل مع البيانات المخزّنة في المتغيرات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So the vocabulary of the whole course is already here: variables hold data, statements act on it, and the program is the ordered set of those statements.</p>\n  </div>\n  <div class=\"ar\">فمصطلحات المادة كلها موجودة هنا: المتغيرات بتحمل البيانات، والتعليمات بتتعامل معاها، والبرنامج هو المجموعة المرتبة من التعليمات دي.</div>\n</div>"
    },
    {
     "id": "plan",
     "title": "خطة المادة والتقييم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Course plan and assessment <span class=\"g\">خطة المادة والتقييم</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.8</span>\n  <span class=\"lead\">إيه اللي هيتحاسب عليه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The course provides the fundamental concepts underlying software development: basic software engineering principles and programming skills, simple data types, statement sequencing, input/output, control structures, looping, recursion, array and string data structures, functions, basic algorithms, testing and debugging, and modelling and problem-solving skills, taught using a structured programming approach.</p>\n  </div>\n  <div class=\"ar\">المادة بتقدم المفاهيم الأساسية اللي بيقوم عليها تطوير السوفتوير: مبادئ هندسة البرمجيات ومهارات البرمجة، وأنواع البيانات البسيطة، وتسلسل التعليمات، والإدخال والإخراج، وتراكيب التحكم، والحلقات، والاستدعاء الذاتي، وتراكيب المصفوفات والنصوص، والدوال، والخوارزميات الأساسية، والاختبار والتنقيح، ومهارات النمذجة وحل المشكلات، وبتُدرّس بأسلوب البرمجة المهيكلة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Assessment, old curriculum then new curriculum: oral exam 10% then 5%, practical (exam and activities) 20% then 20%, midterm 10% then 15%, final 60% then 60%.</p>\n  </div>\n  <div class=\"ar\">التقييم، المنهج القديم وبعده الجديد: امتحان شفوي ١٠٪ ثم ٥٪، وعملي (امتحان وأنشطة) ٢٠٪ ثم ٢٠٪، وميدتيرم ١٠٪ ثم ١٥٪، وفاينل ٦٠٪ ثم ٦٠٪.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The course contents run in nine lectures: Introduction, Basic Syntax, Data Types, Operators, Branching, Looping, Arrays, Methods, and a Case Study that walks one console program through typed variables and constants, operators, branching, looping, arrays and methods.</p>\n  </div>\n  <div class=\"ar\">محتوى المادة تسع محاضرات: مقدمة، وبناء الجملة، وأنواع البيانات، والمعاملات، والتفريع، والحلقات، والمصفوفات، والدوال، وحالة دراسية بتمشي برنامج واحد من المتغيرات والثوابت للمعاملات فالتفريع فالحلقات فالمصفوفات فالدوال.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The app follows the same order but splits two of these lectures and adds practice: Operators becomes two lectures, and after Methods come a code-tracing lecture, a worked-exercise lecture and an exam bank. The theory order does not change.</p>\n  </div>\n  <div class=\"ar\">التطبيق بيمشي بنفس الترتيب لكن بيقسّم محاضرتين وبيضيف تدريب: الـ Operators بتبقى محاضرتين، وبعد الـ Methods بيجي محاضرة تتبّع كود، ومحاضرة تمارين محلولة، وبنك أسئلة. ترتيب النظري مش بيتغير.</div>\n</div>"
    },
    {
     "id": "gaps",
     "title": "مواضيع بدون سلايدات ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Topics listed without slides, and recap <span class=\"g\">مواضيع مذكورة من غير سلايدات، ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.9</span>\n  <span class=\"lead\">الأمانة في اللي ناقص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture topics list four items under \"How computers run code\": computer system components, the hierarchy of programming languages, compilation versus interpretation, and the portability problem and how .NET solves it. In the file we have, the slides for those four items are not included: the lecture ends before them.</p>\n  </div>\n  <div class=\"ar\">قائمة مواضيع المحاضرة فيها أربع نقاط تحت «إزاي الكمبيوتر بيشغّل الكود»: مكونات نظام الكمبيوتر، وهرمية لغات البرمجة، والترجمة مقابل التفسير، ومشكلة النقل وإزاي .NET بيحلها. في الملف اللي معانا، سلايدات الأربع نقاط دول مش موجودة: المحاضرة بتخلص قبلهم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>They are listed here so you know they are part of the course, and they will be covered in the lectures where their slides do appear, not guessed at here.</p>\n  </div>\n  <div class=\"ar\">مذكورين هنا عشان تعرف إنهم جزء من المادة، وهيتغطّوا في المحاضرات اللي سلايداتهم موجودة فيها فعلًا، مش هنخمّنهم هنا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap: programming is the activity, the language is the tool, the programmer is the person, the program is the product. The journey is problem then algorithm then program. The algorithm is a finite step-by-step procedure, language independent, written as a flowchart or as pseudocode. And a flowchart has five symbols: terminator, process, decision, data input/output and arrow.</p>\n  </div>\n  <div class=\"ar\">المراجعة: البرمجة هي النشاط، واللغة هي الأداة، والمبرمج هو الشخص، والبرنامج هو الناتج. والرحلة: مشكلة ثم خوارزمية ثم برنامج. والخوارزمية إجراء منتهي خطوة بخطوة، مستقل عن اللغة، بيتكتب كـ flowchart أو pseudocode. والـ flowchart ليه خمس رموز: terminator و process و decision و data input/output و arrow.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Programming is:",
     "qAr": "البرمجة هي:",
     "opts": [
      "the finished program",
      "the process of writing instructions and commands to guide a computer in dealing with data",
      "a person who writes code",
      "the computer itself"
     ],
     "optsAr": [
      "البرنامج النهائي",
      "عملية كتابة تعليمات وأوامر لتوجيه الكمبيوتر في التعامل مع البيانات",
      "شخص بيكتب كود",
      "الكمبيوتر نفسه"
     ],
     "a": 1,
     "why": "The four terms are distinct: programming is the activity, the program is the product.",
     "whyAr": "المصطلحات الأربعة مختلفة: البرمجة هي النشاط، والبرنامج هو الناتج.",
     "sec": "concepts"
    },
    {
     "type": "mc",
     "q": "A programming language is:",
     "qAr": "لغة البرمجة هي:",
     "opts": [
      "a set of rules and words for writing instructions a computer can understand and execute",
      "a finished program",
      "the person who writes the program",
      "a type of computer"
     ],
     "optsAr": [
      "مجموعة قواعد وكلمات لكتابة تعليمات يقدر الكمبيوتر يفهمها وينفّذها",
      "برنامج نهائي",
      "الشخص اللي بيكتب البرنامج",
      "نوع من الكمبيوتر"
     ],
     "a": 0,
     "why": "That is the definition the slides give for the language.",
     "whyAr": "ده تعريف السلايد للغة.",
     "sec": "concepts"
    },
    {
     "type": "mc",
     "q": "The order of the journey from a real need to working software is:",
     "qAr": "ترتيب الرحلة من الحاجة الحقيقية للسوفتوير الشغّال:",
     "opts": [
      "program → algorithm → problem",
      "problem → algorithm → program",
      "algorithm → program → problem",
      "problem → program → algorithm"
     ],
     "optsAr": [
      "برنامج ← خوارزمية ← مشكلة",
      "مشكلة ← خوارزمية ← برنامج",
      "خوارزمية ← برنامج ← مشكلة",
      "مشكلة ← برنامج ← خوارزمية"
     ],
     "a": 1,
     "why": "Problem (what), algorithm (how), program (with what).",
     "whyAr": "المشكلة (إيه)، والخوارزمية (إزاي)، والبرنامج (بإيه).",
     "sec": "journey"
    },
    {
     "type": "mc",
     "q": "In that journey, the algorithm answers:",
     "qAr": "في الرحلة دي، الخوارزمية بتجاوب على:",
     "opts": [
      "what must be solved",
      "how to get from input to output, independent of any language",
      "which language to use",
      "who writes the code"
     ],
     "optsAr": [
      "إيه المطلوب حلّه",
      "إزاي توصل من الإدخال للإخراج، مستقل عن أي لغة",
      "أنهي لغة نستخدم",
      "مين يكتب الكود"
     ],
     "a": 1,
     "why": "The algorithm is the logic, the program is the syntax.",
     "whyAr": "الخوارزمية هي المنطق، والبرنامج هو الصيغة.",
     "secs": [
      "journey",
      "solving"
     ]
    },
    {
     "type": "mc",
     "q": "Problem solving includes all of these EXCEPT:",
     "qAr": "حل المشكلات بيشمل كل دول ما عدا:",
     "opts": [
      "understanding the problem",
      "identifying inputs and outputs",
      "writing the final C# syntax",
      "testing and optimizing the algorithm"
     ],
     "optsAr": [
      "فهم المشكلة",
      "تحديد المدخلات والمخرجات",
      "كتابة صيغة C# النهائية",
      "اختبار الخوارزمية وتحسينها"
     ],
     "a": 2,
     "why": "Writing the syntax is the program stage, after the algorithm.",
     "whyAr": "كتابة الصيغة هي مرحلة البرنامج، بعد الخوارزمية.",
     "sec": "solving"
    },
    {
     "type": "mc",
     "q": "For the problem \"given three numbers, find their average\", the process is:",
     "qAr": "في مشكلة «معاك تلات أرقام، هات المتوسط»، العملية هي:",
     "opts": [
      "the three numbers",
      "compute the average",
      "the average",
      "print a message"
     ],
     "optsAr": [
      "التلات أرقام",
      "حساب المتوسط",
      "المتوسط",
      "طباعة رسالة"
     ],
     "a": 1,
     "why": "Input is the three numbers, output is the average, process is computing it.",
     "whyAr": "الإدخال هو التلات أرقام، والإخراج هو المتوسط، والعملية هي حسابه.",
     "sec": "solving"
    },
    {
     "type": "mc",
     "q": "An algorithm must be:",
     "qAr": "الخوارزمية لازم تكون:",
     "opts": [
      "written in C#",
      "a step-by-step procedure in a finite number of steps",
      "a flowchart only",
      "dependent on the programming language"
     ],
     "optsAr": [
      "مكتوبة بـ C#",
      "إجراء خطوة بخطوة في عدد محدود من الخطوات",
      "flowchart بس",
      "مرتبطة بلغة البرمجة"
     ],
     "a": 1,
     "why": "Finite is the keyword, and it is independent of any language.",
     "whyAr": "كلمة السر هي «محدود»، وهي مستقلة عن أي لغة.",
     "secs": [
      "algo",
      "twoways"
     ]
    },
    {
     "type": "mc",
     "q": "A flowchart is:",
     "qAr": "الـ flowchart هو:",
     "opts": [
      "a textual representation of an algorithm",
      "a graphical representation using symbols and arrows",
      "a programming language",
      "a compiler"
     ],
     "optsAr": [
      "تمثيل نصي للخوارزمية",
      "تمثيل رسومي باستخدام رموز وأسهم",
      "لغة برمجة",
      "مترجم"
     ],
     "a": 1,
     "why": "Pseudocode is the textual one; flowchart is graphical.",
     "whyAr": "الـ pseudocode هو النصي، والـ flowchart هو الرسومي.",
     "sec": "twoways"
    },
    {
     "type": "mc",
     "q": "Pseudocode is:",
     "qAr": "الـ pseudocode هو:",
     "opts": [
      "bound to C# syntax",
      "textual, looks like code but is not bound to any language",
      "graphical",
      "executable by the computer directly"
     ],
     "optsAr": [
      "مرتبط بصيغة C#",
      "نصي، شكله زي الكود لكن مش مرتبط بأي لغة",
      "رسومي",
      "بينفّذه الكمبيوتر مباشرة"
     ],
     "a": 1,
     "why": "It is plain-language, code-like statements.",
     "whyAr": "هو عبارات بلغة عادية شبه الكود.",
     "secs": [
      "twoways",
      "symbols"
     ]
    },
    {
     "type": "mc",
     "q": "Which is NOT a flowchart symbol in the lecture?",
     "qAr": "أي واحد <b>مش</b> رمز flowchart في المحاضرة؟",
     "opts": [
      "terminator",
      "process",
      "decision",
      "variable"
     ],
     "optsAr": [
      "terminator",
      "process",
      "decision",
      "variable"
     ],
     "a": 3,
     "why": "The five are terminator, process, decision, data input/output and arrow.",
     "whyAr": "الخمسة هم terminator و process و decision و data input/output و arrow.",
     "sec": "symbols"
    },
    {
     "type": "mc",
     "q": "The diamond in a flowchart represents:",
     "qAr": "المعيّن في الـ flowchart بيمثل:",
     "opts": [
      "a process",
      "a decision or branching point",
      "the start or end",
      "data input"
     ],
     "optsAr": [
      "عملية",
      "نقطة قرار أو تفرّع",
      "البداية أو النهاية",
      "إدخال بيانات"
     ],
     "a": 1,
     "why": "Lines coming out of the diamond lead to different sub-processes.",
     "whyAr": "الخطوط الخارجة من المعيّن بتوصل لعمليات مختلفة.",
     "sec": "symbols"
    },
    {
     "type": "mc",
     "q": "The terminator symbol represents:",
     "qAr": "رمز الـ terminator بيمثل:",
     "opts": [
      "the starting or ending point",
      "an operation",
      "a decision",
      "the flow direction"
     ],
     "optsAr": [
      "نقطة البداية أو النهاية",
      "عملية",
      "قرار",
      "اتجاه المسار"
     ],
     "a": 0,
     "why": "It marks the start or the end of the system.",
     "whyAr": "بيحدد بداية أو نهاية النظام.",
     "sec": "symbols"
    },
    {
     "type": "mc",
     "q": "Arrows in a flowchart represent:",
     "qAr": "الأسهم في الـ flowchart بتمثل:",
     "opts": [
      "data values",
      "the flow of the sequence and the direction of a process",
      "decisions",
      "variables"
     ],
     "optsAr": [
      "قيم البيانات",
      "مسار التسلسل واتجاه العملية",
      "القرارات",
      "المتغيرات"
     ],
     "a": 1,
     "why": "They show sequence and direction.",
     "whyAr": "بتوضح التسلسل والاتجاه.",
     "sec": "symbols"
    },
    {
     "type": "mc",
     "q": "A program is:",
     "qAr": "البرنامج هو:",
     "opts": [
      "the same thing as an algorithm",
      "the implementation of an algorithm in a programming language",
      "a flowchart",
      "a computer component"
     ],
     "optsAr": [
      "نفس الخوارزمية",
      "تنفيذ الخوارزمية بلغة برمجة",
      "flowchart",
      "مكوّن من مكونات الكمبيوتر"
     ],
     "a": 1,
     "why": "The program translates the algorithm's steps into instructions the computer executes.",
     "whyAr": "البرنامج بيترجم خطوات الخوارزمية لتعليمات بينفّذها الكمبيوتر.",
     "sec": "program"
    },
    {
     "type": "mc",
     "q": "In a program, variables are used to:",
     "qAr": "في البرنامج، المتغيرات بتستخدم عشان:",
     "opts": [
      "store data such as numbers and text",
      "decide which language to use",
      "draw the flowchart",
      "compile the code"
     ],
     "optsAr": [
      "تخزين البيانات زي الأرقام والنصوص",
      "تحديد اللغة المستخدمة",
      "رسم الـ flowchart",
      "تجميع الكود"
     ],
     "a": 0,
     "why": "Statements then process and manipulate the data stored in variables.",
     "whyAr": "وبعدين التعليمات بتعالج وتتعامل مع البيانات المخزّنة في المتغيرات.",
     "sec": "program"
    },
    {
     "type": "mc",
     "q": "In the new curriculum, the final exam is worth:",
     "qAr": "في المنهج الجديد، الفاينل بيساوي:",
     "opts": [
      "10%",
      "15%",
      "20%",
      "60%"
     ],
     "optsAr": [
      "١٠٪",
      "١٥٪",
      "٢٠٪",
      "٦٠٪"
     ],
     "a": 3,
     "why": "Final is 60% in both curricula; the midterm moved from 10% to 15% and the oral from 10% to 5%.",
     "whyAr": "الفاينل ٦٠٪ في المنهجين؛ والميدتيرم اتغيّر من ١٠٪ لـ ١٥٪ والشفوي من ١٠٪ لـ ٥٪.",
     "sec": "plan"
    },
    {
     "type": "mc",
     "q": "Which statement about the algorithm is FALSE?",
     "qAr": "أي جملة عن الخوارزمية غلط؟",
     "opts": [
      "it is a finite procedure",
      "it is independent of the programming language",
      "it must be written in C# syntax",
      "it can be written as pseudocode"
     ],
     "optsAr": [
      "إجراء منتهي",
      "مستقلة عن لغة البرمجة",
      "لازم تتكتب بصيغة C#",
      "ممكن تتكتب كـ pseudocode"
     ],
     "a": 2,
     "why": "The algorithm is language independent; only the program uses C# syntax.",
     "whyAr": "الخوارزمية مستقلة عن اللغة؛ البرنامج بس هو اللي بيستخدم صيغة C#.",
     "sec": "algo"
    },
    {
     "type": "mc",
     "q": "The phone book problem has how many possible outputs?",
     "qAr": "مشكلة دفتر التليفونات ليها كام إخراج محتمل؟",
     "opts": [
      "one: the number",
      "two: the number, or a report that the name was not found",
      "three: number, name and address",
      "none"
     ],
     "optsAr": [
      "واحد: الرقم",
      "اتنين: الرقم، أو بلاغ إن الاسم مش موجود",
      "تلاتة: الرقم والاسم والعنوان",
      "ولا واحد"
     ],
     "a": 1,
     "why": "Missing the not-found case is the most common mistake.",
     "whyAr": "نسيان حالة «مش موجود» هو أشهر غلطة.",
     "sec": "solving"
    },
    {
     "type": "mc",
     "q": "The four topics listed under \"how computers run code\" are:",
     "qAr": "الأربع مواضيع تحت «إزاي الكمبيوتر بيشغّل الكود» هي:",
     "opts": [
      "covered fully in this lecture's slides",
      "listed in the course topics but their slides are not in the file we have",
      "not part of the course",
      "only exam questions"
     ],
     "optsAr": [
      "مغطاة بالكامل في سلايدات المحاضرة دي",
      "مذكورة في مواضيع المادة لكن سلايداتهم مش في الملف اللي معانا",
      "مش جزء من المادة",
      "أسئلة امتحانات بس"
     ],
     "a": 1,
     "why": "The lecture file ends before those slides, so they are listed and not invented.",
     "whyAr": "ملف المحاضرة بيخلص قبل السلايدات دي، فبنذكرهم ومش بنخترعهم.",
     "sec": "gaps"
    }
   ]
  },
  {
   "n": 2,
   "id": "l2",
   "title": "بناء الجملة الأساسي",
   "en": "Basic Syntax · Structure, Output, Variables",
   "kicker": "المحاضرة ٢ · CS101 · PROGRAMMING",
   "h1": "هيكل برنامج <span class=\"mth\">C#</span>: من الـ <span class=\"mth\">namespace</span> للـ <span class=\"mth\">statement</span>",
   "sub": "الـ <span class=\"mth\">namespace</span> والكلاس والدالة والتعليمة، والـ <span class=\"mth\">using</span>، و <span class=\"mth\">Write</span> و <span class=\"mth\">WriteLine</span>، والتعليقات، والقيم الحرفية، والمتغيرات والثوابت.",
   "sections": [
    {
     "id": "struct",
     "title": "هيكل برنامج C#",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>How a C# program is organised <span class=\"g\">هيكل برنامج C#</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.1</span>\n  <span class=\"lead\">من الأكبر للأصغر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A program is made up of one or more <b>namespaces</b>. A namespace is a container used to organize related types, such as classes. Each namespace contains one or more <b>classes</b>, and a class is a blueprint that defines data and behavior for an object. Each class contains one or more <b>methods</b>, a method being a block of code that performs a specific task. Each method contains one or more <b>statements</b>, and a statement is an instruction that tells the program to perform an action.</p>\n  </div>\n  <div class=\"ar\">البرنامج بيتكوّن من <b>namespace</b> واحد أو أكتر، والـ namespace حاوية بتنظم الأنواع المترابطة زي الكلاسات. وكل namespace فيه <b>class</b> أو أكتر، والكلاس مخطط بيحدد البيانات والسلوك للكائن. وكل كلاس فيه <b>method</b> أو أكتر، والدالة بلوك كود بينفّذ مهمة معينة. وكل دالة فيها <b>statement</b> أو أكتر، والتعليمة أمر بيقول للبرنامج ينفّذ فعل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides give an analogy to fix the order: a Faculty of Computer Science and Informatics contains departments, each department contains courses, each course contains lessons, and each lesson contains individual instructions. Faculty is the program, department is the namespace, course is the class, lesson is the method, and the individual instruction is the statement.</p>\n  </div>\n  <div class=\"ar\">السلايد بتدي تشبيه يثبّت الترتيب: كلية الحاسبات فيها أقسام، وكل قسم فيه مقررات، وكل مقرر فيه محاضرات، وكل محاضرة فيها تعليمات فردية. فالكلية هي البرنامج، والقسم هو الـ namespace، والمقرر هو الكلاس، والمحاضرة هي الدالة، والتعليمة الفردية هي الـ statement.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>C# level</th><th>Analogy</th></tr>\n    <tr><td>Program</td><td class=\"mono\">Faculty</td></tr>\n    <tr><td>Namespace</td><td class=\"mono\">Department</td></tr>\n    <tr><td>Class</td><td class=\"mono\">Course</td></tr>\n    <tr><td>Method</td><td class=\"mono\">Lesson</td></tr>\n    <tr><td>Statement</td><td class=\"mono\">Instruction</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Statements contain the actual instructions; the other parts organize the code. That sentence is the answer to most questions about which level something belongs to.</p>\n  </div>\n  <div class=\"ar\">التعليمات هي اللي فيها الأوامر الفعلية؛ والباقي بينظم الكود. والجملة دي هي إجابة أغلب الأسئلة عن أي مستوى بتنتمي له الحاجة.</div>\n</div>"
    },
    {
     "id": "skeleton",
     "title": "هيكل البرنامج الأساسي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The program skeleton <span class=\"g\">هيكل البرنامج الأساسي</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.2</span>\n  <span class=\"lead\">التنفيذ بيبدأ من Main.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The basic C# console application skeleton is: a namespace, a class inside it, a Main method inside the class, and statements inside the method. <b>Execution starts at the Main method</b>. The slides say to treat <span class=\"mth\">static void</span> as a template for now, not something to explain yet.</p>\n  </div>\n  <div class=\"ar\">هيكل تطبيق الكونسول الأساسي في C#: namespace، وجواه class، وجوه الكلاس دالة Main، وجوه الدالة تعليمات. و<b>التنفيذ بيبدأ من دالة Main</b>. والسلايد بتقول اعتبر <span class=\"mth\">static void</span> قالب في المرحلة دي، مش حاجة نشرحها دلوقتي.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">namespace</span> HelloWorld          <span class=\"cm\">// 1</span>\n{                                   <span class=\"cm\">// 2</span>\n    <span class=\"kw\">class</span> Program                 <span class=\"cm\">// 3</span>\n    {                               <span class=\"cm\">// 4</span>\n        <span class=\"kw\">static void</span> Main()          <span class=\"cm\">// 5</span>\n        {                           <span class=\"cm\">// 6</span>\n            Console.WriteLine(<span class=\"st\">\"Hello World!\"</span>);   <span class=\"cm\">// 7</span>\n        }                           <span class=\"cm\">// 8</span>\n    }                               <span class=\"cm\">// 9</span>\n}                                   <span class=\"cm\">// 10</span></pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the line numbers the way the slides do: line 1 declares the namespace and its braces are on lines 2 and 10, line 3 declares the class and its braces are on 4 and 9, lines 5 to 8 declare Main where execution starts, and line 7 is the statement that runs and prints.</p>\n  </div>\n  <div class=\"ar\">اقرا أرقام السطور زي ما السلايد بتعمل: سطر ١ بيعرّف الـ namespace وأقواسه في ٢ و١٠، وسطر ٣ بيعرّف الكلاس وأقواسه في ٤ و٩، والأسطر ٥ لـ ٨ بتعرّف Main اللي التنفيذ بيبدأ منها، وسطر ٧ هو التعليمة اللي بتنفّذ وتطبع.</div>\n</div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hello World!</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You can practise without installing anything: the slides list online C# compilers such as onlinegdb and programiz, and note that Visual Studio is the rich environment for larger projects.</p>\n  </div>\n  <div class=\"ar\">تقدر تتمرّن من غير ما تسطّب حاجة: السلايد بترشح مترجمات C# أونلاين زي onlinegdb و programiz، وبتذكر إن Visual Studio هو البيئة الكاملة للمشاريع الكبيرة.</div>\n</div>"
    },
    {
     "id": "ns",
     "title": "الـ namespace",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Namespaces <span class=\"g\">الـ namespace</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.3</span>\n  <span class=\"lead\">تنظيم، ومنع تعارض الأسماء.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A namespace organizes code by grouping related types and functionality together, and prevents naming conflicts between types. It has two main uses: <b>organization</b>, grouping related classes and functionality together, and <b>name conflicts</b>, allowing types with the same name to exist in different namespaces. Developers can create their own user-defined namespaces.</p>\n  </div>\n  <div class=\"ar\">الـ namespace بينظم الكود بجمع الأنواع والوظائف المترابطة، وبيمنع تعارض الأسماء بين الأنواع. وليه استخدامين أساسيين: <b>التنظيم</b> بجمع الكلاسات والوظائف المترابطة، و<b>منع تعارض الأسماء</b> بالسماح لأنواع بنفس الاسم إنها توجد في namespaces مختلفة. والمطورين يقدروا يعملوا namespaces خاصة بيهم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The example the slides use: both classes are called <span class=\"mth\">Person</span>, but they belong to different namespaces. <span class=\"mth\">School.Person</span> represents a student and <span class=\"mth\">Hospital.Person</span> represents a patient.</p>\n  </div>\n  <div class=\"ar\">المثال اللي بتستخدمه السلايد: الكلاسين اسمهم <span class=\"mth\">Person</span>، لكن كل واحد في namespace مختلف. <span class=\"mth\">School.Person</span> بيمثل طالب و<span class=\"mth\">Hospital.Person</span> بيمثل مريض.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Common C# namespaces: <span class=\"mth\">System</span> for basic functionality with types like Console, Math and DateTime; <span class=\"mth\">System.IO</span> for files and directories; <span class=\"mth\">System.Collections</span> for non-generic collections; <span class=\"mth\">System.Drawing</span> for graphics; <span class=\"mth\">System.Security</span> for security; and <span class=\"mth\">System.Net</span> for network communication. Namespaces can be nested inside other namespaces.</p>\n  </div>\n  <div class=\"ar\">أشهر namespaces في C#: <span class=\"mth\">System</span> للوظائف الأساسية بأنواع زي Console و Math و DateTime؛ و<span class=\"mth\">System.IO</span> للملفات والمجلدات؛ و<span class=\"mth\">System.Collections</span> للمجموعات غير العامة؛ و<span class=\"mth\">System.Drawing</span> للرسومات؛ و<span class=\"mth\">System.Security</span> للأمان؛ و<span class=\"mth\">System.Net</span> لاتصالات الشبكة. والـ namespaces ينفع تتحط جوه بعضها.</div>\n</div>"
    },
    {
     "id": "builtin",
     "title": "دوال جاهزة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Built-in methods you will use <span class=\"g\">دوال جاهزة هتستخدمها</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.4</span>\n  <span class=\"lead\">Console و Math.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Class</th><th>Method</th><th>Purpose</th><th>Example</th></tr>\n    <tr><td>Console</td><td class=\"mono\">WriteLine()</td><td class=\"mono\">displays text</td><td class=\"mono\">Console.WriteLine(\"Hello\");</td></tr>\n    <tr><td>Console</td><td class=\"mono\">ReadLine()</td><td class=\"mono\">reads user input</td><td class=\"mono\">string s = Console.ReadLine();</td></tr>\n    <tr><td>Console</td><td class=\"mono\">ReadKey()</td><td class=\"mono\">reads a key</td><td class=\"mono\">Console.ReadKey();</td></tr>\n    <tr><td>Math</td><td class=\"mono\">Abs()</td><td class=\"mono\">absolute value</td><td class=\"mono\">Math.Abs(-5) gives 5</td></tr>\n    <tr><td>Math</td><td class=\"mono\">Sqrt()</td><td class=\"mono\">square root</td><td class=\"mono\">Math.Sqrt(25) gives 5</td></tr>\n    <tr><td>Math</td><td class=\"mono\">Pow()</td><td class=\"mono\">power</td><td class=\"mono\">Math.Pow(2, 3) gives 8</td></tr>\n    <tr><td>Math</td><td class=\"mono\">Max()</td><td class=\"mono\">larger value</td><td class=\"mono\">Math.Max(10, 20) gives 20</td></tr>\n    <tr><td>Math</td><td class=\"mono\">Min()</td><td class=\"mono\">smaller value</td><td class=\"mono\">Math.Min(10, 20) gives 10</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two habits from this table: Console is the class that talks to the screen and the keyboard, and Math is the class that does the arithmetic you would otherwise write by hand.</p>\n  </div>\n  <div class=\"ar\">عادتين من الجدول ده: Console هو الكلاس اللي بيكلم الشاشة والكيبورد، و Math هو الكلاس اللي بيعمل الحسابات اللي كنت هتكتبها بإيدك.</div>\n</div>"
    },
    {
     "id": "hello",
     "title": "تعليمة واحدة مفصّلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>One statement, taken apart <span class=\"g\">تعليمة واحدة، مفصّلة</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.5</span>\n  <span class=\"lead\">كل جزء ليه اسم.</span>\n</div>\n<div class=\"cb\"><pre>System.Console.Write(<span class=\"st\">\"Hello World!\"</span>);</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">System</span> is the namespace, <span class=\"mth\">Console</span> is the class and <span class=\"mth\">Write</span> is the method. The parentheses hold the <b>argument</b>, the data passed to the method. Text (a string literal) goes in double quotes. And a statement ends with a semicolon.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">System</span> هو الـ namespace، و<span class=\"mth\">Console</span> هو الكلاس، و<span class=\"mth\">Write</span> هي الدالة. والأقواس فيها الـ <b>argument</b>، وهي البيانات اللي بتتبعت للدالة. والنص بيتحط بين علامتي تنصيص مزدوجة. والتعليمة بتنتهي بفاصلة منقوطة.</div>\n</div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hello World!</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The semicolon is not decoration: it is what tells the compiler the statement has ended, and leaving it out is the first error every beginner meets.</p>\n  </div>\n  <div class=\"ar\">الفاصلة المنقوطة مش زينة: هي اللي بتقول للمترجم إن التعليمة خلصت، ونسيانها أول خطأ بيقابل كل مبتدئ.</div>\n</div>"
    },
    {
     "id": "case",
     "title": "حساسية الحالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>C# is case-sensitive <span class=\"g\">C# بيفرّق بين الحروف الكبيرة والصغيرة</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.6</span>\n  <span class=\"lead\">Write مش write.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>C# is case-sensitive. If you change the method name from <span class=\"mth\">Write</span> to <span class=\"mth\">write</span>, the compiler will not compile the code and will show an error message, because the two words are considered different words.</p>\n  </div>\n  <div class=\"ar\">C# بيفرّق بين الحروف الكبيرة والصغيرة. لو غيّرت اسم الدالة من <span class=\"mth\">Write</span> لـ <span class=\"mth\">write</span>، المترجم مش هيجمّع الكود وهيدي رسالة خطأ، لأن الكلمتين بيتعاملوا ككلمتين مختلفتين.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.Write(<span class=\"st\">\"Hello\"</span>);    <span class=\"cm\">// ok</span>\nConsole.write(<span class=\"st\">\"Hello\"</span>);    <span class=\"cm\">// error CS0117</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Compiler error</span>'Console' does not contain a definition for 'write'</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The same rule applies to your own names: <span class=\"mth\">size</span> and <span class=\"mth\">Size</span> are two different variables, and that is one of the five identifier rules in section 12.</p>\n  </div>\n  <div class=\"ar\">نفس القاعدة بتنطبق على أسمائك: <span class=\"mth\">size</span> و<span class=\"mth\">Size</span> متغيرين مختلفين، ودي واحدة من قواعد التسمية الخمسة في القسم ١٢.</div>\n</div>"
    },
    {
     "id": "using",
     "title": "التوجيه using",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The using directive <span class=\"g\">التوجيه using</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.7</span>\n  <span class=\"lead\">بدل الاسم الكامل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <span class=\"mth\">using</span> directive allows you to use types from a namespace without specifying the namespace name every time. With <span class=\"mth\">using System;</span> you write <span class=\"mth\">Console.WriteLine(\"Hello\");</span>. Without it you must write the fully qualified name, <span class=\"mth\">System.Console.WriteLine(\"Hello\");</span>.</p>\n  </div>\n  <div class=\"ar\">التوجيه <span class=\"mth\">using</span> بيخليك تستخدم أنواع من namespace من غير ما تكتب اسم الـ namespace كل مرة. مع <span class=\"mth\">using System;</span> بتكتب <span class=\"mth\">Console.WriteLine(\"Hello\");</span>. ومن غيره لازم تكتب الاسم الكامل <span class=\"mth\">System.Console.WriteLine(\"Hello\");</span>.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">using</span> System;          <span class=\"cm\">// then:</span>\nConsole.WriteLine(<span class=\"st\">\"Hello\"</span>);\nConsole.ReadLine();</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>using does not add anything new to the program, it only shortens the names you type. Removing it turns every Console into System.Console.</p>\n  </div>\n  <div class=\"ar\">الـ using مش بيضيف حاجة جديدة للبرنامج، هو بس بيقصّر الأسماء اللي بتكتبها. ولو شلته، كل Console بتبقى System.Console.</div>\n</div>"
    },
    {
     "id": "writeline",
     "title": "Write و WriteLine",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Write and WriteLine <span class=\"g\">الفرق بين Write و WriteLine</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.8</span>\n  <span class=\"lead\">سطر جديد ولا لأ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Both <span class=\"mth\">Write</span> and <span class=\"mth\">WriteLine</span> are methods in the Console class that output something to the console. <span class=\"mth\">Console.Write</span> prints and stays on the same line. <span class=\"mth\">Console.WriteLine</span> prints, then moves to a new line. And <span class=\"mth\">\"\\n\"</span> also starts a new line inside a string.</p>\n  </div>\n  <div class=\"ar\">الاتنين <span class=\"mth\">Write</span> و<span class=\"mth\">WriteLine</span> دوال في كلاس Console بتبعت حاجة للكونسول. و<span class=\"mth\">Console.Write</span> بتطبع وتفضل على نفس السطر. و<span class=\"mth\">Console.WriteLine</span> بتطبع وبعدها تروح لسطر جديد. و<span class=\"mth\">\"\\n\"</span> كمان بتبدأ سطر جديد جوه النص.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.Write(<span class=\"nu\">1</span>);        <span class=\"cm\">// line 9</span>\nConsole.WriteLine(<span class=\"nu\">2</span>);    <span class=\"cm\">// line 10</span>\nConsole.WriteLine(<span class=\"nu\">3</span>);    <span class=\"cm\">// line 11</span>\nConsole.Write(<span class=\"nu\">4</span>);        <span class=\"cm\">// line 12</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>12\n3\n4</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides make the same point with two calls: <span class=\"mth\">Console.WriteLine(\"Hello\"); Console.WriteLine(\"World\");</span> is equivalent to <span class=\"mth\">Console.WriteLine(\"Hello \\nWorld\");</span>.</p>\n  </div>\n  <div class=\"ar\">السلايد بتوضح نفس النقطة باستدعاءين: <span class=\"mth\">Console.WriteLine(\"Hello\"); Console.WriteLine(\"World\");</span> بتساوي <span class=\"mth\">Console.WriteLine(\"Hello \\nWorld\");</span>.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>Statement</th><th>Screen after it</th><th>Effect</th></tr>\n    <tr><td>9</td><td class=\"mono\">Write(1)</td><td class=\"mono\">1</td><td class=\"mono\">stays on the line</td></tr>\n    <tr><td>10</td><td class=\"mono\">WriteLine(2)</td><td class=\"mono\">1 2 then newline</td><td class=\"mono\">moves to a new line</td></tr>\n    <tr><td>11</td><td class=\"mono\">WriteLine(3)</td><td class=\"mono\">3 on a new line</td><td class=\"mono\">moves again</td></tr>\n    <tr><td>12</td><td class=\"mono\">Write(4)</td><td class=\"mono\">4 on a new line</td><td class=\"mono\">no newline at the end</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "comments",
     "title": "التعليقات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Comments <span class=\"g\">التعليقات</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.9</span>\n  <span class=\"lead\">للبني آدم، لا للمترجم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Comments are notes for humans, and the compiler ignores them. They explain code and make it more readable, and they can also prevent the execution of a portion of code when testing alternative code. There are two types: single-line comments starting with <span class=\"mth\">//</span>, where any text between // and the end of the line is ignored, and multi-line comments between <span class=\"mth\">/*</span> and <span class=\"mth\">*/</span>, where everything between them is ignored.</p>\n  </div>\n  <div class=\"ar\">التعليقات ملاحظات للبني آدم، والمترجم بيتجاهلها. وبتشرح الكود وبتخليه أوضح، وكمان ممكن تمنع تنفيذ جزء من الكود وقت تجربة كود بديل. وفيه نوعين: تعليق سطر واحد بيبدأ بـ <span class=\"mth\">//</span> وأي نص بينه وبين آخر السطر بيتجاهل، وتعليق متعدد الأسطر بين <span class=\"mth\">/*</span> و<span class=\"mth\">*/</span> وكل اللي بينهم بيتجاهل.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"cm\">// prints a greeting</span>\nConsole.WriteLine(<span class=\"st\">\"Hi\"</span>);\n\n<span class=\"cm\">/* this whole block\n   is ignored by the compiler */</span>\nConsole.WriteLine(<span class=\"st\">\"Bye\"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hi\nBye</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The second use matters for revision: commenting out a line is how you test what the program does without it, which is exactly the trick the next section uses to explain unassigned variables.</p>\n  </div>\n  <div class=\"ar\">الاستخدام التاني مهم في المراجعة: تحويل سطر لتعليق هو طريقتك تجرّب البرنامج بغيابه، وهي بالظبط الحيلة اللي القسم الجاي بيستخدمها لشرح المتغير غير المعطى له قيمة.</div>\n</div>"
    },
    {
     "id": "literals",
     "title": "القيم الحرفية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Literals <span class=\"g\">القيم الحرفية</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.10</span>\n  <span class=\"lead\">القيمة مكتوبة زي ما هي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Literals are values written directly in the source code. They represent fixed values such as integer, floating-point, character, string and Boolean values. A floating-point literal has an integer part, a decimal point and a fractional part, and it can also have an exponent part: <span class=\"mth\">5.2E-3</span> means 5.2 × 10⁻³, which is 0.0052.</p>\n  </div>\n  <div class=\"ar\">القيم الحرفية هي قيم مكتوبة مباشرة في الكود. بتمثل قيم ثابتة زي الأعداد الصحيحة والعشرية والحروف والنصوص والقيم المنطقية. والقيمة العشرية ليها جزء صحيح ونقطة عشرية وجزء كسري، وممكن يكون ليها جزء أُسّي: <span class=\"mth\">5.2E-3</span> معناها 5.2 × 10⁻³، يعني 0.0052.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.WriteLine(<span class=\"nu\">5</span>);        <span class=\"cm\">// integer literal</span>\nConsole.WriteLine(<span class=\"nu\">5.2</span>);      <span class=\"cm\">// floating point</span>\nConsole.WriteLine(<span class=\"nu\">5.2E-3</span>);   <span class=\"cm\">// exponent</span>\nConsole.WriteLine(<span class=\"st\">'A'</span>);      <span class=\"cm\">// char</span>\nConsole.WriteLine(<span class=\"st\">\"Ali\"</span>);    <span class=\"cm\">// string</span>\nConsole.WriteLine(<span class=\"kw\">true</span>);     <span class=\"cm\">// bool</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5\n5.2\n0.0052\nA\nAli\nTrue</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Note the last line: a bool literal is written <span class=\"mth\">true</span> in code and printed as <span class=\"mth\">True</span> with a capital letter. That difference between what you type and what you see is a favourite exam trick.</p>\n  </div>\n  <div class=\"ar\">لاحظ آخر سطر: القيمة المنطقية بتتكتب <span class=\"mth\">true</span> في الكود وبتتطبع <span class=\"mth\">True</span> بحرف كبير. والفرق بين اللي بتكتبه واللي بتشوفه ده حيلة امتحانات محبوبة.</div>\n</div>"
    },
    {
     "id": "vars",
     "title": "المتغيرات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Variables: why, what, how <span class=\"g\">المتغيرات: ليه وإيه وإزاي</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.11</span>\n  <span class=\"lead\">مكان في الذاكرة بيتغير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Without a variable you would write the name three times: <span class=\"mth\">Console.WriteLine(\"Hello Ahmed\");</span>, then <span class=\"mth\">Console.WriteLine(\"Welcome Ahmed\");</span>, then <span class=\"mth\">Console.WriteLine(\"Goodbye Ahmed\");</span>. If the name changes you must change it everywhere. With a variable you store the value once and reuse it: <span class=\"mth\">string name = \"Ahmed\";</span> and then <span class=\"mth\">Console.WriteLine(\"Hello \" + name);</span>. Variables help us store, reuse and change data easily.</p>\n  </div>\n  <div class=\"ar\">من غير متغير كنت هتكتب الاسم تلات مرات: <span class=\"mth\">Console.WriteLine(\"Hello Ahmed\");</span> وبعدها <span class=\"mth\">Console.WriteLine(\"Welcome Ahmed\");</span> وبعدها <span class=\"mth\">Console.WriteLine(\"Goodbye Ahmed\");</span>. ولو الاسم اتغيّر لازم تغيّره في كل مكان. وبالمتغير بتخزّن القيمة مرة وتستخدمها كتير: <span class=\"mth\">string name = \"Ahmed\";</span> وبعدها <span class=\"mth\">Console.WriteLine(\"Hello \" + name);</span>. والمتغيرات بتساعدنا نخزّن ونعيد استخدام ونغيّر البيانات بسهولة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Variables represent memory locations that hold values, these values may be changed in the program, and the variable name is an <b>identifier</b>. To declare a variable you must specify a type and a name, and <b>a variable must be assigned a value before it is used</b>, otherwise you get the error \"Use of unassigned local variable\".</p>\n  </div>\n  <div class=\"ar\">المتغيرات بتمثل أماكن في الذاكرة بتحمل قيم، والقيم دي ممكن تتغيّر في البرنامج، واسم المتغير هو <b>identifier</b>. ولتعريف متغير لازم تحدد نوع واسم، و<b>المتغير لازم يتعطى قيمة قبل استخدامه</b>، وإلا بيطلع خطأ «Use of unassigned local variable».</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x;          <span class=\"cm\">// declared, no value</span>\nx = <span class=\"nu\">5</span>;          <span class=\"cm\">// assigned</span>\nConsole.WriteLine(x);\n\n<span class=\"kw\">int</span> y = <span class=\"nu\">5</span>;      <span class=\"cm\">// declared + initialized</span>\ny = <span class=\"nu\">9</span>;          <span class=\"cm\">// overwritten</span>\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5\n9</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>x</th><th>y</th><th>Screen</th></tr>\n    <tr><td></td><td class=\"mono\">x</td><td class=\"mono\">y</td><td class=\"mono\">screen</td></tr>\n    <tr><td>int x;</td><td class=\"mono\">unassigned</td><td class=\"mono\">—</td><td class=\"mono\"></td></tr>\n    <tr><td>x = 5;</td><td class=\"mono\">5</td><td class=\"mono\">—</td><td class=\"mono\"></td></tr>\n    <tr><td>WriteLine(x)</td><td class=\"mono\">5</td><td class=\"mono\">—</td><td class=\"mono\">5</td></tr>\n    <tr><td>int y = 5;</td><td class=\"mono\">5</td><td class=\"mono\">5</td><td class=\"mono\">5</td></tr>\n    <tr><td>y = 9;</td><td class=\"mono\">5</td><td class=\"mono\">9</td><td class=\"mono\">5</td></tr>\n    <tr><td>WriteLine(y)</td><td class=\"mono\">5</td><td class=\"mono\">9</td><td class=\"mono\">5 9</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Assigning a new value to an existing variable overwrites the previous value. If line <span class=\"mth\">x = 5;</span> is commented out, the program does not print 0, it does not compile at all.</p>\n  </div>\n  <div class=\"ar\">إسناد قيمة جديدة لمتغير موجود بيمسح القيمة القديمة. ولو سطر <span class=\"mth\">x = 5;</span> اتحوّل لتعليق، البرنامج مش هيطبع صفر، هو مش هيجمّع من الأصل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To declare more than one variable of the same type, use a comma separated list: <span class=\"mth\">int x, y, z;</span> declares three int variables, and <span class=\"mth\">int x = 5, y, z = 50;</span> gives some of them initial values.</p>\n  </div>\n  <div class=\"ar\">لتعريف أكتر من متغير من نفس النوع، استخدم قائمة بفواصل: <span class=\"mth\">int x, y, z;</span> بتعرّف تلات متغيرات int، و<span class=\"mth\">int x = 5, y, z = 50;</span> بتدي بعضهم قيم ابتدائية.</div>\n</div>"
    },
    {
     "id": "types_assign",
     "title": "إسنادات بتفشل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Assignments that fail <span class=\"g\">إسنادات بتفشل</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.12</span>\n  <span class=\"lead\">النوع لازم يطابق.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A variable must be assigned a value that is compatible with its data type. When a literal value cannot be implicitly converted to the variable type, the C# compiler reports a compile-time error.</p>\n  </div>\n  <div class=\"ar\">المتغير لازم يتعطى قيمة متوافقة مع نوعه. ولما القيمة الحرفية مينفعش تتحول ضمنيًا لنوع المتغير، المترجم بيدي خطأ وقت التجميع.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> age = <span class=\"nu\">25</span>;            <span class=\"cm\">// ok</span>\n<span class=\"kw\">int</span> price = <span class=\"nu\">19.99</span>;       <span class=\"cm\">// error: double into int</span>\n<span class=\"kw\">int</span> price2 = (<span class=\"kw\">int</span>)<span class=\"nu\">19.99</span>;  <span class=\"cm\">// ok, becomes 19</span>\n<span class=\"kw\">double</span> value = <span class=\"st\">\"2500.50\"</span>; <span class=\"cm\">// error: string into double</span>\n<span class=\"kw\">char</span> grade = <span class=\"st\">'A'</span>;         <span class=\"cm\">// ok, single quotes</span>\n<span class=\"kw\">char</span> letter = <span class=\"st\">\"A\"</span>;        <span class=\"cm\">// error: double quotes</span>\n<span class=\"kw\">bool</span> status = <span class=\"nu\">1</span>;          <span class=\"cm\">// error: int into bool</span>\n<span class=\"kw\">string</span> number = <span class=\"nu\">100</span>;      <span class=\"cm\">// error: int into string</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">After the cast</span>Console.WriteLine(price2);  ->  19</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The cast converts the double value to an int, and the fractional part is discarded, not rounded: 19.99 becomes 19, not 20.</p>\n  </div>\n  <div class=\"ar\">الـ cast بيحوّل القيمة العشرية لعدد صحيح، والجزء الكسري بيتشال مش بيتقرّب: 19.99 بتبقى 19، مش 20.</div>\n</div>"
    },
    {
     "id": "idents",
     "title": "الأسماء والثوابت واللواحق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Identifiers, constants and suffixes <span class=\"g\">الأسماء والثوابت واللواحق</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.13</span>\n  <span class=\"lead\">تسمية، وثبات، ونوع صريح.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>All C# variables must be identified with unique names, and these names are called <b>identifiers</b>. They can be short like x and y, or descriptive like age and totalPrice, and descriptive names are recommended for understandable, maintainable code.</p>\n  </div>\n  <div class=\"ar\">كل المتغيرات في C# لازم يكون ليها أسماء فريدة، والأسماء دي تسمى <b>identifiers</b>. وممكن تكون قصيرة زي x و y، أو وصفية زي age و totalPrice، والأسماء الوصفية مستحبة لكود مفهوم وسهل الصيانة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Rule for variable names</th></tr>\n    <tr><td>1</td><td class=\"mono\">A name cannot contain a white-space</td></tr>\n    <tr><td>2</td><td class=\"mono\">A name must begin with a letter or an underscore _</td></tr>\n    <tr><td>3</td><td class=\"mono\">A name can contain only letters, digits and the underscore</td></tr>\n    <tr><td>4</td><td class=\"mono\">Keywords such as int, double, string cannot be used as names</td></tr>\n    <tr><td>5</td><td class=\"mono\">Names are case-sensitive: size and Size are different</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>constant</b> is a value that cannot be changed after it is initialized, declared with the <span class=\"mth\">const</span> keyword. Examples: <span class=\"mth\">const double Pi = 3.14159;</span> and <span class=\"mth\">const int DaysInWeek = 7;</span>. You cannot declare a constant without assigning a value: <span class=\"mth\">const int x;</span> produces a compiler error. C# also provides built-in mathematical constants such as <span class=\"mth\">Math.PI</span> and <span class=\"mth\">Math.E</span>.</p>\n  </div>\n  <div class=\"ar\">الـ <b>constant</b> قيمة مينفعش تتغير بعد تهيئتها، وبتتعرّف بكلمة <span class=\"mth\">const</span>. أمثلة: <span class=\"mth\">const double Pi = 3.14159;</span> و<span class=\"mth\">const int DaysInWeek = 7;</span>. ومينفعش تعرّف ثابت من غير ما تدي له قيمة: <span class=\"mth\">const int x;</span> بيدي خطأ في التجميع. وكمان C# فيها ثوابت رياضية جاهزة زي <span class=\"mth\">Math.PI</span> و<span class=\"mth\">Math.E</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A numeric suffix specifies the type of a numeric literal when you need a specific type rather than the default. <span class=\"mth\">float x = 30.5;</span> is a compile-time error because 30.5 is a double by default, while <span class=\"mth\">float x = 30.5f;</span> is valid. Likewise <span class=\"mth\">decimal price = 99.99;</span> is an error and <span class=\"mth\">decimal cost = 99.99m;</span> is valid, because decimal uses a different representation than double.</p>\n  </div>\n  <div class=\"ar\">اللاحقة الرقمية بتحدد نوع القيمة الرقمية لما تحتاج نوع معين بدل الافتراضي. <span class=\"mth\">float x = 30.5;</span> خطأ في التجميع لأن 30.5 افتراضيًا double، بينما <span class=\"mth\">float x = 30.5f;</span> صح. وكذلك <span class=\"mth\">decimal price = 99.99;</span> خطأ و<span class=\"mth\">decimal cost = 99.99m;</span> صح، لأن decimal بيمثل الأرقام بطريقة مختلفة عن double.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة والأخطاء المتوقعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Recap and the errors to expect <span class=\"g\">مراجعة والأخطاء المتوقعة</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.14</span>\n  <span class=\"lead\">خمس أخطاء بتتكرر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap: a program is namespaces, classes, methods and statements; execution starts at Main; a namespace organizes and prevents name clashes; using shortens names; Write stays on the line and WriteLine moves to the next; comments are for humans; literals are written values; a variable needs a type, a name and a value before use; and a constant cannot change.</p>\n  </div>\n  <div class=\"ar\">المراجعة: البرنامج namespaces وكلاسات ودوال وتعليمات؛ والتنفيذ بيبدأ من Main؛ والـ namespace بينظم وبيمنع تعارض الأسماء؛ والـ using بيقصّر الأسماء؛ و Write بتفضل على السطر و WriteLine بتروح لسطر جديد؛ والتعليقات للبني آدم؛ والقيم الحرفية مكتوبة في الكود؛ والمتغير محتاج نوع واسم وقيمة قبل الاستخدام؛ والثابت مينفعش يتغير.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Error you will see</th><th>Why</th><th>Fix</th></tr>\n    <tr><td>missing semicolon</td><td class=\"mono\">statement not terminated</td><td class=\"mono\">add ; at the end</td></tr>\n    <tr><td>Write vs write</td><td class=\"mono\">case-sensitive name</td><td class=\"mono\">match the exact case</td></tr>\n    <tr><td>Use of unassigned local variable</td><td class=\"mono\">variable used before a value</td><td class=\"mono\">assign before use</td></tr>\n    <tr><td>cannot convert double to int</td><td class=\"mono\">type mismatch</td><td class=\"mono\">cast or change the type</td></tr>\n    <tr><td>CS0117 no definition for write</td><td class=\"mono\">wrong member name</td><td class=\"mono\">check the method name</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A namespace is:",
     "qAr": "الـ namespace هو:",
     "opts": [
      "a container used to organize related types such as classes",
      "the start of execution",
      "a type of variable",
      "a compiler error"
     ],
     "optsAr": [
      "حاوية بتنظم الأنواع المترابطة زي الكلاسات",
      "بداية التنفيذ",
      "نوع من المتغيرات",
      "خطأ في الترجمة"
     ],
     "a": 0,
     "why": "Namespaces group related types and prevent name clashes.",
     "whyAr": "الـ namespaces بتجمع الأنواع المترابطة وبتمنع تعارض الأسماء.",
     "sec": "struct"
    },
    {
     "type": "mc",
     "q": "Execution of a C# console program starts at:",
     "qAr": "تنفيذ برنامج C# بيبدأ من:",
     "opts": [
      "the namespace declaration",
      "the Main method",
      "the first Console.WriteLine",
      "the last class"
     ],
     "optsAr": [
      "تعريف الـ namespace",
      "دالة Main",
      "أول Console.WriteLine",
      "آخر كلاس"
     ],
     "a": 1,
     "why": "The slides state that execution starts at Main.",
     "whyAr": "السلايد بتقول إن التنفيذ بيبدأ من Main.",
     "sec": "skeleton"
    },
    {
     "type": "mc",
     "q": "Which order goes from largest to smallest?",
     "qAr": "أي ترتيب من الأكبر للأصغر؟",
     "opts": [
      "statement → method → class → namespace",
      "namespace → class → method → statement",
      "class → namespace → statement → method",
      "method → namespace → class → statement"
     ],
     "optsAr": [
      "تعليمة ← دالة ← كلاس ← namespace",
      "namespace ← كلاس ← دالة ← تعليمة",
      "كلاس ← namespace ← تعليمة ← دالة",
      "دالة ← namespace ← كلاس ← تعليمة"
     ],
     "a": 1,
     "why": "A program contains namespaces, namespaces contain classes, classes contain methods, methods contain statements.",
     "whyAr": "البرنامج فيه namespaces، والـ namespaces فيها كلاسات، والكلاسات فيها دوال، والدوال فيها تعليمات.",
     "sec": "struct"
    },
    {
     "type": "mc",
     "q": "In the faculty analogy, a class corresponds to:",
     "qAr": "في تشبيه الكلية، الكلاس بيقابل:",
     "opts": [
      "a department",
      "a course",
      "a lesson",
      "an instruction"
     ],
     "optsAr": [
      "قسم",
      "مقرر",
      "محاضرة",
      "تعليمة"
     ],
     "a": 1,
     "why": "Faculty → program, department → namespace, course → class, lesson → method.",
     "whyAr": "الكلية ← البرنامج، والقسم ← namespace، والمقرر ← كلاس، والمحاضرة ← دالة.",
     "sec": "struct"
    },
    {
     "type": "mc",
     "q": "Namespaces are used for:",
     "qAr": "الـ namespaces بتستخدم عشان:",
     "opts": [
      "organization and preventing name conflicts",
      "speeding up the program",
      "declaring variables",
      "printing output"
     ],
     "optsAr": [
      "التنظيم ومنع تعارض الأسماء",
      "تسريع البرنامج",
      "تعريف المتغيرات",
      "طباعة الخرج"
     ],
     "a": 0,
     "why": "The two main uses named in the slides.",
     "whyAr": "الاستخدامين الأساسيين المذكورين في السلايد.",
     "sec": "ns"
    },
    {
     "type": "mc",
     "q": "School.Person and Hospital.Person show that:",
     "qAr": "School.Person و Hospital.Person بيوضحوا إن:",
     "opts": [
      "two classes can share a name in different namespaces",
      "names must be unique in the whole program",
      "namespaces cannot be nested",
      "Person is a keyword"
     ],
     "optsAr": [
      "كلاسين يقدروا يشتركوا في نفس الاسم في namespaces مختلفة",
      "الأسماء لازم تكون فريدة في البرنامج كله",
      "الـ namespaces مينفعش تتحط جوه بعضها",
      "Person كلمة محجوزة"
     ],
     "a": 0,
     "why": "Same name, different namespace, no conflict.",
     "whyAr": "نفس الاسم، namespace مختلف، مفيش تعارض.",
     "sec": "ns"
    },
    {
     "type": "mc",
     "q": "Which namespace contains Console?",
     "qAr": "أنهي namespace فيه Console؟",
     "opts": [
      "System.IO",
      "System",
      "System.Net",
      "System.Drawing"
     ],
     "optsAr": [
      "System.IO",
      "System",
      "System.Net",
      "System.Drawing"
     ],
     "a": 1,
     "why": "System holds Console, Math and DateTime.",
     "whyAr": "System فيه Console و Math و DateTime.",
     "sec": "ns"
    },
    {
     "type": "mc",
     "q": "The using directive:",
     "qAr": "التوجيه using:",
     "opts": [
      "adds new methods to the program",
      "lets you use types without writing the full namespace each time",
      "starts the program",
      "declares a variable"
     ],
     "optsAr": [
      "بيضيف دوال جديدة للبرنامج",
      "بيخليك تستخدم الأنواع من غير ما تكتب الـ namespace الكامل كل مرة",
      "بيبدأ البرنامج",
      "بيعرف متغير"
     ],
     "a": 1,
     "why": "Without it you must write System.Console.WriteLine.",
     "whyAr": "من غيره لازم تكتب System.Console.WriteLine.",
     "sec": "using"
    },
    {
     "type": "mc",
     "q": "Console.Write(\"A\") followed by Console.WriteLine(\"B\") then Console.Write(\"C\") prints:",
     "qAr": "Console.Write(\"A\") وبعدها Console.WriteLine(\"B\") وبعدها Console.Write(\"C\") بتطبع:",
     "opts": [
      "A B C each on its own line",
      "AB on the first line, then C on the next",
      "A on one line, B and C on the next",
      "ABC on one line"
     ],
     "optsAr": [
      "A B C كل واحد في سطر",
      "AB في سطر، وبعدها C في السطر التالي",
      "A في سطر، و B و C في اللي بعده",
      "ABC في سطر واحد"
     ],
     "a": 1,
     "why": "Write stays on the line, WriteLine moves to a new line.",
     "whyAr": "Write بتفضل على السطر، و WriteLine بتروح لسطر جديد.",
     "sec": "writeline"
    },
    {
     "type": "mc",
     "q": "Console.WriteLine(\"Hello \\nWorld\"); is equivalent to:",
     "qAr": "Console.WriteLine(\"Hello \\nWorld\"); بتساوي:",
     "opts": [
      "two Write calls",
      "two WriteLine calls, one with Hello and one with World",
      "one Write call",
      "a compiler error"
     ],
     "optsAr": [
      "استدعاءين Write",
      "استدعاءين WriteLine، واحد Hello وواحد World",
      "استدعاء Write واحد",
      "خطأ في الترجمة"
     ],
     "a": 1,
     "why": "The slides show this equivalence explicitly.",
     "whyAr": "السلايد بتوضح التكافؤ ده صريح.",
     "sec": "writeline"
    },
    {
     "type": "mc",
     "q": "A single-line comment starts with:",
     "qAr": "التعليق على سطر واحد بيبدأ بـ:",
     "opts": [
      "/*",
      "//",
      "#",
      "--"
     ],
     "optsAr": [
      "/*",
      "//",
      "#",
      "--"
     ],
     "a": 1,
     "why": "Multi-line comments use /* and */.",
     "whyAr": "التعليق المتعدد بيستخدم /* و */.",
     "sec": "comments"
    },
    {
     "type": "mc",
     "q": "Comments are:",
     "qAr": "التعليقات:",
     "opts": [
      "executed by the program",
      "ignored by the compiler",
      "printed to the screen",
      "stored in variables"
     ],
     "optsAr": [
      "بتتنفذ في البرنامج",
      "بيتجاهلها المترجم",
      "بتتطبع على الشاشة",
      "بتتخزن في متغيرات"
     ],
     "a": 1,
     "why": "They are notes for humans, and can disable code while testing.",
     "whyAr": "هي ملاحظات للبني آدم، وممكن تعطّل كود وقت التجربة.",
     "sec": "comments"
    },
    {
     "type": "mc",
     "q": "5.2E-3 equals:",
     "qAr": "5.2E-3 بتساوي:",
     "opts": [
      "5200",
      "0.0052",
      "5.23",
      "0.52"
     ],
     "optsAr": [
      "٥٢٠٠",
      "٠.٠٠٥٢",
      "٥.٢٣",
      "٠.٥٢"
     ],
     "a": 1,
     "why": "5.2 × 10⁻³ = 0.0052.",
     "whyAr": "٥.٢ × ١٠ أس سالب ٣ = ٠.٠٠٥٢.",
     "sec": "literals"
    },
    {
     "type": "mc",
     "q": "Which statement is a compile-time error?",
     "qAr": "أي تعليمة فيها خطأ وقت التجميع؟",
     "opts": [
      "int age = 25;",
      "int price = 19.99;",
      "int price = (int)19.99;",
      "double salary = 2500.50;"
     ],
     "optsAr": [
      "int age = 25;",
      "int price = 19.99;",
      "int price = (int)19.99;",
      "double salary = 2500.50;"
     ],
     "a": 1,
     "why": "19.99 is a double literal and cannot be implicitly converted to int.",
     "whyAr": "١٩.٩٩ قيمة double ومينفعش تتحول ضمنيًا لـ int.",
     "secs": [
      "types_assign",
      "literals"
     ]
    },
    {
     "type": "mc",
     "q": "int price = (int)19.99; stores:",
     "qAr": "int price = (int)19.99; بتخزّن:",
     "opts": [
      "20",
      "19",
      "19.99",
      "a compile error"
     ],
     "optsAr": [
      "٢٠",
      "١٩",
      "١٩.٩٩",
      "خطأ في الترجمة"
     ],
     "a": 1,
     "why": "The cast discards the fractional part; it does not round.",
     "whyAr": "الـ cast بيشيل الجزء الكسري؛ مش بيقرّب.",
     "sec": "types_assign"
    },
    {
     "type": "mc",
     "q": "char letter = \"A\"; is wrong because:",
     "qAr": "char letter = \"A\"; غلط لأن:",
     "opts": [
      "char needs single quotes",
      "char needs double quotes",
      "A is a keyword",
      "char cannot hold letters"
     ],
     "optsAr": [
      "الـ char محتاج علامة تنصيص مفردة",
      "الـ char محتاج علامة تنصيص مزدوجة",
      "A كلمة محجوزة",
      "الـ char مش بياخد حروف"
     ],
     "a": 0,
     "why": "Double quotes make a string, single quotes make a char.",
     "whyAr": "التنصيص المزدوج بيعمل string، والمفرد بيعمل char.",
     "sec": "types_assign"
    },
    {
     "type": "mc",
     "q": "Using a variable before assigning a value gives:",
     "qAr": "استخدام متغير قبل إعطائه قيمة بيدي:",
     "opts": [
      "0",
      "Use of unassigned local variable",
      "null",
      "no error"
     ],
     "optsAr": [
      "صفر",
      "Use of unassigned local variable",
      "null",
      "مفيش خطأ"
     ],
     "a": 1,
     "why": "A variable must be assigned a value before it is used.",
     "whyAr": "المتغير لازم يتعطى قيمة قبل استخدامه.",
     "secs": [
      "vars",
      "idents"
     ]
    },
    {
     "type": "mc",
     "q": "int x = 5, y, z = 50; declares:",
     "qAr": "int x = 5, y, z = 50; بتعرّف:",
     "opts": [
      "one variable",
      "three int variables, two of them initialized",
      "three variables of different types",
      "a compile error"
     ],
     "optsAr": [
      "متغير واحد",
      "تلات متغيرات int، اتنين منهم بقيمة ابتدائية",
      "تلات متغيرات بأنواع مختلفة",
      "خطأ في الترجمة"
     ],
     "a": 1,
     "why": "Comma-separated list of the same type, with optional initial values.",
     "whyAr": "قائمة بفواصل من نفس النوع، مع قيم ابتدائية اختيارية.",
     "sec": "vars"
    },
    {
     "type": "mc",
     "q": "Which variable name is invalid?",
     "qAr": "أي اسم متغير غير صالح؟",
     "opts": [
      "my_name",
      "_total",
      "totalPrice",
      "2total"
     ],
     "optsAr": [
      "my_name",
      "_total",
      "totalPrice",
      "2total"
     ],
     "a": 3,
     "why": "A name must begin with a letter or an underscore, not a digit.",
     "whyAr": "الاسم لازم يبدأ بحرف أو شرطة سفلية، مش رقم.",
     "sec": "idents"
    },
    {
     "type": "mc",
     "q": "const int x; is:",
     "qAr": "const int x; هي:",
     "opts": [
      "valid and equals 0",
      "a compiler error, a constant needs a value",
      "valid and equals null",
      "a warning only"
     ],
     "optsAr": [
      "صحيحة وتساوي صفر",
      "خطأ في الترجمة، الثابت محتاج قيمة",
      "صحيحة وتساوي null",
      "تحذير بس"
     ],
     "a": 1,
     "why": "You cannot declare a constant without assigning a value.",
     "whyAr": "مينفعش تعرّف ثابت من غير ما تدي له قيمة.",
     "sec": "idents"
    },
    {
     "type": "mc",
     "q": "float x = 30.5; fails because:",
     "qAr": "float x = 30.5; بيفشل لأن:",
     "opts": [
      "30.5 is a double by default",
      "float cannot hold decimals",
      "30.5 is too large",
      "float needs a cast"
     ],
     "optsAr": [
      "٣٠.٥ قيمتها double افتراضيًا",
      "الـ float مش بياخد كسور",
      "٣٠.٥ كبيرة جدًا",
      "الـ float محتاج cast"
     ],
     "a": 0,
     "why": "The f suffix makes it a float literal: 30.5f.",
     "whyAr": "اللاحقة f بتخليها قيمة float: 30.5f.",
     "sec": "idents"
    },
    {
     "type": "mc",
     "q": "Math.Max(10, 20) returns:",
     "qAr": "Math.Max(10, 20) بترجّع:",
     "opts": [
      "10",
      "20",
      "30",
      "200"
     ],
     "optsAr": [
      "١٠",
      "٢٠",
      "٣٠",
      "٢٠٠"
     ],
     "a": 1,
     "why": "Max returns the larger value.",
     "whyAr": "Max بترجّع القيمة الأكبر.",
     "secs": [
      "idents",
      "types_assign"
     ]
    }
   ]
  }
 ]
};
  var i = -1;
  (window.STUDY.subjects || []).forEach(function (s, k) { if (s.id === 'programming') i = k; });
  if (i >= 0) window.STUDY.subjects[i] = SUBJ;
  else window.STUDY.subjects.push(SUBJ);
})();
