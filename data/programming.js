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
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Integer types and the sign bit <span class=\"g\">أنواع الأعداد الصحيحة وبت الإشارة</span></h2>\n  <span class=\"en2\">Lecture 3 · 3.3</span>\n  <span class=\"lead\">أول بت من الشمال للإشارة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An integer value is a whole number without a fraction; it can be positive, zero or negative. C# provides several integer types of different sizes. In each type the <b>leftmost bit is used for the sign</b> (+, −) and the rest of the bits for the value.</p>\n  </div>\n  <div class=\"ar\">العدد الصحيح عدد كامل بدون كسر، وممكن يكون موجب أو صفر أو سالب. وC# فيها أنواع صحيحة كتير بأحجام مختلفة. وفي كل نوع <b>أول بت من الشمال للإشارة</b> (موجب/سالب) والباقي للقيمة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Bytes</th><th>Range</th></tr>\n    <tr><td><b>sbyte</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.SByte · 8-bit signed</span></td><td class=\"mono\">1</td><td class=\"mono\">−128 to 127</td></tr>\n    <tr><td><b>byte</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Byte · 8-bit unsigned</span></td><td class=\"mono\">1</td><td class=\"mono\">0 to 255</td></tr>\n    <tr><td><b>short</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Int16 · 16-bit signed</span></td><td class=\"mono\">2</td><td class=\"mono\">−32,768 to 32,767</td></tr>\n    <tr><td><b>ushort</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.UInt16 · 16-bit unsigned</span></td><td class=\"mono\">2</td><td class=\"mono\">0 to 65,535</td></tr>\n    <tr><td><b>int</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Int32 · 32-bit signed</span></td><td class=\"mono\">4</td><td class=\"mono\">−2,147,483,648 to 2,147,483,647</td></tr>\n    <tr><td><b>uint</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.UInt32 · 32-bit unsigned</span></td><td class=\"mono\">4</td><td class=\"mono\">0 to 4,294,967,295</td></tr>\n    <tr><td><b>long</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.Int64 · 64-bit signed</span></td><td class=\"mono\">8</td><td class=\"mono\">about ±9.22 × 10¹⁸</td></tr>\n    <tr><td><b>ulong</b><br><span class=\"mono\" style=\"font-size:11px;color:var(--ink3)\">System.UInt64 · 64-bit unsigned</span></td><td class=\"mono\">8</td><td class=\"mono\">0 to about 1.84 × 10¹⁹</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The smallest signed integer is <span class=\"mth\">sbyte</span>: one byte, one bit for the sign (0 for positive, 1 for negative) and the remaining seven bits for the value.</p>\n  </div>\n  <div class=\"ar\">أصغر عدد صحيح بإشارة هو <span class=\"mth\">sbyte</span>: بايت واحد، بت للإشارة (٠ موجب و١ سالب) والسبعة الباقية للقيمة.</div>\n</div>"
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
  }
 ]
};
  var i = -1;
  (window.STUDY.subjects || []).forEach(function (s, k) { if (s.id === 'programming') i = k; });
  if (i >= 0) window.STUDY.subjects[i] = SUBJ;
  else window.STUDY.subjects.push(SUBJ);
})();
