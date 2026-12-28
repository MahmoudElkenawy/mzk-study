/* data/computing.js — محتوى مادة مقدمة الحاسبات */
window.STUDY = window.STUDY || { subjects: [] };
(function () {
  var SUBJ = {
 "id": "programming",
 "name": "البرمجة",
 "en": "Programming (C#)",
 "short": "البرمجة",
 "ready": true,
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
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Write and WriteLine <span class=\"g\">الفرق بين Write و WriteLine</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.8</span>\n  <span class=\"lead\">سطر جديد ولا لأ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Both <span class=\"mth\">Write</span> and <span class=\"mth\">WriteLine</span> are methods in the Console class that output something to the console. <span class=\"mth\">Console.Write</span> prints and stays on the same line. <span class=\"mth\">Console.WriteLine</span> prints, then moves to a new line. And <span class=\"mth\">\"\\n\"</span> also starts a new line inside a string.</p>\n  </div>\n  <div class=\"ar\">الاتنين <span class=\"mth\">Write</span> و<span class=\"mth\">WriteLine</span> دوال في كلاس Console بتبعت حاجة للكونسول. و<span class=\"mth\">Console.Write</span> بتطبع وتفضل على نفس السطر. و<span class=\"mth\">Console.WriteLine</span> بتطبع وبعدها تروح لسطر جديد. و<span class=\"mth\">\"\\n\"</span> كمان بتبدأ سطر جديد جوه النص.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.Write(<span class=\"nu\">1</span>);        <span class=\"cm\">// line 9</span>\nConsole.WriteLine(<span class=\"nu\">2</span>);    <span class=\"cm\">// line 10</span>\nConsole.WriteLine(<span class=\"nu\">3</span>);    <span class=\"cm\">// line 11</span>\nConsole.Write(<span class=\"nu\">4</span>);        <span class=\"cm\">// line 12</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>12\n3\n4</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides make the same point with two calls, but they are not the same: <span class=\"mth\">Console.WriteLine(\"Hello\"); Console.WriteLine(\"World\");</span> is <b>not</b> the same as <span class=\"mth\">Console.WriteLine(\"Hello \nWorld\");</span>. The two calls print Hello and World on two lines with no trailing space; the single call prints Hello, then a space, then a line break, then World, and ends with one line break.</p>\n  </div>\n  <div class=\"ar\">السلايد بتوضح نفس النقطة باستدعاءين، بس مش نفس الحاجة: <span class=\"mth\">Console.WriteLine(\"Hello\"); Console.WriteLine(\"World\");</span> مش زي <span class=\"mth\">Console.WriteLine(\"Hello \nWorld\");</span>. الاستدعاءين بيطبعوا Hello وWorld على سطرين من غير مسافة، لكن الاستدعاء الواحد بيطبع Hello وبعده مسافة وبعدها سطر جديد وبعدها World وينتهي بسطر جديد.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>Statement</th><th>Screen after it</th><th>Effect</th></tr>\n    <tr><td>9</td><td class=\"mono\">Write(1)</td><td class=\"mono\">1</td><td class=\"mono\">stays on the line</td></tr>\n    <tr><td>10</td><td class=\"mono\">WriteLine(2)</td><td class=\"mono\">1 2 then newline</td><td class=\"mono\">moves to a new line</td></tr>\n    <tr><td>11</td><td class=\"mono\">WriteLine(3)</td><td class=\"mono\">3 on a new line</td><td class=\"mono\">moves again</td></tr>\n    <tr><td>12</td><td class=\"mono\">Write(4)</td><td class=\"mono\">4 on a new line</td><td class=\"mono\">no newline at the end</td></tr>\n    </table></div>\n</div>"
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
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Variables: why, what, how <span class=\"g\">المتغيرات: ليه وإيه وإزاي</span></h2>\n  <span class=\"en2\">Lecture 2 · 2.11</span>\n  <span class=\"lead\">مكان في الذاكرة بيتغير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Without a variable you would write the name three times: <span class=\"mth\">Console.WriteLine(\"Hello Ahmed\");</span>, then <span class=\"mth\">Console.WriteLine(\"Welcome Ahmed\");</span>, then <span class=\"mth\">Console.WriteLine(\"Goodbye Ahmed\");</span>. If the name changes you must change it everywhere. With a variable you store the value once and reuse it: <span class=\"mth\">string name = \"Ahmed\";</span> and then <span class=\"mth\">Console.WriteLine(\"Hello \" + name);</span>. Variables help us store, reuse and change data easily.</p>\n  </div>\n  <div class=\"ar\">من غير متغير كنت هتكتب الاسم تلات مرات: <span class=\"mth\">Console.WriteLine(\"Hello Ahmed\");</span> وبعدها <span class=\"mth\">Console.WriteLine(\"Welcome Ahmed\");</span> وبعدها <span class=\"mth\">Console.WriteLine(\"Goodbye Ahmed\");</span>. ولو الاسم اتغيّر لازم تغيّره في كل مكان. وبالمتغير بتخزّن القيمة مرة وتستخدمها كتير: <span class=\"mth\">string name = \"Ahmed\";</span> وبعدها <span class=\"mth\">Console.WriteLine(\"Hello \" + name);</span>. والمتغيرات بتساعدنا نخزّن ونعيد استخدام ونغيّر البيانات بسهولة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Variables represent memory locations that hold values, these values may be changed in the program, and the variable name is an <b>identifier</b>. To declare a variable you must specify a type and a name, and <b>a variable must be assigned a value before it is used</b>, otherwise you get the error \"Use of unassigned local variable\".</p>\n  </div>\n  <div class=\"ar\">المتغيرات بتمثل أماكن في الذاكرة بتحمل قيم، والقيم دي ممكن تتغيّر في البرنامج، واسم المتغير هو <b>identifier</b>. ولتعريف متغير لازم تحدد نوع واسم، و<b>المتغير لازم يتعطى قيمة قبل استخدامه</b>، وإلا بيطلع خطأ «Use of unassigned local variable».</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x;          <span class=\"cm\">// declared, no value</span>\nx = <span class=\"nu\">5</span>;          <span class=\"cm\">// assigned</span>\nConsole.WriteLine(x);\n\n<span class=\"kw\">int</span> y = <span class=\"nu\">5</span>;      <span class=\"cm\">// declared + initialized</span>\ny = <span class=\"nu\">9</span>;          <span class=\"cm\">// overwritten</span>\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5\n9</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>x</th><th>y</th><th>Screen</th></tr>\n    \n    <tr><td>int x;</td><td class=\"mono\">unassigned</td><td class=\"mono\">—</td><td class=\"mono\"></td></tr>\n    <tr><td>x = 5;</td><td class=\"mono\">5</td><td class=\"mono\">—</td><td class=\"mono\"></td></tr>\n    <tr><td>WriteLine(x)</td><td class=\"mono\">5</td><td class=\"mono\">—</td><td class=\"mono\">5</td></tr>\n    <tr><td>int y = 5;</td><td class=\"mono\">5</td><td class=\"mono\">5</td><td class=\"mono\">5</td></tr>\n    <tr><td>y = 9;</td><td class=\"mono\">5</td><td class=\"mono\">9</td><td class=\"mono\">5</td></tr>\n    <tr><td>WriteLine(y)</td><td class=\"mono\">5</td><td class=\"mono\">9</td><td class=\"mono\">5<br>9</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Assigning a new value to an existing variable overwrites the previous value. If line <span class=\"mth\">x = 5;</span> is commented out, the program does not print 0, it does not compile at all.</p>\n  </div>\n  <div class=\"ar\">إسناد قيمة جديدة لمتغير موجود بيمسح القيمة القديمة. ولو سطر <span class=\"mth\">x = 5;</span> اتحوّل لتعليق، البرنامج مش هيطبع صفر، هو مش هيجمّع من الأصل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To declare more than one variable of the same type, use a comma separated list: <span class=\"mth\">int x, y, z;</span> declares three int variables, and <span class=\"mth\">int x = 5, y, z = 50;</span> gives some of them initial values.</p>\n  </div>\n  <div class=\"ar\">لتعريف أكتر من متغير من نفس النوع، استخدم قائمة بفواصل: <span class=\"mth\">int x, y, z;</span> بتعرّف تلات متغيرات int، و<span class=\"mth\">int x = 5, y, z = 50;</span> بتدي بعضهم قيم ابتدائية.</div>\n</div>"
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
  },
  {
   "n": 3,
   "id": "l3",
   "title": "أنواع البيانات",
   "en": "Data Types · Numbers, Text, Conversion",
   "kicker": "المحاضرة ٣ · CS101 · PROGRAMMING",
   "h1": "أنواع البيانات: الأعداد والنصوص والتحويل بينها",
   "sub": "ليه فيه أنواع، والأعداد بأنواعها، والطفو والـ decimal، والحرف والنص، وأنواع القيمة والمرجع، والتحويل الضمني والصريح، وإدخال المستخدم.",
   "sections": [
    {
     "id": "why",
     "title": "ليه فيه أنواع بيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Why data types exist <span class=\"g\">ليه فيه أنواع بيانات</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.1</span>\n  <span class=\"lead\">النوع بيحدد الذاكرة والعمليات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A program performs operations to solve problems, and to do that it works with data: a calculator processes numbers, a student management system processes names and grades, a banking application processes account balances. Those are different kinds of information: \"Muhammad\" is text, 20 is a whole number, 85.5 has a fractional part, and true is a logical value. Different kinds of data require different representations and support different operations.</p>\n  </div>\n  <div class=\"ar\">البرنامج بينفّذ عمليات لحل مشاكل، وعشان يعمل كده بيشتغل على بيانات: الآلة الحاسبة بتعالج أرقام، ونظام إدارة الطلبة بيعالج أسماء ودرجات، وتطبيق بنك بيعالج أرصدة. ودي أنواع مختلفة من المعلومات: «محمد» نص، و٢٠ عدد صحيح، و٨٥.٥ فيه جزء كسري، و true قيمة منطقية. والأنواع المختلفة محتاجة تمثيل مختلف وبتدعم عمليات مختلفة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>data type</b> defines the kind of value a variable can store, the operations that can be performed on it, and the size of memory it requires. Choosing the correct type helps in two ways: it <b>prevents errors</b>, because the type decides which operations are allowed (<span class=\"mth\">20 - 2</span> works but <span class=\"mth\">\"Muhammad\" - 2</span> does not compile), and it <b>saves memory</b>, because <span class=\"mth\">bool</span> uses 1 byte while <span class=\"mth\">int</span> uses 4.</p>\n  </div>\n  <div class=\"ar\"><b>نوع البيانات</b> بيحدد نوع القيمة اللي المتغير يقدر يخزّنها، والعمليات المسموح بها، وحجم الذاكرة المطلوب. واختيار النوع الصح بيساعد في حاجتين: <b>بيمنع الأخطاء</b> لأن النوع بيحدد العمليات المسموحة (<span class=\"mth\">20 - 2</span> شغالة لكن <span class=\"mth\">\"Muhammad\" - 2</span> مش بتتجمّع)، و<b>بيوفّر ذاكرة</b> لأن <span class=\"mth\">bool</span> بياخد بايت و<span class=\"mth\">int</span> بياخد ٤.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>C# provides built-in types in five families: Boolean (true, false), Integer (10, -25, 100), Floating-point (3.14, 85.5), Character (A, B) and String (\"Hello\", \"Muhammad\").</p>\n  </div>\n  <div class=\"ar\">C# فيها أنواع جاهزة في خمس عائلات: منطقي (true و false)، وصحيح (١٠ و -٢٥ و ١٠٠)، وعشري (٣.١٤ و ٨٥.٥)، وحرف (A و B)، ونص (\"Hello\" و \"Muhammad\").</div>\n</div>"
    },
    {
     "id": "bool",
     "title": "المتغيرات المنطقية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Boolean variables <span class=\"g\">المتغيرات المنطقية</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.2</span>\n  <span class=\"lead\">قيمتين بس، وبايت واحد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A Boolean variable can hold one of two values, <span class=\"mth\">true</span> or <span class=\"mth\">false</span>, and its size is <b>1 byte</b>. The slides create two Boolean variables, one with the C# keyword <span class=\"mth\">bool</span> and one with the .NET name <span class=\"mth\">Boolean</span>: the two are the same type.</p>\n  </div>\n  <div class=\"ar\">المتغير المنطقي بياخد واحدة من قيمتين، <span class=\"mth\">true</span> أو <span class=\"mth\">false</span>، وحجمه <b>بايت واحد</b>. والسلايد بتعمل متغيرين منطقيين، واحد بكلمة C# وهي <span class=\"mth\">bool</span> وواحد باسم .NET وهو <span class=\"mth\">Boolean</span>: الاتنين نفس النوع.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">bool</span> x = <span class=\"kw\">true</span>;\nBoolean y = <span class=\"kw\">false</span>;\nConsole.WriteLine(x);\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>True\nFalse</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice the case again: you write <span class=\"mth\">true</span> and the screen shows <span class=\"mth\">True</span>.</p>\n  </div>\n  <div class=\"ar\">لاحظ الحالة تاني: بتكتب <span class=\"mth\">true</span> والشاشة بتطلع <span class=\"mth\">True</span>.</div>\n</div>"
    },
    {
     "id": "ints",
     "title": "الأعداد الصحيحة وبت الإشارة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Integer types and the sign bit <span class=\"g\">أنواع الأعداد الصحيحة وبت الإشارة</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.3</span>\n  <span class=\"lead\">أول بت من الشمال للإشارة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An integer value is a whole number without a fraction; it can be positive, zero or negative. C# provides several integer types of different sizes. In each type the <b>In the signed types (sbyte, short, int, long) the leftmost bit is the sign; the unsigned types (byte, ushort, uint, ulong) have no sign bit and use every bit for the value.</b> (+, −) and the rest of the bits for the value.</p>\n  </div>\n  <div class=\"ar\">العدد الصحيح عدد كامل بدون كسر، وممكن يكون موجب أو صفر أو سالب. وC# فيها أنواع صحيحة كتير بأحجام مختلفة. وفي كل نوع <b>أول بت من الشمال للإشارة</b> (موجب/سالب) والباقي للقيمة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Bytes</th><th>Range</th></tr>\n    <tr><td><b>sbyte</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.SByte · 8-bit signed</span></td><td class=\"mono\">1</td><td class=\"mono\">−128 to 127</td></tr>\n    <tr><td><b>byte</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Byte · 8-bit unsigned</span></td><td class=\"mono\">1</td><td class=\"mono\">0 to 255</td></tr>\n    <tr><td><b>short</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Int16 · 16-bit signed</span></td><td class=\"mono\">2</td><td class=\"mono\">−32,768 to 32,767</td></tr>\n    <tr><td><b>ushort</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.UInt16 · 16-bit unsigned</span></td><td class=\"mono\">2</td><td class=\"mono\">0 to 65,535</td></tr>\n    <tr><td><b>int</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Int32 · 32-bit signed</span></td><td class=\"mono\">4</td><td class=\"mono\">−2,147,483,648 to 2,147,483,647</td></tr>\n    <tr><td><b>uint</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.UInt32 · 32-bit unsigned</span></td><td class=\"mono\">4</td><td class=\"mono\">0 to 4,294,967,295</td></tr>\n    <tr><td><b>long</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Int64 · 64-bit signed</span></td><td class=\"mono\">8</td><td class=\"mono\">about ±9.22 × 10¹⁸</td></tr>\n    <tr><td><b>ulong</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.UInt64 · 64-bit unsigned</span></td><td class=\"mono\">8</td><td class=\"mono\">0 to about 1.84 × 10¹⁹</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The smallest signed integer is <span class=\"mth\">sbyte</span>: one byte, one bit for the sign (0 for positive, 1 for negative) and the remaining seven bits for the value.</p>\n  </div>\n  <div class=\"ar\">أصغر عدد صحيح بإشارة هو <span class=\"mth\">sbyte</span>: بايت واحد، بت للإشارة (٠ موجب و١ سالب) والسبعة الباقية للقيمة.</div>\n</div>"
    },
    {
     "id": "unsigned",
     "title": "الأنواع بدون إشارة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Unsigned types, same bits two meanings <span class=\"g\">الأنواع بدون إشارة، نفس البتات بمعنيين</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.4</span>\n  <span class=\"lead\">البت نفسه، القراءة مختلفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>C# provides types that can only hold non-negative integer values, zero and positive numbers. These types cannot store negative numbers because they have no sign bit.</p>\n  </div>\n  <div class=\"ar\">C# فيها أنواع بتاخد أعداد غير سالبة بس، يعني صفر والأعداد الموجبة. والأنواع دي مش بتخزّن أعداد سالبة لأن مفيش عندها بت إشارة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The same eight bits read two ways: <span class=\"mth\">10001000</span> read as an unsigned <span class=\"mth\">byte</span> is <b>136</b>, and read as a signed <span class=\"mth\">sbyte</span> is <b>−120</b>, because in a signed type the leftmost bit has a negative weight of −128 and the other seven bits keep their positive weights.</p>\n  </div>\n  <div class=\"ar\">نفس التمانية بتتقرا بطريقتين: <span class=\"mth\">10001000</span> لو قريتها كـ <span class=\"mth\">byte</span> بدون إشارة تبقى <b>١٣٦</b>، ولو قريتها كـ <span class=\"mth\">sbyte</span> بإشارة تبقى <b>−١٢٠</b>، لأن في النوع بإشارة البت الشمال وزنه سالب (−١٢٨) والسبعة الباقية بأوزانها الموجبة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Bits</th><th>Read as</th><th>Value</th></tr>\n    <tr><td>10001000</td><td class=\"mono\">byte (unsigned)</td><td class=\"mono\">136</td></tr>\n    <tr><td>10001000</td><td class=\"mono\">sbyte (signed)</td><td class=\"mono\">-120</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "overflow",
     "title": "تجاوز سعة العدد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Integer overflow <span class=\"g\">تجاوز سعة العدد</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.5</span>\n  <span class=\"lead\">لما الناتج يخرج بره المدى.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>integer overflow</b> occurs when an arithmetic operation attempts to create a numeric value that is outside the range that can be represented with a given number of bits, either higher than the maximum or lower than the minimum value.</p>\n  </div>\n  <div class=\"ar\"><b>تجاوز السعة</b> بيحصل لما عملية حسابية تحاول تعمل قيمة بره المدى اللي ممكن تمثيله بعدد معين من البتات، سواء أعلى من الحد الأقصى أو أقل من الحد الأدنى.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">uint</span> x = <span class=\"nu\">4294967295</span>;   <span class=\"cm\">// uint.MaxValue</span>\n<span class=\"kw\">uint</span> y = x + <span class=\"nu\">1</span>;\nConsole.WriteLine(x);\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>4294967295\n0</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">uint.MaxValue</span> is a predefined constant provided by the .NET <span class=\"mth\">System.UInt32</span> type, and it equals 2³² − 1. Adding one has nowhere to go, so it wraps around to zero instead of reporting an error.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">uint.MaxValue</span> ثابت جاهز بيوفره نوع <span class=\"mth\">System.UInt32</span> في .NET، وبيساوي ٢ أس ٣٢ ناقص واحد. وزيادة واحد مفيش مكان تروح فيه، فبتلف لصفر بدل ما تدّي خطأ.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>x</th><th>What happens</th></tr>\n    <tr><td>uint x = 4294967295</td><td class=\"mono\">4294967295</td><td class=\"mono\">the maximum value</td></tr>\n    <tr><td>uint y = x + 1</td><td class=\"mono\">4294967295</td><td class=\"mono\">still the max</td></tr>\n    <tr><td>WriteLine(x)</td><td class=\"mono\">4294967295</td><td class=\"mono\">prints 4294967295</td></tr>\n    <tr><td>WriteLine(y)</td><td class=\"mono\">4294967295</td><td class=\"mono\">prints 0, wrapped</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "floats",
     "title": "الأعداد العشرية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Floating-point and decimal <span class=\"g\">الأعداد العشرية</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.6</span>\n  <span class=\"lead\">ثلاث درجات دقة.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Bytes</th><th>Range</th></tr>\n    <tr><td><b>float</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Single · single precision</span></td><td class=\"mono\">4</td><td class=\"mono\">±1.5 × 10⁻⁴⁵ to ±3.4 × 10³⁸</td></tr>\n    <tr><td><b>double</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Double · double precision</span></td><td class=\"mono\">8</td><td class=\"mono\">±5.0 × 10⁻³²⁴ to ±1.7 × 10³⁰⁸</td></tr>\n    <tr><td><b>decimal</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Decimal · high precision decimal</span></td><td class=\"mono\">16</td><td class=\"mono\">±1.0 × 10⁻²⁸ to ±7.9 × 10²⁸</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The three differ in how much precision they keep, not just in how large a number they can hold. <span class=\"mth\">decimal</span> uses a different representation than <span class=\"mth\">double</span>, which is why money is stored in decimal and not in double.</p>\n  </div>\n  <div class=\"ar\">التلاتة بيختلفوا في مقدار الدقة اللي بيحفظوها، مش بس في حجم الرقم اللي بياخدوه. و<span class=\"mth\">decimal</span> بيمثل الأرقام بطريقة مختلفة عن <span class=\"mth\">double</span>، وعشان كده الفلوس بتتخزن في decimal مش في double.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">double</span> d = <span class=\"nu\">0.1</span> + <span class=\"nu\">0.2</span>;\n<span class=\"kw\">decimal</span> m = <span class=\"nu\">0.1m</span> + <span class=\"nu\">0.2m</span>;\nConsole.WriteLine(d);\nConsole.WriteLine(m);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0.30000000000000004\n0.3</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That is the whole reason the decimal type exists, and it is also why the <span class=\"mth\">m</span> suffix appears in the second line: without it the literal is a double.</p>\n  </div>\n  <div class=\"ar\">ده السبب كله وراء وجود نوع decimal، وهو كمان سبب وجود اللاحقة <span class=\"mth\">m</span> في السطر التاني: من غيرها القيمة بتبقى double.</div>\n</div>"
    },
    {
     "id": "text",
     "title": "الحرف والنص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>char and string <span class=\"g\">الحرف والنص</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.7</span>\n  <span class=\"lead\">علامة واحدة ولا كلمة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <span class=\"mth\">char</span> holds a single Unicode character in single quotes, and a <span class=\"mth\">string</span> holds text in double quotes. The two are not interchangeable: <span class=\"mth\">'A'</span> is a char and <span class=\"mth\">\"A\"</span> is a string.</p>\n  </div>\n  <div class=\"ar\">الـ <span class=\"mth\">char</span> بياخد حرف يونيكود واحد بين علامتي تنصيص مفردة، والـ <span class=\"mth\">string</span> بياخد نص بين علامتي تنصيص مزدوجة. والاتنين مش بدائل لبعض: <span class=\"mth\">'A'</span> حرف و<span class=\"mth\">\"A\"</span> نص.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">char</span> grade = <span class=\"st\">'A'</span>;\n<span class=\"kw\">string</span> name = <span class=\"st\">\"Muhammad\"</span>;\nConsole.WriteLine(grade);\nConsole.WriteLine(name);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>A\nMuhammad</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A char uses 2 bytes (Unicode, U+0000 to U+FFFF), so it can hold Arabic letters as well as English ones.</p>\n  </div>\n  <div class=\"ar\">الـ char بياخد ٢ بايت (يونيكود من U+0000 لـ U+FFFF)، فيقدر يشيل حروف عربية زي الإنجليزية.</div>\n</div>"
    },
    {
     "id": "valueref",
     "title": "أنواع القيمة وأنواع المرجع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Value types and reference types <span class=\"g\">أنواع القيمة وأنواع المرجع</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.8</span>\n  <span class=\"lead\">الستاك والهيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Memory has two areas: the <b>stack</b> holds local variables and method calls, and the <b>heap</b> holds objects and their fields. A <b>value type</b> (<span class=\"mth\">int</span>, <span class=\"mth\">double</span>, <span class=\"mth\">bool</span>, <span class=\"mth\">struct</span>) keeps the actual value in the variable, is stored in the stack, and copying it creates an independent copy. A <b>reference type</b> (<span class=\"mth\">string</span>, classes, arrays) keeps only an address in the stack, stores the real data in the heap, and copying copies the address, so both variables point to the same object.</p>\n  </div>\n  <div class=\"ar\">الذاكرة فيها منطقتين: <b>الستاك</b> فيه المتغيرات المحلية واستدعاءات الدوال، و<b>الهيب</b> فيه الكائنات وحقولها. و<b>نوع القيمة</b> (<span class=\"mth\">int</span> و<span class=\"mth\">double</span> و<span class=\"mth\">bool</span> و<span class=\"mth\">struct</span>) بيحتفظ بالقيمة نفسها في المتغير، وبيتخزن في الستاك، ونسخه بيعمل نسخة مستقلة. و<b>نوع المرجع</b> (<span class=\"mth\">string</span> والكلاسات والمصفوفات) بيحتفظ بعنوان بس في الستاك، والبيانات الحقيقية في الهيب، ونسخه بينسخ العنوان، فالمتغيرين بيشيروا لنفس الكائن.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> a = <span class=\"nu\">5</span>;\n<span class=\"kw\">int</span> b = a;\nb = <span class=\"nu\">9</span>;\nConsole.WriteLine(a);\n\n<span class=\"kw\">string</span> s1 = <span class=\"st\">\"Ali\"</span>;\n<span class=\"kw\">string</span> s2 = s1;\ns2 = <span class=\"st\">\"Omar\"</span>;\nConsole.WriteLine(s1);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5\nAli</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>a / s1</th><th>b / s2</th></tr>\n    <tr><td>int a = 5</td><td class=\"mono\">a = 5</td><td class=\"mono\">b = —</td></tr>\n    <tr><td>int b = a</td><td class=\"mono\">a = 5</td><td class=\"mono\">b = 5 (independent copy)</td></tr>\n    <tr><td>b = 9</td><td class=\"mono\">a = 5</td><td class=\"mono\">b = 9</td></tr>\n    <tr><td>string s1 = \"Ali\"</td><td class=\"mono\">s1 → heap \"Ali\"</td><td class=\"mono\">s2 = —</td></tr>\n    <tr><td>s2 = s1</td><td class=\"mono\">s1 → \"Ali\"</td><td class=\"mono\">s2 → same \"Ali\"</td></tr>\n    <tr><td>s2 = \"Omar\"</td><td class=\"mono\">s1 → \"Ali\"</td><td class=\"mono\">s2 → \"Omar\"</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides add an honest warning: the addresses are made up for teaching, real addresses are not visible in C#, and the runtime may reuse identical string literals (string interning), so \"Ali\" written twice in code can end up as one object.</p>\n  </div>\n  <div class=\"ar\">السلايد بتضيف تحذير أمين: العناوين معمولة للتعليم، والعناوين الحقيقية مش ظاهرة في C#، والـ runtime ممكن يعيد استخدام نفس النصوص الحرفية (string interning)، فـ \"Ali\" المكتوبة مرتين في الكود ممكن تبقى كائن واحد.</div>\n</div>"
    },
    {
     "id": "implicit",
     "title": "التحويل الضمني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Implicit conversion <span class=\"g\">التحويل الضمني</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.9</span>\n  <span class=\"lead\">من غير ما تفقد بيانات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Type conversion means changing a value from one data type to another, and in C# it can be implicit or explicit. An <b>implicit</b> conversion can be made when the value fits into the new type without losing any data: an <span class=\"mth\">int</span> (32-bit) fits into a <span class=\"mth\">long</span> (64-bit), no special syntax is needed, and the conversion always succeeds.</p>\n  </div>\n  <div class=\"ar\">تحويل النوع معناه تغيير قيمة من نوع لنوع تاني، وفي C# ممكن يكون ضمني أو صريح. والتحويل <b>الضمني</b> بيحصل لما القيمة تدخل في النوع الجديد من غير ما تفقد بيانات: الـ <span class=\"mth\">int</span> (٣٢ بت) بيدخل في <span class=\"mth\">long</span> (٦٤ بت)، ومفيش صيغة خاصة مطلوبة، والتحويل بينجح دايمًا.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = <span class=\"nu\">100</span>;\n<span class=\"kw\">long</span> y = x;      <span class=\"cm\">// implicit</span>\nConsole.WriteLine(x);\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>100\n100</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides describe exactly what happens: at that line x is copied, the copy is converted to long and stored in y, and <b>x stays unchanged</b>.</p>\n  </div>\n  <div class=\"ar\">السلايد بتوصف اللي بيحصل بالظبط: في السطر ده x بيتنسخ، والنسخة بتتحول لـ long وبتتخزن في y، و<b>x بيفضل زي ما هو</b>.</div>\n</div>"
    },
    {
     "id": "explicit",
     "title": "التحويل الصريح والـ cast",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Explicit conversion and casts <span class=\"g\">التحويل الصريح والـ cast</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.10</span>\n  <span class=\"lead\">لما في خطر ضياع بيانات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If a conversion cannot be made without a risk of losing information, the compiler requires an <b>explicit</b> conversion, called a <b>cast</b>. A cast tells the compiler that you intend the conversion and that you are aware data loss might occur. A <span class=\"mth\">double</span> cannot fit into an <span class=\"mth\">int</span> because the fraction would be lost, so a cast is required: you put the target type in parentheses in front of the value.</p>\n  </div>\n  <div class=\"ar\">لو التحويل مش ممكن من غير خطر ضياع معلومات، المترجم بيطلب تحويل <b>صريح</b> اسمه <b>cast</b>. والـ cast بيقول للمترجم إنك قاصد التحويل وعارف إن ممكن تضيع بيانات. والـ <span class=\"mth\">double</span> مش بيدخل في <span class=\"mth\">int</span> لأن الكسر هيضيع، فالـ cast مطلوب: بتحط النوع المطلوب بين قوسين قبل القيمة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">double</span> d = <span class=\"nu\">19.99</span>;\n<span class=\"kw\">int</span> a = (<span class=\"kw\">int</span>)d;          <span class=\"cm\">// cast: 19</span>\n<span class=\"kw\">int</span> b = Convert.ToInt32(d); <span class=\"cm\">// rounds: 20</span>\nConsole.WriteLine(a);\nConsole.WriteLine(b);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>19\n20</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is the difference the slides point out: the cast removes the fraction, while <span class=\"mth\">System.Convert.ToInt32</span> rounds the value. Same input, two different answers, and that is a favourite exam question.</p>\n  </div>\n  <div class=\"ar\">ده الفرق اللي السلايد بتوضحه: الـ cast بيشيل الكسر، بينما <span class=\"mth\">System.Convert.ToInt32</span> بيقرّب القيمة. نفس الإدخال، إجابتين مختلفتين، وده سؤال امتحانات محبوب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One more case from the slides: arithmetic on <span class=\"mth\">byte</span>, <span class=\"mth\">sbyte</span>, <span class=\"mth\">short</span> and <span class=\"mth\">ushort</span> generally produces an <span class=\"mth\">int</span> result, so <span class=\"mth\">byte y = (byte)(x + 100);</span> needs the cast back, and if <span class=\"mth\">x</span> is <span class=\"mth\">byte.MaxValue</span> (255) then <span class=\"mth\">(byte)(x + 1)</span> is 0, the same wrap as the overflow section.</p>\n  </div>\n  <div class=\"ar\">حالة كمان من السلايد: العمليات الحسابية على <span class=\"mth\">byte</span> و<span class=\"mth\">sbyte</span> و<span class=\"mth\">short</span> و<span class=\"mth\">ushort</span> بتطلع ناتج <span class=\"mth\">int</span> غالبًا، فـ <span class=\"mth\">byte y = (byte)(x + 100);</span> محتاجة cast راجع، ولو <span class=\"mth\">x</span> هي <span class=\"mth\">byte.MaxValue</span> (٢٥٥) فـ <span class=\"mth\">(byte)(x + 1)</span> بتساوي ٠، نفس اللف اللي في قسم التجاوز.</div>\n</div>"
    },
    {
     "id": "input",
     "title": "إدخال المستخدم والتحويلات غير القانونية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>User input and illegal conversions <span class=\"g\">إدخال المستخدم والتحويلات غير القانونية</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.11</span>\n  <span class=\"lead\">كل حاجة من الكيبورد نص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A C# program accepts user input with <span class=\"mth\">Console.ReadLine</span> from the System namespace. The method returns the input as a <b>string</b>, which you can assign to a string variable. When the program needs an int, use <span class=\"mth\">Convert.ToInt32()</span>, or <span class=\"mth\">System.Int32.Parse</span>, or simply <span class=\"mth\">int.Parse</span>.</p>\n  </div>\n  <div class=\"ar\">برنامج C# بياخد إدخال المستخدم بـ <span class=\"mth\">Console.ReadLine</span> من namespace اسمه System. والدالة بترجّع الإدخال <b>نص</b>، وتقدر تسنده لمتغير نصي. ولما البرنامج يحتاج int، استخدم <span class=\"mth\">Convert.ToInt32()</span> أو <span class=\"mth\">System.Int32.Parse</span> أو ببساطة <span class=\"mth\">int.Parse</span>.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.Write(<span class=\"st\">\"Enter a number: \"</span>);\n<span class=\"kw\">int</span> number = Convert.ToInt32(Console.ReadLine());\nConsole.WriteLine(number * <span class=\"nu\">2</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Input 21 · Expected output</span>Enter a number: 42</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">Parse()</span> converts a string into the required type: <span class=\"mth\">bool.Parse()</span> to a Boolean, <span class=\"mth\">char.Parse()</span> to a single character, <span class=\"mth\">ulong.Parse()</span> to an unsigned 64-bit integer, <span class=\"mth\">double.Parse()</span> to a double-precision number.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">Parse()</span> بيحوّل نص للنوع المطلوب: <span class=\"mth\">bool.Parse()</span> لقيمة منطقية، و<span class=\"mth\">char.Parse()</span> لحرف واحد، و<span class=\"mth\">ulong.Parse()</span> لعدد صحيح ٦٤ بت بدون إشارة، و<span class=\"mth\">double.Parse()</span> لعدد عشري.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> s = <span class=\"st\">\"Hello\"</span>;\n<span class=\"kw\">int</span> x = Convert.ToInt32(s);   <span class=\"cm\">// runtime error</span>\n<span class=\"kw\">int</span> y = <span class=\"st\">\"Hello\"</span>;              <span class=\"cm\">// compile-time error</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>line 2: FormatException at run time\nline 3: does not compile at all</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two different failures, and the exam asks which is which: converting an invalid value throws a <b>runtime</b> exception (<span class=\"mth\">FormatException</span>), while assigning an incompatible type is caught by the compiler before the program ever runs.</p>\n  </div>\n  <div class=\"ar\">فشلين مختلفين، والامتحان بيسأل مين فيهم إيه: تحويل قيمة غير صالحة بيرمي <b>استثناء وقت التشغيل</b> (<span class=\"mth\">FormatException</span>)، بينما إسناد نوع غير متوافق بيتكشفه المترجم قبل ما البرنامج يشتغل أصلًا.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة والأخطاء المتوقعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap and the errors to expect <span class=\"g\">مراجعة والأخطاء المتوقعة</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.12</span>\n  <span class=\"lead\">جدول واحد للمراجعة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap: the type decides memory and allowed operations; bool is 1 byte; integers have a sign bit unless unsigned; overflow wraps; float, double and decimal differ in precision; char is single quotes and string is double; value types copy the value while reference types copy the address; implicit conversion is safe and explicit needs a cast; ReadLine always returns a string.</p>\n  </div>\n  <div class=\"ar\">المراجعة: النوع بيحدد الذاكرة والعمليات المسموحة؛ والـ bool بايت واحد؛ والأعداد الصحيحة ليها بت إشارة إلا لو بدون إشارة؛ والتجاوز بيلف؛ و float و double و decimal بيختلفوا في الدقة؛ والـ char بتنصيص مفرد والـ string بمزدوج؛ وأنواع القيمة بتنسخ القيمة وأنواع المرجع بتنسخ العنوان؛ والتحويل الضمني آمن والصريح محتاج cast؛ و ReadLine بترجّع نص دايمًا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Code</th><th>Why it fails</th><th>Fix</th></tr>\n    <tr><td>int x = 19.99;</td><td class=\"mono\">double into int</td><td class=\"mono\">cast or use double</td></tr>\n    <tr><td>char c = \"A\";</td><td class=\"mono\">double quotes</td><td class=\"mono\">use single quotes</td></tr>\n    <tr><td>string n = 100;</td><td class=\"mono\">int into string</td><td class=\"mono\">use \"100\" or ToString()</td></tr>\n    <tr><td>bool b = 1;</td><td class=\"mono\">int into bool</td><td class=\"mono\">use true or false</td></tr>\n    <tr><td>Convert.ToInt32(\"Hello\")</td><td class=\"mono\">FormatException</td><td class=\"mono\">validate input first</td></tr>\n    <tr><td>uint x = 4294967295; x + 1</td><td class=\"mono\">overflow to 0</td><td class=\"mono\">use a wider type</td></tr>\n    <tr><td>double 0.1 + 0.2</td><td class=\"mono\">0.30000000000000004</td><td class=\"mono\">use decimal for money</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A data type defines:",
     "qAr": "نوع البيانات بيحدد:",
     "opts": [
      "only the name of the variable",
      "the kind of value stored, the allowed operations and the memory size",
      "the value of the variable",
      "the compiler version"
     ],
     "optsAr": [
      "اسم المتغير بس",
      "نوع القيمة المخزّنة والعمليات المسموحة وحجم الذاكرة",
      "قيمة المتغير",
      "إصدار المترجم"
     ],
     "a": 1,
     "why": "All three parts are in the definition.",
     "whyAr": "التلات أجزاء موجودة في التعريف.",
     "sec": "why"
    },
    {
     "type": "mc",
     "q": "Why does choosing the right type save memory?",
     "qAr": "ليه اختيار النوع الصح بيوفّر ذاكرة؟",
     "opts": [
      "because bool uses 1 byte and int uses 4",
      "because types are stored on disk",
      "because it compiles faster",
      "it does not save memory"
     ],
     "optsAr": [
      "لأن bool بياخد بايت و int بياخد ٤",
      "لأن الأنواع بتتخزن على القرص",
      "لأن التجميع بيبقى أسرع",
      "مش بيوفّر ذاكرة"
     ],
     "a": 0,
     "why": "The slides compare bool (1 byte) with int (4 bytes).",
     "whyAr": "السلايد بتقارن bool (بايت) بـ int (٤ بايت).",
     "sec": "why"
    },
    {
     "type": "mc",
     "q": "A Boolean variable has a size of:",
     "qAr": "المتغير المنطقي حجمه:",
     "opts": [
      "1 byte",
      "2 bytes",
      "4 bytes",
      "8 bytes"
     ],
     "optsAr": [
      "١ بايت",
      "٢ بايت",
      "٤ بايت",
      "٨ بايت"
     ],
     "a": 0,
     "why": "A Boolean variable is 1 byte.",
     "whyAr": "المتغير المنطقي بايت واحد.",
     "sec": "bool"
    },
    {
     "type": "mc",
     "q": "bool and Boolean in C# are:",
     "qAr": "bool و Boolean في C# هما:",
     "opts": [
      "two different types",
      "the same type with a C# name and a .NET name",
      "one for true only",
      "both invalid"
     ],
     "optsAr": [
      "نوعين مختلفين",
      "نفس النوع باسم C# واسم .NET",
      "واحد للـ true بس",
      "الاتنين غير صالحين"
     ],
     "a": 1,
     "why": "bool is the keyword, Boolean is the .NET name.",
     "whyAr": "bool هي الكلمة، و Boolean هو اسم .NET.",
     "sec": "bool"
    },
    {
     "type": "mc",
     "q": "In a signed integer type, the leftmost bit is used for:",
     "qAr": "في النوع الصحيح بإشارة، البت الشمال بيستخدم لـ:",
     "opts": [
      "the value",
      "the sign",
      "nothing",
      "the memory address"
     ],
     "optsAr": [
      "القيمة",
      "الإشارة",
      "لا شيء",
      "عنوان الذاكرة"
     ],
     "a": 1,
     "why": "The leftmost bit carries the sign, the rest carry the value.",
     "whyAr": "البت الشمال للإشارة والباقي للقيمة.",
     "sec": "ints"
    },
    {
     "type": "mc",
     "q": "The smallest signed integer type is:",
     "qAr": "أصغر نوع صحيح بإشارة هو:",
     "opts": [
      "sbyte",
      "byte",
      "short",
      "int"
     ],
     "optsAr": [
      "sbyte",
      "byte",
      "short",
      "int"
     ],
     "a": 0,
     "why": "sbyte is 1 byte with a sign bit.",
     "whyAr": "sbyte بايت واحد مع بت إشارة.",
     "sec": "ints"
    },
    {
     "type": "mc",
     "q": "An unsigned type cannot store:",
     "qAr": "النوع بدون إشارة مينفعش يخزّن:",
     "opts": [
      "zero",
      "positive numbers",
      "negative numbers",
      "small numbers"
     ],
     "optsAr": [
      "صفر",
      "أعداد موجبة",
      "أعداد سالبة",
      "أعداد صغيرة"
     ],
     "a": 2,
     "why": "No sign bit means no negatives.",
     "whyAr": "مفيش بت إشارة يعني مفيش سالب.",
     "sec": "unsigned"
    },
    {
     "type": "mc",
     "q": "The bits 10001000 read as sbyte equal:",
     "qAr": "البتات 10001000 لو قريتها كـ sbyte تساوي:",
     "opts": [
      "136",
      "-120",
      "8",
      "0"
     ],
     "optsAr": [
      "١٣٦",
      "-١٢٠",
      "٨",
      "٠"
     ],
     "a": 1,
     "why": "Signed: the leftmost bit has weight -128, so -128 + 8 = -120.",
     "whyAr": "بإشارة: البت الشمال وزنه -١٢٨، فـ -١٢٨ + ٨ = -١٢٠.",
     "sec": "unsigned"
    },
    {
     "type": "mc",
     "q": "Integer overflow happens when:",
     "qAr": "تجاوز السعة بيحصل لما:",
     "opts": [
      "the program runs too long",
      "a result falls outside the range the bits can represent",
      "a variable is unassigned",
      "two types are mixed"
     ],
     "optsAr": [
      "البرنامج بيشتغل وقت طويل",
      "الناتج يخرج بره المدى اللي البتات تمثله",
      "متغير من غير قيمة",
      "نوعين بيتخلطوا"
     ],
     "a": 1,
     "why": "Overflow is about the representable range.",
     "whyAr": "التجاوز بيتعلق بالمدى الممكن تمثيله.",
     "sec": "overflow"
    },
    {
     "type": "mc",
     "q": "uint x = uint.MaxValue; then x + 1 equals:",
     "qAr": "uint x = uint.MaxValue; وبعدها x + 1 بتساوي:",
     "opts": [
      "4294967296",
      "0",
      "an error",
      "-1"
     ],
     "optsAr": [
      "٤٢٩٤٩٦٧٢٩٦",
      "٠",
      "خطأ",
      "-١"
     ],
     "a": 1,
     "why": "The value wraps around to zero.",
     "whyAr": "القيمة بتلف لصفر.",
     "sec": "overflow"
    },
    {
     "type": "mc",
     "q": "Which type stores money best?",
     "qAr": "أنهي نوع أفضل لتخزين الفلوس؟",
     "opts": [
      "float",
      "double",
      "decimal",
      "int"
     ],
     "optsAr": [
      "float",
      "double",
      "decimal",
      "int"
     ],
     "a": 2,
     "why": "decimal has a different representation and keeps decimal fractions exact.",
     "whyAr": "decimal بيمثل الأرقام بطريقة مختلفة وبيحفظ الكسور العشرية بدقة.",
     "sec": "floats"
    },
    {
     "type": "mc",
     "q": "0.1 + 0.2 with double gives:",
     "qAr": "0.1 + 0.2 بـ double بتدي:",
     "opts": [
      "0.3 exactly",
      "0.30000000000000004",
      "0",
      "a compile error"
     ],
     "optsAr": [
      "٠.٣ بالظبط",
      "0.30000000000000004",
      "٠",
      "خطأ في التجميع"
     ],
     "a": 1,
     "why": "Binary floating point cannot represent 0.1 exactly.",
     "whyAr": "التمثيل الثنائي مش بيمثل ٠.١ بدقة.",
     "sec": "floats"
    },
    {
     "type": "mc",
     "q": "A char literal is written with:",
     "qAr": "القيمة الحرفية للحرف بتتكتب بـ:",
     "opts": [
      "double quotes",
      "single quotes",
      "no quotes",
      "brackets"
     ],
     "optsAr": [
      "تنصيص مزدوج",
      "تنصيص مفرد",
      "بدون تنصيص",
      "أقواس مربعة"
     ],
     "a": 1,
     "why": "Single quotes make a char, double quotes make a string.",
     "whyAr": "المفرد بيعمل char والمزدوج بيعمل string.",
     "sec": "text"
    },
    {
     "type": "mc",
     "q": "A value type such as int:",
     "qAr": "نوع القيمة زي int:",
     "opts": [
      "holds an address in the heap",
      "holds the actual value in the stack",
      "is stored on disk",
      "cannot be copied"
     ],
     "optsAr": [
      "بيحتفظ بعنوان في الهيب",
      "بيحتفظ بالقيمة نفسها في الستاك",
      "بيتخزن على القرص",
      "مينفعش يتنسخ"
     ],
     "a": 1,
     "why": "Value types keep the value; reference types keep an address.",
     "whyAr": "أنواع القيمة بتحتفظ بالقيمة، وأنواع المرجع بالعنوان.",
     "sec": "valueref"
    },
    {
     "type": "mc",
     "q": "For a reference type, copying the variable copies:",
     "qAr": "في نوع المرجع، نسخ المتغير بينسخ:",
     "opts": [
      "the whole object",
      "the address, so both point to the same object",
      "nothing",
      "only the first field"
     ],
     "optsAr": [
      "الكائن كله",
      "العنوان، فالاتنين بيشيروا لنفس الكائن",
      "ولا حاجة",
      "أول حقل بس"
     ],
     "a": 1,
     "why": "The stack holds only the address.",
     "whyAr": "الستاك بيحتفظ بالعنوان بس.",
     "sec": "valueref"
    },
    {
     "type": "mc",
     "q": "An implicit conversion is allowed when:",
     "qAr": "التحويل الضمني مسموح لما:",
     "opts": [
      "data may be lost",
      "the value fits the new type without losing data",
      "a cast is written",
      "the types are both strings"
     ],
     "optsAr": [
      "ممكن تضيع بيانات",
      "القيمة بتدخل النوع الجديد من غير فقد بيانات",
      "مكتوب cast",
      "النوعين نصوص"
     ],
     "a": 1,
     "why": "int to long is safe, so it is implicit.",
     "whyAr": "من int لـ long آمن، فبيبقى ضمني.",
     "sec": "implicit"
    },
    {
     "type": "mc",
     "q": "After long y = x; where x is an int:",
     "qAr": "بعد long y = x; لما x يكون int:",
     "opts": [
      "x becomes long",
      "x stays int and keeps its value",
      "x becomes 0",
      "the code does not compile"
     ],
     "optsAr": [
      "x بيبقى long",
      "x بيفضل int وبيفضل بقيمته",
      "x بيبقى ٠",
      "الكود مش بيتجمّع"
     ],
     "a": 1,
     "why": "x is copied, the copy is converted, x stays unchanged.",
     "whyAr": "x بيتنسخ، والنسخة بتتحول، و x بيفضل زي ما هو.",
     "sec": "implicit"
    },
    {
     "type": "mc",
     "q": "(int)19.99 gives:",
     "qAr": "(int)19.99 بتدي:",
     "opts": [
      "20",
      "19",
      "19.99",
      "an error"
     ],
     "optsAr": [
      "٢٠",
      "١٩",
      "١٩.٩٩",
      "خطأ"
     ],
     "a": 1,
     "why": "A cast removes the fraction; it does not round.",
     "whyAr": "الـ cast بيشيل الكسر؛ مش بيقرّب.",
     "sec": "explicit"
    },
    {
     "type": "mc",
     "q": "Convert.ToInt32(19.99) gives:",
     "qAr": "Convert.ToInt32(19.99) بتدي:",
     "opts": [
      "19",
      "20",
      "19.99",
      "an error"
     ],
     "optsAr": [
      "١٩",
      "٢٠",
      "١٩.٩٩",
      "خطأ"
     ],
     "a": 1,
     "why": "Convert rounds, the cast truncates.",
     "whyAr": "Convert بيقرّب، والـ cast بيقطع.",
     "sec": "explicit"
    },
    {
     "type": "mc",
     "q": "Console.ReadLine() returns:",
     "qAr": "Console.ReadLine() بترجّع:",
     "opts": [
      "an int",
      "a string",
      "a bool",
      "a char"
     ],
     "optsAr": [
      "int",
      "string",
      "bool",
      "char"
     ],
     "a": 1,
     "why": "It always returns a string, so conversion is needed for numbers.",
     "whyAr": "بترجّع نص دايمًا، فمحتاج تحويل للأرقام.",
     "sec": "input"
    },
    {
     "type": "mc",
     "q": "Convert.ToInt32(\"Hello\") causes:",
     "qAr": "Convert.ToInt32(\"Hello\") بيسبب:",
     "opts": [
      "a compile-time error",
      "a FormatException at run time",
      "no error",
      "zero"
     ],
     "optsAr": [
      "خطأ وقت التجميع",
      "FormatException وقت التشغيل",
      "مفيش خطأ",
      "صفر"
     ],
     "a": 1,
     "why": "Invalid input is a runtime exception.",
     "whyAr": "الإدخال غير الصالح استثناء وقت تشغيل.",
     "sec": "input"
    },
    {
     "type": "mc",
     "q": "int y = \"Hello\"; causes:",
     "qAr": "int y = \"Hello\"; بيسبب:",
     "opts": [
      "a runtime exception",
      "a compile-time error",
      "a warning",
      "zero"
     ],
     "optsAr": [
      "استثناء وقت التشغيل",
      "خطأ وقت التجميع",
      "تحذير",
      "صفر"
     ],
     "a": 1,
     "why": "An incompatible assignment is caught by the compiler.",
     "whyAr": "الإسناد غير المتوافق بيتكشفه المترجم.",
     "sec": "input"
    },
    {
     "type": "mc",
     "q": "byte x = byte.MaxValue; byte y = (byte)(x + 1); prints:",
     "qAr": "byte x = byte.MaxValue; byte y = (byte)(x + 1); بتطبع:",
     "opts": [
      "255 and 256",
      "255 and 0",
      "0 and 1",
      "an error"
     ],
     "optsAr": [
      "٢٥٥ و٢٥٦",
      "٢٥٥ و٠",
      "٠ و١",
      "خطأ"
     ],
     "a": 1,
     "why": "byte wraps at 255, and byte arithmetic produces an int that needs the cast back.",
     "whyAr": "الـ byte بيلف عند ٢٥٥، وحساب الـ byte بيطلع int محتاج cast راجع.",
     "sec": "explicit"
    }
   ]
  },
  {
   "n": 4,
   "id": "l4",
   "title": "المعاملات (١)",
   "en": "Operators, Part 1 · Arithmetic, Assignment, ++ and --",
   "kicker": "المحاضرة ٤ · CS101 · PROGRAMMING",
   "h1": "المعاملات: الحساب والإسناد والزيادة والنقص",
   "sub": "المصطلحات، وتصنيف المعاملات، والقسمة والباقي، وقاعدة نفس النوع، والسالب والصفر والتجاوز، والإسناد المركّب، والبادئة واللاحقة.",
   "sections": [
    {
     "id": "vocab",
     "title": "المعاملات والتعبيرات والجمل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Operators, operands, expressions, statements <span class=\"g\">المعاملات والتعبيرات والجمل</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.1</span>\n  <span class=\"lead\">المصطلح قبل الرمز.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>operator</b> is a symbol that performs an operation, such as <span class=\"mth\">+</span>, <span class=\"mth\">-</span>, <span class=\"mth\">=</span>, <span class=\"mth\">/</span>, <span class=\"mth\">&gt;</span> or <span class=\"mth\">&amp;&amp;</span>. An <b>operand</b> is a value or a variable the operator acts on, such as <span class=\"mth\">5</span>, <span class=\"mth\">x</span> or <span class=\"mth\">price</span>. An <b>expression</b> is operators and operands together that evaluate to one single value.</p>\n  </div>\n  <div class=\"ar\"><b>المعامل</b> (operator) هو رمز بينفّذ عملية، زي <span class=\"mth\">+</span> و<span class=\"mth\">-</span> و<span class=\"mth\">=</span> و<span class=\"mth\">/</span> و<span class=\"mth\">&gt;</span> و<span class=\"mth\">&amp;&amp;</span>. و<b>المُعامل عليه</b> (operand) هو قيمة أو متغير المعامل بيشتغل عليه، زي <span class=\"mth\">5</span> أو <span class=\"mth\">x</span> أو <span class=\"mth\">price</span>. و<b>التعبير</b> (expression) هو معاملات وعمليات مع بعض بيطلعوا قيمة واحدة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Expression</th><th>Kind</th><th>Evaluates to</th></tr>\n    <tr><td>3 + 4</td><td class=\"mono\">arithmetic</td><td class=\"mono\">7</td></tr>\n    <tr><td>x++</td><td class=\"mono\">arithmetic</td><td class=\"mono\">x increased by 1</td></tr>\n    <tr><td>x &gt; 5</td><td class=\"mono\">comparison</td><td class=\"mono\">true or false</td></tr>\n    <tr><td>a &amp;&amp; b</td><td class=\"mono\">logical</td><td class=\"mono\">true or false</td></tr>\n    <tr><td>x = 10</td><td class=\"mono\">assignment</td><td class=\"mono\">assigns 10 to x</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>statement</b> is a complete instruction the program executes. It is built from expressions and keywords, and it ends with a semicolon or a <span class=\"mth\">{ }</span> block; it is not tied to one line.</p>\n  </div>\n  <div class=\"ar\"><b>الجملة</b> (statement) تعليمة كاملة البرنامج بينفّذها. بتتبني من تعبيرات وكلمات مفتاحية، وبتنتهي بفاصلة منقوطة أو بلوك <span class=\"mth\">{ }</span>؛ ومش شرط تكون في سطر واحد.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5;                  <span class=\"cm\">// declaration</span>\nx = x + 1;                  <span class=\"cm\">// assignment</span>\nConsole.WriteLine(x + 2);   <span class=\"cm\">// method call</span>\nx++;                        <span class=\"cm\">// increment</span>\n<span class=\"kw\">if</span> (x &gt; 3) { ... }          <span class=\"cm\">// selection</span>\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; 3; i++)   <span class=\"cm\">// iteration</span>\n<span class=\"kw\">return</span> x;                   <span class=\"cm\">// jump</span></pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Every one of those lines is a statement, and the label on the right names its role: declaration creates a variable, assignment changes a value, a call performs an action, increment adds one, selection chooses a path, iteration repeats, and jump leaves the method.</p>\n  </div>\n  <div class=\"ar\">كل سطر من دول جملة، واللي على اليمين بيسمّي دوره: التصريح بينشئ متغير، والإسناد بيغيّر قيمة، والاستدعاء بينفّذ فعل، والزيادة بتضيف واحد، والاختيار بيختار مسار، والتكرار بيعيد، والقفز بيخرج من الدالة.</div>\n</div>"
    },
    {
     "id": "arity",
     "title": "تصنيف المعاملات بعدد المعاملات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Operators by number of operands <span class=\"g\">تصنيف المعاملات بعدد المعاملات</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.2</span>\n  <span class=\"lead\">أحادي وثنائي وثلاثي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Arity</b> is the number of operands an operator takes. A <b>unary</b> operator takes one (<span class=\"mth\">-a</span>, <span class=\"mth\">!x</span>, <span class=\"mth\">++a</span>), a <b>binary</b> operator takes two (<span class=\"mth\">a + b</span>, <span class=\"mth\">a * b</span>, <span class=\"mth\">a &gt; b</span>), and a <b>ternary</b> operator takes three (<span class=\"mth\">condition ? a : b</span>).</p>\n  </div>\n  <div class=\"ar\"><b>عدد المعاملات</b> (arity) هو عدد القيم اللي المعامل بياخدها. <b>الأحادي</b> بياخد واحد (<span class=\"mth\">-a</span> و<span class=\"mth\">!x</span> و<span class=\"mth\">++a</span>)، و<b>الثنائي</b> بياخد اتنين (<span class=\"mth\">a + b</span> و<span class=\"mth\">a * b</span> و<span class=\"mth\">a &gt; b</span>)، و<b>الثلاثي</b> بياخد تلاتة (<span class=\"mth\">condition ? a : b</span>).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The conditional operator <span class=\"mth\">?:</span> is C#&#39;s only built-in ternary operator.</p>\n  </div>\n  <div class=\"ar\">معامل الشرط <span class=\"mth\">?:</span> هو المعامل الثلاثي الوحيد المدمج في C#.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>By function, the operators group as follows. Arithmetic does calculations (<span class=\"mth\">+ - * / %</span>); assignment assigns or updates (<span class=\"mth\">= += -= *= /= %=</span>); increment and decrement change a value by one (<span class=\"mth\">++ --</span>); relational compares (<span class=\"mth\">== != &gt; &lt; &gt;= &lt;=</span>); logical combines or reverses conditions (<span class=\"mth\">&amp;&amp; || !</span>); conditional selects a value (<span class=\"mth\">?:</span>); bitwise works on individual bits (<span class=\"mth\">&amp; | ^ ~ &lt;&lt; &gt;&gt;</span>); and string operators join, compare and index (<span class=\"mth\">+ += == != []</span>).</p>\n  </div>\n  <div class=\"ar\">وبحسب الوظيفة، المعاملات بتتقسم كده: الحسابية بتحسب (<span class=\"mth\">+ - * / %</span>)؛ والإسناد بيسند أو بيحدّث (<span class=\"mth\">= += -= *= /= %=</span>)؛ والزيادة والنقص بتحرك القيمة واحد (<span class=\"mth\">++ --</span>)؛ والمقارنة بتقارن (<span class=\"mth\">== != &gt; &lt; &gt;= &lt;=</span>)؛ والمنطقية بتجمع أو تعكس الشروط (<span class=\"mth\">&amp;&amp; || !</span>)؛ والشرطية بتختار قيمة (<span class=\"mth\">?:</span>)؛ والبتّية بتشتغل على البتات (<span class=\"mth\">&amp; | ^ ~ &lt;&lt; &gt;&gt;</span>)؛ ومعاملات النص بتوصل وتقارن وتفهرس (<span class=\"mth\">+ += == != []</span>).</div>\n</div>"
    },
    {
     "id": "arith",
     "title": "المعاملات الحسابية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Arithmetic operators <span class=\"g\">المعاملات الحسابية</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.3</span>\n  <span class=\"lead\">خمسة رموز حسابية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Arithmetic operators perform the common mathematical operations. The <span class=\"mth\">%</span> operator is called modulus or modulo, and it returns the remainder after division, not a percentage.</p>\n  </div>\n  <div class=\"ar\">المعاملات الحسابية بتنفّذ العمليات الرياضية المعروفة. ورمز <span class=\"mth\">%</span> اسمه باقي القسمة (modulus)، وبيرجّع الباقي بعد القسمة، مش نسبة مئوية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Symbol</th><th>Name</th><th>Description</th><th>Example</th></tr>\n    <tr><td>+</td><td class=\"mono\">Addition</td><td class=\"mono\">adds two values</td><td class=\"mono\">x + y</td></tr>\n    <tr><td>-</td><td class=\"mono\">Subtraction</td><td class=\"mono\">subtracts one value from another</td><td class=\"mono\">x - y</td></tr>\n    <tr><td>*</td><td class=\"mono\">Multiplication</td><td class=\"mono\">multiplies two values</td><td class=\"mono\">x * y</td></tr>\n    <tr><td>/</td><td class=\"mono\">Division</td><td class=\"mono\">divides one value by another</td><td class=\"mono\">x / y</td></tr>\n    <tr><td>%</td><td class=\"mono\">Modulus</td><td class=\"mono\">returns the remainder after division</td><td class=\"mono\">x % y</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 17, y = 5;\nConsole.WriteLine(x + y);\nConsole.WriteLine(x - y);\nConsole.WriteLine(x * y);\nConsole.WriteLine(x / y);\nConsole.WriteLine(x % y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>22\n12\n85\n3\n2</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>x</th><th>y</th></tr>\n    <tr><td>int x = 17</td><td class=\"mono\">17</td><td class=\"mono\">5</td></tr>\n    <tr><td>x + y</td><td class=\"mono\">22 printed</td><td class=\"mono\">5</td></tr>\n    <tr><td>x - y</td><td class=\"mono\">12 printed</td><td class=\"mono\">5</td></tr>\n    <tr><td>x * y</td><td class=\"mono\">85 printed</td><td class=\"mono\">5</td></tr>\n    <tr><td>x / y</td><td class=\"mono\">3 printed</td><td class=\"mono\">5</td></tr>\n    <tr><td>x % y</td><td class=\"mono\">2 printed</td><td class=\"mono\">5</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "divmod",
     "title": "القسمة وباقي القسمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Division and remainder <span class=\"g\">القسمة وباقي القسمة</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.4</span>\n  <span class=\"lead\">النوع بيحدد النتيجة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The operand types decide the result. With two integers, division returns the quotient and <b>discards the fractional part</b>, and the remainder is a whole number. With floating-point operands, division keeps the fraction and the remainder can be fractional too.</p>\n  </div>\n  <div class=\"ar\">نوع المعاملات هو اللي بيحدد النتيجة. مع عددين صحيحين، القسمة بترجّع خارج القسمة و<b>بتشيل الجزء الكسري</b>، والباقي بيبقى عدد صحيح. ومع أعداد عشرية، القسمة بتحفظ الكسر والباقي ممكن يكون كسري كمان.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Integral values</th><th>Floating-point values</th></tr>\n    <tr><td>7 / 2 = 3</td><td class=\"mono\">7.0 / 2 = 3.5</td></tr>\n    <tr><td>7 % 2 = 1</td><td class=\"mono\">7.5 % 2.0 = 1.5</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three rules to keep: integer division <b>truncates toward zero</b>, it does not round; <span class=\"mth\">%</span> works with both integral and floating-point types; and the remainder takes the sign of the <b>left</b> operand, so <span class=\"mth\">-7 % 3</span> is <span class=\"mth\">-1</span>.</p>\n  </div>\n  <div class=\"ar\">تلات قواعد تتحفظ: قسمة الأعداد الصحيحة <b>بتقطع ناحية الصفر</b> ومش بتقرّب؛ و<span class=\"mth\">%</span> شغال مع الصحيح والعشري؛ والباقي بياخد إشارة <b>المعامل الشمال</b>، فـ <span class=\"mth\">-7 % 3</span> بتساوي <span class=\"mth\">-1</span>.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5, y = 2;\nConsole.WriteLine(x / y);\nConsole.WriteLine(x % y);\nConsole.WriteLine((<span class=\"kw\">double</span>)x / y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>2\n1\n2.5</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Line by line: <span class=\"mth\">x / y</span> divides int by int, so the result is int <span class=\"mth\">2</span> and the <span class=\"mth\">.5</span> is lost. <span class=\"mth\">x % y</span> is the remainder <span class=\"mth\">1</span>. In line 3 the cast makes the left operand a double, the compiler widens <span class=\"mth\">y</span> to double to match, and the division is a double division, so the answer is <span class=\"mth\">2.5</span>.</p>\n  </div>\n  <div class=\"ar\">سطر بسطر: <span class=\"mth\">x / y</span> قسمة int على int، فالنتيجة int وهي <span class=\"mth\">2</span> و<span class=\"mth\">.5</span> بتضيع. و<span class=\"mth\">x % y</span> الباقي <span class=\"mth\">1</span>. وفي السطر التالت الـ cast بيخلّي الشمال double، فالمترجم بيوسّع <span class=\"mth\">y</span> لـ double عشان يطابق، والقسمة تبقى قسمة double، فالنتيجة <span class=\"mth\">2.5</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Watch the cast placement: <span class=\"mth\">(double)(x / y)</span> casts the <b>result</b>, so the division still happens as int and you get <span class=\"mth\">2</span>. <span class=\"mth\">(double)x / y</span> casts <b>before</b> the division, so you get <span class=\"mth\">2.5</span>.</p>\n  </div>\n  <div class=\"ar\">خد بالك من مكان الـ cast: <span class=\"mth\">(double)(x / y)</span> بيحوّل <b>النتيجة</b>، فالقسمة بتحصل int والنتيجة <span class=\"mth\">2</span>. أما <span class=\"mth\">(double)x / y</span> بيحوّل <b>قبل</b> القسمة، فالنتيجة <span class=\"mth\">2.5</span>.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.WriteLine((<span class=\"kw\">double</span>)(x / y));\nConsole.WriteLine((<span class=\"kw\">double</span>)x / y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>2\n2.5</div>"
    },
    {
     "id": "sametype",
     "title": "قاعدة نفس النوع والترقية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>The same-type rule and promotion <span class=\"g\">قاعدة نفس النوع والترقية</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.5</span>\n  <span class=\"lead\">الاتنين نفس النوع قبل العملية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Arithmetic follows the <b>same-type rule</b>: both operands must have the same type before the operation runs, and the result has that same type, so int with int gives int and double with double gives double. With mixed types the compiler <b>implicitly converts the narrower operand to the wider type</b>. Implicit conversion only widens, it never narrows.</p>\n  </div>\n  <div class=\"ar\">الحساب بيمشي على <b>قاعدة نفس النوع</b>: المعاملين لازم يكونوا نفس النوع قبل العملية، والنتيجة نفس النوع، فـ int مع int بتدي int و double مع double بتدي double. ومع الأنواع المختلفة المترجم <b>بيحوّل الأضيق للأوسع ضمنيًا</b>. والتحويل الضمني بيوسّع بس، ومش بيضيّق أبدًا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>There is a second rule you meet in the exercises. The arithmetic operators in C# are defined only for <span class=\"mth\">int</span>, <span class=\"mth\">uint</span>, <span class=\"mth\">long</span>, <span class=\"mth\">ulong</span>, <span class=\"mth\">float</span>, <span class=\"mth\">double</span> and <span class=\"mth\">decimal</span>. There is no <span class=\"mth\">byte + byte</span> operator, so the compiler widens both <span class=\"mth\">byte</span> values to <span class=\"mth\">int</span>, adds them with <span class=\"mth\">int + int</span>, and the result is an <span class=\"mth\">int</span>. The same applies to <span class=\"mth\">sbyte</span>, <span class=\"mth\">short</span>, <span class=\"mth\">ushort</span> and <span class=\"mth\">char</span>.</p>\n  </div>\n  <div class=\"ar\">وفي قاعدة تانية بتقابلها في التمارين. المعاملات الحسابية في C# معرّفة لـ <span class=\"mth\">int</span> و<span class=\"mth\">uint</span> و<span class=\"mth\">long</span> و<span class=\"mth\">ulong</span> و<span class=\"mth\">float</span> و<span class=\"mth\">double</span> و<span class=\"mth\">decimal</span> بس. فمفيش معامل <span class=\"mth\">byte + byte</span>، فالمترجم بيوسّع قيمتي الـ <span class=\"mth\">byte</span> لـ <span class=\"mth\">int</span>، ويجمعهم بـ <span class=\"mth\">int + int</span>، والنتيجة <span class=\"mth\">int</span>. ونفس الكلام على <span class=\"mth\">sbyte</span> و<span class=\"mth\">short</span> و<span class=\"mth\">ushort</span> و<span class=\"mth\">char</span>.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">byte</span> a = 200;\n<span class=\"kw\">byte</span> b = 200;\n<span class=\"kw\">byte</span> d = a + b;          <span class=\"cm\">// ERROR: cannot convert int to byte</span>\n<span class=\"kw\">int</span> c = a + b;           <span class=\"cm\">// c is int, 400</span>\n<span class=\"kw\">byte</span> e = (<span class=\"kw\">byte</span>)(a + b);   <span class=\"cm\">// compiles, e = 144</span>\n<span class=\"kw\">char</span> c1 = <span class=\"st\">'A'</span>;\n<span class=\"kw\">int</span> i1 = c1 + 1;          <span class=\"cm\">// int, 66 (not 'B')</span>\n<span class=\"kw\">char</span> c2 = (<span class=\"kw\">char</span>)(c1 + 1);  <span class=\"cm\">// char, 'B'</span>\nConsole.WriteLine(<span class=\"st\">\"c=\"</span> + c + <span class=\"st\">\",e=\"</span> + e + <span class=\"st\">\",i1=\"</span> + i1 + <span class=\"st\">\",c2=\"</span> + c2);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>c=400,e=144,i1=66,c2=B</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Statement</th><th>after</th><th>after</th><th>after</th></tr>\n    <tr><td>byte a = 200;</td><td class=\"mono\">a=200</td><td class=\"mono\">-</td><td class=\"mono\">-</td></tr>\n    <tr><td>byte b = 200;</td><td class=\"mono\">a=200</td><td class=\"mono\">b=200</td><td class=\"mono\">-</td></tr>\n    <tr><td>int c = a + b;</td><td class=\"mono\">a=200</td><td class=\"mono\">b=200</td><td class=\"mono\">c=400</td></tr>\n    <tr><td>byte e = (byte)(a + b);</td><td class=\"mono\">a=200</td><td class=\"mono\">b=200</td><td class=\"mono\">c=400, e=144</td></tr>\n    <tr><td>int i1 = c1 + 1;</td><td class=\"mono\">c1=A</td><td class=\"mono\">-</td><td class=\"mono\">i1=66</td></tr>\n    <tr><td>char c2 = (char)(c1 + 1);</td><td class=\"mono\">c1=A</td><td class=\"mono\">-</td><td class=\"mono\">i1=66, c2=B</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Why 144: a byte holds 8 bits, that is 256 values from 0 to 255, so any larger value stores as <span class=\"mth\">value % 256</span>. Here 400 % 256 = 144. Why 66: <span class=\"mth\">c1 + 1</span> adds the character code of <span class=\"mth\">A</span> (65) plus 1, and the result is an int, so printing it shows the number, not a letter; only the cast back to char makes it <span class=\"mth\">B</span>.</p>\n  </div>\n  <div class=\"ar\">ليه ١٤٤: الـ byte فيه ٨ بتات، يعني ٢٥٦ قيمة من ٠ لـ ٢٥٥، فأي قيمة أكبر بتتخزن <span class=\"mth\">value % 256</span>. وهنا 400 % 256 = 144. وليه ٦٦: <span class=\"mth\">c1 + 1</span> بيجمع كود الحرف <span class=\"mth\">A</span> (٦٥) زائد ١، والنتيجة int، فالطباعة بتطلع الرقم مش الحرف؛ والـ cast الراجع لـ char هو اللي بيخليها <span class=\"mth\">B</span>.</div>\n</div>"
    },
    {
     "id": "pitfalls",
     "title": "السالب والصفر والتجاوز",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Negatives, zero and overflow <span class=\"g\">السالب والصفر والتجاوز</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.6</span>\n  <span class=\"lead\">الجدول اللي بيتسأل في الامتحان.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These are the cases the exam asks about, evaluated with <span class=\"mth\">int a = 7, zero = 0, big = int.MaxValue;</span> and <span class=\"mth\">double d = 7.0;</span>.</p>\n  </div>\n  <div class=\"ar\">دي الحالات اللي الامتحان بيسأل عنها، ومحسوبة بـ <span class=\"mth\">int a = 7, zero = 0, big = int.MaxValue;</span> و<span class=\"mth\">double d = 7.0;</span>.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Expression</th><th>Result</th><th>Why</th></tr>\n    <tr><td>-7 / 2</td><td class=\"mono\">-3</td><td class=\"mono\">truncates toward zero, the fraction is removed</td></tr>\n    <tr><td>-7 % 3</td><td class=\"mono\">-1</td><td class=\"mono\">the sign follows the left operand</td></tr>\n    <tr><td>a / 0</td><td class=\"mono\">compile error</td><td class=\"mono\">int divided by the constant 0 is caught by the compiler</td></tr>\n    <tr><td>a / zero</td><td class=\"mono\">DivideByZeroException</td><td class=\"mono\">int divided by a variable that holds 0 throws at run time</td></tr>\n    <tr><td>big + 1</td><td class=\"mono\">-2147483648</td><td class=\"mono\">overflow wraps around silently</td></tr>\n    <tr><td>big / -1</td><td class=\"mono\">-2147483647</td><td class=\"mono\">correct, no exception</td></tr>\n    <tr><td>d / zero</td><td class=\"mono\">Infinity</td><td class=\"mono\">double divided by 0 does not throw</td></tr>\n    <tr><td>-a / 0.0</td><td class=\"mono\">-Infinity</td><td class=\"mono\">negative double divided by 0</td></tr>\n    <tr><td>0.0 / zero</td><td class=\"mono\">NaN</td><td class=\"mono\">double 0 divided by 0 is Not a Number</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two different zeros matter. <span class=\"mth\">a / 0</span> has a <b>constant</b> zero, and the compiler stops it before the program runs. <span class=\"mth\">a / zero</span> divides by a <b>variable</b>, so it compiles and throws <span class=\"mth\">DivideByZeroException</span> at run time. With doubles, division by zero is not an exception at all: it gives <span class=\"mth\">Infinity</span>, <span class=\"mth\">-Infinity</span>, or <span class=\"mth\">NaN</span> when both operands are zero.</p>\n  </div>\n  <div class=\"ar\">فيه صفرين مختلفين. <span class=\"mth\">a / 0</span> فيه صفر <b>ثابت</b>، فالمترجم بيوقفه قبل التشغيل. أما <span class=\"mth\">a / zero</span> فبينقسم على <b>متغير</b>، فبيتجمّع وبيرمي <span class=\"mth\">DivideByZeroException</span> وقت التشغيل. ومع الـ double القسمة على صفر مش استثناء أصلًا: بتدي <span class=\"mth\">Infinity</span> أو <span class=\"mth\">-Infinity</span> أو <span class=\"mth\">NaN</span> لما الاتنين صفر.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> big = <span class=\"kw\">int</span>.MaxValue;\nConsole.WriteLine(big);\nConsole.WriteLine(big + 1);\n<span class=\"kw\">double</span> d = 7.0;\nConsole.WriteLine(d / 0);\nConsole.WriteLine(-7 / 2);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>2147483647\n-2147483648\n∞\n-3</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>State</th></tr>\n    <tr><td>int big = int.MaxValue;</td><td class=\"mono\">big=2147483647</td></tr>\n    <tr><td>big + 1</td><td class=\"mono\">prints -2147483648, big unchanged</td></tr>\n    <tr><td>double d = 7.0;</td><td class=\"mono\">d=7</td></tr>\n    <tr><td>d / 0</td><td class=\"mono\">prints ∞</td></tr>\n    <tr><td>-7 / 2</td><td class=\"mono\">prints -3</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "assign",
     "title": "الإسناد والإسناد المركّب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Assignment and compound assignment <span class=\"g\">الإسناد والإسناد المركّب</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.7</span>\n  <span class=\"lead\">الاختصارات الستة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The assignment operator <span class=\"mth\">=</span> stores a value in a variable: <span class=\"mth\">x = 10;</span> puts 10 into <span class=\"mth\">x</span>. It is not a test for equality, which is <span class=\"mth\">==</span>.</p>\n  </div>\n  <div class=\"ar\">معامل الإسناد <span class=\"mth\">=</span> بيخزّن قيمة في متغير: <span class=\"mth\">x = 10;</span> بتحط ١٠ في <span class=\"mth\">x</span>. وهو مش اختبار مساواة، لأن اختبار المساواة هو <span class=\"mth\">==</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>compound assignment</b> operator is shorthand for updating a variable using its own current value. <span class=\"mth\">x += 5</span> means <span class=\"mth\">x = x + 5</span>.</p>\n  </div>\n  <div class=\"ar\"><b>الإسناد المركّب</b> اختصار لتحديث متغير بقيمته الحالية. <span class=\"mth\">x += 5</span> معناها <span class=\"mth\">x = x + 5</span>.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Operator</th><th>Shorthand</th><th>Means</th></tr>\n    <tr><td>+=</td><td class=\"mono\">x += 5</td><td class=\"mono\">x = x + 5</td></tr>\n    <tr><td>-=</td><td class=\"mono\">x -= 5</td><td class=\"mono\">x = x - 5</td></tr>\n    <tr><td>*=</td><td class=\"mono\">x *= 5</td><td class=\"mono\">x = x * 5</td></tr>\n    <tr><td>/=</td><td class=\"mono\">x /= 5</td><td class=\"mono\">x = x / 5</td></tr>\n    <tr><td>%=</td><td class=\"mono\">x %= 5</td><td class=\"mono\">x = x % 5</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 7;\n<span class=\"kw\">int</span> y = x;\nx += 5;\ny -= 4;\n<span class=\"kw\">int</span> z = y;\nConsole.WriteLine(x);\nConsole.WriteLine(y);\nConsole.WriteLine(z);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>12\n3\n3</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>x</th><th>y</th><th>z</th></tr>\n    <tr><td>1  int x = 7;</td><td class=\"mono\">7</td><td class=\"mono\">-</td><td class=\"mono\">-</td></tr>\n    <tr><td>2  int y = x;</td><td class=\"mono\">7</td><td class=\"mono\">7</td><td class=\"mono\">-</td></tr>\n    <tr><td>3  x += 5;</td><td class=\"mono\">12</td><td class=\"mono\">7</td><td class=\"mono\">-</td></tr>\n    <tr><td>4  y -= 4;</td><td class=\"mono\">12</td><td class=\"mono\">3</td><td class=\"mono\">-</td></tr>\n    <tr><td>5  int z = y;</td><td class=\"mono\">12</td><td class=\"mono\">3</td><td class=\"mono\">3</td></tr>\n    <tr><td>6-8  print x, y, z</td><td class=\"mono\">12</td><td class=\"mono\">3</td><td class=\"mono\">3</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Line 2 copies the <b>value</b> of x into y, so the two variables are independent from then on: line 3 changes x only and line 4 changes y only.</p>\n  </div>\n  <div class=\"ar\">السطر ٢ بينسخ <b>قيمة</b> x في y، فالمتغيرين مستقلين بعد كده: السطر ٣ بيغيّر x بس والسطر ٤ بيغيّر y بس.</div>\n</div>"
    },
    {
     "id": "sign",
     "title": "معاملات الإشارة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Sign operators <span class=\"g\">معاملات الإشارة</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.8</span>\n  <span class=\"lead\">سالب وموجب قبل القيمة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A sign operator indicates whether a value is positive or negative. The unary plus <span class=\"mth\">+</span> leaves the value as it is and the unary minus <span class=\"mth\">-</span> negates it. Unary means one operand: the same symbols are binary when placed between two operands, as in <span class=\"mth\">7 - 4</span>.</p>\n  </div>\n  <div class=\"ar\">معامل الإشارة بيوضح إذا كانت القيمة موجبة أو سالبة. الموجب الأحادي <span class=\"mth\">+</span> بيسيب القيمة زي ما هي، والسالب الأحادي <span class=\"mth\">-</span> بيعكسها. والأحادي معناه معامل واحد: نفس الرمزين بيبقوا ثنائيين لما يتحطوا بين معاملين، زي <span class=\"mth\">7 - 4</span>.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 4;\n<span class=\"kw\">int</span> y = -x;\n<span class=\"kw\">int</span> z = -y;\nConsole.WriteLine(x);\nConsole.WriteLine(y);\nConsole.WriteLine(z);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>4\n-4\n4</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>after</th><th>after</th><th>after</th></tr>\n    <tr><td>int x = 4;</td><td class=\"mono\">x=4</td><td class=\"mono\">-</td><td class=\"mono\">-</td></tr>\n    <tr><td>int y = -x;</td><td class=\"mono\">x=4</td><td class=\"mono\">y=-4</td><td class=\"mono\">-</td></tr>\n    <tr><td>int z = -y;</td><td class=\"mono\">x=4</td><td class=\"mono\">y=-4</td><td class=\"mono\">z=4</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "incdec",
     "title": "الزيادة والنقص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Increment and decrement <span class=\"g\">الزيادة والنقص</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.9</span>\n  <span class=\"lead\">البادئة واللاحقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The increment operator <span class=\"mth\">++</span> increases a variable by one and the decrement operator <span class=\"mth\">--</span> decreases it by one. The difference between the prefix and the postfix form appears only when the value is used.</p>\n  </div>\n  <div class=\"ar\">معامل الزيادة <span class=\"mth\">++</span> بيزوّد المتغير واحد، ومعامل النقص <span class=\"mth\">--</span> بينقصه واحد. والفرق بين البادئة واللاحقة بيظهر بس لما القيمة تتستخدم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Form</th><th>Syntax</th><th>Meaning</th></tr>\n    <tr><td>Prefix ++</td><td class=\"mono\">++x</td><td class=\"mono\">increments first, then returns the new value</td></tr>\n    <tr><td>Prefix --</td><td class=\"mono\">--x</td><td class=\"mono\">decrements first, then returns the new value</td></tr>\n    <tr><td>Postfix ++</td><td class=\"mono\">x++</td><td class=\"mono\">returns the old value, then increments</td></tr>\n    <tr><td>Postfix --</td><td class=\"mono\">x--</td><td class=\"mono\">returns the old value, then decrements</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>On a line of its own, <span class=\"mth\">x++;</span> and <span class=\"mth\">++x;</span> do exactly the same thing.</p>\n  </div>\n  <div class=\"ar\">في سطر لوحده، <span class=\"mth\">x++;</span> و<span class=\"mth\">++x;</span> بيعملوا نفس الحاجة بالظبط.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5;\n<span class=\"kw\">int</span> y = ++x;\nConsole.WriteLine(x);\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>6\n6</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>after</th><th>after</th></tr>\n    <tr><td>int x = 5;</td><td class=\"mono\">x=5</td><td class=\"mono\">-</td></tr>\n    <tr><td>int y = ++x;</td><td class=\"mono\">x=6</td><td class=\"mono\">y=6</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Prefix: line 2 increments x to 6 first, then assigns, so both are 6.</p>\n  </div>\n  <div class=\"ar\">البادئة: السطر ٢ بيزوّد x لـ ٦ الأول، وبعدها بيسند، فالاتنين ٦.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5;\n<span class=\"kw\">int</span> y = x++;\nConsole.WriteLine(x);\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>6\n5</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>after</th><th>after</th></tr>\n    <tr><td>int x = 5;</td><td class=\"mono\">x=5</td><td class=\"mono\">-</td></tr>\n    <tr><td>int y = x++;</td><td class=\"mono\">x=6</td><td class=\"mono\">y=5</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Postfix: line 2 assigns the old value 5 to y first, then increments x to 6. The <span class=\"mth\">--</span> operator behaves the same way but decreases by one.</p>\n  </div>\n  <div class=\"ar\">اللاحقة: السطر ٢ بيسند القيمة القديمة ٥ لـ y الأول، وبعدها بيزوّد x لـ ٦. و<span class=\"mth\">--</span> نفس السلوك لكن بينقص واحد.</div>\n</div>"
    },
    {
     "id": "pfxex",
     "title": "البادئة واللاحقة جنب بعض",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Prefix against postfix, side by side <span class=\"g\">البادئة واللاحقة جنب بعض</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.10</span>\n  <span class=\"lead\">كل سطر يبدأ من x = 5.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Each row starts again from <span class=\"mth\">x = 5</span>. Work out the two columns before you look at the answers.</p>\n  </div>\n  <div class=\"ar\">كل سطر بيبدأ من جديد من <span class=\"mth\">x = 5</span>. احسب العمودين قبل ما تشوف الإجابات.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Code</th><th>x afterwards</th><th>y afterwards</th></tr>\n    <tr><td>int y = ++x;</td><td class=\"mono\">6</td><td class=\"mono\">6</td></tr>\n    <tr><td>int y = x++;</td><td class=\"mono\">6</td><td class=\"mono\">5</td></tr>\n    <tr><td>int y = --x;</td><td class=\"mono\">4</td><td class=\"mono\">4</td></tr>\n    <tr><td>int y = x--;</td><td class=\"mono\">4</td><td class=\"mono\">5</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Best practice: if you only want to increment a variable, write <span class=\"mth\">x++;</span> or <span class=\"mth\">++x;</span> as a statement on its own. Avoid <span class=\"mth\">x = x++;</span>, because the assignment writes the old value back and wipes out the increment.</p>\n  </div>\n  <div class=\"ar\">أفضل ممارسة: لو عايز تزوّد متغير بس، اكتب <span class=\"mth\">x++;</span> أو <span class=\"mth\">++x;</span> في سطر لوحده. واتجنّب <span class=\"mth\">x = x++;</span>، لأن الإسناد بيرجّع القيمة القديمة ويمسح الزيادة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5;\nx = x++;\n<span class=\"kw\">int</span> y = x;\nConsole.WriteLine(x);\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5\n5</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>after</th><th>note</th></tr>\n    <tr><td>int x = 5;</td><td class=\"mono\">x=5</td><td class=\"mono\">-</td></tr>\n    <tr><td>x = x++;</td><td class=\"mono\">x=5</td><td class=\"mono\">the old value is written back</td></tr>\n    <tr><td>int y = x;</td><td class=\"mono\">x=5</td><td class=\"mono\">y=5</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slide shows the hidden steps: <span class=\"mth\">int temp = x;</span> saves 5, <span class=\"mth\">x = x + 1;</span> makes x 6, then <span class=\"mth\">x = temp;</span> puts 5 back. That is why the value does not change.</p>\n  </div>\n  <div class=\"ar\">السلايد بتوضّح الخطوات المخفية: <span class=\"mth\">int temp = x;</span> بيحفظ ٥، و<span class=\"mth\">x = x + 1;</span> بيخلّي x = ٦، وبعدها <span class=\"mth\">x = temp;</span> بيرجّع ٥. وعشان كده القيمة مش بتتغير.</div>\n</div>"
    },
    {
     "id": "exprstmt",
     "title": "مش كل تعبير جملة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Not every expression is a statement <span class=\"g\">مش كل تعبير جملة</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.11</span>\n  <span class=\"lead\">خطأ CS0201.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Except for assignment, a method call, increment and decrement, an expression cannot stand alone as a statement. Writing <span class=\"mth\">x + y;</span> on its own is a compile error, CS0201, because the program computes a value and then throws it away.</p>\n  </div>\n  <div class=\"ar\">ما عدا الإسناد واستدعاء الدالة والزيادة والنقص، التعبير مينفعش يبقى جملة لوحده. وكتابة <span class=\"mth\">x + y;</span> لوحدها خطأ في التجميع، CS0201، لأن البرنامج بيحسب قيمة وبعدها يرميها.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5, y = 3;\nx + y;              <span class=\"cm\">// Compile error CS0201</span>\nConsole.WriteLine(x + y);   <span class=\"cm\">// valid</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>line 2: does not compile (CS0201)\nline 3: prints 8</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Valid statements are: a declaration (<span class=\"mth\">int x = 5;</span>), an assignment (<span class=\"mth\">x = x + 1;</span>), a call (<span class=\"mth\">Console.WriteLine(x + 2);</span>) and an increment (<span class=\"mth\">x++;</span>).</p>\n  </div>\n  <div class=\"ar\">الجمل الصحيحة هي: التصريح (<span class=\"mth\">int x = 5;</span>)، والإسناد (<span class=\"mth\">x = x + 1;</span>)، والاستدعاء (<span class=\"mth\">Console.WriteLine(x + 2);</span>)، والزيادة (<span class=\"mth\">x++;</span>).</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة والأخطاء المتوقعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap and the errors to expect <span class=\"g\">مراجعة والأخطاء المتوقعة</span></h2>\n  <span class=\"en2\">Lecture 4 · 4.12</span>\n  <span class=\"lead\">كل الرموز في جدول واحد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap: an operator acts on operands and an expression evaluates to one value; arity is one, two or three operands; integer division truncates and the remainder takes the sign of the left operand; both operands take the same type, with narrower types widened to int or to the wider operand; <span class=\"mth\">byte</span> arithmetic produces an <span class=\"mth\">int</span>; division by the constant 0 does not compile while division by a zero variable throws at run time; doubles give Infinity and NaN instead of throwing; <span class=\"mth\">+=</span> is shorthand for updating with the current value; prefix changes the value before it is used and postfix after; and a bare expression is not a statement.</p>\n  </div>\n  <div class=\"ar\">المراجعة: المعامل بيشتغل على معاملات عليه والتعبير بيطلع قيمة واحدة؛ وعدد المعاملات واحد أو اتنين أو تلاتة؛ وقسمة الأعداد الصحيحة بتقطع والباقي بياخد إشارة الشمال؛ والمعاملين بيبقوا نفس النوع والأضيق بيتوسّع لـ int أو للأوسع؛ وحساب الـ <span class=\"mth\">byte</span> بيطلع <span class=\"mth\">int</span>؛ والقسمة على الصفر الثابت مش بتتجمّع، والقسمة على متغير صفر بترمي وقت التشغيل؛ والـ double بيدي Infinity و NaN بدل ما يرمي؛ و<span class=\"mth\">+=</span> اختصار للتحديث بالقيمة الحالية؛ والبادئة بتغيّر القيمة قبل استخدامها واللاحقة بعده؛ والتعبير العريان مش جملة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Code</th><th>What goes wrong</th><th>Fix</th></tr>\n    <tr><td>x + y;</td><td class=\"mono\">CS0201 compile error</td><td class=\"mono\">use it: Console.WriteLine(x + y);</td></tr>\n    <tr><td>byte d = a + b;</td><td class=\"mono\">int result into byte</td><td class=\"mono\">int c = a + b; or cast</td></tr>\n    <tr><td>int q = 7 / 2;</td><td class=\"mono\">3, not 3.5</td><td class=\"mono\">use 7.0 / 2 or cast</td></tr>\n    <tr><td>(double)(x / y)</td><td class=\"mono\">casts the result, still 2</td><td class=\"mono\">(double)x / y gives 2.5</td></tr>\n    <tr><td>a / 0</td><td class=\"mono\">compile error</td><td class=\"mono\">check the divisor</td></tr>\n    <tr><td>a / zero</td><td class=\"mono\">DivideByZeroException</td><td class=\"mono\">check the divisor</td></tr>\n    <tr><td>int y = x++;</td><td class=\"mono\">y is the old value</td><td class=\"mono\">use ++x for the new value</td></tr>\n    <tr><td>x = x++;</td><td class=\"mono\">x unchanged</td><td class=\"mono\">write x++; alone</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "An operator is:",
     "qAr": "المعامل (operator) هو:",
     "opts": [
      "a value the operation acts on",
      "a symbol that performs an operation",
      "a complete statement",
      "a variable name"
     ],
     "optsAr": [
      "قيمة العملية بتشتغل عليها",
      "رمز بينفّذ عملية",
      "جملة كاملة",
      "اسم متغير"
     ],
     "a": 1,
     "why": "The operator is the symbol; the value it acts on is the operand.",
     "whyAr": "المعامل هو الرمز؛ والقيمة اللي بيشتغل عليها هي الـ operand.",
     "sec": "vocab"
    },
    {
     "type": "mc",
     "q": "An expression always evaluates to:",
     "qAr": "التعبير دايمًا بيطلع:",
     "opts": [
      "one value",
      "two values",
      "a statement",
      "nothing"
     ],
     "optsAr": [
      "قيمة واحدة",
      "قيمتين",
      "جملة",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "An expression is operators and operands that evaluate to one value.",
     "whyAr": "التعبير معاملات وعمليات بيطلعوا قيمة واحدة.",
     "sec": "vocab"
    },
    {
     "type": "mc",
     "q": "Which of these is a statement?",
     "qAr": "أنهي واحد في دول جملة (statement)؟",
     "opts": [
      "x + y",
      "x &gt; 5",
      "x = x + 1;",
      "a &amp;&amp; b"
     ],
     "optsAr": [
      "x + y",
      "x &gt; 5",
      "x = x + 1;",
      "a &amp;&amp; b"
     ],
     "a": 2,
     "why": "A statement ends with ; or a block, and an assignment is allowed to stand alone.",
     "whyAr": "الجملة بتنتهي بـ ; أو بلوك، والإسناد مسموح يقف لوحده.",
     "sec": "vocab"
    },
    {
     "type": "mc",
     "q": "How many operands does a ternary operator take?",
     "qAr": "المعامل الثلاثي بياخد كام معامل عليه؟",
     "opts": [
      "one",
      "two",
      "three",
      "four"
     ],
     "optsAr": [
      "واحد",
      "اتنين",
      "تلاتة",
      "أربعة"
     ],
     "a": 2,
     "why": "Ternary means three, as in condition ? a : b.",
     "whyAr": "ثلاثي معناه تلاتة، زي condition ? a : b.",
     "sec": "arity"
    },
    {
     "type": "mc",
     "q": "C#&#39;s only built-in ternary operator is:",
     "qAr": "المعامل الثلاثي الوحيد المدمج في C# هو:",
     "opts": [
      "??",
      "?:",
      "&amp;&amp;",
      "++"
     ],
     "optsAr": [
      "??",
      "?:",
      "&amp;&amp;",
      "++"
     ],
     "a": 1,
     "why": "The conditional operator ?: is the only one.",
     "whyAr": "معامل الشرط ?: هو الوحيد.",
     "sec": "arity"
    },
    {
     "type": "mc",
     "q": "7 / 2 with two ints gives:",
     "qAr": "7 / 2 مع عددين int بتدي:",
     "opts": [
      "3.5",
      "3",
      "4",
      "an error"
     ],
     "optsAr": [
      "٣.٥",
      "٣",
      "٤",
      "خطأ"
     ],
     "a": 1,
     "why": "Integer division truncates toward zero, it does not round.",
     "whyAr": "قسمة الأعداد الصحيحة بتقطع ناحية الصفر ومش بتقرّب.",
     "sec": "divmod"
    },
    {
     "type": "mc",
     "q": "7.0 / 2 gives:",
     "qAr": "7.0 / 2 بتدي:",
     "opts": [
      "3",
      "3.5",
      "3.0",
      "an error"
     ],
     "optsAr": [
      "٣",
      "٣.٥",
      "٣.٠",
      "خطأ"
     ],
     "a": 1,
     "why": "One operand is double, so the division keeps the fraction.",
     "whyAr": "معامل واحد double، فالقسمة بتحفظ الكسر.",
     "sec": "divmod"
    },
    {
     "type": "mc",
     "q": "7 % 2 equals:",
     "qAr": "7 % 2 بتساوي:",
     "opts": [
      "3",
      "1",
      "2",
      "3.5"
     ],
     "optsAr": [
      "٣",
      "١",
      "٢",
      "٣.٥"
     ],
     "a": 1,
     "why": "Modulus returns the remainder.",
     "whyAr": "معامل الباقي بيرجّع الباقي.",
     "sec": "divmod"
    },
    {
     "type": "mc",
     "q": "-7 % 3 equals:",
     "qAr": "-7 % 3 بتساوي:",
     "opts": [
      "1",
      "-1",
      "2",
      "-2"
     ],
     "optsAr": [
      "١",
      "-١",
      "٢",
      "-٢"
     ],
     "a": 1,
     "why": "The remainder takes the sign of the left operand.",
     "whyAr": "الباقي بياخد إشارة المعامل الشمال.",
     "sec": "divmod"
    },
    {
     "type": "mc",
     "q": "int x = 5, y = 2; To print 2.5 you write:",
     "qAr": "int x = 5, y = 2; عشان تطبع ٢.٥ تكتب:",
     "opts": [
      "(double)(x / y)",
      "(double)x / y",
      "x / (double)y only",
      "double(x / y)"
     ],
     "optsAr": [
      "(double)(x / y)",
      "(double)x / y",
      "x / (double)y بس",
      "double(x / y)"
     ],
     "a": 1,
     "why": "The cast must happen before the division, on one operand.",
     "whyAr": "الـ cast لازم يحصل قبل القسمة، على أحد المعاملين.",
     "sec": "divmod"
    },
    {
     "type": "mc",
     "q": "(double)(x / y) with x=5 and y=2 gives:",
     "qAr": "(double)(x / y) لما x=5 و y=2 بتدي:",
     "opts": [
      "2.5",
      "2",
      "2.0 only if y is double",
      "an error"
     ],
     "optsAr": [
      "٢.٥",
      "٢",
      "٢.٠ بس لو y double",
      "خطأ"
     ],
     "a": 1,
     "why": "The division is done as int first, so the fraction is already gone.",
     "whyAr": "القسمة بتحصل int الأول، فالكسر ضاع خلاص.",
     "sec": "divmod"
    },
    {
     "type": "mc",
     "q": "Dividing int by int gives:",
     "qAr": "قسمة int على int بتدي:",
     "opts": [
      "double",
      "int",
      "decimal",
      "depends on the values"
     ],
     "optsAr": [
      "double",
      "int",
      "decimal",
      "بيعتمد على القيم"
     ],
     "a": 1,
     "why": "The result has the same type as the operands.",
     "whyAr": "النتيجة نفس نوع المعاملين.",
     "sec": "sametype"
    },
    {
     "type": "mc",
     "q": "With mixed int and double, the compiler:",
     "qAr": "مع int و double مع بعض، المترجم:",
     "opts": [
      "narrows the double to int",
      "widens the int to double",
      "stops with an error",
      "rounds the int"
     ],
     "optsAr": [
      "بيضيّق الـ double لـ int",
      "بيوسّع الـ int لـ double",
      "بيوقف بخطأ",
      "بيقرّب الـ int"
     ],
     "a": 1,
     "why": "Implicit conversion only widens, never narrows.",
     "whyAr": "التحويل الضمني بيوسّع بس ومش بيضيّق.",
     "sec": "sametype"
    },
    {
     "type": "mc",
     "q": "byte a = 200, b = 200; int c = a + b; The value of c is:",
     "qAr": "byte a = 200, b = 200; int c = a + b; قيمة c هي:",
     "opts": [
      "400",
      "144",
      "255",
      "an error"
     ],
     "optsAr": [
      "٤٠٠",
      "١٤٤",
      "٢٥٥",
      "خطأ"
     ],
     "a": 0,
     "why": "Both bytes widen to int, so the int addition gives 400 with no overflow.",
     "whyAr": "الاتنين بيتوسّعوا لـ int، فالجمع بـ int بيدي ٤٠٠ بدون تجاوز.",
     "sec": "sametype"
    },
    {
     "type": "mc",
     "q": "byte e = (byte)(a + b); with a and b at 200 gives:",
     "qAr": "byte e = (byte)(a + b); لما a و b بـ ٢٠٠ بتدي:",
     "opts": [
      "400",
      "144",
      "an error",
      "0"
     ],
     "optsAr": [
      "٤٠٠",
      "١٤٤",
      "خطأ",
      "٠"
     ],
     "a": 1,
     "why": "400 % 256 = 144, because a byte holds only 256 values.",
     "whyAr": "400 % 256 = 144، لأن الـ byte بيشيل ٢٥٦ قيمة بس.",
     "sec": "sametype"
    },
    {
     "type": "mc",
     "q": "char c = 'A'; int i = c + 1; The value of i is:",
     "qAr": "char c = 'A'; int i = c + 1; قيمة i هي:",
     "opts": [
      "'B'",
      "66",
      "65",
      "an error"
     ],
     "optsAr": [
      "'B'",
      "٦٦",
      "٦٥",
      "خطأ"
     ],
     "a": 1,
     "why": "char widens to int, and the code of A is 65.",
     "whyAr": "الـ char بيتوسّع لـ int، وكود A هو ٦٥.",
     "sec": "sametype"
    },
    {
     "type": "mc",
     "q": "If you want the letter B you write:",
     "qAr": "لو عايز الحرف B تكتب:",
     "opts": [
      "char c2 = c1 + 1;",
      "char c2 = (char)(c1 + 1);",
      "int c2 = c1 + 1;",
      "char c2 = 'A' + 1;"
     ],
     "optsAr": [
      "char c2 = c1 + 1;",
      "char c2 = (char)(c1 + 1);",
      "int c2 = c1 + 1;",
      "char c2 = 'A' + 1;"
     ],
     "a": 1,
     "why": "The sum is an int, so it needs a cast back to char.",
     "whyAr": "الناتج int، فمحتاج cast راجع لـ char.",
     "sec": "sametype"
    },
    {
     "type": "mc",
     "q": "a / 0 where a is an int causes:",
     "qAr": "a / 0 لما a يكون int بيسبب:",
     "opts": [
      "DivideByZeroException at run time",
      "a compile error",
      "Infinity",
      "0"
     ],
     "optsAr": [
      "DivideByZeroException وقت التشغيل",
      "خطأ في التجميع",
      "Infinity",
      "٠"
     ],
     "a": 1,
     "why": "A constant zero divisor is caught by the compiler.",
     "whyAr": "المقسوم عليه صفر ثابت بيتكشفه المترجم.",
     "sec": "pitfalls"
    },
    {
     "type": "mc",
     "q": "a / zero where zero is a variable holding 0 causes:",
     "qAr": "a / zero لما zero يكون متغير فيه ٠ بيسبب:",
     "opts": [
      "a compile error",
      "DivideByZeroException at run time",
      "Infinity",
      "-1"
     ],
     "optsAr": [
      "خطأ في التجميع",
      "DivideByZeroException وقت التشغيل",
      "Infinity",
      "-١"
     ],
     "a": 1,
     "why": "With a variable the compiler cannot know, so it throws at run time.",
     "whyAr": "مع متغير المترجم مش عارف، فبيرمي وقت التشغيل.",
     "sec": "pitfalls"
    },
    {
     "type": "mc",
     "q": "int big = int.MaxValue; big + 1 gives:",
     "qAr": "int big = int.MaxValue; big + 1 بتدي:",
     "opts": [
      "2147483648",
      "-2147483648",
      "an exception",
      "0"
     ],
     "optsAr": [
      "٢١٤٧٤٨٣٦٤٨",
      "-٢١٤٧٤٨٣٦٤٨",
      "استثناء",
      "٠"
     ],
     "a": 1,
     "why": "Overflow wraps around silently, with no exception.",
     "whyAr": "التجاوز بيلف بهدوء، من غير استثناء.",
     "sec": "pitfalls"
    },
    {
     "type": "mc",
     "q": "double d = 7.0; d / 0 gives:",
     "qAr": "double d = 7.0; d / 0 بتدي:",
     "opts": [
      "DivideByZeroException",
      "Infinity",
      "NaN",
      "0"
     ],
     "optsAr": [
      "DivideByZeroException",
      "Infinity",
      "NaN",
      "٠"
     ],
     "a": 1,
     "why": "Double division by zero does not throw.",
     "whyAr": "قسمة الـ double على صفر مش بترمي.",
     "sec": "pitfalls"
    },
    {
     "type": "mc",
     "q": "0.0 / 0 gives:",
     "qAr": "0.0 / 0 بتدي:",
     "opts": [
      "Infinity",
      "-Infinity",
      "NaN",
      "0"
     ],
     "optsAr": [
      "Infinity",
      "-Infinity",
      "NaN",
      "٠"
     ],
     "a": 2,
     "why": "Zero over zero is Not a Number.",
     "whyAr": "صفر على صفر بتبقى Not a Number.",
     "sec": "pitfalls"
    },
    {
     "type": "mc",
     "q": "x += 5 is the same as:",
     "qAr": "x += 5 نفس:",
     "opts": [
      "x = 5",
      "x = x + 5",
      "x + 5",
      "x = 5 + 5"
     ],
     "optsAr": [
      "x = 5",
      "x = x + 5",
      "x + 5",
      "x = 5 + 5"
     ],
     "a": 1,
     "why": "Compound assignment updates the variable with its own value.",
     "whyAr": "الإسناد المركّب بيحدّث المتغير بقيمته.",
     "sec": "assign"
    },
    {
     "type": "mc",
     "q": "After int x = 7; int y = x; x += 5; y -= 4; the values are:",
     "qAr": "بعد int x = 7; int y = x; x += 5; y -= 4; القيم بتبقى:",
     "opts": [
      "x=12, y=3",
      "x=12, y=7",
      "x=7, y=3",
      "x=12, y=11"
     ],
     "optsAr": [
      "x=12, y=3",
      "x=12, y=7",
      "x=7, y=3",
      "x=12, y=11"
     ],
     "a": 0,
     "why": "y copied the value of x, so the two change independently.",
     "whyAr": "y نسخ قيمة x، فالاتنين بيتغيروا مستقلين.",
     "sec": "assign"
    },
    {
     "type": "mc",
     "q": "int x = 4; int y = -x; The value of y is:",
     "qAr": "int x = 4; int y = -x; قيمة y هي:",
     "opts": [
      "4",
      "-4",
      "0",
      "an error"
     ],
     "optsAr": [
      "٤",
      "-٤",
      "٠",
      "خطأ"
     ],
     "a": 1,
     "why": "Unary minus negates the value.",
     "whyAr": "السالب الأحادي بيعكس القيمة.",
     "sec": "sign"
    },
    {
     "type": "mc",
     "q": "With x = 5, after int y = ++x; the values are:",
     "qAr": "لما x = 5، بعد int y = ++x; القيم بتبقى:",
     "opts": [
      "x=6, y=6",
      "x=6, y=5",
      "x=5, y=6",
      "x=5, y=5"
     ],
     "optsAr": [
      "x=6, y=6",
      "x=6, y=5",
      "x=5, y=6",
      "x=5, y=5"
     ],
     "a": 0,
     "why": "Prefix increments first, then returns the new value.",
     "whyAr": "البادئة بتزوّد الأول وبعدها بترجّع القيمة الجديدة.",
     "sec": "incdec"
    },
    {
     "type": "mc",
     "q": "With x = 5, after int y = x++; the values are:",
     "qAr": "لما x = 5، بعد int y = x++; القيم بتبقى:",
     "opts": [
      "x=6, y=6",
      "x=6, y=5",
      "x=5, y=5",
      "x=5, y=6"
     ],
     "optsAr": [
      "x=6, y=6",
      "x=6, y=5",
      "x=5, y=5",
      "x=5, y=6"
     ],
     "a": 1,
     "why": "Postfix returns the old value first, then increments.",
     "whyAr": "اللاحقة بترجّع القيمة القديمة الأول وبعدها بتزوّد.",
     "sec": "incdec"
    },
    {
     "type": "mc",
     "q": "With x = 5, after int y = --x; the values are:",
     "qAr": "لما x = 5، بعد int y = --x; القيم بتبقى:",
     "opts": [
      "x=4, y=4",
      "x=4, y=5",
      "x=5, y=4",
      "x=6, y=6"
     ],
     "optsAr": [
      "x=4, y=4",
      "x=4, y=5",
      "x=5, y=4",
      "x=6, y=6"
     ],
     "a": 0,
     "why": "Prefix decrement decrements first.",
     "whyAr": "النقص البادئ بينقص الأول.",
     "sec": "pfxex"
    },
    {
     "type": "mc",
     "q": "With x = 5, after int y = x--; the values are:",
     "qAr": "لما x = 5، بعد int y = x--; القيم بتبقى:",
     "opts": [
      "x=4, y=4",
      "x=4, y=5",
      "x=5, y=4",
      "x=5, y=5"
     ],
     "optsAr": [
      "x=4, y=4",
      "x=4, y=5",
      "x=5, y=4",
      "x=5, y=5"
     ],
     "a": 1,
     "why": "Postfix returns the old value 5, then x becomes 4.",
     "whyAr": "اللاحقة بترجّع ٥ القديمة، وبعدها x بيبقى ٤.",
     "sec": "pfxex"
    },
    {
     "type": "mc",
     "q": "int x = 5; x = x++; After this, x is:",
     "qAr": "int x = 5; x = x++; بعد كده x بتبقى:",
     "opts": [
      "6",
      "5",
      "4",
      "an error"
     ],
     "optsAr": [
      "٦",
      "٥",
      "٤",
      "خطأ"
     ],
     "a": 1,
     "why": "The assignment writes the old value back over the increment.",
     "whyAr": "الإسناد بيرجّع القيمة القديمة فوق الزيادة.",
     "sec": "pfxex"
    },
    {
     "type": "mc",
     "q": "Writing x + y; as a line on its own:",
     "qAr": "كتابة x + y; في سطر لوحده:",
     "opts": [
      "compiles and does nothing",
      "is a compile error CS0201",
      "is a runtime error",
      "prints the sum"
     ],
     "optsAr": [
      "بتتجمّع ومبتعملش حاجة",
      "خطأ في التجميع CS0201",
      "خطأ وقت التشغيل",
      "بتطبع المجموع"
     ],
     "a": 1,
     "why": "Only assignment, a call, increment and decrement may stand alone.",
     "whyAr": "الإسناد والاستدعاء والزيادة والنقص بس اللي يقفوا لوحدهم.",
     "sec": "exprstmt"
    }
   ]
  },
  {
   "n": 5,
   "id": "l5",
   "title": "المعاملات (٢)",
   "en": "Operators, Part 2 · Comparisons, Logic, ?:, Bits, Strings",
   "kicker": "المحاضرة ٥ · CS101 · PROGRAMMING",
   "h1": "المعاملات: المقارنة والمنطق والشرط والبتّي والنصوص",
   "sub": "مخرجات المقارنة، والأنواع اللي بتتقارن، والطفو التقريبي، والمنطقية والتقييم القصير، ومعامل الشرط، والبتّي، والنصوص، والأولوية.",
   "sections": [
    {
     "id": "cmp",
     "title": "معاملات المقارنة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Comparison operators <span class=\"g\">معاملات المقارنة</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.1</span>\n  <span class=\"lead\">النتيجة دايمًا bool.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Comparison operators compare two values, two arithmetic expressions, or an expression and a value, to decide whether a condition is true or false. A <b>condition</b> is an expression that evaluates to a Boolean value.</p>\n  </div>\n  <div class=\"ar\">معاملات المقارنة بتقارن قيمتين، أو تعبيرين حسابيين، أو تعبير وقيمة، عشان تحدد إذا كان الشرط صح ولا غلط. و<b>الشرط</b> (condition) هو تعبير بيطلع قيمة منطقية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Operator</th><th>Name</th><th>Example</th><th>Result (x = 5, y = 6)</th></tr>\n    <tr><td>==</td><td class=\"mono\">Equal to</td><td class=\"mono\">x == y</td><td class=\"mono\">false</td></tr>\n    <tr><td>!=</td><td class=\"mono\">Not equal to</td><td class=\"mono\">x != y</td><td class=\"mono\">true</td></tr>\n    <tr><td>&gt;</td><td class=\"mono\">Greater than</td><td class=\"mono\">x &gt; y</td><td class=\"mono\">false</td></tr>\n    <tr><td>&lt;</td><td class=\"mono\">Less than</td><td class=\"mono\">x &lt; y</td><td class=\"mono\">true</td></tr>\n    <tr><td>&gt;=</td><td class=\"mono\">Greater than or equal to</td><td class=\"mono\">x &gt;= y</td><td class=\"mono\">false</td></tr>\n    <tr><td>&lt;=</td><td class=\"mono\">Less than or equal to</td><td class=\"mono\">x &lt;= y</td><td class=\"mono\">true</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The result of a comparison is always a Boolean value, and you can store it in a variable. A common exam trap is writing <span class=\"mth\">=</span> where <span class=\"mth\">==</span> belongs: <span class=\"mth\">=</span> assigns, <span class=\"mth\">==</span> compares.</p>\n  </div>\n  <div class=\"ar\">نتيجة المقارنة دايمًا قيمة منطقية، وتقدر تخزّنها في متغير. وفخ مشهور في الامتحان إنك تكتب <span class=\"mth\">=</span> مكان <span class=\"mth\">==</span>: الأولى بتسند والتانية بتقارن.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5, y = 6;\n<span class=\"kw\">bool</span> result = x &gt; y;\nConsole.WriteLine(result);\nConsole.WriteLine(x == y);\nConsole.WriteLine(x != y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>False\nFalse\nTrue</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>after</th><th>after</th><th>after</th></tr>\n    <tr><td>int x = 5, y = 6;</td><td class=\"mono\">x=5</td><td class=\"mono\">y=6</td><td class=\"mono\">-</td></tr>\n    <tr><td>bool result = x > y;</td><td class=\"mono\">x=5</td><td class=\"mono\">y=6</td><td class=\"mono\">result=False</td></tr>\n    <tr><td>x == y</td><td class=\"mono\">x=5</td><td class=\"mono\">y=6</td><td class=\"mono\">prints False</td></tr>\n    <tr><td>x != y</td><td class=\"mono\">x=5</td><td class=\"mono\">y=6</td><td class=\"mono\">prints True</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "cmpbool",
     "title": "ناتج المقارنة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What a comparison returns <span class=\"g\">ناتج المقارنة</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.2</span>\n  <span class=\"lead\">قيمة منطقية واحدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A comparison expression is one type of Boolean expression, and it can be used as a condition. It can compare a value with a value (<span class=\"mth\">10 &gt; 5</span>), an expression with a value (<span class=\"mth\">x + 2 &gt; 10</span>), or an expression with an expression (<span class=\"mth\">x + 2 &gt; y * 3</span>).</p>\n  </div>\n  <div class=\"ar\">تعبير المقارنة نوع من التعبيرات المنطقية، وينفع يستخدم كشرط. ويقدر يقارن قيمة بقيمة (<span class=\"mth\">10 &gt; 5</span>)، أو تعبير بقيمة (<span class=\"mth\">x + 2 &gt; 10</span>)، أو تعبير بتعبير (<span class=\"mth\">x + 2 &gt; y * 3</span>).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An arithmetic expression gives a <b>numeric</b> value; a comparison expression gives a <b>Boolean</b> value. In the example, <span class=\"mth\">x + y</span> with x = 5 and y = 6 gives the number 11, while <span class=\"mth\">x &gt; y</span> gives false.</p>\n  </div>\n  <div class=\"ar\">التعبير الحسابي بيطلع قيمة <b>رقمية</b>، وتعبير المقارنة بيطلع قيمة <b>منطقية</b>. في المثال، <span class=\"mth\">x + y</span> لما x = 5 و y = 6 بتدي الرقم ١١، أما <span class=\"mth\">x &gt; y</span> فبتدي false.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5, y = 6;\n<span class=\"kw\">int</span> a = x + y;\n<span class=\"kw\">bool</span> b = x &gt; y;\nConsole.WriteLine(a);\nConsole.WriteLine(b);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>11\nFalse</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two types are compared here that look different but are not: <span class=\"mth\">3L</span> is a long and <span class=\"mth\">4</span> is an int. The comparison compiles because the int is promoted to long first, then <span class=\"mth\">3L &gt; 4L</span> is false.</p>\n  </div>\n  <div class=\"ar\">فيه نوعين هنا بيبانوا مختلفين وهما مش كده: <span class=\"mth\">3L</span> من نوع long و<span class=\"mth\">4</span> من نوع int. المقارنة بتتجمّع لأن الـ int بيتوسّع لـ long الأول، وبعدها <span class=\"mth\">3L &gt; 4L</span> بتدي false.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.WriteLine(3L &gt; 4);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>False</div>"
    },
    {
     "id": "cmptypes",
     "title": "مقارنة أنواع مختلفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Comparing values of different data types <span class=\"g\">مقارنة أنواع مختلفة</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.3</span>\n  <span class=\"lead\">مش كل الأنواع بتتقارن بكل الرموز.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Numbers compare with all six operators, characters compare with all six (by character code), but strings and Booleans compare only with <span class=\"mth\">==</span> and <span class=\"mth\">!=</span>. Writing <span class=\"mth\">a &lt; b</span> on two strings is a compile error.</p>\n  </div>\n  <div class=\"ar\">الأرقام بتتقارن بالرموز الستة كلها، والحروف بتتقارن بالستة (بكود الحرف)، لكن النصوص والقيم المنطقية بتتقارن بـ <span class=\"mth\">==</span> و<span class=\"mth\">!=</span> بس. وكتابة <span class=\"mth\">a &lt; b</span> على نصين خطأ في التجميع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Data type</th><th>==</th><th>!=</th><th>&lt;</th><th>&gt;</th><th>&lt;=</th><th>&gt;=</th></tr>\n    <tr><td>Integer (int)</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td></tr>\n    <tr><td>Floating-point (float, double)</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td></tr>\n    <tr><td>Decimal (decimal)</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td></tr>\n    <tr><td>Character (char)</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td></tr>\n    <tr><td>String (string)</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✗</td><td class=\"mono\">✗</td><td class=\"mono\">✗</td><td class=\"mono\">✗</td></tr>\n    <tr><td>Boolean (bool)</td><td class=\"mono\">✓</td><td class=\"mono\">✓</td><td class=\"mono\">✗</td><td class=\"mono\">✗</td><td class=\"mono\">✗</td><td class=\"mono\">✗</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 5;\nConsole.WriteLine(x &gt; 3);\n<span class=\"kw\">char</span> a = <span class=\"st\">'A'</span>;\nConsole.WriteLine(a &lt; <span class=\"st\">'B'</span>);\n<span class=\"kw\">string</span> s1 = <span class=\"st\">\"Hello\"</span>, s2 = <span class=\"st\">\"Hello\"</span>;\nConsole.WriteLine(s1 == s2);\n<span class=\"kw\">bool</span> b1 = <span class=\"kw\">true</span>, b2 = <span class=\"kw\">false</span>;\nConsole.WriteLine(b1 != b2);\n<span class=\"kw\">string</span> p = <span class=\"st\">\"Apple\"</span>, q = <span class=\"st\">\"Banana\"</span>;\nConsole.WriteLine(p &lt; q);   <span class=\"cm\">// compile error</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>True\nTrue\nTrue\nTrue\nthen the last line does not compile</div>"
    },
    {
     "id": "floats",
     "title": "الأعداد الحقيقية تقريبية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Real numbers are approximate <span class=\"g\">الأعداد الحقيقية تقريبية</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.4</span>\n  <span class=\"lead\">ليه 0.1 + 0.2 != 0.3.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The decimal number 0.1 has a repeating binary representation, so a double cannot store it exactly. Its binary form is 0.0001100110011001100110011... and the pattern repeats forever, so the computer stores the nearest value it can. Just as 1/3 cannot be written exactly in base 10, 0.1 cannot be written exactly in base 2.</p>\n  </div>\n  <div class=\"ar\">الرقم العشري ٠.١ تمثيله الثنائي مكرر، فالـ double مش قادر يخزنه بالظبط. شكله الثنائي 0.0001100110011001100110011... والنمط بيكرر للأبد، فالكمبيوتر بيخزّن أقرب قيمة يقدر عليها. وزي ما ١/٣ مش بيتكتب بالظبط في الأساس ١٠، الـ ٠.١ مش بيتكتب بالظبط في الأساس ٢.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.WriteLine(0.5 + 0.25 == 0.75);\nConsole.WriteLine((0.1 + 0.2) == 0.3);\nConsole.WriteLine(0.1 + 0.2);\nConsole.WriteLine(0.1m + 0.2m == 0.3m);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>True\nFalse\n0.30000000000000004\nTrue</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The third line looks like 0.3 because printing rounds it, but the stored value is not 0.3. <span class=\"mth\">decimal</span> represents 0.1, 0.2 and 0.3 exactly, so their comparison returns true.</p>\n  </div>\n  <div class=\"ar\">السطر التالت بيبان ٠.٣ لأن الطباعة بتقرّب، لكن القيمة المخزّنة مش ٠.٣. والـ <span class=\"mth\">decimal</span> بيمثل ٠.١ و٠.٢ و٠.٣ بالظبط، فمقارنتهم بترجّع true.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To see the real digits, print with <span class=\"mth\">ToString(\"G17\")</span>, which shows up to 17 significant digits.</p>\n  </div>\n  <div class=\"ar\">عشان تشوف الأرقام الحقيقية، اطبع بـ <span class=\"mth\">ToString(\"G17\")</span> اللي بيوضّح لحد ١٧ رقم معنوي.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.WriteLine((0.1).ToString(\"G17\"));\nConsole.WriteLine((0.2).ToString(\"G17\"));\nConsole.WriteLine((0.3).ToString(\"G17\"));\nConsole.WriteLine((0.1 + 0.2).ToString(\"G17\"));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0.10000000000000001\n0.20000000000000001\n0.29999999999999999\n0.30000000000000004</div>"
    },
    {
     "id": "logic",
     "title": "المعاملات المنطقية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Logical operators <span class=\"g\">المعاملات المنطقية</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.5</span>\n  <span class=\"lead\">تلاتة، وجداول الحقيقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Logical operators combine two Boolean expressions or reverse one. <span class=\"mth\">&amp;&amp;</span> is true only if both sides are true, <span class=\"mth\">||</span> is false only if both sides are false, and <span class=\"mth\">!</span> flips true and false.</p>\n  </div>\n  <div class=\"ar\">المعاملات المنطقية بتجمع تعبيرين منطقيين أو بتعكس واحد. <span class=\"mth\">&amp;&amp;</span> بتبقى true بس لو الطرفين true، و<span class=\"mth\">||</span> بتبقى false بس لو الطرفين false، و<span class=\"mth\">!</span> بتقلب true و false.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Operand 1</th><th>Operand 2</th><th>AND (&amp;&amp;)</th><th>OR (||)</th></tr>\n    <tr><td>false</td><td class=\"mono\">false</td><td class=\"mono\">false</td><td class=\"mono\">false</td></tr>\n    <tr><td>false</td><td class=\"mono\">true</td><td class=\"mono\">false</td><td class=\"mono\">true</td></tr>\n    <tr><td>true</td><td class=\"mono\">false</td><td class=\"mono\">false</td><td class=\"mono\">true</td></tr>\n    <tr><td>true</td><td class=\"mono\">true</td><td class=\"mono\">true</td><td class=\"mono\">true</td></tr>\n    </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Operand</th><th>NOT (!)</th></tr>\n    <tr><td>false</td><td class=\"mono\">true</td></tr>\n    <tr><td>true</td><td class=\"mono\">false</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> age = 20;\n<span class=\"kw\">char</span> ch = <span class=\"st\">'y'</span>;\n<span class=\"kw\">int</span> x = 3;\n<span class=\"kw\">bool</span> adult = age &gt;= 18 &amp;&amp; age &lt;= 60;\n<span class=\"kw\">bool</span> yes = (ch == <span class=\"st\">'y'</span> || ch == <span class=\"st\">'Y'</span>);\n<span class=\"kw\">bool</span> notGreaterThanFive = !(x &gt; 5);\nConsole.WriteLine(adult);\nConsole.WriteLine(yes);\nConsole.WriteLine(notGreaterThanFive);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>True\nTrue\nTrue</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Statement</th><th>Value</th><th>Why</th></tr>\n    <tr><td>bool adult = ...</td><td class=\"mono\">adult=True</td><td class=\"mono\">20 between 18 and 60</td></tr>\n    <tr><td>bool yes = ...</td><td class=\"mono\">yes=True</td><td class=\"mono\">ch equals y</td></tr>\n    <tr><td>bool notGreaterThanFive = ...</td><td class=\"mono\">True</td><td class=\"mono\">3 > 5 is false, and !false is true</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "shortcircuit",
     "title": "التقييم القصير",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Short-circuit evaluation <span class=\"g\">التقييم القصير</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.6</span>\n  <span class=\"lead\">الطرف اليمين ممكن ما يتنفّذش.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">&amp;&amp;</span> and <span class=\"mth\">||</span> evaluate the right operand only when the left operand has not already decided the result: <span class=\"mth\">false &amp;&amp; anything</span> is false and the right side is skipped, and <span class=\"mth\">true || anything</span> is true and the right side is skipped. The conditional operator <span class=\"mth\">?:</span> also evaluates only one of its two branches.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">&amp;&amp;</span> و<span class=\"mth\">||</span> بيقيّموا الطرف اليمين بس لما الطرف الشمال مايكونش حسم النتيجة: <span class=\"mth\">false &amp;&amp; anything</span> بتبقى false واليمين بيتخطّى، و<span class=\"mth\">true || anything</span> بتبقى true واليمين بيتخطّى. ومعامل الشرط <span class=\"mth\">?:</span> كمان بيقيّم فرع واحد بس من الاتنين.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 10, y = 0;\n<span class=\"kw\">bool</span> ok = y != 0 &amp;&amp; x / y &gt; 2;\nConsole.WriteLine(ok);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>False</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>No exception, because <span class=\"mth\">y != 0</span> is false and the division is never evaluated. That guard is the standard way to avoid <span class=\"mth\">DivideByZeroException</span>.</p>\n  </div>\n  <div class=\"ar\">مفيش استثناء، لأن <span class=\"mth\">y != 0</span> بتبقى false والقسمة ما بتتنفّذش. والحاجز ده هو الطريقة المعتادة لتجنّب <span class=\"mth\">DivideByZeroException</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">&amp;</span> and <span class=\"mth\">|</span> also work on bool, but they never short-circuit: both sides always run. A <b>side effect</b> is an action that changes state, such as <span class=\"mth\">++count</span>, so the difference is visible.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">&amp;</span> و<span class=\"mth\">|</span> كمان بيشتغلوا على bool، لكنهم مابيعملوش تقييم قصير: الطرفين بيتنفّذوا دايمًا. والـ <b>side effect</b> فعل بيغيّر الحالة، زي <span class=\"mth\">++count</span>، فالفرق بيبان.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> count = 0;\n<span class=\"kw\">bool</span> flag = <span class=\"kw\">false</span>;\n<span class=\"kw\">bool</span> a = flag &amp;&amp; (++count &gt; 0);\nConsole.WriteLine(count);\n<span class=\"kw\">bool</span> b = flag &amp; (++count &gt; 0);\nConsole.WriteLine(count);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0\n1</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>State</th><th>Note</th></tr>\n    <tr><td>bool a = flag && (++count > 0);</td><td class=\"mono\">count=0</td><td class=\"mono\">right side skipped</td></tr>\n    <tr><td>Console.WriteLine(count);</td><td class=\"mono\">prints 0</td><td class=\"mono\">-</td></tr>\n    <tr><td>bool b = flag & (++count > 0);</td><td class=\"mono\">count=1</td><td class=\"mono\">right side evaluated</td></tr>\n    <tr><td>Console.WriteLine(count);</td><td class=\"mono\">prints 1</td><td class=\"mono\">-</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "ternary",
     "title": "معامل الشرط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The conditional operator <span class=\"g\">معامل الشرط</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.7</span>\n  <span class=\"lead\">شرط، وبعده قيمتين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The conditional operator <span class=\"mth\">?:</span> is the ternary conditional operator. It evaluates a Boolean expression and returns the first value if it is true, or the second if it is false. It is a form of conditional branching that picks one of two expressions; later you will meet <span class=\"mth\">if-else</span> for the same job.</p>\n  </div>\n  <div class=\"ar\">معامل الشرط <span class=\"mth\">?:</span> هو المعامل الثلاثي. بيقيّم تعبير منطقي وبيرجّع القيمة الأولى لو صح، والتانية لو غلط. وهو شكل من التفريع الشرطي بيختار واحد من تعبيرين؛ وهتقابل بعدين <span class=\"mth\">if-else</span> لنفس الشغل.</div>\n</div>\n\n<div class=\"cb\"><pre>condition ? expression1 : expression2</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If the condition is true the operator returns <span class=\"mth\">expression1</span>, otherwise it returns <span class=\"mth\">expression2</span>. The condition is a Boolean expression, such as a comparison or a logical expression.</p>\n  </div>\n  <div class=\"ar\">لو الشرط true المعامل بيرجّع <span class=\"mth\">expression1</span>، وغير كده بيرجّع <span class=\"mth\">expression2</span>. والشرط تعبير منطقي، زي مقارنة أو تعبير منطقي.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> score = 72;\n<span class=\"kw\">string</span> result = score &gt;= 50 ? <span class=\"st\">\"Pass\"</span> : <span class=\"st\">\"Fail\"</span>;\nConsole.WriteLine(result);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Pass</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line</th><th>State</th><th>Note</th></tr>\n    <tr><td>int score = 72;</td><td class=\"mono\">score=72</td><td class=\"mono\">-</td></tr>\n    <tr><td>score >= 50</td><td class=\"mono\">True</td><td class=\"mono\">the condition is decided</td></tr>\n    <tr><td>\"Pass\" is returned</td><td class=\"mono\">-</td><td class=\"mono\">result=\"Pass\"</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "bitwise",
     "title": "المعاملات البتّية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Bitwise operators <span class=\"g\">المعاملات البتّية</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.8</span>\n  <span class=\"lead\">بت بت، على الأعداد الصحيحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Bitwise operators work on the individual bits of integer values: <span class=\"mth\">byte</span>, <span class=\"mth\">sbyte</span>, <span class=\"mth\">short</span>, <span class=\"mth\">ushort</span>, <span class=\"mth\">int</span>, <span class=\"mth\">uint</span>, <span class=\"mth\">long</span>, <span class=\"mth\">ulong</span> and <span class=\"mth\">char</span>. The <span class=\"mth\">&amp;</span>, <span class=\"mth\">|</span> and <span class=\"mth\">^</span> operators also accept bool values, where they do logical AND, OR and XOR rather than bitwise work. The shift operators <span class=\"mth\">&lt;&lt;</span> and <span class=\"mth\">&gt;&gt;</span> work only on integer values, not on bool.</p>\n  </div>\n  <div class=\"ar\">المعاملات البتّية بتشتغل على البتات الفردية للأعداد الصحيحة: <span class=\"mth\">byte</span> و<span class=\"mth\">sbyte</span> و<span class=\"mth\">short</span> و<span class=\"mth\">ushort</span> و<span class=\"mth\">int</span> و<span class=\"mth\">uint</span> و<span class=\"mth\">long</span> و<span class=\"mth\">ulong</span> و<span class=\"mth\">char</span>. و<span class=\"mth\">&amp;</span> و<span class=\"mth\">|</span> و<span class=\"mth\">^</span> بيقبلوا bool كمان، وبيعملوا AND و OR و XOR منطقيين مش شغل بتّي. أما <span class=\"mth\">&lt;&lt;</span> و<span class=\"mth\">&gt;&gt;</span> فبيشتغلوا على الأعداد الصحيحة بس، مش على bool.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Operator</th><th>Name</th><th>Example</th><th>Result</th></tr>\n    <tr><td>~</td><td>Bitwise NOT</td><td>~x</td><td class=\"mono\">-10</td></tr>\n    <tr><td>&amp;</td><td>Bitwise AND</td><td>x &amp; y</td><td class=\"mono\">1</td></tr>\n    <tr><td>|</td><td>Bitwise OR</td><td>x | y</td><td class=\"mono\">31</td></tr>\n    <tr><td>^</td><td>Bitwise XOR</td><td>x ^ y</td><td class=\"mono\">30</td></tr>\n    <tr><td>&lt;&lt;</td><td>Left shift</td><td>x &lt;&lt; 2</td><td class=\"mono\">36</td></tr>\n    <tr><td>&gt;&gt;</td><td>Right shift</td><td>x &gt;&gt; 2</td><td class=\"mono\">2</td></tr>\n    </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Expression</th><th>Decimal</th><th>8-bit pattern</th></tr>\n    <tr><td>x</td><td class=\"mono\">9</td><td class=\"mono\">0000 1001</td></tr>\n    <tr><td>y</td><td class=\"mono\">23</td><td class=\"mono\">0001 0111</td></tr>\n    <tr><td>~x (as a byte)</td><td class=\"mono\">246</td><td class=\"mono\">1111 0110</td></tr>\n    <tr><td>x &amp; y</td><td class=\"mono\">1</td><td class=\"mono\">0000 0001</td></tr>\n    <tr><td>x | y</td><td class=\"mono\">31</td><td class=\"mono\">0001 1111</td></tr>\n    <tr><td>x ^ y</td><td class=\"mono\">30</td><td class=\"mono\">0001 1110</td></tr>\n    <tr><td>x &lt;&lt; 2</td><td class=\"mono\">36</td><td class=\"mono\">0010 0100</td></tr>\n    <tr><td>x &gt;&gt; 2</td><td class=\"mono\">2</td><td class=\"mono\">0000 0010</td></tr>\n    </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The bit values from left to right are 128, 64, 32, 16, 8, 4, 2, 1. AND keeps a 1 only where both numbers have a 1, OR puts a 1 wherever either has one, and XOR puts a 1 where the two differ. A left shift by 2 moves every bit two places left, which multiplies by 4; a right shift by 2 divides by 4.</p>\n  </div>\n  <div class=\"ar\">قيم البتات من الشمال لليمين ١٢٨ و٦٤ و٣٢ و١٦ و٨ و٤ و٢ و١. والـ AND بيسيب ١ بس لو الاتنين فيهم ١، والـ OR بيحط ١ في أي مكان فيه ١ في أي منهم، والـ XOR بيحط ١ حيث الاتنين مختلفين. والإزاحة شمال بمقدار ٢ بتنقل كل بت مكانين شمال، وده ضرب في ٤؛ والإزاحة يمين بمقدار ٢ قسمة على ٤.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Try it in code: the values below are the same table, printed.</p>\n  </div>\n  <div class=\"ar\">جرّبها في الكود: القيم اللي تحت هي نفس الجدول مطبوع.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 9, y = 23;\nConsole.WriteLine(x &amp; y);\nConsole.WriteLine(x | y);\nConsole.WriteLine(x ^ y);\nConsole.WriteLine(x &lt;&lt; 2);\nConsole.WriteLine(x &gt;&gt; 2);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>1\n31\n30\n36\n2</div>"
    },
    {
     "id": "tricks",
     "title": "البتّي وباقي القسمة في التطبيق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Bitwise and modulus in practice <span class=\"g\">البتّي وباقي القسمة في التطبيق</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.9</span>\n  <span class=\"lead\">أنماط بتتسأل في التمارين.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Trick</th><th>Code</th><th>Meaning</th></tr>\n    <tr><td>Check even or odd</td><td class=\"mono\">(n &amp; 1) == 0 even · (n &amp; 1) != 0 odd</td><td class=\"mono\">the rightmost bit is 0 for even, 1 for odd</td></tr>\n    <tr><td>Multiply by a power of 2</td><td class=\"mono\">n &lt;&lt; k</td><td class=\"mono\">same as multiplying by 2^k when no overflow</td></tr>\n    <tr><td>Divide by a power of 2</td><td class=\"mono\">n &gt;&gt; k</td><td class=\"mono\">for non-negative ints, integer division by 2^k</td></tr>\n    <tr><td>Swap without a temporary</td><td class=\"mono\">a ^= b; b ^= a; a ^= b;</td><td class=\"mono\">XOR swaps two integers</td></tr>\n    </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Purpose</th><th>Expression</th></tr>\n    <tr><td>Check even or odd</td><td class=\"mono\">n % 2 == 0</td></tr>\n    <tr><td>Check divisibility by 3 and 5</td><td class=\"mono\">n % 3 == 0 &amp;&amp; n % 5 == 0</td></tr>\n    <tr><td>Get the last digit</td><td class=\"mono\">n % 10</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Operators are symbols built into C#, while <span class=\"mth\">Math.Pow()</span> and <span class=\"mth\">Math.Abs()</span> are methods from the Math class for calculations beyond basic arithmetic.</p>\n  </div>\n  <div class=\"ar\">المعاملات رموز مدمجة في C#، أما <span class=\"mth\">Math.Pow()</span> و<span class=\"mth\">Math.Abs()</span> فدوال من كلاس Math لحسابات أبعد من الحساب الأساسي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Expression</th><th>Result</th><th>Meaning</th></tr>\n    <tr><td>Math.Pow(2, 3)</td><td class=\"mono\">8</td><td class=\"mono\">2 raised to the power 3</td></tr>\n    <tr><td>Math.Sqrt(16)</td><td class=\"mono\">4</td><td class=\"mono\">square root</td></tr>\n    <tr><td>Math.Sqrt(-1)</td><td class=\"mono\">NaN</td><td class=\"mono\">no real square root</td></tr>\n    <tr><td>Math.Abs(-5)</td><td class=\"mono\">5</td><td class=\"mono\">absolute value</td></tr>\n    <tr><td>Math.Round(2.567, 2)</td><td class=\"mono\">2.57</td><td class=\"mono\">round to 2 decimal places</td></tr>\n    <tr><td>Math.Max(3, 9)</td><td class=\"mono\">9</td><td class=\"mono\">larger of two values</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> n = 12;\nConsole.WriteLine(n % 2 == 0);\nConsole.WriteLine(n % 10);\n<span class=\"kw\">int</span> a = 5, b = 9;\na ^= b; b ^= a; a ^= b;\nConsole.WriteLine(a);\nConsole.WriteLine(b);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>True\n2\n9\n5</div>"
    },
    {
     "id": "strings",
     "title": "وصل النصوص والرموز الخاصة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>String concatenation and escapes <span class=\"g\">وصل النصوص والرموز الخاصة</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.10</span>\n  <span class=\"lead\">الـ + بيبقى وصل مش جمع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>String concatenation appends one string to the end of another, using the <span class=\"mth\">+</span> operator. The <span class=\"mth\">+</span> is evaluated left to right, so once a string appears, everything after it is concatenated.</p>\n  </div>\n  <div class=\"ar\">وصل النصوص بيضيف نص على آخر نص، بمعامل <span class=\"mth\">+</span>. والـ <span class=\"mth\">+</span> بيتقيّم من الشمال لليمين، فأول ما يظهر نص، كل اللي بعده بيتوصل.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> message1 = <span class=\"st\">\"Hello, \"</span>;\n<span class=\"kw\">string</span> message2 = <span class=\"st\">\"World!\"</span>;\n<span class=\"kw\">string</span> fullMessage = message1 + message2;\nConsole.WriteLine(fullMessage);\n<span class=\"kw\">string</span> m = <span class=\"st\">\"Hello, \"</span>;\nm += <span class=\"st\">\"World!\"</span>;\nConsole.WriteLine(m);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hello, World!\nHello, World!</div>\n\n<div class=\"cb\"><pre>Console.WriteLine(1 + 2 + <span class=\"st\">\"3\"</span>);\nConsole.WriteLine(<span class=\"st\">\"1\"</span> + 2 + 3);\nConsole.WriteLine(<span class=\"st\">\"1\"</span> + (2 + 3));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>33\n123\n15</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Line 1: <span class=\"mth\">1 + 2</span> is 3, then <span class=\"mth\">3 + \"3\"</span> gives \"33\". Line 2: <span class=\"mth\">\"1\" + 2</span> gives \"12\", then <span class=\"mth\">\"12\" + 3</span> gives \"123\". Line 3: the parentheses make <span class=\"mth\">2 + 3</span> run first, so <span class=\"mth\">\"1\" + 5</span> gives \"15\".</p>\n  </div>\n  <div class=\"ar\">السطر ١: <span class=\"mth\">1 + 2</span> بتساوي ٣، وبعدها <span class=\"mth\">3 + \"3\"</span> بتدي \"33\". السطر ٢: <span class=\"mth\">\"1\" + 2</span> بتدي \"12\"، وبعدها <span class=\"mth\">\"12\" + 3</span> بتدي \"123\". السطر ٣: الأقواس بتخلّي <span class=\"mth\">2 + 3</span> تشتغل الأول، فـ <span class=\"mth\">\"1\" + 5</span> بتدي \"15\".</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Escape</th><th>Meaning</th><th>Example</th></tr>\n    <tr><td>\\'</td><td class=\"mono\">single quote inside a char or string</td><td class=\"mono\">'\\''</td></tr>\n    <tr><td>\\\"</td><td class=\"mono\">double quote inside a string without ending it</td><td class=\"mono\">\"He said \\\"Hi\\\"\"</td></tr>\n    <tr><td>\\\\</td><td class=\"mono\">one backslash</td><td class=\"mono\">\"C:\\\\Temp\"</td></tr>\n    <tr><td>\\n</td><td class=\"mono\">new line</td><td class=\"mono\">moves to the next line</td></tr>\n    <tr><td>\\t</td><td class=\"mono\">tab</td><td class=\"mono\">moves to the next tab stop</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">char</span> ch = <span class=\"st\">'\\\\'</span>;\n<span class=\"kw\">string</span> text = <span class=\"st\">\"\\tPersonal Information\\nName:\\t\\\"Muhammad\\\"\\nAddress:\\t'Damietta'\\nPhone:\\t0123456789\\nCountry:\\tEgypt\"</span>;\nConsole.WriteLine(ch);\nConsole.WriteLine(text);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>\\\n\tPersonal Information\nName:\t\"Muhammad\"\nAddress:\t'Damietta'\nPhone:\t0123456789\nCountry:\tEgypt</div>"
    },
    {
     "id": "prec",
     "title": "الأولوية والترابط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Precedence and associativity <span class=\"g\">الأولوية والترابط</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.11</span>\n  <span class=\"lead\">مين بيتحسب الأول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Operators with higher precedence are evaluated before operators with lower precedence, and parentheses can change that order. When operators have the same precedence, <b>associativity</b> decides the order: left-associative operators run left to right, so <span class=\"mth\">a + b - c</span> means <span class=\"mth\">(a + b) - c</span>, and right-associative operators run right to left, so <span class=\"mth\">x = y = z</span> means <span class=\"mth\">x = (y = z)</span>.</p>\n  </div>\n  <div class=\"ar\">المعاملات ذات الأولوية الأعلى بتتحسب قبل الأقل، والأقواس بتغيّر الترتيب ده. ولما المعاملات تبقى نفس الأولوية، <b>الترابط</b> هو اللي بيحدد الترتيب: المعاملات اليسارية بتشتغل من الشمال لليمين، فـ <span class=\"mth\">a + b - c</span> معناها <span class=\"mth\">(a + b) - c</span>، واليمينية من اليمين للشمال، فـ <span class=\"mth\">x = y = z</span> معناها <span class=\"mth\">x = (y = z)</span>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Level</th><th>Category</th><th>Operators</th><th>Associativity</th></tr>\n    <tr><td class=\"mono\">1</td><td>Postfix</td><td class=\"mono\">x++, x--</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">2</td><td>Unary</td><td class=\"mono\">+x, -x, !x, ~x, ++x, --x</td><td>right to left</td></tr>\n    <tr><td class=\"mono\">3</td><td>Multiplicative</td><td class=\"mono\">*, /, %</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">4</td><td>Additive</td><td class=\"mono\">+, -</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">5</td><td>Shift</td><td class=\"mono\">&lt;&lt;, &gt;&gt;</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">6</td><td>Relational</td><td class=\"mono\">&lt;, &gt;, &lt;=, &gt;=</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">7</td><td>Equality</td><td class=\"mono\">==, !=</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">8</td><td>Bitwise AND</td><td class=\"mono\">&amp;</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">9</td><td>Bitwise XOR</td><td class=\"mono\">^</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">10</td><td>Bitwise OR</td><td class=\"mono\">|</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">11</td><td>Logical AND</td><td class=\"mono\">&amp;&amp;</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">12</td><td>Logical OR</td><td class=\"mono\">||</td><td>left to right</td></tr>\n    <tr><td class=\"mono\">14</td><td>Conditional</td><td class=\"mono\">?:</td><td>right to left</td></tr>\n    <tr><td class=\"mono\">15</td><td>Assignment</td><td class=\"mono\">=, +=, -=, *=, /=, %=</td><td>right to left</td></tr>\n    </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two consequences are worth memorising. Comparison has higher precedence than the logical operators, so <span class=\"mth\">5 &lt; 3 &amp;&amp; 6 &lt;= 6</span> means <span class=\"mth\">(5 &lt; 3) &amp;&amp; (6 &lt;= 6)</span>. And division is left-associative, so <span class=\"mth\">13 / 5 / 2</span> is <span class=\"mth\">(13 / 5) / 2</span> = 1, while <span class=\"mth\">13 / (5 / 2)</span> is 6.</p>\n  </div>\n  <div class=\"ar\">نتيجتين يستحقوا الحفظ. المقارنة أولويتها أعلى من المعاملات المنطقية، فـ <span class=\"mth\">5 &lt; 3 &amp;&amp; 6 &lt;= 6</span> معناها <span class=\"mth\">(5 &lt; 3) &amp;&amp; (6 &lt;= 6)</span>. والقسمة يسارية، فـ <span class=\"mth\">13 / 5 / 2</span> معناها <span class=\"mth\">(13 / 5) / 2</span> = ١، بينما <span class=\"mth\">13 / (5 / 2)</span> = ٦.</div>\n</div>\n\n<div class=\"cb\"><pre>Console.WriteLine(13 / 5 / 2);\nConsole.WriteLine(13 / (5 / 2));\nConsole.WriteLine(5 &lt; 3 &amp;&amp; 6 &lt;= 6 || 5 != 6);\nConsole.WriteLine(!((5 &lt; 3) &amp;&amp; ((6 &lt;= 6) || (5 != 6))));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>1\n6\nTrue\nTrue</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Expression</th><th>True/False</th></tr>\n    <tr><td class=\"mono\">(6 &lt;= 6) &amp;&amp; (5 &lt; 3)</td><td class=\"mono\">False</td></tr>\n    <tr><td class=\"mono\">(6 &lt;= 6) || (5 &lt; 3)</td><td class=\"mono\">True</td></tr>\n    <tr><td class=\"mono\">(5 != 6)</td><td class=\"mono\">True</td></tr>\n    <tr><td class=\"mono\">5 &lt; 3 &amp;&amp; 6 &lt;= 6 || 5 != 6</td><td class=\"mono\">True</td></tr>\n    <tr><td class=\"mono\">(5 &lt; 3) &amp;&amp; (6 &lt;= 6) || (5 != 6)</td><td class=\"mono\">True</td></tr>\n    <tr><td class=\"mono\">(5 &lt; 3) &amp;&amp; ((6 &lt;= 6) || (5 != 6))</td><td class=\"mono\">False</td></tr>\n    <tr><td class=\"mono\">!((5 &lt; 3) &amp;&amp; ((6 &lt;= 6) || (5 != 6)))</td><td class=\"mono\">True</td></tr>\n    </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Operands are generally evaluated left to right. The exception is <span class=\"mth\">&amp;&amp;</span>, <span class=\"mth\">||</span> and <span class=\"mth\">?:</span>, which use the left operand to decide whether the other operands are evaluated at all.</p>\n  </div>\n  <div class=\"ar\">المعاملات عليه بتتقيّم عمومًا من الشمال لليمين. والاستثناء هو <span class=\"mth\">&amp;&amp;</span> و<span class=\"mth\">||</span> و<span class=\"mth\">?:</span>، اللي بيستخدموا الطرف الشمال عشان يحددوا إذا كان الباقي هيتقيّم أصلًا.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة وتمارين مخلوطة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap and mixed exercises <span class=\"g\">مراجعة وتمارين مخلوطة</span></h2>\n  <span class=\"en2\">Lecture 5 · 5.12</span>\n  <span class=\"lead\">جدول الأنواع وخمس تمارين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap of expression types: an arithmetic expression gives a numeric value (<span class=\"mth\">5 + 3.5</span> gives 8.5), a comparison gives a Boolean (<span class=\"mth\">5 &gt; 3.0</span> gives true), a logical expression gives a Boolean (<span class=\"mth\">(5 &gt; 3) &amp;&amp; (10 &lt; 20)</span> gives true), an assignment gives the type of the variable (<span class=\"mth\">x = 10</span>), a conditional gives the type of the chosen branch (<span class=\"mth\">(5 &gt; 3) ? \"Yes\" : \"No\"</span> gives \"Yes\"), and a string expression gives a string (<span class=\"mth\">\"Hello \" + \"World\"</span>).</p>\n  </div>\n  <div class=\"ar\">مراجعة أنواع التعبيرات: الحسابي بيطلع قيمة رقمية (<span class=\"mth\">5 + 3.5</span> بتدي 8.5)، والمقارنة بتطلع قيمة منطقية (<span class=\"mth\">5 &gt; 3.0</span> بتدي true)، والمنطقي بيطلع قيمة منطقية (<span class=\"mth\">(5 &gt; 3) &amp;&amp; (10 &lt; 20)</span> بتدي true)، والإسناد بيطلع نوع المتغير (<span class=\"mth\">x = 10</span>)، والشرطي بيطلع نوع الفرع المختار (<span class=\"mth\">(5 &gt; 3) ? \"Yes\" : \"No\"</span> بتدي \"Yes\")، وتعبير النص بيطلع نص (<span class=\"mth\">\"Hello \" + \"World\"</span>).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Evaluate each expression on its own with <span class=\"mth\">int x = 5, y = 2, z = 3;</span> and <span class=\"mth\">bool a = true, b = false;</span>; changes made by one expression do not affect another.</p>\n  </div>\n  <div class=\"ar\">قيّم كل تعبير لوحده بـ <span class=\"mth\">int x = 5, y = 2, z = 3;</span> و<span class=\"mth\">bool a = true, b = false;</span>؛ والتغيير اللي بيعمله تعبير مابيأثرش على التاني.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#  Expression</th><th>Result</th><th>Why</th></tr>\n    <tr><td>1  x + y * z</td><td class=\"mono\">11</td><td class=\"mono\">multiplication first</td></tr>\n    <tr><td>2  x++ + y * 2</td><td class=\"mono\">9</td><td class=\"mono\">the old x (5) is used, then x becomes 6</td></tr>\n    <tr><td>3  x &gt; y &amp;&amp; z != 0</td><td class=\"mono\">True</td><td class=\"mono\">both sides true</td></tr>\n    <tr><td>4  x + y &lt;&lt; 1</td><td class=\"mono\">14</td><td class=\"mono\">additive before shift: (5+2) &lt;&lt; 1</td></tr>\n    <tr><td>5  x &amp; y | z</td><td class=\"mono\">3</td><td class=\"mono\">AND before OR: (5 &amp; 2) | 3</td></tr>\n    <tr><td>6  a | b &amp;&amp; !b</td><td class=\"mono\">True</td><td class=\"mono\">logical AND before OR: a | (b &amp;&amp; !b)</td></tr>\n    <tr><td>7  x &gt; y ? x - y : x + y</td><td class=\"mono\">3</td><td class=\"mono\">condition true, so x - y</td></tr>\n    <tr><td>8  x += y * z</td><td class=\"mono\">11</td><td class=\"mono\">x = x + (y * z), x becomes 11</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mini-programs cover everything in this lecture: even or odd with <span class=\"mth\">%</span> and <span class=\"mth\">?:</span>; seconds into hours, minutes and seconds with <span class=\"mth\">/</span> and <span class=\"mth\">%</span>; the largest of three integers with only <span class=\"mth\">?:</span>; divisible by both 3 and 5 with <span class=\"mth\">%</span> and <span class=\"mth\">&amp;&amp;</span>; a leap year with <span class=\"mth\">%</span>, <span class=\"mth\">&amp;&amp;</span> and <span class=\"mth\">||</span> (divisible by 4 and not by 100, or divisible by 400); and a swap with <span class=\"mth\">^</span>.</p>\n  </div>\n  <div class=\"ar\">ست برامج صغيرة بتغطي كل المحاضرة: زوجي أو فردي بـ <span class=\"mth\">%</span> و<span class=\"mth\">?:</span>؛ تحويل ثواني لساعات ودقايق وثواني بـ <span class=\"mth\">/</span> و<span class=\"mth\">%</span>؛ أكبر تلات أعداد بـ <span class=\"mth\">?:</span> بس؛ القسمة على ٣ و٥ مع بعض بـ <span class=\"mth\">%</span> و<span class=\"mth\">&amp;&amp;</span>؛ السنة الكبيسة بـ <span class=\"mth\">%</span> و<span class=\"mth\">&amp;&amp;</span> و<span class=\"mth\">||</span> (بتنقسم على ٤ ومش على ١٠٠، أو على ٤٠٠)؛ والتبديل بـ <span class=\"mth\">^</span>.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> seconds = 3725;\n<span class=\"kw\">int</span> h = seconds / 3600;\n<span class=\"kw\">int</span> m = (seconds % 3600) / 60;\n<span class=\"kw\">int</span> s = seconds % 60;\nConsole.WriteLine(h + <span class=\"st\">\"h \"</span> + m + <span class=\"st\">\"m \"</span> + s + <span class=\"st\">\"s\"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>1h 2m 5s</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A comparison expression always evaluates to:",
     "qAr": "تعبير المقارنة بيطلع دايمًا:",
     "opts": [
      "a number",
      "a Boolean",
      "a string",
      "nothing"
     ],
     "optsAr": [
      "رقم",
      "قيمة منطقية",
      "نص",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "The result of a comparison is true or false.",
     "whyAr": "نتيجة المقارنة true أو false.",
     "sec": "cmp"
    },
    {
     "type": "mc",
     "q": "With x = 5 and y = 6, x != y gives:",
     "qAr": "لما x = 5 و y = 6، x != y بتدي:",
     "opts": [
      "true",
      "false",
      "a compile error",
      "6"
     ],
     "optsAr": [
      "true",
      "false",
      "خطأ في التجميع",
      "٦"
     ],
     "a": 0,
     "why": "5 is not equal to 6.",
     "whyAr": "٥ مش بيساوي ٦.",
     "sec": "cmp"
    },
    {
     "type": "mc",
     "q": "Which operator assigns instead of comparing?",
     "qAr": "أنهي معامل بيسند بدل ما يقارن؟",
     "opts": [
      "==",
      "=",
      "!=",
      ">="
     ],
     "optsAr": [
      "==",
      "=",
      "!=",
      ">="
     ],
     "a": 1,
     "why": "A single = assigns; == compares.",
     "whyAr": "العلامة الواحدة = بتسند، و == بتقارن.",
     "sec": "cmp"
    },
    {
     "type": "mc",
     "q": "Console.WriteLine(3L > 4); prints:",
     "qAr": "Console.WriteLine(3L > 4); بتطبع:",
     "opts": [
      "True",
      "False",
      "a compile error",
      "0"
     ],
     "optsAr": [
      "True",
      "False",
      "خطأ في التجميع",
      "٠"
     ],
     "a": 1,
     "why": "The int 4 is promoted to long, then 3 > 4 is false.",
     "whyAr": "الـ 4 بيتوسّع لـ long، وبعدها 3 > 4 بتدي false.",
     "sec": "cmpbool"
    },
    {
     "type": "mc",
     "q": "int a = x + y; where x = 5, y = 6 gives a =",
     "qAr": "int a = x + y; لما x = 5 و y = 6 بتدي a =",
     "opts": [
      "11",
      "true",
      "False",
      "an error"
     ],
     "optsAr": [
      "١١",
      "true",
      "False",
      "خطأ"
     ],
     "a": 0,
     "why": "An arithmetic expression gives a numeric value.",
     "whyAr": "التعبير الحسابي بيطلع قيمة رقمية.",
     "sec": "cmpbool"
    },
    {
     "type": "mc",
     "q": "Which operator cannot be used with two strings?",
     "qAr": "أنهي معامل مينفعش مع نصين؟",
     "opts": [
      "==",
      "!=",
      "&lt;",
      "none of them"
     ],
     "optsAr": [
      "==",
      "!=",
      "&lt;",
      "ولا واحد"
     ],
     "a": 2,
     "why": "Strings compare only with == and !=; &lt; is a compile error.",
     "whyAr": "النصوص بتتقارن بـ == و != بس؛ و &lt; خطأ في التجميع.",
     "sec": "cmptypes"
    },
    {
     "type": "mc",
     "q": "Comparing two chars with &lt; compares:",
     "qAr": "مقارنة حرفين بـ &lt; بتقارن:",
     "opts": [
      "their names",
      "their character codes",
      "nothing, it is an error",
      "their lengths"
     ],
     "optsAr": [
      "أسمائهم",
      "أكواد الحروف",
      "ولا حاجة، خطأ",
      "أطوالهم"
     ],
     "a": 1,
     "why": "Chars compare by character code, so 'A' &lt; 'B' is true.",
     "whyAr": "الحروف بتتقارن بكود الحرف، فـ 'A' &lt; 'B' بتدي true.",
     "sec": "cmptypes"
    },
    {
     "type": "mc",
     "q": "bool values can be compared with:",
     "qAr": "قيم bool بتتقارن بـ:",
     "opts": [
      "all six operators",
      "== and != only",
      "&lt; only",
      "no operator"
     ],
     "optsAr": [
      "الستة كلها",
      "== و != بس",
      "&lt; بس",
      "ولا معامل"
     ],
     "a": 1,
     "why": "Booleans support only == and !=.",
     "whyAr": "القيم المنطقية بتدعم == و != بس.",
     "sec": "cmptypes"
    },
    {
     "type": "mc",
     "q": "(0.1 + 0.2) == 0.3 with double gives:",
     "qAr": "(0.1 + 0.2) == 0.3 بـ double بتدي:",
     "opts": [
      "true",
      "false",
      "a compile error",
      "NaN"
     ],
     "optsAr": [
      "true",
      "false",
      "خطأ في التجميع",
      "NaN"
     ],
     "a": 1,
     "why": "0.1 has no exact binary form, so the sum is not exactly 0.3.",
     "whyAr": "الـ ٠.١ مالهوش تمثيل ثنائي دقيق، فالمجموع مش ٠.٣ بالظبط.",
     "sec": "floats"
    },
    {
     "type": "mc",
     "q": "0.1m + 0.2m == 0.3m gives:",
     "qAr": "0.1m + 0.2m == 0.3m بتدي:",
     "opts": [
      "true",
      "false",
      "an error",
      "0.30000000000000004"
     ],
     "optsAr": [
      "true",
      "false",
      "خطأ",
      "0.30000000000000004"
     ],
     "a": 0,
     "why": "decimal stores these values exactly.",
     "whyAr": "الـ decimal بيخزن القيم دي بالظبط.",
     "sec": "floats"
    },
    {
     "type": "mc",
     "q": "ToString(\"G17\") is used to:",
     "qAr": "‏ToString(\"G17\") بتستخدم عشان:",
     "opts": [
      "round to 17 decimals",
      "show up to 17 significant digits",
      "convert to integer",
      "format money"
     ],
     "optsAr": [
      "تقرّب ١٧ رقم",
      "توضّح لحد ١٧ رقم معنوي",
      "تحوّل لعدد صحيح",
      "تنسّق الفلوس"
     ],
     "a": 1,
     "why": "G17 reveals the real stored digits.",
     "whyAr": "‏G17 بيكشف الأرقام المخزّنة الحقيقية.",
     "sec": "floats"
    },
    {
     "type": "mc",
     "q": "a && b is true when:",
     "qAr": "a && b بتدي true لما:",
     "opts": [
      "either side is true",
      "both sides are true",
      "both sides are false",
      "never"
     ],
     "optsAr": [
      "أي طرف true",
      "الطرفين true",
      "الطرفين false",
      "أبدًا"
     ],
     "a": 1,
     "why": "AND needs both sides true.",
     "whyAr": "الـ AND محتاج الطرفين true.",
     "sec": "logic"
    },
    {
     "type": "mc",
     "q": "a || b is false when:",
     "qAr": "a || b بتدي false لما:",
     "opts": [
      "either side is false",
      "both sides are false",
      "both sides are true",
      "never"
     ],
     "optsAr": [
      "أي طرف false",
      "الطرفين false",
      "الطرفين true",
      "أبدًا"
     ],
     "a": 1,
     "why": "OR is false only when both sides are false.",
     "whyAr": "الـ OR بتبقى false بس لو الطرفين false.",
     "sec": "logic"
    },
    {
     "type": "mc",
     "q": "!true gives:",
     "qAr": "‏!true بتدي:",
     "opts": [
      "true",
      "false",
      "1",
      "an error"
     ],
     "optsAr": [
      "true",
      "false",
      "١",
      "خطأ"
     ],
     "a": 1,
     "why": "NOT flips the value.",
     "whyAr": "الـ NOT بتقلب القيمة.",
     "sec": "logic"
    },
    {
     "type": "mc",
     "q": "bool ok = y != 0 && x / y > 2; with y = 0 gives:",
     "qAr": "bool ok = y != 0 && x / y > 2; لما y = 0 بتدي:",
     "opts": [
      "an exception",
      "false",
      "true",
      "a compile error"
     ],
     "optsAr": [
      "استثناء",
      "false",
      "true",
      "خطأ في التجميع"
     ],
     "a": 1,
     "why": "The right side is skipped, so no division happens.",
     "whyAr": "الطرف اليمين بيتخطّى، فمفيش قسمة بتحصل.",
     "sec": "shortcircuit"
    },
    {
     "type": "mc",
     "q": "With flag = false, flag && (++count > 0) leaves count at:",
     "qAr": "لما flag = false، ‏flag && (++count > 0) بتسيب count عند:",
     "opts": [
      "0",
      "1",
      "2",
      "an error"
     ],
     "optsAr": [
      "٠",
      "١",
      "٢",
      "خطأ"
     ],
     "a": 0,
     "why": "&& short-circuits, so ++count never runs.",
     "whyAr": "الـ && بيعمل تقييم قصير، فـ ++count مابيتنفّذش.",
     "sec": "shortcircuit"
    },
    {
     "type": "mc",
     "q": "flag & (++count > 0) with flag = false leaves count at:",
     "qAr": "‏flag & (++count > 0) لما flag = false بتسيب count عند:",
     "opts": [
      "0",
      "1",
      "2",
      "an error"
     ],
     "optsAr": [
      "٠",
      "١",
      "٢",
      "خطأ"
     ],
     "a": 1,
     "why": "The single & never short-circuits.",
     "whyAr": "الـ & المفرد مابيعملش تقييم قصير.",
     "sec": "shortcircuit"
    },
    {
     "type": "mc",
     "q": "In condition ? a : b, if the condition is false the result is:",
     "qAr": "في condition ? a : b، لو الشرط false النتيجة:",
     "opts": [
      "a",
      "b",
      "true",
      "a compile error"
     ],
     "optsAr": [
      "a",
      "b",
      "true",
      "خطأ في التجميع"
     ],
     "a": 1,
     "why": "False selects the second expression.",
     "whyAr": "الـ false بتختار التعبير التاني.",
     "sec": "ternary"
    },
    {
     "type": "mc",
     "q": "string r = score >= 50 ? \"Pass\" : \"Fail\"; with score = 72 gives:",
     "qAr": "string r = score >= 50 ? \"Pass\" : \"Fail\"; لما score = 72 بتدي:",
     "opts": [
      "Pass",
      "Fail",
      "72",
      "an error"
     ],
     "optsAr": [
      "Pass",
      "Fail",
      "٧٢",
      "خطأ"
     ],
     "a": 0,
     "why": "The condition is true, so the first branch is returned.",
     "whyAr": "الشرط true، فالفرع الأول هو اللي بيرجع.",
     "sec": "ternary"
    },
    {
     "type": "mc",
     "q": "9 & 23 equals:",
     "qAr": "‏9 & 23 بتساوي:",
     "opts": [
      "1",
      "31",
      "30",
      "9"
     ],
     "optsAr": [
      "١",
      "٣١",
      "٣٠",
      "٩"
     ],
     "a": 0,
     "why": "AND keeps a 1 only where both bits are 1.",
     "whyAr": "الـ AND بيسيب ١ بس حيث البتين الاتنين ١.",
     "sec": "bitwise"
    },
    {
     "type": "mc",
     "q": "9 | 23 equals:",
     "qAr": "‏9 | 23 بتساوي:",
     "opts": [
      "1",
      "31",
      "30",
      "246"
     ],
     "optsAr": [
      "١",
      "٣١",
      "٣٠",
      "٢٤٦"
     ],
     "a": 1,
     "why": "OR puts a 1 wherever either has one.",
     "whyAr": "الـ OR بيحط ١ حيث أي واحد فيهم فيه ١.",
     "sec": "bitwise"
    },
    {
     "type": "mc",
     "q": "9 ^ 23 equals:",
     "qAr": "‏9 ^ 23 بتساوي:",
     "opts": [
      "1",
      "31",
      "30",
      "32"
     ],
     "optsAr": [
      "١",
      "٣١",
      "٣٠",
      "٣٢"
     ],
     "a": 2,
     "why": "XOR keeps a 1 where the bits differ.",
     "whyAr": "الـ XOR بيسيب ١ حيث البتات مختلفة.",
     "sec": "bitwise"
    },
    {
     "type": "mc",
     "q": "9 &lt;&lt; 2 equals:",
     "qAr": "‏9 &lt;&lt; 2 بتساوي:",
     "opts": [
      "11",
      "36",
      "2",
      "18"
     ],
     "optsAr": [
      "١١",
      "٣٦",
      "٢",
      "١٨"
     ],
     "a": 1,
     "why": "A left shift by 2 multiplies by 4.",
     "whyAr": "الإزاحة شمال بمقدار ٢ ضرب في ٤.",
     "sec": "bitwise"
    },
    {
     "type": "mc",
     "q": "9 >> 2 equals:",
     "qAr": "‏9 >> 2 بتساوي:",
     "opts": [
      "2",
      "4",
      "18",
      "36"
     ],
     "optsAr": [
      "٢",
      "٤",
      "١٨",
      "٣٦"
     ],
     "a": 0,
     "why": "A right shift by 2 divides by 4, discarding the fraction.",
     "whyAr": "الإزاحة يمين بمقدار ٢ قسمة على ٤ مع شيل الكسر.",
     "sec": "bitwise"
    },
    {
     "type": "mc",
     "q": "(n & 1) == 0 tests whether n is:",
     "qAr": "‏(n & 1) == 0 بتختبر إذا كان n:",
     "opts": [
      "even",
      "odd",
      "negative",
      "prime"
     ],
     "optsAr": [
      "زوجي",
      "فردي",
      "سالب",
      "أولي"
     ],
     "a": 0,
     "why": "The rightmost bit is 0 for even numbers.",
     "whyAr": "البت اليمين بيبقى ٠ في الأعداد الزوجية.",
     "sec": "tricks"
    },
    {
     "type": "mc",
     "q": "n % 10 returns:",
     "qAr": "‏n % 10 بترجّع:",
     "opts": [
      "the first digit",
      "the last digit",
      "half of n",
      "n divided by 10"
     ],
     "optsAr": [
      "أول رقم",
      "آخر رقم",
      "نص n",
      "n مقسوم على ١٠"
     ],
     "a": 1,
     "why": "The remainder of division by 10 is the rightmost digit.",
     "whyAr": "باقي القسمة على ١٠ هو الرقم اليمين.",
     "sec": "tricks"
    },
    {
     "type": "mc",
     "q": "Math.Pow(2, 3) equals:",
     "qAr": "‏Math.Pow(2, 3) بتساوي:",
     "opts": [
      "6",
      "8",
      "9",
      "5"
     ],
     "optsAr": [
      "٦",
      "٨",
      "٩",
      "٥"
     ],
     "a": 1,
     "why": "2 to the power 3 is 8.",
     "whyAr": "٢ أس ٣ = ٨.",
     "sec": "tricks"
    },
    {
     "type": "mc",
     "q": "1 + 2 + \"3\" gives:",
     "qAr": "‏1 + 2 + \"3\" بتدي:",
     "opts": [
      "\"33\"",
      "\"123\"",
      "\"6\"",
      "an error"
     ],
     "optsAr": [
      "\"33\"",
      "\"123\"",
      "\"6\"",
      "خطأ"
     ],
     "a": 0,
     "why": "1 + 2 is 3, then 3 + \"3\" concatenates.",
     "whyAr": "١ + ٢ = ٣، وبعدها ٣ + \"3\" بتوصل.",
     "sec": "strings"
    },
    {
     "type": "mc",
     "q": "\"1\" + 2 + 3 gives:",
     "qAr": "\"1\" + 2 + 3 بتدي:",
     "opts": [
      "\"123\"",
      "\"6\"",
      "\"33\"",
      "an error"
     ],
     "optsAr": [
      "\"123\"",
      "\"6\"",
      "\"33\"",
      "خطأ"
     ],
     "a": 0,
     "why": "Once a string appears, everything after is concatenated.",
     "whyAr": "أول ما يظهر نص، كل اللي بعده بيتوصل.",
     "sec": "strings"
    },
    {
     "type": "mc",
     "q": "\"1\" + (2 + 3) gives:",
     "qAr": "\"1\" + (2 + 3) بتدي:",
     "opts": [
      "\"15\"",
      "\"123\"",
      "\"6\"",
      "an error"
     ],
     "optsAr": [
      "\"15\"",
      "\"123\"",
      "\"6\"",
      "خطأ"
     ],
     "a": 0,
     "why": "Parentheses run first, so 2 + 3 is 5.",
     "whyAr": "الأقواس بتشتغل الأول، فـ ٢ + ٣ = ٥.",
     "sec": "strings"
    },
    {
     "type": "mc",
     "q": "To print one backslash you write:",
     "qAr": "عشان تطبع شرطة مائلة واحدة تكتب:",
     "opts": [
      "\\",
      "\\\\",
      "/",
      "\\/"
     ],
     "optsAr": [
      "\\",
      "\\\\",
      "/",
      "\\/"
     ],
     "a": 1,
     "why": "A backslash starts an escape sequence, so it is doubled.",
     "whyAr": "الشرطة المائلة بتبدأ رمزًا خاصًا، فبتتضاعف.",
     "sec": "strings"
    },
    {
     "type": "mc",
     "q": "13 / 5 / 2 equals:",
     "qAr": "‏13 / 5 / 2 بتساوي:",
     "opts": [
      "1",
      "2",
      "13",
      "5"
     ],
     "optsAr": [
      "١",
      "٢",
      "١٣",
      "٥"
     ],
     "a": 0,
     "why": "Division is left-associative: (13 / 5) / 2.",
     "whyAr": "القسمة يسارية: (13 / 5) / 2.",
     "sec": "prec"
    },
    {
     "type": "mc",
     "q": "13 / (5 / 2) equals:",
     "qAr": "‏13 / (5 / 2) بتساوي:",
     "opts": [
      "1",
      "6",
      "13",
      "2"
     ],
     "optsAr": [
      "١",
      "٦",
      "١٣",
      "٢"
     ],
     "a": 1,
     "why": "5 / 2 is 2 with integers, then 13 / 2 is 6.",
     "whyAr": "٥ / ٢ = ٢ في الأعداد الصحيحة، وبعدها ١٣ / ٢ = ٦.",
     "sec": "prec"
    },
    {
     "type": "mc",
     "q": "5 &lt; 3 && 6 &lt;= 6 || 5 != 6 evaluates to:",
     "qAr": "‏5 &lt; 3 && 6 &lt;= 6 || 5 != 6 بتطلع:",
     "opts": [
      "true",
      "false",
      "a compile error",
      "5"
     ],
     "optsAr": [
      "true",
      "false",
      "خطأ في التجميع",
      "٥"
     ],
     "a": 0,
     "why": "Comparison runs first: (5 &lt; 3) && (6 &lt;= 6) || (5 != 6) = false || true = true.",
     "whyAr": "المقارنة بتشتغل الأول: false || true = true.",
     "sec": "prec"
    },
    {
     "type": "mc",
     "q": "x + y &lt;&lt; 1 with x = 5, y = 2 gives:",
     "qAr": "‏x + y &lt;&lt; 1 لما x = 5 و y = 2 بتدي:",
     "opts": [
      "14",
      "10",
      "7",
      "9"
     ],
     "optsAr": [
      "١٤",
      "١٠",
      "٧",
      "٩"
     ],
     "a": 0,
     "why": "Additive has higher precedence than shift, so (5 + 2) &lt;&lt; 1 = 14.",
     "whyAr": "الجمع أولويته أعلى من الإزاحة، فـ (5 + 2) &lt;&lt; 1 = ١٤.",
     "sec": "recap"
    }
   ]
  },
  {
   "n": 6,
   "id": "l6",
   "title": "التفريع",
   "en": "Branching · if, if-else, ladder, switch, scope",
   "kicker": "المحاضرة ٦ · CS101 · PROGRAMMING",
   "h1": "التفريع: if و if-else والسلم و switch",
   "sub": "مسار التنفيذ، و if و if-else، والتداخل، وسلم if-else-if، والـ else المعلّق، و switch و break و default، وأنواع الـ switch، والنطاق والأخطاء الشائعة.",
   "sections": [
    {
     "id": "blocks",
     "title": "البرمجة المنظمة ومسار التنفيذ",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Structured programming and control flow <span class=\"g\">البرمجة المنظمة ومسار التنفيذ</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.1</span>\n  <span class=\"lead\">تلات بنايات بس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Structured programming organizes code around clear control structures and methods, which makes it easier to read, maintain and debug. Control flow is the order in which statements execute, and it is explained with three fundamental structures: sequence, selection and repetition.</p>\n  </div>\n  <div class=\"ar\">البرمجة المنظمة بترتّب الكود حوالين تحكم واضح ودوال، وده بيخلّي القراءة والصيانة والتشخيص أسهل. ومسار التنفيذ control flow هو ترتيب تنفيذ الجمل، وبيتشرح بتلات بنايات أساسية: التتابع، والاختيار، والتكرار.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Structure</th><th>Meaning</th><th>Paths</th></tr>\n    <tr><td>Sequence</td><td class=\"mono\">statements run one after another</td><td class=\"mono\">1 → 2 → 3</td></tr>\n    <tr><td>Selection</td><td class=\"mono\">execution follows one of several paths</td><td class=\"mono\">1 → 2 → 4 or 1 → 3 → 4</td></tr>\n    <tr><td>Repetition</td><td class=\"mono\">a block runs repeatedly</td><td class=\"mono\">1 → 2 → 1 → 3 and so on</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One or more statements can form any of the three, and the structures can be nested inside one another.</p>\n  </div>\n  <div class=\"ar\">جملة أو أكتر بتكوّن أي واحدة من التلاتة، والبنايات ممكن تتحط جوه بعضها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A C# program is built from namespaces, each namespace holds classes, each class holds methods, and each method holds statements. The statements are the actual instructions; everything else organizes the code.</p>\n  </div>\n  <div class=\"ar\">برنامج C# بيتبني من namespaces، وكل namespace فيه كلاسات، وكل كلاس فيه دوال، وكل دالة فيها جمل. والجمل هي التعليمات الحقيقية؛ والباقي كله تنظيم.</div>\n</div>"
    },
    {
     "id": "branch",
     "title": "التفريع إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What branching is <span class=\"g\">التفريع إيه</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.2</span>\n  <span class=\"lead\">تلات أدوات للاختيار.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>When an algorithm makes a choice to do one of two or more things, that is branching. C# gives three statements for it: <b>if</b> runs code only when a condition is true, <b>if-else</b> chooses between two paths, and <b>switch</b> picks one of many paths by matching a value.</p>\n  </div>\n  <div class=\"ar\">لما الخوارزمية تختار تعمل واحدة من حاجتين أو أكتر، ده التفريع. والـ C# بتدي تلات جمل: <b>if</b> بتنفّذ كود بس لما الشرط يبقى true، و<b>if-else</b> بتختار بين مسارين، و<b>switch</b> بتختار واحد من مسارات كتير بمطابقة قيمة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A statement is a complete instruction: a declaration, an assignment, a method call, an increment, a selection, an iteration or a jump. Selection and iteration are the two that change the order of execution.</p>\n  </div>\n  <div class=\"ar\">الجملة تعليمة كاملة: تصريح، أو إسناد، أو استدعاء، أو زيادة، أو اختيار، أو تكرار، أو قفز. والاختيار والتكرار هما اللي بيغيّروا ترتيب التنفيذ.</div>\n</div>"
    },
    {
     "id": "if",
     "title": "جملة if",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The if statement <span class=\"g\">جملة if</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.3</span>\n  <span class=\"lead\">مسار واحد، أو ولا حاجة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>if</b> statement executes a single statement, or a block, only when the condition is true. If the condition is false, the block is skipped and execution continues after the if. The condition is a Boolean expression that can use comparison operators and logical operators.</p>\n  </div>\n  <div class=\"ar\">جملة <b>if</b> بتنفّذ جملة واحدة أو بلوك بس لما الشرط يبقى true. ولو الشرط false، البلوك بيتخطّى والتنفيذ بيكمل بعد الـ if. والشرط تعبير منطقي ممكن يستخدم معاملات المقارنة والمنطقية.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">if</span> (score &gt;= 50)\n{\n    Console.WriteLine(<span class=\"st\">\"Pass\"</span>);\n}\nConsole.WriteLine(<span class=\"st\">\"Done\"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (score = 90)</span>Pass\nDone</div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (score = 30)</span>Done</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>With 90 the condition is true, so the block runs and then Done prints. With 30 the condition is false, the block is skipped, and only Done prints.</p>\n  </div>\n  <div class=\"ar\">مع ٩٠ الشرط true، فالبلوك بيتنفّذ وبعدها Done بتتطبع. ومع ٣٠ الشرط false، فالبلوك بيتخطّى، و Done بس هي اللي بتتطبع.</div>\n</div>"
    },
    {
     "id": "ifelse",
     "title": "جملة if-else",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The if-else statement <span class=\"g\">جملة if-else</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.4</span>\n  <span class=\"lead\">فرع واحد بس، مش الاتنين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>if-else</b> statement chooses between two alternative paths: if the condition is true the if block runs, otherwise the else block runs. Either way, execution then continues with the next statement. A program can never execute both branches.</p>\n  </div>\n  <div class=\"ar\">جملة <b>if-else</b> بتختار بين مسارين: لو الشرط true بلوك الـ if بيتنفّذ، وغير كده بلوك الـ else. وفي الحالتين التنفيذ بيكمل بالجملة اللي بعدها. ومستحيل البرنامج ينفّذ الفرعين مع بعض.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">if</span> (score &gt;= 50)\n{\n    Console.WriteLine(<span class=\"st\">\"Pass\"</span>);\n}\n<span class=\"kw\">else</span>\n{\n    Console.WriteLine(<span class=\"st\">\"Fail\"</span>);\n}\nConsole.WriteLine(<span class=\"st\">\"Done\"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (score = 90)</span>Pass\nDone</div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (score = 30)</span>Fail\nDone</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>score</th><th>Output</th><th>Why</th></tr>\n    <tr><td>90</td><td class=\"mono\">Pass then Done</td><td class=\"mono\">the if branch ran</td></tr>\n    <tr><td>30</td><td class=\"mono\">Fail then Done</td><td class=\"mono\">the else branch ran</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "nested",
     "title": "الـ if جوه الـ if",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Nested if statements <span class=\"g\">الـ if جوه الـ if</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.5</span>\n  <span class=\"lead\">شرط جوه شرط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Nesting an if inside another if means the inner if runs only when the outer condition is true and execution reaches it. The example checks registration first, then fees: only a registered student whose fees are paid can enter the exam.</p>\n  </div>\n  <div class=\"ar\">تحط if جوه if معناه إن الـ if الداخلي بيتنفّذ بس لما الشرط الخارجي true والتنفيذ يوصله. والمثال بيفحص التسجيل الأول وبعدها الرسوم: الطالب المسجل اللي دفع الرسوم بس هو اللي يدخل الامتحان.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">bool</span> isRegistered = <span class=\"kw\">true</span>;\n<span class=\"kw\">bool</span> feesPaid = <span class=\"kw\">true</span>;\n\n<span class=\"kw\">if</span> (isRegistered)\n{\n    <span class=\"kw\">if</span> (feesPaid)\n    {\n        Console.WriteLine(<span class=\"st\">\"You can enter the exam.\"</span>);\n    }\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>You can enter the exam.</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>isRegistered</th><th>feesPaid</th><th>Result</th></tr>\n    <tr><td>true</td><td class=\"mono\">true</td><td class=\"mono\">You can enter the exam.</td></tr>\n    <tr><td>true</td><td class=\"mono\">false</td><td class=\"mono\">no output</td></tr>\n    <tr><td>false</td><td class=\"mono\">true</td><td class=\"mono\">no output</td></tr>\n    <tr><td>false</td><td class=\"mono\">false</td><td class=\"mono\">no output</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The login example nests if-else inside if: if the username matches, check the password and print Login Successful or Wrong Password; if the username does not match, print Wrong Username.</p>\n  </div>\n  <div class=\"ar\">مثال تسجيل الدخول بيحط if-else جوه if: لو اسم المستخدم مطابق، افحص كلمة السر واطبع Login Successful أو Wrong Password؛ ولو الاسم مش مطابق، اطبع Wrong Username.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> correctUsername = <span class=\"st\">\"admin\"</span>;\n<span class=\"kw\">string</span> correctPassword = <span class=\"st\">\"1234\"</span>;\n<span class=\"kw\">string</span> username = Console.ReadLine();\n<span class=\"kw\">string</span> password = Console.ReadLine();\n\n<span class=\"kw\">if</span> (username == correctUsername) {\n    <span class=\"kw\">if</span> (password == correctPassword)\n    {\n        Console.WriteLine(<span class=\"st\">\"Login Successful\"</span>);\n    }\n    <span class=\"kw\">else</span> {\n        Console.WriteLine(<span class=\"st\">\"Wrong Password\"</span>);\n    }\n}\n<span class=\"kw\">else</span> {\n    Console.WriteLine(<span class=\"st\">\"Wrong Username\"</span>);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Input admin / 1234 · Expected output</span>Login Successful</div>\n\n<div class=\"outp\"><span class=\"lb\">Input admin / 0000 · Expected output</span>Wrong Password</div>\n\n<div class=\"outp\"><span class=\"lb\">Input user / 1234 · Expected output</span>Wrong Username</div>"
    },
    {
     "id": "ladder",
     "title": "سلم if-else-if",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The if-else-if ladder <span class=\"g\">سلم if-else-if</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.6</span>\n  <span class=\"lead\">الترتيب بيفرق.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The nested if-else can be written without nesting by putting the conditions at the same level: if, else if, else if, else. Once a condition is true the remaining conditions are skipped, so the ladder is faster and easier to read than a series of independent if statements.</p>\n  </div>\n  <div class=\"ar\">الـ if-else المتداخل ينفع يتكتب من غير تداخل بإنك تحط الشروط على نفس المستوى: if، وبعدها else if، وبعدها else if، وفي الآخر else. وأول ما شرط يبقى true الباقي بيتخطّى، فالسلم أسرع وأسهل في القراءة من سلسلة if مستقلة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">if</span> (age &gt;= 18)\n{\n    Console.WriteLine(<span class=\"st\">\"You are an adult.\"</span>);\n}\n<span class=\"kw\">else if</span> (age &gt;= 13)\n{\n    Console.WriteLine(<span class=\"st\">\"You are a teenager.\"</span>);\n}\n<span class=\"kw\">else</span>\n{\n    Console.WriteLine(<span class=\"st\">\"You are a child.\"</span>);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (age = 15)</span>You are a teenager.</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Form</th><th>Structure</th><th>Note</th></tr>\n    <tr><td>Nested if</td><td class=\"mono\">if inside another block</td><td class=\"mono\">can become deeply nested</td></tr>\n    <tr><td>If-else-if ladder</td><td class=\"mono\">conditions at the same level</td><td class=\"mono\">usually easier to read</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The grades example shows why the ladder is better. With four independent if statements, a score of 90 prints Excellent and then still tests the three remaining conditions, and each range needs two comparisons joined by &amp;&amp;. The ladder stops at the first true condition, and the earlier failures are already known, so no &amp;&amp; is needed.</p>\n  </div>\n  <div class=\"ar\">مثال الدرجات بيوضّح ليه السلم أحسن. بأربع جمل if مستقلة، الدرجة ٩٠ بتطبع Excellent وبعدها لسه بتفحص التلات شروط الباقيين، وكل مدى محتاج مقارنتين مع &amp;&amp;. أما السلم فبيوقف عند أول شرط true، والفشل اللي قبله معروف خلاص، فمش محتاج &amp;&amp;.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">if</span> (score &gt;= 85)\n    Console.WriteLine(<span class=\"st\">\"Excellent\"</span>);\n<span class=\"kw\">else if</span> (score &gt;= 70)\n    Console.WriteLine(<span class=\"st\">\"Good\"</span>);\n<span class=\"kw\">else if</span> (score &gt;= 50)\n    Console.WriteLine(<span class=\"st\">\"Pass\"</span>);\n<span class=\"kw\">else</span>\n    Console.WriteLine(<span class=\"st\">\"Fail\"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (score = 90)</span>Excellent</div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (score = 60)</span>Pass</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Order matters. If you test <span class=\"mth\">score &gt;= 50</span> first, a score of 95 prints Pass and the program never checks whether the score is at least 85. Always test the most specific condition first, then the more general, then the default.</p>\n  </div>\n  <div class=\"ar\">الترتيب بيفرق. لو فحصت <span class=\"mth\">score &gt;= 50</span> الأول، درجة ٩٥ هتطبع Pass والبرنامج مش هيفحص إذا كانت ٨٥ أصلًا. دايمًا افحص الأخص الأول، وبعده الأعم، وفي الآخر الافتراضي.</div>\n</div>"
    },
    {
     "id": "dangling",
     "title": "الـ else المعلّق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The dangling else <span class=\"g\">الـ else المعلّق</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.7</span>\n  <span class=\"lead\">بيتبع أقرب if.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A dangling else happens when nested if statements have no braces, so it is unclear which if the else belongs to. The rule is that the else belongs to the nearest unmatched if, which here is the inner one.</p>\n  </div>\n  <div class=\"ar\">الـ else المعلّق بيحصل لما الـ if المتداخلة تكون من غير أقواس، فمش واضح الـ else بتاع أنهي if. والقاعدة إن الـ else بيتبع أقرب if غير متطابقة، واللي هنا هو الداخلي.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">if</span> (temperature &gt; 30)\n    <span class=\"kw\">if</span> (isSunny)\n        Console.WriteLine(<span class=\"st\">\"Go swimming\"</span>);\n    <span class=\"kw\">else</span>\n        Console.WriteLine(<span class=\"st\">\"Stay indoors\"</span>);</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read with braces, the else belongs to <span class=\"mth\">if (isSunny)</span>: Stay indoors prints only when the temperature is above 30 and it is not sunny. When the temperature is 30 or below nothing prints at all, because the outer if never runs, and that silence is the trap.</p>\n  </div>\n  <div class=\"ar\">لو قريتها بالأقواس، الـ else بتاع <span class=\"mth\">if (isSunny)</span>: Stay indoors بتتطبع بس لما الحرارة فوق ٣٠ والشمس مش طالعة. ولو الحرارة ٣٠ أو أقل مفيش أي طباعة خالص، لأن الـ if الخارجي مش بيتنفّذ، والسكوت ده هو الفخ.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">if</span> (temperature &gt; 30)\n{\n    <span class=\"kw\">if</span> (isSunny)\n    {\n        Console.WriteLine(<span class=\"st\">\"Go swimming\"</span>);\n    }\n    <span class=\"kw\">else</span>\n    {\n        Console.WriteLine(<span class=\"st\">\"Stay indoors\"</span>);\n    }\n}</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Use braces to make the structure clear and the intent explicit. That is the whole fix for a dangling else.</p>\n  </div>\n  <div class=\"ar\">استخدم الأقواس عشان التركيب يبان والقصد يبقى واضح. وده كل الحل للـ else المعلّق.</div>\n</div>"
    },
    {
     "id": "switch",
     "title": "جملة switch",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>The switch statement <span class=\"g\">جملة switch</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.8</span>\n  <span class=\"lead\">قيمة واحدة، حالات كتير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>switch</b> statement evaluates an expression once and compares the result with different case labels; the matching case runs, and the optional default runs when no case matches. It is the cleaner form of an if-else-if chain that compares one value against many fixed constants.</p>\n  </div>\n  <div class=\"ar\">جملة <b>switch</b> بتقيّم تعبير مرة واحدة وتقارن الناتج بلابلات الحالات؛ والحالة المطابقة هي اللي بتتنفّذ، والـ default الاختياري بيتنفّذ لما مفيش حالة مطابقة. وهي الشكل الأنضف لسلسلة if-else-if اللي بتقارن قيمة واحدة بثوابت كتير.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> name;\n<span class=\"kw\">switch</span> (day)\n{\n    <span class=\"kw\">case</span> 1: name = <span class=\"st\">\"Monday\"</span>; <span class=\"kw\">break</span>;\n    <span class=\"kw\">case</span> 2: name = <span class=\"st\">\"Tuesday\"</span>; <span class=\"kw\">break</span>;\n    <span class=\"kw\">case</span> 6: name = <span class=\"st\">\"Saturday\"</span>; <span class=\"kw\">break</span>;\n    <span class=\"kw\">case</span> 7: name = <span class=\"st\">\"Sunday\"</span>; <span class=\"kw\">break</span>;\n    <span class=\"kw\">default</span>: name = <span class=\"st\">\"Invalid\"</span>; <span class=\"kw\">break</span>;\n}\nConsole.WriteLine(name);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (day = 6)</span>Saturday</div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (day = 9)</span>Invalid</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The equivalent if-else-if chain compares the same expression with each value in turn: if it equals value1, else if it equals value2, and finally else. The switch says the same thing in one place, which is why the exam asks you to pick switch when one value is matched against many fixed cases.</p>\n  </div>\n  <div class=\"ar\">السلسلة المكافئة بتقارن نفس التعبير بكل قيمة بالترتيب: لو ساوي value1، وإلا لو ساوي value2، وفي الآخر else. والـ switch بتقول نفس الحاجة في مكان واحد، وعشان كده الامتحان بيطلب منك تختار switch لما قيمة واحدة بتتقارن بحالات ثابتة كتير.</div>\n</div>"
    },
    {
     "id": "brk",
     "title": "break و default والحالات المشتركة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>break, default and shared cases <span class=\"g\">break و default والحالات المشتركة</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.9</span>\n  <span class=\"lead\">كل قسم لازم يقفل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>C# never falls through from one case section to the next, so every section must end with a jump statement, usually <b>break</b>. Missing break is a compile error, CS0163.</p>\n  </div>\n  <div class=\"ar\">الـ C# مابتنزلش من قسم حالة لقسم اللي بعده، فكل قسم لازم ينتهي بجملة قفز، وغالبًا <b>break</b>. ونسيان الـ break خطأ في التجميع، CS0163.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> n = 1;\n<span class=\"kw\">switch</span> (n)\n{\n    <span class=\"kw\">case</span> 1:\n        Console.WriteLine(<span class=\"st\">\"One\"</span>);\n        <span class=\"kw\">break</span>;\n    <span class=\"kw\">case</span> 2:\n        Console.WriteLine(<span class=\"st\">\"Two\"</span>);\n        <span class=\"kw\">break</span>;\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>One</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The default label is optional, runs only when no case matches, and is usually placed last. Empty case labels can be stacked so several values share one block.</p>\n  </div>\n  <div class=\"ar\">الـ default اختياري، وبيتنفّذ بس لما مفيش حالة مطابقة، وبيتحط آخر عادة. والحالات الفاضية ينفع تتراكم فوق بعضها عشان كذا قيمة يشتركوا في بلوك واحد.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> msg;\n<span class=\"kw\">switch</span> (color)\n{\n    <span class=\"kw\">case</span> <span class=\"st\">\"red\"</span>:\n    <span class=\"kw\">case</span> <span class=\"st\">\"RED\"</span>:\n        msg = <span class=\"st\">\"Stop\"</span>;\n        <span class=\"kw\">break</span>;\n    <span class=\"kw\">default</span>: msg = <span class=\"st\">\"Unknown\"</span>; <span class=\"kw\">break</span>;\n}\nConsole.WriteLine(msg);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (color = \"blue\")</span>Unknown</div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (color = \"RED\")</span>Stop</div>"
    },
    {
     "id": "types",
     "title": "أنهي قيم الـ switch بتقبلها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Which values a switch accepts <span class=\"g\">أنهي قيم الـ switch بتقبلها</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.10</span>\n  <span class=\"lead\">مفيش double.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In C# 6.0 and earlier, float, double and decimal cannot be the governing expression of a traditional switch: <span class=\"mth\">switch (grade)</span> on a double is a compilation error. A switch compares specific discrete values, while double represents approximations, so it is not supported.</p>\n  </div>\n  <div class=\"ar\">في C# 6.0 وأقدم، الـ float و double و decimal مينفعوش يكونوا تعبير الـ switch التقليدي: <span class=\"mth\">switch (grade)</span> على double خطأ في التجميع. الـ switch بيقارن قيم محددة منفصلة، والـ double تمثيل تقريبي، فمش مدعوم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Allowed in switch</th></tr>\n    <tr><td>int</td><td class=\"mono\">yes</td></tr>\n    <tr><td>char</td><td class=\"mono\">yes</td></tr>\n    <tr><td>string</td><td class=\"mono\">yes</td></tr>\n    <tr><td>bool</td><td class=\"mono\">yes</td></tr>\n    <tr><td>enum</td><td class=\"mono\">yes</td></tr>\n    <tr><td>double</td><td class=\"mono\">no</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Each case label must be a constant value or a constant expression the compiler can evaluate at compile time. With <span class=\"mth\">const int a = 2; const int b = 3;</span> the label <span class=\"mth\">case a + b</span> is valid; with plain <span class=\"mth\">int a = 2;</span> the same label is invalid.</p>\n  </div>\n  <div class=\"ar\">كل لابل حالة لازم يكون قيمة ثابتة أو تعبير ثابت المترجم يقدر يحسبه وقت التجميع. مع <span class=\"mth\">const int a = 2; const int b = 3;</span> اللابل <span class=\"mth\">case a + b</span> صالح؛ ومع <span class=\"mth\">int a = 2;</span> عادي نفس اللابل غير صالح.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For a char switch, arithmetic promotes to int, so the case needs a cast back: <span class=\"mth\">case (char)('A' + 1)</span> matches the letter B. Without the cast the label is the int 66 and does not match a char variable.</p>\n  </div>\n  <div class=\"ar\">في switch على char، الحساب بيتوسّع لـ int، فاللابل محتاج cast راجع: <span class=\"mth\">case (char)('A' + 1)</span> بيطابق الحرف B. من غير الـ cast اللابل بيبقى int ٦٦ ومش بيطابق متغير char.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">char</span> ch = <span class=\"st\">'B'</span>;\n<span class=\"kw\">switch</span> (ch)\n{\n    <span class=\"kw\">case</span> (<span class=\"kw\">char</span>)(<span class=\"st\">'A'</span> + 1):\n        Console.WriteLine(<span class=\"st\">\"Letter B\"</span>);\n        <span class=\"kw\">break</span>;\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Letter B</div>"
    },
    {
     "id": "scope",
     "title": "نطاق المتغيرات والأخطاء الشائعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Variable scope and common pitfalls <span class=\"g\">نطاق المتغيرات والأخطاء الشائعة</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.11</span>\n  <span class=\"lead\">جوه ينفع، بره لأ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The scope of a variable is the region where it can be accessed. Inner blocks can access outer variables, but outer blocks cannot access inner variables. Declare variables in the narrowest scope that works.</p>\n  </div>\n  <div class=\"ar\">نطاق المتغير هو المنطقة اللي ينفع تتحسب فيها. البلوكات الداخلية تقدر توصل لمتغيرات الخارجية، لكن الخارجية مش بتوصل لمتغيرات الداخلية. وعرّف المتغيرات في أضيق نطاق يكفي.</div>\n</div>\n\n<div class=\"cb\"><pre>{\n    <span class=\"kw\">int</span> x = 10;            <span class=\"cm\">// outer scope</span>\n    <span class=\"kw\">if</span> (x &gt; 5)\n    {\n        <span class=\"kw\">int</span> y = x * 20;     <span class=\"cm\">// inner scope</span>\n        Console.WriteLine(x);  <span class=\"cm\">// OK</span>\n        Console.WriteLine(y);  <span class=\"cm\">// OK</span>\n    }\n    Console.WriteLine(x);      <span class=\"cm\">// OK</span>\n    Console.WriteLine(y);      <span class=\"cm\">// ERROR</span>\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>prints 10, then 200, then 10\nline 10: does not compile, y is out of scope</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Five pitfalls are worth memorising. <span class=\"mth\">=</span> in an if assigns instead of comparing, so <span class=\"mth\">if (ok = false)</span> is a bug. A stray semicolon ends the if, so the block below always runs. Missing braces mean only the next statement belongs to the if. A dangling else pairs with the nearest unmatched if. Float equality fails, so 0.1 + 0.2 == 0.3 is false. And string comparison is case sensitive, so \"red\" and \"RED\" differ.</p>\n  </div>\n  <div class=\"ar\">خمس أخطاء تستحق الحفظ. <span class=\"mth\">=</span> جوه الـ if بتسند بدل ما تقارن، فـ <span class=\"mth\">if (ok = false)</span> باج. والفاصلة المنقوطة الزايدة بتقفل الـ if، فالبلوك اللي تحتها بيتنفّذ دايمًا. وغياب الأقواس معناه إن الجملة اللي بعدها بس هي اللي تبع الـ if. والـ else المعلّق بيتبع أقرب if. ومقارنة الـ float بتفشل، فـ 0.1 + 0.2 == 0.3 بتبقى false. ومقارنة النصوص حساسة للحالة، فـ \"red\" و \"RED\" مختلفين.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 2;\n<span class=\"kw\">if</span> (x &gt; 5);   <span class=\"cm\">// stray semicolon</span>\n{\n    Console.WriteLine(<span class=\"st\">\"x greater than 5\"</span>);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>x greater than 5</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That is valid C# and a logical mistake at the same time: the semicolon closed the if, so the block is a separate statement that always runs.</p>\n  </div>\n  <div class=\"ar\">ده C# صحيح وغلط منطقي في نفس الوقت: الفاصلة قفلت الـ if، فالبلوك جملة مستقلة بتتنفّذ دايمًا.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "اختيار الأداة الصح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Choosing the right tool <span class=\"g\">اختيار الأداة الصح</span></h2>\n  <span class=\"en2\">Lecture 6 · 6.12</span>\n  <span class=\"lead\">متى if ومتى switch.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Situation</th><th>Use</th></tr>\n    <tr><td>One condition, optional action</td><td class=\"mono\">if</td></tr>\n    <tr><td>Two alternatives</td><td class=\"mono\">if-else or ?:</td></tr>\n    <tr><td>Exclusive ranges or conditions</td><td class=\"mono\">if-else-if ladder</td></tr>\n    <tr><td>One value against many fixed cases</td><td class=\"mono\">switch</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap: sequence, selection and repetition are the three control structures; if runs a block only when the condition is true; if-else runs exactly one of two branches; a nested if checks a second condition only after the first passes; the ladder tests conditions in order and stops at the first true one, so the most specific condition goes first; an else pairs with the nearest unmatched if; switch compares one expression with constant labels, needs a break in every section, and does not accept double; inner scopes see outer variables but not the reverse.</p>\n  </div>\n  <div class=\"ar\">المراجعة: التتابع والاختيار والتكرار هي التلات بنايات؛ والـ if بتنفّذ بلوك بس لما الشرط true؛ والـ if-else بتنفّذ فرع واحد بالظبط من اتنين؛ والـ if المتداخل بيفحص شرط تاني بعد نجاح الأول؛ والسلم بيفحص بالترتيب وبيوقف عند أول true، فالأخص بييجي الأول؛ والـ else بيتبع أقرب if غير متطابقة؛ والـ switch بتقارن تعبير واحد بلابلات ثابتة، ومحتاجة break في كل قسم، ومابتقبلش double؛ والنطاق الداخلي بيشوف الخارجي والعكس لأ.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Code</th><th>What goes wrong</th><th>Fix</th></tr>\n    <tr><td>if (ok = true)</td><td class=\"mono\">assigns, always true</td><td class=\"mono\">use ==</td></tr>\n    <tr><td>if (x > 5);</td><td class=\"mono\">the if ends at the semicolon</td><td class=\"mono\">remove the semicolon</td></tr>\n    <tr><td>if (a) b; c;</td><td class=\"mono\">c runs always</td><td class=\"mono\">add braces</td></tr>\n    <tr><td>switch (grade) on double</td><td class=\"mono\">does not compile</td><td class=\"mono\">use if-else</td></tr>\n    <tr><td>case 1: ... (no break)</td><td class=\"mono\">CS0163</td><td class=\"mono\">end with break</td></tr>\n    <tr><td>if (score >= 50) first in a ladder</td><td class=\"mono\">a 95 prints Pass</td><td class=\"mono\">most specific first</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The three fundamental control structures are:",
     "qAr": "التلات بنايات الأساسية لمسار التنفيذ هي:",
     "opts": [
      "sequence, selection, repetition",
      "input, process, output",
      "if, switch, loop",
      "class, method, statement"
     ],
     "optsAr": [
      "التتابع والاختيار والتكرار",
      "إدخال ومعالجة وإخراج",
      "if و switch و loop",
      "كلاس ودالة وجملة"
     ],
     "a": 0,
     "why": "Structured programming explains control flow with these three.",
     "whyAr": "البرمجة المنظمة بتشرح مسار التنفيذ بالتلاتة دول.",
     "sec": "blocks"
    },
    {
     "type": "mc",
     "q": "Selection means:",
     "qAr": "الاختيار معناه:",
     "opts": [
      "statements run one after another",
      "execution follows one of several paths",
      "a block repeats",
      "the program stops"
     ],
     "optsAr": [
      "الجمل بتتنفّذ ورا بعضها",
      "التنفيذ بيمشي في واحد من مسارات",
      "بلوك بيتكرر",
      "البرنامج بيقف"
     ],
     "a": 1,
     "why": "Selection chooses a path; sequence and repetition are the other two.",
     "whyAr": "الاختيار بيختار مسار؛ والتتابع والتكرار الاتنين التانيين.",
     "sec": "blocks"
    },
    {
     "type": "mc",
     "q": "C# provides which statements for branching?",
     "qAr": "الـ C# بتدي أنهي جمل للتفريع؟",
     "opts": [
      "if, if-else, switch",
      "for, while, do",
      "try, catch, finally",
      "class, method, return"
     ],
     "optsAr": [
      "if و if-else و switch",
      "for و while و do",
      "try و catch و finally",
      "class و method و return"
     ],
     "a": 0,
     "why": "The lecture names exactly these three.",
     "whyAr": "المحاضرة بتسمّي التلاتة دول بالظبط.",
     "sec": "branch"
    },
    {
     "type": "mc",
     "q": "In an if statement, the block runs:",
     "qAr": "في جملة if، البلوك بيتنفّذ:",
     "opts": [
      "always",
      "only when the condition is true",
      "only when the condition is false",
      "once per loop"
     ],
     "optsAr": [
      "دايمًا",
      "بس لما الشرط true",
      "بس لما الشرط false",
      "مرة كل لفة"
     ],
     "a": 1,
     "why": "if runs the block only when the condition is true.",
     "whyAr": "الـ if بتنفّذ البلوك بس لما الشرط true.",
     "sec": "if"
    },
    {
     "type": "mc",
     "q": "if (score >= 50) with score = 30 prints:",
     "qAr": "‏if (score >= 50) لما score = 30 بتطبع:",
     "opts": [
      "Pass",
      "nothing from the if block",
      "Fail",
      "an error"
     ],
     "optsAr": [
      "Pass",
      "ولا حاجة من بلوك الـ if",
      "Fail",
      "خطأ"
     ],
     "a": 1,
     "why": "The condition is false, so the block is skipped.",
     "whyAr": "الشرط false، فالبلوك بيتخطّى.",
     "sec": "if"
    },
    {
     "type": "mc",
     "q": "In an if-else statement:",
     "qAr": "في جملة if-else:",
     "opts": [
      "both branches run",
      "exactly one branch runs",
      "neither branch runs",
      "the else always runs"
     ],
     "optsAr": [
      "الفرعين بيتنفّذوا",
      "فرع واحد بالظبط بيتنفّذ",
      "ولا فرع بيتنفّذ",
      "الـ else دايمًا بيتنفّذ"
     ],
     "a": 1,
     "why": "A program can never execute both branches.",
     "whyAr": "مستحيل البرنامج ينفّذ الفرعين.",
     "sec": "ifelse"
    },
    {
     "type": "mc",
     "q": "With score = 90, if-else on score >= 50 prints:",
     "qAr": "لما score = 90، ‏if-else على score >= 50 بتطبع:",
     "opts": [
      "Pass",
      "Fail",
      "Pass then Fail",
      "nothing"
     ],
     "optsAr": [
      "Pass",
      "Fail",
      "Pass وبعدها Fail",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "The condition is true, so the if branch runs.",
     "whyAr": "الشرط true، ففرع الـ if هو اللي بيتنفّذ.",
     "sec": "ifelse"
    },
    {
     "type": "mc",
     "q": "A nested if runs its inner if:",
     "qAr": "الـ if المتداخل بينفّذ الـ if الداخلي:",
     "opts": [
      "always",
      "only when the outer condition is true",
      "only when the outer is false",
      "never"
     ],
     "optsAr": [
      "دايمًا",
      "بس لما الشرط الخارجي true",
      "بس لما الخارجي false",
      "أبدًا"
     ],
     "a": 1,
     "why": "The inner if is reached only when the outer condition passes.",
     "whyAr": "الـ if الداخلي بيوصل له بس لما الشرط الخارجي ينجح.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "bool isRegistered = false, feesPaid = true; the nested check prints:",
     "qAr": "bool isRegistered = false, feesPaid = true; الفحص المتداخل بيطبع:",
     "opts": [
      "You can enter the exam.",
      "nothing",
      "an error",
      "false"
     ],
     "optsAr": [
      "You can enter the exam.",
      "ولا حاجة",
      "خطأ",
      "false"
     ],
     "a": 1,
     "why": "The outer condition is false, so the inner check never runs.",
     "whyAr": "الشرط الخارجي false، فالفحص الداخلي مابيتنفّذش.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "In the login example with username admin and password 0000, the output is:",
     "qAr": "في مثال تسجيل الدخول باسم admin وكلمة 0000، الناتج:",
     "opts": [
      "Login Successful",
      "Wrong Password",
      "Wrong Username",
      "nothing"
     ],
     "optsAr": [
      "Login Successful",
      "Wrong Password",
      "Wrong Username",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "The username matched, so the inner check runs and the password fails.",
     "whyAr": "الاسم طابق، فالفحص الداخلي اشتغل وكلمة السر غلط.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "Once a condition in an if-else-if ladder is true:",
     "qAr": "أول ما شرط في سلم if-else-if يبقى true:",
     "opts": [
      "the remaining conditions are still tested",
      "the remaining conditions are skipped",
      "the program restarts",
      "the else runs too"
     ],
     "optsAr": [
      "الشروط الباقية لسه بتتفحص",
      "الشروط الباقية بتتخطّى",
      "البرنامج بيبدأ من الأول",
      "الـ else كمان بيتنفّذ"
     ],
     "a": 1,
     "why": "The ladder stops at the first true condition.",
     "whyAr": "السلم بيوقف عند أول شرط true.",
     "sec": "ladder"
    },
    {
     "type": "mc",
     "q": "In a grades ladder, which condition must come first?",
     "qAr": "في سلم الدرجات، أنهي شرط لازم ييجي الأول؟",
     "opts": [
      "score >= 50",
      "score >= 70",
      "score >= 85",
      "the order does not matter"
     ],
     "optsAr": [
      "score >= 50",
      "score >= 70",
      "score >= 85",
      "الترتيب مش مهم"
     ],
     "a": 2,
     "why": "The most specific condition goes first, otherwise 95 prints Pass.",
     "whyAr": "الأخص بييجي الأول، وإلا ٩٥ هتطبع Pass.",
     "sec": "ladder"
    },
    {
     "type": "mc",
     "q": "A score of 95 with the ladder if (score >= 50) first prints:",
     "qAr": "درجة ٩٥ مع سلم بيبدأ بـ if (score >= 50) بتطبع:",
     "opts": [
      "Pass",
      "Good",
      "Excellent",
      "nothing"
     ],
     "optsAr": [
      "Pass",
      "Good",
      "Excellent",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "The first condition is already true, so the rest is skipped.",
     "whyAr": "الشرط الأول true خلاص، فالباقي بيتخطّى.",
     "sec": "ladder"
    },
    {
     "type": "mc",
     "q": "A dangling else belongs to:",
     "qAr": "الـ else المعلّق بيتبع:",
     "opts": [
      "the first if",
      "the nearest unmatched if",
      "the outer if always",
      "the last if in the file"
     ],
     "optsAr": [
      "أول if",
      "أقرب if غير متطابقة",
      "الـ if الخارجي دايمًا",
      "آخر if في الملف"
     ],
     "a": 1,
     "why": "The else pairs with the nearest unmatched if.",
     "whyAr": "الـ else بيتبع أقرب if غير متطابقة.",
     "sec": "dangling"
    },
    {
     "type": "mc",
     "q": "The safest way to avoid a dangling else is:",
     "qAr": "أضمن طريقة لتجنّب الـ else المعلّق:",
     "opts": [
      "use more else statements",
      "always use braces",
      "avoid nesting",
      "use switch"
     ],
     "optsAr": [
      "تستخدم else أكتر",
      "تستخدم الأقواس دايمًا",
      "تتجنّب التداخل",
      "تستخدم switch"
     ],
     "a": 1,
     "why": "Braces make the structure explicit.",
     "whyAr": "الأقواس بتوضّح التركيب.",
     "sec": "dangling"
    },
    {
     "type": "mc",
     "q": "switch is the right tool when:",
     "qAr": "الـ switch هي الأداة الصح لما:",
     "opts": [
      "there are two alternatives",
      "one value is matched against many fixed cases",
      "a block must repeat",
      "a range must be checked"
     ],
     "optsAr": [
      "فيه بديلين",
      "قيمة واحدة بتتقارن بحالات ثابتة كتير",
      "بلوك لازم يتكرر",
      "مدى لازم يتفحص"
     ],
     "a": 1,
     "why": "That is exactly what switch is for; ranges use a ladder.",
     "whyAr": "ده بالظبط شغل الـ switch؛ والمديات بتستخدم السلم.",
     "sec": "switch"
    },
    {
     "type": "mc",
     "q": "A grade in ranges 85+, 70-84, 50-69, below 50 should use:",
     "qAr": "درجة في مديات ٨٥+ و٧٠-٨٤ و٥٠-٦٩ وأقل من ٥٠ تستخدم:",
     "opts": [
      "switch on the score",
      "an if-else-if ladder",
      "a nested if only",
      "a for loop"
     ],
     "optsAr": [
      "switch على الدرجة",
      "سلم if-else-if",
      "if متداخل بس",
      "حلقة for"
     ],
     "a": 1,
     "why": "Ranges are not discrete values, so switch does not fit.",
     "whyAr": "المديات مش قيم منفصلة، فالـ switch مش مناسب.",
     "sec": "switch"
    },
    {
     "type": "mc",
     "q": "switch (day) with day = 9 and a default label prints:",
     "qAr": "‏switch (day) لما day = 9 وفيه default بتطبع:",
     "opts": [
      "nothing",
      "the default block",
      "the first case",
      "an error"
     ],
     "optsAr": [
      "ولا حاجة",
      "بلوك الـ default",
      "أول حالة",
      "خطأ"
     ],
     "a": 1,
     "why": "default runs when no case matches.",
     "whyAr": "الـ default بيتنفّذ لما مفيش حالة مطابقة.",
     "sec": "switch"
    },
    {
     "type": "mc",
     "q": "Every case section in C# must end with:",
     "qAr": "كل قسم حالة في C# لازم ينتهي بـ:",
     "opts": [
      "a semicolon",
      "a jump statement such as break",
      "a comment",
      "the default label"
     ],
     "optsAr": [
      "فاصلة منقوطة",
      "جملة قفز زي break",
      "تعليق",
      "لابل default"
     ],
     "a": 1,
     "why": "C# does not fall through, so each section needs break.",
     "whyAr": "الـ C# مابتنزلش للقسم اللي بعده، فكل قسم محتاج break.",
     "sec": "brk"
    },
    {
     "type": "mc",
     "q": "A case section without break causes:",
     "qAr": "قسم حالة من غير break بيسبب:",
     "opts": [
      "a runtime error",
      "compile error CS0163",
      "fall through to the next case",
      "nothing"
     ],
     "optsAr": [
      "خطأ وقت التشغيل",
      "خطأ تجميع CS0163",
      "نزول للحالة اللي بعدها",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "Missing break is a compile error in C#.",
     "whyAr": "نسيان الـ break خطأ في التجميع في C#.",
     "sec": "brk"
    },
    {
     "type": "mc",
     "q": "Stacking two empty case labels means:",
     "qAr": "تراكم حالتي حالة فاضيتين معناه:",
     "opts": [
      "both are ignored",
      "both values share one block",
      "an error",
      "the first one wins"
     ],
     "optsAr": [
      "الاتنين بيتجاهلوا",
      "القيمتين بيتشاركوا بلوك واحد",
      "خطأ",
      "الأول بيكسب"
     ],
     "a": 1,
     "why": "Empty labels fall into the same block.",
     "whyAr": "اللابلات الفاضية بتنزل على نفس البلوك.",
     "sec": "brk"
    },
    {
     "type": "mc",
     "q": "switch on a double in C# 6.0:",
     "qAr": "‏switch على double في C# 6.0:",
     "opts": [
      "works normally",
      "is a compilation error",
      "works only with case 0.1",
      "needs a cast"
     ],
     "optsAr": [
      "بيشتغل عادي",
      "خطأ في التجميع",
      "بيشتغل بس مع case 0.1",
      "محتاج cast"
     ],
     "a": 1,
     "why": "float, double and decimal are not allowed as the governing expression.",
     "whyAr": "الـ float و double و decimal مينفعوش يكونوا تعبير الـ switch.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "Which type is allowed in a traditional switch?",
     "qAr": "أنهي نوع مسموح في switch تقليدي؟",
     "opts": [
      "double",
      "decimal",
      "string",
      "float"
     ],
     "optsAr": [
      "double",
      "decimal",
      "string",
      "float"
     ],
     "a": 2,
     "why": "int, char, string, bool and enum are allowed.",
     "whyAr": "المسموح int و char و string و bool و enum.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "A case label must be:",
     "qAr": "لابل الحالة لازم يكون:",
     "opts": [
      "any variable",
      "a constant or constant expression",
      "a method call",
      "a string always"
     ],
     "optsAr": [
      "أي متغير",
      "ثابت أو تعبير ثابت",
      "استدعاء دالة",
      "نص دايمًا"
     ],
     "a": 1,
     "why": "The compiler must know the value at compile time.",
     "whyAr": "المترجم لازم يعرف القيمة وقت التجميع.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "In a switch on char, case ('A' + 1) without a cast:",
     "qAr": "في switch على char، ‏case ('A' + 1) من غير cast:",
     "opts": [
      "matches B",
      "is the int 66 and does not match",
      "is a compile error",
      "matches A"
     ],
     "optsAr": [
      "بيطابق B",
      "بيبقى int ٦٦ ومش بيطابق",
      "خطأ في التجميع",
      "بيطابق A"
     ],
     "a": 1,
     "why": "Char arithmetic promotes to int, so the cast is needed.",
     "whyAr": "حساب الـ char بيتوسّع لـ int، فالـ cast مطلوب.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "An inner block can access:",
     "qAr": "البلوك الداخلي يقدر يوصل لـ:",
     "opts": [
      "only its own variables",
      "variables from outer blocks",
      "nothing outside",
      "only static variables"
     ],
     "optsAr": [
      "متغيراته بس",
      "متغيرات البلوكات الخارجية",
      "ولا حاجة بره",
      "المتغيرات الساكنة بس"
     ],
     "a": 1,
     "why": "Inside can see outside; outside cannot see inside.",
     "whyAr": "الداخل بيشوف الخارج، والخارج مش بيشوف الداخل.",
     "sec": "scope"
    },
    {
     "type": "mc",
     "q": "Console.WriteLine(y) after the inner block that declared y:",
     "qAr": "Console.WriteLine(y) بعد البلوك الداخلي اللي عرّف y:",
     "opts": [
      "prints y",
      "does not compile",
      "prints 0",
      "prints null"
     ],
     "optsAr": [
      "بيطبع y",
      "مش بيتجمّع",
      "بيطبع ٠",
      "بيطبع null"
     ],
     "a": 1,
     "why": "y is out of scope outside its block.",
     "whyAr": "الـ y بره نطاقه خارج البلوك.",
     "sec": "scope"
    },
    {
     "type": "mc",
     "q": "if (ok = false) is:",
     "qAr": "‏if (ok = false) هي:",
     "opts": [
      "a comparison",
      "an assignment, a logical bug",
      "a compile error",
      "always true"
     ],
     "optsAr": [
      "مقارنة",
      "إسناد، وده باج منطقي",
      "خطأ في التجميع",
      "دايمًا true"
     ],
     "a": 1,
     "why": "One = assigns, so the condition becomes false.",
     "whyAr": "علامة واحدة بتسند، فالشرط بيبقى false.",
     "sec": "scope"
    },
    {
     "type": "mc",
     "q": "if (x > 5); followed by a block means:",
     "qAr": "‏if (x > 5); وبعدها بلوك معناه:",
     "opts": [
      "the block runs only when x > 5",
      "the if ends at the semicolon and the block always runs",
      "a compile error",
      "nothing runs"
     ],
     "optsAr": [
      "البلوك بيتنفّذ بس لما x > 5",
      "الـ if بتقفل عند الفاصلة والبلوك بيتنفّذ دايمًا",
      "خطأ في التجميع",
      "ولا حاجة بتتنفّذ"
     ],
     "a": 1,
     "why": "The stray semicolon closes the if.",
     "whyAr": "الفاصلة الزايدة بتقفل الـ if.",
     "sec": "scope"
    },
    {
     "type": "mc",
     "q": "Comparing strings, \"red\" == \"RED\" is:",
     "qAr": "مقارنة النصوص، ‏\"red\" == \"RED\" بتبقى:",
     "opts": [
      "true",
      "false, comparison is case sensitive",
      "a compile error",
      "depends on the platform"
     ],
     "optsAr": [
      "true",
      "false، المقارنة حساسة للحالة",
      "خطأ في التجميع",
      "بيعتمد على النظام"
     ],
     "a": 1,
     "why": "String comparison is case sensitive; normalize with ToLower().",
     "whyAr": "مقارنة النصوص حساسة للحالة؛ وحّدها بـ ToLower().",
     "sec": "scope"
    }
   ]
  },
  {
   "n": 7,
   "id": "l7",
   "title": "الحلقات",
   "en": "Loops · for, while, do-while, foreach, break, continue",
   "kicker": "المحاضرة ٧ · CS101 · PROGRAMMING",
   "h1": "الحلقات: for و while و do-while و foreach",
   "sub": "مسار التنفيذ، وأنواع الحلقات الأربعة، وترتيب التنفيذ، و break و continue، والتداخل، ونوع العداد.",
   "sections": [
    {
     "id": "flow",
     "title": "مسار التنفيذ وبنايات الإدخال والمعالجة والإخراج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Control flow and the IPO blocks <span class=\"g\">مسار التنفيذ وبنايات الإدخال والمعالجة والإخراج</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.1</span>\n  <span class=\"lead\">التلاتة بيتحوّلوا لبعض.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Control flow is the order in which statements execute. A program is divided into three logical blocks, Input, Process and Output, and each block can be built from the same three structures: sequence, selection and iteration.</p>\n  </div>\n  <div class=\"ar\">مسار التنفيذ هو ترتيب تنفيذ الجمل. والبرنامج بيتقسم لتلات بلوكات منطقية: إدخال، ومعالجة، وإخراج، وكل بلوك بيتبني من نفس التلات بنايات: التتابع والاختيار والتكرار.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The input block can mix all three: a sequence of reads, an if that decides which value to read, and a do-while that repeats the read until the value is valid. The same is true of the output block.</p>\n  </div>\n  <div class=\"ar\">بلوك الإدخال يقدر يخلط التلاتة: تتابع قراءات، و if بيحدد تقرأ إيه، و do-while بيعيد القراءة لحد ما القيمة تبقى صالحة. ونفس الكلام على بلوك الإخراج.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> name = Console.ReadLine();\n<span class=\"kw\">int</span> age;\n<span class=\"kw\">do</span>\n{\n    age = <span class=\"kw\">int</span>.Parse(Console.ReadLine());\n} <span class=\"kw\">while</span> (age &lt; 1 || age &gt; 120);\n<span class=\"kw\">string</span> id = <span class=\"st\">\"\"</span>;\n<span class=\"kw\">if</span> (age &gt;= 18)\n    id = Console.ReadLine();</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Structures nest inside one another: both branches of a selection can hold any of the three, and a loop body can hold any of the three, to any depth.</p>\n  </div>\n  <div class=\"ar\">البنايات بتتحط جوه بعضها: فرعي الاختيار يقبلوا أي واحدة من التلاتة، وجسم الحلقة يقبل أي واحدة منهم، لأي عمق.</div>\n</div>"
    },
    {
     "id": "loop",
     "title": "الحلقة إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What a loop is <span class=\"g\">الحلقة إيه</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.2</span>\n  <span class=\"lead\">أربع أنواع، وشغل مكرر أقل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A loop repeatedly executes a block of code as long as a condition is true, which removes the redundancy of writing the same statements again and again. C# has four loop types: for, while, do-while and foreach.</p>\n  </div>\n  <div class=\"ar\">الحلقة بتعيد تنفيذ بلوك كود طول ما الشرط true، وده بيشيل تكرار إنك تكتب نفس الجمل تاني وتاني. والـ C# فيها أربع أنواع: for و while و do-while و foreach.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The sum of squares example shows the difference. Writing the three lines by hand for 2, 3 and 4 gives 4 + 9 + 16 = 29, and the for loop gives the same 29 in three lines of code.</p>\n  </div>\n  <div class=\"ar\">مثال مجموع المربعات بيوضّح الفرق. كتابة التلات سطور بإيدك للأعداد ٢ و٣ و٤ بتدي ٤ + ٩ + ١٦ = ٢٩، والحلقة for بتدي نفس الـ ٢٩ في تلات سطور.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> sumOfSquares = 0;\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 2; i &lt;= 4; i++)\n{\n    sumOfSquares += i * i;\n}\nConsole.WriteLine(<span class=\"st\">\"Sum of squares: \"</span> + sumOfSquares);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Sum of squares: 29</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Loop</th><th>Use it when</th><th>Note</th></tr>\n    <tr><td>for</td><td class=\"mono\">number of iterations known</td><td class=\"mono\">most common</td></tr>\n    <tr><td>while</td><td class=\"mono\">condition checked before the body</td><td class=\"mono\">most basic</td></tr>\n    <tr><td>do-while</td><td class=\"mono\">condition checked after the body</td><td class=\"mono\">runs at least once</td></tr>\n    <tr><td>foreach</td><td class=\"mono\">for each element in a collection</td><td class=\"mono\">automatic</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "forloop",
     "title": "حلقة for",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The for loop <span class=\"g\">حلقة for</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.3</span>\n  <span class=\"lead\">تلات تعبيرات في سطر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The for loop is used when the number of iterations is known beforehand. Its header holds three expressions separated by semicolons: initialization runs once before the loop, the condition is checked before each iteration, and the update runs after each iteration.</p>\n  </div>\n  <div class=\"ar\">حلقة for بتستخدم لما عدد اللفات يبقى معروف مقدمًا. والهيدر فيه تلات تعبيرات بينهم فواصل منقوطة: التهيئة بتتنفّذ مرة قبل الحلقة، والشرط بيتفحص قبل كل لفة، والتحديث بيتنفّذ بعد كل لفة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; 3; i++)\n{\n    Console.WriteLine(i);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0\n1\n2</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>State</th><th>What happens</th></tr>\n    <tr><td>start</td><td class=\"mono\">i = 0</td><td class=\"mono\">initialization runs once</td></tr>\n    <tr><td>check</td><td class=\"mono\">0 &lt; 3 true</td><td class=\"mono\">body prints 0</td></tr>\n    <tr><td>update</td><td class=\"mono\">i = 1</td><td class=\"mono\">after the body</td></tr>\n    <tr><td>check</td><td class=\"mono\">1 &lt; 3 true</td><td class=\"mono\">body prints 1</td></tr>\n    <tr><td>update</td><td class=\"mono\">i = 2</td><td class=\"mono\">after the body</td></tr>\n    <tr><td>check</td><td class=\"mono\">2 &lt; 3 true</td><td class=\"mono\">body prints 2</td></tr>\n    <tr><td>update</td><td class=\"mono\">i = 3</td><td class=\"mono\">after the body</td></tr>\n    <tr><td>check</td><td class=\"mono\">3 &lt; 3 false</td><td class=\"mono\">loop ends</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "forcases",
     "title": "أشكال حلقة for",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Forms of the for loop <span class=\"g\">أشكال حلقة for</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.4</span>\n  <span class=\"lead\">نازل، ومتعدد، وفاضي، ومالوش نهاية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The three parts of the header decide the behaviour. A decrement loop counts down, multiple initializations use commas inside one declaration, and leaving out the initialization or the update is legal as long as something else moves the counter.</p>\n  </div>\n  <div class=\"ar\">التلات أجزاء في الهيدر هي اللي بتحدد السلوك. حلقة النقص بتعد تنازليًا، والتهيئة المتعددة بتستخدم فاصلة جوه تصريح واحد، وحذف التهيئة أو التحديث مسموح طالما فيه حاجة تانية بتحرك العداد.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 5; i &gt; 0; i--)\n    Console.Write(i + <span class=\"st\">\" \"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5 4 3 2 1</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two counters in one header are allowed, separated by commas. Both are updated after every iteration.</p>\n  </div>\n  <div class=\"ar\">عدادين في هيدر واحد مسموحين، بينهم فاصلة. والاتنين بيتحدّثوا بعد كل لفة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0, j = 10; i &lt; j; i++, j--)\n    Console.WriteLine(i + <span class=\"st\">\" \"</span> + j);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0 10\n1 9\n2 8\n3 7\n4 6</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An empty condition is treated as always true, which makes an infinite loop. That form is legal, but it needs a break inside the body to stop.</p>\n  </div>\n  <div class=\"ar\">الشرط الفاضي بيتعامل كأنه true دايمًا، وده بيعمل حلقة لا نهائية. والشكل ده مسموح، لكنه محتاج break جوه الجسم عشان يقف.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (;;)\n{\n    <span class=\"kw\">if</span> (done) <span class=\"kw\">break</span>;\n}</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Reading the header out loud helps in the exam: initialize once, test before every pass, update after every pass. If the test is already false the first time, the body runs zero times.</p>\n  </div>\n  <div class=\"ar\">قراءة الهيدر بصوت عالي بتساعد في الامتحان: تهيئة مرة واحدة، وفحص قبل كل لفة، وتحديث بعد كل لفة. ولو الفحص false من أول مرة، الجسم بيتنفّذ صفر مرة.</div>\n</div>"
    },
    {
     "id": "while",
     "title": "حلقة while",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>The while loop <span class=\"g\">حلقة while</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.5</span>\n  <span class=\"lead\">الشرط قبل الجسم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The while loop executes as long as the condition is true, and it is ideal when the number of iterations is not known in advance. The condition is evaluated before the body, so if it is false at the start the body never runs.</p>\n  </div>\n  <div class=\"ar\">حلقة while بتشتغل طول ما الشرط true، وهي مناسبة لما عدد اللفات مش معروف مقدمًا. والشرط بيتقيّم قبل الجسم، فلو كان false في البداية الجسم مابيتنفّذش أبدًا.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> i = 1;\n<span class=\"kw\">while</span> (i &lt;= 3)\n{\n    Console.WriteLine(i);\n    i++;\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>1\n2\n3</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>State</th><th>Condition</th><th>What happens</th></tr>\n    <tr><td>i = 1</td><td class=\"mono\">1 &lt;= 3 true</td><td class=\"mono\">prints 1, i becomes 2</td></tr>\n    <tr><td>i = 2</td><td class=\"mono\">2 &lt;= 3 true</td><td class=\"mono\">prints 2, i becomes 3</td></tr>\n    <tr><td>i = 3</td><td class=\"mono\">3 &lt;= 3 true</td><td class=\"mono\">prints 3, i becomes 4</td></tr>\n    <tr><td>i = 4</td><td class=\"mono\">4 &lt;= 3 false</td><td class=\"mono\">loop ends</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "whileex",
     "title": "while بمتغير تحكم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>while with a control variable <span class=\"g\">while بمتغير تحكم</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.6</span>\n  <span class=\"lead\">مش لازم عداد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A while loop does not need a counter. The power of two example uses product as a control variable: it starts at 2 and doubles until it passes 1000, giving 4, 8, 16, 32, 64, 128, 256, 512 and finally 1024.</p>\n  </div>\n  <div class=\"ar\">حلقة while مش محتاجة عداد. مثال قوة الاثنين بيستخدم product كمتغير تحكم: بيبدأ بـ ٢ وبيتضاعف لحد ما يعدي ١٠٠٠، فبيطلع ٤ و٨ و١٦ و٣٢ و٦٤ و١٢٨ و٢٥٦ و٥١٢ وفي الآخر ١٠٢٤.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> product = 2;\n<span class=\"kw\">while</span> (product &lt;= 1000)\n    product = 2 * product;\nConsole.WriteLine(product);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>1024</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An infinite loop has a condition that never becomes false, such as <span class=\"mth\">while (true)</span>. It only stops with a break inside the body or by interrupting the program.</p>\n  </div>\n  <div class=\"ar\">الحلقة اللانهائية شرطها مبيبقاش false أبدًا، زي <span class=\"mth\">while (true)</span>. ومابتقفش إلا بـ break جوه الجسم أو بمقاطعة البرنامج.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> i = 1;\n<span class=\"kw\">while</span> (<span class=\"kw\">true</span>)\n{\n    Console.WriteLine(i);\n    i++;\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>prints 1, 2, 3, ... with no end</div>"
    },
    {
     "id": "dowhile",
     "title": "حلقة do-while",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The do-while loop <span class=\"g\">حلقة do-while</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.7</span>\n  <span class=\"lead\">مرة على الأقل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The do-while loop is like while, but it guarantees the body runs at least once, even when the condition is false from the start, because the condition is checked after the body.</p>\n  </div>\n  <div class=\"ar\">حلقة do-while زي while، لكنها بتضمن إن الجسم يتنفّذ مرة على الأقل، حتى لو الشرط false من البداية، لأن الشرط بيتفحص بعد الجسم.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> i = 1;\n<span class=\"kw\">do</span>\n{\n    Console.WriteLine(i);\n    i++;\n} <span class=\"kw\">while</span> (i &lt;= 3);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>1\n2\n3</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Loop</th><th>Check</th><th>Minimum runs</th></tr>\n    <tr><td>while</td><td class=\"mono\">condition before the body</td><td class=\"mono\">may run zero times</td></tr>\n    <tr><td>do-while</td><td class=\"mono\">condition after the body</td><td class=\"mono\">runs at least once</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> i = 10;\n<span class=\"kw\">while</span> (i &lt; 3) { Console.WriteLine(i); }\n<span class=\"kw\">do</span> { Console.WriteLine(i); } <span class=\"kw\">while</span> (i &lt; 3);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>10</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Only the do-while printed, once, even though the condition was false. The while body never ran.</p>\n  </div>\n  <div class=\"ar\">الـ do-while بس هي اللي طبعت، مرة واحدة، رغم إن الشرط false. وجسم الـ while مابتنفّذش خالص.</div>\n</div>"
    },
    {
     "id": "dowhere",
     "title": "إمتى do-while هي الاختيار الصح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Where do-while is the right choice <span class=\"g\">إمتى do-while هي الاختيار الصح</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.8</span>\n  <span class=\"lead\">التحقق من الإدخال والقوائم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Input validation is the classic case: prompt at least once, then repeat while the value is invalid. With a while loop you would have to write the prompt and the read twice, once before the loop and once inside it, which duplicates code.</p>\n  </div>\n  <div class=\"ar\">التحقق من الإدخال هو الحالة الكلاسيكية: اطلب مرة على الأقل، وبعدها كرر طول ما القيمة غير صالحة. ومع while هتضطر تكتب الطلب والقراءة مرتين، مرة قبل الحلقة ومرة جواها، وده تكرار في الكود.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> number;\n<span class=\"kw\">do</span>\n{\n    Console.Write(<span class=\"st\">\"Please enter a number greater than 0: \"</span>);\n    number = <span class=\"kw\">int</span>.Parse(Console.ReadLine());\n} <span class=\"kw\">while</span> (number &lt;= 0);</pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A menu is the second case: show the menu, read the choice, run the option, and repeat until the exit choice. The switch inside the loop picks the option, and the do-while guarantees the menu is shown at least once.</p>\n  </div>\n  <div class=\"ar\">القائمة هي الحالة التانية: اعرض القائمة، اقرأ الاختيار، نفّذ الاختيار، وكرر لحد ما يختار الخروج. والـ switch جوه الحلقة بتختار الأمر، والـ do-while بتضمن إن القائمة تتعرض مرة على الأقل.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> choice;\n<span class=\"kw\">do</span>\n{\n    Console.WriteLine(<span class=\"st\">\"1. Option 1\"</span>);\n    Console.WriteLine(<span class=\"st\">\"3. Exit\"</span>);\n    choice = <span class=\"kw\">int</span>.Parse(Console.ReadLine());\n    <span class=\"kw\">switch</span> (choice)\n    {\n        <span class=\"kw\">case</span> 1: Console.WriteLine(<span class=\"st\">\"Option 1\"</span>); <span class=\"kw\">break</span>;\n        <span class=\"kw\">case</span> 3: Console.WriteLine(<span class=\"st\">\"Exiting\"</span>); <span class=\"kw\">break</span>;\n        <span class=\"kw\">default</span>: Console.WriteLine(<span class=\"st\">\"Invalid\"</span>); <span class=\"kw\">break</span>;\n    }\n} <span class=\"kw\">while</span> (choice != 3);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Input 1 then 3 · Expected output</span>1. Option 1\n3. Exit\nOption 1\n1. Option 1\n3. Exit\nExiting</div>"
    },
    {
     "id": "foreach",
     "title": "حلقة foreach",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>The foreach loop <span class=\"g\">حلقة foreach</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.9</span>\n  <span class=\"lead\">لكل عنصر في مجموعة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>foreach loops once for each element in a collection such as a string or an array, with no counter and no condition to maintain. The syntax names the element type, the variable, the keyword in, and the collection.</p>\n  </div>\n  <div class=\"ar\">حلقة foreach بتلف مرة لكل عنصر في مجموعة زي نص أو مصفوفة، من غير عداد ولا شرط تتابعه. والصيغة بتسمّي نوع العنصر، والمتغير، وكلمة in، والمجموعة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> str = <span class=\"st\">\"Hello\"</span>;\n<span class=\"kw\">foreach</span> (<span class=\"kw\">char</span> ch <span class=\"kw\">in</span> str)\n{\n    Console.WriteLine(ch);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>H\ne\nl\nl\no</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>foreach will be used a lot in the arrays chapter, where it replaces a for loop that only reads each element.</p>\n  </div>\n  <div class=\"ar\">الـ foreach هتستخدم كتير في فصل المصفوفات، حيث بتغني عن for اللي بتقرأ كل عنصر وبس.</div>\n</div>"
    },
    {
     "id": "jumps",
     "title": "break و continue",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>break and continue <span class=\"g\">break و continue</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.10</span>\n  <span class=\"lead\">خروج كامل، أو تخطي لفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Jump statements change the normal flow of a loop. <b>break</b> leaves the loop entirely, whatever the condition says. <b>continue</b> skips the rest of the current iteration and moves to the next one. Both are usually placed inside an if in the loop body.</p>\n  </div>\n  <div class=\"ar\">جمل القفز بتغيّر المسار الطبيعي للحلقة. <b>break</b> بتخرج من الحلقة بالكامل، مهما كان الشرط. و<b>continue</b> بتتخطّى باقي اللفة الحالية وتنتقل للي بعدها. والاتنين بيتحطوا عادة جوه if في جسم الحلقة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= 5; i++)\n{\n    <span class=\"kw\">if</span> (i == 2) <span class=\"kw\">break</span>;\n    Console.WriteLine(i);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (break)</span>1</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= 5; i++)\n{\n    <span class=\"kw\">if</span> (i == 2) <span class=\"kw\">continue</span>;\n    Console.WriteLine(i);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (continue)</span>1\n3\n4\n5</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>With break the loop stops at 2. With continue only the printing of 2 is skipped, and the loop carries on to 5. If you moved i++ to the last line of the body, continue would skip the increment too and the loop would never end.</p>\n  </div>\n  <div class=\"ar\">مع break الحلقة بتقف عند ٢. ومع continue الطباعة بتاعة ٢ بس هي اللي بتتخطّى، والحلقة بتكمل لـ ٥. ولو نقلت i++ لآخر سطر في الجسم، الـ continue هتتخطّى الزيادة كمان والحلقة مش هتخلص.</div>\n</div>"
    },
    {
     "id": "nested",
     "title": "الحلقات المتداخلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Nested loops <span class=\"g\">الحلقات المتداخلة</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.11</span>\n  <span class=\"lead\">حلقة جوه حلقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Nesting loops means placing one loop inside another, which is useful for tables, multi-dimensional arrays and any task with two levels of repetition. The inner loop finishes completely for every single pass of the outer loop.</p>\n  </div>\n  <div class=\"ar\">تداخل الحلقات معناه تحط حلقة جوه حلقة، وده مفيد للجداول والمصفوفات متعددة الأبعاد وأي مهمة فيها مستويين تكرار. والحلقة الداخلية بتخلص بالكامل في كل لفة واحدة من الخارجية.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> i = 2, j;\n<span class=\"kw\">while</span> (i &lt;= 3)\n{\n    j = 1;\n    <span class=\"kw\">while</span> (j &lt;= 10)\n    {\n        Console.WriteLine(i + <span class=\"st\">\" x \"</span> + j + <span class=\"st\">\" = \"</span> + i * j);\n        j++;\n    }\n    i++;\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output (first lines)</span>2 x 1 = 2\n2 x 2 = 4\n...\n2 x 10 = 20\n3 x 1 = 3\n...</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three levels give the 3-bit binary numbers: each of the three loops runs from 0 to 1, and the inner statement prints one combination.</p>\n  </div>\n  <div class=\"ar\">تلات مستويات بتدي الأعداد الثنائية بثلاث بتات: كل حلقة من التلاتة بتلف من ٠ لـ ١، والجملة الداخلية بتطبع تركيبة واحدة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt;= 1; i++)\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> j = 0; j &lt;= 1; j++)\n        <span class=\"kw\">for</span> (<span class=\"kw\">int</span> k = 0; k &lt;= 1; k++)\n            Console.WriteLine(<span class=\"st\">\"{0}{1}{2}\"</span>, i, j, k);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>000\n001\n010\n011\n100\n101\n110\n111</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The star triangle uses the outer loop for the row and the inner loop for the columns of that row: row 1 prints one star, row 2 prints two, and so on.</p>\n  </div>\n  <div class=\"ar\">مثلث النجوم بيستخدم الحلقة الخارجية للصف والداخلية لأعمدة الصف: الصف الأول بيطبع نجمة، والتاني نجمتين، وهكذا.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> rows = 5;\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= rows; i++)\n{\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> j = 1; j &lt;= i; j++)\n    {\n        Console.Write(<span class=\"st\">\"*\"</span>);\n    }\n    Console.WriteLine();\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>*\n**\n***\n****\n*****</div>"
    },
    {
     "id": "recap",
     "title": "العد والجمع ونوع العداد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Counting, summing and the counter type <span class=\"g\">العد والجمع ونوع العداد</span></h2>\n  <span class=\"en2\">Lecture 7 · 7.12</span>\n  <span class=\"lead\">عدّاد غلط بيدي نتيجة غلط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The count and sum example loops from 1 to 20 and counts the numbers divisible by 5, adding them up: 5, 10, 15 and 20 give count 4 and sum 50.</p>\n  </div>\n  <div class=\"ar\">مثال العد والجمع بيلف من ١ لـ ٢٠ ويعد الأعداد اللي بتتقسم على ٥ ويجمعها: ٥ و١٠ و١٥ و٢٠ بيدوا العد ٤ والمجموع ٥٠.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> count = 0;\n<span class=\"kw\">int</span> sum = 0;\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= 20; i++)\n{\n    <span class=\"kw\">if</span> (i % 5 == 0)\n    {\n        count++;\n        sum += i;\n    }\n}\nConsole.WriteLine(<span class=\"st\">\"Count = \"</span> + count);\nConsole.WriteLine(<span class=\"st\">\"Sum = \"</span> + sum);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Count = 4\nSum = 50</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Watch the counter type. A <span class=\"mth\">sbyte</span> counter that starts at 127 and increments wraps to -128, while a <span class=\"mth\">byte</span> counter at 255 wraps to 0. A byte counter that passes 255 wraps to 0 and keeps counting, so a do-while waiting for 10 comes back round to 10 after 256 passes. It looks infinite and it is not; the same is true of the sbyte example.</p>\n  </div>\n  <div class=\"ar\">خد بالك من نوع العداد. عداد <span class=\"mth\">sbyte</span> يبدأ من ١٢٧ ويزيد بيلف لسالب ١٢٨، وعداد <span class=\"mth\">byte</span> عند ٢٥٥ بيلف لصفر. و do-while على byte بيعدّي ٢٥٥ بيلف لصفر ويكمّل عد، فبيرجع لـ ١٠ تاني بعد ٢٥٦ لفة وبيقف. شكله لا نهائي وهو مش كده، ونفس الكلام على مثال الـ sbyte.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">sbyte</span> b4 = 10;\n<span class=\"kw\">do</span>\n{\n    Console.Write(b4++ + <span class=\"st\">\" \"</span>);\n} <span class=\"kw\">while</span> (b4 != 10);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>prints 10 11 12 ... 127 -128 ... and comes back to 10 after 256 passes\nit does equal 10 again, after a full wrap</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Tool</th><th>Meaning</th><th>Note</th></tr>\n    <tr><td>for</td><td class=\"mono\">iterations known</td><td class=\"mono\">counter in the header</td></tr>\n    <tr><td>while</td><td class=\"mono\">condition first</td><td class=\"mono\">may run zero times</td></tr>\n    <tr><td>do-while</td><td class=\"mono\">body first</td><td class=\"mono\">runs at least once</td></tr>\n    <tr><td>break</td><td class=\"mono\">leave the loop now</td><td class=\"mono\">anywhere in the body</td></tr>\n    <tr><td>continue</td><td class=\"mono\">skip this iteration</td><td class=\"mono\">the update still runs</td></tr>\n    <tr><td>nested</td><td class=\"mono\">inner completes per outer pass</td><td class=\"mono\">tables and patterns</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Which loop checks its condition before the body?",
     "qAr": "أنهي حلقة بتفحص الشرط قبل الجسم؟",
     "opts": [
      "do-while",
      "while",
      "foreach",
      "none"
     ],
     "optsAr": [
      "do-while",
      "while",
      "foreach",
      "ولا واحدة"
     ],
     "a": 1,
     "why": "while checks first; do-while checks after.",
     "whyAr": "الـ while بتفحص الأول، والـ do-while بعدين.",
     "sec": "while"
    },
    {
     "type": "mc",
     "q": "Which loop always runs its body at least once?",
     "qAr": "أنهي حلقة بتضمن تنفيذ الجسم مرة على الأقل؟",
     "opts": [
      "while",
      "for",
      "do-while",
      "foreach"
     ],
     "optsAr": [
      "while",
      "for",
      "do-while",
      "foreach"
     ],
     "a": 2,
     "why": "do-while checks the condition after the body.",
     "whyAr": "الـ do-while بتفحص الشرط بعد الجسم.",
     "sec": "dowhile"
    },
    {
     "type": "mc",
     "q": "In for (int i = 0; i &lt; 3; i++), how many times does the body run?",
     "qAr": "في for (int i = 0; i &lt; 3; i++)، الجسم بيتنفّذ كام مرة؟",
     "opts": [
      "2",
      "3",
      "4",
      "forever"
     ],
     "optsAr": [
      "٢",
      "٣",
      "٤",
      "للأبد"
     ],
     "a": 1,
     "why": "i takes 0, 1 and 2.",
     "whyAr": "الـ i بياخد ٠ و١ و٢.",
     "sec": "forloop"
    },
    {
     "type": "mc",
     "q": "for (int i = 0; i &lt; 3; i++) Console.WriteLine(i); prints:",
     "qAr": "‏for (int i = 0; i &lt; 3; i++) Console.WriteLine(i); بتطبع:",
     "opts": [
      "1 2 3",
      "0 1 2",
      "0 1 2 3",
      "nothing"
     ],
     "optsAr": [
      "١ ٢ ٣",
      "٠ ١ ٢",
      "٠ ١ ٢ ٣",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "The loop starts at 0 and stops before 3.",
     "whyAr": "الحلقة بتبدأ من ٠ وبتوقف قبل ٣.",
     "sec": "forloop"
    },
    {
     "type": "mc",
     "q": "In a for header, the update expression runs:",
     "qAr": "في هيدر الـ for، تعبير التحديث بيتنفّذ:",
     "opts": [
      "once before the loop",
      "before each check",
      "after each iteration",
      "never"
     ],
     "optsAr": [
      "مرة قبل الحلقة",
      "قبل كل فحص",
      "بعد كل لفة",
      "أبدًا"
     ],
     "a": 2,
     "why": "Update runs after the body, then the condition is checked again.",
     "whyAr": "التحديث بيتنفّذ بعد الجسم، وبعدها الشرط بيتفحص تاني.",
     "sec": "forloop"
    },
    {
     "type": "mc",
     "q": "for (int i = 5; i > 0; i--) prints:",
     "qAr": "‏for (int i = 5; i > 0; i--) بتطبع:",
     "opts": [
      "1 2 3 4 5",
      "5 4 3 2 1",
      "5 4 3 2 1 0",
      "nothing"
     ],
     "optsAr": [
      "١ ٢ ٣ ٤ ٥",
      "٥ ٤ ٣ ٢ ١",
      "٥ ٤ ٣ ٢ ١ ٠",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "It counts down from 5 and stops when i is 0.",
     "whyAr": "بتعد تنازليًا من ٥ وبتوقف لما i تبقى ٠.",
     "sec": "forcases"
    },
    {
     "type": "mc",
     "q": "A for loop with an empty condition means:",
     "qAr": "حلقة for بشرط فاضي معناها:",
     "opts": [
      "a compile error",
      "it never runs",
      "an infinite loop unless break runs",
      "it runs once"
     ],
     "optsAr": [
      "خطأ في التجميع",
      "مابتشتغلش",
      "حلقة لا نهائية إلا لو فيه break",
      "بتشتغل مرة"
     ],
     "a": 2,
     "why": "An empty condition is treated as always true.",
     "whyAr": "الشرط الفاضي بيتعامل كأنه true دايمًا.",
     "sec": "forcases"
    },
    {
     "type": "mc",
     "q": "int i = 1; while (i &lt;= 3) { Console.WriteLine(i); i++; } prints:",
     "qAr": "‏int i = 1; while (i &lt;= 3) { Console.WriteLine(i); i++; } بتطبع:",
     "opts": [
      "1 2 3",
      "0 1 2",
      "1 2 3 4",
      "1"
     ],
     "optsAr": [
      "١ ٢ ٣",
      "٠ ١ ٢",
      "١ ٢ ٣ ٤",
      "١"
     ],
     "a": 0,
     "why": "The condition allows 1, 2 and 3.",
     "whyAr": "الشرط بيسمح بـ ١ و٢ و٣.",
     "sec": "while"
    },
    {
     "type": "mc",
     "q": "If the while condition is false at the start:",
     "qAr": "لو شرط الـ while false في البداية:",
     "opts": [
      "the body runs once",
      "the body never runs",
      "the loop is infinite",
      "it is a compile error"
     ],
     "optsAr": [
      "الجسم بيتنفّذ مرة",
      "الجسم مابيتنفّذش أبدًا",
      "الحلقة لا نهائية",
      "خطأ في التجميع"
     ],
     "a": 1,
     "why": "while checks before the body.",
     "whyAr": "الـ while بتفحص قبل الجسم.",
     "sec": "while"
    },
    {
     "type": "mc",
     "q": "int product = 2; while (product &lt;= 1000) product = 2 * product; leaves product at:",
     "qAr": "‏int product = 2; while (product &lt;= 1000) product = 2 * product; بتسيب product عند:",
     "opts": [
      "1000",
      "512",
      "1024",
      "2048"
     ],
     "optsAr": [
      "١٠٠٠",
      "٥١٢",
      "١٠٢٤",
      "٢٠٤٨"
     ],
     "a": 2,
     "why": "The loop stops at the first value above 1000, which is 1024.",
     "whyAr": "الحلقة بتوقف عند أول قيمة أكبر من ١٠٠٠، وهي ١٠٢٤.",
     "sec": "whileex"
    },
    {
     "type": "mc",
     "q": "An infinite loop ends only with:",
     "qAr": "الحلقة اللانهائية بتقف بس بـ:",
     "opts": [
      "a continue",
      "a break or interrupting the program",
      "the else branch",
      "a semicolon"
     ],
     "optsAr": [
      "continue",
      "break أو مقاطعة البرنامج",
      "فرع else",
      "فاصلة منقوطة"
     ],
     "a": 1,
     "why": "while (true) needs break or an external stop.",
     "whyAr": "‏while (true) محتاجة break أو وقف خارجي.",
     "sec": "whileex"
    },
    {
     "type": "mc",
     "q": "int i = 10; do { Console.WriteLine(i); } while (i &lt; 3); prints:",
     "qAr": "‏int i = 10; do { Console.WriteLine(i); } while (i &lt; 3); بتطبع:",
     "opts": [
      "nothing",
      "10",
      "10 10 10 ...",
      "3"
     ],
     "optsAr": [
      "ولا حاجة",
      "١٠",
      "١٠ ١٠ ١٠ ...",
      "٣"
     ],
     "a": 1,
     "why": "The body runs once before the condition is checked.",
     "whyAr": "الجسم بيتنفّذ مرة قبل فحص الشرط.",
     "sec": "dowhile"
    },
    {
     "type": "mc",
     "q": "do-while is the right choice for:",
     "qAr": "الـ do-while هي الاختيار الصح لـ:",
     "opts": [
      "counting to 10",
      "input validation that must ask at least once",
      "reading an array",
      "an infinite loop"
     ],
     "optsAr": [
      "العد لـ ١٠",
      "تحقق إدخال لازم يسأل مرة على الأقل",
      "قراءة مصفوفة",
      "حلقة لا نهائية"
     ],
     "a": 1,
     "why": "The prompt must appear at least once.",
     "whyAr": "الطلب لازم يظهر مرة على الأقل.",
     "sec": "dowhere"
    },
    {
     "type": "mc",
     "q": "Replacing that do-while with while causes:",
     "qAr": "استبدال الـ do-while دي بـ while بيسبب:",
     "opts": [
      "a compile error",
      "duplicated input code",
      "an infinite loop",
      "nothing"
     ],
     "optsAr": [
      "خطأ في التجميع",
      "تكرار كود الإدخال",
      "حلقة لا نهائية",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "The read must be written before the loop and inside it.",
     "whyAr": "القراءة لازم تتكتب قبل الحلقة وجواها.",
     "sec": "dowhere"
    },
    {
     "type": "mc",
     "q": "foreach (char ch in \"Hello\") prints:",
     "qAr": "‏foreach (char ch in \"Hello\") بتطبع:",
     "opts": [
      "Hello once",
      "each character on its own line",
      "the length",
      "an error"
     ],
     "optsAr": [
      "Hello مرة",
      "كل حرف في سطر",
      "الطول",
      "خطأ"
     ],
     "a": 1,
     "why": "foreach visits every element of the string.",
     "whyAr": "الـ foreach بتمر على كل عنصر في النص.",
     "sec": "foreach"
    },
    {
     "type": "mc",
     "q": "break inside a loop:",
     "qAr": "‏break جوه الحلقة:",
     "opts": [
      "skips one iteration",
      "leaves the loop entirely",
      "restarts the loop",
      "does nothing"
     ],
     "optsAr": [
      "بتتخطّى لفة",
      "بتخرج من الحلقة بالكامل",
      "بتعيد الحلقة من الأول",
      "مبتعملش حاجة"
     ],
     "a": 1,
     "why": "break exits the loop whatever the condition says.",
     "whyAr": "الـ break بتخرج من الحلقة مهما كان الشرط.",
     "sec": "jumps"
    },
    {
     "type": "mc",
     "q": "continue inside a loop:",
     "qAr": "‏continue جوه الحلقة:",
     "opts": [
      "leaves the loop",
      "skips the rest of this iteration",
      "stops the program",
      "restarts from zero"
     ],
     "optsAr": [
      "بتخرج من الحلقة",
      "بتتخطّى باقي اللفة الحالية",
      "بتوقف البرنامج",
      "بتبدأ من الصفر"
     ],
     "a": 1,
     "why": "The next iteration starts, and the update still runs.",
     "whyAr": "اللفة اللي بعدها بتبدأ، والتحديث بيتنفّذ.",
     "sec": "jumps"
    },
    {
     "type": "mc",
     "q": "for (int i = 1; i &lt;= 5; i++) { if (i == 2) break; Console.WriteLine(i); } prints:",
     "qAr": "‏for (int i = 1; i &lt;= 5; i++) { if (i == 2) break; Console.WriteLine(i); } بتطبع:",
     "opts": [
      "1",
      "1 3 4 5",
      "1 2",
      "nothing"
     ],
     "optsAr": [
      "١",
      "١ ٣ ٤ ٥",
      "١ ٢",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "The loop stops at i = 2 before printing it.",
     "whyAr": "الحلقة بتوقف عند i = ٢ قبل طباعته.",
     "sec": "jumps"
    },
    {
     "type": "mc",
     "q": "The same loop with continue instead of break prints:",
     "qAr": "نفس الحلقة بـ continue بدل break بتطبع:",
     "opts": [
      "1",
      "1 3 4 5",
      "1 2 3 4 5",
      "2"
     ],
     "optsAr": [
      "١",
      "١ ٣ ٤ ٥",
      "١ ٢ ٣ ٤ ٥",
      "٢"
     ],
     "a": 1,
     "why": "Only 2 is skipped.",
     "whyAr": "الـ ٢ بس هي اللي بتتخطّى.",
     "sec": "jumps"
    },
    {
     "type": "mc",
     "q": "Moving i++ to the last line of a for body with continue:",
     "qAr": "نقل i++ لآخر سطر في جسم for مع continue:",
     "opts": [
      "changes nothing",
      "skips the increment and can loop forever",
      "is a compile error",
      "runs the body twice"
     ],
     "optsAr": [
      "مابيغيّرش حاجة",
      "بيتخطّى الزيادة وممكن يلف للأبد",
      "خطأ في التجميع",
      "بينفّذ الجسم مرتين"
     ],
     "a": 1,
     "why": "continue jumps to the next iteration, skipping the rest of the body.",
     "whyAr": "الـ continue بتنط للفة اللي بعدها وتتخطّى باقي الجسم.",
     "sec": "jumps"
    },
    {
     "type": "mc",
     "q": "In nested loops, the inner loop:",
     "qAr": "في الحلقات المتداخلة، الحلقة الداخلية:",
     "opts": [
      "runs once in total",
      "completes for every pass of the outer loop",
      "runs before the outer loop",
      "never runs"
     ],
     "optsAr": [
      "بتشتغل مرة واحدة إجمالًا",
      "بتكمل في كل لفة من الخارجية",
      "بتشتغل قبل الخارجية",
      "مابتشتغلش"
     ],
     "a": 1,
     "why": "The outer loop drives the inner one each pass.",
     "whyAr": "الخارجية بتعيد تشغيل الداخلية في كل لفة.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "Three nested loops from 0 to 1 print how many lines?",
     "qAr": "تلات حلقات متداخلة من ٠ لـ ١ بتطبع كام سطر؟",
     "opts": [
      "3",
      "6",
      "8",
      "9"
     ],
     "optsAr": [
      "٣",
      "٦",
      "٨",
      "٩"
     ],
     "a": 2,
     "why": "Two choices for each of three bits gives 2 × 2 × 2 = 8.",
     "whyAr": "اختيارين لكل بت من تلاتة بيدوا ٢ × ٢ × ٢ = ٨.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "The star triangle inner loop runs:",
     "qAr": "الحلقة الداخلية في مثلث النجوم بتلف:",
     "opts": [
      "always 5 times",
      "i times for row i",
      "once",
      "rows times rows"
     ],
     "optsAr": [
      "٥ مرات دايمًا",
      "i مرة للصف i",
      "مرة",
      "الصفوف × الصفوف"
     ],
     "a": 1,
     "why": "Row i prints i stars.",
     "whyAr": "الصف i بيطبع i نجمة.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "Numbers 1 to 20 divisible by 5 are counted; the count is:",
     "qAr": "الأعداد من ١ لـ ٢٠ اللي بتتقسم على ٥ بتتعد؛ العد بيساوي:",
     "opts": [
      "3",
      "4",
      "5",
      "20"
     ],
     "optsAr": [
      "٣",
      "٤",
      "٥",
      "٢٠"
     ],
     "a": 1,
     "why": "5, 10, 15 and 20 give 4.",
     "whyAr": "٥ و١٠ و١٥ و٢٠ بيدوا ٤.",
     "sec": "recap"
    },
    {
     "type": "mc",
     "q": "Their sum is:",
     "qAr": "مجموعهم بيساوي:",
     "opts": [
      "40",
      "50",
      "55",
      "60"
     ],
     "optsAr": [
      "٤٠",
      "٥٠",
      "٥٥",
      "٦٠"
     ],
     "a": 1,
     "why": "5 + 10 + 15 + 20 = 50.",
     "whyAr": "٥ + ١٠ + ١٥ + ٢٠ = ٥٠.",
     "sec": "recap"
    },
    {
     "type": "mc",
     "q": "A sbyte counter at 127 that increments becomes:",
     "qAr": "عداد sbyte عند ١٢٧ لما يزيد بيبقى:",
     "opts": [
      "128",
      "-128",
      "-127",
      "0"
     ],
     "optsAr": [
      "١٢٨",
      "-١٢٨",
      "-١٢٧",
      "٠"
     ],
     "a": 1,
     "why": "sbyte wraps from 127 to -128.",
     "whyAr": "الـ sbyte بيلف من ١٢٧ لسالب ١٢٨.",
     "sec": "recap"
    },
    {
     "type": "mc",
     "q": "do { Console.Write(b4++ + \" \"); } while (b4 != 10); with sbyte b4 = 10:",
     "qAr": "‏do { Console.Write(b4++ + \" \"); } while (b4 != 10); مع sbyte b4 = 10:",
     "opts": [
      "prints 10 once",
      "prints 10 11 ... until it wraps and comes back to 10",
      "is a compile error",
      "prints nothing"
     ],
     "optsAr": [
      "بيطبع ١٠ مرة",
      "بيطبع ١٠ ١١ ... لحد ما يلف ويرجع لـ ١٠",
      "خطأ في التجميع",
      "مابيطبعش حاجة"
     ],
     "a": 1,
     "why": "The counter wraps at the type's maximum and keeps counting, so it comes back to 10 after 256 passes and the loop stops.",
     "whyAr": "العداد بيلف عند أقصى قيمة للنوع ويكمّل عد، فبيرجع لـ ١٠ بعد ٢٥٦ لفة والحلقة بتقف.",
     "sec": "recap"
    }
   ]
  },
  {
   "n": 8,
   "id": "l8",
   "title": "المصفوفات",
   "en": "Arrays · Creation, Indexing, Loops, Copying, 2D",
   "kicker": "المحاضرة ٨ · CS101 · PROGRAMMING",
   "h1": "المصفوفات: الإنشاء والفهرسة والحلقات والنسخ",
   "sub": "المصفوفة والمرجع، والإنشاء، والفهرسة من صفر، والقيم الحرفية، والحلقات، و foreach، والنسخ، والمصفوفات ثنائية الأبعاد، ومكوّن الفهرس.",
   "sections": [
    {
     "id": "what",
     "title": "المصفوفة إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What an array is <span class=\"g\">المصفوفة إيه</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.1</span>\n  <span class=\"lead\">قيم كتير، نوع واحد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An array is a data structure that stores multiple values of the same type. You create it by specifying the type and the number of elements, and both are fixed: they cannot change after the array is created.</p>\n  </div>\n  <div class=\"ar\">المصفوفة بنية بيانات بتخزن قيم كتير من نفس النوع. وبتنشئها بتحديد النوع وعدد العناصر، والاتنين ثابتين: مابيتغيّروش بعد إنشاء المصفوفة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>new</b> operator creates the array in memory and returns a reference to it. A reference is simply the array address in memory, and you need it to reach the elements. So you store it in a variable and use that variable from then on.</p>\n  </div>\n  <div class=\"ar\">المعامل <b>new</b> بينشئ المصفوفة في الذاكرة وبيرجّع مرجع ليها. والمرجع هو عنوان المصفوفة في الذاكرة ببساطة، ومحتاجه عشان توصل للعناصر. فبتخزنه في متغير وبتستخدم المتغير بعد كده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The same rule you met with strings applies: a reference type variable holds an address, not the data. <span class=\"mth\">string s = \"Hello\"</span> allocates space for the variable and separate space for the data, then stores the address of the data in s.</p>\n  </div>\n  <div class=\"ar\">نفس القاعدة اللي قابلتها مع النصوص بتتطبق: متغير نوع المرجع بيشيل عنوان مش البيانات. <span class=\"mth\">string s = \"Hello\"</span> بتحجز مكان للمتغير ومكان تاني للبيانات، وبعدها بتخزن عنوان البيانات في s.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> s = <span class=\"st\">\"Hello\"</span>;\n<span class=\"kw\">int</span>[] x;              <span class=\"cm\">// declare the reference</span>\nx = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[10];   <span class=\"cm\">// create the array</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>s holds an address, x holds the address of a 10-element int array</div>"
    },
    {
     "id": "create",
     "title": "إنشاء المصفوفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Creating an array <span class=\"g\">إنشاء المصفوفة</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.2</span>\n  <span class=\"lead\">خطوتين أو سطر واحد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Getting an array is a two-step process: declare a reference variable of the array type, then create the array with new and assign the reference to that variable. The two steps can be merged into one line.</p>\n  </div>\n  <div class=\"ar\">الحصول على مصفوفة عملية من خطوتين: صرّح بمتغير مرجع من نوع المصفوفة، وبعدها أنشئ المصفوفة بـ new وأسند المرجع للمتغير. والخطوتين ينفعوا في سطر واحد.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[] x = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[10];\nConsole.WriteLine(x.Length);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>10</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">int[]</span> is the array type: an array whose elements are int. The number in brackets is the number of elements, not the highest index.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">int[]</span> هو نوع المصفوفة: مصفوفة عناصرها int. والرقم بين الأقواس هو عدد العناصر، مش أعلى فهرس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Code</th><th>What is created</th><th>Note</th></tr>\n    <tr><td>int[] x = new int[10];</td><td class=\"mono\">10 int elements, all 0</td><td class=\"mono\">the reference is stored in x</td></tr>\n    <tr><td>string[] cars = new string[3];</td><td class=\"mono\">3 string elements, all null</td><td class=\"mono\">same rule</td></tr>\n    <tr><td>double[] d = new double[4];</td><td class=\"mono\">4 double elements, all 0</td><td class=\"mono\">same rule</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "access",
     "title": "الوصول للعناصر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Accessing elements <span class=\"g\">الوصول للعناصر</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.3</span>\n  <span class=\"lead\">الفهرس يبدأ من صفر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Each element has an index placed inside square brackets after the array name. The index starts at 0, so the first element is at index 0 and the second at index 1. If the array has n elements, the last index is n - 1.</p>\n  </div>\n  <div class=\"ar\">كل عنصر ليه فهرس بيتحط بين أقواس مربعة بعد اسم المصفوفة. والفهرس بيبدأ من ٠، فأول عنصر عند الفهرس ٠ والتاني عند ١. ولو المصفوفة فيها n عنصر، آخر فهرس هو n - 1.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[] x = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[10];\nx[3] = 5;\nConsole.WriteLine(x[3]);\nConsole.WriteLine(x[0]);\nConsole.WriteLine(x[9]);\nConsole.WriteLine(x[10]);   <span class=\"cm\">// runtime error</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5\n0\n0\nthen the last line throws IndexOutOfRangeException</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Index 3 is the fourth element, because counting starts at 0. Index 10 does not exist in a 10-element array: valid indexes are 0 to 9.</p>\n  </div>\n  <div class=\"ar\">الفهرس ٣ هو العنصر الرابع، لأن العد بيبدأ من ٠. والفهرس ١٠ مش موجود في مصفوفة ١٠ عناصر: الفهارس الصالحة من ٠ لـ ٩.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Index</th><th>Element</th></tr>\n    <tr><td>x[0]</td><td class=\"mono\">first element</td></tr>\n    <tr><td>x[1]</td><td class=\"mono\">second element</td></tr>\n    <tr><td>x[9]</td><td class=\"mono\">last element of 10</td></tr>\n    <tr><td>x[10]</td><td class=\"mono\">out of range</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "literal",
     "title": "القيم الحرفية للمصفوفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Array literals <span class=\"g\">القيم الحرفية للمصفوفة</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.4</span>\n  <span class=\"lead\">الأقواس المعقوفة بتحدد الطول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An array literal is a comma-separated list of values inside curly braces. The array is initialized with those values and its length is set to the number of values, so you do not write the size.</p>\n  </div>\n  <div class=\"ar\">القيمة الحرفية للمصفوفة قائمة قيم بينهم فواصل جوه أقواس معقوفة. والمصفوفة بتتهيّأ بالقيم دي وطولها بيبقى عدد القيم، فمش بتكتب الحجم.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span>[] cars = { <span class=\"st\">\"Volvo\"</span>, <span class=\"st\">\"BMW\"</span>, <span class=\"st\">\"Ford\"</span> };\nConsole.WriteLine(cars[0]);\nConsole.WriteLine(cars[1]);\nConsole.WriteLine(cars[2]);\nConsole.WriteLine(cars.Length);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Volvo\nBMW\nFord\n3</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The array has 3 elements, so the last valid index is 2, and Length reports 3. Reading Length is how you avoid guessing the last index.</p>\n  </div>\n  <div class=\"ar\">المصفوفة فيها ٣ عناصر، فآخر فهرس صالح ٢، والـ Length بترجّع ٣. وقراءة الـ Length هي طريقتك عشان ماتخمّنش آخر فهرس.</div>\n</div>"
    },
    {
     "id": "loops",
     "title": "المصفوفات والحلقات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Arrays and loops <span class=\"g\">المصفوفات والحلقات</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.5</span>\n  <span class=\"lead\">الحلقة بتلف على العناصر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Writing code for one element and repeating it for every element is tedious. A loop writes the access once and goes through every element, using the counter as the index.</p>\n  </div>\n  <div class=\"ar\">كتابة كود لعنصر واحد وتكرارها لكل عنصر شغل ممل. الحلقة بتكتب الوصول مرة واحدة وبتلف على كل العناصر، وبتستخدم العداد كفهرس.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[] a = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[5];\n<span class=\"kw\">int</span> sum = 0;\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; 5; i++)\n{\n    a[i] = <span class=\"kw\">int</span>.Parse(Console.ReadLine());\n}\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; 5; i++)\n{\n    sum += a[i];\n}\nConsole.WriteLine(sum);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Input 1 2 3 4 5 · Expected output</span>15</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The counter goes from 0 to 4 because the condition is <span class=\"mth\">i &lt; 5</span>. Writing <span class=\"mth\">i &lt;= 5</span> reads index 5, which does not exist, and throws IndexOutOfRangeException. This is the single most common loop mistake with arrays.</p>\n  </div>\n  <div class=\"ar\">العداد بيلف من ٠ لـ ٤ لأن الشرط <span class=\"mth\">i &lt; 5</span>. وكتابة <span class=\"mth\">i &lt;= 5</span> بتقرأ الفهرس ٥ اللي مش موجود، وبترمي IndexOutOfRangeException. وده أشهر خطأ في الحلقات مع المصفوفات.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Condition</th><th>Indexes used</th><th>Note</th></tr>\n    <tr><td>i &lt; 5</td><td class=\"mono\">0 1 2 3 4</td><td class=\"mono\">correct</td></tr>\n    <tr><td>i &lt;= 5</td><td class=\"mono\">0 1 2 3 4 5</td><td class=\"mono\">index 5 is out of range</td></tr>\n    <tr><td>i &lt; a.Length</td><td class=\"mono\">the safe form</td><td class=\"mono\">works for any size</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "foreach",
     "title": "حلقة foreach على المصفوفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The foreach loop over an array <span class=\"g\">حلقة foreach على المصفوفة</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.6</span>\n  <span class=\"lead\">قراءة بس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>foreach loops through the elements of an array without a counter. In the first iteration the variable holds element 0, in the second element 1, and in the last the element at index Length - 1.</p>\n  </div>\n  <div class=\"ar\">الـ foreach بيلف على عناصر المصفوفة من غير عداد. في اللفة الأولى المتغير بيشيل العنصر ٠، وفي التانية العنصر ١، وفي الأخيرة العنصر عند الفهرس Length - 1.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span>[] cars = { <span class=\"st\">\"Volvo\"</span>, <span class=\"st\">\"BMW\"</span>, <span class=\"st\">\"Ford\"</span> };\n<span class=\"kw\">foreach</span> (<span class=\"kw\">string</span> c <span class=\"kw\">in</span> cars)\n{\n    Console.WriteLine(c);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Volvo\nBMW\nFord</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>foreach is easier to write and more readable, but it is read-only: it cannot update the elements. To change an array you need a for, while or do-while loop that has the index.</p>\n  </div>\n  <div class=\"ar\">الـ foreach أسهل في الكتابة وأوضح في القراءة، لكنه للقراءة بس: مابيقدرش يعدّل العناصر. وعشان تغيّر مصفوفة محتاج for أو while أو do-while فيها الفهرس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Loop</th><th>Counter</th><th>Access</th></tr>\n    <tr><td>for</td><td class=\"mono\">needs a counter</td><td class=\"mono\">can read and update</td></tr>\n    <tr><td>foreach</td><td class=\"mono\">no counter</td><td class=\"mono\">read only</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "copy",
     "title": "نسخ متغير المصفوفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Copying an array variable <span class=\"g\">نسخ متغير المصفوفة</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.7</span>\n  <span class=\"lead\">نسخ العنوان مش المصفوفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An array variable is a reference type: it holds the address of the array, not the array itself. Copying the variable copies the reference, so both variables point to the same array and a change through one is visible through the other.</p>\n  </div>\n  <div class=\"ar\">متغير المصفوفة نوع مرجع: بيشيل عنوان المصفوفة، مش المصفوفة نفسها. ونسخ المتغير بينسخ المرجع، فالمتغيرين بيشيروا لنفس المصفوفة، والتغيير من واحد بيبان في التاني.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[] x = { 11, 12, 13, 14, 15 };\n<span class=\"kw\">int</span>[] y = x;\ny[1] = 70;\nConsole.WriteLine(x[1]);\nConsole.WriteLine(y[1]);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>70\n70</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If x holds address 8200 and y = x, both hold 8200, so y[1] = 70 writes into the one array. Printing x[1] shows 70 as well.</p>\n  </div>\n  <div class=\"ar\">لو x شايل العنوان ٨٢٠٠ و y = x، الاتنين شايلين ٨٢٠٠، فـ y[1] = 70 بيكتب في نفس المصفوفة. وطباعة x[1] بتطلع ٧٠ كمان.</div>\n</div>"
    },
    {
     "id": "copy2",
     "title": "نسخة حقيقية من المصفوفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Making a real copy <span class=\"g\">نسخة حقيقية من المصفوفة</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.8</span>\n  <span class=\"lead\">مصفوفة جديدة وعناصر تتنقل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To copy an array you must create a new array first, then copy the elements one by one. The two arrays then live at different addresses, so updating one does not touch the other.</p>\n  </div>\n  <div class=\"ar\">عشان تنسخ مصفوفة لازم تنشئ مصفوفة جديدة الأول، وبعدها تنسخ العناصر واحد واحد. ساعتها المصفوفتين بيبقوا في عناوين مختلفة، فتحديث واحدة مابيلمسش التانية.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[] x = { 11, 12, 13, 14, 15 };\n<span class=\"kw\">int</span>[] y = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[5];\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; x.Length; i++)\n    y[i] = x[i];\ny[1] = 70;\nConsole.WriteLine(x[1]);\nConsole.WriteLine(y[1]);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>12\n70</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>x is at 8200 and y at 8400. Changing y[1] writes at 8400 and leaves x untouched. Creating a copy of the variable and creating a copy of the array are different things.</p>\n  </div>\n  <div class=\"ar\">الـ x في ٨٢٠٠ والـ y في ٨٤٠٠. تغيير y[1] بيكتب في ٨٤٠٠ وبيسيب x زي ما هو. ونسخ المتغير حاجة ونسخ المصفوفة حاجة تانية.</div>\n</div>"
    },
    {
     "id": "multi",
     "title": "المصفوفات متعددة الأبعاد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Multidimensional arrays <span class=\"g\">المصفوفات متعددة الأبعاد</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.9</span>\n  <span class=\"lead\">صفوف وأعمدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Arrays can have more than one dimension. A two-dimensional array is a matrix or grid, and its size is written as rows and columns.</p>\n  </div>\n  <div class=\"ar\">المصفوفات ممكن يكون ليها أكتر من بعد. والمصفوفة ثنائية الأبعاد هي مصفوفة أو شبكة، وحجمها بيتكتب صفوف وأعمدة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[,] a = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[4, 2];      <span class=\"cm\">// 4 rows, 2 columns</span>\n<span class=\"kw\">int</span>[,,] b = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[4, 2, 3];  <span class=\"cm\">// three dimensions</span>\na[0, 1] = 7;\nConsole.WriteLine(a[0, 1]);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>7</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The comma count gives the number of dimensions: one comma is two dimensions, two commas are three. Each index is written in its own slot inside the same brackets.</p>\n  </div>\n  <div class=\"ar\">عدد الفواصل بيدي عدد الأبعاد: فاصلة واحدة يعني بعدين، وفاصلتين يعني تلاتة. وكل فهرس بيتكتب في خانته جوه نفس الأقواس.</div>\n</div>"
    },
    {
     "id": "matrix",
     "title": "طباعة مصفوفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Printing a matrix <span class=\"g\">طباعة مصفوفة</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.10</span>\n  <span class=\"lead\">حلقة للصفوف وحلقة للأعمدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Printing a 4 × 3 matrix needs two nested loops: the outer loop walks the rows, the inner loop walks the elements of one row, and a new line is printed after each row.</p>\n  </div>\n  <div class=\"ar\">طباعة مصفوفة ٤ × ٣ محتاجة حلقتين متداخلتين: الخارجية بتمشي على الصفوف، والداخلية بتمشي على عناصر الصف الواحد، وسطر جديد بيتطبع بعد كل صف.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[,] x = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[4, 3];\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; 4; i++)\n{\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> j = 0; j &lt; 3; j++)\n    {\n        Console.Write(x[i, j] + <span class=\"st\">\" \"</span>);\n    }\n    Console.WriteLine();\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0 0 0\n0 0 0\n0 0 0\n0 0 0</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The rows go from 0 to 3 and the columns from 0 to 2. Using <span class=\"mth\">&lt;=</span> on either loop reads one row or one column too many.</p>\n  </div>\n  <div class=\"ar\">الصفوف من ٠ لـ ٣ والأعمدة من ٠ لـ ٢. واستخدام <span class=\"mth\">&lt;=</span> في أي حلقة بيقرأ صف أو عمود زيادة.</div>\n</div>"
    },
    {
     "id": "format",
     "title": "مكوّن الفهرس في WriteLine",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>The index component in WriteLine <span class=\"g\">مكوّن الفهرس في WriteLine</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.11</span>\n  <span class=\"lead\">أقواس بدل الجمع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Console.Write and WriteLine can take an index component to print a formatted output. Instead of concatenating with +, you put placeholders numbered from 0 in the text and pass the values after it.</p>\n  </div>\n  <div class=\"ar\">‏Console.Write و WriteLine بيقبلوا مكوّن فهرس لطباعة ناتج منسّق. بدل ما توصل بـ +، بتحط علامات مرقّمة من ٠ في النص وبتبعت القيم بعدها.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">string</span> first = <span class=\"st\">\"Peter\"</span>, last = <span class=\"st\">\"Piper\"</span>, what = <span class=\"st\">\"pick\"</span>;\nConsole.WriteLine(<span class=\"st\">\"{0} {1} {2}\"</span>, first, last, what);\nConsole.WriteLine(first + <span class=\"st\">\" \"</span> + last + <span class=\"st\">\" \"</span> + what);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Peter Piper pick\nPeter Piper pick</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Parameter 0 is the first value, 1 the second and 2 the third. The same placeholder can be repeated, and the order of the values after the text is what decides which one fills each slot.</p>\n  </div>\n  <div class=\"ar\">المعامل ٠ هو القيمة الأولى، و١ التانية، و٢ التالتة. ونفس العلامة ينفع تتكرر، وترتيب القيم بعد النص هو اللي بيحدد مين يملأ أنهي خانة.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "نجمع كل حاجة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Putting it together <span class=\"g\">نجمع كل حاجة</span></h2>\n  <span class=\"en2\">Lecture 8 · 8.12</span>\n  <span class=\"lead\">خلاصة المصفوفات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A matrix addition program reads the number of rows and columns, creates two 2D arrays, fills both from the user, then prints their sum with nested loops and the index component.</p>\n  </div>\n  <div class=\"ar\">برنامج جمع مصفوفتين بيقرأ عدد الصفوف والأعمدة، وينشئ مصفوفتين ثنائيتين، ويملأ الاتنين من المستخدم، وبعدها يطبع مجموعهما بحلقات متداخلة ومكوّن الفهرس.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> rows = 3, cols = 2;\n<span class=\"kw\">int</span>[,] x = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[rows, cols];\n<span class=\"kw\">int</span>[,] y = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[rows, cols];\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; rows; i++)\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> j = 0; j &lt; cols; j++)\n        Console.Write(<span class=\"st\">\"{0} \"</span>, x[i, j] + y[i, j]);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>prints the sum element by element</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Code</th><th>Meaning</th><th>Watch out</th></tr>\n    <tr><td>new int[10]</td><td class=\"mono\">10 elements</td><td class=\"mono\">indexes 0 to 9</td></tr>\n    <tr><td>x.Length</td><td class=\"mono\">number of elements</td><td class=\"mono\">safe loop bound</td></tr>\n    <tr><td>y = x</td><td class=\"mono\">copies the reference</td><td class=\"mono\">both see one array</td></tr>\n    <tr><td>new int[4, 3]</td><td class=\"mono\">4 rows, 3 columns</td><td class=\"mono\">two dimensions</td></tr>\n    <tr><td>foreach</td><td class=\"mono\">read only</td><td class=\"mono\">no index needed</td></tr>\n    <tr><td>i &lt;= a.Length</td><td class=\"mono\">out of range</td><td class=\"mono\">use i &lt; a.Length</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "An array stores:",
     "qAr": "المصفوفة بتخزن:",
     "opts": [
      "many values of different types",
      "many values of the same type",
      "one value only",
      "a reference to a method"
     ],
     "optsAr": [
      "قيم كتير بأنواع مختلفة",
      "قيم كتير من نفس النوع",
      "قيمة واحدة بس",
      "مرجع لدالة"
     ],
     "a": 1,
     "why": "All elements share one type.",
     "whyAr": "كل العناصر من نفس النوع.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "After an array is created, its size:",
     "qAr": "بعد إنشاء المصفوفة، حجمها:",
     "opts": [
      "can grow",
      "can shrink",
      "is fixed",
      "depends on the values"
     ],
     "optsAr": [
      "ممكن يكبر",
      "ممكن يصغر",
      "ثابت",
      "بيعتمد على القيم"
     ],
     "a": 2,
     "why": "The number and type are fixed.",
     "whyAr": "العدد والنوع ثابتين.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "The new operator returns:",
     "qAr": "المعامل new بيرجّع:",
     "opts": [
      "the array itself",
      "a reference to the array",
      "the length",
      "a copy of the values"
     ],
     "optsAr": [
      "المصفوفة نفسها",
      "مرجع للمصفوفة",
      "الطول",
      "نسخة من القيم"
     ],
     "a": 1,
     "why": "new creates the array and returns its address.",
     "whyAr": "new بتنشئ المصفوفة وبترجّع عنوانها.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "int[] x = new int[10]; The valid indexes are:",
     "qAr": "‏int[] x = new int[10]; الفهارس الصالحة:",
     "opts": [
      "1 to 10",
      "0 to 10",
      "0 to 9",
      "1 to 9"
     ],
     "optsAr": [
      "١ لـ ١٠",
      "٠ لـ ١٠",
      "٠ لـ ٩",
      "١ لـ ٩"
     ],
     "a": 2,
     "why": "Indexes start at 0, so the last is n - 1.",
     "whyAr": "الفهارس بتبدأ من ٠، فآخر واحد n - 1.",
     "sec": "access"
    },
    {
     "type": "mc",
     "q": "x[3] is the element number:",
     "qAr": "‏x[3] هو العنصر رقم:",
     "opts": [
      "third",
      "fourth",
      "fifth",
      "second"
     ],
     "optsAr": [
      "التالت",
      "الرابع",
      "الخامس",
      "التاني"
     ],
     "a": 1,
     "why": "Counting starts at 0, so index 3 is the fourth.",
     "whyAr": "العد بيبدأ من ٠، فالفهرس ٣ هو الرابع.",
     "sec": "access"
    },
    {
     "type": "mc",
     "q": "x[10] on a 10-element array causes:",
     "qAr": "‏x[10] على مصفوفة ١٠ عناصر بيسبب:",
     "opts": [
      "0",
      "IndexOutOfRangeException",
      "a compile error",
      "the last element"
     ],
     "optsAr": [
      "٠",
      "IndexOutOfRangeException",
      "خطأ في التجميع",
      "آخر عنصر"
     ],
     "a": 1,
     "why": "The last valid index is 9.",
     "whyAr": "آخر فهرس صالح هو ٩.",
     "sec": "access"
    },
    {
     "type": "mc",
     "q": "string[] cars = { \"Volvo\", \"BMW\", \"Ford\" }; cars.Length is:",
     "qAr": "‏string[] cars = { \"Volvo\", \"BMW\", \"Ford\" }; ‏cars.Length بيساوي:",
     "opts": [
      "2",
      "3",
      "4",
      "0"
     ],
     "optsAr": [
      "٢",
      "٣",
      "٤",
      "٠"
     ],
     "a": 1,
     "why": "Three values give length 3.",
     "whyAr": "تلات قيم بيدوا طول ٣.",
     "sec": "literal"
    },
    {
     "type": "mc",
     "q": "With an array literal you do not write:",
     "qAr": "مع القيمة الحرفية للمصفوفة مش بتكتب:",
     "opts": [
      "the type",
      "the size",
      "the values",
      "the name"
     ],
     "optsAr": [
      "النوع",
      "الحجم",
      "القيم",
      "الاسم"
     ],
     "a": 1,
     "why": "The length comes from the number of values.",
     "whyAr": "الطول بييجي من عدد القيم.",
     "sec": "literal"
    },
    {
     "type": "mc",
     "q": "A for loop over an array should use which condition?",
     "qAr": "حلقة for على مصفوفة لازم تستخدم أنهي شرط؟",
     "opts": [
      "i &lt;= a.Length",
      "i &lt; a.Length",
      "i > a.Length",
      "i != a.Length - 1"
     ],
     "optsAr": [
      "i &lt;= a.Length",
      "i &lt; a.Length",
      "i > a.Length",
      "i != a.Length - 1"
     ],
     "a": 1,
     "why": "The last index is Length - 1, so use &lt;.",
     "whyAr": "آخر فهرس Length - 1، فاستخدم &lt;.",
     "sec": "loops"
    },
    {
     "type": "mc",
     "q": "for (int i = 0; i &lt;= 5; i++) over a 5-element array:",
     "qAr": "‏for (int i = 0; i &lt;= 5; i++) على مصفوفة ٥ عناصر:",
     "opts": [
      "works fine",
      "throws IndexOutOfRangeException at i = 5",
      "is a compile error",
      "skips the last element"
     ],
     "optsAr": [
      "بيشتغل تمام",
      "بيرمي IndexOutOfRangeException عند i = 5",
      "خطأ في التجميع",
      "بيتخطّى آخر عنصر"
     ],
     "a": 1,
     "why": "Index 5 does not exist in a 5-element array.",
     "whyAr": "الفهرس ٥ مش موجود في مصفوفة ٥ عناصر.",
     "sec": "loops"
    },
    {
     "type": "mc",
     "q": "foreach over an array:",
     "qAr": "الـ foreach على مصفوفة:",
     "opts": [
      "can update the elements",
      "is read-only",
      "needs a counter",
      "works only on int arrays"
     ],
     "optsAr": [
      "بيقدر يعدّل العناصر",
      "للقراءة بس",
      "محتاج عداد",
      "بيشتغل على مصفوفات int بس"
     ],
     "a": 1,
     "why": "foreach cannot update elements; use for.",
     "whyAr": "الـ foreach مابيعدّلش العناصر؛ استخدم for.",
     "sec": "foreach"
    },
    {
     "type": "mc",
     "q": "int[] y = x; copies:",
     "qAr": "‏int[] y = x; بينسخ:",
     "opts": [
      "the whole array",
      "the reference only",
      "nothing",
      "the first element"
     ],
     "optsAr": [
      "المصفوفة كلها",
      "المرجع بس",
      "ولا حاجة",
      "أول عنصر"
     ],
     "a": 1,
     "why": "Both variables then point to the same array.",
     "whyAr": "المتغيرين بعدها بيشيروا لنفس المصفوفة.",
     "sec": "copy"
    },
    {
     "type": "mc",
     "q": "After int[] y = x; y[1] = 70; then x[1] is:",
     "qAr": "بعد int[] y = x; y[1] = 70; يبقى x[1]:",
     "opts": [
      "unchanged",
      "70",
      "0",
      "an error"
     ],
     "optsAr": [
      "زي ما هو",
      "٧٠",
      "٠",
      "خطأ"
     ],
     "a": 1,
     "why": "Both references point to one array.",
     "whyAr": "المرجعين بيشيروا لمصفوفة واحدة.",
     "sec": "copy"
    },
    {
     "type": "mc",
     "q": "To make a real copy of an array you must:",
     "qAr": "عشان تعمل نسخة حقيقية من مصفوفة لازم:",
     "opts": [
      "assign the variable",
      "create a new array and copy the elements",
      "use foreach",
      "call Length"
     ],
     "optsAr": [
      "تسند المتغير",
      "تنشئ مصفوفة جديدة وتنسخ العناصر",
      "تستخدم foreach",
      "تنادي Length"
     ],
     "a": 1,
     "why": "A new array means a new address.",
     "whyAr": "المصفوفة الجديدة معناها عنوان جديد.",
     "sec": "copy2"
    },
    {
     "type": "mc",
     "q": "new int[4, 2] creates:",
     "qAr": "‏new int[4, 2] بتنشئ:",
     "opts": [
      "4 columns and 2 rows",
      "4 rows and 2 columns",
      "8 arrays",
      "a 3D array"
     ],
     "optsAr": [
      "٤ أعمدة و٢ صفوف",
      "٤ صفوف و٢ أعمدة",
      "٨ مصفوفات",
      "مصفوفة ٣ أبعاد"
     ],
     "a": 1,
     "why": "The first number is rows.",
     "whyAr": "الرقم الأول هو الصفوف.",
     "sec": "multi"
    },
    {
     "type": "mc",
     "q": "new int[4, 2, 3] has how many dimensions?",
     "qAr": "‏new int[4, 2, 3] ليها كام بعد؟",
     "opts": [
      "one",
      "two",
      "three",
      "four"
     ],
     "optsAr": [
      "واحد",
      "اتنين",
      "تلاتة",
      "أربعة"
     ],
     "a": 2,
     "why": "Two commas mean three dimensions.",
     "whyAr": "فاصلتين معناهم تلات أبعاد.",
     "sec": "multi"
    },
    {
     "type": "mc",
     "q": "Printing a 4 × 3 matrix needs:",
     "qAr": "طباعة مصفوفة ٤ × ٣ محتاجة:",
     "opts": [
      "one loop",
      "two nested loops",
      "foreach only",
      "no loop"
     ],
     "optsAr": [
      "حلقة واحدة",
      "حلقتين متداخلتين",
      "foreach بس",
      "ولا حلقة"
     ],
     "a": 1,
     "why": "One loop for rows and one for columns.",
     "whyAr": "حلقة للصفوف وحلقة للأعمدة.",
     "sec": "matrix"
    },
    {
     "type": "mc",
     "q": "In the matrix print, the new line goes:",
     "qAr": "في طباعة المصفوفة، السطر الجديد بيتحط:",
     "opts": [
      "inside the inner loop",
      "after the inner loop ends",
      "before the outer loop",
      "never"
     ],
     "optsAr": [
      "جوه الحلقة الداخلية",
      "بعد ما الحلقة الداخلية تخلص",
      "قبل الحلقة الخارجية",
      "أبدًا"
     ],
     "a": 1,
     "why": "One new line per row.",
     "whyAr": "سطر جديد لكل صف.",
     "sec": "matrix"
    },
    {
     "type": "mc",
     "q": "Console.WriteLine(\"{0} {1}\", a, b) prints:",
     "qAr": "‏Console.WriteLine(\"{0} {1}\", a, b) بتطبع:",
     "opts": [
      "a then b",
      "b then a",
      "the text {0} {1}",
      "an error"
     ],
     "optsAr": [
      "a وبعدها b",
      "b وبعدها a",
      "النص {0} {1}",
      "خطأ"
     ],
     "a": 0,
     "why": "Placeholder 0 is the first value.",
     "whyAr": "العلامة ٠ هي القيمة الأولى.",
     "sec": "format"
    },
    {
     "type": "mc",
     "q": "The index component replaces:",
     "qAr": "مكوّن الفهرس بيغني عن:",
     "opts": [
      "the loop",
      "string concatenation with +",
      "the array",
      "the type"
     ],
     "optsAr": [
      "الحلقة",
      "وصل النصوص بـ +",
      "المصفوفة",
      "النوع"
     ],
     "a": 1,
     "why": "It formats instead of concatenating.",
     "whyAr": "بي نسّق بدل ما يوصل.",
     "sec": "format"
    },
    {
     "type": "mc",
     "q": "x.Length on a 10-element array is:",
     "qAr": "‏x.Length على مصفوفة ١٠ عناصر بيساوي:",
     "opts": [
      "9",
      "10",
      "11",
      "0"
     ],
     "optsAr": [
      "٩",
      "١٠",
      "١١",
      "٠"
     ],
     "a": 1,
     "why": "Length is the number of elements.",
     "whyAr": "الـ Length عدد العناصر.",
     "sec": "recap"
    },
    {
     "type": "mc",
     "q": "Which is safe for any array size?",
     "qAr": "أنهي واحد آمن مع أي حجم مصفوفة؟",
     "opts": [
      "i &lt;= 10",
      "i &lt; a.Length",
      "i &lt;= a.Length",
      "i &lt; 10"
     ],
     "optsAr": [
      "i &lt;= 10",
      "i &lt; a.Length",
      "i &lt;= a.Length",
      "i &lt; 10"
     ],
     "a": 1,
     "why": "Length adapts to the actual size.",
     "whyAr": "الـ Length بتتكيف مع الحجم الحقيقي.",
     "sec": "recap"
    }
   ]
  },
  {
   "n": 9,
   "id": "l9",
   "title": "الدوال",
   "en": "Methods · Parameters, Returns, Overloading, ref",
   "kicker": "المحاضرة ٩ · CS101 · PROGRAMMING",
   "h1": "الدوال: المعاملات والقيمة الراجعة والتمرير",
   "sub": "تعريف الدالة، والنداء وترتيب التنفيذ، والمعاملات والقيم، والقيمة الراجعة، والقيم الافتراضية والمسماة، والتحميل الزائد، والتمرير بالقيمة وبالمرجع، والمصفوفات.",
   "sections": [
    {
     "id": "what",
     "title": "الدالة إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What a method is <span class=\"g\">الدالة إيه</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.1</span>\n  <span class=\"lead\">كود بيتكتب مرة ويتنفّذ كتير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A method is a block of code that only runs when it is called. You can pass data into it as parameters, and it performs an action. Methods are also called functions, and they give you code reuse: define once, use many times.</p>\n  </div>\n  <div class=\"ar\">الدالة بلوك كود مابيتنفّذش غير لما تتنادي. وتقدر تبعتلها بيانات كمعاملات، وهي بتنفّذ فعل. والدوال اسمها كمان functions، وبتديك إعادة استخدام: عرّف مرة واستخدم كتير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A class can have one or more methods, and each method can have one or more statements. The Main method is the starting point of the program; while it runs it may call other methods, and those may call others.</p>\n  </div>\n  <div class=\"ar\">الكلاس ممكن يكون فيه دالة أو أكتر، وكل دالة فيها جملة أو أكتر. ودالة Main هي نقطة بداية البرنامج؛ وأثناء شغلها بتنادي دوال تانية، واللي ممكن تنادي غيرها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Part</th><th>Name</th><th>Contains</th></tr>\n    <tr><td>static void PrintHi()</td><td class=\"mono\">the head</td><td class=\"mono\">keyword, return type, name, parentheses</td></tr>\n    <tr><td>{ Console.WriteLine(\"Hi\"); }</td><td class=\"mono\">the body</td><td class=\"mono\">runs when called</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "create",
     "title": "إنشاء دالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Creating a method <span class=\"g\">إنشاء دالة</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.2</span>\n  <span class=\"lead\">هيدر وجسم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>C# already gives you methods such as Console.Write, and you can create your own beside Main inside the same class. The head holds static, the return type, the name and the parentheses; the body holds the statements.</p>\n  </div>\n  <div class=\"ar\">الـ C# بتديك دوال جاهزة زي Console.Write، وتقدر تعمل دوالك جنب Main جوه نفس الكلاس. والهيدر فيه static ونوع الإرجاع والاسم والأقواس؛ والجسم فيه الجمل.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> PrintHi()\n{\n    Console.WriteLine(<span class=\"st\">\"Hi\"</span>);\n}\n\n<span class=\"kw\">static</span> <span class=\"kw\">void</span> Main()\n{\n    PrintHi();\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hi</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">static</span> means the method belongs to the class itself, so Main can call it without creating an object. <span class=\"mth\">void</span> means it returns nothing.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">static</span> معناها إن الدالة تبع الكلاس نفسه، فـ Main تقدر تناديها من غير ما تعمل كائن. و<span class=\"mth\">void</span> معناها إنها مابترجّعش حاجة.</div>\n</div>"
    },
    {
     "id": "call",
     "title": "نداء الدالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Calling a method <span class=\"g\">نداء الدالة</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.3</span>\n  <span class=\"lead\">الترتيب بيمشي ويرجع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Execution starts at the first line of Main. When a line calls a method, execution jumps to the first line of that method body, runs it to the end, then returns to the line after the call and carries on.</p>\n  </div>\n  <div class=\"ar\">التنفيذ بيبدأ من أول سطر في Main. ولما سطر ينادي دالة، التنفيذ بينط لأول سطر في جسم الدالة، ويشتغل لآخرها، وبعدها بيرجع للسطر اللي بعد النداء ويكمل.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> Main()\n{\n    Console.WriteLine(<span class=\"st\">\"before\"</span>);\n    PrintHi();\n    Console.WriteLine(<span class=\"st\">\"after\"</span>);\n}\n\n<span class=\"kw\">static</span> <span class=\"kw\">void</span> PrintHi()\n{\n    Console.WriteLine(<span class=\"st\">\"Hi\"</span>);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>before\nHi\nafter</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>Where</th><th>What happens</th></tr>\n    <tr><td>1</td><td class=\"mono\">Main line 1</td><td class=\"mono\">prints before</td></tr>\n    <tr><td>2</td><td class=\"mono\">call PrintHi</td><td class=\"mono\">jumps into the method</td></tr>\n    <tr><td>3</td><td class=\"mono\">PrintHi body</td><td class=\"mono\">prints Hi</td></tr>\n    <tr><td>4</td><td class=\"mono\">return</td><td class=\"mono\">back to Main after the call</td></tr>\n    <tr><td>5</td><td class=\"mono\">Main line 3</td><td class=\"mono\">prints after</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A method is defined once and can be called many times. Calling PrintHi three times in a row prints Hi three times.</p>\n  </div>\n  <div class=\"ar\">الدالة بتتعرف مرة واحدة وينفع تتنادي كتير. ونداء PrintHi تلات مرات ورا بعض بيطبع Hi تلات مرات.</div>\n</div>\n\n<div class=\"cb\"><pre>PrintHi();\nPrintHi();\nPrintHi();</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hi\nHi\nHi</div>"
    },
    {
     "id": "params",
     "title": "المعاملات والقيم المرسلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Parameters and arguments <span class=\"g\">المعاملات والقيم المرسلة</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.4</span>\n  <span class=\"lead\">مكان محجوز، وقيمة بتوصل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Information is passed to a method through parameters, written after the method name inside the parentheses and separated by commas. A parameter is a variable in the method definition: a placeholder with no value until the call. An argument is the value passed during the call.</p>\n  </div>\n  <div class=\"ar\">المعلومات بتتبعت للدالة عن طريق المعاملات، وبتتكتب بعد اسم الدالة جوه الأقواس وبينها فواصل. والمعامل متغير في تعريف الدالة: مكان محجوز من غير قيمة لحد النداء. أما القيمة المرسلة argument فهي القيمة اللي بتتبعت وقت النداء.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> PrintHi(<span class=\"kw\">string</span> name)\n{\n    Console.WriteLine(<span class=\"st\">\"Hi \"</span> + name);\n}\n\n<span class=\"kw\">static</span> <span class=\"kw\">void</span> Main()\n{\n    PrintHi(<span class=\"st\">\"Mohamed\"</span>);\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hi Mohamed</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Code</th><th>Name</th><th>Meaning</th></tr>\n    <tr><td>string name</td><td class=\"mono\">parameter</td><td class=\"mono\">in the definition, no value</td></tr>\n    <tr><td>\"Mohamed\"</td><td class=\"mono\">argument</td><td class=\"mono\">passed at the call</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "multi",
     "title": "أكتر من معامل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Multiple parameters <span class=\"g\">أكتر من معامل</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.5</span>\n  <span class=\"lead\">العدد والترتيب والنوع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You can have as many parameters as you like, separated by commas. Three rules govern the call: the number of arguments must match the number of parameters, the order must match, and each argument type must match or be implicitly convertible to its parameter type.</p>\n  </div>\n  <div class=\"ar\">تقدر تحط معاملات قد ما تحب، بينهم فواصل. وتلات قواعد بتحكم النداء: عدد القيم لازم يساوي عدد المعاملات، والترتيب لازم يطابق، ونوع كل قيمة لازم يطابق نوع معاملها أو يتحول له ضمنيًا.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> PrintName(<span class=\"kw\">string</span> first, <span class=\"kw\">string</span> last)\n{\n    Console.WriteLine(first + <span class=\"st\">\" \"</span> + last);\n}\n\nPrintName(<span class=\"st\">\"Mohamed\"</span>, <span class=\"st\">\"Handosa\"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Mohamed Handosa</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Rule</th><th>Meaning</th><th>Example</th></tr>\n    <tr><td>count</td><td class=\"mono\">arguments must equal parameters</td><td class=\"mono\">PrintName(\"a\") fails</td></tr>\n    <tr><td>order</td><td class=\"mono\">first argument to first parameter</td><td class=\"mono\">swapping gives the wrong sentence</td></tr>\n    <tr><td>type</td><td class=\"mono\">same or implicitly convertible</td><td class=\"mono\">int fits a double parameter</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "return",
     "title": "القيمة الراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Return values <span class=\"g\">القيمة الراجعة</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.6</span>\n  <span class=\"lead\">void أو نوع وreturn.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The void keyword says the method returns nothing. To return a value, put a data type instead of void in the head and use the return keyword inside the method. The call site then receives that value.</p>\n  </div>\n  <div class=\"ar\">كلمة void بتقول إن الدالة مابترجّعش حاجة. وعشان ترجّع قيمة، حط نوع بيانات مكان void في الهيدر واستخدم return جوه الدالة. وساعتها النداء بيستقبل القيمة دي.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">int</span> Add(<span class=\"kw\">int</span> a, <span class=\"kw\">int</span> b)\n{\n    <span class=\"kw\">int</span> result = a + b;\n    <span class=\"kw\">return</span> result;\n}\n\n<span class=\"kw\">int</span> x = 3, y = 4;\n<span class=\"kw\">int</span> sum = Add(x, y);\nConsole.WriteLine(sum);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>7</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>State</th><th>Note</th></tr>\n    <tr><td>call Add(x, y)</td><td class=\"mono\">x and y are passed</td><td class=\"mono\">a = 3, b = 4</td></tr>\n    <tr><td>result = a + b</td><td class=\"mono\">result = 7</td><td class=\"mono\">inside the method</td></tr>\n    <tr><td>return result</td><td class=\"mono\">7 goes back to the caller</td><td class=\"mono\">sum = 7</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A method cannot read the variables defined in another method. Its own variables are created when it is called and deleted when it returns.</p>\n  </div>\n  <div class=\"ar\">الدالة مابتقرأش متغيرات دالة تانية. ومتغيراتها بتتعمل وقت النداء وبتتمسح لما ترجع.</div>\n</div>"
    },
    {
     "id": "defaults",
     "title": "القيم الافتراضية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Default arguments <span class=\"g\">القيم الافتراضية</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.7</span>\n  <span class=\"lead\">معامل اختياري.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A default argument is written by assigning a value to a parameter in the definition with =. That makes the parameter optional: a call can pass it or leave it out, and leaving it out uses the default.</p>\n  </div>\n  <div class=\"ar\">القيمة الافتراضية بتتكتب بإسناد قيمة للمعامل في التعريف بـ =. وده بيخلّي المعامل اختياري: النداء يقدر يبعته أو يسيبله، ولو سيبه بتستخدم القيمة الافتراضية.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> Print(<span class=\"kw\">string</span> s, <span class=\"kw\">bool</span> newLine = <span class=\"kw\">false</span>)\n{\n    Console.Write(s);\n    <span class=\"kw\">if</span> (newLine) Console.WriteLine();\n}\n\nPrint(<span class=\"st\">\"Ziad\"</span>, <span class=\"kw\">true</span>);\nPrint(<span class=\"st\">\"Malik\"</span>, <span class=\"kw\">false</span>);\nPrint(<span class=\"st\">\"Jodi\"</span>);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Ziad\nMalik Jodi</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The first call passes true so a new line follows. The second passes false so nothing follows. The third passes nothing, so the default false is used and Jodi continues the line.</p>\n  </div>\n  <div class=\"ar\">النداء الأول بيبعت true فبيجي سطر جديد. والتاني بيبعت false فمفيش سطر. والتالت مابيبعتش حاجة، فبتستخدم الافتراضي false و Jodi بتكمل نفس السطر.</div>\n</div>"
    },
    {
     "id": "named",
     "title": "القيم المسماة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Named arguments <span class=\"g\">القيم المسماة</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.8</span>\n  <span class=\"lead\">الاسم بيغني عن الترتيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>With many parameters, passing arguments in order gets confusing. Named arguments write the parameter name before each value, which makes the call readable and makes the order irrelevant.</p>\n  </div>\n  <div class=\"ar\">مع معاملات كتير، تمرير القيم بالترتيب بيبقى ملخبط. والقيم المسماة بتكتب اسم المعامل قبل كل قيمة، وده بيخلّي النداء واضح وبيخلّي الترتيب مش مهم.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> Income(<span class=\"kw\">int</span> salary, <span class=\"kw\">int</span> bonus, <span class=\"kw\">int</span> tax)\n{\n    Console.WriteLine(salary + bonus - tax);\n}\n\nIncome(10000, 7000, 2000);\nIncome(salary: 10000, bonus: 7000, tax: 2000);\nIncome(bonus: 7000, tax: 2000, salary: 10000);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>15000\n15000\n15000</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>All three calls give the same result. The third one sends the arguments out of order, and it still works because every value is named.</p>\n  </div>\n  <div class=\"ar\">التلات نداءات بيدوا نفس النتيجة. والتالت بيبعت القيم بترتيب مختلف، وبرضه بيشتغل لأن كل قيمة مسمّاة.</div>\n</div>"
    },
    {
     "id": "overload",
     "title": "التحميل الزائد للدوال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Method overloading <span class=\"g\">التحميل الزائد للدوال</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.9</span>\n  <span class=\"lead\">نفس الاسم، معاملات مختلفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Overloading lets a class have several methods with the same name as long as their parameters differ, either in number or in type. The compiler picks the version that matches the call.</p>\n  </div>\n  <div class=\"ar\">التحميل الزائد بيخلّي الكلاس فيه أكتر من دالة بنفس الاسم بشرط إن المعاملات تختلف، إما في العدد أو في النوع. والمترجم بيختار النسخة اللي تطابق النداء.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">int</span> Add(<span class=\"kw\">int</span> a, <span class=\"kw\">int</span> b) { <span class=\"kw\">return</span> a + b; }\n<span class=\"kw\">static</span> <span class=\"kw\">float</span> Add(<span class=\"kw\">float</span> a, <span class=\"kw\">float</span> b) { <span class=\"kw\">return</span> a + b; }\n<span class=\"kw\">static</span> <span class=\"kw\">int</span> Add(<span class=\"kw\">int</span> a, <span class=\"kw\">int</span> b, <span class=\"kw\">int</span> c) { <span class=\"kw\">return</span> a + b + c; }\n\nConsole.WriteLine(Add(1, 2));\nConsole.WriteLine(Add(1, 2, 3));\nConsole.WriteLine(Add(1.5f, 2.5f));\nConsole.WriteLine(Add(1, 2.5f));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>3\n6\n4\n3.5</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last call passes an int and a float, so the int is implicitly converted to float and the float version runs. C# does not allow two methods in one class with the same signature, and the signature is the name, the number of parameters and their types.</p>\n  </div>\n  <div class=\"ar\">النداء الأخير بيبعت int و float، فالـ int بيتحول ضمنيًا لـ float والنسخة الـ float هي اللي بتشتغل. والـ C# مابتسمحش بدالتين في نفس الكلاس بنفس التوقيع، والتوقيع هو الاسم وعدد المعاملات وأنواعها.</div>\n</div>"
    },
    {
     "id": "byvalue",
     "title": "التمرير بالقيمة وبالمرجع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Pass by value and by reference <span class=\"g\">التمرير بالقيمة وبالمرجع</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.10</span>\n  <span class=\"lead\">نسخة، ولا اسم تاني.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>By value passes a copy of the variable, so the method can change the copy and the original stays as it was. By reference passes the address of the variable, so the method can change the original. The ref keyword asks for by reference.</p>\n  </div>\n  <div class=\"ar\">التمرير بالقيمة بيبعت نسخة من المتغير، فالدالة تقدر تغيّر النسخة والأصل يفضل زي ما هو. والتمرير بالمرجع بيبعت عنوان المتغير، فالدالة تقدر تغيّر الأصل. وكلمة ref بتطلب التمرير بالمرجع.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> Increment1(<span class=\"kw\">int</span> a) { a++; }\n<span class=\"kw\">static</span> <span class=\"kw\">void</span> Increment2(<span class=\"kw\">ref</span> <span class=\"kw\">int</span> b) { b++; }\n\n<span class=\"kw\">int</span> x = 5, y = 10;\nIncrement1(x);\nIncrement2(<span class=\"kw\">ref</span> y);\nConsole.WriteLine(x);\nConsole.WriteLine(y);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5\n11</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Call</th><th>Inside</th><th>After</th></tr>\n    <tr><td>Increment1(x)</td><td class=\"mono\">a = 5, a++ makes 6</td><td class=\"mono\">x stays 5</td></tr>\n    <tr><td>Increment2(ref y)</td><td class=\"mono\">b is another name for y</td><td class=\"mono\">y becomes 11</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "arrays",
     "title": "تمرير المصفوفات للدوال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Passing arrays to methods <span class=\"g\">تمرير المصفوفات للدوال</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.11</span>\n  <span class=\"lead\">المرجع بيتنسخ، المصفوفة لأ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An array variable holds the address of the array, so passing it by value copies the address, not the array. The method can change the elements of that same array, because both names point to it.</p>\n  </div>\n  <div class=\"ar\">متغير المصفوفة شايل عنوان المصفوفة، فالتمرير بالقيمة بينسخ العنوان مش المصفوفة. والدالة تقدر تغيّر عناصر نفس المصفوفة، لأن الاتنين بيشيروا ليها.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">void</span> Increment(<span class=\"kw\">int</span>[] a)\n{\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; a.Length; i++)\n        a[i]++;\n    a = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[5];\n}\n\n<span class=\"kw\">int</span>[] x = { 1, 2, 3 };\nIncrement(x);\nConsole.WriteLine(x[0]);\nConsole.WriteLine(x.Length);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>2\n3</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The elements changed, because the copy of the address pointed to the same array. But assigning a new array to a inside the method changed only the copy, so x still refers to the 3-element array.</p>\n  </div>\n  <div class=\"ar\">العناصر اتغيرت، لأن نسخة العنوان كانت بتشير لنفس المصفوفة. لكن إسناد مصفوفة جديدة للـ a جوه الدالة غيّر النسخة بس، فالـ x لسه بيشير لمصفوفة التلات عناصر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>With <span class=\"mth\">ref int[] a</span> the parameter becomes another name for x itself, so assigning a new array inside the method changes x too.</p>\n  </div>\n  <div class=\"ar\">مع <span class=\"mth\">ref int[] a</span> المعامل بيبقى اسم تاني للـ x نفسه، فإسناد مصفوفة جديدة جوه الدالة بيغيّر x كمان.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Lecture 9 · 9.12</span>\n  <span class=\"lead\">جدول واحد للدوال.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Form</th><th>Meaning</th><th>Watch out</th></tr>\n    <tr><td>static void PrintHi()</td><td class=\"mono\">no parameters, returns nothing</td><td class=\"mono\">prints Hi when called</td></tr>\n    <tr><td>static int Add(int a, int b)</td><td class=\"mono\">two parameters, returns int</td><td class=\"mono\">sum = Add(x, y)</td></tr>\n    <tr><td>bool newLine = false</td><td class=\"mono\">default argument</td><td class=\"mono\">the parameter becomes optional</td></tr>\n    <tr><td>Income(salary: 10000, ...)</td><td class=\"mono\">named arguments</td><td class=\"mono\">order does not matter</td></tr>\n    <tr><td>Add(int, int) and Add(float, float)</td><td class=\"mono\">overloading</td><td class=\"mono\">the compiler picks by arguments</td></tr>\n    <tr><td>void Inc(int a)</td><td class=\"mono\">by value</td><td class=\"mono\">the original does not change</td></tr>\n    <tr><td>void Inc(ref int b)</td><td class=\"mono\">by reference</td><td class=\"mono\">the original changes</td></tr>\n    <tr><td>void Inc(int[] a)</td><td class=\"mono\">the address is copied</td><td class=\"mono\">elements change, reassignment does not</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap: a method runs only when called; the head has static, the return type, the name and the parameters; void returns nothing; parameters are placeholders and arguments are the values; count, order and type must match; a default value makes a parameter optional; named arguments remove the order requirement; overloads share a name and differ in parameters; by value copies, by reference shares; and an array passed by value still lets the method change its elements.</p>\n  </div>\n  <div class=\"ar\">المراجعة: الدالة مابتنفّذش غير لما تتنادي؛ والهيدر فيه static ونوع الإرجاع والاسم والمعاملات؛ و void مابترجّعش حاجة؛ والمعاملات مكان محجوز والقيم هي اللي بتتبعت؛ والعدد والترتيب والنوع لازم يطابقوا؛ والقيمة الافتراضية بتخلّي المعامل اختياري؛ والقيم المسماة بتشيل شرط الترتيب؛ والنسخ المتعددة بتشترك في الاسم وتختلف في المعاملات؛ والقيمة بتنسخ والمرجع بيشارك؛ والمصفوفة الممررة بالقيمة لسه الدالة تقدر تغيّر عناصرها.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A method runs:",
     "qAr": "الدالة بتتنفّذ:",
     "opts": [
      "as soon as the class loads",
      "only when it is called",
      "once per file",
      "never"
     ],
     "optsAr": [
      "أول ما الكلاس يتحمّل",
      "بس لما تتنادي",
      "مرة لكل ملف",
      "أبدًا"
     ],
     "a": 1,
     "why": "A method executes only when called.",
     "whyAr": "الدالة بتتنفّذ بس لما تتنادي.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "The starting point of a C# program is:",
     "qAr": "نقطة بداية برنامج C# هي:",
     "opts": [
      "the first method in the file",
      "Main",
      "PrintHi",
      "the last class"
     ],
     "optsAr": [
      "أول دالة في الملف",
      "Main",
      "PrintHi",
      "آخر كلاس"
     ],
     "a": 1,
     "why": "Execution starts at Main.",
     "whyAr": "التنفيذ بيبدأ من Main.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "In static void PrintHi(), the word void means:",
     "qAr": "في static void PrintHi()، كلمة void معناها:",
     "opts": [
      "no parameters",
      "the method returns nothing",
      "the method is private",
      "it runs once"
     ],
     "optsAr": [
      "مفيش معاملات",
      "الدالة مابترجّعش حاجة",
      "الدالة خاصة",
      "بتشتغل مرة"
     ],
     "a": 1,
     "why": "void is the return type meaning nothing.",
     "whyAr": "void نوع الإرجاع ومعناها لا شيء.",
     "sec": "create"
    },
    {
     "type": "mc",
     "q": "When a method is called, execution:",
     "qAr": "لما دالة تتنادي، التنفيذ:",
     "opts": [
      "restarts the program",
      "jumps into the method and returns afterwards",
      "stops",
      "skips the method"
     ],
     "optsAr": [
      "بيعيد البرنامج من الأول",
      "بينط جوه الدالة وبيرجع بعدها",
      "بيوقف",
      "بيتخطّى الدالة"
     ],
     "a": 1,
     "why": "Control returns to the line after the call.",
     "whyAr": "التحكم بيرجع للسطر اللي بعد النداء.",
     "sec": "call"
    },
    {
     "type": "mc",
     "q": "A parameter is:",
     "qAr": "المعامل parameter هو:",
     "opts": [
      "a value passed at the call",
      "a variable in the method definition",
      "the return value",
      "the method name"
     ],
     "optsAr": [
      "قيمة بتتبعت وقت النداء",
      "متغير في تعريف الدالة",
      "القيمة الراجعة",
      "اسم الدالة"
     ],
     "a": 1,
     "why": "The value passed at the call is the argument.",
     "whyAr": "القيمة اللي بتتبعت وقت النداء هي الـ argument.",
     "sec": "params"
    },
    {
     "type": "mc",
     "q": "PrintName(\"Mohamed\", \"Handosa\") with (string first, string last) prints:",
     "qAr": "‏PrintName(\"Mohamed\", \"Handosa\") مع (string first, string last) بتطبع:",
     "opts": [
      "Mohamed Handosa",
      "Handosa Mohamed",
      "an error",
      "nothing"
     ],
     "optsAr": [
      "Mohamed Handosa",
      "Handosa Mohamed",
      "خطأ",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "Arguments go in parameter order.",
     "whyAr": "القيم بتمشي بترتيب المعاملات.",
     "sec": "multi"
    },
    {
     "type": "mc",
     "q": "Calling a two-parameter method with three arguments:",
     "qAr": "نداء دالة بمعاملين بتلات قيم:",
     "opts": [
      "works",
      "is a compile error",
      "ignores the third",
      "uses the first two"
     ],
     "optsAr": [
      "بيشتغل",
      "خطأ في التجميع",
      "بيتجاهل التالت",
      "بيستخدم الأولين"
     ],
     "a": 1,
     "why": "The count must match.",
     "whyAr": "العدد لازم يطابق.",
     "sec": "multi"
    },
    {
     "type": "mc",
     "q": "static int Add(int a, int b) needs:",
     "qAr": "‏static int Add(int a, int b) محتاجة:",
     "opts": [
      "void in the body",
      "a return statement returning an int",
      "no return",
      "two returns"
     ],
     "optsAr": [
      "void في الجسم",
      "جملة return بترجّع int",
      "مفيش return",
      "اتنين return"
     ],
     "a": 1,
     "why": "A non-void method must return a value of its type.",
     "whyAr": "الدالة اللي مش void لازم ترجّع قيمة من نوعها.",
     "sec": "return"
    },
    {
     "type": "mc",
     "q": "int sum = Add(3, 4); with Add returning a + b gives sum =",
     "qAr": "‏int sum = Add(3, 4); لما Add بترجّع a + b بتدي sum =",
     "opts": [
      "7",
      "34",
      "0",
      "an error"
     ],
     "optsAr": [
      "٧",
      "٣٤",
      "٠",
      "خطأ"
     ],
     "a": 0,
     "why": "The returned value is assigned to sum.",
     "whyAr": "القيمة الراجعة بتتسند لـ sum.",
     "sec": "return"
    },
    {
     "type": "mc",
     "q": "A method can read the variables of another method:",
     "qAr": "الدالة تقدر تقرأ متغيرات دالة تانية:",
     "opts": [
      "always",
      "never",
      "only if static",
      "only in Main"
     ],
     "optsAr": [
      "دايمًا",
      "أبدًا",
      "بس لو static",
      "بس في Main"
     ],
     "a": 1,
     "why": "Each method has its own variables.",
     "whyAr": "كل دالة ليها متغيراتها.",
     "sec": "return"
    },
    {
     "type": "mc",
     "q": "bool newLine = false in a method head makes the parameter:",
     "qAr": "‏bool newLine = false في هيدر الدالة بتخلّي المعامل:",
     "opts": [
      "required",
      "optional with a default",
      "constant",
      "invalid"
     ],
     "optsAr": [
      "إجباري",
      "اختياري بقيمة افتراضية",
      "ثابت",
      "غير صالح"
     ],
     "a": 1,
     "why": "The call may leave it out.",
     "whyAr": "النداء يقدر يسيبله.",
     "sec": "defaults"
    },
    {
     "type": "mc",
     "q": "Calling Print(\"Jodi\") when newLine defaults to false:",
     "qAr": "نداء Print(\"Jodi\") لما newLine افتراضيها false:",
     "opts": [
      "prints Jodi and a new line",
      "prints Jodi with no new line",
      "is an error",
      "prints nothing"
     ],
     "optsAr": [
      "بيطبع Jodi وسطر جديد",
      "بيطبع Jodi من غير سطر جديد",
      "خطأ",
      "مابيطبعش حاجة"
     ],
     "a": 1,
     "why": "The default false is used.",
     "whyAr": "الافتراضي false هو اللي بيتستخدم.",
     "sec": "defaults"
    },
    {
     "type": "mc",
     "q": "Named arguments allow:",
     "qAr": "القيم المسماة بتسمح بـ:",
     "opts": [
      "fewer arguments",
      "any order of arguments",
      "skipping types",
      "calling without parentheses"
     ],
     "optsAr": [
      "قيم أقل",
      "أي ترتيب للقيم",
      "تخطي الأنواع",
      "نداء من غير أقواس"
     ],
     "a": 1,
     "why": "The name identifies the parameter, so order does not matter.",
     "whyAr": "الاسم بيحدد المعامل، فالترتيب مش مهم.",
     "sec": "named"
    },
    {
     "type": "mc",
     "q": "Method overloading means:",
     "qAr": "التحميل الزائد معناه:",
     "opts": [
      "one method with many returns",
      "same name, different parameters",
      "many classes",
      "same method called twice"
     ],
     "optsAr": [
      "دالة واحدة بقيم راجعة كتير",
      "نفس الاسم بمعاملات مختلفة",
      "كلاسات كتير",
      "نفس الدالة تتندى مرتين"
     ],
     "a": 1,
     "why": "The compiler picks the matching version.",
     "whyAr": "المترجم بيختار النسخة المطابقة.",
     "sec": "overload"
    },
    {
     "type": "mc",
     "q": "A method signature consists of:",
     "qAr": "توقيع الدالة بيتكوّن من:",
     "opts": [
      "the name only",
      "the name, the number of parameters and their types",
      "the body",
      "the return type only"
     ],
     "optsAr": [
      "الاسم بس",
      "الاسم وعدد المعاملات وأنواعها",
      "الجسم",
      "نوع الإرجاع بس"
     ],
     "a": 1,
     "why": "Two methods cannot share a signature in one class.",
     "whyAr": "دالتين في كلاس واحد مابيشتركوش في نفس التوقيع.",
     "sec": "overload"
    },
    {
     "type": "mc",
     "q": "Add(1, 2.5f) with int and float versions:",
     "qAr": "‏Add(1, 2.5f) مع نسخة int ونسخة float:",
     "opts": [
      "calls the int version",
      "calls the float version",
      "is ambiguous, compile error",
      "calls both"
     ],
     "optsAr": [
      "بينادي نسخة int",
      "بينادي نسخة float",
      "غامض، خطأ تجميع",
      "بينادي الاتنين"
     ],
     "a": 1,
     "why": "The int converts implicitly to float.",
     "whyAr": "الـ int بيتحول ضمنيًا لـ float.",
     "sec": "overload"
    },
    {
     "type": "mc",
     "q": "Passing by value means the method receives:",
     "qAr": "التمرير بالقيمة معناه إن الدالة بتستقبل:",
     "opts": [
      "the variable itself",
      "a copy of the value",
      "an address",
      "nothing"
     ],
     "optsAr": [
      "المتغير نفسه",
      "نسخة من القيمة",
      "عنوان",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "The original stays unchanged.",
     "whyAr": "الأصل بيفضل زي ما هو.",
     "sec": "byvalue"
    },
    {
     "type": "mc",
     "q": "void Increment1(int a) { a++; } called with x = 5 leaves x at:",
     "qAr": "‏void Increment1(int a) { a++; } لما تتندى و x = 5 بتسيب x عند:",
     "opts": [
      "5",
      "6",
      "0",
      "an error"
     ],
     "optsAr": [
      "٥",
      "٦",
      "٠",
      "خطأ"
     ],
     "a": 0,
     "why": "By value changes only the copy.",
     "whyAr": "بالقيمة بيتغيّر النسخة بس.",
     "sec": "byvalue"
    },
    {
     "type": "mc",
     "q": "void Increment2(ref int b) { b++; } called with y = 10 leaves y at:",
     "qAr": "‏void Increment2(ref int b) { b++; } لما تتندى و y = 10 بتسيب y عند:",
     "opts": [
      "10",
      "11",
      "0",
      "an error"
     ],
     "optsAr": [
      "١٠",
      "١١",
      "٠",
      "خطأ"
     ],
     "a": 1,
     "why": "By reference changes the original.",
     "whyAr": "بالمرجع بيتغيّر الأصل.",
     "sec": "byvalue"
    },
    {
     "type": "mc",
     "q": "An array passed by value:",
     "qAr": "المصفوفة الممررة بالقيمة:",
     "opts": [
      "cannot be read",
      "can have its elements changed",
      "is copied element by element",
      "loses its length"
     ],
     "optsAr": [
      "مينفعش تتقرأ",
      "ينفع تتغيّر عناصرها",
      "بتتنسخ عنصر عنصر",
      "بتفقد طولها"
     ],
     "a": 1,
     "why": "The address is copied, so both point to one array.",
     "whyAr": "العنوان بيتنسخ، فالاتنين بيشيروا لمصفوفة واحدة.",
     "sec": "arrays"
    },
    {
     "type": "mc",
     "q": "Inside that method, a = new int[5]; affects the caller's array:",
     "qAr": "جوه الدالة، ‏a = new int[5]; بتأثر على مصفوفة اللي نادى:",
     "opts": [
      "yes, it is replaced",
      "no, only the local copy changes",
      "it empties it",
      "it is a compile error"
     ],
     "optsAr": [
      "أيوه، بتتبدل",
      "لأ، النسخة المحلية بس هي اللي بتتغير",
      "بتفضيها",
      "خطأ في التجميع"
     ],
     "a": 1,
     "why": "Reassigning the parameter changes only the copy.",
     "whyAr": "إعادة إسناد المعامل بتغيّر النسخة بس.",
     "sec": "arrays"
    },
    {
     "type": "mc",
     "q": "Using ref int[] a instead:",
     "qAr": "استخدام ref int[] a بدل كده:",
     "opts": [
      "changes nothing",
      "makes a another name for the caller's variable",
      "is invalid",
      "copies the array"
     ],
     "optsAr": [
      "مابيغيّرش حاجة",
      "بيخلّي a اسم تاني لمتغير اللي نادى",
      "غير صالح",
      "بينسخ المصفوفة"
     ],
     "a": 1,
     "why": "By reference shares the variable itself.",
     "whyAr": "بالمرجع بتشارك المتغير نفسه.",
     "sec": "arrays"
    }
   ]
  },
  {
   "n": 10,
   "id": "l10",
   "title": "تتبّع الكود",
   "en": "Code Tracing · Loops, break, Nested, Arrays, Methods",
   "kicker": "المحاضرة ١٠ · CS101 · PROGRAMMING",
   "h1": "تتبّع الكود: من الورق للإجابة",
   "sub": "طريقة الجدول، وترتيب حلقة for، والـ do-while، والفاصلة الزايدة، والحلقات اللي مابتدورش، و break و continue، والحلقات المتداخلة، وعد تنفيذ السطور، والمصفوفات، والدوال.",
   "sections": [
    {
     "id": "how",
     "title": "إزاي تتبّع الكود",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>How to trace code <span class=\"g\">إزاي تتبّع الكود</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.1</span>\n  <span class=\"lead\">جدول وعمود لكل متغير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tracing means running the code on paper, one statement at a time, and writing down the value of every variable after each step. Make a table with one column per variable, one row per step, and never skip a step, even when you think you know the answer.</p>\n  </div>\n  <div class=\"ar\">التتبّع معناه تشغّل الكود على الورق، جملة جملة، وتكتب قيمة كل متغير بعد كل خطوة. اعمل جدول بعمود لكل متغير وصف لكل خطوة، وماتتخطّاش خطوة، حتى لو فاكر إنك عارف الإجابة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two questions cover most exam items: what is printed, and how many times a line runs. Both are answered by the same table, so build the table first and answer from it.</p>\n  </div>\n  <div class=\"ar\">سؤالين بيغطوا معظم أسئلة الامتحان: إيه اللي بيتطبع، وكام مرة السطر بيتنفّذ. والاتنين بيتجاوبوا من نفس الجدول، فابني الجدول الأول وجاوب منه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>What you do</th><th>What you write</th></tr>\n    <tr><td>1</td><td class=\"mono\">read the declarations</td><td class=\"mono\">the starting values</td></tr>\n    <tr><td>2</td><td class=\"mono\">run the condition</td><td class=\"mono\">true or false</td></tr>\n    <tr><td>3</td><td class=\"mono\">run the body</td><td class=\"mono\">record the printed output</td></tr>\n    <tr><td>4</td><td class=\"mono\">run the update</td><td class=\"mono\">new value</td></tr>\n    <tr><td>5</td><td class=\"mono\">repeat</td><td class=\"mono\">until the condition is false</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "fororder",
     "title": "تتبّع حلقة for",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Tracing a for loop <span class=\"g\">تتبّع حلقة for</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.2</span>\n  <span class=\"lead\">التهيئة مرة واحدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In a for loop the initialization runs exactly once, the condition is checked before every pass, and the update runs after every pass. The exam asks this as a true or false: the initialization part is done only once, and that statement is true.</p>\n  </div>\n  <div class=\"ar\">في حلقة for التهيئة بتتنفّذ مرة واحدة بالظبط، والشرط بيتفحص قبل كل لفة، والتحديث بيتنفّذ بعد كل لفة. والامتحان بيسأل عنها صح أو غلط: جزء التهيئة بيتعمل مرة واحدة بس، والجملة دي صح.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> j = 10;\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &gt; j; i++)\n{\n    j = j + i;\n}\nConsole.WriteLine(j);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>10</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>State</th><th>Note</th></tr>\n    <tr><td>init</td><td class=\"mono\">i = 0</td><td class=\"mono\">runs once</td></tr>\n    <tr><td>check</td><td class=\"mono\">0 > 10 is false</td><td class=\"mono\">the body never runs</td></tr>\n    <tr><td>result</td><td class=\"mono\">j = 10</td><td class=\"mono\">unchanged</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A loop whose condition is false at the start runs zero times. That is not an error, and the answer is the starting value of every variable in the body.</p>\n  </div>\n  <div class=\"ar\">الحلقة اللي شرطها false في البداية بتلف صفر مرة. وده مش خطأ، والإجابة هي القيمة الابتدائية لكل متغير في الجسم.</div>\n</div>"
    },
    {
     "id": "dowhile",
     "title": "الـ do-while بتلف مرة على الأقل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>do-while always runs once <span class=\"g\">الـ do-while بتلف مرة على الأقل</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.3</span>\n  <span class=\"lead\">الفحص بعد الجسم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A do-while checks the condition after the body, so the body runs at least once even when the condition is false. A while checks first, so it can run zero times. They are not the same when the condition is false: the claim that they are identical is false.</p>\n  </div>\n  <div class=\"ar\">الـ do-while بتفحص الشرط بعد الجسم، فالجسم بيتنفّذ مرة على الأقل حتى لو الشرط false. والـ while بتفحص الأول، فممكن تلف صفر مرة. والاتنين مش زي بعض لما الشرط false: والقول إنهم متطابقين غلط.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> i = 0;\n<span class=\"kw\">do</span>\n{\n    Console.WriteLine(<span class=\"st\">\"Hi\"</span>);\n    i += 2;\n} <span class=\"kw\">while</span> (i &lt; 2);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>Hi\n(once)</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>State</th><th>Note</th></tr>\n    <tr><td>before body</td><td class=\"mono\">i = 0</td><td class=\"mono\">-</td></tr>\n    <tr><td>body</td><td class=\"mono\">prints Hi</td><td class=\"mono\">i becomes 2</td></tr>\n    <tr><td>check</td><td class=\"mono\">2 &lt; 2 false</td><td class=\"mono\">loop ends</td></tr>\n    <tr><td>prints</td><td class=\"mono\">Hi once</td><td class=\"mono\">-</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "stray",
     "title": "الفاصلة المنقوطة الزايدة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The stray semicolon <span class=\"g\">الفاصلة المنقوطة الزايدة</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.4</span>\n  <span class=\"lead\">حلقة مالهاش جسم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A semicolon right after while (x &lt;= 4) ends the loop with an empty body, so the condition never changes and the loop runs forever. The block after it is a separate statement that never gets reached.</p>\n  </div>\n  <div class=\"ar\">الفاصلة المنقوطة بعد while (x &lt;= 4) بتقفل الحلقة بجسم فاضي، فالشرط مابيتغيّرش أبدًا والحلقة بتلف للأبد. والبلوك اللي بعدها جملة مستقلة مابيوصلها التنفيذ.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 0;\n<span class=\"kw\">while</span> (x &lt;= 4) ;\n{\n    Console.WriteLine(x);\n    x++;\n}</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">What happens</span>infinite loop, nothing is printed</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Removing the semicolon fixes it and prints 0 1 2 3 4. In a tracing question, look for the semicolon before you trace anything.</p>\n  </div>\n  <div class=\"ar\">شيل الفاصلة بيصلّحها وبيطبع 0 1 2 3 4. وفي سؤال التتبّع، دوّر على الفاصلة قبل ما تتبّع أي حاجة.</div>\n</div>"
    },
    {
     "id": "neverruns",
     "title": "حلقات مابتدورش",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Loops that never run <span class=\"g\">حلقات مابتدورش</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.5</span>\n  <span class=\"lead\">الشرط غلط من الأول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If the condition is false the first time it is checked, a while or for body never runs, and a do-while body runs once. Reading the condition with the starting values is the first move in any tracing question.</p>\n  </div>\n  <div class=\"ar\">لو الشرط false أول مرة بيتفحص، جسم while أو for مابيتنفّذش، وجسم do-while بيتنفّذ مرة. وقراءة الشرط بالقيم الابتدائية هي أول حركة في أي سؤال تتبّع.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> n = 0;\n<span class=\"kw\">while</span> (n &gt; 5)\n{\n    Console.WriteLine(<span class=\"st\">\"inside\"</span>);\n    n++;\n}\nConsole.WriteLine(n);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The body never ran, so n stayed 0. Writing <span class=\"mth\">n &lt; 5</span> instead would print inside five times, then print 5.</p>\n  </div>\n  <div class=\"ar\">الجسم مابتنفّذش، فالـ n فضل ٠. ولو كتبت <span class=\"mth\">n &lt; 5</span> كان طبع inside خمس مرات وبعدها طبع ٥.</div>\n</div>"
    },
    {
     "id": "breakcont",
     "title": "تتبّع break و continue",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Tracing break and continue <span class=\"g\">تتبّع break و continue</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.6</span>\n  <span class=\"lead\">خروج، ولا تخطي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>break leaves the loop at once, so every later iteration is lost. continue skips only the rest of the current iteration, and the update still runs, so the loop keeps going.</p>\n  </div>\n  <div class=\"ar\">الـ break بتخرج من الحلقة فورًا، فكل اللفات اللي بعدها بتضيع. والـ continue بتتخطّى باقي اللفة الحالية بس، والتحديث بيتنفّذ، فالحلقة بتكمل.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> sum = 0;\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= 5; i++)\n{\n    <span class=\"kw\">if</span> (i == 3) <span class=\"kw\">break</span>;\n    sum += i;\n}\nConsole.WriteLine(sum);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>3</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> sum2 = 0;\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= 5; i++)\n{\n    <span class=\"kw\">if</span> (i == 3) <span class=\"kw\">continue</span>;\n    sum2 += i;\n}\nConsole.WriteLine(sum2);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>12</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Case</th><th>Sum</th><th>Why</th></tr>\n    <tr><td>break at 3</td><td class=\"mono\">1 + 2 = 3</td><td class=\"mono\">iterations 4 and 5 never happen</td></tr>\n    <tr><td>continue at 3</td><td class=\"mono\">1 + 2 + 4 + 5 = 12</td><td class=\"mono\">only the 3 is skipped</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "nested",
     "title": "عد اللفات في الحلقات المتداخلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Counting iterations in nested loops <span class=\"g\">عد اللفات في الحلقات المتداخلة</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.7</span>\n  <span class=\"lead\">الضرب بيحسم العد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The outer loop iterates once, and the inner loop completes all of its iterations for each outer pass. So the total is the product of the counts: three outer passes with four inner passes each run the inner body twelve times.</p>\n  </div>\n  <div class=\"ar\">الحلقة الخارجية بتلف مرة، والداخلية بتكمل كل لفاتها في كل لفة خارجية. فالإجمالي حاصل ضرب العددين: تلات لفات خارجية بأربع داخلية كل واحدة بتنفّذ جسم الداخلية ١٢ مرة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= 3; i++)\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> j = 1; j &lt;= 4; j++)\n        Console.WriteLine(i + <span class=\"st\">\" \"</span> + j);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>12 lines, from 1 1 to 3 4</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To count how many times a line runs, multiply the iteration counts of every loop that encloses it. To find what it prints, trace the counters of those loops together.</p>\n  </div>\n  <div class=\"ar\">عشان تعد كام مرة السطر بيتنفّذ، اضرب عدد لفات كل حلقة بتحيط بيه. وعشان تعرف بيطبع إيه، تتبّع عدادات الحلقات دي مع بعض.</div>\n</div>"
    },
    {
     "id": "lines",
     "title": "السطر بيتنفّذ كام مرة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>How many times does a line run <span class=\"g\">السطر بيتنفّذ كام مرة</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.8</span>\n  <span class=\"lead\">عد من الحلقة اللي حواليه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To count executions, look at the loop that encloses the line and count its iterations, then multiply by the enclosing loops. A line inside two loops of 5 and 3 runs 15 times; a line outside the inner loop but inside the outer runs 5 times; a line after both loops runs once.</p>\n  </div>\n  <div class=\"ar\">عشان تعد التنفيذ، بص على الحلقة اللي بتحيط بالسطر وعد لفاتها، وبعدها اضرب في الحلقات اللي برّاها. سطر جوه حلقتين ٥ و٣ بيتنفّذ ١٥ مرة؛ وسطر بره الداخلية وجوه الخارجية بيتنفّذ ٥ مرات؛ وسطر بعد الحلقتين بيتنفّذ مرة.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= 5; i++)\n{\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> j = 1; j &lt;= 3; j++)\n    {\n        Console.Write(i * j + <span class=\"st\">\" \"</span>);   <span class=\"cm\">// runs 15 times</span>\n    }\n    Console.WriteLine();        <span class=\"cm\">// runs 5 times</span>\n}\nConsole.WriteLine(<span class=\"st\">\"done\"</span>);    <span class=\"cm\">// runs once</span></pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>1 2 3\n2 4 6\n3 6 9\n4 8 12\n5 10 15\ndone</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Line is</th><th>Runs</th><th>Rule</th></tr>\n    <tr><td>inside both loops</td><td class=\"mono\">5 × 3 = 15</td><td class=\"mono\">the product</td></tr>\n    <tr><td>inside the outer only</td><td class=\"mono\">5</td><td class=\"mono\">once per outer pass</td></tr>\n    <tr><td>after both loops</td><td class=\"mono\">1</td><td class=\"mono\">plain sequence</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "arrays",
     "title": "تتبّع المصفوفات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Tracing arrays <span class=\"g\">تتبّع المصفوفات</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.9</span>\n  <span class=\"lead\">خلية لكل عنصر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>When the code uses an array, draw the array as a row of boxes with the indexes under them, and fill the boxes as the loop assigns. Then read the boxes to answer what is printed.</p>\n  </div>\n  <div class=\"ar\">لما الكود يستخدم مصفوفة، ارسمها صف خانات والفهارس تحتها، واملأ الخانات مع كل إسناد في الحلقة. وبعدها اقرأ الخانات عشان تجاوب إيه اللي بيتطبع.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span>[] a = <span class=\"kw\">new</span> <span class=\"kw\">int</span>[4];\n<span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 0; i &lt; 4; i++)\n    a[i] = i * i;\n<span class=\"kw\">int</span> s = 0;\n<span class=\"kw\">foreach</span> (<span class=\"kw\">int</span> v <span class=\"kw\">in</span> a)\n    s += v;\nConsole.WriteLine(s);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>14</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>Assignment</th><th>Array state</th></tr>\n    <tr><td>i = 0</td><td class=\"mono\">a[0] = 0</td><td class=\"mono\">boxes: 0 . . .</td></tr>\n    <tr><td>i = 1</td><td class=\"mono\">a[1] = 1</td><td class=\"mono\">boxes: 0 1 . .</td></tr>\n    <tr><td>i = 2</td><td class=\"mono\">a[2] = 4</td><td class=\"mono\">boxes: 0 1 4 .</td></tr>\n    <tr><td>i = 3</td><td class=\"mono\">a[3] = 9</td><td class=\"mono\">boxes: 0 1 4 9</td></tr>\n    <tr><td>sum</td><td class=\"mono\">0 + 1 + 4 + 9 = 14</td><td class=\"mono\">prints 14</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "methods",
     "title": "تتبّع نداء دالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Tracing a method call <span class=\"g\">تتبّع نداء دالة</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.10</span>\n  <span class=\"lead\">انط، اشتغل، ارجع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A method call is a detour: write down the argument values, jump into the body with those values, trace the body to its return, then come back with the returned value and continue the calling line.</p>\n  </div>\n  <div class=\"ar\">نداء الدالة مشوار: اكتب قيم الوسائط، وانط لجسم الدالة بالقيم دي، وتتبّع الجسم لحد الـ return، وبعدها ارجع بالقيمة الراجعة وكمّل سطر النداء.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">int</span> F(<span class=\"kw\">int</span> n)\n{\n    <span class=\"kw\">int</span> s = 0;\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= n; i++)\n        s += i;\n    <span class=\"kw\">return</span> s;\n}\n\nConsole.WriteLine(F(3) + F(2));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>9</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Call</th><th>Inside</th><th>Returns</th></tr>\n    <tr><td>F(3)</td><td class=\"mono\">n = 3</td><td class=\"mono\">1 + 2 + 3 = 6</td></tr>\n    <tr><td>F(2)</td><td class=\"mono\">n = 2</td><td class=\"mono\">1 + 2 = 3</td></tr>\n    <tr><td>6 + 3</td><td class=\"mono\">the two returns are added</td><td class=\"mono\">prints 9</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "mistakes",
     "title": "خمس أخطاء في التتبّع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>The five tracing mistakes <span class=\"g\">خمس أخطاء في التتبّع</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.11</span>\n  <span class=\"lead\">اتأكد منهم قبل ما تجاوب.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Mistake</th><th>What goes wrong</th><th>Check</th></tr>\n    <tr><td>using the value after the increment</td><td class=\"mono\">x++ gives the old value first</td><td class=\"mono\">check prefix vs postfix</td></tr>\n    <tr><td>assuming a loop always runs</td><td class=\"mono\">the condition may be false at the start</td><td class=\"mono\">read the condition with the initial values</td></tr>\n    <tr><td>forgetting the semicolon</td><td class=\"mono\">while (x &lt;= 4); loops forever</td><td class=\"mono\">look for the stray ;</td></tr>\n    <tr><td>mixing break and continue</td><td class=\"mono\">break leaves, continue skips</td><td class=\"mono\">check which keyword is written</td></tr>\n    <tr><td>counting nested loops by addition</td><td class=\"mono\">the counts multiply</td><td class=\"mono\">5 × 3 = 15, not 8</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The counter type is a sixth trap: a byte or sbyte counter that passes its maximum wraps and keeps counting, so a loop waiting for a value it has already passed takes a full 256 passes to come back round instead of stopping where you expected.</p>\n  </div>\n  <div class=\"ar\">نوع العداد فخ سادس: عداد byte أو sbyte بيعدّي أقصى قيمة للنوع فبيلف ويكمّل عد، فالحلقة اللي مستنية قيمة عدّتها خلاص بتاخد ٢٥٦ لفة كاملة ترجع ليها بدل ما تقف مكان ما كنت متوقع.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "تمارين من شيت ٥",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Practice set from Exercise 5 <span class=\"g\">تمارين من شيت ٥</span></h2>\n  <span class=\"en2\">Lecture 10 · 10.12</span>\n  <span class=\"lead\">أسئلة الشيت بالإجابات.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Statement</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>while and do-while are identical when the condition is false</td><td class=\"mono\">False</td><td class=\"mono\">do-while runs once</td></tr>\n    <tr><td>the for initialization runs only once</td><td class=\"mono\">True</td><td class=\"mono\">it is outside the loop</td></tr>\n    <tr><td>for(, ;) is valid</td><td class=\"mono\">False</td><td class=\"mono\">invalid syntax</td></tr>\n    <tr><td>for(;;) is valid and infinite</td><td class=\"mono\">Both</td><td class=\"mono\">legal and never stops</td></tr>\n    <tr><td>0 to 100 decreasing, inclusive</td><td class=\"mono\">(int i = 100; i >= 0; i--)</td><td class=\"mono\">starts high, checks >=</td></tr>\n    <tr><td>int i = 0; do { print Hi; i += 2; } while (i &lt; 2);</td><td class=\"mono\">Hi once</td><td class=\"mono\">i becomes 2</td></tr>\n    <tr><td>int j = 10; for (int i = 0; i > j; i++) j = j + i;</td><td class=\"mono\">j stays 10</td><td class=\"mono\">the loop never runs</td></tr>\n    <tr><td>continue keyword</td><td class=\"mono\">skips the current iteration</td><td class=\"mono\">the loop goes on</td></tr>\n    <tr><td>break keyword</td><td class=\"mono\">exits the loop</td><td class=\"mono\">nothing after it runs</td></tr>\n    <tr><td>do...while</td><td class=\"mono\">body first, then the condition</td><td class=\"mono\">at least one pass</td></tr>\n    <tr><td>outer loop once, inner loops</td><td class=\"mono\">the inner loops complete</td><td class=\"mono\">counts multiply</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Use the same table for the code segments in the exercise sheet: write the variables, run one line at a time, and record the output. The answers above are the ones the sheet expects, and each one follows from the rule in the previous sections.</p>\n  </div>\n  <div class=\"ar\">استخدم نفس الجدول في أكواد الشيت: اكتب المتغيرات، ونفّذ سطر سطر، وسجّل الناتج. والإجابات اللي فوق هي اللي الشيت بيتوقعها، وكل واحدة بتتبع القاعدة اللي في الأقسام اللي فاتت.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The for initialization part is executed:",
     "qAr": "جزء التهيئة في for بيتنفّذ:",
     "opts": [
      "before every pass",
      "only once",
      "after every pass",
      "never"
     ],
     "optsAr": [
      "قبل كل لفة",
      "مرة واحدة بس",
      "بعد كل لفة",
      "أبدًا"
     ],
     "a": 1,
     "why": "Initialization runs once, before the loop.",
     "whyAr": "التهيئة بتتنفّذ مرة، قبل الحلقة.",
     "sec": "fororder"
    },
    {
     "type": "mc",
     "q": "int j = 10; for (int i = 0; i > j; i++) { j = j + i; } leaves j at:",
     "qAr": "‏int j = 10; for (int i = 0; i > j; i++) { j = j + i; } بتسيب j عند:",
     "opts": [
      "10",
      "70",
      "100",
      "an error"
     ],
     "optsAr": [
      "١٠",
      "٧٠",
      "١٠٠",
      "خطأ"
     ],
     "a": 0,
     "why": "0 > 10 is false, so the body never runs.",
     "whyAr": "‏٠ > ١٠ false، فالجسم مابيتنفّذش.",
     "sec": "fororder"
    },
    {
     "type": "mc",
     "q": "while and do-while are identical when the condition is false:",
     "qAr": "‏while و do-while متطابقين لما الشرط false:",
     "opts": [
      "true",
      "false, do-while runs once",
      "false, while runs once",
      "both run forever"
     ],
     "optsAr": [
      "صح",
      "غلط، do-while بتلف مرة",
      "غلط، while بتلف مرة",
      "الاتنين بيلفوا للأبد"
     ],
     "a": 1,
     "why": "do-while checks after the body.",
     "whyAr": "الـ do-while بتفحص بعد الجسم.",
     "sec": "dowhile"
    },
    {
     "type": "mc",
     "q": "int i = 0; do { Console.WriteLine(\"Hi\"); i += 2; } while (i &lt; 2); prints Hi:",
     "qAr": "‏int i = 0; do { Console.WriteLine(\"Hi\"); i += 2; } while (i &lt; 2); بتطبع Hi:",
     "opts": [
      "0 times",
      "1 time",
      "2 times",
      "3 times"
     ],
     "optsAr": [
      "٠ مرة",
      "مرة",
      "مرتين",
      "٣ مرات"
     ],
     "a": 1,
     "why": "i becomes 2, and 2 &lt; 2 is false.",
     "whyAr": "الـ i بيبقى ٢، و٢ &lt; ٢ false.",
     "sec": "dowhile"
    },
    {
     "type": "mc",
     "q": "int x = 0; while (x &lt;= 4) ; { Console.WriteLine(x); x++; } causes:",
     "qAr": "‏int x = 0; while (x &lt;= 4) ; { Console.WriteLine(x); x++; } بيسبب:",
     "opts": [
      "prints 0 1 2 3",
      "prints 0",
      "an infinite loop",
      "a compile error"
     ],
     "optsAr": [
      "بيطبع ٠ ١ ٢ ٣",
      "بيطبع ٠",
      "حلقة لا نهائية",
      "خطأ في التجميع"
     ],
     "a": 2,
     "why": "The semicolon makes the body empty, so x never changes.",
     "whyAr": "الفاصلة بتخلّي الجسم فاضي، فالـ x مابيتغيّرش.",
     "sec": "stray"
    },
    {
     "type": "mc",
     "q": "A while loop whose condition is false at the start:",
     "qAr": "حلقة while شرطها false في البداية:",
     "opts": [
      "runs once",
      "never runs",
      "runs forever",
      "is an error"
     ],
     "optsAr": [
      "بتلف مرة",
      "مابتلفش",
      "بتلف للأبد",
      "خطأ"
     ],
     "a": 1,
     "why": "The condition is checked before the body.",
     "whyAr": "الشرط بيتفحص قبل الجسم.",
     "sec": "neverruns"
    },
    {
     "type": "mc",
     "q": "int sum = 0; for (int i = 1; i &lt;= 5; i++) { if (i == 3) break; sum += i; } gives sum =",
     "qAr": "‏int sum = 0; for (int i = 1; i &lt;= 5; i++) { if (i == 3) break; sum += i; } بتدي sum =",
     "opts": [
      "3",
      "6",
      "12",
      "15"
     ],
     "optsAr": [
      "٣",
      "٦",
      "١٢",
      "١٥"
     ],
     "a": 0,
     "why": "1 + 2 then the loop stops at 3.",
     "whyAr": "١ + ٢ وبعدها الحلقة بتوقف عند ٣.",
     "sec": "breakcont"
    },
    {
     "type": "mc",
     "q": "The same loop with continue instead of break gives sum =",
     "qAr": "نفس الحلقة بـ continue بدل break بتدي sum =",
     "opts": [
      "3",
      "6",
      "12",
      "15"
     ],
     "optsAr": [
      "٣",
      "٦",
      "١٢",
      "١٥"
     ],
     "a": 2,
     "why": "1 + 2 + 4 + 5 = 12.",
     "whyAr": "١ + ٢ + ٤ + ٥ = ١٢.",
     "sec": "breakcont"
    },
    {
     "type": "mc",
     "q": "In nested loops, each outer pass:",
     "qAr": "في الحلقات المتداخلة، كل لفة خارجية:",
     "opts": [
      "runs the inner loop once",
      "completes all inner iterations",
      "skips the inner loop",
      "ends the program"
     ],
     "optsAr": [
      "بتشغّل الداخلية مرة",
      "بتكمل كل لفات الداخلية",
      "بتتخطّى الداخلية",
      "بتنهي البرنامج"
     ],
     "a": 1,
     "why": "The inner loop completes for every outer pass.",
     "whyAr": "الداخلية بتكمل في كل لفة خارجية.",
     "sec": "nested"
    },
    {
     "type": "mc",
     "q": "A line inside loops of 5 and 3 runs:",
     "qAr": "سطر جوه حلقتين ٥ و٣ بيتنفّذ:",
     "opts": [
      "8 times",
      "15 times",
      "5 times",
      "3 times"
     ],
     "optsAr": [
      "٨ مرات",
      "١٥ مرة",
      "٥ مرات",
      "٣ مرات"
     ],
     "a": 1,
     "why": "The counts multiply.",
     "whyAr": "الأعداد بتتضرب.",
     "sec": "lines"
    },
    {
     "type": "mc",
     "q": "A line after both loops runs:",
     "qAr": "سطر بعد الحلقتين بيتنفّذ:",
     "opts": [
      "once",
      "5 times",
      "15 times",
      "never"
     ],
     "optsAr": [
      "مرة",
      "٥ مرات",
      "١٥ مرة",
      "أبدًا"
     ],
     "a": 0,
     "why": "It is plain sequence.",
     "whyAr": "ده تتابع عادي.",
     "sec": "lines"
    },
    {
     "type": "mc",
     "q": "int[] a = new int[4]; for (int i = 0; i &lt; 4; i++) a[i] = i * i; then summing gives:",
     "qAr": "‏int[] a = new int[4]; for (int i = 0; i &lt; 4; i++) a[i] = i * i; وبعدها الجمع بيدي:",
     "opts": [
      "9",
      "14",
      "16",
      "6"
     ],
     "optsAr": [
      "٩",
      "١٤",
      "١٦",
      "٦"
     ],
     "a": 1,
     "why": "0 + 1 + 4 + 9 = 14.",
     "whyAr": "٠ + ١ + ٤ + ٩ = ١٤.",
     "sec": "arrays"
    },
    {
     "type": "mc",
     "q": "F(3) where F sums 1..n returns:",
     "qAr": "‏F(3) لما F بتجمع من ١ لـ n بترجّع:",
     "opts": [
      "3",
      "6",
      "9",
      "12"
     ],
     "optsAr": [
      "٣",
      "٦",
      "٩",
      "١٢"
     ],
     "a": 1,
     "why": "1 + 2 + 3 = 6.",
     "whyAr": "١ + ٢ + ٣ = ٦.",
     "sec": "methods"
    },
    {
     "type": "mc",
     "q": "F(3) + F(2) with that method prints:",
     "qAr": "‏F(3) + F(2) مع نفس الدالة بتطبع:",
     "opts": [
      "9",
      "12",
      "5",
      "6"
     ],
     "optsAr": [
      "٩",
      "١٢",
      "٥",
      "٦"
     ],
     "a": 0,
     "why": "6 + 3 = 9.",
     "whyAr": "٦ + ٣ = ٩.",
     "sec": "methods"
    },
    {
     "type": "mc",
     "q": "for(, ;) is:",
     "qAr": "‏for(, ;) هي:",
     "opts": [
      "valid",
      "invalid syntax",
      "infinite",
      "a while loop"
     ],
     "optsAr": [
      "صحيحة",
      "صياغة غير صالحة",
      "لا نهائية",
      "حلقة while"
     ],
     "a": 1,
     "why": "Missing parts with the wrong separators is invalid.",
     "whyAr": "أجزاء ناقصة بفواصل غلط تعتبر غير صالحة.",
     "sec": "recap"
    },
    {
     "type": "mc",
     "q": "for(;;) is:",
     "qAr": "‏for(;;) هي:",
     "opts": [
      "invalid",
      "valid and infinite",
      "valid and runs once",
      "a compile error"
     ],
     "optsAr": [
      "غير صالحة",
      "صحيحة ولا نهائية",
      "صحيحة وبتلف مرة",
      "خطأ في التجميع"
     ],
     "a": 1,
     "why": "It is legal and never stops without break.",
     "whyAr": "صحيحة ومابتقفش من غير break.",
     "sec": "recap"
    },
    {
     "type": "mc",
     "q": "Which prints 0 to 100 inclusive in decreasing order?",
     "qAr": "أنهي واحد بيطبع من ٠ لـ ١٠٠ تنازليًا وشامل؟",
     "opts": [
      "(int i = 0; i &lt;= 100; i++)",
      "(int i = 100; i >= 0; i--)",
      "(int i = 0; i &lt; 100; i--)",
      "(int i = 100; i &lt;= 0; i++)"
     ],
     "optsAr": [
      "(int i = 0; i &lt;= 100; i++)",
      "(int i = 100; i >= 0; i--)",
      "(int i = 0; i &lt; 100; i--)",
      "(int i = 100; i &lt;= 0; i++)"
     ],
     "a": 1,
     "why": "Start at 100, continue while >= 0, decrement.",
     "whyAr": "ابدأ من ١٠٠، كمّل طول ما >= ٠، وانقص.",
     "sec": "recap"
    },
    {
     "type": "mc",
     "q": "A byte counter that passes 255:",
     "qAr": "عداد byte بيعدّي ٢٥٥:",
     "opts": [
      "throws an exception",
      "wraps to 0",
      "stops",
      "becomes negative"
     ],
     "optsAr": [
      "بيرمي استثناء",
      "بيلف لصفر",
      "بيقف",
      "بيبقى سالب"
     ],
     "a": 1,
     "why": "Overflow wraps silently.",
     "whyAr": "التجاوز بيلف بهدوء.",
     "sec": "mistakes"
    }
   ]
  },
  {
   "n": 11,
   "id": "l11",
   "title": "تمارين محلولة",
   "en": "Worked Exercises · Exercise 6 on Methods",
   "kicker": "المحاضرة ١١ · CS101 · PROGRAMMING",
   "h1": "تمارين محلولة: شيت ٦ عن الدوال",
   "sub": "شكل الدالة، والجاهزة مقابل المعرّفة، وقائمة المعاملات، وكود Power، والستاك، والتحميل الزائد — بند بند مع السبب.",
   "sections": [
    {
     "id": "intro",
     "title": "المحاضرة دي شغالة إزاي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>How this lecture works <span class=\"g\">المحاضرة دي شغالة إزاي</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.1</span>\n  <span class=\"lead\">شيت ٦ سؤال سؤال.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This lecture works through the questions of Exercise 6 on methods, one topic at a time, with the reason for each answer. The sheet has 39 items; the ones that depend on a code snippet printed on the sheet are marked here, because the snippet is part of the paper and is not reproduced.</p>\n  </div>\n  <div class=\"ar\">المحاضرة دي بتمشي على أسئلة شيت ٦ عن الدوال، موضوع موضوع، مع سبب كل إجابة. الشيت فيه ٣٩ بند؛ والبنود اللي بتعتمد على كود مطبوع في الشيت متعلّمة هنا، لأن الكود جزء من الورقة ومش منسوخ.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The order follows the sheet: the method shape, built-in against user-defined, the parts of the header, parameters, the Power snippet, the stack, and overloading.</p>\n  </div>\n  <div class=\"ar\">الترتيب بيتبع الشيت: شكل الدالة، والجاهزة مقابل المعرّفة، وأجزاء الهيدر، والمعاملات، وكود Power، والستاك، والتحميل الزائد.</div>\n</div>"
    },
    {
     "id": "shape",
     "title": "شكل الدالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The shape of a method <span class=\"g\">شكل الدالة</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.2</span>\n  <span class=\"lead\">هيدر وتوقيع وجسم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A method is written as return type, name, parameter list in parentheses, then the body in braces. The header is the return type, the name and the parameters; the signature is the name and the parameter list; the body is the block inside the braces and it is not optional.</p>\n  </div>\n  <div class=\"ar\">الدالة بتتكتب: نوع الإرجاع، والاسم، وقائمة المعاملات بين أقواس، وبعدها الجسم بين أقواس معقوفة. والهيدر هو نوع الإرجاع والاسم والمعاملات؛ والتوقيع هو الاسم وقائمة المعاملات؛ والجسم هو البلوك جوه الأقواس ومش اختياري.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>&lt;Return Type&gt; &lt;Method Name&gt; (Parameter list) { body }</td><td class=\"mono\">True</td><td class=\"mono\">that is the right syntax</td></tr>\n    <tr><td>Method may not have curly braces</td><td class=\"mono\">False</td><td class=\"mono\">the body needs braces</td></tr>\n    <tr><td>Method header includes</td><td class=\"mono\">return type, name and parameters</td><td class=\"mono\">all of the mentioned</td></tr>\n    <tr><td>Enclosed between parentheses</td><td class=\"mono\">parameter list</td><td class=\"mono\">not the name or the type</td></tr>\n    <tr><td>Enclosed between braces</td><td class=\"mono\">method body</td><td class=\"mono\">the block</td></tr>\n    <tr><td>The parameter list is optional</td><td class=\"mono\">True</td><td class=\"mono\">a method may take none</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The return type is not limited to int: any type works, and void means no value at all. The keyword for a method that returns nothing is void.</p>\n  </div>\n  <div class=\"ar\">نوع الإرجاع مش محصور في int: أي نوع ينفع، و void معناها مفيش قيمة خالص. والكلمة المفتاحية للدالة اللي مابترجّعش حاجة هي void.</div>\n</div>"
    },
    {
     "id": "builtin",
     "title": "الجاهزة مقابل المعرّفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Built-in against user-defined <span class=\"g\">الجاهزة مقابل المعرّفة</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.3</span>\n  <span class=\"lead\">مين اللي بيعرّفها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Built-in methods come with the language and the framework, are part of the compiler package, and you use them without knowing how they work, only what they do. User-defined methods are written by the programmer.</p>\n  </div>\n  <div class=\"ar\">الدوال الجاهزة بتيجي مع اللغة والفريمورك، وهي جزء من حزمة المترجم، وبتستخدمها من غير ما تعرف جواها إزاي، بس بتعرف بتعمل إيه. أما الدوال المعرّفة فبيكتبها المبرمج.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>Built-in methods are declared by the user</td><td class=\"mono\">False</td><td class=\"mono\">they come with the framework</td></tr>\n    <tr><td>Math.Pow is a declaration statement that defines Pow</td><td class=\"mono\">False</td><td class=\"mono\">it is a call to a built-in method</td></tr>\n    <tr><td>Math.Max() is a</td><td class=\"mono\">built-in method</td><td class=\"mono\">part of the Math class</td></tr>\n    <tr><td>Built-in methods enable use without knowing how they work</td><td class=\"mono\">True</td><td class=\"mono\">that is the point of an abstraction</td></tr>\n    <tr><td>Part of the compiler package, used by calling</td><td class=\"mono\">built-in methods</td><td class=\"mono\">not user-defined</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Calling a method means invoking it; defining it means writing it. A method passes through calling and definition, and the definition is what the programmer writes.</p>\n  </div>\n  <div class=\"ar\">نداء الدالة معناه تشغيلها؛ وتعريفها معناه كتابتها. والدالة بتمر بمرحلتي نداء وتعريف، والتعريف هو اللي المبرمج بيكتبه.</div>\n</div>"
    },
    {
     "id": "params",
     "title": "المعاملات والقيم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Parameters and arguments <span class=\"g\">المعاملات والقيم</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.4</span>\n  <span class=\"lead\">الفاصلة هي الفاصل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The parameter list is the variables that receive data for processing, and each parameter is written as a data type followed by a variable name. More than one parameter is separated by a comma, never a colon or a semicolon.</p>\n  </div>\n  <div class=\"ar\">قائمة المعاملات هي المتغيرات اللي بتستقبل البيانات للمعالجة، وكل معامل بيتكتب نوع بيانات وبعده اسم متغير. وأكتر من معامل بيتفصلوا بفاصلة، مش نقطتين ولا فاصلة منقوطة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Note</th></tr>\n    <tr><td>It represents the variables that receive data</td><td class=\"mono\">parameter list</td><td class=\"mono\">-</td></tr>\n    <tr><td>Defined by a data type then a variable name</td><td class=\"mono\">parameter list</td><td class=\"mono\">int a</td></tr>\n    <tr><td>Separates two parameters</td><td class=\"mono\">comma</td><td class=\"mono\">not colon</td></tr>\n    <tr><td>x and y in a call</td><td class=\"mono\">arguments</td><td class=\"mono\">values passed at the call</td></tr>\n    <tr><td>Method signature includes</td><td class=\"mono\">name and input parameters</td><td class=\"mono\">not the body</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">int</span> Add(<span class=\"kw\">int</span> a, <span class=\"kw\">int</span> b) { <span class=\"kw\">return</span> a + b; }\n\nConsole.WriteLine(Add(2, 3));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>5</div>"
    },
    {
     "id": "power",
     "title": "قراءة كود Power",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Reading the Power snippet <span class=\"g\">قراءة كود Power</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.5</span>\n  <span class=\"lead\">العدد والنوع بيحسموا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The sheet shows a method named Power that takes two int parameters and returns int. A call must send exactly two int arguments, or the compiler stops.</p>\n  </div>\n  <div class=\"ar\">الشيت بيعرض دالة اسمها Power بتاخد معاملين int وبترجّع int. والنداء لازم يبعت قيمتين int بالظبط، وإلا المترجم بيوقف.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">int</span> Power(<span class=\"kw\">int</span> x, <span class=\"kw\">int</span> y)\n{\n    <span class=\"kw\">int</span> r = 1;\n    <span class=\"kw\">for</span> (<span class=\"kw\">int</span> i = 1; i &lt;= y; i++)\n        r = r * x;\n    <span class=\"kw\">return</span> r;\n}\n\nConsole.WriteLine(Power(2, 3));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>8</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Call</th><th>Result</th><th>Why</th></tr>\n    <tr><td>Power(2, 3)</td><td class=\"mono\">8</td><td class=\"mono\">two int arguments, correct count</td></tr>\n    <tr><td>Power(2, 3, 5)</td><td class=\"mono\">compile error</td><td class=\"mono\">three arguments for two parameters</td></tr>\n    <tr><td>Power(2.5, 3)</td><td class=\"mono\">compile error</td><td class=\"mono\">a double does not convert implicitly to int</td></tr>\n    <tr><td>Power(2, 3) with the return removed</td><td class=\"mono\">compile error</td><td class=\"mono\">an int method must return</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "stack",
     "title": "الستاك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The stack <span class=\"g\">الستاك</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.6</span>\n  <span class=\"lead\">كل نداء بياخد سجل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Each time a method runs, the system creates a memory record holding its variables. That area is the stack. When Main finishes, its record is gone and the stack is empty.</p>\n  </div>\n  <div class=\"ar\">كل مرة دالة تشتغل، النظام بيعمل سجل ذاكرة فيه متغيراتها. والمنطقة دي هي الستاك. ولما Main تخلص، سجلها بيروح والستاك بيبقى فاضي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>The area holding a method call record</td><td class=\"mono\">stack</td><td class=\"mono\">not the heap</td></tr>\n    <tr><td>When Main finishes, the stack will</td><td class=\"mono\">be empty</td><td class=\"mono\">every record has returned</td></tr>\n    <tr><td>Calling the method inside its own declaration</td><td class=\"mono\">recursion</td><td class=\"mono\">a method calling itself</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "overload",
     "title": "التحميل الزائد والنداء",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Overloading and the call <span class=\"g\">التحميل الزائد والنداء</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.7</span>\n  <span class=\"lead\">أنهي نسخة هتشتغل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Overloading defines several methods with the same name as long as their parameter lists differ. The compiler picks the version that matches the number and the types of the arguments.</p>\n  </div>\n  <div class=\"ar\">التحميل الزائد بيعرّف أكتر من دالة بنفس الاسم بشرط اختلاف قائمة المعاملات. والمترجم بيختار النسخة اللي تطابق عدد القيم وأنواعها.</div>\n</div>\n\n<div class=\"cb\"><pre><span class=\"kw\">static</span> <span class=\"kw\">int</span> Add(<span class=\"kw\">int</span> a, <span class=\"kw\">int</span> b) { <span class=\"kw\">return</span> a + b; }\n<span class=\"kw\">static</span> <span class=\"kw\">double</span> Add(<span class=\"kw\">double</span> a, <span class=\"kw\">double</span> b) { <span class=\"kw\">return</span> a + b; }\n\nConsole.WriteLine(Add(1, 2));\nConsole.WriteLine(Add(1.5, 2));</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>3\n3.5</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Call</th><th>Version</th><th>Why</th></tr>\n    <tr><td>Add(1, 2)</td><td class=\"mono\">the int version</td><td class=\"mono\">both arguments are int</td></tr>\n    <tr><td>Add(1.5, 2)</td><td class=\"mono\">the double version</td><td class=\"mono\">1.5 is double, 2 widens to double</td></tr>\n    <tr><td>Two methods with the same signature</td><td class=\"mono\">not allowed</td><td class=\"mono\">same name and same parameter types</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "الإجابات في نظرة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Answers at a glance <span class=\"g\">الإجابات في نظرة</span></h2>\n  <span class=\"en2\">Lecture 11 · 11.8</span>\n  <span class=\"lead\">مراجعة سريعة للشيت.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Note</th></tr>\n    <tr><td>return type method identifier (parameters) { }</td><td class=\"mono\">valid</td><td class=\"mono\">that is the shape</td></tr>\n    <tr><td>return type can be only int</td><td class=\"mono\">False</td><td class=\"mono\">any type, or void</td></tr>\n    <tr><td>keyword for returning nothing</td><td class=\"mono\">void</td><td class=\"mono\">not break or continue</td></tr>\n    <tr><td>method calling itself</td><td class=\"mono\">recursion</td><td class=\"mono\">definition inside the declaration</td></tr>\n    <tr><td>built-in methods declared by the user</td><td class=\"mono\">False</td><td class=\"mono\">framework-provided</td></tr>\n    <tr><td>Math.Max()</td><td class=\"mono\">built-in</td><td class=\"mono\">-</td></tr>\n    <tr><td>signature includes name and parameters</td><td class=\"mono\">True</td><td class=\"mono\">not the return type</td></tr>\n    <tr><td>header includes return type, name, parameters</td><td class=\"mono\">all of the mentioned</td><td class=\"mono\">-</td></tr>\n    <tr><td>method calling means</td><td class=\"mono\">invoking</td><td class=\"mono\">not defining</td></tr>\n    <tr><td>separator between parameters</td><td class=\"mono\">comma</td><td class=\"mono\">-</td></tr>\n    <tr><td>parameter list is optional</td><td class=\"mono\">True</td><td class=\"mono\">-</td></tr>\n    <tr><td>body enclosed between braces</td><td class=\"mono\">True</td><td class=\"mono\">body is required</td></tr>\n    <tr><td>method may not have curly braces</td><td class=\"mono\">False</td><td class=\"mono\">-</td></tr>\n    <tr><td>returning a value needs the keyword</td><td class=\"mono\">return</td><td class=\"mono\">-</td></tr>\n    <tr><td>executes the code in the method</td><td class=\"mono\">invoking/calling</td><td class=\"mono\">-</td></tr>\n    <tr><td>memory record area</td><td class=\"mono\">stack</td><td class=\"mono\">-</td></tr>\n    <tr><td>stack after Main finishes</td><td class=\"mono\">empty</td><td class=\"mono\">-</td></tr>\n    <tr><td>same name, different parameter lists</td><td class=\"mono\">overloading</td><td class=\"mono\">not overriding</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Items 24 to 31 and 38 to 39 of the sheet depend on code snippets printed on the paper itself. Those are not answered here, because the snippet is the question and guessing it would be inventing an answer.</p>\n  </div>\n  <div class=\"ar\">البنود ٢٤ لـ ٣١ و٣٨ لـ ٣٩ في الشيت بتعتمد على أكواد مطبوعة في الورقة نفسها. ودي مش متجاوب عليها هنا، لأن الكود هو السؤال والتخمين فيها يبقى اختراع إجابة.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The right syntax of a method is:",
     "qAr": "الصياغة الصح للدالة هي:",
     "opts": [
      "&lt;Return Type&gt; &lt;Method Name&gt; (Parameter list) { body }",
      "&lt;Method Name&gt; &lt;Return Type&gt; { body }",
      "&lt;Return Type&gt; { body } (Parameter list)",
      "&lt;Method Name&gt; (Parameter list) &lt;Return Type&gt;"
     ],
     "optsAr": [
      "&lt;Return Type&gt; &lt;Method Name&gt; (Parameter list) { body }",
      "&lt;Method Name&gt; &lt;Return Type&gt; { body }",
      "&lt;Return Type&gt; { body } (Parameter list)",
      "&lt;Method Name&gt; (Parameter list) &lt;Return Type&gt;"
     ],
     "a": 0,
     "why": "Type, name, parameters, body in that order.",
     "whyAr": "النوع والاسم والمعاملات والجسم بالترتيب ده.",
     "sec": "shape"
    },
    {
     "type": "mc",
     "q": "A method may be written without curly braces:",
     "qAr": "الدالة ينفع تتكتب من غير أقواس معقوفة:",
     "opts": [
      "true",
      "false, the body needs braces",
      "only if void",
      "only in Main"
     ],
     "optsAr": [
      "صح",
      "غلط، الجسم محتاج أقواس",
      "بس لو void",
      "بس في Main"
     ],
     "a": 1,
     "why": "The body is a block inside braces.",
     "whyAr": "الجسم بلوك جوه أقواس.",
     "sec": "shape"
    },
    {
     "type": "mc",
     "q": "The method header includes:",
     "qAr": "هيدر الدالة بيشمل:",
     "opts": [
      "the return type",
      "the method name",
      "the parameters",
      "all of the mentioned"
     ],
     "optsAr": [
      "نوع الإرجاع",
      "اسم الدالة",
      "المعاملات",
      "كل اللي ذُكر"
     ],
     "a": 3,
     "why": "Header = return type + name + parameters.",
     "whyAr": "الهيدر = نوع الإرجاع + الاسم + المعاملات.",
     "sec": "shape"
    },
    {
     "type": "mc",
     "q": "The method signature includes:",
     "qAr": "توقيع الدالة بيشمل:",
     "opts": [
      "the name only",
      "the name and the input parameters",
      "the body",
      "the return type and the body"
     ],
     "optsAr": [
      "الاسم بس",
      "الاسم والمعاملات",
      "الجسم",
      "نوع الإرجاع والجسم"
     ],
     "a": 1,
     "why": "Signature is name plus parameter list.",
     "whyAr": "التوقيع هو الاسم وقائمة المعاملات.",
     "sec": "shape"
    },
    {
     "type": "mc",
     "q": "The keyword for a method that returns nothing is:",
     "qAr": "الكلمة المفتاحية لدالة مابترجّعش حاجة:",
     "opts": [
      "void",
      "break",
      "continue",
      "empty"
     ],
     "optsAr": [
      "void",
      "break",
      "continue",
      "empty"
     ],
     "a": 0,
     "why": "void is the return type meaning no value.",
     "whyAr": "void نوع الإرجاع ومعناها لا قيمة.",
     "sec": "shape"
    },
    {
     "type": "mc",
     "q": "The return type of a method can be only int:",
     "qAr": "نوع إرجاع الدالة لازم يكون int بس:",
     "opts": [
      "true",
      "false, any type or void",
      "only int or void",
      "only double"
     ],
     "optsAr": [
      "صح",
      "غلط، أي نوع أو void",
      "int أو void بس",
      "double بس"
     ],
     "a": 1,
     "why": "Any type works.",
     "whyAr": "أي نوع ينفع.",
     "sec": "shape"
    },
    {
     "type": "mc",
     "q": "The parameter list is:",
     "qAr": "قائمة المعاملات:",
     "opts": [
      "required always",
      "optional, a method may have none",
      "always two",
      "written after the body"
     ],
     "optsAr": [
      "إجبارية دايمًا",
      "اختيارية، ممكن الدالة مالهاش معاملات",
      "اتنين دايمًا",
      "بتتكتب بعد الجسم"
     ],
     "a": 1,
     "why": "A method can take no parameters.",
     "whyAr": "الدالة ممكن تاخد صفر معاملات.",
     "sec": "params"
    },
    {
     "type": "mc",
     "q": "Two parameters are separated by:",
     "qAr": "المعاملين بيتفصلوا بـ:",
     "opts": [
      "a colon",
      "a comma",
      "a semicolon",
      "a dot"
     ],
     "optsAr": [
      "نقطتين",
      "فاصلة",
      "فاصلة منقوطة",
      "نقطة"
     ],
     "a": 1,
     "why": "The comma separates parameters.",
     "whyAr": "الفاصلة هي الفاصل.",
     "sec": "params"
    },
    {
     "type": "mc",
     "q": "The part enclosed between parentheses is:",
     "qAr": "الجزء اللي بين الأقواس هو:",
     "opts": [
      "the method name",
      "the parameter list",
      "the return type",
      "the body"
     ],
     "optsAr": [
      "اسم الدالة",
      "قائمة المعاملات",
      "نوع الإرجاع",
      "الجسم"
     ],
     "a": 1,
     "why": "Parentheses hold the parameters.",
     "whyAr": "الأقواس فيها المعاملات.",
     "sec": "params"
    },
    {
     "type": "mc",
     "q": "The part enclosed between braces is:",
     "qAr": "الجزء اللي بين الأقواس المعقوفة هو:",
     "opts": [
      "the parameter list",
      "the method body",
      "the signature",
      "the header"
     ],
     "optsAr": [
      "قائمة المعاملات",
      "جسم الدالة",
      "التوقيع",
      "الهيدر"
     ],
     "a": 1,
     "why": "Braces hold the body.",
     "whyAr": "الأقواس المعقوفة فيها الجسم.",
     "sec": "params"
    },
    {
     "type": "mc",
     "q": "Built-in methods are declared by the user:",
     "qAr": "الدوال الجاهزة بيعرّفها المستخدم:",
     "opts": [
      "true",
      "false, they come with the framework",
      "only in C#",
      "only in Main"
     ],
     "optsAr": [
      "صح",
      "غلط، بتيجي مع الفريمورك",
      "بس في C#",
      "بس في Main"
     ],
     "a": 1,
     "why": "They are part of the language and framework.",
     "whyAr": "هي جزء من اللغة والفريمورك.",
     "sec": "builtin"
    },
    {
     "type": "mc",
     "q": "Math.Max() is a:",
     "qAr": "‏Math.Max() هي:",
     "opts": [
      "built-in method",
      "user-defined method",
      "a variable",
      "a class"
     ],
     "optsAr": [
      "دالة جاهزة",
      "دالة معرّفة",
      "متغير",
      "كلاس"
     ],
     "a": 0,
     "why": "It belongs to the Math class in the framework.",
     "whyAr": "تبع كلاس Math في الفريمورك.",
     "sec": "builtin"
    },
    {
     "type": "mc",
     "q": "Using built-in methods requires knowing:",
     "qAr": "استخدام الدوال الجاهزة محتاج تعرف:",
     "opts": [
      "how they work internally",
      "what they do",
      "their source code",
      "their file name"
     ],
     "optsAr": [
      "بتشتغل جواها إزاي",
      "بتعمل إيه",
      "الكود المصدري",
      "اسم الملف"
     ],
     "a": 1,
     "why": "You only need what they do.",
     "whyAr": "محتاج بس تعرف بتعمل إيه.",
     "sec": "builtin"
    },
    {
     "type": "mc",
     "q": "Calling a method means:",
     "qAr": "نداء الدالة معناه:",
     "opts": [
      "invoking it",
      "defining it",
      "writing it",
      "deleting it"
     ],
     "optsAr": [
      "تشغيلها",
      "تعريفها",
      "كتابتها",
      "حذفها"
     ],
     "a": 0,
     "why": "Calling is invoking; the definition is the written code.",
     "whyAr": "النداء تشغيل؛ والتعريف هو الكود المكتوب.",
     "sec": "builtin"
    },
    {
     "type": "mc",
     "q": "Calling a method inside its own declaration is called:",
     "qAr": "نداء الدالة جوه تعريفها اسمه:",
     "opts": [
      "recursion",
      "nesting",
      "overloading",
      "overriding"
     ],
     "optsAr": [
      "recursion",
      "nesting",
      "overloading",
      "overriding"
     ],
     "a": 0,
     "why": "A method calling itself is recursion.",
     "whyAr": "الدالة اللي بتنادي نفسها هي recursion.",
     "sec": "stack"
    },
    {
     "type": "mc",
     "q": "The memory record created for each method call is in the:",
     "qAr": "سجل الذاكرة اللي بيتعمل لكل نداء بيكون في:",
     "opts": [
      "stack",
      "heap",
      "disk",
      "cache"
     ],
     "optsAr": [
      "الستاك",
      "الهيب",
      "القرص",
      "الكاش"
     ],
     "a": 0,
     "why": "Each call gets a stack record.",
     "whyAr": "كل نداء بياخد سجل في الستاك.",
     "sec": "stack"
    },
    {
     "type": "mc",
     "q": "When Main finishes, the stack will:",
     "qAr": "لما Main تخلص، الستاك:",
     "opts": [
      "hold Main's variables",
      "hold references to other methods",
      "be empty",
      "grow"
     ],
     "optsAr": [
      "هيشيل متغيرات Main",
      "هيشيل مراجع لدوال تانية",
      "يبقى فاضي",
      "يكبر"
     ],
     "a": 2,
     "why": "Every record has returned.",
     "whyAr": "كل السجلات رجعت.",
     "sec": "stack"
    },
    {
     "type": "mc",
     "q": "Defining several methods with the same name and different parameter lists is:",
     "qAr": "تعريف أكتر من دالة بنفس الاسم بقوائم معاملات مختلفة اسمه:",
     "opts": [
      "overriding",
      "overloading",
      "invoking",
      "recursion"
     ],
     "optsAr": [
      "overriding",
      "overloading",
      "invoking",
      "recursion"
     ],
     "a": 1,
     "why": "Same name, different parameters is overloading.",
     "whyAr": "نفس الاسم بمعاملات مختلفة هو overloading.",
     "sec": "overload"
    },
    {
     "type": "mc",
     "q": "With int and double versions of Add, Add(1, 2) calls:",
     "qAr": "مع نسخة int ونسخة double من Add، الـ Add(1, 2) بتنادي:",
     "opts": [
      "the int version",
      "the double version",
      "both",
      "neither"
     ],
     "optsAr": [
      "نسخة int",
      "نسخة double",
      "الاتنين",
      "ولا واحدة"
     ],
     "a": 0,
     "why": "Both arguments are int.",
     "whyAr": "القيمتين int.",
     "sec": "overload"
    },
    {
     "type": "mc",
     "q": "With the same versions, Add(1.5, 2) calls:",
     "qAr": "مع نفس النسختين، ‏Add(1.5, 2) بتنادي:",
     "opts": [
      "the int version",
      "the double version",
      "both",
      "neither"
     ],
     "optsAr": [
      "نسخة int",
      "نسخة double",
      "الاتنين",
      "ولا واحدة"
     ],
     "a": 1,
     "why": "1.5 is double and 2 widens to double.",
     "whyAr": "١.٥ double و٢ بيتوسّع لـ double.",
     "sec": "overload"
    },
    {
     "type": "mc",
     "q": "Power(2, 3, 5) with a two-parameter Power:",
     "qAr": "‏Power(2, 3, 5) مع دالة Power بمعاملين:",
     "opts": [
      "returns 8",
      "returns 25",
      "is a compile error",
      "returns 35"
     ],
     "optsAr": [
      "بترجّع ٨",
      "بترجّع ٢٥",
      "خطأ في التجميع",
      "بترجّع ٣٥"
     ],
     "a": 2,
     "why": "The argument count must match.",
     "whyAr": "عدد القيم لازم يطابق.",
     "sec": "power"
    },
    {
     "type": "mc",
     "q": "Power(2.5, 3) with int parameters:",
     "qAr": "‏Power(2.5, 3) مع معاملات int:",
     "opts": [
      "returns 8",
      "returns 15.6",
      "is a compile error",
      "returns 25"
     ],
     "optsAr": [
      "بترجّع ٨",
      "بترجّع ١٥.٦",
      "خطأ في التجميع",
      "بترجّع ٢٥"
     ],
     "a": 2,
     "why": "A double does not convert implicitly to int.",
     "whyAr": "الـ double مابيتحولش ضمنيًا لـ int.",
     "sec": "power"
    },
    {
     "type": "mc",
     "q": "A method returning a value needs inside its body:",
     "qAr": "الدالة اللي بترجّع قيمة محتاجة جوه جسمها:",
     "opts": [
      "break",
      "continue",
      "return",
      "void"
     ],
     "optsAr": [
      "break",
      "continue",
      "return",
      "void"
     ],
     "a": 2,
     "why": "return sends the value back.",
     "whyAr": "الـ return بترجّع القيمة.",
     "sec": "power"
    }
   ]
  },
  {
   "n": 12,
   "id": "l12",
   "title": "بنك الامتحانات",
   "en": "Exam Bank · Questions for Chapters 1-5",
   "kicker": "المحاضرة ١٢ · CS101 · PROGRAMMING",
   "h1": "بنك الامتحانات: أسئلة الفصول ١–٥",
   "sub": "من أنهي ورقة، وأسئلة كل فصل بإجاباتها وأسبابها، وإزاي تجاوب البنك. الورقة الوحيدة اللي نصها اتقرأ هي أسئلة الفصول ١–٥.",
   "sections": [
    {
     "id": "papers",
     "title": "البنك ده مبني على أنهي أوراق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Which papers this bank comes from <span class=\"g\">البنك ده مبني على أنهي أوراق</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.1</span>\n  <span class=\"lead\">الورقة اللي اتقرأت واللي لأ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This lecture is built only from the parts of the past papers whose text reads cleanly. One file is used: <b>Questions for Chapters 1–5 (MCQs)</b>, which contains the questions and the answers. Every question below comes from it, and the answer shown is the one printed in that file.</p>\n  </div>\n  <div class=\"ar\">المحاضرة دي مبنية بس على الأجزاء اللي نصها مقروء من أوراق الامتحانات. فيه ملف واحد مستخدم: <b>Questions for Chapters 1–5 (MCQs)</b>، وفيه الأسئلة والإجابات. وكل سؤال تحت جاي منه، والإجابة المعروضة هي المكتوبة في الملف.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These papers are in the bundle but their text did not read cleanly, so nothing here is taken from them: the 2022 programming exam, whose scan came out as garbled fragments with the code segments unreadable. They are listed so nothing is silently dropped.</p>\n  </div>\n  <div class=\"ar\">الأوراق دي موجودة في الملف لكن نصها مطلعش مقروء، فمفيش حاجة هنا مأخوذة منها: امتحان البرمجة ٢٠٢٢، اللي سكانه طلع شذرات مشوّشة وأكواده غير مقروءة. ومكتوبة هنا عشان مفيش حاجة تختفي من غير ما تتقال.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Paper</th><th>State</th><th>Used here?</th></tr>\n    <tr><td>Questions_Ch1-5</td><td class=\"mono\">read cleanly</td><td class=\"mono\">used: all questions below</td></tr>\n    <tr><td>prog exam 2022</td><td class=\"mono\">garbled scan</td><td class=\"mono\">not used</td></tr>\n    <tr><td>answer final 2020</td><td class=\"mono\">no text in the bundle</td><td class=\"mono\">not used</td></tr>\n    <tr><td>prog exam 2022-1</td><td class=\"mono\">no text in the bundle</td><td class=\"mono\">not used</td></tr>\n    <tr><td>program final 2023-2024</td><td class=\"mono\">no text in the bundle</td><td class=\"mono\">not used</td></tr>\n    <tr><td>midterm (scan)</td><td class=\"mono\">no text in the bundle</td><td class=\"mono\">not used</td></tr>\n    <tr><td>Training quizzes</td><td class=\"mono\">empty file</td><td class=\"mono\">not used</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two of those entries are answers keys with no questions attached, and three are scans the text extraction could not read. Nothing was guessed to fill them.</p>\n  </div>\n  <div class=\"ar\">اتنين من دول مفاتيح إجابات من غير أسئلة، وتلاتة سكانات استخراج النص ماقراهاش. ومفيش حاجة اتخمّنت عشان تملأهم.</div>\n</div>"
    },
    {
     "id": "ch1",
     "title": "الفصل الأول: المقدمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Chapter 1: introduction <span class=\"g\">الفصل الأول: المقدمة</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.2</span>\n  <span class=\"lead\">لغات البرمجة ومراحل التحليل.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Statement</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>There are many programming languages, each with its own purpose, strengths and weaknesses.</td><td class=\"mono\">True</td><td class=\"mono\">each language is built for a job</td></tr>\n    <tr><td>Assembly languages are directly understandable by machines.</td><td class=\"mono\">False</td><td class=\"mono\">machine code is; assembly is symbolic</td></tr>\n    <tr><td>Identifying system inputs and outputs is performed in the design phase.</td><td class=\"mono\">False</td><td class=\"mono\">that is analysis</td></tr>\n    <tr><td>High level languages use short, meaningful words for their statements.</td><td class=\"mono\">High level</td><td class=\"mono\">that is what makes them readable</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The pattern in chapter 1 items is a phase name swapped for another. Learn the six phases as a sequence and the answers follow: requirements specification, analysis, design, implementation, testing, deployment.</p>\n  </div>\n  <div class=\"ar\">النمط في أسئلة الفصل الأول إن اسم مرحلة بيتحط مكان مرحلة. احفظ المراحل كسلسلة والإجابات هتتبع: تحديد المتطلبات، والتحليل، والتصميم، والتنفيذ، والاختبار، والنشر.</div>\n</div>"
    },
    {
     "id": "ch2",
     "title": "الفصل الثاني: الأنواع والكلمات والثوابت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Chapter 2: types, keywords, constants <span class=\"g\">الفصل الثاني: الأنواع والكلمات والثوابت</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.3</span>\n  <span class=\"lead\">أحجام الأنواع والكلمات المحجوزة.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>int represents an unsigned integral type.</td><td class=\"mono\">False</td><td class=\"mono\">int is signed</td></tr>\n    <tr><td>How many bytes does long store in C#.net?</td><td class=\"mono\">8</td><td class=\"mono\">int 4, long 8</td></tr>\n    <tr><td>Which is not an integer type?</td><td class=\"mono\">float</td><td class=\"mono\">float is floating point</td></tr>\n    <tr><td>The way to assign 3.14 so it cannot be modified</td><td class=\"mono\">const float pi = 3.14;</td><td class=\"mono\">const must be initialized in place</td></tr>\n    <tr><td>Which is NOT a reserved keyword?</td><td class=\"mono\">sum</td><td class=\"mono\">class, namespace and int are keywords</td></tr>\n    <tr><td>A constant is defined and initialized in two different statements.</td><td class=\"mono\">False</td><td class=\"mono\">one statement only</td></tr>\n    <tr><td>Illegal variable name</td><td class=\"mono\">2y_x4</td><td class=\"mono\">a name cannot start with a digit</td></tr>\n    <tr><td>A programmer-given name for a variable</td><td class=\"mono\">identifier</td><td class=\"mono\">not a keyword</td></tr>\n    <tr><td>The one that must be defined and initialized in the same statement</td><td class=\"mono\">constant</td><td class=\"mono\">that is const</td></tr>\n    <tr><td>WriteLine(\"value of x=\" + x) gives the same output as Write(\"\\n value of x={0}\", x)</td><td class=\"mono\">False</td><td class=\"mono\">the new line lands in a different place</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The constant rules are the two that get asked most: const is initialized where it is declared, and it cannot be assigned later.</p>\n  </div>\n  <div class=\"ar\">قواعد الثوابت هي أكتر حاجة بتتسأل: الـ const بيتعمله تهيئة في نفس مكان التصريح، ومينفعش يتسند بعدها.</div>\n</div>"
    },
    {
     "id": "ch3",
     "title": "الفصل الثالث: التحويل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Chapter 3: conversion <span class=\"g\">الفصل الثالث: التحويل</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.4</span>\n  <span class=\"lead\">التضييق محتاج cast.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Statement</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>long x = 2; int y; y = x; is a valid conversion</td><td class=\"mono\">False</td><td class=\"mono\">long to int narrows, needs a cast</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">long</span> x = 2;\n<span class=\"kw\">int</span> y;\ny = (<span class=\"kw\">int</span>)x;   <span class=\"cm\">// this compiles</span></pre></div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Implicit conversion widens only. Anything that narrows needs the cast written by hand, and that is the whole chapter 3 rule.</p>\n  </div>\n  <div class=\"ar\">التحويل الضمني بيوسّع بس. وأي تضييق محتاج cast مكتوب بالإيد، ودي كل قاعدة الفصل التالت.</div>\n</div>"
    },
    {
     "id": "ch4a",
     "title": "الفصل الرابع: المعاملات والأولوية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Chapter 4: operators and precedence <span class=\"g\">الفصل الرابع: المعاملات والأولوية</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.5</span>\n  <span class=\"lead\">أحادي وثنائي، والأولوية.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>Some arithmetic operators are binary while others are unary (y++/y--).</td><td class=\"mono\">True</td><td class=\"mono\">++ is unary, + is binary</td></tr>\n    <tr><td>int x=7, n=4, m=2; int z = x++ >> 2 + n / m; z equals 3</td><td class=\"mono\">False</td><td class=\"mono\">x++ gives 7, 2 + 4/2 = 4, 7 >> 4 = 0</td></tr>\n    <tr><td>x = x - 1 and n = x * 2 is equivalent to</td><td class=\"mono\">n = --x * 2</td><td class=\"mono\">the decrement must happen first</td></tr>\n    <tr><td>The operator that produces true only when both operands are true</td><td class=\"mono\">Logical AND</td><td class=\"mono\">&&</td></tr>\n    <tr><td>The operator that produces 1 only when both bits are 1</td><td class=\"mono\">Bitwise AND</td><td class=\"mono\">&</td></tr>\n    <tr><td>Binary operators that study the relationship between two expressions</td><td class=\"mono\">relational</td><td class=\"mono\">>, &lt;, >=, &lt;=</td></tr>\n    <tr><td>The operator with lower precedence than ?:</td><td class=\"mono\">Assignment</td><td class=\"mono\">assignment is the lowest</td></tr>\n    <tr><td>Conditional assignment is a binary operator equivalent to if-else</td><td class=\"mono\">False</td><td class=\"mono\">?: is ternary</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"cb\"><pre><span class=\"kw\">int</span> x = 7, n = 4, m = 2;\n<span class=\"kw\">int</span> z = x++ &gt;&gt; 2 + n / m;\nConsole.WriteLine(z);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>0</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>Value</th><th>Note</th></tr>\n    <tr><td>x++</td><td class=\"mono\">7, then x becomes 8</td><td class=\"mono\">postfix returns the old value</td></tr>\n    <tr><td>n / m</td><td class=\"mono\">2</td><td class=\"mono\">4 / 2</td></tr>\n    <tr><td>2 + n / m</td><td class=\"mono\">4</td><td class=\"mono\">division before addition</td></tr>\n    <tr><td>7 >> 4</td><td class=\"mono\">0</td><td class=\"mono\">shifting a small number right past its bits</td></tr>\n    <tr><td>z</td><td class=\"mono\">0</td><td class=\"mono\">not 3, so the statement is false</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "ch4b",
     "title": "الفصل الرابع: سؤال الحساب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Chapter 4: the evaluation question <span class=\"g\">الفصل الرابع: سؤال الحساب</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.6</span>\n  <span class=\"lead\">اتنين بيحسبوا غلط.</span>\n</div>\n<div class=\"cb\"><pre><span class=\"kw\">int</span> i, j;\nj = 3;\ni = 4 + (2 * j) / (j - 1);\nConsole.WriteLine(i);</pre></div>\n\n<div class=\"outp\"><span class=\"lb\">Expected output</span>7</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>Value</th><th>Note</th></tr>\n    <tr><td>2 * j</td><td class=\"mono\">6</td><td class=\"mono\">j is 3</td></tr>\n    <tr><td>j - 1</td><td class=\"mono\">2</td><td class=\"mono\">inside its own parentheses</td></tr>\n    <tr><td>6 / 2</td><td class=\"mono\">3</td><td class=\"mono\">integer division</td></tr>\n    <tr><td>4 + 3</td><td class=\"mono\">7</td><td class=\"mono\">final value of i</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two mistakes here are dividing the wrong pair and forgetting the parentheses. Write the expression in steps, one operator at a time, exactly as the tracing lecture says.</p>\n  </div>\n  <div class=\"ar\">الغلطتين هنا هما القسمة على الطرف الغلط ونسيان الأقواس. اكتب التعبير على خطوات، معامل واحد في كل خطوة، زي ما محاضرة التتبّع قالت.</div>\n</div>"
    },
    {
     "id": "ch5",
     "title": "الفصل الخامس: التفريع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Chapter 5: branching <span class=\"g\">الفصل الخامس: التفريع</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.7</span>\n  <span class=\"lead\">قيمة واحدة، اختيارات كتير.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>The statement that uses one expression for multiple choices is the ---</td><td class=\"mono\">switch</td><td class=\"mono\">not if, not do-while</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is the one item the sheet prints for chapter 5, and it is the same rule as the branching lecture: ranges go to the ladder, one value against many fixed cases goes to switch.</p>\n  </div>\n  <div class=\"ar\">ده البند الوحيد المطبوع للفصل الخامس، وهو نفس قاعدة محاضرة التفريع: المديات للسلم، وقيمة واحدة مقابل حالات ثابتة كتير للـ switch.</div>\n</div>"
    },
    {
     "id": "general",
     "title": "أسئلة عامة: الفريمورك والمراحل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>General questions: the framework and the phases <span class=\"g\">أسئلة عامة: الفريمورك والمراحل</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.8</span>\n  <span class=\"lead\">كل مرحلة بتعمل إيه.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Answer</th><th>Why</th></tr>\n    <tr><td>The most important component in .net that manages and executes .net applications</td><td class=\"mono\">.net framework</td><td class=\"mono\">-</td></tr>\n    <tr><td>Provides the management and execution of .Net based applications</td><td class=\"mono\">.Net Framework</td><td class=\"mono\">the CLR lives inside it</td></tr>\n    <tr><td>Seeks to understand the problem domain and document the required functions</td><td class=\"mono\">Software Analysis</td><td class=\"mono\">analysis, not design</td></tr>\n    <tr><td>Seeks to identify system inputs and outputs</td><td class=\"mono\">Software Analysis</td><td class=\"mono\">still analysis</td></tr>\n    <tr><td>Seeks to draw an algorithm and flowchart</td><td class=\"mono\">Software Design</td><td class=\"mono\">design produces the algorithm</td></tr>\n    <tr><td>Translating the algorithm into source code</td><td class=\"mono\">Implementation</td><td class=\"mono\">writing the code</td></tr>\n    <tr><td>Ensures the code produces the required functions and is free from errors</td><td class=\"mono\">Testing</td><td class=\"mono\">testing</td></tr>\n    <tr><td>Installing the software at the customer side</td><td class=\"mono\">Deployment</td><td class=\"mono\">deployment</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice how the phase questions repeat with the same four options: requirements specification, analysis, design, implementation. Matching the verb in the question to the phase is the whole trick.</p>\n  </div>\n  <div class=\"ar\">لاحظ إن أسئلة المراحل بتتكرر بنفس الأربع اختيارات: المتطلبات، والتحليل، والتصميم، والتنفيذ. ومطابقة الفعل في السؤال بالمرحلة هي كل الحيلة.</div>\n</div>"
    },
    {
     "id": "strategy",
     "title": "إزاي تجاوب البنك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>How to answer the bank <span class=\"g\">إزاي تجاوب البنك</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.9</span>\n  <span class=\"lead\">خمس حركات قبل ما تختار.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>If you see</th><th>Do this</th><th>Because</th></tr>\n    <tr><td>a phase name in the question</td><td class=\"mono\">check the verb: identify, draw, translate, install</td><td class=\"mono\">analysis vs design vs implementation</td></tr>\n    <tr><td>an arithmetic expression</td><td class=\"mono\">substitute the values and go one operator at a time</td><td class=\"mono\">precedence and associativity</td></tr>\n    <tr><td>a postfix or prefix operator</td><td class=\"mono\">decide the value before anything else</td><td class=\"mono\">x++ returns the old value</td></tr>\n    <tr><td>a constant question</td><td class=\"mono\">one statement, initialized in place</td><td class=\"mono\">const rules</td></tr>\n    <tr><td>one value, many fixed choices</td><td class=\"mono\">switch, not a ladder</td><td class=\"mono\">the chapter 5 rule</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The bank has no code segments with line numbers, because the paper that had them did not read cleanly. If a question in the real exam shows a code segment, trace it with the table method from lecture 10.</p>\n  </div>\n  <div class=\"ar\">البنك مافيهوش أكواد بأرقام سطور، لأن الورقة اللي كان فيها مش مقروءة. ولو سؤال في الامتحان الحقيقي فيه كود، تتبّعه بجدول محاضرة ١٠.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة البنك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Recap of the bank <span class=\"g\">مراجعة البنك</span></h2>\n  <span class=\"en2\">Lecture 12 · 12.10</span>\n  <span class=\"lead\">اللي بيتكرر في الورقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The bank repeats five ideas: the software phases, the type sizes and the const rules, the narrowing conversion rule, the operator precedence rules, and switch for one value against many fixed cases. Master those five and the printed items are answered.</p>\n  </div>\n  <div class=\"ar\">البنك بيكرر خمس أفكار: مراحل البرمجيات، وأحجام الأنواع وقواعد الـ const، وقاعدة التحويل المضيّق، وقواعد أولوية المعاملات، والـ switch لقيمة واحدة مقابل حالات ثابتة كتير. أتقن الخمسة دي والبنود المطبوعة تتجاوب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question</th><th>Answer</th><th>Note</th></tr>\n    <tr><td>how many bytes long</td><td class=\"mono\">8</td><td class=\"mono\">int 4, short 2, char 2</td></tr>\n    <tr><td>illegal variable name</td><td class=\"mono\">starts with a digit</td><td class=\"mono\">2y_x4</td></tr>\n    <tr><td>narrowing conversion</td><td class=\"mono\">needs a cast</td><td class=\"mono\">long to int</td></tr>\n    <tr><td>lower precedence than ?:</td><td class=\"mono\">assignment</td><td class=\"mono\">assignment is lowest</td></tr>\n    <tr><td>one expression, many choices</td><td class=\"mono\">switch</td><td class=\"mono\">chapter 5</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Assembly languages are directly understandable by machines.",
     "qAr": "لغات التجميع (assembly) مفهومة للآلة مباشرة.",
     "opts": [
      "True",
      "False",
      "only on Windows",
      "only in C#"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "على ويندوز بس",
      "في C# بس"
     ],
     "a": 1,
     "why": "Machine code is understood directly; assembly is symbolic.",
     "whyAr": "كود الآلة هو المفهوم مباشرة؛ والـ assembly رمزي.",
     "sec": "ch1"
    },
    {
     "type": "mc",
     "q": "Identifying system inputs and outputs happens in the design phase.",
     "qAr": "تحديد مدخلات ومخرجات النظام بيحصل في مرحلة التصميم.",
     "opts": [
      "True",
      "False",
      "in testing",
      "in deployment"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "في الاختبار",
      "في النشر"
     ],
     "a": 1,
     "why": "That is analysis; design draws the algorithm and flowchart.",
     "whyAr": "ده تحليل؛ والتصميم بيرسم الخوارزمية والفلوشارت.",
     "sec": "ch1"
    },
    {
     "type": "mc",
     "q": "High level languages use short meaningful words for their statements.",
     "qAr": "اللغات عالية المستوى بتستخدم كلمات قصيرة معبّرة في جملها.",
     "opts": [
      "High level",
      "Intermediate level",
      "Low level",
      "Other"
     ],
     "optsAr": [
      "عالية المستوى",
      "متوسطة",
      "منخفضة",
      "غير ذلك"
     ],
     "a": 0,
     "why": "Readability is what makes them high level.",
     "whyAr": "الوضوح هو اللي بيخليها عالية المستوى.",
     "sec": "ch1"
    },
    {
     "type": "mc",
     "q": "int represents an unsigned integral type.",
     "qAr": "الـ int نوع صحيح بدون إشارة.",
     "opts": [
      "True",
      "False",
      "only in .net",
      "only for small values"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "في .net بس",
      "للقيم الصغيرة بس"
     ],
     "a": 1,
     "why": "int is signed; byte and uint are unsigned.",
     "whyAr": "الـ int بإشارة؛ والـ byte و uint بدون إشارة.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "How many bytes does long store in C#.net?",
     "qAr": "الـ long بياخد كام بايت في C#.net؟",
     "opts": [
      "8",
      "4",
      "2",
      "1"
     ],
     "optsAr": [
      "٨",
      "٤",
      "٢",
      "١"
     ],
     "a": 0,
     "why": "int is 4, long is 8.",
     "whyAr": "الـ int أربعة والـ long تمانية.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "Which is not an integer type?",
     "qAr": "أنهي نوع مش صحيح؟",
     "opts": [
      "short",
      "long",
      "float",
      "Int16"
     ],
     "optsAr": [
      "short",
      "long",
      "float",
      "Int16"
     ],
     "a": 2,
     "why": "float is floating point.",
     "whyAr": "الـ float نوع عشري.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "Assign 3.14 so it cannot be modified:",
     "qAr": "إسناد ٣.١٤ بحيث ميتغيّرش:",
     "opts": [
      "float pi = 3.14;",
      "const float pi = 3.14;",
      "const float pi; pi = 3.14;",
      "pi = 3.14;"
     ],
     "optsAr": [
      "float pi = 3.14;",
      "const float pi = 3.14;",
      "const float pi; pi = 3.14;",
      "pi = 3.14;"
     ],
     "a": 1,
     "why": "const is initialized where it is declared.",
     "whyAr": "الـ const بيتعمله تهيئة في نفس مكان التصريح.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "Which is NOT a reserved keyword in C#?",
     "qAr": "أنهي واحد مش كلمة محجوزة في C#؟",
     "opts": [
      "class",
      "namespace",
      "int",
      "sum"
     ],
     "optsAr": [
      "class",
      "namespace",
      "int",
      "sum"
     ],
     "a": 3,
     "why": "sum is an identifier the programmer chooses.",
     "whyAr": "sum اسم بيختاره المبرمج.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "A constant is defined and initialized in two different statements.",
     "qAr": "الثابت بيتعرّف ويتهيّأ في جملتين مختلفتين.",
     "opts": [
      "True",
      "False",
      "only for int",
      "only inside a class"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "للـ int بس",
      "جوه كلاس بس"
     ],
     "a": 1,
     "why": "It must be one statement.",
     "whyAr": "لازم جملة واحدة.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "Which is an illegal variable name?",
     "qAr": "أنهي اسم متغير غير قانوني؟",
     "opts": [
      "_y2x4",
      "y2_x4",
      "2y_x4",
      "_24xy"
     ],
     "optsAr": [
      "_y2x4",
      "y2_x4",
      "2y_x4",
      "_24xy"
     ],
     "a": 2,
     "why": "A name cannot start with a digit.",
     "whyAr": "الاسم مابيبدأش برقم.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "A programmer-given name for a variable is called:",
     "qAr": "الاسم اللي بيختاره المبرمج للمتغير اسمه:",
     "opts": [
      "keyword",
      "identifier",
      "namespace",
      "operator"
     ],
     "optsAr": [
      "keyword",
      "identifier",
      "namespace",
      "operator"
     ],
     "a": 1,
     "why": "It is an identifier.",
     "whyAr": "ده identifier.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "WriteLine(\"value of x=\" + x) produces the same output as Write(\"\\n value of x={0}\", x).",
     "qAr": "‏WriteLine(\"value of x=\" + x) بيدي نفس ناتج Write(\"\\n value of x={0}\", x).",
     "opts": [
      "True",
      "False",
      "only for strings",
      "only for int"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "للنصوص بس",
      "للـ int بس"
     ],
     "a": 1,
     "why": "The new line lands in a different place.",
     "whyAr": "السطر الجديد بيقع في مكان مختلف.",
     "sec": "ch2"
    },
    {
     "type": "mc",
     "q": "long x = 2; int y; y = x; is a valid conversion.",
     "qAr": "‏long x = 2; int y; y = x; تحويل صالح.",
     "opts": [
      "True",
      "False",
      "only with const",
      "only in a method"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "مع const بس",
      "جوه دالة بس"
     ],
     "a": 1,
     "why": "long to int narrows and needs a cast.",
     "whyAr": "من long لـ int تضييق ومحتاج cast.",
     "sec": "ch3"
    },
    {
     "type": "mc",
     "q": "Some arithmetic operators are binary while others are unary.",
     "qAr": "فيه معاملات حسابية ثنائية وفيه أحادية.",
     "opts": [
      "True",
      "False",
      "all are binary",
      "all are unary"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "كلها ثنائية",
      "كلها أحادية"
     ],
     "a": 0,
     "why": "y++ is unary, + is binary.",
     "whyAr": "‏y++ أحادي، و + ثنائي.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "int x=7, n=4, m=2; int z = x++ >> 2 + n / m; z equals 3.",
     "qAr": "‏int x=7, n=4, m=2; int z = x++ >> 2 + n / m; الـ z بيساوي ٣.",
     "opts": [
      "True",
      "False",
      "z equals 7",
      "it is a compile error"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "الـ z بيساوي ٧",
      "خطأ في التجميع"
     ],
     "a": 1,
     "why": "x++ gives 7, 2 + 2 = 4, and 7 >> 4 = 0.",
     "whyAr": "‏x++ بتدي ٧، و٢ + ٢ = ٤، و٧ >> ٤ = ٠.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "x = x - 1 then n = x * 2 is equivalent to:",
     "qAr": "‏x = x - 1 وبعدها n = x * 2 تكافئ:",
     "opts": [
      "n = --x * 2",
      "n = x-- * 2",
      "n = x - 1 * 2",
      "n = x * 2 - 1"
     ],
     "optsAr": [
      "n = --x * 2",
      "n = x-- * 2",
      "n = x - 1 * 2",
      "n = x * 2 - 1"
     ],
     "a": 0,
     "why": "The decrement must happen before the multiplication.",
     "whyAr": "النقص لازم يحصل قبل الضرب.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "The operator that produces true only when both operands are true is:",
     "qAr": "المعامل اللي بيطلع true بس لما الطرفين true هو:",
     "opts": [
      "logical OR",
      "Logical AND",
      "Shift Right",
      "Other"
     ],
     "optsAr": [
      "logical OR",
      "Logical AND",
      "Shift Right",
      "غير ذلك"
     ],
     "a": 1,
     "why": "&& needs both sides true.",
     "whyAr": "الـ && محتاج الطرفين true.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "The operator that produces 1 only when both bits are 1 is:",
     "qAr": "المعامل اللي بيطلع ١ بس لما البتين ١ هو:",
     "opts": [
      "Bitwise OR",
      "Bitwise AND",
      "Bitwise XOR",
      "Other"
     ],
     "optsAr": [
      "Bitwise OR",
      "Bitwise AND",
      "Bitwise XOR",
      "غير ذلك"
     ],
     "a": 1,
     "why": "Bitwise AND keeps a 1 only where both have 1.",
     "whyAr": "الـ Bitwise AND بيسيب ١ بس حيث الاتنين فيهم ١.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "Operators that study the relationship between two expressions are:",
     "qAr": "المعاملات اللي بتدرس العلاقة بين تعبيرين هي:",
     "opts": [
      "binary",
      "logical",
      "relational",
      "assignment"
     ],
     "optsAr": [
      "binary",
      "logical",
      "relational",
      "assignment"
     ],
     "a": 2,
     "why": "Relational operators compare.",
     "whyAr": "المعاملات العلائقية بتقارن.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "Which operator has lower precedence than ?:?",
     "qAr": "أنهي معامل أولويته أقل من ?:؟",
     "opts": [
      "logical OR",
      "Assignment",
      "Shift Right",
      "Other"
     ],
     "optsAr": [
      "logical OR",
      "Assignment",
      "Shift Right",
      "غير ذلك"
     ],
     "a": 1,
     "why": "Assignment is the lowest level.",
     "whyAr": "الإسناد هو أقل مستوى.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "Conditional assignment is a binary operator equivalent to if-else.",
     "qAr": "الإسناد الشرطي معامل ثنائي مكافئ لـ if-else.",
     "opts": [
      "True",
      "False",
      "only with int",
      "only in a loop"
     ],
     "optsAr": [
      "صح",
      "غلط",
      "مع int بس",
      "في حلقة بس"
     ],
     "a": 1,
     "why": "?: is ternary, it takes three operands.",
     "whyAr": "الـ ?: ثلاثي، بياخد تلات معاملات.",
     "sec": "ch4a"
    },
    {
     "type": "mc",
     "q": "int i, j; j = 3; i = 4 + (2 * j) / (j - 1); i equals:",
     "qAr": "‏int i, j; j = 3; i = 4 + (2 * j) / (j - 1); الـ i بيساوي:",
     "opts": [
      "1",
      "7",
      "9",
      "3"
     ],
     "optsAr": [
      "١",
      "٧",
      "٩",
      "٣"
     ],
     "a": 1,
     "why": "2 * 3 = 6, j - 1 = 2, 6 / 2 = 3, 4 + 3 = 7.",
     "whyAr": "٢ × ٣ = ٦، و j - 1 = ٢، و٦ / ٢ = ٣، و٤ + ٣ = ٧.",
     "sec": "ch4b"
    },
    {
     "type": "mc",
     "q": "The statement that uses one expression for multiple choices is:",
     "qAr": "الجملة اللي بتستخدم تعبير واحد لاختيارات كتير هي:",
     "opts": [
      "if",
      "conditional assignment",
      "switch",
      "do-while"
     ],
     "optsAr": [
      "if",
      "conditional assignment",
      "switch",
      "do-while"
     ],
     "a": 2,
     "why": "switch matches one value against many cases.",
     "whyAr": "الـ switch بتطابق قيمة واحدة بحالات كتير.",
     "sec": "ch5"
    },
    {
     "type": "mc",
     "q": "The component that manages and executes .net applications is:",
     "qAr": "المكوّن اللي بيدير وينفّذ تطبيقات .net هو:",
     "opts": [
      ".net framework",
      "Compiler",
      "Interpreter",
      "Other"
     ],
     "optsAr": [
      ".net framework",
      "Compiler",
      "Interpreter",
      "غير ذلك"
     ],
     "a": 0,
     "why": "The framework hosts the CLR.",
     "whyAr": "الفريمورك بيستضيف الـ CLR.",
     "sec": "general"
    },
    {
     "type": "mc",
     "q": "Understanding the problem domain and documenting the required functions is:",
     "qAr": "فهم مجال المشكلة وتوثيق الدوال المطلوبة هو:",
     "opts": [
      "Requirements specification",
      "Software Analysis",
      "Software Design",
      "Implementation"
     ],
     "optsAr": [
      "تحديد المتطلبات",
      "التحليل",
      "التصميم",
      "التنفيذ"
     ],
     "a": 1,
     "why": "Analysis understands and documents.",
     "whyAr": "التحليل بيفهم ويوثّق.",
     "sec": "general"
    },
    {
     "type": "mc",
     "q": "Drawing an algorithm and flowchart is:",
     "qAr": "رسم الخوارزمية والفلوشارت هو:",
     "opts": [
      "Requirements specification",
      "Software Analysis",
      "Software Design",
      "Implementation"
     ],
     "optsAr": [
      "تحديد المتطلبات",
      "التحليل",
      "التصميم",
      "التنفيذ"
     ],
     "a": 2,
     "why": "Design produces the algorithm.",
     "whyAr": "التصميم بيعمل الخوارزمية.",
     "sec": "general"
    },
    {
     "type": "mc",
     "q": "Translating the algorithm into source code is:",
     "qAr": "ترجمة الخوارزمية لكود مصدري هو:",
     "opts": [
      "Software Design",
      "Implementation",
      "Testing",
      "Deployment"
     ],
     "optsAr": [
      "التصميم",
      "التنفيذ",
      "الاختبار",
      "النشر"
     ],
     "a": 1,
     "why": "Implementation writes the code.",
     "whyAr": "التنفيذ بيكتب الكود.",
     "sec": "general"
    },
    {
     "type": "mc",
     "q": "Installing the software at the customer side is:",
     "qAr": "تثبيت البرنامج عند العميل هو:",
     "opts": [
      "Testing",
      "Deployment",
      "Analysis",
      "Design"
     ],
     "optsAr": [
      "الاختبار",
      "النشر",
      "التحليل",
      "التصميم"
     ],
     "a": 1,
     "why": "Deployment puts it in place.",
     "whyAr": "النشر بيحطه في مكانه.",
     "sec": "general"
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
