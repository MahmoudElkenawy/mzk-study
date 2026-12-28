/* data/computing.js — محتوى مادة مقدمة الحاسبات */
window.STUDY = window.STUDY || { subjects: [] };
(function () {
  var SUBJ = {
 "id": "computing",
 "name": "مقدمة الحاسبات",
 "en": "Introduction to Computing",
 "short": "مقدمة الحاسبات",
 "ready": true,
 "color": "cyan",
 "desc": "مقدمة الحاسبات والمعلوماتية: علوم الحاسب وحل المشكلات، البيانات والمعلومات والأنظمة و SDLC، قواعد البيانات، تحليل البيانات، لغات البرمجة، Scratch، بايثون، الشبكات، الأنظمة المدمجة، الأمن السيبراني.",
 "meta": {
  "uni": "جامعة المنصورة · كلية الحاسبات والمعلومات",
  "staff": "",
  "source": "سلايدات المحاضرات + كتاب سلايدات مقدمة الحاسبات والمعلوماتية + شيتات ومقالات MCQ"
 },
 "tools": [],
 "note": "المحتوى بيتكتب محاضرة محاضرة من ملفات المنهج.",
 "lectures": [
  {
   "n": 1,
   "id": "l1",
   "title": "مقدمة في علوم الحاسب وحل المشكلات",
   "en": "Introduction to CS · Problem Solving",
   "kicker": "المحاضرة ١ · CHAPTER 1 · PROBLEM SOLVING",
   "h1": "علوم الحاسب وحل المشكلات: من السؤال لحد الخوارزمية",
   "sub": "يعني إيه computer science، والكمبيوتر بيعالج المعلومات إزاي، والست خطوات اللي بتحوّل مشكلة لكود شغّال.",
   "sections": [
    {
     "id": "cs",
     "title": "علوم الحاسب إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What computer science is <span class=\"g\">علوم الحاسب إيه</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1 What is Computer Science</span>\n  <span class=\"lead\">التعريف اللي في السلايد حرفيًا، وبعده الـ ١٢ فرع اللي المادة بتسميهم.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Computer science</b> is the study of the theoretical foundations of information and computation, and of practical techniques for their implementation and application in computer systems.</p>\n  </div>\n  <div class=\"ar\">علوم الحاسب هي دراسة الأسس النظرية للمعلومات والحساب (computation)، والتقنيات العملية لتنفيذها وتطبيقها في أنظمة الكمبيوتر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides put the same idea in one blunt sentence: computer science is all about problems, and solving them with computers. Every topic in the course is a piece of that job.</p>\n  </div>\n  <div class=\"ar\">والسلايد بتحط نفس الفكرة في جملة واحدة: علوم الحاسب كلها عن المشاكل، وحلها بالكمبيوتر. وكل موضوع في المادة قطعة من الشغلانة دي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Fields of computer science</b> (the list the slides give, all twelve): software engineering · artificial intelligence · computer networking and communication · database systems · parallel computation · distributed computation · computer–human interaction · computer graphics · operating systems · numerical and symbolic computation · programming methodology and languages · algorithms and data structures.</p>\n  </div>\n  <div class=\"ar\">فروع علوم الحاسب اللي السلايد بتسردها، وكلها اثنا عشر فرعًا: هندسة البرمجيات · الذكاء الاصطناعي · الشبكات والاتصالات · قواعد البيانات · الحساب المتوازي · الحساب الموزع · التفاعل بين الإنسان والكمبيوتر · الرسومات · أنظمة التشغيل · الحساب الرقمي والرمزي · منهجيات ولغات البرمجة · الخوارزميات وهياكل البيانات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice what is <b>not</b> in the definition: it does not say \"writing code\". Coding is one tool inside the field, and the course will show you the steps that come before it.</p>\n  </div>\n  <div class=\"ar\">بص على اللي <b>مش</b> موجود في التعريف: مش مكتوب «كتابة كود». الكود أداة واحدة جوه المجال، والمادة هتوريك الخطوات اللي بتيجي قبله.</div>\n</div>"
    },
    {
     "id": "model",
     "title": "نموذج معالجة المعلومات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The computer's information processing model <span class=\"g\">نموذج معالجة المعلومات</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1</span>\n  <span class=\"lead\">الشكل اللي بيرجّع كل مشكلة في المادة لنفس الأربع خطوات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Every job a computer does fits one model: <b>input → process → output</b>, with <b>storage</b> available at any point. The slides draw it as the computer's information processing model.</p>\n  </div>\n  <div class=\"ar\">أي شغل الكمبيوتر بيعمله بيدخل في موديل واحد: <b>input ← process ← output</b>، والـ <b>storage</b> متاح في أي نقطة. والسلايد بترسمه كـ information processing model.</div>\n</div>\n\n<figure class=\"fig\">\n<svg viewBox=\"0 0 340 168\" width=\"100%\" role=\"img\" aria-label=\"Input, process, output with storage\">\n  <defs><marker id=\"ar1\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"10\" y=\"34\" width=\"88\" height=\"46\" rx=\"10\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"54\" y=\"56\" fill=\"#d7f5ef\" font-size=\"13\" text-anchor=\"middle\">INPUT</text>\n  <text x=\"54\" y=\"72\" fill=\"#9fc9c2\" font-size=\"10\" text-anchor=\"middle\">keyboard · mouse</text>\n  <rect x=\"126\" y=\"34\" width=\"88\" height=\"46\" rx=\"10\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"170\" y=\"56\" fill=\"#e6ecff\" font-size=\"13\" text-anchor=\"middle\">PROCESS</text>\n  <text x=\"170\" y=\"72\" fill=\"#aab6dd\" font-size=\"10\" text-anchor=\"middle\">CPU + program</text>\n  <rect x=\"242\" y=\"34\" width=\"88\" height=\"46\" rx=\"10\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"286\" y=\"56\" fill=\"#efe6ff\" font-size=\"13\" text-anchor=\"middle\">OUTPUT</text>\n  <text x=\"286\" y=\"72\" fill=\"#c3b0e0\" font-size=\"10\" text-anchor=\"middle\">screen · printer</text>\n  <line x1=\"100\" y1=\"57\" x2=\"124\" y2=\"57\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar1)\"/>\n  <line x1=\"216\" y1=\"57\" x2=\"240\" y2=\"57\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar1)\"/>\n  <rect x=\"126\" y=\"112\" width=\"88\" height=\"40\" rx=\"10\" fill=\"#20303a\" stroke=\"#4b6b74\"/>\n  <text x=\"170\" y=\"132\" fill=\"#d7f5ef\" font-size=\"12\" text-anchor=\"middle\">STORAGE</text>\n  <text x=\"170\" y=\"146\" fill=\"#9fc9c2\" font-size=\"10\" text-anchor=\"middle\">disk · USB · SSD</text>\n  <line x1=\"170\" y1=\"82\" x2=\"170\" y2=\"110\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar1)\"/>\n  <line x1=\"152\" y1=\"110\" x2=\"152\" y2=\"84\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar1)\"/>\n</svg>\n<figcaption>الأربع مكوّنات: input و process و output، والـ storage بينهم في الاتجاهين.</figcaption>\n</figure>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>RAM is the working memory.</b> It holds what the processor is working on right now, and it is volatile: everything in it is lost when the power goes. Storage keeps the work; RAM is where the work happens.</p>\n  </div>\n  <div class=\"ar\">الـ <b>RAM</b> هي الذاكرة العاملة: شايلة اللي المعالج بيشتغل عليه دلوقتي، وهي متطايرة (volatile) وبتضيع لما الكهربا تقطع. الـ storage بيحفظ الشغل، والـ RAM هي مكان الشغل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two habits come out of this model. First, whenever you meet a new problem, name its input, its process and its output before anything else. Second, storage is not an extra step: it is the same three, done later.</p>\n  </div>\n  <div class=\"ar\">فيه عادتين بيطلعوا من الموديل ده. الأولى: أي مشكلة جديدة تقابلك، سمّي الـ input والـ process والـ output قبل أي حاجة. والتانية: الـ storage مش خطوة زيادة، هو نفس التلاتة بس في وقت تاني.</div>\n</div>"
    },
    {
     "id": "whatps",
     "title": "حل المشكلات إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>What problem solving is <span class=\"g\">حل المشكلات إيه</span></h2>\n  <span class=\"en2\">Lecture 1 · 1.1</span>\n  <span class=\"lead\">التعريف، والفرق بين «حل» و«تخبيط».</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Problem solving</b> is the sequential process of analyzing information related to a given situation and generating appropriate response options. Two words carry the weight: <b>sequential</b> (steps in order, not jumping) and <b>options</b> (more than one answer may exist).</p>\n  </div>\n  <div class=\"ar\">حل المشكلة هو العملية المتتابعة لتحليل المعلومات المرتبطة بموقف معيّن، وتوليد بدائل استجابة مناسبة. وكلمتين شايلين الوزن: <b>متتابعة</b> (خطوات بالترتيب، مش قفز) و<b>بدائل</b> (ممكن يكون فيه أكتر من إجابة).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>How a computer solves one: it obtains some kind of <b>user input</b> (keyboard or mouse information, game control movements), then <b>processes</b> the input, then produces some kind of <b>output</b> (images, text, sound). The three words are exactly the model from the previous section.</p>\n  </div>\n  <div class=\"ar\">والكمبيوتر بيحلها إزاي: بياخد <b>input</b> من المستخدم (كيبورد أو ماوس أو حركة في لعبة)، بعدها <b>بيعالج</b> المدخل، بعدها بيطلع <b>output</b> (صور، نص، صوت). والتلات كلمات هما نفس الموديل اللي فات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The example the slides use everywhere: <b>calculate the average grade for all students in a class</b>. Input: get all the grades, by typing them or reading them from a USB flash drive or a hard disk. Process: add them all up and compute the average. Output: send the answer to the monitor, the printer, the flash drive, the hard disk, or any combination.</p>\n  </div>\n  <div class=\"ar\">المثال اللي السلايد بتستخده في كل حتة: <b>احسب متوسط درجات كل الطلبة في فصل</b>. الـ input: هات كل الدرجات، بالكتابة أو من فلاشة أو هارد. الـ process: اجمعهم كلهم واحسب المتوسط. الـ output: اطبع الناتج على الشاشة أو الطابعة أو الفلاشة أو الهارد، أو أي تركيبة منهم.</div>\n</div>"
    },
    {
     "id": "steps",
     "title": "خطوات حل المشكلة الستة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The six steps of problem solving <span class=\"g\">خطوات حل المشكلة الستة</span></h2>\n  <span class=\"en2\">Lecture 1 · Steps of Problem Solving</span>\n  <span class=\"lead\">الخريطة اللي باقي المحاضرة بتتفكك عليها.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides list the steps of problem solving in order. Each step has its own section in this lecture:</p>\n  </div>\n  <div class=\"ar\">السلايد بتسرد خطوات حل المشكلة بالترتيب، وكل خطوة ليها قسم لوحده في المحاضرة دي:</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Step</th><th>What you produce</th></tr>\n    <tr><td>1</td><td>Understand the problem</td><td>exact input, output, format, missing data</td></tr>\n    <tr><td>2</td><td>Formulate a model</td><td>the computation that turns input into output</td></tr>\n    <tr><td>3</td><td>Develop an algorithm</td><td>pseudocode and/or a flowchart</td></tr>\n    <tr><td>4</td><td>Write the program</td><td>code in a language</td></tr>\n    <tr><td>5</td><td>Test and debug</td><td>evidence it works on real input</td></tr>\n    <tr><td>6</td><td>Format the result</td><td>the answer in the shape the problem asked for</td></tr>\n  </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The order matters more than the list. Skipping step 1 makes step 2 solve the wrong problem, and skipping step 2 makes step 3 a guess. In exams, the marks for \"write an algorithm\" are lost when the model was never written down.</p>\n  </div>\n  <div class=\"ar\">الترتيب أهم من القائمة نفسها. لو طنشت الخطوة ١، الخطوة ٢ هتحل مشكلة تانية. ولو طنشت الخطوة ٢، الخطوة ٣ تبقى تخمين. وفي الامتحان، درجات «اكتب خوارزمية» بتضيع لما الموديل ما اتكتبش أصلًا.</div>\n</div>"
    },
    {
     "id": "step1",
     "title": "الخطوة ١: افهم المشكلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Step 1: understand the problem <span class=\"g\">الخطوة ١: افهم المشكلة</span></h2>\n  <span class=\"en2\">Lecture 1 · STEP 1</span>\n  <span class=\"lead\">الأسئلة السبعة اللي السلايد بتطرحها قبل أي حل.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides ask seven questions at this step: What input data or information is available? What does it represent? What format is it in? Is anything missing? Do I have everything I need? What output am I trying to produce? What do I want the result to look like — text, a picture, a graph? And finally: what am I going to have to compute?</p>\n  </div>\n  <div class=\"ar\">السلايد بتسأل سبع أسئلة في الخطوة دي: إيه الـ input المتاح؟ بيمثّل إيه؟ شكله إيه؟ فيه حاجة ناقصة؟ معايا كل اللي محتاجه؟ الـ output المطلوب إيه؟ عايز الناتج يبقى إيه — نص، صورة، رسم؟ وفي الآخر: هحسب إيه بالظبط؟</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>On the grades example, understanding the input means knowing that each grade might be a number from 0 to 100, or a letter grade from A+ to F, and that a numeric grade might be a whole integer like <span class=\"mth\">73</span> or a real number like <span class=\"mth\">73.42</span>. The format decides which model you can use later.</p>\n  </div>\n  <div class=\"ar\">في مثال الدرجات، تفهم الـ input معناها تعرف إن كل درجة ممكن تكون رقم من ٠ لـ ١٠٠، أو حرف من A+ لـ F، وإن الدرجة الرقمية ممكن تكون صحيح زي ٧٣ أو عدد حقيقي زي ٧٣.٤٢. والشكل هو اللي بيحدد أي موديل ينفع بعدين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Missing data</b> is part of understanding, not a detail: if some students were away during the test, do you include them in the average as zero, or ignore them? Both are valid answers, and they give different averages. The slides also ask about the output: a whole number, a real number, a letter grade, or a pie chart of the average.</p>\n  </div>\n  <div class=\"ar\"><b>البيانات الناقصة</b> جزء من فهم المشكلة مش تفصيلة: لو فيه طلبة غايبين وقت الاختبار، تحسبهم صفر في المتوسط ولا تستبعدهم؟ الاتنين إجابات سليمة، وبيدّوا متوسطات مختلفة. والسلايد بتسأل كمان عن الـ output: عدد صحيح، عدد حقيقي، حرف، ولا رسم بياني للمتوسط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Write the answers down. A step-1 answer that stays in your head is the most common reason a correct program solves the wrong problem.</p>\n  </div>\n  <div class=\"ar\">اكتب الإجابات. إجابة الخطوة ١ اللي بتفضل في دماغك هي أشهر سبب إن برنامج صحيح بيحل مشكلة غلط.</div>\n</div>"
    },
    {
     "id": "step2",
     "title": "الخطوة ٢: اعمل موديل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Step 2: formulate a model <span class=\"g\">الخطوة ٢: اعمل موديل</span></h2>\n  <span class=\"en2\">Lecture 1 · STEP 2</span>\n  <span class=\"lead\">المعادلة اللي بتحوّل الـ input للـ output، وإيه اللي يحصل لو الأرقام حروف.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Many problems break down into smaller problems that need some simple mathematical computation to process the data. That computation is the <b>model</b>. On the grades example, if the input is numbers <span class=\"mth\">x₁, x₂, …, xₙ</span> representing a grade percentage, the model is:</p>\n  </div>\n  <div class=\"ar\">مشاكل كتير بتتفكك لمشاكل أصغر محتاجة حساب رياضي بسيط لمعالجة البيانات. والحساب ده هو الـ <b>موديل</b>. في مثال الدرجات، لو الـ input أرقام x₁ لحد xₙ بتمثل نسبة مئوية، الموديل يبقى:</div>\n</div>\n\n<div class=\"law\" dir=\"ltr\">\n  <div class=\"formula\">Average₁ = (x₁ + x₂ + x₃ + … + xₙ) / n</div>\n  <div class=\"ar\">الناتج رقم من ٠ لـ ١٠٠، وده مباشر جدًا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Now the part that needs thinking: the same model <b>fails</b> if the input is letter grades like B−, C, A+, F, D−, because you cannot add or divide letters. The step has to invent a mapping: assign an integer to every letter, then average those integers.</p>\n  </div>\n  <div class=\"ar\">دلوقتي الجزء اللي محتاج تفكير: نفس الموديل <b>بيفشل</b> لو الـ input حروف زي B− و C و A+ و F و D−، لأنك مش بتقدر تجمع ولا تقسم حروف. فالخطوة دي لازم تخترع تحويل: تدّي كل حرف رقم صحيح، وبعدها تحسب متوسط الأرقام دي.</div>\n</div>\n\n<div class=\"law\" dir=\"ltr\">\n  <div class=\"formula\">Average₂ = (y₁ + y₂ + … + yₙ) / n</div>\n  <div class=\"ar\">حيث y هي الأرقام اللي عيّنتها للحروف، والناتج هنا من ٠ لـ ١٢.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two models, one problem, different outputs. That is why step 2 is written down and checked against step 1: the model has to match the format you found there.</p>\n  </div>\n  <div class=\"ar\">موديلين، مشكلة واحدة، ونواتج مختلفة. وعشان كده الخطوة ٢ بتتكتب وتتراجع على الخطوة ١: الموديل لازم يطابق الشكل اللي لقيته هناك.</div>\n</div>"
    },
    {
     "id": "algo",
     "title": "الخطوة ٣: الخوارزمية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Step 3: the algorithm <span class=\"g\">الخطوة ٣: الخوارزمية</span></h2>\n  <span class=\"en2\">Lecture 1 · STEP 3</span>\n  <span class=\"lead\">التعريف، وأربع شروط لازم تتحقق، وإيه الفرق بين algorithm و pseudocode و flowchart.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>algorithm</b> is a precise sequence of instructions for solving a problem: a step-by-step list of instructions to solve it. Two commonly used representations are <b>pseudocode</b> and <b>flowcharts</b>.</p>\n  </div>\n  <div class=\"ar\">الـ algorithm هو تسلسل دقيق من التعليمات لحل مشكلة: قائمة خطوات بالترتيب. وفيه تمثيلين شائعين: <b>pseudocode</b> و<b>flowcharts</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides set four conditions an algorithm must meet: it must be <b>lucid</b> (clear), <b>precise</b> and <b>unambiguous</b>; it must give the <b>correct solution in all cases</b>; and it must <b>eventually end</b>. An algorithm that works on the example but loops forever on another input fails the last two.</p>\n  </div>\n  <div class=\"ar\">السلايد بتحط أربع شروط: لازم تكون <b>واضحة</b> و<b>دقيقة</b> و<b>بلا غموض</b>، ولازم تدّي <b>الحل الصح في كل الحالات</b>، ولازم <b>تنتهي</b> في الآخر. والخوارزمية اللي بتشتغل على المثال وبتلف للأبد على input تاني فاشلة في الشرطين الأخيرين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The three words are not synonyms. The <b>algorithm</b> is the idea. The <b>pseudocode</b> is that idea written in English-like steps. The <b>flowchart</b> is the same idea drawn with symbols and arrows. You may be asked for any one of the three, and the algorithm is the one that has to be right first.</p>\n  </div>\n  <div class=\"ar\">التلات كلمات مش مترادفة. الـ <b>algorithm</b> هي الفكرة. والـ <b>pseudocode</b> هي الفكرة مكتوبة بخطوات شبه الإنجليزي. والـ <b>flowchart</b> هي نفس الفكرة مرسومة برموز وأسهم. وممكن يتطلب منك أي واحدة من التلاتة، والخوارزمية هي اللي لازم تبقى صح الأول.</div>\n</div>"
    },
    {
     "id": "pseudo",
     "title": "Pseudocode",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Pseudocode <span class=\"g\">Pseudocode</span></h2>\n  <span class=\"en2\">Lecture 1 · STEP 3</span>\n  <span class=\"lead\">الكلمات المفتاحية، ومثالين كاملين من السلايد.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Pseudocode</b> is a simple and concise sequence of English-like instructions to solve a problem. The word \"pseudo\" means \"not real\", so pseudocode means \"not real code\": it looks like code but no compiler runs it.</p>\n  </div>\n  <div class=\"ar\">الـ <b>pseudocode</b> تسلسل بسيط وموجز من تعليمات شبه إنجليزي لحل مشكلة. وكلمة pseudo معناها «مش حقيقي»، يعني pseudocode = «كود مش حقيقي»: شكله كود بس مفيش compiler بيشغّله.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The keywords the slides list: <span class=\"mth\">INPUT · COMPUTE · PRINT · INCREMENT · DECREMENT · IF/ELSE · WHILE · TRUE/FALSE</span>. Any pseudocode answer that uses only these reads like the course's own answers.</p>\n  </div>\n  <div class=\"ar\">الكلمات المفتاحية اللي السلايد بتسردها: INPUT و COMPUTE و PRINT و INCREMENT و DECREMENT و IF/ELSE و WHILE و TRUE/FALSE. وأي إجابة pseudocode بتستخدم دول بس بتبقى شبه إجابات المادة نفسها.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>Sum of two numbers</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Write an algorithm to display the sum of two numbers entered by the user.</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div><span class=\"mth\">INPUT num1</span> <span class=\"why\">take the first number from the user</span></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">INPUT num2</span> <span class=\"why\">take the second number</span></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">COMPUTE Result = num1 + num2</span> <span class=\"why\">the model: one addition</span></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div><span class=\"mth\">PRINT Result</span> <span class=\"why\">the output the question asked for</span></div></div>\n    </div>\n  </div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Odd or even</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\">Write an algorithm to check whether a number is odd or even. Input: any number. Process: check whether the number is even. Output: the message \"Even\" or \"Odd\".</div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div><span class=\"mth\">PRINT \"Enter the Number\"</span></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">INPUT number</span></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div><span class=\"mth\">IF number MOD 2 == 0 THEN</span> <span class=\"why\">remainder zero means even</span></div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div><span class=\"mth\">PRINT \"Number is Even\"</span></div></div>\n      <div class=\"step\"><span class=\"k\">5</span><div><span class=\"mth\">ELSE</span> → <span class=\"mth\">PRINT \"Number is Odd\"</span></div></div>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "flow",
     "title": "Flowcharts ورموزها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Flowcharts and their symbols <span class=\"g\">Flowcharts ورموزها</span></h2>\n  <span class=\"en2\">Lecture 1 · STEP 3</span>\n  <span class=\"lead\">الرموز الخمسة، وشكل الرسم لمثال الجمع.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>flowchart</b> is a graphical representation of steps: it uses a set of symbols connected by arrows. The shape of the symbol tells you what kind of step it is, so the shape is not decoration.</p>\n  </div>\n  <div class=\"ar\">الـ <b>flowchart</b> تمثيل رسومي للخطوات: بيستخدم مجموعة رموز موصولة بأسهم. وشكل الرمز بيقولك نوع الخطوة، يعني الشكل مش زينة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Name</th><th>Symbol</th><th>Use</th></tr>\n    <tr><td>Oval</td><td>◯</td><td>beginning or end of the program</td></tr>\n    <tr><td>Parallelogram</td><td>▱</td><td>input / output operation</td></tr>\n    <tr><td>Rectangle</td><td>▭</td><td>a process: addition, subtraction, division</td></tr>\n    <tr><td>Diamond</td><td>◇</td><td>a decision or branch: if / then / else</td></tr>\n    <tr><td>Flow line</td><td>→</td><td>the direction of logic flow</td></tr>\n  </table></div>\n</div>\n\n<figure class=\"fig\">\n<svg viewBox=\"0 0 340 250\" width=\"100%\" role=\"img\" aria-label=\"Flowchart for sum of two numbers\">\n  <defs><marker id=\"ar2\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"120\" y=\"8\" width=\"100\" height=\"30\" rx=\"15\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"170\" y=\"28\" fill=\"#d7f5ef\" font-size=\"12\" text-anchor=\"middle\">Start</text>\n  <path d=\"M120,60 L220,60 L205,88 L105,88 z\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"163\" y=\"79\" fill=\"#e6ecff\" font-size=\"11\" text-anchor=\"middle\">INPUT num1</text>\n  <path d=\"M120,104 L220,104 L205,132 L105,132 z\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"163\" y=\"123\" fill=\"#e6ecff\" font-size=\"11\" text-anchor=\"middle\">INPUT num2</text>\n  <rect x=\"105\" y=\"148\" width=\"115\" height=\"32\" fill=\"#20303a\" stroke=\"#4b6b74\"/>\n  <text x=\"162\" y=\"168\" fill=\"#d7f5ef\" font-size=\"11\" text-anchor=\"middle\">Result = num1+num2</text>\n  <path d=\"M120,196 L220,196 L205,224 L105,224 z\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"163\" y=\"215\" fill=\"#e6ecff\" font-size=\"11\" text-anchor=\"middle\">PRINT Result</text>\n  <line x1=\"170\" y1=\"38\" x2=\"170\" y2=\"58\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar2)\"/>\n  <line x1=\"170\" y1=\"88\" x2=\"170\" y2=\"102\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar2)\"/>\n  <line x1=\"170\" y1=\"132\" x2=\"170\" y2=\"146\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar2)\"/>\n  <line x1=\"170\" y1=\"180\" x2=\"170\" y2=\"194\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar2)\"/>\n</svg>\n<figcaption>مثال السلايد: يبدأ من Start، بعدها input للرقم الأول والتاني، بعدها عملية الجمع، وفي الآخر print للناتج. كل خطوة في الشكل الصح بتاعها.</figcaption>\n</figure>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read a flowchart the way a computer runs it: one arrow at a time, no jumping. A shape with two exits (the diamond) is the only place where the path can split, and both exits must be labelled (usually TRUE and FALSE).</p>\n  </div>\n  <div class=\"ar\">اقرا الـ flowchart زي ما الكمبيوتر بينفذه: سهم ورا سهم، مفيش قفز. والشكل اللي ليه مخرجين (المعيّن) هو المكان الوحيد اللي المسار ممكن يتفرع فيه، ولازم المخرجين يتسمّوا (غالبًا TRUE و FALSE).</div>\n</div>"
    },
    {
     "id": "loop",
     "title": "التكرار في pseudocode والرسم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Looping in pseudocode and flowcharts <span class=\"g\">التكرار في pseudocode والرسم</span></h2>\n  <span class=\"en2\">Lecture 1 · Looping</span>\n  <span class=\"lead\">مثال العد من ١ لـ ٢٠، والغلطة اللي السلايد نفسها حاططاها على الرسم.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Start with a plain English description, then turn it into pseudocode. The slides' task: write an algorithm that counts from 1 to 20.</p>\n  </div>\n  <div class=\"ar\">ابدأ بوصف إنجليزي عادي، بعدها حوّله pseudocode. مهمة السلايد: اكتب خوارزمية بتعد من ١ لـ ٢٠.</div>\n</div>\n\n<div class=\"law\" dir=\"ltr\">\n  <div class=\"formula\">1. Set num = 1<br>2. While num &lt;= 20<br>3. &nbsp;&nbsp;Display num<br>4. &nbsp;&nbsp;num = num + 1<br>5. (End loop)</div>\n  <div class=\"ar\">نبدأ من ١، وطول ما num أصغر من أو يساوي ٢٠: اطبع num وزوّد عليه واحد. الحلقة بتقف لما الشرط يبقى غلط.</div>\n</div>\n\n<figure class=\"fig\">\n<svg viewBox=\"0 0 340 250\" width=\"100%\" role=\"img\" aria-label=\"Loop flowchart counting to 20\">\n  <defs><marker id=\"ar3\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"120\" y=\"6\" width=\"100\" height=\"28\" rx=\"14\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"170\" y=\"25\" fill=\"#d7f5ef\" font-size=\"12\" text-anchor=\"middle\">Start</text>\n  <rect x=\"118\" y=\"50\" width=\"104\" height=\"28\" fill=\"#20303a\" stroke=\"#4b6b74\"/>\n  <text x=\"170\" y=\"69\" fill=\"#d7f5ef\" font-size=\"11\" text-anchor=\"middle\">num = 1</text>\n  <path d=\"M170,96 L232,124 L170,152 L108,124 z\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"170\" y=\"121\" fill=\"#efe6ff\" font-size=\"10\" text-anchor=\"middle\">num &lt;= 20 ?</text>\n  <text x=\"242\" y=\"108\" fill=\"#9be7d6\" font-size=\"9\">TRUE</text>\n  <text x=\"92\" y=\"108\" fill=\"#e08f8f\" font-size=\"9\" text-anchor=\"end\">FALSE</text>\n  <path d=\"M170,158 L170,180 L70,180\" stroke=\"#9be7d6\" stroke-width=\"3\" fill=\"none\" marker-end=\"url(#ar3)\"/>\n  <rect x=\"196\" y=\"176\" width=\"90\" height=\"28\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"241\" y=\"195\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">Display num</text>\n  <line x1=\"216\" y1=\"126\" x2=\"216\" y2=\"174\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar3)\"/>\n  <rect x=\"196\" y=\"214\" width=\"90\" height=\"28\" fill=\"#20303a\" stroke=\"#4b6b74\"/>\n  <text x=\"241\" y=\"233\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">num = num + 1</text>\n  <line x1=\"241\" y1=\"204\" x2=\"241\" y2=\"212\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#ar3)\"/>\n  <path d=\"M196,228 L30,228 L30,124 L106,124\" stroke=\"#9be7d6\" stroke-width=\"3\" fill=\"none\" marker-end=\"url(#ar3)\"/>\n  <rect x=\"20\" y=\"176\" width=\"80\" height=\"26\" rx=\"13\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"60\" y=\"194\" fill=\"#d7f5ef\" font-size=\"11\" text-anchor=\"middle\">End</text>\n</svg>\n<figcaption>مسار الحلقة: شرط ← اطبع ← زوّد ← ارجع للشرط. ولما الشرط يبقى FALSE، المسار بيروح للـ End.</figcaption>\n</figure>\n\n<div class=\"flag\">\n  <div class=\"ft\">الغلطة اللي السلايد نفسها بتحذّر منها</div>\n  <p dir=\"ltr\">The slides print a wrong version of this flowchart first, with <span class=\"mth\">num &gt;= 20</span> in the diamond instead of <span class=\"mth\">num &lt;= 20</span>, and ask \"there is an error in this flowchart… do you see it?\". With <b>&gt;=</b> the loop never prints anything: at <span class=\"mth\">num = 1</span> the condition is false, so the program goes straight to End. The correct condition is <b>&lt;=</b>.</p>\n  <div class=\"ar\">السلايد بتطبع نسخة غلط من الرسم الأول، فيها <b>num أكبر من أو يساوي ٢٠</b> بدل <b>num أصغر من أو يساوي ٢٠</b>، وبتسأل «فيه غلطة… شايفها؟». بالعلامة الغلط الحلقة مش هتطبع ولا حاجة، لأن عند num = ١ الشرط غلط والبرنامج بيروح على End على طول. الشرط الصح هو أصغر من أو يساوي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Second loop example from the slides: accept numbers until the user enters 0, then find their average. The pseudocode sets <span class=\"mth\">count = 0, sum = 0</span>, reads a number, and while the number is not 0 adds it to the sum, increments the count, and reads the next one; at the end <span class=\"mth\">average = sum / count</span>.</p>\n  </div>\n  <div class=\"ar\">مثال الحلقة التاني من السلايد: استقبل أرقام لحد ما المستخدم يدخل صفر، وبعدها احسب متوسطهم. الـ pseudocode بتحدد count = 0 و sum = 0، وتقرا رقم، وطول ما الرقم مش صفر تجمعه على sum وتزوّد count وتقرا اللي بعده، وفي الآخر average = sum / count.</div>\n</div>"
    },
    {
     "id": "program",
     "title": "من الخوارزمية للبرنامج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>From algorithm to program <span class=\"g\">من الخوارزمية للبرنامج</span></h2>\n  <span class=\"en2\">Lecture 1 · STEP 4 to STEP 6</span>\n  <span class=\"lead\">الكتابة، والاختبار، وتنسيق الناتج.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>program</b> is a sequence of instructions that can be executed by a computer to solve some problem or perform a specified task. Writing a program is often called \"writing code\" or <b>implementing an algorithm</b>, and the code itself is the program. <b>Compiling</b> is the process of converting a program into instructions the computer can understand.</p>\n  </div>\n  <div class=\"ar\">الـ <b>program</b> تسلسل تعليمات يقدر الكمبيوتر ينفذها لحل مشكلة أو أداء مهمة محددة. وكتابة البرنامج بتتسمى «كتابة كود» أو <b>تنفيذ الخوارزمية</b>، والكود نفسه هو البرنامج. والـ <b>compiling</b> هي عملية تحويل البرنامج لتعليمات الكمبيوتر يفهمها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Test and debug</b> is a step, not a formality. The slides' point: you often discover that your program does not solve the problem the way you wanted, that more steps are involved, that you need additional data, or that the result is correct but too slow.</p>\n  </div>\n  <div class=\"ar\"><b>الاختبار والتصحيح</b> خطوة مش روتين. نقطة السلايد: كتير بتكتشف إن برنامجك مش بيحل المشكلة بالشكل اللي عايزه، أو إن فيه خطوات زيادة، أو إنك محتاج بيانات إضافية، أو إن الناتج صح بس بطيء.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last step is <b>formatting the result</b>: take the answer back to the original problem and present it in the shape the problem asked for. A correct number in the wrong shape is still a failed answer.</p>\n  </div>\n  <div class=\"ar\">آخر خطوة هي <b>تنسيق الناتج</b>: رجّع الإجابة للمشكلة الأصلية وقدّمها بالشكل اللي المشكلة طلبته. رقم صح في شكل غلط يبقى إجابة فاشلة برضه.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 1 · quick review</span>\n  <span class=\"lead\">المحاضرة كلها في صفحة، والغلطات اللي بتضيع درجات.</span>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Everything in one line each: computer science studies information and computation and how to apply them · the model is input → process → output with storage · problem solving is a sequential process that produces options · six steps: understand, model, algorithm, program, test, format · an algorithm is lucid, precise, correct in all cases, and ends · pseudocode is English-like steps, a flowchart is the same idea drawn.</p>\n  </div>\n  <div class=\"ar\">المحاضرة كلها في سطر لكل حاجة: علوم الحاسب بتدرس المعلومات والحساب وتطبيقهم · الموديل input ← process ← output والـ storage معاه · حل المشكلة عملية متتابعة بتطلّع بدائل · ست خطوات: افهم، اعمل موديل، خوارزمية، برنامج، اختبر، نسّق · الخوارزمية واضحة ودقيقة وصح في كل الحالات وبتنتهي · pseudocode خطوات شبه إنجليزي، والـ flowchart نفس الفكرة مرسومة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Seven mistakes that cost marks in this lecture: calling coding the whole of computer science · skipping step 1 and solving the wrong problem · writing a model that does not match the input format (letters vs numbers) · giving an algorithm that works on one example only · writing pseudocode with code syntax instead of the course's keywords · drawing a flowchart without labels on the diamond's two exits · and copying a loop condition with the comparison reversed.</p>\n  </div>\n  <div class=\"ar\">سبع غلطات بتضيع درجات في المحاضرة دي: تعتبر الكود هو علوم الحاسب كلها · تطنش الخطوة ١ فتحل مشكلة غلط · تكتب موديل مش مطابق لشكل الـ input (حروف مقابل أرقام) · تدّي خوارزمية بتشتغل على مثال واحد بس · تكتب pseudocode بسنتاكس كود بدل كلمات المادة · ترسم flowchart من غير تسمية مخرجي المعيّن · وتنقل شرط حلقة بعلامة مقارنة مقلوبة.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Computer science is the study of:",
     "qAr": "علوم الحاسب هي دراسة:",
     "opts": [
      "only programming languages",
      "the theoretical foundations of information and computation, and practical techniques for applying them",
      "computer hardware maintenance",
      "only databases"
     ],
     "optsAr": [
      "لغات البرمجة بس",
      "الأسس النظرية للمعلومات والحساب، والتقنيات العملية لتطبيقها",
      "صيانة هاردوير الكمبيوتر",
      "قواعد البيانات بس"
     ],
     "a": 1,
     "why": "The definition in the slides is exactly that: theoretical foundations plus practical techniques for implementation and application in computer systems.",
     "whyAr": "التعريف في السلايد بالنص كده: أسس نظرية زائد تقنيات عملية للتنفيذ والتطبيق في أنظمة الكمبيوتر.",
     "sec": "cs"
    },
    {
     "type": "mc",
     "q": "Which of these is <b>not</b> listed as a field of computer science in the lecture?",
     "qAr": "أي واحدة من دول <b>مش</b> من فروع علوم الحاسب المذكورة في المحاضرة؟",
     "opts": [
      "Computer graphics",
      "Operating systems",
      "Civil engineering",
      "Distributed computation"
     ],
     "optsAr": [
      "الرسومات",
      "أنظمة التشغيل",
      "الهندسة المدنية",
      "الحساب الموزع"
     ],
     "a": 2,
     "why": "The twelve fields include graphics, operating systems and distributed computation. Civil engineering is not one of them.",
     "whyAr": "الفروع الاثنا عشر فيها الرسومات وأنظمة التشغيل والحساب الموزع. الهندسة المدنية مش منهم.",
     "sec": "cs"
    },
    {
     "type": "mc",
     "q": "In the computer's information processing model, the three main parts are:",
     "qAr": "في نموذج معالجة المعلومات، الأجزاء التلاتة الأساسية هي:",
     "opts": [
      "input, process, output",
      "compile, link, run",
      "read, write, delete",
      "hardware, software, firmware"
     ],
     "optsAr": [
      "input و process و output",
      "compile و link و run",
      "read و write و delete",
      "hardware و software و firmware"
     ],
     "a": 0,
     "why": "The model is input → process → output, with storage available at any point.",
     "whyAr": "الموديل هو input ← process ← output، والـ storage متاح في أي نقطة.",
     "sec": "model"
    },
    {
     "type": "mc",
     "q": "Problem solving is defined in the slides as:",
     "qAr": "حل المشكلات معرّف في السلايد بأنه:",
     "opts": [
      "writing code quickly",
      "the sequential process of analyzing information related to a situation and generating appropriate response options",
      "guessing until the program works",
      "a single mathematical equation"
     ],
     "optsAr": [
      "كتابة كود بسرعة",
      "العملية المتتابعة لتحليل المعلومات المرتبطة بموقف وتوليد بدائل استجابة مناسبة",
      "التخمين لحد ما البرنامج يشتغل",
      "معادلة رياضية واحدة"
     ],
     "a": 1,
     "why": "Both words matter: sequential (ordered steps) and options (more than one possible answer).",
     "whyAr": "الكلمتين مهمين: متتابعة (خطوات بالترتيب) وبدائل (أكتر من إجابة ممكنة).",
     "sec": "whatps"
    },
    {
     "type": "mc",
     "q": "Which is the correct order of the problem-solving steps?",
     "qAr": "الترتيب الصح لخطوات حل المشكلة إيه؟",
     "opts": [
      "write program → understand → model → algorithm",
      "understand → formulate a model → develop an algorithm → write the program → test → format the result",
      "algorithm → understand → test → model",
      "model → test → understand → program"
     ],
     "optsAr": [
      "اكتب برنامج ← افهم ← موديل ← خوارزمية",
      "افهم ← اعمل موديل ← خوارزمية ← اكتب البرنامج ← اختبر ← نسّق الناتج",
      "خوارزمية ← افهم ← اختبر ← موديل",
      "موديل ← اختبر ← افهم ← برنامج"
     ],
     "a": 1,
     "why": "Understanding comes first because every later step depends on knowing the exact input, output and format.",
     "whyAr": "الفهم الأول لأن كل خطوة بعده بتعتمد على معرفة الـ input والـ output والشكل بالظبط.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "In the grades example, why must the input format be understood before choosing a model?",
     "qAr": "في مثال الدرجات، ليه لازم تفهم شكل الـ input قبل ما تختار الموديل؟",
     "opts": [
      "Because the format decides the file name",
      "Because a letter grade cannot be added or divided, so the model must first map letters to numbers",
      "Because the average must be a whole number",
      "Because the output must be a pie chart"
     ],
     "optsAr": [
      "لأن الشكل بيحدد اسم الملف",
      "لأن درجة الحرف مينفعش تتجمع ولا تتقسم، فالموديل لازم يحوّل الحروف لأرقام الأول",
      "لأن المتوسط لازم يكون عدد صحيح",
      "لأن الـ output لازم يكون رسم دائري"
     ],
     "a": 1,
     "why": "Average = sum / n works on numbers only. With letters the model needs a mapping from letter to integer first.",
     "whyAr": "المتوسط = المجموع ÷ العدد بيشتغل على الأرقام بس. مع الحروف الموديل محتاج تحويل من حرف لرقم الأول.",
     "sec": "step1"
    },
    {
     "type": "mc",
     "q": "If some students were absent, the decision to count them as zero or ignore them belongs to:",
     "qAr": "لو فيه طلبة غايبين، قرار إنك تحسبهم صفر أو تستبعدهم بيخص:",
     "opts": [
      "step 3, developing the algorithm",
      "step 1, understanding the problem",
      "step 5, testing",
      "step 6, formatting the result"
     ],
     "optsAr": [
      "الخطوة ٣، تطوير الخوارزمية",
      "الخطوة ١، فهم المشكلة",
      "الخطوة ٥، الاختبار",
      "الخطوة ٦، تنسيق الناتج"
     ],
     "a": 1,
     "why": "Handling missing data is part of understanding the problem: both choices are valid and they give different averages.",
     "whyAr": "التعامل مع البيانات الناقصة جزء من فهم المشكلة: الاختيارين سليمين وبيدّوا متوسطات مختلفة.",
     "sec": "step1"
    },
    {
     "type": "mc",
     "q": "An algorithm must be:",
     "qAr": "الخوارزمية لازم تكون:",
     "opts": [
      "lucid, precise, unambiguous, correct in all cases, and it must end",
      "written in Python",
      "as short as possible",
      "drawn as a flowchart"
     ],
     "optsAr": [
      "واضحة ودقيقة وبلا غموض وصح في كل الحالات وبتنتهي",
      "مكتوبة ببايثون",
      "قصيرة قد ما ينفع",
      "مرسومة flowchart"
     ],
     "a": 0,
     "why": "The four conditions are clarity, precision, correctness in all cases, and termination. A language or a drawing is only a representation.",
     "whyAr": "الشروط الأربعة هي الوضوح والدقة والصحة في كل الحالات والانتهاء. واللغة أو الرسم مجرد تمثيل.",
     "sec": "algo"
    },
    {
     "type": "mc",
     "q": "Which statement about pseudocode is correct?",
     "qAr": "أي جملة عن الـ pseudocode صح؟",
     "opts": [
      "It is compiled and run by the computer",
      "It is English-like steps that look like code but are not real code",
      "It must follow Python indentation rules",
      "It replaces the algorithm"
     ],
     "optsAr": [
      "بيتـ compile ويتنفذ على الكمبيوتر",
      "خطوات شبه إنجليزي شكلها كود بس مش كود حقيقي",
      "لازم تمشي قواعد الإزاحة بتاعة بايثون",
      "بيغني عن الخوارزمية"
     ],
     "a": 1,
     "why": "Pseudo means not real: pseudocode expresses the algorithm, and nothing compiles it.",
     "whyAr": "pseudo معناها مش حقيقي: الـ pseudocode بتعبّر عن الخوارزمية، ومفيش حاجة بتعمله compile.",
     "sec": "pseudo"
    },
    {
     "type": "mc",
     "q": "Which keyword list matches the course's pseudocode keywords?",
     "qAr": "أي قائمة كلمات مفتاحية مطابقة لكلمات الـ pseudocode في المادة؟",
     "opts": [
      "INPUT · COMPUTE · PRINT · IF/ELSE · WHILE",
      "def · return · import · class",
      "printf · scanf · malloc",
      "SELECT · FROM · WHERE"
     ],
     "optsAr": [
      "INPUT · COMPUTE · PRINT · IF/ELSE · WHILE",
      "def · return · import · class",
      "printf · scanf · malloc",
      "SELECT · FROM · WHERE"
     ],
     "a": 0,
     "why": "The course list is INPUT, COMPUTE, PRINT, INCREMENT, DECREMENT, IF/ELSE, WHILE, TRUE/FALSE. The others are real languages.",
     "whyAr": "قائمة المادة: INPUT و COMPUTE و PRINT و INCREMENT و DECREMENT و IF/ELSE و WHILE و TRUE/FALSE. والباقي لغات حقيقية.",
     "sec": "pseudo"
    },
    {
     "type": "mc",
     "q": "In a flowchart, the diamond shape is used for:",
     "qAr": "في الـ flowchart، شكل المعيّن بيستخدم لـ:",
     "opts": [
      "start and end",
      "input and output",
      "a process such as addition",
      "a decision or branch, like if/then/else"
     ],
     "optsAr": [
      "البداية والنهاية",
      "الإدخال والإخراج",
      "عملية زي الجمع",
      "قرار أو تفرّع زي if/then/else"
     ],
     "a": 3,
     "why": "The diamond has two exits, TRUE and FALSE, which is exactly a decision.",
     "whyAr": "المعيّن ليه مخرجين، TRUE و FALSE، وده بالظبط القرار.",
     "sec": "flow"
    },
    {
     "type": "mc",
     "q": "Which symbol denotes an input or output operation in a flowchart?",
     "qAr": "أي رمز بيمثل عملية إدخال أو إخراج في الـ flowchart؟",
     "opts": [
      "Oval",
      "Parallelogram",
      "Rectangle",
      "Diamond"
     ],
     "optsAr": [
      "البيضاوي",
      "متوازي الأضلاع",
      "المستطيل",
      "المعيّن"
     ],
     "a": 1,
     "why": "The parallelogram is input/output; the oval is start/end, the rectangle a process, the diamond a decision.",
     "whyAr": "متوازي الأضلاع للإدخال والإخراج، والبيضاوي للبداية والنهاية، والمستطيل للعملية، والمعيّن للقرار.",
     "sec": "flow"
    },
    {
     "type": "mc",
     "q": "For INPUT num1 · INPUT num2 · COMPUTE Result = num1 + num2 · PRINT Result, the model is:",
     "qAr": "في INPUT num1 · INPUT num2 · COMPUTE Result = num1 + num2 · PRINT Result، الموديل هو:",
     "opts": [
      "one addition",
      "one division",
      "two loops",
      "a decision"
     ],
     "optsAr": [
      "جمع واحد",
      "قسمة واحدة",
      "حلقتين",
      "قرار"
     ],
     "a": 0,
     "why": "The only computation is a single addition; the rest is input and output.",
     "whyAr": "الحساب الوحيد هو جمع واحد، والباقي إدخال وإخراج.",
     "sec": "pseudo"
    },
    {
     "type": "mc",
     "q": "The pseudocode checks <span class=\"mth\">IF number MOD 2 == 0</span>. For number = 7 the output is:",
     "qAr": "الـ pseudocode بيفحص IF number MOD 2 == 0. لو الرقم ٧، الناتج:",
     "opts": [
      "Number is Even",
      "Number is Odd",
      "nothing",
      "an error"
     ],
     "optsAr": [
      "Number is Even",
      "Number is Odd",
      "ولا حاجة",
      "خطأ"
     ],
     "a": 1,
     "why": "7 mod 2 = 1, so the condition is false and the ELSE branch prints Odd.",
     "whyAr": "٧ mod ٢ = ١، فالشرط غلط والفرع ELSE بيطبع Odd.",
     "sec": "pseudo"
    },
    {
     "type": "mc",
     "q": "The counting loop is <span class=\"mth\">num = 1</span> then <span class=\"mth\">While num &lt;= 20</span>. How many times is the body executed?",
     "qAr": "حلقة العد بتبدأ num = 1 وبعدها While num أصغر من أو يساوي ٢٠. جسم الحلقة بيتنفذ كام مرة؟",
     "opts": [
      "19",
      "20",
      "21",
      "forever"
     ],
     "optsAr": [
      "١٩",
      "٢٠",
      "٢١",
      "للأبد"
     ],
     "a": 1,
     "why": "num takes the values 1 to 20 inclusive: 20 executions, then the condition fails at 21.",
     "whyAr": "num بياخد القيم من ١ لـ ٢٠ ضمنًا: ٢٠ تنفيذ، وبعدها الشرط يفشل عند ٢١.",
     "sec": "loop"
    },
    {
     "type": "mc",
     "q": "Why is <span class=\"mth\">num &gt;= 20</span> wrong as the loop condition in the count-to-20 flowchart?",
     "qAr": "ليه num أكبر من أو يساوي ٢٠ غلط كشرط للحلقة في رسم العد لـ ٢٠؟",
     "opts": [
      "It prints 20 twice",
      "At num = 1 the condition is false, so the loop body never runs",
      "It makes the program too slow",
      "It needs an oval instead of a diamond"
     ],
     "optsAr": [
      "بيطبع ٢٠ مرتين",
      "عند num = 1 الشرط غلط، فجسم الحلقة مش بيتنفذ ولا مرة",
      "بيخلي البرنامج بطيء",
      "محتاج بيضاوي بدل المعيّن"
     ],
     "a": 1,
     "why": "1 >= 20 is false, so the flow jumps straight to End and prints nothing. The correct condition is &lt;=.",
     "whyAr": "١ أكبر من أو يساوي ٢٠ غلط، فالمسار بيروح على End على طول ومش بيطبع حاجة. الشرط الصح هو أصغر من أو يساوي.",
     "sec": "loop"
    },
    {
     "type": "mc",
     "q": "Compiling is:",
     "qAr": "الـ compiling هي:",
     "opts": [
      "running the program",
      "converting a program into instructions the computer can understand",
      "testing the program with real data",
      "drawing the flowchart"
     ],
     "optsAr": [
      "تشغيل البرنامج",
      "تحويل البرنامج لتعليمات الكمبيوتر يفهمها",
      "اختبار البرنامج ببيانات حقيقية",
      "رسم الـ flowchart"
     ],
     "a": 1,
     "why": "The slides define compiling as the conversion step; running and testing are separate steps.",
     "whyAr": "السلايد بتعرّف الـ compiling كخطوة التحويل، والتشغيل والاختبار خطوات تانية.",
     "sec": "program"
    },
    {
     "type": "mc",
     "q": "The last step of problem solving is:",
     "qAr": "آخر خطوة في حل المشكلة هي:",
     "opts": [
      "compiling",
      "formatting the result into a proper solution of the original problem",
      "choosing a programming language",
      "writing pseudocode"
     ],
     "optsAr": [
      "الـ compiling",
      "تنسيق الناتج في صورة حل مناسب للمشكلة الأصلية",
      "اختيار لغة برمجة",
      "كتابة pseudocode"
     ],
     "a": 1,
     "why": "A correct number in the wrong shape is still a failed answer, so the result goes back to the original problem.",
     "whyAr": "رقم صح في شكل غلط يبقى إجابة فاشلة، فالناتج بيرجع للمشكلة الأصلية.",
     "sec": "steps"
    }
   ]
  },
  {
   "n": 2,
   "id": "l2",
   "title": "البيانات والمعلومات والأنظمة و SDLC",
   "en": "Data, Information, Systems · SDLC",
   "kicker": "المحاضرة ٢ · CHAPTER 1 · INFORMATION SYSTEMS",
   "h1": "من البيانات للقرار: نظم المعلومات ودورة حياة تطويرها",
   "sub": "الفرق بين data و information، والنظام ونظام المعلومات ومكوناته الستة، والسبع مراحل اللي بيتعمل بيها أي نظام.",
   "sections": [
    {
     "id": "data",
     "title": "البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Data <span class=\"g\">البيانات</span></h2>\n  <span class=\"en2\">Lecture 2 · Data and Information</span>\n  <span class=\"lead\">أول فرق في المادة: البيانات مش المعلومات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data</b> are raw facts, values, or observations collected about people, objects, or events. Data are the basic raw materials used to produce meaningful information.</p>\n  </div>\n  <div class=\"ar\"><b>البيانات</b> هي حقائق أو قيم أو ملاحظات خام بتتجمع عن ناس أو أشياء أو أحداث. وهي المادة الخام الأساسية اللي بتتعمل منها المعلومات المفيدة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' table: an employee called Ahmed, age 28, 4 years of experience · Sara, 32, 7 years · Omar, 25, 2 years. Every cell in that table is data, because it is an individual fact that has been collected and recorded.</p>\n  </div>\n  <div class=\"ar\">جدول السلايد: موظف اسمه أحمد، عنده ٢٨ سنة، و٤ سنين خبرة · سارة، ٣٢ سنة، و٧ سنين خبرة · عمر، ٢٥ سنة، وسنتين خبرة. كل خانة في الجدول ده بيانات، لأنها حقيقة فردية اتجمعت واتسجلت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Data alone answers no question. The table tells you nothing until someone processes it — and that is the next section.</p>\n  </div>\n  <div class=\"ar\">البيانات لوحدها مش بتجاوب على سؤال. الجدول مش بيقولك حاجة لحد ما حد يعالجه، وده القسم اللي بعده.</div>\n</div>"
    },
    {
     "id": "info",
     "title": "المعلومات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Information <span class=\"g\">المعلومات</span></h2>\n  <span class=\"en2\">Lecture 2 · Data and Information</span>\n  <span class=\"lead\">اللي بيطلع بعد المعالجة، والفرق اللي بيتسأل عليه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Information</b> is data that has been processed, organized, and given meaning. Information helps us understand facts and make decisions.</p>\n  </div>\n  <div class=\"ar\"><b>المعلومات</b> هي بيانات اتعالجت واتنظمت واتعطت معنى. والمعلومات بتساعدنا نفهم الحقائق ونتخذ قرارات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>On the same employee data, the processed result is: \"Sara is the most experienced employee\", and \"the average age of the employees is 28.3 years\". Those two sentences are information: they are built from the data but they say something the data did not say.</p>\n  </div>\n  <div class=\"ar\">على نفس بيانات الموظفين، الناتج بعد المعالجة: «سارة هي الأكتر خبرة»، و«متوسط أعمار الموظفين ٢٨.٣ سنة». الجملتين دول معلومات: اتبنوا من البيانات، لكنهم بيقولوا حاجة البيانات ما قالتهاش.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>And information leads to a decision: Sara may be selected as the manager because she has the most years of experience. So the chain in this course is always <b>data → processing → information → decision</b>.</p>\n  </div>\n  <div class=\"ar\">والمعلومات بتوصل لقرار: ممكن تختار سارة مديرة لأن عندها أكتر سنين خبرة. فالسلسلة في المادة دايماً: <b>بيانات ← معالجة ← معلومات ← قرار</b>.</div>\n</div>"
    },
    {
     "id": "processing",
     "title": "معالجة البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Data processing <span class=\"g\">معالجة البيانات</span></h2>\n  <span class=\"en2\">Lecture 2 · Data Processing</span>\n  <span class=\"lead\">التعريف، ومثال الأشعة اللي بيوضّح كل خطوة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data processing</b> is the process of collecting, organizing, and transforming raw data to produce meaningful and useful information.</p>\n  </div>\n  <div class=\"ar\"><b>معالجة البيانات</b> هي عملية جمع وتنظيم وتحويل البيانات الخام لإنتاج معلومات مفيدة وذات معنى.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' example is a medical X-ray. Input (data): the X-ray image. Data processing: analyze the image, detect relevant features and patterns, identify possible abnormalities, interpret the findings. Output (information): the X-ray indicates pneumonia.</p>\n  </div>\n  <div class=\"ar\">مثال السلايد أشعة طبية. الـ input (بيانات): صورة الأشعة. المعالجة: تحليل الصورة، واكتشاف الخصائص والأنماط المهمة، وتحديد أي abnormalities محتملة، وتفسير النتايج. والـ output (معلومات): الأشعة بتدل على التهاب رئوي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice that the output is a sentence a doctor can act on, not a table of pixels. That is the test of good processing: the output must be usable for a decision.</p>\n  </div>\n  <div class=\"ar\">لاحظ إن الناتج جملة الدكتور يقدر يتصرف على أساسها، مش جدول بكسلات. وده اختبار المعالجة الكويسة: الناتج لازم ينفع لقرار.</div>\n</div>"
    },
    {
     "id": "systems",
     "title": "الأنظمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Systems <span class=\"g\">الأنظمة</span></h2>\n  <span class=\"en2\">Lecture 2 · Understanding Systems</span>\n  <span class=\"lead\">النظام إيه، ومكوناته التلاتة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>system</b> is a set of interconnected components that work together to achieve a specific goal. Its main components may include <b>inputs</b> (things that enter the system), <b>processes</b> (activities performed by the system) and <b>outputs</b> (results produced by the system).</p>\n  </div>\n  <div class=\"ar\">الـ <b>system</b> مجموعة مكونات مترابطة بتشتغل مع بعض لتحقيق هدف معيّن. ومكوناته الأساسية: <b>inputs</b> (اللي بيدخل النظام)، و<b>processes</b> (الأنشطة اللي بيعملها)، و<b>outputs</b> (النتايج اللي بيطلعها).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Examples of systems in the slides: the university system, the banking system, the healthcare system. Each one takes inputs, does work, and produces results — the same three words as the computer's information processing model.</p>\n  </div>\n  <div class=\"ar\">أمثلة السلايد: نظام الجامعة، والنظام المصرفي، ونظام الرعاية الصحية. كل واحد بياخد مدخلات، وبيعمل شغل، وبيطلع نتايج، وده نفس التلات كلمات بتاعة نموذج معالجة المعلومات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The word that does the work is <b>interconnected</b>: components that do not talk to each other are a pile of parts, not a system.</p>\n  </div>\n  <div class=\"ar\">الكلمة اللي شايلة المعنى هي <b>مترابطة</b>: مكونات مش بتتكلم مع بعض تبقى كومة أجزاء، مش نظام.</div>\n</div>"
    },
    {
     "id": "is",
     "title": "نظم المعلومات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Information systems <span class=\"g\">نظم المعلومات</span></h2>\n  <span class=\"en2\">Lecture 2 · Information Systems</span>\n  <span class=\"lead\">التعريف، والأربع أنشطة، والـ feedback.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>Information System (IS)</b> is a system that collects, processes, stores, and distributes information to support daily business operations, decision making, communication, planning and control, and achieving organizational goals.</p>\n  </div>\n  <div class=\"ar\"><b>نظام المعلومات</b> نظام بيجمع ويعالج ويخزّن ويوزّع المعلومات لدعم العمليات اليومية، واتخاذ القرار، والاتصال، والتخطيط والتحكم، وتحقيق أهداف المؤسسة.</div>\n</div>\n\n<figure class=\"fig\">\n<svg viewBox=\"0 0 340 120\" width=\"100%\" role=\"img\" aria-label=\"Data to information to decision\">\n  <defs><marker id=\"c2a\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"6\" y=\"34\" width=\"74\" height=\"40\" rx=\"9\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"43\" y=\"58\" fill=\"#d7f5ef\" font-size=\"12\" text-anchor=\"middle\">Data</text>\n  <rect x=\"96\" y=\"34\" width=\"88\" height=\"40\" rx=\"9\" fill=\"#20303a\" stroke=\"#4b6b74\"/>\n  <text x=\"140\" y=\"58\" fill=\"#d7f5ef\" font-size=\"11\" text-anchor=\"middle\">Processing</text>\n  <rect x=\"200\" y=\"34\" width=\"86\" height=\"40\" rx=\"9\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"243\" y=\"58\" fill=\"#e6ecff\" font-size=\"11\" text-anchor=\"middle\">Information</text>\n  <rect x=\"296\" y=\"34\" width=\"40\" height=\"40\" rx=\"9\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"316\" y=\"58\" fill=\"#efe6ff\" font-size=\"10\" text-anchor=\"middle\">Dec.</text>\n  <line x1=\"80\" y1=\"54\" x2=\"94\" y2=\"54\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#c2a)\"/>\n  <line x1=\"184\" y1=\"54\" x2=\"198\" y2=\"54\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#c2a)\"/>\n  <line x1=\"286\" y1=\"54\" x2=\"294\" y2=\"54\" stroke=\"#9be7d6\" stroke-width=\"3\" marker-end=\"url(#c2a)\"/>\n</svg>\n<figcaption>السلسلة اللي المادة بتكررها: بيانات، معالجة، معلومات، قرار.</figcaption>\n</figure>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An IS performs <b>four</b> main activities: <b>Input</b> (collects data from different sources) · <b>Processing</b> (transforms data into meaningful information) · <b>Output</b> (produces useful information for users) · <b>Feedback</b> (uses information about the results to improve the system or its activities). Feedback is the fourth one students forget.</p>\n  </div>\n  <div class=\"ar\">نظام المعلومات بيعمل <b>أربع</b> أنشطة أساسية: <b>Input</b> بيجمع البيانات من مصادر مختلفة · <b>Processing</b> بيحوّل البيانات لمعلومات مفيدة · <b>Output</b> بيطلّع معلومات مفيدة للمستخدمين · <b>Feedback</b> بيستخدم معلومات عن النتايج لتحسين النظام أو أنشطته. والـ feedback هو الرابع اللي الطلبة بتنساه.</div>\n</div>"
    },
    {
     "id": "whyis",
     "title": "ليه محتاجين نظم معلومات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Why an IS is needed <span class=\"g\">ليه محتاجين نظم معلومات</span></h2>\n  <span class=\"en2\">Lecture 2 · Why do we need IS?</span>\n  <span class=\"lead\">مثال الجامعة، وكل البيانات اللي بتتدير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Organizations deal with a huge amount of data every day. A university, for example, has to manage student information, courses, registration, grades, attendance, faculty information and financial records.</p>\n  </div>\n  <div class=\"ar\">المؤسسات بتتعامل مع كمية بيانات ضخمة كل يوم. الجامعة مثلًا لازم تدير بيانات الطلبة، والمقررات، والتسجيل، والدرجات، والحضور، وبيانات أعضاء هيئة التدريس، والسجلات المالية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An Information System helps the organization manage this data efficiently and turn it into useful information. Without it, the same records live in paper files, spreadsheets and people's heads, and nobody can answer a question across all of them.</p>\n  </div>\n  <div class=\"ar\">نظام المعلومات بيساعد المؤسسة تدير البيانات دي بكفاءة وتحوّلها لمعلومات مفيدة. ومن غيره، نفس السجلات بتعيش في ورق وإكسلات ودماغ ناس، ومحدش يقدر يجاوب على سؤال بيجمعهم كلهم.</div>\n</div>"
    },
    {
     "id": "components",
     "title": "مكونات نظام المعلومات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Components of an IS <span class=\"g\">مكونات نظام المعلومات</span></h2>\n  <span class=\"en2\">Lecture 2 · Components</span>\n  <span class=\"lead\">ستة مكونات، مش مكون واحد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides list six components of an information system: <b>people · hardware · software · data · procedures · networks</b>. The exam question is usually \"which of these is <i>not</i> a component\", so learn the six as a set.</p>\n  </div>\n  <div class=\"ar\">السلايد بتسرد ستة مكونات لنظام المعلومات: <b>الناس · الهاردوير · السوفتوير · البيانات · الإجراءات · الشبكات</b>. وسؤال الامتحان غالبًا «أي واحد من دول مش مكوّن»، فاحفظ الستة كمجموعة.</div>\n</div>\n\n<figure class=\"fig\">\n<svg viewBox=\"0 0 340 190\" width=\"100%\" role=\"img\" aria-label=\"Six components of an information system\">\n  <rect x=\"8\" y=\"8\" width=\"100\" height=\"52\" rx=\"10\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"58\" y=\"30\" fill=\"#d7f5ef\" font-size=\"12\" text-anchor=\"middle\">People</text>\n  <text x=\"58\" y=\"46\" fill=\"#9fc9c2\" font-size=\"9\" text-anchor=\"middle\">users · managers</text>\n  <rect x=\"120\" y=\"8\" width=\"100\" height=\"52\" rx=\"10\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"170\" y=\"30\" fill=\"#e6ecff\" font-size=\"12\" text-anchor=\"middle\">Hardware</text>\n  <text x=\"170\" y=\"46\" fill=\"#aab6dd\" font-size=\"9\" text-anchor=\"middle\">PC · server · scanner</text>\n  <rect x=\"232\" y=\"8\" width=\"100\" height=\"52\" rx=\"10\" fill=\"#20303a\" stroke=\"#4b6b74\"/>\n  <text x=\"282\" y=\"30\" fill=\"#d7f5ef\" font-size=\"12\" text-anchor=\"middle\">Software</text>\n  <text x=\"282\" y=\"46\" fill=\"#9fc9c2\" font-size=\"9\" text-anchor=\"middle\">OS · DBMS · apps</text>\n  <rect x=\"8\" y=\"74\" width=\"100\" height=\"52\" rx=\"10\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"58\" y=\"96\" fill=\"#efe6ff\" font-size=\"12\" text-anchor=\"middle\">Data</text>\n  <text x=\"58\" y=\"112\" fill=\"#c3b0e0\" font-size=\"9\" text-anchor=\"middle\">the raw material</text>\n  <rect x=\"120\" y=\"74\" width=\"100\" height=\"52\" rx=\"10\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"170\" y=\"96\" fill=\"#d7f5ef\" font-size=\"12\" text-anchor=\"middle\">Procedures</text>\n  <text x=\"170\" y=\"112\" fill=\"#9fc9c2\" font-size=\"9\" text-anchor=\"middle\">rules to use it</text>\n  <rect x=\"232\" y=\"74\" width=\"100\" height=\"52\" rx=\"10\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"282\" y=\"96\" fill=\"#e6ecff\" font-size=\"12\" text-anchor=\"middle\">Networks</text>\n  <text x=\"282\" y=\"112\" fill=\"#aab6dd\" font-size=\"9\" text-anchor=\"middle\">LAN · Wi-Fi · Internet</text>\n  <text x=\"170\" y=\"152\" fill=\"#9fc9c2\" font-size=\"10\" text-anchor=\"middle\">the six work together, none is optional</text>\n</svg>\n<figcaption>المكونات الستة كما في السلايد. لو واحد غاب، النظام مش نظام معلومات كامل.</figcaption>\n</figure>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The next four sections take them in the slides' order: people, then hardware and software, then data and procedures, then networks.</p>\n  </div>\n  <div class=\"ar\">الأقسام الأربعة الجاية بتاخدهم بترتيب السلايد: الناس، بعدها الهاردوير والسوفتوير، بعدها البيانات والإجراءات، بعدها الشبكات.</div>\n</div>"
    },
    {
     "id": "people",
     "title": "الناس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>People <span class=\"g\">الناس</span></h2>\n  <span class=\"en2\">Lecture 2 · Components</span>\n  <span class=\"lead\">المكوّن اللي بيمسك كل حاجة تانية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>People</b> are an essential part of an information system. They include system users, managers, employees, customers, system analysts, programmers and database administrators.</p>\n  </div>\n  <div class=\"ar\"><b>الناس</b> جزء أساسي في نظام المعلومات. ومنهم مستخدمو النظام، والمديرين، والموظفين، والعملاء، ومحللي النظم، والمبرمجين، ومسؤولي قواعد البيانات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In the university system: students use the system to register courses, instructors enter grades, employees manage student records, and managers use reports for decision making. Four different roles on one system, and each one sees a different part of it.</p>\n  </div>\n  <div class=\"ar\">في نظام الجامعة: الطلبة بيستخدموا النظام لتسجيل المقررات، والدكاترة بيدخلوا الدرجات، والموظفين بيديروا سجلات الطلبة، والمديرين بيستخدموا التقارير لاتخاذ القرار. أربع أدوار مختلفة على نظام واحد، وكل دور بيشوف جزء مختلف منه.</div>\n</div>"
    },
    {
     "id": "hwsw",
     "title": "الهاردوير والسوفتوير",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Hardware and software <span class=\"g\">الهاردوير والسوفتوير</span></h2>\n  <span class=\"en2\">Lecture 2 · Components</span>\n  <span class=\"lead\">الجهاز اللي بتلمسه، والبرامج اللي بتقول له يعمل إيه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Hardware</b> is the physical devices used by an information system: computers, servers, printers, smartphones, barcode scanners, storage devices and network devices.</p>\n  </div>\n  <div class=\"ar\"><b>الهاردوير</b> هي الأجهزة المادية اللي بيستخدمها نظام المعلومات: كمبيوترات، سيرفرات، طابعات، سمارت فونز، ماسحات باركود، أجهزة تخزين، وأجهزة شبكة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Software</b> is a set of programs that tells the hardware what to do: operating systems, database management systems, web applications, mobile applications and enterprise systems.</p>\n  </div>\n  <div class=\"ar\"><b>السوفتوير</b> مجموعة برامج بتقول للهاردوير يعمل إيه: أنظمة التشغيل، وأنظمة إدارة قواعد البيانات، وتطبيقات الويب، وتطبيقات الموبايل، وأنظمة المؤسسات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The split is the one from lecture 1: hardware is the device, software is the set of instructions. A server without software is a box; software without hardware is a file that never runs.</p>\n  </div>\n  <div class=\"ar\">والفرق هو نفس فرق المحاضرة الأولى: الهاردوير هو الجهاز، والسوفتوير هو التعليمات. سيرفر من غير سوفتوير يبقى صندوق، وسوفتوير من غير هاردوير يبقى ملف مش بيشتغل.</div>\n</div>"
    },
    {
     "id": "dataproc",
     "title": "البيانات والإجراءات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Data and procedures <span class=\"g\">البيانات والإجراءات</span></h2>\n  <span class=\"en2\">Lecture 2 · Components</span>\n  <span class=\"lead\">المادة الخام، والقواعد اللي بتحكم استخدامها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data</b> is the raw material of an information system: student ID, student name, product price, customer phone number, sales quantity. The system stores and processes this data to produce useful information.</p>\n  </div>\n  <div class=\"ar\"><b>البيانات</b> هي المادة الخام لنظام المعلومات: رقم الطالب، واسمه، وسعر المنتج، وتليفون العميل، وكمية المبيعات. والنظام بيخزّن ويعالج البيانات دي لإنتاج معلومات مفيدة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Procedures</b> are the rules and instructions that explain how the system should be used. In the university registration system: the student logs in, selects available courses, the system checks prerequisites, the system checks course capacity, and the registration is completed.</p>\n  </div>\n  <div class=\"ar\"><b>الإجراءات</b> هي القواعد والتعليمات اللي بتوضّح إزاي النظام يتستخدم. في نظام تسجيل الجامعة: الطالب بيدخل، ويختار المقررات المتاحة، والنظام بيشيك على المتطلبات السابقة، وبيشيك على سعة المقرر، والتسجيل بيكتمل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Procedures are what make the system used correctly and consistently: the same five steps for every student, every time. Change the order, and two students with the same case get different answers.</p>\n  </div>\n  <div class=\"ar\">الإجراءات هي اللي بتخلي النظام يتستخدم صح وبشكل متسق: نفس الخمس خطوات لكل طالب، كل مرة. ولو غيّرت الترتيب، طالبين بنفس الحالة هيطلع لهم جوابين مختلفين.</div>\n</div>"
    },
    {
     "id": "networks",
     "title": "الشبكات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Networks <span class=\"g\">الشبكات</span></h2>\n  <span class=\"en2\">Lecture 2 · Components</span>\n  <span class=\"lead\">اللي بيخلي الأجهزة تتكلم مع بعض.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Networks</b> allow different devices and systems to communicate and exchange data: local area networks (LAN), Wi-Fi, the Internet, and mobile networks.</p>\n  </div>\n  <div class=\"ar\"><b>الشبكات</b> بتخلي الأجهزة والأنظمة المختلفة تتواصل وتبدّل البيانات: الشبكات المحلية LAN، والواي فاي، والإنترنت، وشبكات الموبايل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' example: a student uses the Internet to access the university's learning management system from home. Without the network component, that same system would only work on a machine inside the campus.</p>\n  </div>\n  <div class=\"ar\">مثال السلايد: طالب بيستخدم الإنترنت للوصول لنظام إدارة التعلم بتاع الجامعة من البيت. ومن غير مكوّن الشبكة، نفس النظام كان هيشتغل بس على جهاز جوه الحرم الجامعي.</div>\n</div>"
    },
    {
     "id": "decisions",
     "title": "نظم المعلومات واتخاذ القرار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>An IS and decision making <span class=\"g\">نظم المعلومات واتخاذ القرار</span></h2>\n  <span class=\"en2\">Lecture 2 · Information Systems and Decision Making</span>\n  <span class=\"lead\">المثال اللي بيوضّح ليه النظام مش مجرد مخزن.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' sales example: product A sold 300 units, product B 100 units, product C 20 units. The manager uses this information to decide which products should be reordered.</p>\n  </div>\n  <div class=\"ar\">مثال المبيعات في السلايد: منتج A اتباع منه ٣٠٠ وحدة، ومنتج B مية، ومنتج C عشرين. المدير بيستخدم المعلومات دي ليقرر أنهي منتجات يعيد طلبها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So the information system does not simply store data. It helps managers understand what is happening and make better decisions — which is the same data → information → decision chain, now with money on it.</p>\n  </div>\n  <div class=\"ar\">يعني نظام المعلومات مش مجرد بيخزّن بيانات. هو بيساعد المديرين يفهموا اللي بيحصل ويتخذوا قرارات أحسن، وده نفس سلسلة بيانات ← معلومات ← قرار، بس المرة دي بفلوس.</div>\n</div>"
    },
    {
     "id": "sdlc",
     "title": "دورة حياة تطوير النظام",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>SDLC and its seven phases <span class=\"g\">دورة حياة تطوير النظام</span></h2>\n  <span class=\"en2\">Lecture 2 · SDLC</span>\n  <span class=\"lead\">سبع مراحل، وكل مرحلة ليها سؤال واحد بتجاوب عليه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>SDLC</b> is a structured process used to develop an information system. It describes the major activities involved in planning a system, understanding requirements, designing the solution, building the system, checking it, putting it into operation, and maintaining it over time.</p>\n  </div>\n  <div class=\"ar\"><b>SDLC</b> عملية منظمة لتطوير نظام معلومات. وبتوصف الأنشطة الأساسية: التخطيط للنظام، وفهم المتطلبات، وتصميم الحل، وبناء النظام، والتحقق منه، وتشغيله، وصيانته مع الوقت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' running example: a university registers courses manually and wants an online system where students view available courses, register online, check prerequisites and receive their schedules. SDLC is the roadmap that answers \"how does the university develop this system?\".</p>\n  </div>\n  <div class=\"ar\">مثال السلايد: جامعة بتسجّل المقررات يدويًا، وعايزة نظام أونلاين يشوف فيه الطالب المقررات المتاحة، ويسجّل أونلاين، ويشيك على المتطلبات السابقة، ويستلم جدوله. والـ SDLC هو خريطة الطريق اللي بتجاوب: الجامعة تطوّر النظام ده إزاي؟</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Phase</th><th>What happens</th><th>Question it answers</th></tr>\n    <tr><td>1 Planning</td><td>identify the problem, define goals, check feasibility</td><td>Is it needed, and can we build it?</td></tr>\n    <tr><td>2 Analysis</td><td>study the current system, collect requirements</td><td>What should the system do?</td></tr>\n    <tr><td>3 Design</td><td>interfaces, database, processes, architecture, security</td><td>How will it work?</td></tr>\n    <tr><td>4 Development</td><td>code, database, interfaces, integration</td><td>How do we build it?</td></tr>\n    <tr><td>5 Testing</td><td>test functions, fix defects, verify requirements</td><td>Does it work correctly?</td></tr>\n    <tr><td>6 Implementation</td><td>install, transfer data, train users, support</td><td>How is it introduced and used?</td></tr>\n    <tr><td>7 Maintenance</td><td>fix, update, improve, support over time</td><td>How do we keep it useful?</td></tr>\n  </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>SDLC is not only for software developers: managers define business goals, analysts collect requirements, designers shape the solution, developers build it, testers check it, and users live with it.</p>\n  </div>\n  <div class=\"ar\">الـ SDLC مش للمبرمجين بس: المديرين بيحددوا أهداف العمل، والمحللين بيجمعوا المتطلبات، والمصممين بيشكلوا الحل، والمطورين بيبنوه، والمختبرين بيتأكدوا منه، والمستخدمين بيعيشوا معاه.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 2 · quick review</span>\n  <span class=\"lead\">الفرق بين البيانات والمعلومات، والمكونات الستة، والسبع مراحل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: data are raw facts, information is processed data with meaning, and processing is what turns one into the other · a system is interconnected components working to a goal · an IS collects, processes, stores and distributes information, with four activities including feedback · six components: people, hardware, software, data, procedures, networks · SDLC has seven phases, each answering one question.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: البيانات حقائق خام، والمعلومات بيانات اتعالجت وخدت معنى، والمعالجة هي اللي بتحوّل واحد للتاني · النظام مكونات مترابطة بتشتغل لهدف · نظام المعلومات بيجمع ويعالج ويخزّن ويوزّع، وأربع أنشطة فيها الـ feedback · ستة مكونات: ناس، هاردوير، سوفتوير، بيانات، إجراءات، شبكات · والـ SDLC سبع مراحل، كل واحدة بتجاوب على سؤال واحد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Seven mistakes: calling data \"information\" because it is in a table · forgetting the feedback activity · listing five components and dropping networks or procedures · treating procedures as \"optional documentation\" · mixing up Analysis (\"what\") with Design (\"how\") · putting Development before Design · and calling Maintenance the last phase but never using it in the answer.</p>\n  </div>\n  <div class=\"ar\">سبع غلطات: تسمي البيانات «معلومات» لأنها في جدول · تنسى نشاط الـ feedback · تعدّ خمسة مكونات وتنسى الشبكات أو الإجراءات · تعتبر الإجراءات «توثيق اختياري» · تخلط بين Analysis (إيه) و Design (إزاي) · تحط Development قبل Design · وتسمي Maintenance آخر مرحلة ومتستخدمهاش في الإجابة.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Data are best described as:",
     "qAr": "البيانات توصف بأنها:",
     "opts": [
      "processed facts with meaning",
      "raw facts, values or observations collected about people, objects or events",
      "the output of an information system",
      "a decision"
     ],
     "optsAr": [
      "حقائق معالجة وليها معنى",
      "حقائق أو قيم أو ملاحظات خام بتتجمع عن ناس أو أشياء أو أحداث",
      "مخرجات نظام المعلومات",
      "قرار"
     ],
     "a": 1,
     "why": "The slides define data as the raw material: individual facts that have been collected and recorded.",
     "whyAr": "السلايد بتعرّف البيانات كالمادة الخام: حقائق فردية اتجمعت واتسجلت.",
     "sec": "data"
    },
    {
     "type": "mc",
     "q": "Information is:",
     "qAr": "المعلومات هي:",
     "opts": [
      "data that has been processed, organized and given meaning",
      "any stored file",
      "a collection of raw values",
      "the hardware that holds data"
     ],
     "optsAr": [
      "بيانات اتعالجت واتنظمت واتعطت معنى",
      "أي ملف متخزن",
      "مجموعة قيم خام",
      "الهاردوير اللي شايل البيانات"
     ],
     "a": 0,
     "why": "Information is data after processing, organizing and giving meaning; it helps understand facts and make decisions.",
     "whyAr": "المعلومات هي البيانات بعد المعالجة والتنظيم وإعطاء المعنى، وبتساعد على فهم الحقائق واتخاذ القرارات.",
     "sec": "info"
    },
    {
     "type": "mc",
     "q": "On the employee table, which of these is <b>information</b> rather than data?",
     "qAr": "في جدول الموظفين، أي واحدة من دول <b>معلومات</b> مش بيانات؟",
     "opts": [
      "Sara, 32",
      "the average age of the employees is 28.3 years",
      "Omar, 25, 2 years",
      "Ahmed, 28"
     ],
     "optsAr": [
      "سارة، ٣٢",
      "متوسط أعمار الموظفين ٢٨.٣ سنة",
      "عمر، ٢٥، سنتين خبرة",
      "أحمد، ٢٨"
     ],
     "a": 1,
     "why": "The average is computed from the data, so it says something the raw cells did not say.",
     "whyAr": "المتوسط محسوب من البيانات، فهو بيقول حاجة الخانات الخام ما قالتهاش.",
     "sec": "info"
    },
    {
     "type": "mc",
     "q": "Data processing is the process of:",
     "qAr": "معالجة البيانات هي عملية:",
     "opts": [
      "storing data forever",
      "collecting, organizing and transforming raw data to produce meaningful information",
      "deleting old records",
      "printing reports"
     ],
     "optsAr": [
      "تخزين البيانات للأبد",
      "جمع وتنظيم وتحويل البيانات الخام لإنتاج معلومات مفيدة",
      "حذف السجلات القديمة",
      "طباعة التقارير"
     ],
     "a": 1,
     "why": "That is the slides' definition of data processing.",
     "whyAr": "ده تعريف السلايد لمعالجة البيانات.",
     "sec": "processing"
    },
    {
     "type": "mc",
     "q": "In the X-ray example, the input, the processing and the output are:",
     "qAr": "في مثال الأشعة، الـ input والـ processing والـ output هم:",
     "opts": [
      "the image · analyzing features and abnormalities · the conclusion that it indicates pneumonia",
      "the doctor · the machine · the report",
      "the hospital · the patient · the bill",
      "the pixels · the screen · the printer"
     ],
     "optsAr": [
      "الصورة · تحليل الخصائص وال abnormalities · استنتاج إنها بتدل على التهاب رئوي",
      "الدكتور · الجهاز · التقرير",
      "المستشفى · المريض · الفاتورة",
      "البكسلات · الشاشة · الطابعة"
     ],
     "a": 0,
     "why": "The slides give exactly that chain: X-ray image in, analysis, and the finding as information out.",
     "whyAr": "السلايد بتدي نفس السلسلة: صورة الأشعة تدخل، تحليل، والنتيجة تطلع كمعلومات.",
     "sec": "processing"
    },
    {
     "type": "mc",
     "q": "A system is:",
     "qAr": "النظام هو:",
     "opts": [
      "a single program",
      "a set of interconnected components that work together to achieve a specific goal",
      "a database table",
      "any computer"
     ],
     "optsAr": [
      "برنامج واحد",
      "مجموعة مكونات مترابطة بتشتغل مع بعض لتحقيق هدف معيّن",
      "جدول في قاعدة بيانات",
      "أي كمبيوتر"
     ],
     "a": 1,
     "why": "Interconnected components plus a goal is the definition; inputs, processes and outputs are its main parts.",
     "whyAr": "مكونات مترابطة زائد هدف هو التعريف، والمدخلات والعمليات والمخرجات أجزاؤه الأساسية.",
     "sec": "systems"
    },
    {
     "type": "mc",
     "q": "An information system is a system that:",
     "qAr": "نظام المعلومات هو نظام:",
     "opts": [
      "only stores data",
      "collects, processes, stores and distributes information to support operations, decisions, communication, planning and goals",
      "replaces people in an organization",
      "runs only on a server"
     ],
     "optsAr": [
      "بيخزّن البيانات بس",
      "بيجمع ويعالج ويخزّن ويوزّع المعلومات لدعم العمليات والقرارات والاتصال والتخطيط والأهداف",
      "بيستبدل الناس في المؤسسة",
      "بيشتغل على سيرفر بس"
     ],
     "a": 1,
     "why": "That is the definition in the slides, and it lists five things the system supports.",
     "whyAr": "ده تعريف السلايد، وبيعدّد خمس حاجات النظام بيدعمها.",
     "sec": "is"
    },
    {
     "type": "mc",
     "q": "Which are the four main activities an information system performs?",
     "qAr": "إيه الأربع أنشطة الأساسية لنظام المعلومات؟",
     "opts": [
      "input, processing, output, feedback",
      "planning, analysis, design, development",
      "read, write, update, delete",
      "collect, print, sell, buy"
     ],
     "optsAr": [
      "input و processing و output و feedback",
      "planning و analysis و design و development",
      "read و write و update و delete",
      "collect و print و sell و buy"
     ],
     "a": 0,
     "why": "Input collects, processing transforms, output produces information for users, and feedback improves the system.",
     "whyAr": "الـ input بيجمع، والـ processing بيحوّل، والـ output بيطلّع معلومات للمستخدمين، والـ feedback بيحسّن النظام.",
     "sec": "is"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> one of the six components of an information system?",
     "qAr": "أي واحد <b>مش</b> من المكونات الستة لنظام المعلومات؟",
     "opts": [
      "procedures",
      "networks",
      "marketing",
      "people"
     ],
     "optsAr": [
      "الإجراءات",
      "الشبكات",
      "التسويق",
      "الناس"
     ],
     "a": 2,
     "why": "The six are people, hardware, software, data, procedures and networks. Marketing is a business function, not a component.",
     "whyAr": "الستة هم: الناس والهاردوير والسوفتوير والبيانات والإجراءات والشبكات. والتسويق وظيفة في العمل مش مكوّن.",
     "sec": "components"
    },
    {
     "type": "mc",
     "q": "In the university system, students registering courses and instructors entering grades is an example of the component:",
     "qAr": "في نظام الجامعة، تسجيل الطلبة للمقررات وإدخال الدكاترة للدرجات مثال على مكوّن:",
     "opts": [
      "hardware",
      "software",
      "people",
      "data"
     ],
     "optsAr": [
      "الهاردوير",
      "السوفتوير",
      "الناس",
      "البيانات"
     ],
     "a": 2,
     "why": "The slides use exactly this example under People, listing users, managers, employees, analysts, programmers and DBAs.",
     "whyAr": "السلايد بتستخدم المثال ده تحت الناس، وبتعدّد المستخدمين والمديرين والموظفين والمحللين والمبرمجين ومسؤولي قواعد البيانات.",
     "sec": "people"
    },
    {
     "type": "mc",
     "q": "Barcode scanners, servers and storage devices belong to:",
     "qAr": "ماسحات الباركود والسيرفرات وأجهزة التخزين تتبع:",
     "opts": [
      "software",
      "hardware",
      "procedures",
      "networks"
     ],
     "optsAr": [
      "السوفتوير",
      "الهاردوير",
      "الإجراءات",
      "الشبكات"
     ],
     "a": 1,
     "why": "Hardware is the physical devices used by the system.",
     "whyAr": "الهاردوير هي الأجهزة المادية اللي بيستخدمها النظام.",
     "sec": "hwsw"
    },
    {
     "type": "mc",
     "q": "Software in an information system is:",
     "qAr": "السوفتوير في نظام المعلومات هو:",
     "opts": [
      "the physical devices",
      "a set of programs that tells the hardware what to do",
      "the rules for using the system",
      "the people who run it"
     ],
     "optsAr": [
      "الأجهزة المادية",
      "مجموعة برامج بتقول للهاردوير يعمل إيه",
      "قواعد استخدام النظام",
      "الناس اللي بيشغلوه"
     ],
     "a": 1,
     "why": "Operating systems, DBMSs, web, mobile and enterprise applications are the examples given.",
     "whyAr": "أنظمة التشغيل وأنظمة إدارة قواعد البيانات وتطبيقات الويب والموبايل وأنظمة المؤسسات هي الأمثلة المذكورة.",
     "sec": "hwsw"
    },
    {
     "type": "mc",
     "q": "Procedures are:",
     "qAr": "الإجراءات هي:",
     "opts": [
      "the raw data stored in the system",
      "the rules and instructions that explain how the system should be used",
      "the network cables",
      "the programs that run the hardware"
     ],
     "optsAr": [
      "البيانات الخام المخزنة",
      "القواعد والتعليمات اللي بتوضّح إزاي النظام يتستخدم",
      "كابلات الشبكة",
      "البرامج اللي بتشغّل الهاردوير"
     ],
     "a": 1,
     "why": "In registration: log in, select courses, check prerequisites, check capacity, complete. Same steps every time.",
     "whyAr": "في التسجيل: ادخل، اختار المقررات، شيك على المتطلبات، شيك على السعة، أتم التسجيل. نفس الخطوات كل مرة.",
     "sec": "dataproc"
    },
    {
     "type": "mc",
     "q": "Networks as a component exist to:",
     "qAr": "الشبكات كمكوّن موجودة عشان:",
     "opts": [
      "store data permanently",
      "let different devices and systems communicate and exchange data",
      "train the users",
      "define business goals"
     ],
     "optsAr": [
      "تخزين البيانات بشكل دائم",
      "تخلي الأجهزة والأنظمة المختلفة تتواصل وتبدّل البيانات",
      "تدرّب المستخدمين",
      "تحدد أهداف العمل"
     ],
     "a": 1,
     "why": "LAN, Wi-Fi, the Internet and mobile networks; the slides' example is a student reaching the LMS from home.",
     "whyAr": "LAN والواي فاي والإنترنت وشبكات الموبايل، ومثال السلايد طالب بيوصل لنظام التعلم من البيت.",
     "sec": "networks"
    },
    {
     "type": "mc",
     "q": "In the sales example (A 300, B 100, C 20 units), the information is used to:",
     "qAr": "في مثال المبيعات (A ٣٠٠، B ١٠٠، C ٢٠ وحدة)، المعلومات بتستخدم عشان:",
     "opts": [
      "calculate the average price",
      "decide which products should be reordered",
      "train the employees",
      "design the interface"
     ],
     "optsAr": [
      "حساب متوسط السعر",
      "تقرير أنهي منتجات يعيد طلبها",
      "تدريب الموظفين",
      "تصميم الواجهة"
     ],
     "a": 1,
     "why": "The slides use it to show that an IS does not simply store data; it supports decisions.",
     "whyAr": "السلايد بتستخدمه لتوضيح إن النظام مش بيخزّن بس، هو بيدعم القرارات.",
     "sec": "info"
    },
    {
     "type": "mc",
     "q": "SDLC is:",
     "qAr": "الـ SDLC هو:",
     "opts": [
      "a programming language",
      "a structured process used to develop an information system",
      "a database design tool",
      "the maintenance team"
     ],
     "optsAr": [
      "لغة برمجة",
      "عملية منظمة لتطوير نظام معلومات",
      "أداة لتصميم قواعد البيانات",
      "فريق الصيانة"
     ],
     "a": 1,
     "why": "It is the roadmap covering planning through maintenance.",
     "whyAr": "هي خريطة الطريق من التخطيط لحد الصيانة.",
     "sec": "sdlc"
    },
    {
     "type": "mc",
     "q": "Which phase answers the question \"What should the system do?\"?",
     "qAr": "أنهي مرحلة بتجاوب على سؤال «النظام يعمل إيه؟»؟",
     "opts": [
      "Planning",
      "Analysis",
      "Design",
      "Testing"
     ],
     "optsAr": [
      "التخطيط",
      "التحليل",
      "التصميم",
      "الاختبار"
     ],
     "a": 1,
     "why": "Analysis studies the current system and determines the requirements, so it answers what. Design answers how.",
     "whyAr": "التحليل بيدرس النظام الحالي ويحدد المتطلبات، فبيجاوب «إيه». والتصميم بيجاوب «إزاي».",
     "sec": "sdlc"
    },
    {
     "type": "mc",
     "q": "Which phase answers \"How will the system work?\" and covers interfaces, database, processes, architecture and security?",
     "qAr": "أنهي مرحلة بتجاوب «النظام هيشتغل إزاي؟» وبتغطي الواجهات وقاعدة البيانات والعمليات والهيكل والأمان؟",
     "opts": [
      "Analysis",
      "Design",
      "Development",
      "Implementation"
     ],
     "optsAr": [
      "التحليل",
      "التصميم",
      "التطوير",
      "التنفيذ"
     ],
     "a": 1,
     "why": "Design defines how, on the basis of the requirements from Analysis.",
     "whyAr": "التصميم بيحدد «إزاي» على أساس متطلبات التحليل.",
     "sec": "sdlc"
    },
    {
     "type": "mc",
     "q": "Installing the system, transferring existing data and training users happen in:",
     "qAr": "تركيب النظام ونقل البيانات الحالية وتدريب المستخدمين بيحصلوا في:",
     "opts": [
      "Design",
      "Testing",
      "Implementation",
      "Maintenance"
     ],
     "optsAr": [
      "التصميم",
      "الاختبار",
      "التنفيذ",
      "الصيانة"
     ],
     "a": 2,
     "why": "Implementation is when the tested system enters the real environment and becomes available to users.",
     "whyAr": "التنفيذ هو لما النظام المختبر يدخل البيئة الحقيقية ويبقى متاح للمستخدمين.",
     "sec": "sdlc"
    },
    {
     "type": "mc",
     "q": "Correcting errors and adding new features after users start using the system is:",
     "qAr": "تصحيح الأخطاء وإضافة ميزات جديدة بعد ما المستخدمين يبدأوا يستخدموا النظام هو:",
     "opts": [
      "Maintenance",
      "Development",
      "Analysis",
      "Planning"
     ],
     "optsAr": [
      "الصيانة",
      "التطوير",
      "التحليل",
      "التخطيط"
     ],
     "a": 0,
     "why": "Maintenance keeps the system useful, reliable and up to date after implementation.",
     "whyAr": "الصيانة بتخلي النظام مفيد وموثوق وحديث بعد التنفيذ.",
     "sec": "sdlc"
    },
    {
     "type": "mc",
     "q": "Which pair is in the correct SDLC order?",
     "qAr": "أنهي زوج بالترتيب الصح في الـ SDLC؟",
     "opts": [
      "Design then Analysis",
      "Development then Design",
      "Analysis then Design",
      "Testing then Development"
     ],
     "optsAr": [
      "التصميم بعدين التحليل",
      "التطوير بعدين التصميم",
      "التحليل بعدين التصميم",
      "الاختبار بعدين التطوير"
     ],
     "a": 2,
     "why": "Requirements (Analysis) must exist before the solution is designed, and design before code.",
     "whyAr": "المتطلبات (التحليل) لازم توجد قبل تصميم الحل، والتصميم قبل الكود.",
     "sec": "sdlc"
    },
    {
     "type": "mc",
     "q": "Why is feedback listed as one of the four IS activities?",
     "qAr": "ليه الـ feedback واحد من الأربع أنشطة؟",
     "opts": [
      "Because it stores the data",
      "Because it uses information about the results to improve the system or its activities",
      "Because it replaces testing",
      "Because it prints reports"
     ],
     "optsAr": [
      "لأنه بيخزّن البيانات",
      "لأنه بيستخدم معلومات عن النتايج لتحسين النظام أو أنشطته",
      "لأنه بيغني عن الاختبار",
      "لأنه بيطبع التقارير"
     ],
     "a": 1,
     "why": "Feedback closes the loop: results go back into the system as input for improvement.",
     "whyAr": "الـ feedback بيقفل الدايرة: النتايج بترجع للنظام كمدخل للتحسين.",
     "sec": "whyis"
    }
   ]
  },
  {
   "n": 3,
   "id": "l3",
   "title": "قواعد البيانات",
   "en": "Databases",
   "kicker": "المحاضرة ٣ · CHAPTER 1 · DATABASES",
   "h1": "قواعد البيانات: من الورق للجداول المترابطة",
   "sub": "تطور التخزين، ونظام قاعدة البيانات ومكوناته، والسلامة والأمان، والقاعدة العلائقية وعملياتها. (مبنية من عناوين السلايدات لأن المصدر سكان غير مقروء.)",
   "sections": [
    {
     "id": "intro",
     "title": "قاعدة البيانات إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What a database is <span class=\"g\">قاعدة البيانات إيه</span></h2>\n  <span class=\"en2\">Lecture 3 · Introduction</span>\n  <span class=\"lead\">المحاضرة دي أقصر من اللي قبلها، والسبب مكتوب هنا.</span>\n</div>\n<div class=\"flag\">\n  <div class=\"ft\">ليه المحاضرة دي أقصر من غيرها</div>\n  <p dir=\"ltr\">The source file for this lecture is a <b>scanned PDF</b> whose text layer is unreadable, so this lecture is built from the slide <b>titles only</b> plus the fragments of text that could be recovered. The other lectures are written from their full slide text. When the original file arrives, this lecture will be deepened without changing the rest.</p>\n  <div class=\"ar\">ملف المحاضرة دي PDF <b>سكان</b> ونصه غير مقروء، فالمحاضرة مبنية من <b>عناوين السلايدات</b> بس، زائد الأجزاء اللي قدرنا نقراها. باقي المحاضرات مكتوبة من نص السلايدات كامل. ولما يوصل الملف الأصلي، المحاضرة دي هتتعمّق من غير ما نلمس الباقي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>database</b> is an organized collection of stored data. The point of the word \"organized\" is that the data can be accessed, managed and updated: it is not a pile of files, it is a structure built for retrieval.</p>\n  </div>\n  <div class=\"ar\"><b>قاعدة البيانات</b> تجميعة منظمة من البيانات المخزنة. وأهم كلمة هي «منظمة»: يعني البيانات ينفع تتaccessed وتتدار وتتحدث، فهي مش كومة ملفات، هي هيكل مبني للاسترجاع.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture's six headings: evolution of data storage · database systems and their components · data integrity and security · relational databases · basic database operations · real-life applications of databases. Each one is a section here.</p>\n  </div>\n  <div class=\"ar\">عناوين المحاضرة الستة: تطور تخزين البيانات · نظم قواعد البيانات ومكوناتها · سلامة البيانات وأمنها · قواعد البيانات العلائقية · عمليات قواعد البيانات الأساسية · تطبيقات واقعية. وكل عنوان قسم هنا.</div>\n</div>"
    },
    {
     "id": "evolution",
     "title": "تطور تخزين البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Evolution of data storage <span class=\"g\">تطور تخزين البيانات</span></h2>\n  <span class=\"en2\">Lecture 3 · Evolution of Data Storage</span>\n  <span class=\"lead\">من الورق للملفات لقواعد البيانات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In a <b>paper-based</b> system, data is recorded and stored in physical documents. Records may be lost or damaged, searching is manual, and the same record exists in more than one place.</p>\n  </div>\n  <div class=\"ar\">في النظام <b>الورقي</b>، البيانات بتتسجل وتتخزن في مستندات مادية. والسجلات ممكن تضيع أو تتلف، والبحث يدوي، ونفس السجل موجود في أكتر من مكان.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Then came <b>file-based</b> systems: the data moved to computer files, one file per application. Faster than paper, but every department kept its own copy, so the copies drifted apart and the same student could have two different records.</p>\n  </div>\n  <div class=\"ar\">وبعدها أنظمة <b>الملفات</b>: البيانات انتقلت لملفات على الكمبيوتر، ملف لكل تطبيق. أسرع من الورق، بس كل قسم بيفضل محتفظ بنسخته، فالنسخ بتختلف مع الوقت، ونفس الطالب ممكن يكون ليه سجلين مختلفين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Database systems</b> emerged to solve exactly that: one organized store, shared by all the applications, with controlled access. The slides' phrase is that database systems emerged to provide a shared, controlled environment for related data.</p>\n  </div>\n  <div class=\"ar\"><b>نظم قواعد البيانات</b> ظهرت لحل المشكلة دي بالظبط: مخزن منظم واحد، كل التطبيقات بتشاركه، والوصول ليه متحكم فيه. وعبارة السلايد إن نظم قواعد البيانات ظهرت لتوفير بيئة مشتركة ومتحكم فيها للبيانات المرتبطة.</div>\n</div>"
    },
    {
     "id": "dbsystem",
     "title": "نظم قواعد البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Database systems <span class=\"g\">نظم قواعد البيانات</span></h2>\n  <span class=\"en2\">Lecture 3 · Database Systems</span>\n  <span class=\"lead\">النظام = قاعدة بيانات + برنامج + ناس + إجراءات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>database system</b> is an environment that includes a database and the software and people that manage and use it. It helps organizations manage related data and make it available to the right users.</p>\n  </div>\n  <div class=\"ar\"><b>نظام قاعدة البيانات</b> بيئة بتشمل قاعدة البيانات، والبرنامج والناس اللي بيديروها ويستخدموها. وبتعين المؤسسة تدير البيانات المرتبطة وتخليها متاحة للمستخدمين الصح.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' example: a university database system allows authorized users to access the student database. The word <b>authorized</b> is doing work here: not every user sees every record.</p>\n  </div>\n  <div class=\"ar\">مثال السلايد: نظام قاعدة بيانات الجامعة بيسمح للمستخدمين المصرّح لهم بالوصول لقاعدة بيانات الطلبة. وكلمة <b>مصرّح</b> شايلة معنى مهم: مش كل مستخدم بيشوف كل سجل.</div>\n</div>"
    },
    {
     "id": "components",
     "title": "المكونات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Components of a database system <span class=\"g\">مكونات نظام قاعدة البيانات</span></h2>\n  <span class=\"en2\">Lecture 3 · Components</span>\n  <span class=\"lead\">أربعة مكونات، والـ DBMS هو اللي بيفرق.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The main components: the <b>database</b> (the organized collection of stored data) · the <b>DBMS</b> (the software used to create, manage and access the database) · the <b>users</b> (who access the database through the DBMS) · and the <b>procedures</b> that control how it is used.</p>\n  </div>\n  <div class=\"ar\">المكونات الأساسية: <b>قاعدة البيانات</b> (التجميعة المنظمة من البيانات) · و<b>الـ DBMS</b> (البرنامج اللي بيتستخدم لإنشاء وإدارة والوصول لقاعدة البيانات) · و<b>المستخدمون</b> (اللي بيوصلوا للقاعدة عن طريق الـ DBMS) · و<b>الإجراءات</b> اللي بتحكم طريقة الاستخدام.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice that the user never touches the database directly: the path is always user → DBMS → database. That single sentence explains why the DBMS exists at all.</p>\n  </div>\n  <div class=\"ar\">لاحظ إن المستخدم عمره ما بيلمس قاعدة البيانات مباشرة: المسار دايماً مستخدم ← DBMS ← قاعدة بيانات. والجملة دي لوحدها بتفسّر ليه الـ DBMS موجود أصلًا.</div>\n</div>"
    },
    {
     "id": "dbms",
     "title": "الـ DBMS",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>What the DBMS does <span class=\"g\">الـ DBMS بيعمل إيه</span></h2>\n  <span class=\"en2\">Lecture 3 · DBMS</span>\n  <span class=\"lead\">البرنامج اللي بينك وبين البيانات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>DBMS</b> is the software used to create, store, retrieve, update and manage data in a database. It allows users and applications to work with the data without knowing how the bytes are stored on the disk.</p>\n  </div>\n  <div class=\"ar\"><b>الـ DBMS</b> هو البرنامج اللي بيتستخدم لإنشاء وتخزين واسترجاع وتحديث وإدارة البيانات في قاعدة البيانات. وبيسمح للمستخدمين والتطبيقات يشتغلوا على البيانات من غير ما يعرفوا البايتات متخزنة إزاي على الهارد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It also carries the rules: who may read, who may modify, and what counts as valid data. That is why data integrity and data security are discussed as part of the same system, not as a separate topic.</p>\n  </div>\n  <div class=\"ar\">وبيشيل القواعد كمان: مين يقرا، ومين يعدّل، وإيه اللي يعتبر بيانات صحيحة. وعشان كده سلامة البيانات وأمنها بيتكلموا عنهم كجزء من نفس النظام، مش موضوع منفصل.</div>\n</div>"
    },
    {
     "id": "integrity",
     "title": "سلامة البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Data integrity <span class=\"g\">سلامة البيانات</span></h2>\n  <span class=\"en2\">Lecture 3 · Data Integrity and Security</span>\n  <span class=\"lead\">البيانات صح ومتسقة وصالحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data integrity</b> ensures that stored data is accurate, consistent and valid. Three words: accurate (it matches reality), consistent (it does not contradict itself elsewhere), valid (it obeys the rules of its field).</p>\n  </div>\n  <div class=\"ar\"><b>سلامة البيانات</b> بتضمن إن البيانات المخزنة دقيقة ومتسقة وصالحة. وتلات كلمات: دقيقة (مطابقة للواقع)، ومتسقة (مش متناقضة مع مكان تاني)، وصالحة (بتحترم قواعد حقلها).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' example: a student's grade must be stored correctly. If the same grade appears as 75 in one table and 57 in another, the data is not consistent, and every report built on it is suspect.</p>\n  </div>\n  <div class=\"ar\">مثال السلايد: درجة الطالب لازم تتخزن صح. ولو نفس الدرجة ظاهرة ٧٥ في جدول و٥٧ في جدول تاني، البيانات مش متسقة، وكل تقرير مبني عليها مشكوك فيه.</div>\n</div>"
    },
    {
     "id": "security",
     "title": "أمن البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Data security <span class=\"g\">أمن البيانات</span></h2>\n  <span class=\"en2\">Lecture 3 · Data Integrity and Security</span>\n  <span class=\"lead\">مين مسموح له يلمس البيانات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data security</b> protects data from unauthorized access or modification. The slides' example: only authorized staff can modify student grades.</p>\n  </div>\n  <div class=\"ar\"><b>أمن البيانات</b> بيحمي البيانات من الوصول أو التعديل غير المصرّح بيه. ومثال السلايد: الموظفين المصرّح لهم بس هما اللي يقدروا يعدّلوا درجات الطلبة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Integrity and security are different failures. Integrity fails when correct users enter wrong data; security fails when the wrong users enter data. A system needs both, and one does not give you the other.</p>\n  </div>\n  <div class=\"ar\">السلامة والأمان فشلين مختلفين. السلامة بتفشل لما مستخدم صح يدخل بيانات غلط، والأمان بيفشل لما مستخدم غلط يدخل بيانات. والنظام محتاج الاتنين، وواحد منهم مش بيدي التاني.</div>\n</div>"
    },
    {
     "id": "relational",
     "title": "قواعد البيانات العلائقية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Relational databases <span class=\"g\">قواعد البيانات العلائقية</span></h2>\n  <span class=\"en2\">Lecture 3 · Relational Databases</span>\n  <span class=\"lead\">جداول، صفوف، أعمدة، وجداول مترابطة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>relational database</b> organizes data into <b>tables</b>. Each table stores data about a specific subject, tables consist of rows and columns, and different tables can be related to each other.</p>\n  </div>\n  <div class=\"ar\"><b>قاعدة البيانات العلائقية</b> بتنظم البيانات في <b>جداول</b>. كل جدول بيخزّن بيانات عن موضوع معيّن، والجداول بتتكون من صفوف وأعمدة، والجداول المختلفة ينفع تترابط مع بعض.</div>\n</div>\n\n<figure class=\"fig\">\n<svg viewBox=\"0 0 340 180\" width=\"100%\" role=\"img\" aria-label=\"Two related tables: students and grades\">\n  <rect x=\"6\" y=\"10\" width=\"150\" height=\"150\" rx=\"8\" fill=\"#0f2027\" stroke=\"#2f6f78\"/>\n  <rect x=\"6\" y=\"10\" width=\"150\" height=\"26\" rx=\"8\" fill=\"#12303a\"/>\n  <text x=\"81\" y=\"28\" fill=\"#d7f5ef\" font-size=\"11\" text-anchor=\"middle\">Students</text>\n  <line x1=\"6\" y1=\"36\" x2=\"156\" y2=\"36\" stroke=\"#2f6f78\"/>\n  <line x1=\"66\" y1=\"10\" x2=\"66\" y2=\"160\" stroke=\"#2f6f78\"/>\n  <text x=\"36\" y=\"52\" fill=\"#9fc9c2\" font-size=\"10\" text-anchor=\"middle\">ID</text>\n  <text x=\"111\" y=\"52\" fill=\"#9fc9c2\" font-size=\"10\" text-anchor=\"middle\">Name</text>\n  <text x=\"36\" y=\"76\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">1</text>\n  <text x=\"111\" y=\"76\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">Sara</text>\n  <text x=\"36\" y=\"100\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">2</text>\n  <text x=\"111\" y=\"100\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">Omar</text>\n  <rect x=\"184\" y=\"10\" width=\"150\" height=\"150\" rx=\"8\" fill=\"#0f2027\" stroke=\"#4a5f9e\"/>\n  <rect x=\"184\" y=\"10\" width=\"150\" height=\"26\" rx=\"8\" fill=\"#1b2440\"/>\n  <text x=\"259\" y=\"28\" fill=\"#e6ecff\" font-size=\"11\" text-anchor=\"middle\">Grades</text>\n  <line x1=\"184\" y1=\"36\" x2=\"334\" y2=\"36\" stroke=\"#4a5f9e\"/>\n  <line x1=\"244\" y1=\"10\" x2=\"244\" y2=\"160\" stroke=\"#4a5f9e\"/>\n  <text x=\"214\" y=\"52\" fill=\"#aab6dd\" font-size=\"10\" text-anchor=\"middle\">ID</text>\n  <text x=\"289\" y=\"52\" fill=\"#aab6dd\" font-size=\"10\" text-anchor=\"middle\">Grade</text>\n  <text x=\"214\" y=\"76\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">1</text>\n  <text x=\"289\" y=\"76\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">75</text>\n  <text x=\"214\" y=\"100\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">2</text>\n  <text x=\"289\" y=\"100\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">88</text>\n  <text x=\"170\" y=\"176\" fill=\"#9fc9c2\" font-size=\"9\" text-anchor=\"middle\">related by ID</text>\n</svg>\n<figcaption>جدولين مربوطين بعمود ID: الجداول بتترابط، ومش بتتكرر.</figcaption>\n</figure>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' hospital example: separate tables for patients, doctors and appointments. Each table describes one subject, and the relationship between them is what makes the database useful.</p>\n  </div>\n  <div class=\"ar\">مثال المستشفى في السلايد: جداول منفصلة للمرضى والأطباء والمواعيد. كل جدول بيوصف موضوع واحد، والعلاقة بينهم هي اللي بتخلي قاعدة البيانات مفيدة.</div>\n</div>"
    },
    {
     "id": "tables",
     "title": "الجداول والصفوف والأعمدة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Tables, rows and columns <span class=\"g\">الجداول والصفوف والأعمدة</span></h2>\n  <span class=\"en2\">Lecture 3 · Tables</span>\n  <span class=\"lead\">كل حاجة في مكانها المعلوم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>table</b> is a collection of related data organized into rows and columns. Each table represents a specific subject. <b>Columns</b> describe the types of data (ID, name, grade), and <b>rows</b> contain individual entries (one student per row).</p>\n  </div>\n  <div class=\"ar\"><b>الجدول</b> تجميعة بيانات مرتبطة منظمة في صفوف وأعمدة. وكل جدول بيمثّل موضوع معيّن. و<b>الأعمدة</b> بتوصف أنواع البيانات (رقم، اسم، درجة)، و<b>الصفوف</b> فيها الإدخالات الفردية (طالب في كل صف).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So the vocabulary maps like this: table = subject, column = field, row = record. A record is one complete thing (one student), and a field is one property of it (that student's name).</p>\n  </div>\n  <div class=\"ar\">فالمصطلحات بتترجم كده: الجدول = موضوع، والعمود = field، والصف = record. والـ record هو شيء كامل واحد (طالب واحد)، والـ field خاصية واحدة فيه (اسم الطالب ده).</div>\n</div>"
    },
    {
     "id": "operations",
     "title": "العمليات الأساسية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Basic database operations <span class=\"g\">عمليات قواعد البيانات الأساسية</span></h2>\n  <span class=\"en2\">Lecture 3 · Basic Operations</span>\n  <span class=\"lead\">الإضافة والاسترجاع والتحديث والحذف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The basic operations the slides list: add new data, retrieve data, update existing records, and manage the data (including deleting what is no longer needed). Every database application you will ever use is built on these four.</p>\n  </div>\n  <div class=\"ar\">العمليات الأساسية اللي السلايد بتسردها: إضافة بيانات جديدة، واسترجاع البيانات، وتحديث السجلات الموجودة، وإدارة البيانات (ومنها حذف اللي مش محتاجينه). وأي تطبيق قاعدة بيانات هتستخدمه مبني على الأربعة دول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In SQL, the language of relational databases, a retrieval looks like <span class=\"mth\">SELECT * FROM Students;</span> — read it as \"select everything from the Students table\". The star means all columns.</p>\n  </div>\n  <div class=\"ar\">في SQL، لغة قواعد البيانات العلائقية، الاسترجاع شكله <span class=\"mth\">SELECT * FROM Students;</span> وبيتقرا «اختار كل حاجة من جدول الطلبة». والنجمة معناها كل الأعمدة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Note the order of the words: what you want first (SELECT), then where it comes from (FROM). Writing it the other way round is the most common beginner mistake.</p>\n  </div>\n  <div class=\"ar\">خد بالك من ترتيب الكلمات: اللي عايزه الأول (SELECT)، بعدها مصدره (FROM). وكتابتها بالعكس هي أشهر غلطة للمبتدئين.</div>\n</div>"
    },
    {
     "id": "apps",
     "title": "تطبيقات واقعية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Real-life applications <span class=\"g\">تطبيقات واقعية</span></h2>\n  <span class=\"en2\">Lecture 3 · Real-Life Applications</span>\n  <span class=\"lead\">قواعد البيانات في كل حاجة حواليك.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last heading in the slides is real-life applications of databases: a university (students, courses, grades), a hospital (patients, doctors, appointments), a bank (accounts, transactions), and a shop (products, orders, customers).</p>\n  </div>\n  <div class=\"ar\">آخر عنوان في السلايد تطبيقات واقعية لقواعد البيانات: جامعة (طلبة، مقررات، درجات)، ومستشفى (مرضى، أطباء، مواعيد)، وبنك (حسابات، معاملات)، ومحل (منتجات، أوردرات، عملاء).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The common shape in all four: many related tables, each about one subject, connected by shared columns, with controlled access for different users.</p>\n  </div>\n  <div class=\"ar\">الشكل المشترك في الأربعة: جداول كتير مترابطة، كل واحد عن موضوع، ومربوطة بأعمدة مشتركة، والوصول ليها متحكم فيه لمستخدمين مختلفين.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 3 · quick review</span>\n  <span class=\"lead\">المحاضرة في صفحة، وأقصر من غيرها بسبب المصدر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: a database is an organized collection of stored data · a database system = database + DBMS + users + procedures · data integrity is accurate, consistent, valid data; data security is protection from unauthorized access · a relational database stores data in related tables of rows and columns · the four basic operations are add, retrieve, update, delete · and <span class=\"mth\">SELECT * FROM Students;</span> retrieves everything from the students table.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: قاعدة البيانات تجميعة منظمة من البيانات المخزنة · ونظام قاعدة البيانات = قاعدة بيانات + DBMS + مستخدمين + إجراءات · وسلامة البيانات معناها بيانات دقيقة ومتسقة وصالحة، وأمن البيانات حمايتها من الوصول غير المصرّح · وقاعدة البيانات العلائقية بتخزّن البيانات في جداول مترابطة من صفوف وأعمدة · والعمليات الأربعة: إضافة واسترجاع وتحديث وحذف · وSELECT بترجّع كل حاجة من جدول الطلبة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Five mistakes: mixing up integrity (wrong data from the right people) with security (data reached by the wrong people) · calling a DBMS a database · forgetting that users reach the data through the DBMS, not directly · describing a relational database as \"files\" instead of tables · and writing SQL with FROM before SELECT.</p>\n  </div>\n  <div class=\"ar\">خمس غلطات: تخلط بين السلامة (بيانات غلط من ناس صح) والأمان (بيانات وصلها ناس غلط) · وتسمي الـ DBMS قاعدة بيانات · وتنسى إن المستخدم بيوصل للبيانات عن طريق الـ DBMS مش مباشرة · وتوصف القاعدة العلائقية بأنها «ملفات» بدل جداول · وتكتب SQL بـ FROM قبل SELECT.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A database is:",
     "qAr": "قاعدة البيانات هي:",
     "opts": [
      "an organized collection of stored data",
      "a single text file",
      "a programming language",
      "a physical document"
     ],
     "optsAr": [
      "تجميعة منظمة من البيانات المخزنة",
      "ملف نصي واحد",
      "لغة برمجة",
      "مستند مادي"
     ],
     "a": 0,
     "why": "The word that matters is organized: the data can be accessed, managed and updated.",
     "whyAr": "الكلمة المهمة هي «منظمة»: البيانات ينفع تتaccessed وتتدار وتتحدث.",
     "sec": "intro"
    },
    {
     "type": "mc",
     "q": "In a paper-based system, the main problems are:",
     "qAr": "في النظام الورقي، المشاكل الأساسية هي:",
     "opts": [
      "records may be lost or damaged and searching is manual",
      "the data is too well organized",
      "there are no users",
      "the database is too fast"
     ],
     "optsAr": [
      "السجلات ممكن تضيع أو تتلف والبحث يدوي",
      "البيانات منظمة زيادة",
      "مفيش مستخدمين",
      "قاعدة البيانات سريعة زيادة"
     ],
     "a": 0,
     "why": "Paper documents can be lost or damaged, and every search is manual.",
     "whyAr": "المستندات الورقية ممكن تضيع أو تتلف، وكل بحث فيها يدوي.",
     "sec": "evolution"
    },
    {
     "type": "mc",
     "q": "Why did file-based systems still have a problem?",
     "qAr": "ليه أنظمة الملفات كان فيها مشكلة برضه؟",
     "opts": [
      "Files were slower than paper",
      "Each application kept its own copy, so copies drifted apart",
      "They could not store numbers",
      "They had no screens"
     ],
     "optsAr": [
      "الملفات كانت أبطأ من الورق",
      "كل تطبيق كان بيحتفظ بنسخته، فالنسخ بتبعد عن بعض",
      "مكانتش بتخزن أرقام",
      "مكانش ليها شاشات"
     ],
     "a": 1,
     "why": "Duplicate copies in different departments lead to inconsistent records for the same person.",
     "whyAr": "النسخ المكررة في أقسام مختلفة بتوصل لسجلات غير متسقة لنفس الشخص.",
     "sec": "evolution"
    },
    {
     "type": "mc",
     "q": "A database system is:",
     "qAr": "نظام قاعدة البيانات هو:",
     "opts": [
      "an environment that includes a database and the software and people that manage and use it",
      "only the stored data",
      "a spreadsheet",
      "a network cable"
     ],
     "optsAr": [
      "بيئة بتشمل قاعدة البيانات والبرنامج والناس اللي بيديروها ويستخدموها",
      "البيانات المخزنة بس",
      "شيت إكسيل",
      "كابل شبكة"
     ],
     "a": 0,
     "why": "The slides define it as an environment around the database, not just the data.",
     "whyAr": "السلايد بتعرّفه كبيئة حوالين قاعدة البيانات، مش البيانات بس.",
     "sec": "dbsystem"
    },
    {
     "type": "mc",
     "q": "In the university example, the word that limits who can see the data is:",
     "qAr": "في مثال الجامعة، الكلمة اللي بتحدد مين يشوف البيانات هي:",
     "opts": [
      "authorized",
      "relational",
      "automatic",
      "digital"
     ],
     "optsAr": [
      "مصرّح",
      "علائقي",
      "تلقائي",
      "رقمي"
     ],
     "a": 0,
     "why": "A university database system allows authorized users to access the student database.",
     "whyAr": "نظام قاعدة بيانات الجامعة بيسمح للمستخدمين المصرّح لهم بالوصول لقاعدة بيانات الطلبة.",
     "sec": "security"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> a main component of a database system?",
     "qAr": "أي واحد <b>مش</b> مكوّن أساسي في نظام قاعدة البيانات؟",
     "opts": [
      "database",
      "DBMS",
      "users",
      "printer driver"
     ],
     "optsAr": [
      "قاعدة البيانات",
      "الـ DBMS",
      "المستخدمون",
      "تعريف الطابعة"
     ],
     "a": 3,
     "why": "The components are the database, the DBMS, the users and the procedures.",
     "whyAr": "المكونات هي قاعدة البيانات والـ DBMS والمستخدمون والإجراءات.",
     "sec": "components"
    },
    {
     "type": "mc",
     "q": "The DBMS is:",
     "qAr": "الـ DBMS هو:",
     "opts": [
      "the stored data itself",
      "the software used to create, manage and access the database",
      "the person who designs tables",
      "the network"
     ],
     "optsAr": [
      "البيانات المخزنة نفسها",
      "البرنامج اللي بيتستخدم لإنشاء وإدارة والوصول لقاعدة البيانات",
      "الشخص اللي بيصمم الجداول",
      "الشبكة"
     ],
     "a": 1,
     "why": "It is software, and users reach the database through it.",
     "whyAr": "هو برنامج، والمستخدمون بيوصلوا للقاعدة عن طريقه.",
     "sec": "dbms"
    },
    {
     "type": "mc",
     "q": "How does a user reach the data?",
     "qAr": "المستخدم بيوصل للبيانات إزاي؟",
     "opts": [
      "directly, by opening the file",
      "through the DBMS",
      "through the printer",
      "through the network cable"
     ],
     "optsAr": [
      "مباشرة بفتح الملف",
      "عن طريق الـ DBMS",
      "عن طريق الطابعة",
      "عن طريق كابل الشبكة"
     ],
     "a": 1,
     "why": "The path is always user → DBMS → database.",
     "whyAr": "المسار دايماً مستخدم ← DBMS ← قاعدة بيانات.",
     "sec": "dbms"
    },
    {
     "type": "mc",
     "q": "Data integrity means the stored data is:",
     "qAr": "سلامة البيانات معناها إن البيانات المخزنة:",
     "opts": [
      "accurate, consistent and valid",
      "encrypted",
      "small",
      "backed up daily"
     ],
     "optsAr": [
      "دقيقة ومتسقة وصالحة",
      "مشفرة",
      "صغيرة",
      "بتاخد نسخة احتياطية يوميًا"
     ],
     "a": 0,
     "why": "Those are the three words the slides use for integrity.",
     "whyAr": "دي التلات كلمات اللي السلايد بتستخدمها للسلامة.",
     "sec": "integrity"
    },
    {
     "type": "mc",
     "q": "Which situation is a <b>security</b> failure rather than an integrity failure?",
     "qAr": "أي موقف ده فشل في <b>الأمان</b> مش في السلامة؟",
     "opts": [
      "A grade typed as 57 instead of 75 by the instructor",
      "An unauthorized person changing a student's grade",
      "A missing row in a report",
      "A duplicate student name"
     ],
     "optsAr": [
      "درجة اتكتبت ٥٧ بدل ٧٥ بواسطة الدكتور",
      "شخص غير مصرّح له عدّل درجة طالب",
      "صف ناقص في تقرير",
      "اسم طالب متكرر"
     ],
     "a": 1,
     "why": "Security is about unauthorized access or modification; a typo by an authorized user is an integrity problem.",
     "whyAr": "الأمان عن الوصول أو التعديل غير المصرّح؛ والغلطة من مستخدم مصرّح مشكلة سلامة.",
     "sec": "security"
    },
    {
     "type": "mc",
     "q": "A relational database organizes data into:",
     "qAr": "قاعدة البيانات العلائقية بتنظم البيانات في:",
     "opts": [
      "tables of rows and columns",
      "one long text file",
      "folders of documents",
      "images"
     ],
     "optsAr": [
      "جداول من صفوف وأعمدة",
      "ملف نصي طويل",
      "فولدرات مستندات",
      "صور"
     ],
     "a": 0,
     "why": "Tables consist of rows and columns, and different tables can be related.",
     "whyAr": "الجداول بتتكون من صفوف وأعمدة، والجداول المختلفة ينفع تترابط.",
     "sec": "relational"
    },
    {
     "type": "mc",
     "q": "In a table, a row represents:",
     "qAr": "في الجدول، الصف بيمثّل:",
     "opts": [
      "a type of data",
      "one individual entry (a record)",
      "the table name",
      "a relationship between tables"
     ],
     "optsAr": [
      "نوع بيانات",
      "إدخال فردي واحد (record)",
      "اسم الجدول",
      "علاقة بين جدولين"
     ],
     "a": 1,
     "why": "Columns describe the types of data; rows contain individual entries.",
     "whyAr": "الأعمدة بتوصف أنواع البيانات، والصفوف فيها الإدخالات الفردية.",
     "sec": "tables"
    },
    {
     "type": "mc",
     "q": "A column in a table describes:",
     "qAr": "العمود في الجدول بيوصف:",
     "opts": [
      "one student",
      "the type of data (a field)",
      "the whole database",
      "the DBMS version"
     ],
     "optsAr": [
      "طالب واحد",
      "نوع البيانات (field)",
      "قاعدة البيانات كلها",
      "إصدار الـ DBMS"
     ],
     "a": 1,
     "why": "Column = field = type of data; row = record = one entry.",
     "whyAr": "العمود = field = نوع البيانات؛ والصف = record = إدخال واحد.",
     "sec": "tables"
    },
    {
     "type": "mc",
     "q": "Which of these is one of the basic database operations?",
     "qAr": "أي واحدة من دول من عمليات قواعد البيانات الأساسية؟",
     "opts": [
      "compiling",
      "retrieving data",
      "drawing a flowchart",
      "installing Windows"
     ],
     "optsAr": [
      "الـ compiling",
      "استرجاع البيانات",
      "رسم flowchart",
      "تركيب ويندوز"
     ],
     "a": 1,
     "why": "The operations are add, retrieve, update and manage/delete data.",
     "whyAr": "العمليات هي إضافة واسترجاع وتحديث وإدارة/حذف البيانات.",
     "sec": "operations"
    },
    {
     "type": "mc",
     "q": "In SQL, <span class=\"mth\">SELECT * FROM Students;</span> means:",
     "qAr": "في SQL، <span class=\"mth\">SELECT * FROM Students;</span> معناها:",
     "opts": [
      "delete the Students table",
      "retrieve all columns from the Students table",
      "create a new table called Students",
      "count the rows"
     ],
     "optsAr": [
      "امسح جدول الطلبة",
      "استرجع كل الأعمدة من جدول الطلبة",
      "اعمل جدول جديد اسمه Students",
      "عُدّ الصفوف"
     ],
     "a": 1,
     "why": "SELECT names what you want and FROM names the table; the star means all columns.",
     "whyAr": "SELECT بتحدد اللي عايزه و FROM بتحدد الجدول، والنجمة معناها كل الأعمدة.",
     "sec": "operations"
    },
    {
     "type": "mc",
     "q": "Why is this lecture shorter than the others?",
     "qAr": "ليه المحاضرة دي أقصر من غيرها؟",
     "opts": [
      "Because databases are a small topic",
      "Because the source file is a scan whose text cannot be read, so it is built from the slide titles",
      "Because the doctor cancelled the lecture",
      "Because it is a revision lecture"
     ],
     "optsAr": [
      "لأن قواعد البيانات موضوع صغير",
      "لأن ملف المصدر سكان ونصه مش مقروء، فمبنية من عناوين السلايدات",
      "لأن الدكتور ألغى المحاضرة",
      "لأنها محاضرة مراجعة"
     ],
     "a": 1,
     "why": "The app states this openly so the shorter lecture is not mistaken for the full content.",
     "whyAr": "التطبيق بيقول ده صريح عشان المحاضرة الأقصر ما تتفسرش إنها المحتوى الكامل.",
     "sec": "recap"
    }
   ]
  },
  {
   "n": 4,
   "id": "l4",
   "title": "تحليل البيانات",
   "en": "Data Analysis",
   "kicker": "المحاضرة ٤ · CHAPTER 1 · DATA ANALYSIS",
   "h1": "تحليل البيانات: من الأرقام الخام للرسم اللي بيحكي",
   "sub": "أنواع البيانات، وخطوات التحليل الستة، وتنظيف البيانات، والإحصاء الوصفي (متوسط ووسيط ومنوال)، والرسومات.",
   "sections": [
    {
     "id": "what",
     "title": "تحليل البيانات إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What data analysis is <span class=\"g\">تحليل البيانات إيه</span></h2>\n  <span class=\"en2\">Lecture 4 · Introduction to Data Analysis</span>\n  <span class=\"lead\">من بيانات خام لأدلة بتدعم قرار.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Data are collected in many fields — education, healthcare, business — but raw data alone may not provide clear answers to important questions. <b>Data analysis</b> is the systematic process of examining data to identify useful information, discover patterns, and draw meaningful conclusions.</p>\n  </div>\n  <div class=\"ar\">البيانات بتتجمع في مجالات كتير: التعليم والصحة والأعمال، لكن البيانات الخام لوحدها ممكن ما تدّيش إجابات واضحة على أسئلة مهمة. و<b>تحليل البيانات</b> هو العملية المنظمة لفحص البيانات لتحديد معلومات مفيدة، واكتشاف أنماط، واستخلاص نتايج ليها معنى.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It helps transform raw data into <b>evidence</b> that can be used to understand situations and support decisions. The slides' running example is COVID-19 patient data analysis.</p>\n  </div>\n  <div class=\"ar\">وبيساعد على تحويل البيانات الخام لـ<b>أدلة</b> ينفع تستخدمها لفهم المواقف ودعم القرارات. ومثال السلايد الأساسي هو تحليل بيانات مرضى كوفيد تسعة عشر.</div>\n</div>"
    },
    {
     "id": "objectives",
     "title": "الأهداف والأهمية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Objectives and importance <span class=\"g\">الأهداف والأهمية</span></h2>\n  <span class=\"en2\">Lecture 4 · Objectives · Importance</span>\n  <span class=\"lead\">خمسة أهداف وخمس فوائد، وكلهم بيتسألوا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Main objectives</b>: summarization (present data in a simple, understandable form) · comparison (identify similarities and differences between groups) · pattern identification (discover repeated behaviors or trends) · relationship analysis (examine how variables are related) · decision support (use analytical results to support informed decisions).</p>\n  </div>\n  <div class=\"ar\"><b>الأهداف الأساسية</b>: التلخيص (تقديم البيانات في شكل بسيط ومفهوم) · المقارنة (تحديد التشابه والاختلاف بين المجموعات) · اكتشاف الأنماط (السلوكيات أو الاتجاهات المتكررة) · تحليل العلاقات (فحص علاقة المتغيرات ببعض) · دعم القرار (استخدام النتايج لدعم قرارات مدروسة).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Importance</b>: simplify data (convert large amounts into an understandable form) · discover insights (patterns, trends, relationships) · detect problems (unusual results or areas that need attention) · support decisions (use evidence to choose actions) · improve planning (use results to plan future actions).</p>\n  </div>\n  <div class=\"ar\"><b>الأهمية</b>: تبسيط البيانات (تحويل كميات كبيرة لشكل مفهوم) · اكتشاف رؤى (أنماط واتجاهات وعلاقات) · كشف المشاكل (نتايج غريبة أو مناطق محتاجة انتباه) · دعم القرارات (استخدام الأدلة لاختيار أفعال) · تحسين التخطيط (استخدام النتايج لتخطيط خطوات جاية).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Objectives answer \"what are we trying to do\", importance answers \"why bother\". In an exam question that lists five items, check which list you are being asked about.</p>\n  </div>\n  <div class=\"ar\">الأهداف بتجاوب «بنحاول نعمل إيه»، والأهمية بتجاوب «ليه نتعب أصلًا». وفي سؤال بيعدّد خمس حاجات، بص هو بيسأل عن أنهي قائمة.</div>\n</div>"
    },
    {
     "id": "applications",
     "title": "التطبيقات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Applications of data analysis <span class=\"g\">تطبيقات تحليل البيانات</span></h2>\n  <span class=\"en2\">Lecture 4 · Applications</span>\n  <span class=\"lead\">خمس مجالات، ونفس الهدف في كل واحد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Education: analyze grades and attendance to understand student performance. Healthcare: analyze patient data to study health trends and evaluate treatments. Business: analyze sales data to understand customer demand and product performance. Banking: analyze financial transactions to identify unusual activity. Transportation: analyze traffic data to identify congestion patterns and improve traffic planning.</p>\n  </div>\n  <div class=\"ar\">التعليم: تحليل الدرجات والحضور لفهم أداء الطلبة. والصحة: تحليل بيانات المرضى لدراسة الاتجاهات الصحية وتقييم العلاج. والأعمال: تحليل بيانات المبيعات لفهم طلب العملاء وأداء المنتجات. والبنوك: تحليل المعاملات المالية لتحديد النشاط غير العادي. والمواصلات: تحليل بيانات المرور لتحديد أنماط الزحام وتحسين التخطيط المروري.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The application differs across fields, but the main goal is the same: obtain useful insights from data.</p>\n  </div>\n  <div class=\"ar\">التطبيق بيختلف من مجال لمجال، لكن الهدف واحد: الحصول على رؤى مفيدة من البيانات.</div>\n</div>"
    },
    {
     "id": "types",
     "title": "أنواع البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Types of data <span class=\"g\">أنواع البيانات</span></h2>\n  <span class=\"en2\">Lecture 4 · Types of Data</span>\n  <span class=\"lead\">رقمية ولا فئوية، والفرق بيحدد إيه اللي ينفع تحسبه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Numerical data</b> is expressed as numbers and can be used in calculations such as averages and totals: student age 18, 19, 20 · exam score 75, 80, 90.</p>\n  </div>\n  <div class=\"ar\"><b>البيانات الرقمية</b> بتتعبّر بأرقام وينفع تستخدم في حسابات زي المتوسطات والمجاميع: عمر الطالب ١٨ و١٩ و٢٠ · درجة الامتحان ٧٥ و٨٠ و٩٠.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Categorical data</b> represents groups or categories and is summarized by counting the number of items in each category: attendance status Present/Absent · exam result Pass/Fail.</p>\n  </div>\n  <div class=\"ar\"><b>البيانات الفئوية</b> بتمثّل مجموعات أو فئات وبتتلخص بعدّ عدد العناصر في كل فئة: حالة الحضور حاضر/غايب · نتيجة الامتحان ناجح/راسب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This split decides which statistics are allowed: you can compute a mean of numbers, but you can only count categories. The slides' true/false question makes exactly this point.</p>\n  </div>\n  <div class=\"ar\">التقسيم ده بيحدد أنهي إحصاءات مسموحة: ينفع تحسب متوسط أرقام، لكن الفئات بتتعدّ بس. وسؤال صح/غلط في السلايد بيقول نفس النقطة.</div>\n</div>"
    },
    {
     "id": "process",
     "title": "خطوات التحليل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>The data analysis process <span class=\"g\">خطوات تحليل البيانات</span></h2>\n  <span class=\"en2\">Lecture 4 · The Data Analysis Process</span>\n  <span class=\"lead\">ست خطوات بالترتيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Data analysis follows a sequence of steps that transform raw data into useful results: <b>define the problem · collect data · clean data · analyze data · interpret results · communicate findings</b>.</p>\n  </div>\n  <div class=\"ar\">تحليل البيانات بيمشي في خطوات بتحوّل البيانات الخام لنتايج مفيدة: <b>حدد المشكلة · اجمع البيانات · نظّف البيانات · حلّل · فسّر النتايج · وصّل النتايج</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The order is not cosmetic: cleaning before analyzing stops wrong numbers from becoming confident conclusions, and communicating at the end is what makes the analysis useful to anyone else.</p>\n  </div>\n  <div class=\"ar\">الترتيب مش شكلي: التنظيف قبل التحليل بيمنع الأرقام الغلط إنها تتحول لنتايج واثقة، والتوصيل في الآخر هو اللي بيخلي التحليل مفيد لأي حد تاني.</div>\n</div>"
    },
    {
     "id": "step1",
     "title": "الخطوة ١: حدد المشكلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Step 1: define the problem <span class=\"g\">الخطوة ١: حدد المشكلة</span></h2>\n  <span class=\"en2\">Lecture 4 · Define the Problem</span>\n  <span class=\"lead\">سؤال التحليل، ومثال الصيدلية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Before collecting or analyzing anything, answer three questions: what do we want to know? why do we need this information? what information is needed to answer the question?</p>\n  </div>\n  <div class=\"ar\">قبل ما تجمع أو تحلل أي حاجة، جاوب تلات أسئلة: عايزين نعرف إيه؟ وليه محتاجين المعلومة دي؟ وإيه المعلومات اللازمة للإجابة؟</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' example is pharmacy sales. Problem: the manager does not know which companies' medicines sell in the largest and smallest quantities. Analysis question: which pharmaceutical companies have the highest and lowest total quantities sold? Goal: use sales data to support decisions about medicine purchasing and stock management.</p>\n  </div>\n  <div class=\"ar\">مثال السلايد مبيعات صيدلية. المشكلة: المدير مش عارف أدوية أنهي شركات بتتباع بأكبر وأقل كميات. سؤال التحليل: أنهي شركات أدوية ليها أعلى وأقل إجمالي كميات مبيعة؟ والهدف: استخدام بيانات المبيعات لدعم قرارات الشراء وإدارة المخزون.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice the three are different sentences: problem, question, goal. Writing them separately is what keeps the analysis from answering a question nobody asked.</p>\n  </div>\n  <div class=\"ar\">لاحظ إن التلاتة جمل مختلفة: المشكلة، والسؤال، والهدف. وكتابتهم منفصلين هي اللي بتمنع التحليل إنه يجاوب على سؤال محدش سأله.</div>\n</div>"
    },
    {
     "id": "collect",
     "title": "الخطوة ٢: اجمع ونظّف",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Step 2: collect and clean <span class=\"g\">الخطوة ٢: اجمع ونظّف</span></h2>\n  <span class=\"en2\">Lecture 4 · Collect Data · Clean Data</span>\n  <span class=\"lead\">البيانات لازم تكون ليها علاقة، وبعدها تتنظف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data collection</b> is gathering the information needed to answer the analysis question, and the collected data must be relevant to the problem. In the pharmacy, the required data may include medicine name, company, medicine category, quantity sold and unit price.</p>\n  </div>\n  <div class=\"ar\"><b>جمع البيانات</b> هو تجميع المعلومات اللازمة للإجابة على سؤال التحليل، والبيانات المجموعة لازم تكون ليها علاقة بالمشكلة. في الصيدلية، البيانات المطلوبة ممكن تشمل اسم الدواء، والشركة، وفئة الدواء، والكمية المبيعة، وسعر الوحدة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data cleaning</b> is identifying and correcting data quality problems before analysis. The three common ones: missing values (some required data are not recorded), incorrect values (data contain errors), duplicate records (the same record appears more than once).</p>\n  </div>\n  <div class=\"ar\"><b>تنظيف البيانات</b> هو تحديد وتصحيح مشاكل جودة البيانات قبل التحليل. والتلاتة الشائعة: قيم ناقصة (بيانات مطلوبة مش متسجلة)، وقيم غلط (البيانات فيها أخطاء)، وسجلات مكررة (نفس السجل ظاهر أكتر من مرة).</div>\n</div>"
    },
    {
     "id": "quality",
     "title": "جودة البيانات وتجهيزها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Data quality and preparation <span class=\"g\">جودة البيانات وتجهيزها</span></h2>\n  <span class=\"en2\">Lecture 4 · Data Quality and Preparation</span>\n  <span class=\"lead\">إيه اللي تعمله مع كل نوع مشكلة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The quality problems the slides list: missing values · duplicate records · inconsistent data (the same information in different formats) · incorrect values. Preparation means handling each one before analysis.</p>\n  </div>\n  <div class=\"ar\">مشاكل الجودة اللي السلايد بتسردها: قيم ناقصة · سجلات مكررة · بيانات غير متسقة (نفس المعلومة بصيغ مختلفة) · قيم غلط. والتجهيز معناه التعامل مع كل واحدة قبل التحليل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For <b>missing values</b> there are three actions: recover the value from the original source · remove the incomplete record when appropriate · replace it (imputation) using the mean or median for numerical data and the mode for categorical data. Example: a missing student age can be replaced with the mean age of the other students, if appropriate.</p>\n  </div>\n  <div class=\"ar\">للـ<b>قيم الناقصة</b> فيه تلات إجراءات: رجّع القيمة من المصدر الأصلي · اشيل السجل الناقص لما يكون مناسب · أو استبدلها (imputation) بالمتوسط أو الوسيط للبيانات الرقمية، وبالـ mode للبيانات الفئوية. مثال: عمر طالب ناقص ينفع يستبدل بمتوسط أعمار باقي الطلبة، لو ده مناسب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Duplicate records</b> cause incorrect counts and misleading results; the fix is to identify and remove them when they are not separate valid observations. <b>Inconsistent data</b> is the same value written differently — gender as Male, M, male; a date as 20/10/2026 or 2026-10-20 — and the fix is one standard format.</p>\n  </div>\n  <div class=\"ar\"><b>السجلات المكررة</b> بتسبب أعداد غلط ونتايج مضللة، والحل تحديدها وشيلها لما ما تكونش ملاحظات منفصلة صحيحة. و<b>البيانات غير المتسقة</b> نفس القيمة مكتوبة بأشكال مختلفة، زي النوع Male أو M أو male، والتاريخ ٢٠/١٠/٢٠٢٦ أو ٢٠٢٦-١٠-٢٠، والحل صيغة قياسية واحدة.</div>\n</div>"
    },
    {
     "id": "summarize",
     "title": "المجموع والتكرار والنسبة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Total, min, max, frequency, percentage <span class=\"g\">المجموع والأقل والأكتر والتكرار والنسبة</span></h2>\n  <span class=\"en2\">Lecture 4 · Descriptive Statistics</span>\n  <span class=\"lead\">أول خمس مقاييس، بمثال المستشفيات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' dataset: 10 hospitals with COVID-19 cases — 120, 80, 100, 40, 60, 70, 50, 30, 20, 30. Total = 600 cases. Minimum = 20 (hospital I). Maximum = 120 (hospital A).</p>\n  </div>\n  <div class=\"ar\">بيانات السلايد: عشرة مستشفيات بحالات كوفيد — ١٢٠ و٨٠ و١٠٠ و٤٠ و٦٠ و٧٠ و٥٠ و٣٠ و٢٠ و٣٠. المجموع ٦٠٠ حالة. والأقل ٢٠ (مستشفى I). والأكتر ١٢٠ (مستشفى A).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>frequency distribution</b> organizes data into groups and shows the number of observations in each: 0–39 → 3 · 40–79 → 4 · 80–119 → 2 · 120–159 → 1, total 10. We use it to see how data are distributed and to make large datasets easier to interpret.</p>\n  </div>\n  <div class=\"ar\"><b>توزيع التكرار</b> بينظم البيانات في مجموعات وبيوضّح عدد الملاحظات في كل مجموعة: من ٠ لـ ٣٩ فيه ٣ · ومن ٤٠ لـ ٧٩ فيه ٤ · ومن ٨٠ لـ ١١٩ فيه ٢ · ومن ١٢٠ لـ ١٥٩ فيه ١، والمجموع ١٠. وبنستخدمه لنشوف البيانات موزعة إزاي، ونخلي البيانات الكبيرة أسهل في التفسير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Percentage</b> expresses a value as a proportion of the total on a scale of 100: percentage = (value / total) × 100. Hospital A: (120 / 600) × 100 = 20%, so it accounts for 20% of all cases.</p>\n  </div>\n  <div class=\"ar\"><b>النسبة المئوية</b> بتعبّر عن قيمة كنسبة من الإجمالي على مقياس ١٠٠: النسبة = (القيمة ÷ الإجمالي) × ١٠٠. مستشفى A: (١٢٠ ÷ ٦٠٠) × ١٠٠ = ٢٠٪، يعني بيشكّل ٢٠٪ من كل الحالات.</div>\n</div>"
    },
    {
     "id": "center",
     "title": "المتوسط والوسيط والمنوال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Mean, median and mode <span class=\"g\">المتوسط والوسيط والمنوال</span></h2>\n  <span class=\"en2\">Lecture 4 · Descriptive Statistics</span>\n  <span class=\"lead\">تلات مقاييس للمركز، وكل واحد بيحكي حاجة مختلفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Mean</b> = sum of values / number of observations. Total cases 600 over 10 hospitals → mean = 60 cases per hospital.</p>\n  </div>\n  <div class=\"ar\"><b>المتوسط</b> = مجموع القيم ÷ عدد الملاحظات. المجموع ٦٠٠ على ١٠ مستشفيات، يعني المتوسط ٦٠ حالة لكل مستشفى.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Median</b> is the middle value after sorting. With an odd count take the middle one; with an even count average the two middle values. Ordered: 20, 30, 30, 40, 50, 60, 70, 80, 100, 120 → (50 + 60) / 2 = 55.</p>\n  </div>\n  <div class=\"ar\"><b>الوسيط</b> هو القيمة اللي في النص بعد الترتيب. لو العدد فردي خد اللي في النص، ولو زوجي احسب متوسط القيمتين اللي في النص. بعد الترتيب: ٢٠ و٣٠ و٣٠ و٤٠ و٥٠ و٦٠ و٧٠ و٨٠ و١٠٠ و١٢٠ ← (٥٠ + ٦٠) ÷ ٢ = ٥٥.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Mode</b> is the value that occurs most frequently: in the same data, 30 appears twice and everything else once, so the mode is 30.</p>\n  </div>\n  <div class=\"ar\"><b>المنوال</b> هو القيمة اللي بتتكرر أكتر: في نفس البيانات، ٣٠ ظاهر مرتين والباقي مرة، فالمنوال ٣٠.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Same dataset, three different stories: total 600 (overall size), mean 60 (average), median 55 (middle), mode 30 (most common). A question that asks \"which measure\" is asking which story you need.</p>\n  </div>\n  <div class=\"ar\">نفس البيانات، تلات حكايات مختلفة: المجموع ٦٠٠ (الحجم الكلي)، والمتوسط ٦٠ (المعدل)، والوسيط ٥٥ (النص)، والمنوال ٣٠ (الأكتر تكرارًا). وسؤال «أنهي مقياس» بيسأل عن أنهي حكاية محتاجها.</div>\n</div>"
    },
    {
     "id": "compare",
     "title": "مقارنة المقاييس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Comparing the measures <span class=\"g\">مقارنة المقاييس</span></h2>\n  <span class=\"en2\">Lecture 4 · Descriptive Statistics</span>\n  <span class=\"lead\">جدول واحد بيجمع كل الأرقام.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Measure</th><th>Result</th><th>What it describes</th></tr>\n    <tr><td>Total</td><td>600</td><td>overall number of cases</td></tr>\n    <tr><td>Minimum</td><td>20</td><td>lowest case count</td></tr>\n    <tr><td>Maximum</td><td>120</td><td>highest case count</td></tr>\n    <tr><td>Mean</td><td>60</td><td>average case count</td></tr>\n    <tr><td>Median</td><td>55</td><td>middle value</td></tr>\n    <tr><td>Mode</td><td>30</td><td>most frequent value</td></tr>\n  </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Different measures describe different characteristics of the same dataset. The slides follow this table with two more worked examples: programming course degrees and bank customer balances, both using the same measures on a different dataset.</p>\n  </div>\n  <div class=\"ar\">المقاييس المختلفة بتوصف خصائص مختلفة لنفس البيانات. والسلايد بتتبع الجدول ده بمثالين محلولين كمان: درجات كورس برمجة، وأرصدة عملاء بنك، والاتنين بيستخدموا نفس المقاييس على بيانات مختلفة.</div>\n</div>"
    },
    {
     "id": "viz",
     "title": "تصوير البيانات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Data visualization <span class=\"g\">تصوير البيانات</span></h2>\n  <span class=\"en2\">Lecture 4 · Data Visualization</span>\n  <span class=\"lead\">كل رسمة ليها سؤال بتجاوب عليه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data visualization</b> is the graphical representation of data using charts and graphs, and its first purpose is to make data easier to understand.</p>\n  </div>\n  <div class=\"ar\"><b>تصوير البيانات</b> هو التمثيل الرسومي للبيانات باستخدام الرسومات والأشكال، وأول هدف ليه إنه يخلي البيانات أسهل في الفهم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Chart</th><th>Use it when</th></tr>\n    <tr><td>Bar chart</td><td>comparing categories, or comparing individual students</td></tr>\n    <tr><td>Histogram</td><td>showing the frequency of numerical values within intervals</td></tr>\n    <tr><td>Pie chart</td><td>showing parts of a whole (percentages)</td></tr>\n    <tr><td>Line chart</td><td>showing how a value changes over time or an ordered sequence</td></tr>\n  </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' exam-style questions: a lecturer counting how many grades fall in each interval needs a frequency distribution and shows it with a <b>histogram</b>; comparing individual students' grades needs a <b>bar chart</b>; tracking one student's grades across five quizzes needs a <b>line chart</b>.</p>\n  </div>\n  <div class=\"ar\">أسئلة السلايد على نمط الامتحان: دكتور بيعدّ كام درجة في كل فئة محتاج توزيع تكرار وبيوضّحه بـ<b>histogram</b>، ومقارنة درجات طلبة أفراد محتاجة <b>bar chart</b>، ومتابعة درجات طالب واحد في خمس كويزات محتاجة <b>line chart</b>.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 4 · quick review</span>\n  <span class=\"lead\">المحاضرة في صفحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: data analysis turns raw data into evidence · numerical data can be averaged, categorical data can only be counted · the process is define, collect, clean, analyze, interpret, communicate · quality problems are missing, duplicate, inconsistent and incorrect values · total, min, max, frequency and percentage summarize · mean, median and mode describe the center · and each chart type answers one question.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: تحليل البيانات بيحوّل الخام لأدلة · البيانات الرقمية ينفع تتوسط، والفئوية بتتعدّ بس · والعملية: حدد، اجمع، نظّف، حلّل، فسّر، وصّل · ومشاكل الجودة: ناقص ومكرر وغير متسق وغلط · والمجموع والأقل والأكتر والتكرار والنسبة بتلخص · والمتوسط والوسيط والمنوال بيوصفوا المركز · وكل نوع رسم بيجاوب على سؤال واحد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mistakes: computing a mean of categorical data · forgetting to sort before finding the median · calling the mean \"the middle value\" · treating a duplicate record as a valid extra observation · using a pie chart to show change over time · and analyzing before cleaning, so a missing value silently becomes a wrong conclusion.</p>\n  </div>\n  <div class=\"ar\">ست غلطات: تحسب متوسط لبيانات فئوية · تنسى الترتيب قبل الوسيط · تسمي المتوسط «القيمة اللي في النص» · تعتبر السجل المكرر ملاحظة زيادة صحيحة · تستخدم pie chart لتوضيح التغير مع الوقت · وتحلل قبل التنظيف، فقيمة ناقصة تتحول بصمت لنتيجة غلط.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Data analysis is:",
     "qAr": "تحليل البيانات هو:",
     "opts": [
      "the systematic process of examining data to identify useful information, discover patterns and draw conclusions",
      "writing a program that stores data",
      "designing a database",
      "printing reports"
     ],
     "optsAr": [
      "العملية المنظمة لفحص البيانات لتحديد معلومات مفيدة واكتشاف أنماط واستخلاص نتايج",
      "كتابة برنامج بيخزّن البيانات",
      "تصميم قاعدة بيانات",
      "طباعة التقارير"
     ],
     "a": 0,
     "why": "That is the slides' definition, and it ends with conclusions that support decisions.",
     "whyAr": "ده تعريف السلايد، وبيخلص بنتايج بتدعم القرارات.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> one of the main objectives of data analysis?",
     "qAr": "أي واحد <b>مش</b> من الأهداف الأساسية لتحليل البيانات؟",
     "opts": [
      "summarization",
      "comparison",
      "pattern identification",
      "encryption"
     ],
     "optsAr": [
      "التلخيص",
      "المقارنة",
      "اكتشاف الأنماط",
      "التشفير"
     ],
     "a": 3,
     "why": "The five objectives are summarization, comparison, pattern identification, relationship analysis and decision support.",
     "whyAr": "الأهداف الخمسة: تلخيص، مقارنة، اكتشاف أنماط، تحليل علاقات، دعم قرار.",
     "sec": "objectives"
    },
    {
     "type": "mc",
     "q": "Analyzing sales data to understand customer demand belongs to which field?",
     "qAr": "تحليل بيانات المبيعات لفهم طلب العملاء يخص أنهي مجال؟",
     "opts": [
      "healthcare",
      "business",
      "transportation",
      "education"
     ],
     "optsAr": [
      "الصحة",
      "الأعمال",
      "المواصلات",
      "التعليم"
     ],
     "a": 1,
     "why": "The slides list business as sales data for customer demand and product performance.",
     "whyAr": "السلايد بتذكر الأعمال كتحليل بيانات المبيعات لطلب العملاء وأداء المنتجات.",
     "sec": "applications"
    },
    {
     "type": "mc",
     "q": "Student age 18, 19, 20 is an example of:",
     "qAr": "عمر الطالب ١٨ و١٩ و٢٠ مثال على:",
     "opts": [
      "categorical data",
      "numerical data",
      "missing data",
      "duplicate data"
     ],
     "optsAr": [
      "بيانات فئوية",
      "بيانات رقمية",
      "بيانات ناقصة",
      "بيانات مكررة"
     ],
     "a": 1,
     "why": "Ages are numbers, so they can be used in calculations like averages.",
     "whyAr": "الأعمار أرقام، فينفع تستخدم في حسابات زي المتوسطات.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "Attendance status Present/Absent is categorical because:",
     "qAr": "حالة الحضور حاضر/غايب فئوية لأن:",
     "opts": [
      "it is stored as text",
      "it represents groups and is summarized by counting items in each category",
      "it has missing values",
      "it cannot be visualized"
     ],
     "optsAr": [
      "متخزنة كنص",
      "بتمثّل مجموعات وبتتلخص بعدّ العناصر في كل فئة",
      "فيها قيم ناقصة",
      "مينفعش تتصور"
     ],
     "a": 1,
     "why": "The test is not the storage type but whether arithmetic makes sense.",
     "whyAr": "المعيار مش نوع التخزين، لكن هل الحساب له معنى.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "The correct order of the data analysis process is:",
     "qAr": "الترتيب الصح لخطوات تحليل البيانات:",
     "opts": [
      "collect → define → clean → analyze",
      "define the problem → collect data → clean data → analyze → interpret → communicate",
      "clean → define → collect → analyze",
      "analyze → collect → define → clean"
     ],
     "optsAr": [
      "اجمع ← حدد ← نظّف ← حلّل",
      "حدد المشكلة ← اجمع البيانات ← نظّف ← حلّل ← فسّر ← وصّل",
      "نظّف ← حدد ← اجمع ← حلّل",
      "حلّل ← اجمع ← حدد ← نظّف"
     ],
     "a": 1,
     "why": "Defining comes first because it decides what data is relevant, and cleaning comes before analysis.",
     "whyAr": "التحديد الأول لأنه بيحدد البيانات المناسبة، والتنظيف قبل التحليل.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "In the pharmacy example, the analysis question is:",
     "qAr": "في مثال الصيدلية، سؤال التحليل هو:",
     "opts": [
      "how many employees work in the pharmacy?",
      "which pharmaceutical companies have the highest and lowest total quantities sold?",
      "what is the price of each medicine?",
      "who is the best customer?"
     ],
     "optsAr": [
      "كام موظف في الصيدلية؟",
      "أنهي شركات أدوية ليها أعلى وأقل إجمالي كميات مبيعة؟",
      "سعر كل دواء كام؟",
      "مين أحسن عميل؟"
     ],
     "a": 1,
     "why": "The problem is that the manager does not know which companies sell most and least; the question turns it into something measurable.",
     "whyAr": "المشكلة إن المدير مش عارف أنهي شركات بتبيع أكتر وأقل، والسؤال بيحوّلها لحاجة قابلة للقياس.",
     "sec": "step1"
    },
    {
     "type": "mc",
     "q": "Data cleaning means:",
     "qAr": "تنظيف البيانات معناه:",
     "opts": [
      "deleting the whole dataset",
      "identifying and correcting data quality problems before analysis",
      "encrypting the data",
      "printing the data"
     ],
     "optsAr": [
      "حذف الداتاسِت كله",
      "تحديد وتصحيح مشاكل جودة البيانات قبل التحليل",
      "تشفير البيانات",
      "طباعة البيانات"
     ],
     "a": 1,
     "why": "Missing values, incorrect values and duplicate records are the problems it handles.",
     "whyAr": "القيم الناقصة والغلط والسجلات المكررة هي المشاكل اللي بيتعامل معاها.",
     "sec": "collect"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> one of the four data quality problems in the lecture?",
     "qAr": "أي واحد <b>مش</b> من مشاكل جودة البيانات الأربعة في المحاضرة؟",
     "opts": [
      "missing values",
      "duplicate records",
      "inconsistent data",
      "encrypted values"
     ],
     "optsAr": [
      "قيم ناقصة",
      "سجلات مكررة",
      "بيانات غير متسقة",
      "قيم مشفرة"
     ],
     "a": 3,
     "why": "The four are missing values, duplicates, inconsistent data and incorrect values.",
     "whyAr": "الأربعة: قيم ناقصة، مكررة، غير متسقة، وقيم غلط.",
     "sec": "quality"
    },
    {
     "type": "mc",
     "q": "For a missing <b>categorical</b> value, the imputation method the slides give is:",
     "qAr": "لقيمة <b>فئوية</b> ناقصة، طريقة الاستبدال اللي السلايد بتذكرها هي:",
     "opts": [
      "the mean",
      "the median",
      "the mode",
      "the maximum"
     ],
     "optsAr": [
      "المتوسط",
      "الوسيط",
      "المنوال",
      "الأكبر"
     ],
     "a": 2,
     "why": "Mean and median are for numerical data; the mode is for categorical data.",
     "whyAr": "المتوسط والوسيط للبيانات الرقمية، والمنوال للفئوية.",
     "sec": "quality"
    },
    {
     "type": "mc",
     "q": "Two identical rows for student 101 in the table are:",
     "qAr": "صفين متطابقين للطالب ١٠١ في الجدول هما:",
     "opts": [
      "inconsistent data",
      "duplicate records",
      "missing values",
      "outdated data"
     ],
     "optsAr": [
      "بيانات غير متسقة",
      "سجلات مكررة",
      "قيم ناقصة",
      "بيانات قديمة"
     ],
     "a": 1,
     "why": "The same observation recorded more than once causes incorrect counts.",
     "whyAr": "نفس الملاحظة متسجلة أكتر من مرة، وده بيعمل أعداد غلط.",
     "sec": "quality"
    },
    {
     "type": "mc",
     "q": "\"Male\", \"M\", \"male\" in the same column is an example of:",
     "qAr": "«Male» و«M» و«male» في نفس العمود مثال على:",
     "opts": [
      "duplicate records",
      "inconsistent data",
      "missing values",
      "categorical data that cannot be fixed"
     ],
     "optsAr": [
      "سجلات مكررة",
      "بيانات غير متسقة",
      "قيم ناقصة",
      "بيانات فئوية مينفعش تتصلح"
     ],
     "a": 1,
     "why": "The same information in different formats; the fix is one standard format.",
     "whyAr": "نفس المعلومة بصيغ مختلفة، والحل صيغة قياسية واحدة.",
     "sec": "quality"
    },
    {
     "type": "mc",
     "q": "For the 10 hospitals, the total number of cases is:",
     "qAr": "في العشرة مستشفيات، مجموع الحالات هو:",
     "opts": [
      "560",
      "600",
      "620",
      "580"
     ],
     "optsAr": [
      "٥٦٠",
      "٦٠٠",
      "٦٢٠",
      "٥٨٠"
     ],
     "a": 1,
     "why": "120+80+100+40+60+70+50+30+20+30 = 600.",
     "whyAr": "١٢٠+٨٠+١٠٠+٤٠+٦٠+٧٠+٥٠+٣٠+٢٠+٣٠ = ٦٠٠.",
     "sec": "summarize"
    },
    {
     "type": "mc",
     "q": "The mean number of cases per hospital is:",
     "qAr": "متوسط الحالات لكل مستشفى هو:",
     "opts": [
      "55",
      "60",
      "65",
      "50"
     ],
     "optsAr": [
      "٥٥",
      "٦٠",
      "٦٥",
      "٥٠"
     ],
     "a": 1,
     "why": "Mean = 600 / 10 = 60 cases per hospital.",
     "whyAr": "المتوسط = ٦٠٠ ÷ ١٠ = ٦٠ حالة لكل مستشفى.",
     "sec": "center"
    },
    {
     "type": "mc",
     "q": "The median of 20, 30, 30, 40, 50, 60, 70, 80, 100, 120 is:",
     "qAr": "وسيط ٢٠ و٣٠ و٣٠ و٤٠ و٥٠ و٦٠ و٧٠ و٨٠ و١٠٠ و١٢٠ هو:",
     "opts": [
      "50",
      "55",
      "60",
      "30"
     ],
     "optsAr": [
      "٥٠",
      "٥٥",
      "٦٠",
      "٣٠"
     ],
     "a": 1,
     "why": "With 10 observations you average the 5th and 6th values: (50 + 60) / 2 = 55.",
     "whyAr": "مع ١٠ ملاحظات بتتوسط القيمتين الخامسة والسادسة: (٥٠+٦٠)÷٢ = ٥٥.",
     "sec": "center"
    },
    {
     "type": "mc",
     "q": "The mode of the same data is:",
     "qAr": "منوال نفس البيانات هو:",
     "opts": [
      "20",
      "30",
      "55",
      "120"
     ],
     "optsAr": [
      "٢٠",
      "٣٠",
      "٥٥",
      "١٢٠"
     ],
     "a": 1,
     "why": "30 appears twice and every other value once.",
     "whyAr": "٣٠ ظاهر مرتين وكل قيمة تانية مرة.",
     "sec": "center"
    },
    {
     "type": "mc",
     "q": "Hospital A recorded 120 of 600 cases. Its percentage is:",
     "qAr": "مستشفى A سجّل ١٢٠ من ٦٠٠ حالة. نسبته المئوية:",
     "opts": [
      "12%",
      "20%",
      "25%",
      "30%"
     ],
     "optsAr": [
      "١٢٪",
      "٢٠٪",
      "٢٥٪",
      "٣٠٪"
     ],
     "a": 1,
     "why": "(120 / 600) × 100 = 20%.",
     "whyAr": "(١٢٠ ÷ ٦٠٠) × ١٠٠ = ٢٠٪.",
     "sec": "summarize"
    },
    {
     "type": "mc",
     "q": "A lecturer counts how many grades fall within each interval. This is:",
     "qAr": "دكتور بيعدّ كام درجة في كل فئة. ده:",
     "opts": [
      "mean calculation",
      "frequency distribution",
      "data cleaning",
      "result interpretation"
     ],
     "optsAr": [
      "حساب المتوسط",
      "توزيع تكرار",
      "تنظيف بيانات",
      "تفسير نتايج"
     ],
     "a": 1,
     "why": "A frequency distribution groups data and counts observations per group.",
     "whyAr": "توزيع التكرار بيجمّع البيانات في مجموعات وبيعدّ الملاحظات في كل مجموعة.",
     "sec": "summarize"
    },
    {
     "type": "mc",
     "q": "To track one student's grades across five quizzes, the suitable chart is:",
     "qAr": "لمتابعة درجات طالب واحد في خمس كويزات، الرسم المناسب:",
     "opts": [
      "bar chart",
      "histogram",
      "pie chart",
      "line chart"
     ],
     "optsAr": [
      "bar chart",
      "histogram",
      "pie chart",
      "line chart"
     ],
     "a": 3,
     "why": "A line chart shows how a value changes across time or an ordered sequence.",
     "whyAr": "الـ line chart بيوضّح تغيّر قيمة مع الوقت أو تسلسل مرتب.",
     "sec": "viz"
    },
    {
     "type": "mc",
     "q": "A histogram is used to show:",
     "qAr": "الـ histogram بيستخدم لتوضيح:",
     "opts": [
      "parts of a whole",
      "the frequency of numerical values within intervals",
      "the relationship between two categories",
      "a single value"
     ],
     "optsAr": [
      "أجزاء من كل",
      "تكرار القيم الرقمية داخل فئات",
      "العلاقة بين فئتين",
      "قيمة واحدة"
     ],
     "a": 1,
     "why": "That is its definition in the slides: frequency of numerical values within intervals.",
     "whyAr": "ده تعريفها في السلايد: تكرار القيم الرقمية داخل فئات.",
     "sec": "viz"
    }
   ]
  },
  {
   "n": 5,
   "id": "l5",
   "title": "لغات البرمجة ودورة حياة البرنامج",
   "en": "Programming Languages · PDLC",
   "kicker": "المحاضرة ٥ · CHAPTER 2 · PROGRAMMING",
   "h1": "من لغة الآلة للغة عالية المستوى: اللغات والمترجمات ودورة حياة البرنامج",
   "sub": "عائلات لغات البرمجة، والمترجمات الثلاثة، وخمس مراحل لتطوير أي برنامج ومستند كل مرحلة.",
   "sections": [
    {
     "id": "proglang",
     "title": "لغات البرمجة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Programming languages <span class=\"g\">لغات البرمجة</span></h2>\n  <span class=\"en2\">Lecture 5 · Programming Language</span>\n  <span class=\"lead\">تعريف اللغة، وتلات عائلات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>programming language</b> is a set of rules, words, symbols and codes used to write computer programs. The slides group them into three major families: <b>machine languages</b>, <b>assembly languages</b> and <b>high-level languages</b>.</p>\n  </div>\n  <div class=\"ar\"><b>لغة البرمجة</b> مجموعة قواعد وكلمات ورموز وأكواد بتتستخدم لكتابة برامج الكمبيوتر. والسلايد بتقسمها تلات عائلات: <b>لغات الآلة</b>، و<b>لغات التجميع</b>، و<b>اللغات عالية المستوى</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The families are ordered by how close they are to the machine: machine language is the closest, assembly is one step up, and high-level languages are closer to natural language. That distance is exactly what a translator has to cover.</p>\n  </div>\n  <div class=\"ar\">العائلات مرتبة بقربها من الآلة: لغة الآلة أقربهم، والتجميع أعلى بخطوة، واللغات عالية المستوى أقرب للغة الطبيعية. والمسافة دي بالظبط هي اللي المترجم بيغطيها.</div>\n</div>"
    },
    {
     "id": "lowlevel",
     "title": "لغات الآلة والتجميع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Machine and assembly languages <span class=\"g\">لغات الآلة والتجميع</span></h2>\n  <span class=\"en2\">Lecture 5 · Low-Level Languages</span>\n  <span class=\"lead\">الجيل الأول والتاني.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Low-level languages</b> are the earliest programming languages. <b>Machine language</b> is written at a very low level, using just 1s and 0s, and it is the first generation of programming languages.</p>\n  </div>\n  <div class=\"ar\"><b>اللغات منخفضة المستوى</b> هي أقدم لغات البرمجة. و<b>لغة الآلة</b> مكتوبة على مستوى منخفض جدًا، باستخدام واحد وصفر بس، وهي الجيل الأول من لغات البرمجة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Assembly language</b> uses names and other symbols to replace some of the 1s and 0s of machine language, and it is the second generation. Programs in it still take longer to write and maintain than high-level ones.</p>\n  </div>\n  <div class=\"ar\"><b>لغة التجميع</b> بتستخدم أسماء ورموز تانية بدل بعض الواحد والصفر بتاعة لغة الآلة، وهي الجيل التاني. والبرامج بيها لسه بتاخد وقت أطول في الكتابة والصيانة من اللغات عالية المستوى.</div>\n</div>"
    },
    {
     "id": "highlevel",
     "title": "اللغات عالية المستوى",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>High-level languages <span class=\"g\">اللغات عالية المستوى</span></h2>\n  <span class=\"en2\">Lecture 5 · High-Level Languages</span>\n  <span class=\"lead\">أقرب للإنسان، ومستقلة عن الآلة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>High-level languages</b> are closer to natural languages and are <b>machine independent</b>. They include third-generation languages (FORTRAN, BASIC, COBOL, C) and object-oriented languages (Visual Basic, C#, Python, Java).</p>\n  </div>\n  <div class=\"ar\"><b>اللغات عالية المستوى</b> أقرب للغة الطبيعية و<b>مستقلة عن الآلة</b>. ومنها لغات الجيل التالت (فورتران وبيسيك وكوبول و C) واللغات كائنية التوجه (فيجوال بيزيك و C# وبايثون وجافا).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides also mention <b>visual programming environments (VPEs)</b>, which use a graphical interface to create programs; some are designed for education, like <b>Scratch</b>. That is why Scratch appears as a lecture of its own in this course.</p>\n  </div>\n  <div class=\"ar\">والسلايد بتذكر كمان <b>بيئات البرمجة المرئية</b>، اللي بتستخدم واجهة رسومية لعمل البرامج، وبعضها معمول للتعليم زي <b>Scratch</b>. وعشان كده Scratch ليه محاضرة لوحده في المادة.</div>\n</div>"
    },
    {
     "id": "languages",
     "title": "اللغات الشائعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Common programming languages <span class=\"g\">لغات البرمجة الشائعة</span></h2>\n  <span class=\"en2\">Lecture 5 · Common Languages</span>\n  <span class=\"lead\">كل لغة واشتهرت في إيه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' list with the use each one is known for: <b>FORTRAN</b> (FORmula TRANslator) for mathematical, scientific and engineering applications · <b>C</b>, much closer to assembly language than other high-level languages · <b>C++</b> and <b>C#</b> as object-oriented languages · <b>Java</b> for web-based applications · <b>Python</b>, an open-source, dynamic, object-oriented language used for gaming, scientific work and databases.</p>\n  </div>\n  <div class=\"ar\">قائمة السلايد مع الاستخدام المشهور لكل لغة: <b>فورتران</b> للتطبيقات الرياضية والعلمية والهندسية · و<b>C</b> أقرب بكثير للغة التجميع من باقي اللغات عالية المستوى · و<b>C++</b> و<b>C#</b> كائنيتا التوجه · و<b>جافا</b> لتطبيقات الويب · و<b>بايثون</b> لغة مفتوحة المصدر وديناميكية وكائنية التوجه، بتتستخدم في الألعاب والعمل العلمي وقواعد البيانات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Learn them as pairs: language → what it is famous for. Exam questions here are recognition questions, not coding questions.</p>\n  </div>\n  <div class=\"ar\">احفظهم كأزواج: اللغة، واشتهرت في إيه. وأسئلة الامتحان هنا تعريفية، مش أسئلة كود.</div>\n</div>"
    },
    {
     "id": "translators",
     "title": "المترجمات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Language translators <span class=\"g\">مترجمات اللغات</span></h2>\n  <span class=\"en2\">Lecture 5 · Language Translator</span>\n  <span class=\"lead\">ليه محتاجين مترجم، والتلاتة اللي بيعملوا الشغل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A program written in a high-level language is not what the processor runs: it is <b>converted using a language translator</b>. The slides name three: <b>compilers</b>, <b>interpreters</b> and <b>assemblers</b>.</p>\n  </div>\n  <div class=\"ar\">البرنامج المكتوب بلغة عالية المستوى مش هو اللي المعالج بينفذه: هو <b>بيتحول باستخدام مترجم لغة</b>. والسلايد بتسمي تلاتة: <b>المترجمات compilers</b>، و<b>المفسرات interpreters</b>، و<b>المجمعات assemblers</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>compiler</b> converts an entire program into machine language <b>before</b> executing it. An <b>interpreter</b> executes the code directly, statement by statement, without producing a separate machine-language file first. An <b>assembler</b> converts assembly-language programs into machine language.</p>\n  </div>\n  <div class=\"ar\"><b>الـ compiler</b> بيحوّل البرنامج كله للغة الآلة <b>قبل</b> التنفيذ. و<b>الـ interpreter</b> بينفذ الكود مباشرة، جملة جملة، من غير ما يطلع ملف لغة آلة منفصل الأول. و<b>الـ assembler</b> بيحوّل برامج لغة التجميع للغة الآلة.</div>\n</div>"
    },
    {
     "id": "compare",
     "title": "compiler ولا interpreter",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Compiler or interpreter <span class=\"g\">compiler ولا interpreter</span></h2>\n  <span class=\"en2\">Lecture 5 · Language Translator</span>\n  <span class=\"lead\">الفرق اللي بيتسأل عليه دايمًا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th></th><th>Compiler</th><th>Interpreter</th></tr>\n    <tr><td>When it works</td><td>before running</td><td>during running</td></tr>\n    <tr><td>Unit</td><td>the whole program</td><td>one statement at a time</td></tr>\n    <tr><td>Output</td><td>a machine-language program</td><td>results, no separate file</td></tr>\n    <tr><td>Error reporting</td><td>all at once, after compiling</td><td>at the statement that fails</td></tr>\n  </table></div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Python is an <b>interpreted</b> language: code is written and then directly executed by an interpreter, and you can type commands and see immediate results. That is the same idea from the slides about the Python interpreter.</p>\n  </div>\n  <div class=\"ar\">بايثون لغة <b>مفسّرة</b>: الكود بيتكتب وبعدين الـ interpreter بينفذه مباشرة، وينفع تكتب أوامر وتشوف النتايج فورًا. وده نفس الفكرة اللي في السلايد عن الـ Python interpreter.</div>\n</div>"
    },
    {
     "id": "pdlc",
     "title": "دورة حياة تطوير البرنامج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The Program Development Life Cycle <span class=\"g\">دورة حياة تطوير البرنامج</span></h2>\n  <span class=\"en2\">Lecture 5 · PDLC</span>\n  <span class=\"lead\">خمس مراحل، وكل مرحلة ليها مستند.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>Program Development Life Cycle (PDLC)</b> has five phases: <b>problem definition</b> · <b>planning and design</b> · <b>program coding</b> · <b>program debugging and testing</b> · <b>program maintenance</b>.</p>\n  </div>\n  <div class=\"ar\"><b>دورة حياة تطوير البرنامج</b> ليها خمس مراحل: <b>تعريف المشكلة</b> · <b>التخطيط والتصميم</b> · <b>كتابة الكود</b> · <b>التصحيح والاختبار</b> · <b>الصيانة</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Each phase ends with a documentation artefact: program specifications · design documents · documented source code · completed program package · amended program package. The artefact is what the next phase starts from, so a missing one breaks the chain.</p>\n  </div>\n  <div class=\"ar\">كل مرحلة بتخلص بمستند: مواصفات البرنامج · مستندات التصميم · الكود الموثّق · حزمة البرنامج المكتملة · حزمة البرنامج المعدّلة. والمستند هو اللي المرحلة اللي بعده بتبدأ منه، فلو واحد غاب السلسلة تتقطع.</div>\n</div>"
    },
    {
     "id": "phase1",
     "title": "تعريف المشكلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Phase 1: problem definition <span class=\"g\">المرحلة ١: تعريف المشكلة</span></h2>\n  <span class=\"en2\">Lecture 5 · PDLC</span>\n  <span class=\"lead\">مواصفات البرنامج.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The first phase produces the <b>program specifications</b>: the result of the first phase outlining what the program must do. It is a description of the job, not of the code.</p>\n  </div>\n  <div class=\"ar\">المرحلة الأولى بتطلع <b>مواصفات البرنامج</b>: نتيجة المرحلة الأولى وبتحدد البرنامج لازم يعمل إيه. وهي وصف للشغل، مش للكود.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If the specifications are vague, every later phase inherits the vagueness — the same lesson as step 1 of problem solving in the first lecture.</p>\n  </div>\n  <div class=\"ar\">ولو المواصفات غامضة، كل مرحلة بعدها بتورث الغموض، وده نفس درس الخطوة الأولى في حل المشكلات في المحاضرة الأولى.</div>\n</div>"
    },
    {
     "id": "phase2",
     "title": "التخطيط والتصميم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Phase 2: planning and design <span class=\"g\">المرحلة ٢: التخطيط والتصميم</span></h2>\n  <span class=\"en2\">Lecture 5 · PDLC</span>\n  <span class=\"lead\">flowchart و pseudocode و UML.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The design phase shows graphically, step by step, the actions a computer program will take. Three tools are named: <b>flowcharts</b>, which can be drawn by hand or with flowcharting software · <b>pseudocode</b>, which uses English-like statements to outline the logic instead of graphical symbols · and <b>UML models</b>.</p>\n  </div>\n  <div class=\"ar\">مرحلة التصميم بتوضّح رسوميًا، خطوة بخطوة، الأفعال اللي البرنامج هيعملها. وأدواتها التلاتة: <b>flowcharts</b> وتترسم باليد أو ببرنامج · و<b>pseudocode</b> وبيستخدم جمل شبه إنجليزي لتوضيح المنطق بدل الرموز الرسومية · و<b>UML models</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>UML</b> is a set of standard notations for creating business models, widely used in object-oriented programs, and it includes class diagrams and use-case diagrams.</p>\n  </div>\n  <div class=\"ar\"><b>UML</b> مجموعة رموز قياسية لعمل نماذج الأعمال، وبتتستخدم بكثرة في البرامج كائنية التوجه، وبتشمل class diagrams و use-case diagrams.</div>\n</div>"
    },
    {
     "id": "phase3",
     "title": "كتابة الكود",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Phase 3: program coding <span class=\"g\">المرحلة ٣: كتابة الكود</span></h2>\n  <span class=\"en2\">Lecture 5 · PDLC</span>\n  <span class=\"lead\">الكود المصدري والتعليقات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The program code is written using a programming language, and this phase results in the program written in the desired language. The <b>source code</b> is the computer program before it is compiled.</p>\n  </div>\n  <div class=\"ar\">الكود بيتكتب بلغة برمجة، والمرحلة دي بتطلع البرنامج مكتوب باللغة المطلوبة. والـ <b>source code</b> هو البرنامج قبل ما يتعمله compile.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The documentation here is the <b>documented source code</b>: it should include enough comments (internal documentation) so the source code is easy to understand and update.</p>\n  </div>\n  <div class=\"ar\">والمستند هنا هو <b>الكود الموثّق</b>: لازم يشمل تعليقات كفاية (توثيق داخلي) عشان الكود يبقى سهل الفهم والتحديث.</div>\n</div>"
    },
    {
     "id": "phase4",
     "title": "التصحيح والاختبار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Phase 4: debugging and testing <span class=\"g\">المرحلة ٤: التصحيح والاختبار</span></h2>\n  <span class=\"en2\">Lecture 5 · PDLC</span>\n  <span class=\"lead\">إزالة الأخطاء، وبيانات اختبار حقيقية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Debugging and testing</b> is the process of ensuring a program is free of errors (bugs) and works as it is supposed to. <b>Testing</b> happens after the preliminary debugging process, to find additional errors.</p>\n  </div>\n  <div class=\"ar\"><b>التصحيح والاختبار</b> هو عملية التأكد إن البرنامج خالي من الأخطاء (bugs) وبيشتغل زي ما المفروض. والـ <b>testing</b> بيحصل بعد التصحيح المبدئي، عشان يلاقي أخطاء زيادة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Testing uses <b>good test data</b>: data that is very similar to the actual data that will be used in the finished program. The documentation is the <b>completed program package</b> — a copy of the test data, the test results, the finished code, and the other documents produced in this phase.</p>\n  </div>\n  <div class=\"ar\">الاختبار بيستخدم <b>بيانات اختبار كويسة</b>: بيانات قريبة جدًا من البيانات الحقيقية اللي هتستخدم في البرنامج النهائي. والمستند هو <b>حزمة البرنامج المكتملة</b>: نسخة من بيانات الاختبار، ونتايج الاختبار، والكود النهائي، وباقي المستندات اللي اتطلعت في المرحلة دي.</div>\n</div>"
    },
    {
     "id": "phase5",
     "title": "الصيانة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Phase 5: maintenance <span class=\"g\">المرحلة ٥: الصيانة</span></h2>\n  <span class=\"en2\">Lecture 5 · PDLC</span>\n  <span class=\"lead\">تحديث البرنامج عشان يفضل مفيد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Program maintenance</b> is the process of updating software so it continues to be useful. The documentation is the <b>amended program package</b>: it should be updated to reflect new problems or issues that occur and what changes to the program were necessary.</p>\n  </div>\n  <div class=\"ar\"><b>صيانة البرنامج</b> هي عملية تحديث السوفتوير عشان يفضل مفيد. والمستند هو <b>حزمة البرنامج المعدّلة</b>: لازم تتحدث لتعكس المشاكل الجديدة اللي بتحصل والتغييرات اللي كانت لازمة في البرنامج.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Maintenance is the phase that never ends: it starts when real users start using the program and it continues for as long as the program is in service.</p>\n  </div>\n  <div class=\"ar\">الصيانة هي المرحلة اللي مخلصش: بتبدأ لما مستخدمين حقيقيين يبدأوا يستخدموا البرنامج وبتكمل طول ما البرنامج شغّال.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 5 · quick review</span>\n  <span class=\"lead\">اللغات والمترجمات ودورة حياة البرنامج في صفحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: a programming language is rules, words, symbols and codes · three families: machine (1s and 0s, first generation), assembly (names instead of bits, second generation), high-level (closer to natural language, machine independent) · translators: compiler (whole program before running), interpreter (statement by statement), assembler (assembly to machine) · PDLC: define, design, code, debug and test, maintain, each with its own document.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: لغة البرمجة قواعد وكلمات ورموز وأكواد · وتلات عائلات: الآلة (واحد وصفر، الجيل الأول)، والتجميع (أسماء بدل البتات، الجيل التاني)، وعالية المستوى (أقرب للطبيعي ومستقلة عن الآلة) · والمترجمات: compiler للبرنامج كله قبل التنفيذ، و interpreter جملة جملة، و assembler من التجميع للآلة · والـ PDLC: عرّف، صمّم، اكتب، صحّح واختبر، صيانة، ولكل مرحلة مستندها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mistakes: calling assembly language high-level because it has names · saying a compiler runs the program line by line (that is an interpreter) · forgetting the assembler · mixing up the PDLC with the SDLC of the previous lecture · skipping the documentation artefact of a phase · and testing with data that looks nothing like real data.</p>\n  </div>\n  <div class=\"ar\">ست غلطات: تسمي لغة التجميع عالية المستوى لأن فيها أسماء · وتقول إن الـ compiler بينفذ سطر سطر (ده الـ interpreter) · وتنسى الـ assembler · وتخلط بين PDLC و SDLC بتاعة المحاضرة اللي فاتت · وتطنش مستند المرحلة · وتختبر ببيانات مش شبه الواقع.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A programming language is:",
     "qAr": "لغة البرمجة هي:",
     "opts": [
      "a set of rules, words, symbols and codes used to write computer programs",
      "a type of hardware",
      "a database",
      "an operating system"
     ],
     "optsAr": [
      "مجموعة قواعد وكلمات ورموز وأكواد بتتستخدم لكتابة برامج الكمبيوتر",
      "نوع من الهاردوير",
      "قاعدة بيانات",
      "نظام تشغيل"
     ],
     "a": 0,
     "why": "That is the slides' definition, and it leads to the three families.",
     "whyAr": "ده تعريف السلايد، وبيوصل للتلات عائلات.",
     "sec": "proglang"
    },
    {
     "type": "mc",
     "q": "The three major families of programming languages are:",
     "qAr": "التلات عائلات الأساسية للغات البرمجة:",
     "opts": [
      "machine, assembly, high-level",
      "compiler, interpreter, assembler",
      "Python, Java, C",
      "hardware, software, firmware"
     ],
     "optsAr": [
      "الآلة، والتجميع، وعالية المستوى",
      "compiler و interpreter و assembler",
      "بايثون وجافا و C",
      "هاردوير وسوفتوير وفيرموير"
     ],
     "a": 0,
     "why": "Compilers, interpreters and assemblers are translators, not language families.",
     "whyAr": "الـ compilers والـ interpreters والـ assemblers مترجمات، مش عائلات لغات.",
     "sec": "proglang"
    },
    {
     "type": "mc",
     "q": "Machine language is:",
     "qAr": "لغة الآلة هي:",
     "opts": [
      "written using 1s and 0s, the first generation",
      "the second generation",
      "closer to natural language",
      "machine independent"
     ],
     "optsAr": [
      "مكتوبة بواحد وصفر، وهي الجيل الأول",
      "الجيل التاني",
      "أقرب للغة الطبيعية",
      "مستقلة عن الآلة"
     ],
     "a": 0,
     "why": "Low-level, just 1s and 0s, first generation of programming languages.",
     "whyAr": "منخفضة المستوى، واحد وصفر بس، والجيل الأول من لغات البرمجة.",
     "sec": "lowlevel"
    },
    {
     "type": "mc",
     "q": "Assembly language is described as:",
     "qAr": "لغة التجميع توصف بأنها:",
     "opts": [
      "using names and symbols to replace some of the 1s and 0s",
      "the same as machine language",
      "a high-level object-oriented language",
      "a visual programming environment"
     ],
     "optsAr": [
      "بتستخدم أسماء ورموز بدل بعض الواحد والصفر",
      "نفس لغة الآلة",
      "لغة عالية المستوى كائنية التوجه",
      "بيئة برمجة مرئية"
     ],
     "a": 0,
     "why": "It is the second generation, and programs in it still take longer to write and maintain.",
     "whyAr": "هي الجيل التاني، وبرامجها لسه بتاخد وقت أطول في الكتابة والصيانة.",
     "sec": "lowlevel"
    },
    {
     "type": "mc",
     "q": "A high-level language is:",
     "qAr": "اللغة عالية المستوى هي:",
     "opts": [
      "machine dependent",
      "closer to natural languages and machine independent",
      "only for scientific work",
      "always compiled"
     ],
     "optsAr": [
      "معتمدة على الآلة",
      "أقرب للغة الطبيعية ومستقلة عن الآلة",
      "للعمل العلمي بس",
      "دايماً compiled"
     ],
     "a": 1,
     "why": "The two properties in the slides are closeness to natural language and machine independence.",
     "whyAr": "الخاصيتين في السلايد هما القرب من اللغة الطبيعية والاستقلال عن الآلة.",
     "sec": "highlevel"
    },
    {
     "type": "mc",
     "q": "FORTRAN was designed mainly for:",
     "qAr": "فورتران اتعملت أساسًا لـ:",
     "opts": [
      "web applications",
      "mathematical, scientific and engineering applications",
      "mobile apps",
      "databases only"
     ],
     "optsAr": [
      "تطبيقات الويب",
      "التطبيقات الرياضية والعلمية والهندسية",
      "تطبيقات الموبايل",
      "قواعد البيانات بس"
     ],
     "a": 1,
     "why": "FORTRAN stands for FORmula TRANslator.",
     "whyAr": "فورتران اختصار FORmula TRANslator.",
     "sec": "languages"
    },
    {
     "type": "mc",
     "q": "Which language is described as much closer to assembly language than other high-level languages?",
     "qAr": "أنهي لغة بتوصف إنها أقرب بكثير للغة التجميع من باقي اللغات عالية المستوى؟",
     "opts": [
      "Python",
      "C",
      "Java",
      "BASIC"
     ],
     "optsAr": [
      "بايثون",
      "C",
      "جافا",
      "بيسيك"
     ],
     "a": 1,
     "why": "That is the slides' description of C.",
     "whyAr": "ده وصف السلايد للغة C.",
     "sec": "languages"
    },
    {
     "type": "mc",
     "q": "A compiler:",
     "qAr": "الـ compiler:",
     "opts": [
      "converts an entire program into machine language before executing it",
      "executes the program statement by statement",
      "converts assembly language into machine language",
      "draws flowcharts"
     ],
     "optsAr": [
      "بيحوّل البرنامج كله للغة الآلة قبل تنفيذه",
      "بينفذ البرنامج جملة جملة",
      "بيحوّل لغة التجميع للغة الآلة",
      "بيرسم flowcharts"
     ],
     "a": 0,
     "why": "Whole program, before execution — that is the compiler.",
     "whyAr": "البرنامج كله، قبل التنفيذ، ده الـ compiler.",
     "sec": "translators"
    },
    {
     "type": "mc",
     "q": "An interpreter:",
     "qAr": "الـ interpreter:",
     "opts": [
      "converts the whole program before running",
      "executes code directly, statement by statement",
      "converts assembly to machine language",
      "compiles Java only"
     ],
     "optsAr": [
      "بيحوّل البرنامج كله قبل التشغيل",
      "بينفذ الكود مباشرة، جملة جملة",
      "بيحوّل التجميع للآلة",
      "بيعمل compile لجافا بس"
     ],
     "a": 1,
     "why": "Python is interpreted: code is written and directly executed by an interpreter.",
     "whyAr": "بايثون مفسّرة: الكود بيتكتب وبيتنفذ مباشرة بالـ interpreter.",
     "sec": "translators"
    },
    {
     "type": "mc",
     "q": "An assembler converts:",
     "qAr": "الـ assembler بيحوّل:",
     "opts": [
      "high-level code to machine code",
      "assembly language programs into machine language",
      "machine code to high-level code",
      "Python to Java"
     ],
     "optsAr": [
      "كود عالي المستوى لكود آلة",
      "برامج لغة التجميع للغة الآلة",
      "كود الآلة لكود عالي",
      "بايثون لجافا"
     ],
     "a": 1,
     "why": "That is the definition in the slides.",
     "whyAr": "ده التعريف اللي في السلايد.",
     "sec": "translators"
    },
    {
     "type": "mc",
     "q": "Which pair is correct?",
     "qAr": "أنهي زوج صح؟",
     "opts": [
      "compiler → whole program before execution",
      "compiler → one statement at a time",
      "interpreter → machine-language file first",
      "assembler → web applications"
     ],
     "optsAr": [
      "compiler ← البرنامج كله قبل التنفيذ",
      "compiler ← جملة واحدة كل مرة",
      "interpreter ← ملف لغة آلة الأول",
      "assembler ← تطبيقات الويب"
     ],
     "a": 0,
     "why": "The compiler converts the entire program before executing it; the interpreter goes statement by statement.",
     "whyAr": "الـ compiler بيحوّل البرنامج كله قبل التنفيذ، والـ interpreter جملة جملة.",
     "sec": "compare"
    },
    {
     "type": "mc",
     "q": "The five phases of the PDLC are:",
     "qAr": "الخمس مراحل بتاعة الـ PDLC:",
     "opts": [
      "analysis, design, development, testing, deployment",
      "problem definition, planning and design, program coding, debugging and testing, maintenance",
      "planning, coding, selling, support, upgrade",
      "define, collect, clean, analyze, communicate"
     ],
     "optsAr": [
      "تحليل وتصميم وتطوير واختبار ونشر",
      "تعريف المشكلة، والتخطيط والتصميم، وكتابة الكود، والتصحيح والاختبار، والصيانة",
      "تخطيط وكتابة وبيع ودعم وتحديث",
      "حدد واجمع ونظّف وحلّل ووصّل"
     ],
     "a": 1,
     "why": "The last option is the data analysis process from lecture 4; the PDLC is the programming one.",
     "whyAr": "الاختيار الأخير هو خطوات تحليل البيانات من المحاضرة ٤، والـ PDLC بتاع البرمجة.",
     "sec": "pdlc"
    },
    {
     "type": "mc",
     "q": "The result of the first PDLC phase is:",
     "qAr": "نتيجة المرحلة الأولى في الـ PDLC هي:",
     "opts": [
      "the source code",
      "the program specifications",
      "the test data",
      "the amended package"
     ],
     "optsAr": [
      "الكود المصدري",
      "مواصفات البرنامج",
      "بيانات الاختبار",
      "الحزمة المعدّلة"
     ],
     "a": 1,
     "why": "Program specifications outline what the program must do.",
     "whyAr": "مواصفات البرنامج بتحدد البرنامج لازم يعمل إيه.",
     "sec": "phase1"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> a design tool named in the design phase?",
     "qAr": "أي واحد <b>مش</b> أداة تصميم مذكورة في مرحلة التصميم؟",
     "opts": [
      "flowchart",
      "pseudocode",
      "UML models",
      "compiler"
     ],
     "optsAr": [
      "flowchart",
      "pseudocode",
      "UML models",
      "compiler"
     ],
     "a": 3,
     "why": "A compiler is a translator, not a design tool.",
     "whyAr": "الـ compiler مترجم، مش أداة تصميم.",
     "sec": "phase2"
    },
    {
     "type": "mc",
     "q": "UML is:",
     "qAr": "الـ UML هو:",
     "opts": [
      "a set of standard notations for creating business models, widely used in object-oriented programs",
      "a programming language",
      "a compiler",
      "a test data format"
     ],
     "optsAr": [
      "مجموعة رموز قياسية لعمل نماذج الأعمال، وبتتستخدم بكثرة في البرامج كائنية التوجه",
      "لغة برمجة",
      "compiler",
      "صيغة بيانات اختبار"
     ],
     "a": 0,
     "why": "It includes class diagrams and use-case diagrams.",
     "whyAr": "وبتشمل class diagrams و use-case diagrams.",
     "sec": "phase2"
    },
    {
     "type": "mc",
     "q": "The source code is:",
     "qAr": "الكود المصدري هو:",
     "opts": [
      "the computer program before it is compiled",
      "the machine-language output",
      "the test results",
      "the flowchart"
     ],
     "optsAr": [
      "برنامج الكمبيوتر قبل ما يتعمله compile",
      "ناتج لغة الآلة",
      "نتايج الاختبار",
      "الـ flowchart"
     ],
     "a": 0,
     "why": "And the documented source code should include enough comments to be easy to understand and update.",
     "whyAr": "والكود الموثّق لازم يشمل تعليقات كفاية عشان يبقى سهل الفهم والتحديث.",
     "sec": "phase3"
    },
    {
     "type": "mc",
     "q": "Testing uses \"good test data\", which means:",
     "qAr": "الاختبار بيستخدم «بيانات اختبار كويسة»، ومعناها:",
     "opts": [
      "any random values",
      "data very similar to the actual data used in the finished program",
      "only empty values",
      "the developer's own answers"
     ],
     "optsAr": [
      "أي قيم عشوائية",
      "بيانات قريبة جدًا من البيانات الحقيقية اللي هتستخدم في البرنامج النهائي",
      "قيم فاضية بس",
      "إجابات المطور نفسه"
     ],
     "a": 1,
     "why": "Test data must resemble real data, or the test proves nothing.",
     "whyAr": "بيانات الاختبار لازم تشبه الواقع، وإلا الاختبار مش بيثبت حاجة.",
     "sec": "phase4"
    },
    {
     "type": "mc",
     "q": "The documentation of the testing phase is:",
     "qAr": "مستند مرحلة الاختبار هو:",
     "opts": [
      "program specifications",
      "the completed program package",
      "the amended program package",
      "the source code only"
     ],
     "optsAr": [
      "مواصفات البرنامج",
      "حزمة البرنامج المكتملة",
      "حزمة البرنامج المعدّلة",
      "الكود المصدري بس"
     ],
     "a": 1,
     "why": "It holds the test data, test results, finished code and other documents from the phase.",
     "whyAr": "بتشمل بيانات الاختبار ونتايجه والكود النهائي وباقي مستندات المرحلة.",
     "sec": "phase4"
    },
    {
     "type": "mc",
     "q": "Program maintenance produces:",
     "qAr": "صيانة البرنامج بتطلع:",
     "opts": [
      "the amended program package",
      "the source code",
      "the specifications",
      "the test data"
     ],
     "optsAr": [
      "حزمة البرنامج المعدّلة",
      "الكود المصدري",
      "المواصفات",
      "بيانات الاختبار"
     ],
     "a": 0,
     "why": "The package is updated to reflect new problems and the changes that were needed.",
     "whyAr": "الحزمة بتتحدث لتعكس المشاكل الجديدة والتغييرات اللي كانت لازمة.",
     "sec": "phase5"
    },
    {
     "type": "mc",
     "q": "Which statement about Python in the slides is correct?",
     "qAr": "أي جملة عن بايثون في السلايد صح؟",
     "opts": [
      "It is compiled like Java",
      "It is interpreted: code is written and directly executed by an interpreter",
      "It has a main method like Java",
      "Its statements must end with semicolons"
     ],
     "optsAr": [
      "بتتعمل compile زي جافا",
      "مفسّرة: الكود بيتكتب وبيتنفذ مباشرة بالـ interpreter",
      "ليها main method زي جافا",
      "جملها لازم تنتهي بفاصلة منقوطة"
     ],
     "a": 1,
     "why": "The slides say Python is interpreted, has no main method, and its statements do not end with semicolons.",
     "whyAr": "السلايد بتقول إن بايثون مفسّرة، وملهاش main method، وجملها مش بتنتهي بفاصلة منقوطة.",
     "sec": "languages"
    }
   ]
  },
  {
   "n": 6,
   "id": "l6",
   "title": "البرمجة بـ Scratch",
   "en": "Programming with Scratch",
   "kicker": "المحاضرة ٦ · CHAPTER 2 · SCRATCH",
   "h1": "Scratch: أول برنامج بصري",
   "sub": "الـ stage والممثلين والسكريبتات، والإحداثيات، وقوائم Looks و Motion و Control، والمتغيرات و if.",
   "sections": [
    {
     "id": "what",
     "title": "Scratch ليه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What Scratch is for <span class=\"g\">Scratch ليه</span></h2>\n  <span class=\"en2\">Lecture 6 · Introduction</span>\n  <span class=\"lead\">بيتعلم بيه إيه بالظبط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Scratch is an introduction to programming concepts with a visual environment. The slides list four goals: learn some computing concepts · learn some practical algorithms · use Scratch as a computing tool · and have fun creating stories, games and art.</p>\n  </div>\n  <div class=\"ar\">Scratch مقدمة لمفاهيم البرمجة في بيئة مرئية. والسلايد بتسرد أربع أهداف: تتعلم مفاهيم حاسبية · وتتعلم خوارزميات عملية · وتستخدم Scratch كأداة حوسبة · وتستمتع وانت بتعمل قصص وألعاب ورسم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It is the <b>visual programming environment (VPE)</b> from the previous lecture: instead of typing code, you drag instruction blocks and connect them.</p>\n  </div>\n  <div class=\"ar\">وهو <b>بيئة البرمجة المرئية</b> اللي اتكلمنا عنها في المحاضرة اللي فاتت: بدل ما تكتب كود، بتسحب بلوكات تعليمات وبتوصلها ببعض.</div>\n</div>"
    },
    {
     "id": "install",
     "title": "ويب ولا ديسكتوب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Web or desktop <span class=\"g\">ويب ولا ديسكتوب</span></h2>\n  <span class=\"en2\">Lecture 6 · Installation</span>\n  <span class=\"lead\">نسختين، ونفس الشغل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>There are two versions of Scratch: <b>web</b>, usable online at scratch.mit.edu, and <b>offline (desktop)</b>, installed on the machine. The slides reference the \"Getting Started with Scratch 3.0\" guide for the desktop version.</p>\n  </div>\n  <div class=\"ar\">فيه نسختين من Scratch: <b>ويب</b> بتتستخدم أونلاين على scratch.mit.edu، و<b>أوفلاين (ديسكتوب)</b> بتتركب على الجهاز. والسلايد بتحيل لدليل «Getting Started with Scratch 3.0» للنسخة الديسكتوب.</div>\n</div>"
    },
    {
     "id": "env",
     "title": "بيئة Scratch",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The Scratch environment <span class=\"g\">بيئة Scratch</span></h2>\n  <span class=\"en2\">Lecture 6 · Our Scratch Environment</span>\n  <span class=\"lead\">أربع مناطق، ولكل واحدة وظيفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Stage</b> is at the upper right, where actors act and information is displayed. <b>Sprites</b> are the actors. The <b>instruction menus/panel</b> at the left hold the instructions for the actors. The <b>programming area</b> in the center is where you construct scripts for the sprites.</p>\n  </div>\n  <div class=\"ar\"><b>الـ Stage</b> فوق على اليمين، وهو اللي الممثلين بيمثلوا عليه والمعلومات بتتعرض فيه. و<b>الـ Sprites</b> هم الممثلين. و<b>قائمة التعليمات</b> على الشمال فيها التعليمات بتاعة الممثلين. و<b>منطقة البرمجة</b> في النص هي اللي بتبني فيها السكريبتات.</div>\n</div>\n\n<figure class=\"fig\">\n<svg viewBox=\"0 0 340 190\" width=\"100%\" role=\"img\" aria-label=\"Scratch window layout\">\n  <rect x=\"6\" y=\"6\" width=\"328\" height=\"178\" rx=\"8\" fill=\"#0f2027\" stroke=\"#2f6f78\"/>\n  <rect x=\"12\" y=\"12\" width=\"96\" height=\"166\" rx=\"6\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"60\" y=\"34\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">menus</text>\n  <rect x=\"60\" y=\"44\" width=\"42\" height=\"12\" rx=\"3\" fill=\"#1b4a52\"/><text x=\"81\" y=\"53\" fill=\"#bfe9e1\" font-size=\"7\" text-anchor=\"middle\">Looks</text>\n  <rect x=\"60\" y=\"62\" width=\"42\" height=\"12\" rx=\"3\" fill=\"#1b4a52\"/><text x=\"81\" y=\"71\" fill=\"#bfe9e1\" font-size=\"7\" text-anchor=\"middle\">Motion</text>\n  <rect x=\"60\" y=\"80\" width=\"42\" height=\"12\" rx=\"3\" fill=\"#1b4a52\"/><text x=\"81\" y=\"89\" fill=\"#bfe9e1\" font-size=\"7\" text-anchor=\"middle\">Control</text>\n  <rect x=\"60\" y=\"98\" width=\"42\" height=\"12\" rx=\"3\" fill=\"#1b4a52\"/><text x=\"81\" y=\"107\" fill=\"#bfe9e1\" font-size=\"7\" text-anchor=\"middle\">Vars</text>\n  <rect x=\"116\" y=\"12\" width=\"120\" height=\"166\" rx=\"6\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"176\" y=\"34\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">programming area</text>\n  <rect x=\"128\" y=\"48\" width=\"58\" height=\"11\" rx=\"3\" fill=\"#3a4a86\"/><text x=\"157\" y=\"56\" fill=\"#dfe6ff\" font-size=\"6\" text-anchor=\"middle\">say hello</text>\n  <rect x=\"128\" y=\"64\" width=\"72\" height=\"11\" rx=\"3\" fill=\"#3a4a86\"/><text x=\"164\" y=\"72\" fill=\"#dfe6ff\" font-size=\"6\" text-anchor=\"middle\">change color 25</text>\n  <rect x=\"128\" y=\"80\" width=\"64\" height=\"11\" rx=\"3\" fill=\"#3a4a86\"/><text x=\"160\" y=\"88\" fill=\"#dfe6ff\" font-size=\"6\" text-anchor=\"middle\">wait 2 secs</text>\n  <rect x=\"244\" y=\"12\" width=\"84\" height=\"96\" rx=\"6\" fill=\"#20303a\" stroke=\"#4b6b74\"/>\n  <text x=\"286\" y=\"34\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">stage</text>\n  <circle cx=\"286\" cy=\"72\" r=\"14\" fill=\"#2f6f78\"/>\n  <text x=\"286\" y=\"120\" fill=\"#9fc9c2\" font-size=\"7\" text-anchor=\"middle\">x=0 y=0 at center</text>\n</svg>\n<figcaption>الشاشة أربع مناطق: القوائم شمال، ومنطقة البرمجة في النص، والـ stage فوق يمين، والممثلين تحت الـ stage.</figcaption>\n</figure>"
    },
    {
     "id": "sprite",
     "title": "الممثلين",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Sprites <span class=\"g\">الممثلين</span></h2>\n  <span class=\"en2\">Lecture 6 · What is a Sprite?</span>\n  <span class=\"lead\">الـ sprite هو الممثل، والـ script هو دوره.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>sprite</b> is another name for actor. A <b>script</b> is another name for program or method: a script tells the actor what to do. The course starts with the cat sprite as the only actor, and you script the behavior of that cat.</p>\n  </div>\n  <div class=\"ar\">الـ <b>sprite</b> اسم تاني للممثل. والـ <b>script</b> اسم تاني للبرنامج أو الدالة: السكريبت بيقول للممثل يعمل إيه. والمادة بتبدأ بقطة Scratch كممثل وحيد، وانت بتبرمج سلوك القطة دي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Sprites can be added and deleted from the project, and later lectures use many of them. One project can hold many sprites, each with its own scripts.</p>\n  </div>\n  <div class=\"ar\">الممثلين ينفع تتضاف وتتشال من المشروع، والمحاضرات الجاية بتستخدم كتير منهم. والمشروع الواحد ممكن يشيل ممثلين كتير، وكل واحد ليه سكريبتاته.</div>\n</div>"
    },
    {
     "id": "coords",
     "title": "الإحداثيات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Position on the stage <span class=\"g\">الإحداثيات</span></h2>\n  <span class=\"en2\">Lecture 6 · Where is your sprite?</span>\n  <span class=\"lead\">x و y، والمركز صفر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Every sprite has an x and y position on the stage. <b>x</b> is the position from left to right, <b>y</b> is the position from top to bottom, and at the very center of the stage x is 0 and y is 0.</p>\n  </div>\n  <div class=\"ar\">كل ممثل ليه موضع x و y على الـ stage. و<b>x</b> هو الموضع من الشمال لليمين، و<b>y</b> من فوق لتحت، وفي مركز الـ stage بالظبط x صفر و y صفر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You can check the box for x-position and y-position to see the numbers while you drag the sprite. That is how you learn what the coordinates mean without memorising anything.</p>\n  </div>\n  <div class=\"ar\">ينفع تعلّم على مربع x-position و y-position عشان تشوف الأرقام وانت بتسحب الممثل. وبكده تتعلم معنى الإحداثيات من غير حفظ.</div>\n</div>"
    },
    {
     "id": "looks",
     "title": "قائمة Looks",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The Looks menu <span class=\"g\">قائمة Looks</span></h2>\n  <span class=\"en2\">Lecture 6 · The LOOKS Menu</span>\n  <span class=\"lead\">الشكل والحجم والظهور.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>Looks</b> menu has instructions for setting the color, size and visibility of a sprite; costumes are used later. The first program is just: click \"say hello\", then \"say hello for 2 secs\".</p>\n  </div>\n  <div class=\"ar\">قائمة <b>Looks</b> فيها تعليمات تحديد اللون والحجم وظهور الممثل، والـ costumes بتستخدم بعدين. وأول برنامج هو ببساطة: اضغط «say hello»، بعدها «say hello for 2 secs».</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Other looks operations from the slides: change color effect by 25 · hide · show · change size by 10 · set size to 100%.</p>\n  </div>\n  <div class=\"ar\">عمليات Looks تانية من السلايد: تغيير تأثير اللون بـ٢٥ · إخفاء · إظهار · تغيير الحجم بـ١٠ · ضبط الحجم على ١٠٠٪.</div>\n</div>"
    },
    {
     "id": "script",
     "title": "الترتيب في السكريبت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Sequences <span class=\"g\">الترتيب في السكريبت</span></h2>\n  <span class=\"en2\">Lecture 6 · A Sequence</span>\n  <span class=\"lead\">التعليمة الأولى الأول، والأخيرة الأخير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' script: say \"hello\" for 2 seconds · then change color by 25 · then think \"Hmm..\" for 4 seconds · then change color by 75 · then change size by 200. Each instruction is dragged from the menu to the programming area and connected into a single block.</p>\n  </div>\n  <div class=\"ar\">سكريبت السلايد: قول «hello» لمدة ثانيتين · بعدها غيّر اللون بـ٢٥ · بعدها فكّر «Hmm..» لمدة ٤ ثواني · بعدها غيّر اللون بـ٧٥ · بعدها غيّر الحجم بـ٢٠٠. وكل تعليمة بتتسحب من القائمة لمنطقة البرمجة وتتوصل في بلوك واحد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>sequence</b> (or block) is a simple script or program: the first instruction is done first, the second second, and the last last. Order is the whole meaning — the same blocks in another order are a different program.</p>\n  </div>\n  <div class=\"ar\">الـ <b>sequence</b> أو البلوك هو سكريبت بسيط: التعليمة الأولى بتتنفذ الأول، والتانية التانية، والأخيرة الأخير. والترتيب هو المعنى كله، فنفس البلوكات بترتيب تاني تبقى برنامج مختلف.</div>\n</div>"
    },
    {
     "id": "wait",
     "title": "تعليمة الانتظار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>The wait instruction <span class=\"g\">تعليمة الانتظار</span></h2>\n  <span class=\"en2\">Lecture 6 · The WAIT Instruction</span>\n  <span class=\"lead\">الكمبيوتر أسرع من عينك.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>WAIT</b> is needed to slow down the acting so we can see or hear it properly, because computers are too fast sometimes. It comes from the <b>Control</b> menu.</p>\n  </div>\n  <div class=\"ar\"><b>WAIT</b> محتاجة عشان تبطّأ التنفيذ فتسمع وتشوف صح، لأن الكمبيوتر أسرع من عينك. وهي من قائمة <b>Control</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides put a three-second pause between changing color and changing size. Without it, the two changes happen in the same instant and you see only the result, not the effect.</p>\n  </div>\n  <div class=\"ar\">السلايد بتحط وقفة تلات ثواني بين تغيير اللون وتغيير الحجم. ومن غيرها التغييرين بيحصلوا في نفس اللحظة، فتشوف النتيجة بس مش التأثير.</div>\n</div>"
    },
    {
     "id": "motion",
     "title": "قائمة Motion",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>The Motion menu <span class=\"g\">قائمة Motion</span></h2>\n  <span class=\"en2\">Lecture 6 · The MOTION Menu</span>\n  <span class=\"lead\">تحريك الممثل على الـ stage.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>Motion</b> menu is how you locate, orient and move a sprite. The slides shrink the cat to 25%, open Motion, tick x-position and y-position, drag the cat around and note its coordinates, then drag the <b>glide-to</b> instruction into the script.</p>\n  </div>\n  <div class=\"ar\">قائمة <b>Motion</b> هي طريقة تحديد مكان الممثل واتجاهه وتحريكه. والسلايد بتصغّر القطة لـ٢٥٪، وتفتح Motion، وتعلّم على x-position و y-position، وتسحب القطة وتلاحظ إحداثياتها، وبعدها تسحب تعليمة <b>glide-to</b> للسكريبت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Glide</b> moves the sprite smoothly to a target position over time, which is why it looks like motion and not a jump.</p>\n  </div>\n  <div class=\"ar\"><b>glide</b> بتحرّك الممثل بسلاسة لموضع هدف مع الوقت، وعشان كده بتبان حركة مش نقلة.</div>\n</div>"
    },
    {
     "id": "control",
     "title": "المتغيرات و if",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Variables and if statements <span class=\"g\">المتغيرات وشرط if</span></h2>\n  <span class=\"en2\">Lecture 6 · Control</span>\n  <span class=\"lead\">تخزين قيمة، وقرار.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Variables</b>: you can save an answer in your own named variable, then program with many data items using many variables. The slides make an \"age\" variable: Variables menu → Make a variable → type \"age\" → OK, then choose whether it shows for all sprites or just one.</p>\n  </div>\n  <div class=\"ar\"><b>المتغيرات</b>: ينفع تحفظ إجابة في متغير باسم من عندك، وبعدها تبرمج بيانات كتير بمتغيرات كتير. والسلايد بتعمل متغير «age»: من قائمة Variables اختار Make a variable، اكتب age، موافق، وبعدها تختار يظهر لكل الممثلين ولا لواحد بس.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>if</b> statement is in the Control menu and has two parts: a true-or-false test, and the statements to do only if the test is true. Example from the slides: if A &gt; 2 then perform some motion, then change A to 3. The <b>if-else</b> version adds what to do when the test is false.</p>\n  </div>\n  <div class=\"ar\">شرط <b>if</b> في قائمة Control وليه جزئين: اختبار صح أو غلط، والتعليمات اللي تتنفذ بس لو الاختبار صح. ومثال السلايد: لو A أكبر من ٢ اعمل حركة، وبعدها غيّر A لـ٣. ونسخة <b>if-else</b> بتضيف اللي يحصل لو الاختبار غلط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Joining text and a number is done with <b>join</b> from the Operators menu, with the text from Looks and the answer from Sensing. Three menus, one instruction.</p>\n  </div>\n  <div class=\"ar\">ضم نص ورقم بيتم بـ<b>join</b> من قائمة Operators، والنص من Looks والإجابة من Sensing. تلات قوائم، وتعليمة واحدة.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 6 · quick review</span>\n  <span class=\"lead\">Scratch في صفحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: Scratch is a visual environment for programming concepts · the stage shows, sprites act, scripts tell them what to do · the center of the stage is x=0, y=0 · Looks controls color, size and visibility · a sequence runs top to bottom · wait slows the acting so you can see it · Motion moves and glides · variables store values and if tests them.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: Scratch بيئة مرئية لمفاهيم البرمجة · والـ stage بيعرض، والممثلين بيمثلوا، والسكريبتات بتقولهم يعملوا إيه · ومركز الـ stage عنده x صفر و y صفر · وLooks بيتحكم في اللون والحجم والظهور · والـ sequence بتتنفذ من فوق لتحت · و wait بتبطّأ عشان تشوف · و Motion بتحرك وتعمل glide · والمتغيرات بتخزن قيم و if بتختبرها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Five mistakes: expecting a script to run without clicking it · forgetting that the order of blocks is the program · leaving out wait and seeing nothing · thinking a sprite is the stage · and using the Looks menu to move a sprite when Motion is the one that moves it.</p>\n  </div>\n  <div class=\"ar\">خمس غلطات: تتوقع إن السكريبت هيشتغل من غير ما تدوس عليه · وتنسى إن ترتيب البلوكات هو البرنامج · وتسيب الـ wait فمشوفش حاجة · وتفتكر إن الـ sprite هو الـ stage · وتستخدم Looks لتحريك الممثل والمفروض Motion.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Scratch is best described as:",
     "qAr": "Scratch توصف بأنها:",
     "opts": [
      "a text-based compiled language",
      "a visual programming environment for learning computing concepts",
      "a database system",
      "an operating system"
     ],
     "optsAr": [
      "لغة نصية بتتعمل compile",
      "بيئة برمجة مرئية لتعلم مفاهيم الحوسبة",
      "نظام قواعد بيانات",
      "نظام تشغيل"
     ],
     "a": 1,
     "why": "You drag instruction blocks instead of typing code, and the goals include learning concepts and algorithms.",
     "whyAr": "بتسحب بلوكات تعليمات بدل كتابة كود، والأهداف منها تعلم المفاهيم والخوارزميات.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> one of the goals of using Scratch in the slides?",
     "qAr": "أي واحد <b>مش</b> من أهداف استخدام Scratch في السلايد؟",
     "opts": [
      "learn computing concepts",
      "learn practical algorithms",
      "create stories, games and art",
      "compile programs to machine language"
     ],
     "optsAr": [
      "تعلم مفاهيم الحوسبة",
      "تعلم خوارزميات عملية",
      "عمل قصص وألعاب ورسم",
      "تحويل البرامج للغة الآلة"
     ],
     "a": 3,
     "why": "Compiling to machine language is a translator topic from lecture 5, not a Scratch goal.",
     "whyAr": "التحويل للغة الآلة موضوع مترجمات من المحاضرة ٥، مش هدف من Scratch.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "The two versions of Scratch are:",
     "qAr": "نسختين Scratch هما:",
     "opts": [
      "web and offline (desktop)",
      "free and paid",
      "mobile and TV",
      "compiler and interpreter"
     ],
     "optsAr": [
      "ويب وأوفلاين (ديسكتوب)",
      "مجانية ومدفوعة",
      "موبايل وتلفزيون",
      "compiler و interpreter"
     ],
     "a": 0,
     "why": "Web at scratch.mit.edu, and desktop installed on the machine.",
     "whyAr": "الويب على scratch.mit.edu، والديسكتوب بتركب على الجهاز.",
     "sec": "install"
    },
    {
     "type": "mc",
     "q": "In the Scratch window, the stage is:",
     "qAr": "في نافذة Scratch، الـ stage هو:",
     "opts": [
      "the left panel of instructions",
      "the area at the upper right where actors act and information is displayed",
      "the center programming area",
      "the sprite list"
     ],
     "optsAr": [
      "البانل الشمال للتعليمات",
      "المنطقة فوق يمين اللي الممثلين بيمثلوا عليها والمعلومات بتتعرض فيها",
      "منطقة البرمجة في النص",
      "قائمة الممثلين"
     ],
     "a": 1,
     "why": "The instruction menus are at the left and the programming area is in the center.",
     "whyAr": "قوائم التعليمات على الشمال ومنطقة البرمجة في النص.",
     "sec": "env"
    },
    {
     "type": "mc",
     "q": "A script in Scratch is:",
     "qAr": "الـ script في Scratch هو:",
     "opts": [
      "another name for program or method that tells the actor what to do",
      "a sprite",
      "the stage background",
      "a variable"
     ],
     "optsAr": [
      "اسم تاني للبرنامج أو الدالة بيقول للممثل يعمل إيه",
      "ممثل",
      "خلفية الـ stage",
      "متغير"
     ],
     "a": 0,
     "why": "Sprite is the actor; script is what the actor does.",
     "whyAr": "الـ sprite هو الممثل، والـ script هو اللي الممثل بيعمله.",
     "sec": "script"
    },
    {
     "type": "mc",
     "q": "At the very center of the stage:",
     "qAr": "في مركز الـ stage بالظبط:",
     "opts": [
      "x = 0 and y = 0",
      "x = 100 and y = 100",
      "x = 0 and y = 100",
      "x = 240 and y = 180"
     ],
     "optsAr": [
      "x صفر و y صفر",
      "x مية و y مية",
      "x صفر و y مية",
      "x مية وأربعين و y مية وتمانين"
     ],
     "a": 0,
     "why": "x is left-to-right, y is top-to-bottom, and the center is the origin.",
     "whyAr": "x من الشمال لليمين، وy من فوق لتحت، والمركز هو نقطة الأصل.",
     "sec": "coords"
    },
    {
     "type": "mc",
     "q": "The Looks menu controls:",
     "qAr": "قائمة Looks بتتحكم في:",
     "opts": [
      "color, size and visibility of a sprite",
      "the sprite's x and y position only",
      "variables and loops",
      "the number of sprites"
     ],
     "optsAr": [
      "لون الممثل وحجمه وظهوره",
      "موضع الممثل x و y بس",
      "المتغيرات والحلقات",
      "عدد الممثلين"
     ],
     "a": 0,
     "why": "Costumes are also in Looks, and the slides say they are used later.",
     "whyAr": "الـ costumes كمان في Looks، والسلايد بتقول إنها بتستخدم بعدين.",
     "sec": "looks"
    },
    {
     "type": "mc",
     "q": "A sequence of instructions in Scratch runs:",
     "qAr": "تسلسل التعليمات في Scratch بيتنفذ:",
     "opts": [
      "in any order",
      "first instruction first, last instruction last",
      "from bottom to top",
      "only when the sprite moves"
     ],
     "optsAr": [
      "بأي ترتيب",
      "التعليمة الأولى الأول والأخيرة الأخير",
      "من تحت لفوق",
      "بس لما الممثل يتحرك"
     ],
     "a": 1,
     "why": "That ordering is what makes it a program.",
     "whyAr": "الترتيب ده هو اللي بيخليه برنامج.",
     "sec": "script"
    },
    {
     "type": "mc",
     "q": "Why is the WAIT instruction used?",
     "qAr": "ليه بنستخدم تعليمة WAIT؟",
     "opts": [
      "to stop the program permanently",
      "to slow down the acting so we can see or hear it properly",
      "to delete a sprite",
      "to change the color"
     ],
     "optsAr": [
      "توقف البرنامج نهائيًا",
      "تبطّأ التنفيذ عشان نشوف أو نسمع صح",
      "تشيل ممثل",
      "تغيّر اللون"
     ],
     "a": 1,
     "why": "Computers are too fast sometimes, so changes happen before you can see them.",
     "whyAr": "الكمبيوتر أحيانًا أسرع من اللحظة، فالتغييرات بتحصل قبل ما تشوفها.",
     "sec": "wait"
    },
    {
     "type": "mc",
     "q": "The WAIT instruction is found in which menu?",
     "qAr": "تعليمة WAIT موجودة في أنهي قائمة؟",
     "opts": [
      "Looks",
      "Motion",
      "Control",
      "Variables"
     ],
     "optsAr": [
      "Looks",
      "Motion",
      "Control",
      "Variables"
     ],
     "a": 2,
     "why": "The slides say: get the wait instruction from the Control menu.",
     "whyAr": "السلايد بتقول: خد تعليمة الانتظار من قائمة Control.",
     "sec": "wait"
    },
    {
     "type": "mc",
     "q": "The Motion menu is used to:",
     "qAr": "قائمة Motion بتستخدم لـ:",
     "opts": [
      "locate, orient and move a sprite",
      "change the sprite's color",
      "create variables",
      "add comments"
     ],
     "optsAr": [
      "تحديد مكان الممثل واتجاهه وتحريكه",
      "تغيير لون الممثل",
      "عمل متغيرات",
      "إضافة تعليقات"
     ],
     "a": 0,
     "why": "Glide-to and position blocks live there.",
     "whyAr": "تعليمة glide-to وبلوكات الموضع موجودة هناك.",
     "sec": "motion"
    },
    {
     "type": "mc",
     "q": "The glide-to instruction:",
     "qAr": "تعليمة glide-to:",
     "opts": [
      "moves the sprite instantly to a position",
      "moves the sprite smoothly to a target position over time",
      "deletes the sprite",
      "hides the sprite"
     ],
     "optsAr": [
      "بتحرك الممثل فورًا لموضع",
      "بتحرك الممثل بسلاسة لموضع هدف مع الوقت",
      "بتشيل الممثل",
      "بتخفي الممثل"
     ],
     "a": 1,
     "why": "That is why it looks like motion rather than a jump.",
     "whyAr": "وعشان كده بتبان حركة مش نقلة.",
     "sec": "motion"
    },
    {
     "type": "mc",
     "q": "A variable in Scratch:",
     "qAr": "المتغير في Scratch:",
     "opts": [
      "is a named place where you can save a value and use it later",
      "is a type of sprite",
      "is the stage background",
      "cannot be renamed"
     ],
     "optsAr": [
      "مكان باسم تحفظ فيه قيمة وتستخدمها بعدين",
      "نوع من الممثلين",
      "خلفية الـ stage",
      "مينفعش يتغير اسمه"
     ],
     "a": 0,
     "why": "You create it from the Variables menu with Make a variable.",
     "whyAr": "بتعمله من قائمة Variables بـ Make a variable.",
     "sec": "control"
    },
    {
     "type": "mc",
     "q": "When you create a variable, Scratch asks you:",
     "qAr": "لما تعمل متغير، Scratch بيسألك:",
     "opts": [
      "which sprite to delete",
      "whether it shows for all sprites or just one",
      "which color to use",
      "what language to compile with"
     ],
     "optsAr": [
      "تشيل أنهي ممثل",
      "يظهر لكل الممثلين ولا لواحد بس",
      "تستخدم أنهي لون",
      "تعمل compile بأي لغة"
     ],
     "a": 1,
     "why": "The slides show that question right after typing the variable name.",
     "whyAr": "السلايد بتوضّح السؤال ده بعد كتابة اسم المتغير على طول.",
     "sec": "control"
    },
    {
     "type": "mc",
     "q": "The if statement in Scratch has:",
     "qAr": "شرط if في Scratch فيه:",
     "opts": [
      "only the statements to run",
      "a true-or-false test and the statements to do only if the test is true",
      "a loop and a counter",
      "a color and a size"
     ],
     "optsAr": [
      "التعليمات اللي تتنفذ بس",
      "اختبار صح أو غلط، والتعليمات اللي تتنفذ بس لو الاختبار صح",
      "حلقة وعداد",
      "لون وحجم"
     ],
     "a": 1,
     "why": "If-else adds what happens when the test is false.",
     "whyAr": "و if-else بيضيف اللي يحصل لو الاختبار غلط.",
     "sec": "control"
    },
    {
     "type": "mc",
     "q": "To join text with a number in Scratch you use:",
     "qAr": "لضم نص مع رقم في Scratch بتستخدم:",
     "opts": [
      "join from the Operators menu",
      "wait from Control",
      "glide from Motion",
      "say from Looks alone"
     ],
     "optsAr": [
      "join من قائمة Operators",
      "wait من Control",
      "glide من Motion",
      "say من Looks لوحدها"
     ],
     "a": 0,
     "why": "The slides build it from Looks (say), Operators (join) and Sensing (answer).",
     "whyAr": "السلايد بتبنيها من Looks للـ say و Operators للـ join و Sensing للإجابة.",
     "sec": "control"
    }
   ]
  },
  {
   "n": 7,
   "id": "l7",
   "title": "بايثون ١: الأساسيات",
   "en": "Python 1 · Basics",
   "kicker": "المحاضرة ٧ · CHAPTER 2 · PYTHON",
   "h1": "بايثون من الأول: interpreter و print ومتغيرات وحلقات",
   "sub": "تشغيل بايثون، وأول برنامج، والتعليقات والثوابت والمتغيرات، والتعبيرات والحلقات والنصوص.",
   "sections": [
    {
     "id": "what",
     "title": "بايثون وبتشتغل إزاي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Python and how it runs <span class=\"g\">بايثون وبتشتغل إزاي</span></h2>\n  <span class=\"en2\">Lecture 7 · Python</span>\n  <span class=\"lead\">لغة مفسّرة، وتتركب في دقيقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Python is an <b>interpreted</b> language: code is written and then directly executed by an interpreter, not compiled like Java. You can type commands into the interpreter and see immediate results.</p>\n  </div>\n  <div class=\"ar\">بايثون لغة <b>مفسّرة</b>: الكود بيتكتب وبيتنفذ مباشرة بواسطة interpreter، مش بيتعمل compile زي جافا. وينفع تكتب أوامر في الـ interpreter وتشوف النتايج فورًا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Installing it, from the slides: on Windows, download from python.org, install, then run Idle from the Start menu. On Mac OS X, Python is already installed — open a terminal and run python, or run Idle from Finder. On Linux, chances are it is already installed; check by running python in the terminal.</p>\n  </div>\n  <div class=\"ar\">التثبيت من السلايد: على ويندوز نزّل من python.org، ركّب، وبعدها شغّل Idle من قائمة ابدأ. وعلى ماك، بايثون متثبتة أصلًا، افتح terminal واكتب python أو شغّل Idle من Finder. وعلى لينكس، غالبًا متثبتة، اتأكد بكتابة python في الـ terminal.</div>\n</div>"
    },
    {
     "id": "interp",
     "title": "الـ interpreter",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The Python interpreter <span class=\"g\">الـ interpreter</span></h2>\n  <span class=\"en2\">Lecture 7 · Python Interpreter</span>\n  <span class=\"lead\">سطر بسطر، ونتيجة على طول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The Python interpreter allows you to type commands one at a time and see results. The slides call it a great way to explore Python's syntax, and note that <b>Alt+P</b> repeats the previous command.</p>\n  </div>\n  <div class=\"ar\">الـ Python interpreter بيسمح تكتب أمر واحد كل مرة وتشوف النتيجة. والسلايد بتسميه طريقة ممتازة لاستكشاف syntax بايثون، وبتقول إن <b>Alt+P</b> بيعيد الأمر اللي فات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That immediate feedback is the reason an interpreted language is good for learning: you see the error at the line that caused it, not after a whole compile step.</p>\n  </div>\n  <div class=\"ar\">الرد الفوري ده هو سبب إن اللغة المفسّرة كويسة للتعلم: بتشوف الخطأ عند السطر اللي عمله، مش بعد خطوة compile كاملة.</div>\n</div>"
    },
    {
     "id": "first",
     "title": "أول برنامج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Your first program <span class=\"g\">أول برنامج</span></h2>\n  <span class=\"en2\">Lecture 7 · Our First Python Program</span>\n  <span class=\"lead\">مفيش main، ومفيش فاصلة منقوطة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three facts about a Python program from the slides: Python does <b>not</b> have a main method like Java · the program's main code is just written directly in the file · and Python statements do <b>not</b> end with semicolons.</p>\n  </div>\n  <div class=\"ar\">تلات حقائق عن برنامج بايثون من السلايد: بايثون <b>ملهاش</b> main method زي جافا · والكود الأساسي بيتكتب مباشرة في الملف · وجمل بايثون <b>مش</b> بتنتهي بفاصلة منقوطة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So the smallest program is one line: <span class=\"mth\">print(\"Hello world\")</span>. Write it in a file and run it, or type it in the interpreter.</p>\n  </div>\n  <div class=\"ar\">فأصغر برنامج سطر واحد: <span class=\"mth\">print(\"Hello world\")</span>. اكتبه في ملف وشغّله، أو اكتبه في الـ interpreter.</div>\n</div>"
    },
    {
     "id": "print",
     "title": "جملة print",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The print statement <span class=\"g\">جملة print</span></h2>\n  <span class=\"en2\">Lecture 7 · The print Statement</span>\n  <span class=\"lead\">نص، سطر فاضي، ورموز الهروب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><span class=\"mth\">print(\"text\")</span> prints the text. <span class=\"mth\">print()</span> prints a blank line. Escape sequences such as <span class=\"mth\">\"\"\"</span> are the same as in Java, and strings can also start and end with a single quote.</p>\n  </div>\n  <div class=\"ar\"><span class=\"mth\">print(\"text\")</span> بتطبع النص. و<span class=\"mth\">print()</span> بتطبع سطر فاضي. ورموز الهروب زي <span class=\"mth\">\"\"\"</span> زي جافا بالظبط، والنص ينفع يبدأ وينتهي بعلامة تنصيص مفردة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>print is how a program shows anything to the user, so almost every example in the course ends with one.</p>\n  </div>\n  <div class=\"ar\">الـ print هي طريقة البرنامج إنه يوري أي حاجة للمستخدم، فتقريبًا كل مثال في المادة بيخلص بواحدة.</div>\n</div>"
    },
    {
     "id": "comments",
     "title": "التعليقات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Comments <span class=\"g\">التعليقات</span></h2>\n  <span class=\"en2\">Lecture 7 · Comments</span>\n  <span class=\"lead\">سطر بيبدأ بـ # مش بيتنفذ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The syntax is <span class=\"mth\"># comment text</span> for a one-line comment. Comments are for the human reading the code, not for the interpreter, and they are the \"internal documentation\" the PDLC asked for in the previous lecture.</p>\n  </div>\n  <div class=\"ar\">الـ syntax هو <span class=\"mth\"># comment text</span> لتعليق سطر واحد. والتعليقات للإنسان اللي بيقرا الكود، مش للـ interpreter، وهي «التوثيق الداخلي» اللي الـ PDLC طلبته في المحاضرة اللي فاتت.</div>\n</div>"
    },
    {
     "id": "constants",
     "title": "الثوابت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Constants <span class=\"g\">الثوابت</span></h2>\n  <span class=\"en2\">Lecture 7 · Constants</span>\n  <span class=\"lead\">قيم ثابتة، أرقام ونصوص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Fixed values such as numbers, letters and strings are called <b>constants</b>, because their value does not change. Numeric constants are as you expect, and string constants use single or double quotes: <span class=\"mth\">print(123)</span> → 123, <span class=\"mth\">print(98.6)</span> → 98.6, <span class=\"mth\">print('Hello world')</span> → Hello world. Python 3 needs the parentheses; the unparenthesised form belongs to Python 2 and will not run.</p>\n  </div>\n  <div class=\"ar\">القيم الثابتة زي الأرقام والحروف والنصوص اسمها <b>constants</b>، لأن قيمتها ما بتتغيرش. والأرقام زي ما تتوقع، والنصوص بين علامات تنصيص مفردة أو مزدوجة: <span class=\"mth\">print(123)</span> بتطبع ١٢٣، و<span class=\"mth\">print(98.6)</span> بتطبع ٩٨.٦، و<span class=\"mth\">print('Hello world')</span> بتطبع Hello world. بايثون ٣ لازم الأقواس؛ الشكل من غير أقواس بتاع بايثون ٢ ومش هيشتغل.</div>\n</div>"
    },
    {
     "id": "variables",
     "title": "المتغيرات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Variables <span class=\"g\">المتغيرات</span></h2>\n  <span class=\"en2\">Lecture 7 · Variables</span>\n  <span class=\"lead\">مكان باسم في الذاكرة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>variable</b> is a named place in memory where a programmer can store data and later retrieve it using the variable's name. Programmers choose the names, and you can change the contents of a variable in a later statement.</p>\n  </div>\n  <div class=\"ar\">الـ <b>variable</b> مكان باسم في الذاكرة، المبرمج بيخزّن فيه بيانات ويرجّعها بعدين باستخدام الاسم. والمبرمج هو اللي بيختار الأسماء، وينفع تغيّر محتوى المتغير في جملة بعدين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That last point is the one that surprises beginners: <span class=\"mth\">x = 2</span> then <span class=\"mth\">x = 4</span> does not keep both values, it overwrites the first.</p>\n  </div>\n  <div class=\"ar\">النقطة الأخيرة هي اللي بتفاجئ المبتدئين: <span class=\"mth\">x = 2</span> وبعدها <span class=\"mth\">x = 4</span> مش بيحتفظ بالقيمتين، هو بيمسح الأولى.</div>\n</div>"
    },
    {
     "id": "expr",
     "title": "التعبيرات والمعاملات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Expressions and operators <span class=\"g\">التعبيرات والمعاملات</span></h2>\n  <span class=\"en2\">Lecture 7 · Expressions</span>\n  <span class=\"lead\">الحساب في بايثون، والباقي %.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Python evaluates arithmetic expressions with the usual operators: <span class=\"mth\">+ − * /</span> and the remainder operator <span class=\"mth\">%</span>, with multiplication and remainder before addition, and brackets first.</p>\n  </div>\n  <div class=\"ar\">بايثون بتحسب التعبيرات الحسابية بالمعاملات المعتادة: الجمع والطرح والضرب والقسمة، ومعامل الباقي <span class=\"mth\">%</span>، والضرب والباقي قبل الجمع، والأقواس الأول.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 1</span><h4>What is the value of 4 + 3 % 5?</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>The remainder comes before the addition: <span class=\"mth\">3 % 5 = 3</span> <span class=\"why\">3 is smaller than 5, so the remainder is 3 itself</span></div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div><span class=\"mth\">4 + 3 = 7</span> <span class=\"why\">the addition is the last operation</span></div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>The answer is <b>7</b>, not 2. <span class=\"why\">Reading it left to right would give (4+3)%5 = 2, which is the trap</span></div></div>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "forloop",
     "title": "الحلقات و range",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Loops and range <span class=\"g\">الحلقات و range</span></h2>\n  <span class=\"en2\">Lecture 7 · Loops</span>\n  <span class=\"lead\">for مع range، وعدّاد بيجمع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <span class=\"mth\">for</span> loop repeats a block of statements once for each value produced by <span class=\"mth\">range()</span>. <span class=\"mth\">range(1, 6)</span> gives 1, 2, 3, 4, 5 — the end value is <b>not</b> included.</p>\n  </div>\n  <div class=\"ar\">حلقة <span class=\"mth\">for</span> بتكرر بلوك جمل مرة لكل قيمة يطلعها <span class=\"mth\">range()</span>. و<span class=\"mth\">range(1, 6)</span> بتدي ١ و٢ و٣ و٤ و٥، والقيمة الأخيرة <b>مش</b> داخلة.</div>\n</div>\n\n<div class=\"example\" data-ex dir=\"ltr\">\n  <div class=\"ex-head\"><span class=\"badge\">Example 2</span><h4>Trace a summing loop</h4></div>\n  <div class=\"ex-body\">\n    <div class=\"q\"><span class=\"mth\">total = 0</span> · <span class=\"mth\">for num in range(1, 6): total += num</span> · <span class=\"mth\">print(total)</span></div>\n    <div class=\"steps\">\n      <div class=\"step\"><span class=\"k\">1</span><div>num = 1 → total = 1</div></div>\n      <div class=\"step\"><span class=\"k\">2</span><div>num = 2 → total = 3 · num = 3 → total = 6</div></div>\n      <div class=\"step\"><span class=\"k\">3</span><div>num = 4 → total = 10 · num = 5 → total = 15</div></div>\n      <div class=\"step\"><span class=\"k\">4</span><div>The loop ends because 6 is not included, and the program prints <b>15</b>. <span class=\"why\">Five repetitions, not six</span></div></div>\n    </div>\n  </div>\n</div>"
    },
    {
     "id": "strings",
     "title": "النصوص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Strings <span class=\"g\">النصوص</span></h2>\n  <span class=\"en2\">Lecture 7 · Strings</span>\n  <span class=\"lead\">بين علامات تنصيص، ومينفعش تتعدل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A string is text between quotes. Python strings are <b>immutable</b>: you cannot update or delete characters inside one. That is why an attempt to change a character of <span class=\"mth\">'Banana'</span> raises an error instead of editing the string.</p>\n  </div>\n  <div class=\"ar\">النص هو كلام بين علامات تنصيص. ونصوص بايثون <b>immutable</b>: مينفعش تعدّل أو تحذف حرف جواها. وعشان كده محاولة تغيير حرف في <span class=\"mth\">'Banana'</span> بتطلع خطأ بدل ما تعدّل النص.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You can still read a single character with an index, and you can build a new string from an old one. Immutable does not mean unusable, it means every change makes a new string.</p>\n  </div>\n  <div class=\"ar\">لسه ينفع تقرا حرف واحد بالـ index، وتقدر تبني نص جديد من نص قديم. و immutable مش معناها إنه مش قابل للاستخدام، معناها إن كل تغيير بيعمل نص جديد.</div>\n</div>"
    },
    {
     "id": "trace",
     "title": "تقرا برنامج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Reading a program <span class=\"g\">تقرا برنامج</span></h2>\n  <span class=\"en2\">Lecture 7 · Tracing</span>\n  <span class=\"lead\">امشي سطر سطر واكتب قيمة كل متغير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To know what a program prints, do not guess: write the value of every variable after every line. This is called tracing, and it is the same skill as following a flowchart with numbers.</p>\n  </div>\n  <div class=\"ar\">عشان تعرف البرنامج هيطبع إيه، متخمّنش: اكتب قيمة كل متغير بعد كل سطر. وده اسمه tracing، وهو نفس مهارة متابعة flowchart بالأرقام.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three things to watch in a trace: the first value of the variable, whether the loop includes its end value, and whether a line adds to the old value or replaces it.</p>\n  </div>\n  <div class=\"ar\">تلات حاجات تراقبهم في الـ trace: أول قيمة للمتغير، وهل الحلقة بتشمل قيمتها الأخيرة، وهل السطر بيضيف على القيمة القديمة ولا بيستبدلها.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 7 · quick review</span>\n  <span class=\"lead\">أساسيات بايثون في صفحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: Python is interpreted, so the interpreter runs statements directly · no main method, no semicolons · print shows text, print() shows a blank line · comments start with # · constants are fixed values, variables are named places you can change · % gives the remainder and is evaluated before + · range(1, 6) stops at 5 · strings are immutable · and tracing beats guessing.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: بايثون مفسّرة، فالـ interpreter بينفذ الجمل مباشرة · مفيش main method ومفيش فواصل منقوطة · و print بتطبع نص و print() بتطبع سطر فاضي · والتعليقات بتبدأ بـ # · والثوابت قيم ثابتة والمتغيرات أماكن باسم بتتغير · و % بتدي الباقي وبتتحسب قبل الجمع · و range(1, 6) بتقف عند ٥ · والنصوص immutable · والـ tracing أحسن من التخمين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mistakes: reading 4 + 3 % 5 as (4+3) % 5 · expecting range(1, 6) to include 6 · putting a semicolon at the end of every line · writing a main method · trying to change a character inside a string · and assuming a variable keeps its old value after it is reassigned.</p>\n  </div>\n  <div class=\"ar\">ست غلطات: تقرا ٤ + ٣ % ٥ كأنها (٤+٣) % ٥ · وتتوقع إن range(1, 6) بتشمل ٦ · وتحط فاصلة منقوطة في آخر كل سطر · وتكتب main method · وتحاول تغيّر حرف جوه نص · وتفترض إن المتغير بيحتفظ بقيمته القديمة بعد ما تتغير.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Python is:",
     "qAr": "بايثون هي:",
     "opts": [
      "a compiled language like Java",
      "an interpreted language whose code is directly executed by an interpreter",
      "a database language",
      "a markup language"
     ],
     "optsAr": [
      "لغة compiled زي جافا",
      "لغة مفسّرة كودها بيتنفذ مباشرة بواسطة interpreter",
      "لغة قواعد بيانات",
      "لغة توصيف"
     ],
     "a": 1,
     "why": "The slides say: interpreted, not compiled like Java, and commands give immediate results.",
     "whyAr": "السلايد بتقول مفسّرة مش compiled زي جافا، والأوامر بتدي نتايج فورًا.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "In the Python interpreter, Alt+P:",
     "qAr": "في Python interpreter، Alt+P:",
     "opts": [
      "prints the output",
      "repeats the previous command",
      "closes the interpreter",
      "imports a module"
     ],
     "optsAr": [
      "بيطبع الناتج",
      "بيعيد الأمر اللي فات",
      "بيقفل الـ interpreter",
      "بيستورد موديول"
     ],
     "a": 1,
     "why": "The slides list it as the shortcut for repeating the previous command.",
     "whyAr": "السلايد بتذكرها كاختصار إعادة الأمر اللي فات.",
     "sec": "interp"
    },
    {
     "type": "mc",
     "q": "Which statement about a Python program is true?",
     "qAr": "أي جملة عن برنامج بايثون صح؟",
     "opts": [
      "It needs a main method",
      "Statements end with semicolons",
      "There is no main method and statements do not end with semicolons",
      "It must be compiled before running"
     ],
     "optsAr": [
      "محتاج main method",
      "الجمل بتنتهي بفواصل منقوطة",
      "مفيش main method والجمل مش بتنتهي بفواصل منقوطة",
      "لازم يتعمله compile قبل التشغيل"
     ],
     "a": 2,
     "why": "Python differs from Java exactly here.",
     "whyAr": "بايثون بتختلف عن جافا هنا بالظبط.",
     "sec": "first"
    },
    {
     "type": "mc",
     "q": "<span class=\"mth\">print()</span> with nothing inside prints:",
     "qAr": "<span class=\"mth\">print()</span> من غير حاجة جواها بتطبع:",
     "opts": [
      "an error",
      "a blank line",
      "the word None",
      "nothing at all, not even a line"
     ],
     "optsAr": [
      "خطأ",
      "سطر فاضي",
      "كلمة None",
      "ولا حاجة خالص ولا سطر"
     ],
     "a": 1,
     "why": "The slides list print() as a blank line.",
     "whyAr": "السلايد بتذكر print() كسطر فاضي.",
     "sec": "print"
    },
    {
     "type": "mc",
     "q": "A one-line comment in Python starts with:",
     "qAr": "التعليق سطر واحد في بايثون بيبدأ بـ:",
     "opts": [
      "//",
      "#",
      "--",
      "/*"
     ],
     "optsAr": [
      "//",
      "#",
      "--",
      "/*"
     ],
     "a": 1,
     "why": "The syntax given is # comment text.",
     "whyAr": "الـ syntax المذكور هو # comment text.",
     "sec": "comments"
    },
    {
     "type": "mc",
     "q": "A constant is:",
     "qAr": "الثابت هو:",
     "opts": [
      "a variable that changes often",
      "a fixed value such as a number, letter or string",
      "a reserved word",
      "a function"
     ],
     "optsAr": [
      "متغير بيتغير كتير",
      "قيمة ثابتة زي رقم أو حرف أو نص",
      "كلمة محجوزة",
      "دالة"
     ],
     "a": 1,
     "why": "Its value does not change, which is why it is called a constant.",
     "whyAr": "قيمته ما بتتغيرش، وعشان كده اسمه ثابت.",
     "sec": "constants"
    },
    {
     "type": "mc",
     "q": "A variable is:",
     "qAr": "المتغير هو:",
     "opts": [
      "a fixed value",
      "a named place in memory where data is stored and retrieved by name",
      "a type of loop",
      "a comment"
     ],
     "optsAr": [
      "قيمة ثابتة",
      "مكان باسم في الذاكرة بتتخزن فيه البيانات وتترجع بالاسم",
      "نوع من الحلقات",
      "تعليق"
     ],
     "a": 1,
     "why": "Programmers choose the names, and the contents can change later.",
     "whyAr": "المبرمج بيختار الأسماء، والمحتوى ينفع يتغير بعدين.",
     "sec": "variables"
    },
    {
     "type": "mc",
     "q": "After <span class=\"mth\">x = 2</span> then <span class=\"mth\">x = 4</span>, the value of x is:",
     "qAr": "بعد <span class=\"mth\">x = 2</span> وبعدها <span class=\"mth\">x = 4</span>، قيمة x هي:",
     "opts": [
      "2",
      "4",
      "24",
      "an error"
     ],
     "optsAr": [
      "٢",
      "٤",
      "٢٤",
      "خطأ"
     ],
     "a": 1,
     "why": "The new value overwrites the old one; a variable does not keep a history.",
     "whyAr": "القيمة الجديدة بتمسح القديمة، والمتغير مش بيحتفظ بتاريخ.",
     "sec": "variables"
    },
    {
     "type": "mc",
     "q": "The value of <span class=\"mth\">4 + 3 % 5</span> is:",
     "qAr": "قيمة <span class=\"mth\">4 + 3 % 5</span> هي:",
     "opts": [
      "2",
      "7",
      "1",
      "4"
     ],
     "optsAr": [
      "٢",
      "٧",
      "١",
      "٤"
     ],
     "a": 1,
     "why": "3 % 5 = 3 first, then 4 + 3 = 7. Reading left to right gives 2, which is the trap.",
     "whyAr": "٣ % ٥ = ٣ الأول، وبعدها ٤ + ٣ = ٧. والقراءة من الشمال لليمين بتدي ٢ وده الفخ.",
     "sec": "expr"
    },
    {
     "type": "mc",
     "q": "<span class=\"mth\">range(1, 6)</span> produces:",
     "qAr": "<span class=\"mth\">range(1, 6)</span> بتطلع:",
     "opts": [
      "1,2,3,4,5,6",
      "1,2,3,4,5",
      "0,1,2,3,4,5",
      "6 only"
     ],
     "optsAr": [
      "١،٢،٣،٤،٥،٦",
      "١،٢،٣،٤،٥",
      "٠،١،٢،٣،٤،٥",
      "٦ بس"
     ],
     "a": 1,
     "why": "The end value is excluded, so the loop runs five times.",
     "whyAr": "القيمة الأخيرة مش داخلة، فالحلقة بتتنفذ خمس مرات.",
     "sec": "forloop"
    },
    {
     "type": "mc",
     "q": "What does this print? <span class=\"mth\">total = 0; for num in range(1, 6): total += num; print(total)</span>",
     "qAr": "البرنامج ده بيطبع إيه؟ <span class=\"mth\">total = 0; for num in range(1, 6): total += num; print(total)</span>",
     "opts": [
      "10",
      "11",
      "15",
      "5"
     ],
     "optsAr": [
      "١٠",
      "١١",
      "١٥",
      "٥"
     ],
     "a": 2,
     "why": "1+2+3+4+5 = 15, and 6 is not included.",
     "whyAr": "١+٢+٣+٤+٥ = ١٥، والـ٦ مش داخلة.",
     "sec": "forloop"
    },
    {
     "type": "mc",
     "q": "Python strings are immutable, which means:",
     "qAr": "نصوص بايثون immutable، ومعناها:",
     "opts": [
      "they cannot be printed",
      "you cannot update or delete characters inside them",
      "they can only hold numbers",
      "they must use double quotes"
     ],
     "optsAr": [
      "مينفعش تتطبع",
      "مينفعش تعدّل أو تحذف حرف جواها",
      "بتشيل أرقام بس",
      "لازم تستخدم علامات تنصيص مزدوجة"
     ],
     "a": 1,
     "why": "An attempt to change a character of a string raises an error instead.",
     "whyAr": "محاولة تغيير حرف في نص بتطلع خطأ بدل كده.",
     "sec": "strings"
    },
    {
     "type": "mc",
     "q": "String constants in Python can use:",
     "qAr": "ثوابت النص في بايثون ينفع تستخدم:",
     "opts": [
      "single quotes only",
      "double quotes only",
      "single or double quotes",
      "no quotes"
     ],
     "optsAr": [
      "علامات مفردة بس",
      "علامات مزدوجة بس",
      "علامات مفردة أو مزدوجة",
      "من غير علامات"
     ],
     "a": 2,
     "why": "The slides show both forms.",
     "whyAr": "السلايد بتوضّح الشكلين.",
     "sec": "strings"
    },
    {
     "type": "mc",
     "q": "To find out what a program prints, the reliable method is:",
     "qAr": "لمعرفة البرنامج بيطبع إيه، الطريقة المضمونة:",
     "opts": [
      "run it and guess from the output",
      "trace it: write the value of every variable after every line",
      "ask the interpreter to explain",
      "read only the last line"
     ],
     "optsAr": [
      "تشغّله وتخمّن من الناتج",
      "تعمل trace: تكتب قيمة كل متغير بعد كل سطر",
      "تسأل الـ interpreter يفسّر",
      "تقرا آخر سطر بس"
     ],
     "a": 1,
     "why": "Tracing shows the first value, the loop bounds and whether a line adds or replaces.",
     "whyAr": "الـ trace بيوضّح أول قيمة وحدود الحلقة وهل السطر بيضيف ولا بيستبدل.",
     "sec": "trace"
    },
    {
     "type": "mc",
     "q": "Which is the correct way to start a Python program file?",
     "qAr": "إيه الطريقة الصح لبداية ملف بايثون؟",
     "opts": [
      "public static void main",
      "just write the statements directly in the file",
      "#include &lt;stdio.h&gt;",
      "BEGIN"
     ],
     "optsAr": [
      "public static void main",
      "تكتب الجمل مباشرة في الملف",
      "#include &lt;stdio.h&gt;",
      "BEGIN"
     ],
     "a": 1,
     "why": "There is no main method; the main code is written directly in the file.",
     "whyAr": "مفيش main method، والكود الأساسي بيتكتب مباشرة في الملف.",
     "sec": "first"
    },
    {
     "type": "mc",
     "q": "The remainder operator in Python is:",
     "qAr": "معامل الباقي في بايثون هو:",
     "opts": [
      "/",
      "%",
      "//",
      "^"
     ],
     "optsAr": [
      "/",
      "%",
      "//",
      "^"
     ],
     "a": 1,
     "why": "% gives the remainder, and it is evaluated before addition.",
     "whyAr": "% بتدي الباقي، وبتتحسب قبل الجمع.",
     "sec": "expr"
    },
    {
     "type": "mc",
     "q": "Which error does a beginner make with <span class=\"mth\">print(\"Hi\")</span>?",
     "qAr": "أي غلطة بيعملها المبتدئ مع <span class=\"mth\">print(\"Hi\")</span>؟",
     "opts": [
      "forgetting the quotes around the text",
      "using a semicolon at the end",
      "writing it inside a file",
      "using parentheses"
     ],
     "optsAr": [
      "ينسى علامات التنصيص حوالين النص",
      "يحط فاصلة منقوطة في الآخر",
      "يكتبه جوه ملف",
      "يستخدم أقواس"
     ],
     "a": 0,
     "why": "Without quotes Python looks for a variable called Hi and fails.",
     "whyAr": "من غير علامات تنصيص، بايثون بتدوّر على متغير اسمه Hi وبتفشل.",
     "sec": "print"
    }
   ]
  },
  {
   "n": 8,
   "id": "l8",
   "title": "بايثون ٢: القوائم والمجموعات",
   "en": "Python 2 · Lists and Collections",
   "kicker": "المحاضرة ٨ · CHAPTER 2 · PYTHON COLLECTIONS",
   "h1": "القوائم: أول collection في بايثون",
   "sub": "ثوابت القائمة، والـ index، والفرق بين mutable و immutable، و len و + والتقطيع و append و in واللف على القائمة.",
   "sections": [
    {
     "id": "collections",
     "title": "المجموعات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Collections <span class=\"g\">المجموعات</span></h2>\n  <span class=\"en2\">Lecture 8 · Collections</span>\n  <span class=\"lead\">متغير واحد بشيل قيمة واحدة، والـ collection بشيل كتير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Most of our variables have one value in them: when we put a new value in the variable, the old value is overwritten. <span class=\"mth\">x = 2</span> then <span class=\"mth\">x = 4</span> then <span class=\"mth\">print(x)</span> gives 4.</p>\n  </div>\n  <div class=\"ar\">أغلب المتغيرات عندنا فيها قيمة واحدة: لما تحط قيمة جديدة، القديمة بتتمسح. x يساوي اتنين، وبعدها x يساوي أربعة، وبعدها print لـ x بيدي ٤.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>collection</b> allows us to put many values in a single \"variable\", because we can carry all those values around in one convenient package. A <b>list</b> is a kind of collection.</p>\n  </div>\n  <div class=\"ar\">الـ <b>collection</b> بتسمح نحط قيم كتير في «متغير» واحد، لأننا بنشيل القيم دي كلها في باكدج واحد مريح. والـ <b>list</b> نوع من الـ collection.</div>\n</div>"
    },
    {
     "id": "listconst",
     "title": "ثوابت القائمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>List constants <span class=\"g\">ثوابت القائمة</span></h2>\n  <span class=\"en2\">Lecture 8 · List Constants</span>\n  <span class=\"lead\">أقواس مربعة، وأي نوع جواها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>List constants are surrounded by square brackets and the elements are separated by commas: <span class=\"mth\">[1, 24, 76]</span> · <span class=\"mth\">['red', 'yellow', 'blue']</span>. A list element can be any Python object, even another list: <span class=\"mth\">[1, [5, 6], 7]</span>. A list can also be empty: <span class=\"mth\">[]</span>.</p>\n  </div>\n  <div class=\"ar\">ثوابت القائمة بين أقواس مربعة والعناصر بينهم فاصلة: [1, 24, 76] و ['red', 'yellow', 'blue']. وعنصر القائمة ممكن يكون أي object في بايثون، حتى قائمة تانية: [1, [5, 6], 7]. والقائمة ينفع تكون فاضية: [].</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides' example of carrying values around: <span class=\"mth\">friends = ['Joseph', 'Glenn', 'Sally']</span> and <span class=\"mth\">carryon = ['socks', 'shirt', 'perfume']</span>.</p>\n  </div>\n  <div class=\"ar\">ومثال السلايد على شيل القيم: friends تساوي Joseph و Glenn و Sally، و carryon تساوي socks و shirt و perfume.</div>\n</div>"
    },
    {
     "id": "index",
     "title": "جوه القائمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Looking inside a list <span class=\"g\">جوه القائمة</span></h2>\n  <span class=\"en2\">Lecture 8 · Looking Inside Lists</span>\n  <span class=\"lead\">الـ index بيبدأ من صفر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Just like strings, we can get at any single element in a list using an <b>index</b> in square brackets. With <span class=\"mth\">friends = ['Joseph', 'Glenn', 'Sally']</span>, <span class=\"mth\">print(friends[1])</span> prints Glenn.</p>\n  </div>\n  <div class=\"ar\">زي النصوص بالظبط، ينفع توصل لأي عنصر واحد في القائمة باستخدام <b>index</b> بين أقواس مربعة. مع friends تساوي Joseph و Glenn و Sally، فـ print(friends[1]) بتطبع Glenn.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The index starts at 0, so index 1 is the second element. That one fact causes more wrong answers than any other in this lecture.</p>\n  </div>\n  <div class=\"ar\">الـ index بيبدأ من صفر، فـ index ١ هو العنصر التاني. والحقيقة دي بتسبب إجابات غلط أكتر من أي حاجة تانية في المحاضرة.</div>\n</div>"
    },
    {
     "id": "mutable",
     "title": "mutable و immutable",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Mutable and immutable <span class=\"g\">متغير ومش متغير</span></h2>\n  <span class=\"en2\">Lecture 8 · Lists are Mutable</span>\n  <span class=\"lead\">القوائم بتتعدل، والنصوص لأ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Strings are immutable</b>: we cannot change a character inside a string. <b>Lists are mutable</b>: we can change an element of a list using the index operator.</p>\n  </div>\n  <div class=\"ar\"><b>النصوص immutable</b>: مينفعش نغيّر حرف جوه نص. و<b>القوائم mutable</b>: ينفع نغيّر عنصر في القائمة باستخدام الـ index.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So <span class=\"mth\">lotto = [2, 14, 26, 41, 63]</span> can become <span class=\"mth\">lotto[2] = 28</span>, while the same operation on a string raises a traceback. Same syntax, different type, different rule.</p>\n  </div>\n  <div class=\"ar\">فـ lotto تساوي [2, 14, 26, 41, 63] ينفع تبقى lotto[2] = 28، بينما نفس العملية على نص بتطلع traceback. نفس الـ syntax، نوع مختلف، قاعدة مختلفة.</div>\n</div>"
    },
    {
     "id": "len",
     "title": "دالة len",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>len() <span class=\"g\">دالة len</span></h2>\n  <span class=\"en2\">Lecture 8 · How Long is a List?</span>\n  <span class=\"lead\">عدد العناصر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <span class=\"mth\">len()</span> function takes a list and returns the number of elements in it: <span class=\"mth\">print(len(greet))</span> gives 9 when greet holds a nine-character string, and the same function counts the elements of a list.</p>\n  </div>\n  <div class=\"ar\">دالة len بتاخد قائمة وبترجّع عدد العناصر فيها: print(len(greet)) بتدي ٩ لما greet تكون نص بتسعة حروف، ونفس الدالة بتعدّ عناصر القائمة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>len counts elements, not characters inside them: a list of three names has len 3, whatever the length of the names.</p>\n  </div>\n  <div class=\"ar\">len بتعدّ العناصر، مش الحروف اللي جواها: قائمة فيها تلات أسماء طولها ٣، مهما كان طول الأسماء.</div>\n</div>"
    },
    {
     "id": "concat",
     "title": "الجمع بـ +",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Concatenating with + <span class=\"g\">الجمع بـ +</span></h2>\n  <span class=\"en2\">Lecture 8 · Concatenating Lists</span>\n  <span class=\"lead\">قائمتين تبقوا قائمة جديدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We can create a new list by adding two existing lists together: <span class=\"mth\">a = [1, 2, 3]</span> and <span class=\"mth\">b = [4, 5, 6]</span>, then <span class=\"mth\">a + b</span> gives <span class=\"mth\">[1, 2, 3, 4, 5, 6]</span>.</p>\n  </div>\n  <div class=\"ar\">ينفع نعمل قائمة جديدة بجمع قائمتين موجودتين: a تساوي [1, 2, 3] و b تساوي [4, 5, 6]، وبعدها a + b بتدي [1, 2, 3, 4, 5, 6].</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The plus creates a <b>new</b> list; it does not change a or b. That is the same idea as strings: every operation that \"adds\" produces a new object.</p>\n  </div>\n  <div class=\"ar\">الزائد بيعمل قائمة <b>جديدة</b>، ومش بيغيّر a ولا b. وده نفس فكرة النصوص: كل عملية «جمع» بتطلع object جديد.</div>\n</div>"
    },
    {
     "id": "slice",
     "title": "التقطيع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Slicing with : <span class=\"g\">التقطيع بالنقطتين</span></h2>\n  <span class=\"en2\">Lecture 8 · Slicing</span>\n  <span class=\"lead\">جزء من القائمة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Lists can be sliced using the colon: <span class=\"mth\">list[start:end]</span> gives the elements from start up to, but <b>not including</b>, end.</p>\n  </div>\n  <div class=\"ar\">القوائم ينفع تتقطع بالنقطتين: list[start:end] بتدي العناصر من البداية لحد النهاية، <b>من غير</b> ما تشمل النهاية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The same \"end is excluded\" rule as range from the previous lecture. Learn it once and it covers both.</p>\n  </div>\n  <div class=\"ar\">نفس قاعدة «النهاية مش داخلة» بتاعة range في المحاضرة اللي فاتت. اتعلمها مرة وتغطي الاتنين.</div>\n</div>"
    },
    {
     "id": "build",
     "title": "بناء قائمة بـ append",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Building a list with append <span class=\"g\">بناء قائمة بـ append</span></h2>\n  <span class=\"en2\">Lecture 8 · Building a List</span>\n  <span class=\"lead\">من فاضية لعناصر بالترتيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We can create an empty list and then add elements using the <b>append</b> method: <span class=\"mth\">stuff = list()</span> then <span class=\"mth\">stuff.append('book')</span>, <span class=\"mth\">stuff.append(99)</span>, <span class=\"mth\">stuff.append('cookie')</span> gives <span class=\"mth\">['book', 99, 'cookie']</span>.</p>\n  </div>\n  <div class=\"ar\">ينفع نعمل قائمة فاضية وبعدها نضيف عناصر بدالة append: stuff تساوي list()، وبعدها append لـ book، وappend لـ 99، وappend لـ cookie، فتبقى ['book', 99, 'cookie'].</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The list stays in order, and new elements go at the end. append changes the list itself, unlike + which makes a new one.</p>\n  </div>\n  <div class=\"ar\">القائمة بتفضل بالترتيب، والعناصر الجديدة بتتحط في الآخر. و append بتغيّر القائمة نفسها، على عكس + اللي بتعمل واحدة جديدة.</div>\n</div>"
    },
    {
     "id": "incheck",
     "title": "العنصر موجود ولا لأ",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Is something in a list? <span class=\"g\">العنصر موجود ولا لأ</span></h2>\n  <span class=\"en2\">Lecture 8 · Membership</span>\n  <span class=\"lead\">سؤال بـ in.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You check whether an item is in a list with <span class=\"mth\">in</span>, which gives True or False: <span class=\"mth\">'book' in stuff</span> is True after the append example above.</p>\n  </div>\n  <div class=\"ar\">بتشيك إذا كان عنصر موجود في القائمة بـ in، واللي بيدي True أو False: 'book' in stuff بتطلع True بعد مثال الـ append اللي فوق.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is the list version of the question a search program asks before it does anything else.</p>\n  </div>\n  <div class=\"ar\">ودي نسخة القوائم من السؤال اللي أي برنامج بحث بيسأله قبل ما يعمل أي حاجة.</div>\n</div>"
    },
    {
     "id": "loops",
     "title": "اللف على القائمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Looping over a list <span class=\"g\">اللف على القائمة</span></h2>\n  <span class=\"en2\">Lecture 8 · Loops and Lists</span>\n  <span class=\"lead\">for بتاخد عنصر عنصر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <span class=\"mth\">for</span> loop over a list takes one element at a time: <span class=\"mth\">for name in friends: print(name)</span> prints every name in order, without any index arithmetic.</p>\n  </div>\n  <div class=\"ar\">حلقة for على قائمة بتاخد عنصر واحد كل مرة: for name in friends وبعدها print(name) بتطبع كل اسم بالترتيب، من غير أي حساب index.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Inside the loop you can also keep a running total, which is how a list of numbers becomes a sum or an average.</p>\n  </div>\n  <div class=\"ar\">وجوه الحلقة ينفع تحتفظ بمجموع جاري، وبكده قائمة أرقام تتحول لمجموع أو متوسط.</div>\n</div>"
    },
    {
     "id": "trace",
     "title": "تتبع كود القوائم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Tracing list code <span class=\"g\">تتبع كود القوائم</span></h2>\n  <span class=\"en2\">Lecture 8 · Tracing</span>\n  <span class=\"lead\">اكتب القائمة بعد كل سطر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>When a program changes a list, trace the list itself after every line, not only the variables. append adds at the end, an index assignment replaces one element, and slicing makes a copy.</p>\n  </div>\n  <div class=\"ar\">لما البرنامج بيغيّر قائمة، تابع القائمة نفسها بعد كل سطر، مش المتغيرات بس. و append بتضيف في الآخر، وإسناد الـ index بيستبدل عنصر، والتقطيع بيعمل نسخة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The three classic traps: counting from 1 instead of 0, forgetting that slicing excludes the end, and expecting <span class=\"mth\">+</span> to change the original list.</p>\n  </div>\n  <div class=\"ar\">التلات فخاخ الكلاسيكية: تعدّ من ١ بدل صفر، وتنسى إن التقطيع مش بيشمل النهاية، وتتوقع إن + بتغيّر القائمة الأصلية.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 8 · quick review</span>\n  <span class=\"lead\">القوائم في صفحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: a collection holds many values in one variable, and a list is a collection · list constants use square brackets and commas, and can be empty or nested · indexing starts at 0 · lists are mutable, strings are not · len counts elements · + makes a new list, append changes the list · slicing excludes the end · in tests membership · and a for loop walks the list.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: الـ collection بتشيل قيم كتير في متغير واحد، والقائمة نوع منها · وثوابت القائمة بأقواس مربعة وفواصل، وينفع تكون فاضية أو جواها قائمة · والـ index بيبدأ من صفر · والقوائم mutable والنصوص لأ · و len بتعدّ العناصر · و + بتعمل قائمة جديدة و append بتغيّر القائمة · والتقطيع مش بيشمل النهاية · و in بتختبر الوجود · و for بتمشي على القائمة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mistakes: writing <span class=\"mth\">friends[1]</span> expecting the first name · trying to edit a string character · thinking len counts characters inside a list's elements · expecting + to modify the original list · forgetting the end of a slice is excluded · and appending inside a loop that never ends.</p>\n  </div>\n  <div class=\"ar\">ست غلطات: تكتب friends[1] وتتوقع أول اسم · وتحاول تعدّل حرف في نص · وتفتكر len بتعدّ حروف عناصر القائمة · وتتوقع إن + بتعدّل القائمة الأصلية · وتنسى إن نهاية التقطيع مش داخلة · وتعمل append جوه حلقة مش بتخلص.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A collection in Python allows you to:",
     "qAr": "الـ collection في بايثون بتسمح لك إنك:",
     "opts": [
      "store only numbers",
      "put many values in a single variable",
      "store only text",
      "avoid using variables"
     ],
     "optsAr": [
      "تخزّن أرقام بس",
      "تحط قيم كتير في متغير واحد",
      "تخزّن نصوص بس",
      "تستغنى عن المتغيرات"
     ],
     "a": 1,
     "why": "A collection carries many values in one convenient package, and a list is a kind of collection.",
     "whyAr": "الـ collection بتشيل قيم كتير في باكدج واحد، والقائمة نوع منها.",
     "sec": "collections"
    },
    {
     "type": "mc",
     "q": "List constants are written with:",
     "qAr": "ثوابت القائمة بتتكتب بـ:",
     "opts": [
      "parentheses ()",
      "square brackets []",
      "braces {}",
      "angle brackets &lt;>"
     ],
     "optsAr": [
      "أقواس دائرية ()",
      "أقواس مربعة []",
      "أقواس معقوفة {}",
      "أقواس زاوية &lt;>"
     ],
     "a": 1,
     "why": "The slides: list constants are surrounded by square brackets with commas between elements.",
     "whyAr": "السلايد: ثوابت القائمة بين أقواس مربعة وبينها فواصل.",
     "sec": "listconst"
    },
    {
     "type": "mc",
     "q": "Which of these is a valid Python list?",
     "qAr": "أي واحد من دول قائمة بايثون صحيحة؟",
     "opts": [
      "(1, 2, 3)",
      "[1, 2, 3]",
      "{1, 2, 3}",
      "&lt;1, 2, 3&gt;"
     ],
     "optsAr": [
      "(1, 2, 3)",
      "[1, 2, 3]",
      "{1, 2, 3}",
      "&lt;1, 2, 3&gt;"
     ],
     "a": 1,
     "why": "Square brackets, and a list can even contain another list or be empty.",
     "whyAr": "أقواس مربعة، والقائمة ممكن تحتوي قائمة تانية أو تكون فاضية.",
     "sec": "listconst"
    },
    {
     "type": "mc",
     "q": "With <span class=\"mth\">friends = ['Joseph', 'Glenn', 'Sally']</span>, <span class=\"mth\">print(friends[1])</span> prints:",
     "qAr": "مع <span class=\"mth\">friends = ['Joseph', 'Glenn', 'Sally']</span>، <span class=\"mth\">print(friends[1])</span> بتطبع:",
     "opts": [
      "Joseph",
      "Glenn",
      "Sally",
      "an error"
     ],
     "optsAr": [
      "Joseph",
      "Glenn",
      "Sally",
      "خطأ"
     ],
     "a": 1,
     "why": "Indexing starts at 0, so index 1 is the second element, Glenn.",
     "whyAr": "الـ index بيبدأ من صفر، فـ index ١ هو العنصر التاني، Glenn.",
     "sec": "index"
    },
    {
     "type": "mc",
     "q": "Lists are mutable. This means:",
     "qAr": "القوائم mutable، ومعناها:",
     "opts": [
      "an element can be changed using the index operator",
      "a list cannot be printed",
      "a list cannot be empty",
      "a list can only hold numbers"
     ],
     "optsAr": [
      "ينفع تغيّر عنصر باستخدام الـ index",
      "القائمة مينفعش تتطبع",
      "القائمة مينفعش تكون فاضية",
      "القائمة بتشيل أرقام بس"
     ],
     "a": 0,
     "why": "Strings are immutable; lists are mutable and can be changed by index.",
     "whyAr": "النصوص immutable، والقوائم mutable وبتتغير بالـ index.",
     "sec": "mutable"
    },
    {
     "type": "mc",
     "q": "Trying to change a character inside a string in Python:",
     "qAr": "محاولة تغيير حرف جوه نص في بايثون:",
     "opts": [
      "works like a list",
      "raises an error because strings are immutable",
      "silently does nothing",
      "changes the whole string"
     ],
     "optsAr": [
      "بتشتغل زي القائمة",
      "بتطلع خطأ لأن النصوص immutable",
      "مش بتعمل حاجة بصمت",
      "بتغيّر النص كله"
     ],
     "a": 1,
     "why": "Strings are immutable: characters cannot be updated or deleted inside them.",
     "whyAr": "النصوص immutable: مينفعش تعدّل أو تحذف حروف جواها.",
     "sec": "mutable"
    },
    {
     "type": "mc",
     "q": "<span class=\"mth\">len()</span> on a list returns:",
     "qAr": "<span class=\"mth\">len()</span> على قائمة بترجّع:",
     "opts": [
      "the number of characters in the first element",
      "the number of elements in the list",
      "the last element",
      "the sum of the elements"
     ],
     "optsAr": [
      "عدد حروف أول عنصر",
      "عدد العناصر في القائمة",
      "آخر عنصر",
      "مجموع العناصر"
     ],
     "a": 1,
     "why": "It counts elements, not what is inside them.",
     "whyAr": "بتعدّ العناصر، مش اللي جواها.",
     "sec": "len"
    },
    {
     "type": "mc",
     "q": "<span class=\"mth\">[1, 2, 3] + [4, 5, 6]</span> gives:",
     "qAr": "<span class=\"mth\">[1, 2, 3] + [4, 5, 6]</span> بتدي:",
     "opts": [
      "[5, 7, 9]",
      "[1, 2, 3, 4, 5, 6]",
      "[[1, 2, 3], [4, 5, 6]]",
      "an error"
     ],
     "optsAr": [
      "[5, 7, 9]",
      "[1, 2, 3, 4, 5, 6]",
      "[[1, 2, 3], [4, 5, 6]]",
      "خطأ"
     ],
     "a": 1,
     "why": "Plus concatenates lists into a new list; it does not add element by element.",
     "whyAr": "الزائد بيضم القوائم في قائمة جديدة، ومش بيجمع عنصر بعنصر.",
     "sec": "concat"
    },
    {
     "type": "mc",
     "q": "After <span class=\"mth\">a = [1, 2, 3]</span> and <span class=\"mth\">b = a + [4]</span>, the value of a is:",
     "qAr": "بعد <span class=\"mth\">a = [1, 2, 3]</span> و <span class=\"mth\">b = a + [4]</span>، قيمة a هي:",
     "opts": [
      "[1, 2, 3, 4]",
      "[1, 2, 3]",
      "[4]",
      "an error"
     ],
     "optsAr": [
      "[1, 2, 3, 4]",
      "[1, 2, 3]",
      "[4]",
      "خطأ"
     ],
     "a": 1,
     "why": "Plus creates a new list; it does not modify the original.",
     "whyAr": "الزائد بيعمل قائمة جديدة، ومش بيعدّل الأصلية.",
     "sec": "concat"
    },
    {
     "type": "mc",
     "q": "With the list <span class=\"mth\">stuff = ['book', 99, 'cookie']</span>, <span class=\"mth\">stuff[0:2]</span> gives:",
     "qAr": "مع القائمة <span class=\"mth\">stuff = ['book', 99, 'cookie']</span>، <span class=\"mth\">stuff[0:2]</span> بتدي:",
     "opts": [
      "['book', 99, 'cookie']",
      "['book', 99]",
      "[99, 'cookie']",
      "['book']"
     ],
     "optsAr": [
      "['book', 99, 'cookie']",
      "['book', 99]",
      "[99, 'cookie']",
      "['book']"
     ],
     "a": 1,
     "why": "Slicing excludes the end index, so 0:2 gives elements 0 and 1.",
     "whyAr": "التقطيع مش بيشمل نهاية المدى، فـ 0:2 بيدي العنصرين صفر وواحد.",
     "sec": "slice"
    },
    {
     "type": "mc",
     "q": "<span class=\"mth\">append</span> does what to a list?",
     "qAr": "<span class=\"mth\">append</span> بتعمل إيه في القائمة؟",
     "opts": [
      "adds an element at the end, changing the list",
      "creates a new list and leaves the old one",
      "sorts the list",
      "removes the last element"
     ],
     "optsAr": [
      "بتضيف عنصر في الآخر وبتغيّر القائمة",
      "بتعمل قائمة جديدة وبتسيب القديمة",
      "بترتب القائمة",
      "بتشيل آخر عنصر"
     ],
     "a": 0,
     "why": "After three appends, the list is ['book', 99, 'cookie'] in that order.",
     "whyAr": "بعد تلات append، القائمة تبقى ['book', 99, 'cookie'] بالترتيب ده.",
     "sec": "build"
    },
    {
     "type": "mc",
     "q": "To test whether an item exists in a list you use:",
     "qAr": "عشان تختبر وجود عنصر في قائمة بتستخدم:",
     "opts": [
      "in",
      "len",
      "append",
      "slice"
     ],
     "optsAr": [
      "in",
      "len",
      "append",
      "slice"
     ],
     "a": 0,
     "why": "'book' in stuff returns True or False.",
     "whyAr": "'book' in stuff بترجّع True أو False.",
     "sec": "incheck"
    },
    {
     "type": "mc",
     "q": "A <span class=\"mth\">for</span> loop over a list:",
     "qAr": "حلقة <span class=\"mth\">for</span> على قائمة:",
     "opts": [
      "needs an index variable and a range",
      "takes one element at a time",
      "only works on numbers",
      "cannot print"
     ],
     "optsAr": [
      "محتاجة متغير index و range",
      "بتاخد عنصر واحد كل مرة",
      "بتشتغل على أرقام بس",
      "مينفعش تطبع"
     ],
     "a": 1,
     "why": "for name in friends: print(name) prints every name in order without index arithmetic.",
     "whyAr": "for name in friends وبعدها print(name) بتطبع كل اسم بالترتيب من غير حساب index.",
     "sec": "loops"
    },
    {
     "type": "mc",
     "q": "A list of three names has <span class=\"mth\">len</span> equal to:",
     "qAr": "قائمة فيها تلات أسماء طولها بـ len:",
     "opts": [
      "3",
      "the number of letters in all names",
      "1",
      "0"
     ],
     "optsAr": [
      "٣",
      "عدد حروف كل الأسماء",
      "١",
      "٠"
     ],
     "a": 0,
     "why": "len counts elements, not characters inside them.",
     "whyAr": "len بتعدّ العناصر، مش الحروف اللي جواها.",
     "sec": "len"
    },
    {
     "type": "mc",
     "q": "Which operation creates a new list without touching the original?",
     "qAr": "أي عملية بتعمل قائمة جديدة من غير ما تلمس الأصلية؟",
     "opts": [
      "append",
      "index assignment",
      "concatenation with +",
      "none of them"
     ],
     "optsAr": [
      "append",
      "إسناد index",
      "الجمع بـ +",
      "ولا واحدة"
     ],
     "a": 2,
     "why": "append and index assignment change the list itself; + produces a new one.",
     "whyAr": "append وإسناد الـ index بيغيّروا القائمة نفسها، و + بتطلع واحدة جديدة.",
     "sec": "slice"
    },
    {
     "type": "mc",
     "q": "An empty list is written as:",
     "qAr": "القائمة الفاضية بتتكتب:",
     "opts": [
      "[]",
      "[ ]",
      "()",
      "{}"
     ],
     "optsAr": [
      "[]",
      "فراغين",
      "()",
      "{}"
     ],
     "a": 0,
     "why": "The slides show print([]) as a valid empty list.",
     "whyAr": "السلايد بتوضّح print([]) كقائمة فاضية صحيحة.",
     "sec": "listconst"
    },
    {
     "type": "mc",
     "q": "Which is a list containing another list?",
     "qAr": "أي واحد قائمة جواها قائمة؟",
     "opts": [
      "[1, 2, 3]",
      "[1, [5, 6], 7]",
      "(1, 5, 6, 7)",
      "{1, 5, 6}"
     ],
     "optsAr": [
      "[1, 2, 3]",
      "[1, [5, 6], 7]",
      "(1, 5, 6, 7)",
      "{1, 5, 6}"
     ],
     "a": 1,
     "why": "A list element can be any Python object, even another list.",
     "whyAr": "عنصر القائمة ممكن يكون أي object، حتى قائمة تانية.",
     "sec": "listconst"
    },
    {
     "type": "mc",
     "q": "Tracing list code means:",
     "qAr": "تتبع كود القوائم معناه:",
     "opts": [
      "running the program and reading only the last line",
      "writing the state of the list after every line",
      "deleting the list",
      "sorting the list first"
     ],
     "optsAr": [
      "تشغّل البرنامج وتقرا آخر سطر بس",
      "تكتب حالة القائمة بعد كل سطر",
      "تمسح القائمة",
      "ترتب القائمة الأول"
     ],
     "a": 1,
     "why": "append adds, index assignment replaces, slicing copies — the trace shows which happened.",
     "whyAr": "append بتضيف، وإسناد الـ index بيستبدل، والتقطيع بينسخ، والـ trace بيوضّح اللي حصل.",
     "sec": "trace"
    },
    {
     "type": "mc",
     "q": "What is the output of <span class=\"mth\">nums = [10, 20, 30]; print(nums[1] + nums[2])</span>?",
     "qAr": "الناتج من <span class=\"mth\">nums = [10, 20, 30]; print(nums[1] + nums[2])</span>؟",
     "opts": [
      "30",
      "50",
      "60",
      "an error"
     ],
     "optsAr": [
      "٣٠",
      "٥٠",
      "٦٠",
      "خطأ"
     ],
     "a": 1,
     "why": "nums[1] is 20 and nums[2] is 30, so the sum is 50.",
     "whyAr": "nums[1] بيساوي ٢٠ و nums[2] بيساوي ٣٠، فالمجموع ٥٠.",
     "sec": "index"
    }
   ]
  },
  {
   "n": 9,
   "id": "l9",
   "title": "الشبكات ١: المقدمة والتوبولوجيات",
   "en": "Networks 1 · Intro and Topologies",
   "kicker": "المحاضرة ٩ · CHAPTER 1 · NETWORKS",
   "h1": "الشبكات: من الـ protocol لتوبولوجيا الـ bus والـ ring والـ mesh",
   "sub": "تعريف الشبكة والـ protocol، والإنترنت كشبكة من شبكات، وتوبولوجيا الشبكة وأنواعها ومقايضاتها.",
   "sections": [
    {
     "id": "net",
     "title": "شبكة الكمبيوتر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What a computer network is <span class=\"g\">شبكة الكمبيوتر إيه</span></h2>\n  <span class=\"en2\">Lecture 9 · Computer Network</span>\n  <span class=\"lead\">أجهزة متوصلة، بتبدّل بيانات وتشارك موارد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>computer network</b> is interconnected computing devices that can exchange data and share resources with each other. These networked devices use a system of rules, called <b>communications protocols</b>, to transmit information over physical or wireless technologies.</p>\n  </div>\n  <div class=\"ar\">شبكة الكمبيوتر هي أجهزة حوسبة مترابطة بتقدر تتبادل البيانات وتشارك الموارد مع بعض. والأجهزة دي بتستخدم نظام قواعد اسمه <b>communications protocols</b> لنقل المعلومات عبر تقنيات سلكية أو لاسلكية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two words carry the definition: <b>interconnected</b> (there is a link) and <b>protocols</b> (there is an agreed set of rules). Devices without rules are not a network, they are just machines next to each other.</p>\n  </div>\n  <div class=\"ar\">كلمتين شايلين التعريف: <b>مترابطة</b> يعني فيه وصلة، و<b>protocols</b> يعني فيه قواعد متفق عليها. وأجهزة من غير قواعد مش شبكة، هي أجهزة جنب بعض وخلاص.</div>\n</div>"
    },
    {
     "id": "protocol",
     "title": "الـ protocol",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What a protocol is <span class=\"g\">الـ protocol إيه</span></h2>\n  <span class=\"en2\">Lecture 9 · What's a protocol?</span>\n  <span class=\"lead\">اتفاق على الرسائل والأفعال.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Human protocols: \"what's the time?\", \"I have a question\", introductions. <b>Network protocols</b> are the same idea between computers rather than humans: rules for the specific messages sent and the specific actions taken when a message is received or another event happens.</p>\n  </div>\n  <div class=\"ar\">الـ protocols عند البشر: «الساعة كام؟»، «عندي سؤال»، التعريف بنفسك. و<b>network protocols</b> نفس الفكرة بس بين الكمبيوترات مش البشر: قواعد للرسائل المعينة اللي تتبعت، والأفعال المعينة اللي تتعمل لما رسالة توصل أو حدث يحصل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>All communication activity on the Internet is governed by protocols. The slides' examples: HTTP for the web, streaming video, Skype, TCP, IP, WiFi, 4G and 5G, and Ethernet.</p>\n  </div>\n  <div class=\"ar\">كل نشاط اتصال على الإنترنت محكوم بالـ protocols. وأمثلة السلايد: HTTP للويب، وبث الفيديو، وسكايب، و TCP و IP و WiFi و 4G و 5G و Ethernet.</div>\n</div>"
    },
    {
     "id": "internet",
     "title": "الإنترنت من تحت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The Internet: a nuts and bolts view <span class=\"g\">الإنترنت من تحت</span></h2>\n  <span class=\"en2\">Lecture 9 · The Internet</span>\n  <span class=\"lead\">شبكة من شبكات، ومزودين متوصلين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The Internet is a <b>\"network of networks\"</b>: interconnected ISPs. The slides' picture puts a mobile network, a home network, an enterprise network, a datacenter network and a content provider network, all joined through local, regional, national and global ISPs.</p>\n  </div>\n  <div class=\"ar\">الإنترنت <b>«شبكة من شبكات»</b>: مزودو خدمة مترابطون. وصورة السلايد بتحط شبكة موبايل، وشبكة بيت، وشبكة مؤسسة، وشبكة داتا سنتر، وشبكة مزود محتوى، وكلهم موصولين عبر مزودين محليين وإقليميين وقوميين وعالميين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Internet standards come from the <b>IETF</b> (Internet Engineering Task Force), which publishes them as <b>RFC</b> (Request for Comments) documents.</p>\n  </div>\n  <div class=\"ar\">ومعايير الإنترنت بتيجي من الـ <b>IETF</b> اللي بتنشرها في وثائق اسمها <b>RFC</b>.</div>\n</div>"
    },
    {
     "id": "services",
     "title": "الإنترنت كخدمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The Internet as a service <span class=\"g\">الإنترنت كخدمة</span></h2>\n  <span class=\"en2\">Lecture 9 · A services view</span>\n  <span class=\"lead\">البنية اللي بتقدم خدمات للتطبيقات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>From the services view, the Internet is infrastructure that provides services to applications: the web, streaming video, multimedia conferencing, email, games, e-commerce, social media, inter-connected appliances.</p>\n  </div>\n  <div class=\"ar\">من ناحية الخدمات، الإنترنت بنية تحتية بتقدم خدمات للتطبيقات: الويب، وبث الفيديو، والمؤتمرات المتعددة الوسائط، والإيميل، والألعاب، والتجارة الإلكترونية، والسوشيال ميديا، والأجهزة المتوصلة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It provides a programming interface to distributed applications — \"hooks\" that let sending and receiving apps connect to and use the Internet transport service — with service options analogous to a postal service.</p>\n  </div>\n  <div class=\"ar\">وبتوفر واجهة برمجية للتطبيقات الموزعة، يعني «خطافات» بتخلي التطبيقات اللي بتبعت واللي بتستقبل تتوصل بخدمة النقل في الإنترنت وتستخدمها، بخدمات زي البريد بالظبط.</div>\n</div>"
    },
    {
     "id": "topo",
     "title": "توبولوجيا الشبكة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Network topology <span class=\"g\">توبولوجيا الشبكة</span></h2>\n  <span class=\"en2\">Lecture 9 · Network Topologies</span>\n  <span class=\"lead\">الشكل اللي الأجهزة بترتب بيه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>network topology</b> refers to the physical and logical arrangement of nodes (network devices, servers, host machines) and the links between them to form a computer network. The <b>physical</b> topology is the physical layout of nodes and connections; the <b>logical</b> topology defines how the network is set up, including which nodes connect and how, and the pattern of data transfers.</p>\n  </div>\n  <div class=\"ar\"><b>توبولوجيا الشبكة</b> هي الترتيب المادي والمنطقي للعُقد (أجهزة الشبكة والسيرفرات والماكينات) والوصلات بينهم لتكوين شبكة. والتوبولوجيا <b>المادية</b> هي التخطيط المادي للعقد والوصلات، و<b>المنطقية</b> بتحدد الشبكة متظبطة إزاي، مين بيتوصل بمين، ونمط نقل البيانات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Topologies are often represented as a graph, and the most known ones are <b>bus, ring, mesh, star, tree</b>.</p>\n  </div>\n  <div class=\"ar\">والتوبولوجيات بتتمثل غالبًا كـ graph، وأشهرها: <b>bus و ring و mesh و star و tree</b>.</div>\n</div>"
    },
    {
     "id": "why",
     "title": "ليه التوبولوجيا مهمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Why topology matters <span class=\"g\">ليه التوبولوجيا مهمة</span></h2>\n  <span class=\"en2\">Lecture 9 · Why is topology important?</span>\n  <span class=\"lead\">أداء، وصيانة، وتكلفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Topology plays a major role in how a network functions: it has a direct effect on functionality. Choosing the right topology can increase performance, because a properly chosen topology increases energy efficiency and data transfer rates, and makes maintenance easier.</p>\n  </div>\n  <div class=\"ar\">التوبولوجيا ليها دور كبير في شغل الشبكة، وليها تأثير مباشر على الوظيفة. واختيار التوبولوجيا الصح بيزود الأداء، لأن الاختيار الصح بيزوّد كفاءة الطاقة وسرعة نقل البيانات ويسهّل الصيانة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A well-defined topology also makes it easier for network admins to locate faults, troubleshoot issues and allocate network resources.</p>\n  </div>\n  <div class=\"ar\">والتوبولوجيا المحددة كويس بتسهّل على مسؤولي الشبكة تحديد الأعطال وحل المشاكل وتوزيع موارد الشبكة.</div>\n</div>"
    },
    {
     "id": "bus",
     "title": "توبولوجيا الـ bus",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Bus topology <span class=\"g\">توبولوجيا الـ bus</span></h2>\n  <span class=\"en2\">Lecture 9 · Bus Topology</span>\n  <span class=\"lead\">كابل واحد، والكل عليه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Also called <b>line topology</b>, a bus topology is a network setup where each computer and network device is connected to a single cable or <b>backbone</b>. The protocol associated with it in the slides is <b>Token Bus (IEEE 802.4)</b>.</p>\n  </div>\n  <div class=\"ar\">وتتسمى كمان <b>line topology</b>، وهي إعداد كل جهاز فيه متوصل بكابل واحد اسمه <b>backbone</b>. والـ protocol المرتبط بيها في السلايد هو <b>Token Bus</b> بمعيار IEEE 802.4.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Bus networks work best when a limited number of hosts are connected to the common bus, and their efficiency is affected severely when a large number of stations need network access. That is why bus was popular in the past, for small wired networks, and is less popular now with heavy traffic.</p>\n  </div>\n  <div class=\"ar\">شبكات الـ bus بتشتغل أحسن لما عدد الأجهزة المتوصلة بالكابل المشترك يكون محدود، وكفاءتها بتتأثر بشدة لما عدد كبير من الأجهزة يحتاج وصول للشبكة. وعشان كده كانت مشهورة زمان في الشبكات السلكية الصغيرة، وقلت شعبيتها دلوقتي مع الحمل الكبير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Advantage from the slides: it requires less cable length than other topologies such as star.</p>\n  </div>\n  <div class=\"ar\">وميزتها في السلايد: محتاجة كابل أقل من توبولوجيات تانية زي star.</div>\n</div>"
    },
    {
     "id": "ring",
     "title": "توبولوجيا الـ ring",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Ring topology <span class=\"g\">توبولوجيا الـ ring</span></h2>\n  <span class=\"en2\">Lecture 9 · Ring Topology</span>\n  <span class=\"lead\">دايرة، والرسالة بتلف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In a ring, each node is connected with exactly two other nodes forming a single data path in the form of a ring. In the basic ring, messages travel in <b>one direction only</b>. Each node acts as a relay: it forwards messages addressed to other nodes to the next node on the ring.</p>\n  </div>\n  <div class=\"ar\">في الـ ring، كل عقدة متوصلة بعقدتين بالظبط، وبيكوّنوا مسار بيانات واحد على شكل حلقة. وفي الـ ring الأساسي، الرسايل بتمشي في <b>اتجاه واحد بس</b>. وكل عقدة بتعمل relay: بتبعت الرسايل اللي مش ليها للعقدة اللي بعدها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The token travels from one node to the next until it reaches its destination (Token Ring, IEEE 802.5). The main issue is reliability: if a single link is broken, communication between certain nodes is impeded, or the entire network splits into two.</p>\n  </div>\n  <div class=\"ar\">والـ token بيمشي من عقدة للتانية لحد ما يوصل لهدفه، بمعيار Token Ring IEEE 802.5. والمشكلة الأساسية هي الاعتمادية: لو وصلة واحدة اتقطعت، الاتصال بين عقد معينة بيتعطل، أو الشبكة كلها تنقسم نصين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The fix in the slides: a <b>dual ring</b>, where communication is possible both clockwise and anticlockwise, adding redundancy. A ring that allows one direction is unidirectional; allowing both makes it bidirectional.</p>\n  </div>\n  <div class=\"ar\">والحل في السلايد: <b>dual ring</b>، بحيث الاتصال ممكن في الاتجاهين مع عقارب الساعة وعكسها، وده بيضيف تكرار احتياطي. والحلقة اللي بتسمح باتجاه واحد اسمها unidirectional، واللي بتسمح بالاتنين bidirectional.</div>\n</div>"
    },
    {
     "id": "mesh",
     "title": "توبولوجيا الـ mesh",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Mesh topology <span class=\"g\">توبولوجيا الـ mesh</span></h2>\n  <span class=\"en2\">Lecture 9 · Mesh Topology</span>\n  <span class=\"lead\">الكل موصول بالكل، والثمن عالي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In a mesh topology each computer and network device is interconnected with one another. In a <b>full mesh</b>, each computer is connected to all the computers available in the network. In a <b>partial mesh</b>, not all but certain computers are connected to those they communicate with frequently.</p>\n  </div>\n  <div class=\"ar\">في توبولوجيا الـ mesh كل جهاز متوصل بكل الأجهزة التانية. وفي الـ <b>full mesh</b> كل جهاز متوصل بكل الأجهزة في الشبكة. وفي الـ <b>partial mesh</b> مش كل الأجهزة، لكن أجهزة معينة متوصلة بالأجهزة اللي بتتكلم معاها كتير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Robustness is the advantage: a failure of one device does not cause a break in the network or in data transmission, and adding devices does not disrupt other traffic. The cost is the problem: mesh involves a high level of redundancy and is expensive, so it is usually used for backbone networks.</p>\n  </div>\n  <div class=\"ar\">الميزة هي المتانة: فشل جهاز واحد مش بيقطع الشبكة ولا نقل البيانات، وإضافة أجهزة مش بتعطّل باقي الترافيك. والمشكلة في التكلفة: الـ mesh فيها تكرار احتياطي كبير وبالتالي غالية، فبتتستخدم عادةً في شبكات الـ backbone.</div>\n</div>"
    },
    {
     "id": "others",
     "title": "الـ star والـ tree",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Star and tree <span class=\"g\">الـ star والـ tree</span></h2>\n  <span class=\"en2\">Lecture 9 · Other Topologies</span>\n  <span class=\"lead\">مذكورين في القائمة، والتفصيل في محاضرة الشبكات التانية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides name <b>star</b> and <b>tree</b> among the most known topologies, next to bus, ring and mesh, and compare bus to star on cable length. The detailed treatment of star, and of network types by size, comes in the next networks lecture.</p>\n  </div>\n  <div class=\"ar\">السلايد بتذكر <b>star</b> و<b>tree</b> ضمن أشهر التوبولوجيات، جنب bus و ring و mesh، وبتقارن الـ bus بالـ star في طول الكابل. والتفصيل الكامل للـ star، ولأنواع الشبكات حسب الحجم، في محاضرة الشبكات اللي بعدها.</div>\n</div>"
    },
    {
     "id": "compare",
     "title": "مقارنة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Comparing the topologies <span class=\"g\">مقارنة التوبولوجيات</span></h2>\n  <span class=\"en2\">Lecture 9 · Comparison</span>\n  <span class=\"lead\">التلاتة اللي السلايد بتفصّلهم.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Topology</th><th>Shape</th><th>Strength</th><th>Weakness</th></tr>\n    <tr><td>Bus</td><td>one backbone cable</td><td>least cable length</td><td>efficiency drops badly as stations grow</td></tr>\n    <tr><td>Ring</td><td>single closed path</td><td>simple one-direction flow with a token</td><td>one broken link splits the network (unless dual ring)</td></tr>\n    <tr><td>Mesh</td><td>every node to every node</td><td>a failed device does not break the network</td><td>expensive, high redundancy</td></tr>\n  </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the table as three trade-offs: cable cost (bus wins), reliability (mesh wins), and simplicity of flow (ring wins, with the token).</p>\n  </div>\n  <div class=\"ar\">اقرا الجدول كتلات مقايضات: تكلفة الكابل (الـ bus تكسب)، والاعتمادية (الـ mesh تكسب)، وبساطة المسار (الـ ring تكسب بالـ token).</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 9 · quick review</span>\n  <span class=\"lead\">الشبكات والتوبولوجيات في صفحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: a network is interconnected devices exchanging data under protocols · a protocol is rules for messages and actions · the Internet is a network of networks built from interconnected ISPs, with standards from RFC and IETF · topology is the physical and logical arrangement of nodes and links · bus uses one backbone and least cable · ring is a single path with a token and breaks on one failed link · mesh connects everything, robust and expensive.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: الشبكة أجهزة مترابطة بتبدّل بيانات تحت protocols · والـ protocol قواعد للرسايل والأفعال · والإنترنت شبكة من شبكات مبنية من مزودين مترابطين، ومعاييرها من RFC و IETF · والتوبولوجيا الترتيب المادي والمنطقي للعقد والوصلات · والـ bus كابل backbone واحد وأقل كابل · والـ ring مسار واحد بـ token وبيتقطع لو وصلة فشلت · والـ mesh بيوصل كل حاجة، متين وغالي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mistakes: describing a network without mentioning protocols · mixing the physical topology with the logical one · saying the Internet is a single network · thinking a ring still works when one link fails · calling mesh cheap · and forgetting that bus efficiency collapses as the number of stations grows.</p>\n  </div>\n  <div class=\"ar\">ست غلطات: توصف شبكة من غير ما تذكر الـ protocols · وتخلط بين التوبولوجيا المادية والمنطقية · وتقول إن الإنترنت شبكة واحدة · وتفتكر إن الـ ring لسه شغّال لو وصلة فشلت · وتقول إن الـ mesh رخيصة · وتنسى إن كفاءة الـ bus بتنهار مع زيادة عدد الأجهزة.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A computer network is:",
     "qAr": "شبكة الكمبيوتر هي:",
     "opts": [
      "one computer with many users",
      "interconnected computing devices that can exchange data and share resources",
      "a single cable",
      "a program"
     ],
     "optsAr": [
      "كمبيوتر واحد بمستخدمين كتير",
      "أجهزة حوسبة مترابطة بتبدّل بيانات وتشارك موارد",
      "كابل واحد",
      "برنامج"
     ],
     "a": 1,
     "why": "The devices use communications protocols to transmit information over physical or wireless technologies.",
     "whyAr": "الأجهزة بتستخدم protocols لنقل المعلومات عبر تقنيات سلكية أو لاسلكية.",
     "sec": "net"
    },
    {
     "type": "mc",
     "q": "A protocol is:",
     "qAr": "الـ protocol هو:",
     "opts": [
      "a physical cable",
      "rules for the specific messages sent and the actions taken when a message arrives",
      "a type of router",
      "a network cable standard"
     ],
     "optsAr": [
      "كابل مادي",
      "قواعد للرسايل المعينة اللي تتبعت والأفعال اللي تتعمل لما رسالة توصل",
      "نوع راوتر",
      "معيار كابل شبكة"
     ],
     "a": 1,
     "why": "Like human protocols (\"what's the time?\"), network protocols govern all communication on the Internet.",
     "whyAr": "زي الـ protocols عند البشر، الـ network protocols بتحكم كل الاتصالات على الإنترنت.",
     "sec": "protocol"
    },
    {
     "type": "mc",
     "q": "Which of these is an example of a protocol from the slides?",
     "qAr": "أي واحد من دول مثال على protocol في السلايد؟",
     "opts": [
      "Ethernet",
      "Windows",
      "USB cable",
      "CPU"
     ],
     "optsAr": [
      "Ethernet",
      "ويندوز",
      "كابل USB",
      "المعالج"
     ],
     "a": 0,
     "why": "HTTP, streaming video, Skype, TCP, IP, WiFi, 4/5G and Ethernet are the examples given.",
     "whyAr": "الأمثلة المذكورة: HTTP وبث الفيديو وسكايب و TCP و IP و WiFi و 4/5G و Ethernet.",
     "sec": "protocol"
    },
    {
     "type": "mc",
     "q": "The Internet is best described as:",
     "qAr": "الإنترنت توصف بأنها:",
     "opts": [
      "a single large computer",
      "a network of networks made of interconnected ISPs",
      "one protocol",
      "a cable between two cities"
     ],
     "optsAr": [
      "كمبيوتر واحد كبير",
      "شبكة من شبكات مكونة من مزودين مترابطين",
      "protocol واحد",
      "كابل بين مدينتين"
     ],
     "a": 1,
     "why": "The nuts and bolts view: home, mobile, enterprise, datacenter and content provider networks joined through ISPs.",
     "whyAr": "النظرة من تحت: شبكات البيت والموبايل والمؤسسات والداتا سنتر ومزودي المحتوى موصولة عبر مزودي خدمة.",
     "sec": "internet"
    },
    {
     "type": "mc",
     "q": "Internet standards are set by:",
     "qAr": "معايير الإنترنت بتتحدد بواسطة:",
     "opts": [
      "RFC documents and the IETF",
      "Microsoft and Apple",
      "the IEEE only",
      "each ISP alone"
     ],
     "optsAr": [
      "وثائق RFC و IETF",
      "مايكروسوفت وأبل",
      "IEEE بس",
      "كل مزود لوحده"
     ],
     "a": 0,
     "why": "The slides name RFC (Request for Comments) and the IETF (Internet Engineering Task Force).",
     "whyAr": "السلايد بتذكر RFC و IETF.",
     "sec": "internet"
    },
    {
     "type": "mc",
     "q": "A network topology refers to:",
     "qAr": "توبولوجيا الشبكة بتشير لـ:",
     "opts": [
      "the speed of the network",
      "the physical and logical arrangement of nodes and the links between them",
      "the number of users",
      "the protocol used"
     ],
     "optsAr": [
      "سرعة الشبكة",
      "الترتيب المادي والمنطقي للعقد والوصلات بينها",
      "عدد المستخدمين",
      "الـ protocol المستخدم"
     ],
     "a": 1,
     "why": "Physical topology is the layout; logical topology is how nodes connect and how data flows.",
     "whyAr": "التوبولوجيا المادية هي التخطيط، والمنطقية هي طريقة اتصال العقد وسير البيانات.",
     "sec": "topo"
    },
    {
     "type": "mc",
     "q": "The difference between physical and logical topology is:",
     "qAr": "الفرق بين التوبولوجيا المادية والمنطقية:",
     "opts": [
      "there is no difference",
      "physical is the layout of nodes and connections, logical is how the network is set up and how data transfers",
      "physical is software, logical is hardware",
      "logical is only for wireless"
     ],
     "optsAr": [
      "مفيش فرق",
      "المادية تخطيط العقد والوصلات، والمنطقية طريقة إعداد الشبكة ونقل البيانات",
      "المادية سوفتوير والمنطقية هاردوير",
      "المنطقية للاسلكي بس"
     ],
     "a": 1,
     "why": "Both are part of the same definition in the slides.",
     "whyAr": "الاتنين جزء من نفس التعريف في السلايد.",
     "sec": "topo"
    },
    {
     "type": "mc",
     "q": "Which are named as the most known topologies?",
     "qAr": "أي دول مذكورين كأشهر التوبولوجيات؟",
     "opts": [
      "bus, ring, mesh, star, tree",
      "TCP, IP, HTTP",
      "LAN, WAN, MAN",
      "input, process, output"
     ],
     "optsAr": [
      "bus و ring و mesh و star و tree",
      "TCP و IP و HTTP",
      "LAN و WAN و MAN",
      "input و process و output"
     ],
     "a": 0,
     "why": "The slides list those five and then detail bus, ring and mesh.",
     "whyAr": "السلايد بتسرد الخمسة دول وبتفصّل bus و ring و mesh.",
     "sec": "topo"
    },
    {
     "type": "mc",
     "q": "Choosing the right topology matters because it affects:",
     "qAr": "اختيار التوبولوجيا الصح مهم لأنه بيأثر على:",
     "opts": [
      "the color of the cables",
      "performance, energy efficiency, data transfer rates and maintenance",
      "the brand of computers",
      "the users' passwords"
     ],
     "optsAr": [
      "لون الكابلات",
      "الأداء وكفاءة الطاقة وسرعة نقل البيانات والصيانة",
      "ماركة الأجهزة",
      "كلمات سر المستخدمين"
     ],
     "a": 1,
     "why": "A well-defined topology also makes it easier to locate faults and allocate resources.",
     "whyAr": "والتوبولوجيا المحددة كويس بتسهّل تحديد الأعطال وتوزيع الموارد.",
     "sec": "why"
    },
    {
     "type": "mc",
     "q": "In a bus topology, devices are connected to:",
     "qAr": "في توبولوجيا الـ bus، الأجهزة متوصلة بـ:",
     "opts": [
      "a central hub",
      "a single cable called the backbone",
      "every other device",
      "two neighbours only"
     ],
     "optsAr": [
      "hub مركزي",
      "كابل واحد اسمه backbone",
      "كل جهاز تاني",
      "عقدتين بس"
     ],
     "a": 1,
     "why": "Also called line topology; the slides associate it with Token Bus (IEEE 802.4).",
     "whyAr": "وتتسمى line topology، والسلايد بتربطها بـ Token Bus بمعيار IEEE 802.4.",
     "sec": "bus"
    },
    {
     "type": "mc",
     "q": "Bus topology works best when:",
     "qAr": "توبولوجيا الـ bus بتشتغل أحسن لما:",
     "opts": [
      "thousands of devices are connected",
      "a limited number of hosts are connected",
      "no device is connected",
      "the network is wireless"
     ],
     "optsAr": [
      "آلاف الأجهزة متوصلة",
      "عدد محدود من الأجهزة متوصل",
      "مفيش أجهزة متوصلة",
      "الشبكة لاسلكية"
     ],
     "a": 1,
     "why": "Efficiency is affected severely when many stations need access.",
     "whyAr": "الكفاءة بتتأثر بشدة لما عدد كبير من الأجهزة يحتاج وصول.",
     "sec": "bus"
    },
    {
     "type": "mc",
     "q": "A stated advantage of bus topology is:",
     "qAr": "من ميزات الـ bus المذكورة:",
     "opts": [
      "it needs less cable length than star",
      "it is the fastest topology",
      "one broken link does not affect it",
      "it needs no protocol"
     ],
     "optsAr": [
      "محتاجة كابل أقل من star",
      "أسرع توبولوجيا",
      "وصلة مقطوعة مش بتأثر عليها",
      "مش محتاجة protocol"
     ],
     "a": 0,
     "why": "That is the advantage the slides give.",
     "whyAr": "دي الميزة اللي ذكرتها السلايد.",
     "sec": "bus"
    },
    {
     "type": "mc",
     "q": "In a basic ring topology, messages travel:",
     "qAr": "في توبولوجيا الـ ring الأساسية، الرسايل بتمشي:",
     "opts": [
      "in both directions at once",
      "in one direction only",
      "randomly",
      "only at night"
     ],
     "optsAr": [
      "في الاتجاهين مع بعض",
      "في اتجاه واحد بس",
      "عشوائيًا",
      "بالليل بس"
     ],
     "a": 1,
     "why": "A unidirectional ring; dual ring adds the opposite direction for redundancy.",
     "whyAr": "حلقة unidirectional، والـ dual ring بتضيف الاتجاه العكسي للتكرار الاحتياطي.",
     "sec": "ring"
    },
    {
     "type": "mc",
     "q": "The main reliability problem of a ring is:",
     "qAr": "أكبر مشكلة اعتمادية في الـ ring:",
     "opts": [
      "it needs too much cable",
      "one broken link impedes communication or splits the network",
      "it cannot use a token",
      "it needs a central hub"
     ],
     "optsAr": [
      "محتاجة كابل كتير",
      "وصلة واحدة مقطوعة بتعطّل الاتصال أو تقسم الشبكة",
      "مينفعش تستخدم token",
      "محتاجة hub مركزي"
     ],
     "a": 1,
     "why": "A dual ring remedies it by allowing both directions.",
     "whyAr": "والـ dual ring بتحل المشكلة بالسماح بالاتجاهين.",
     "sec": "ring"
    },
    {
     "type": "mc",
     "q": "In a full mesh topology:",
     "qAr": "في الـ full mesh:",
     "opts": [
      "only some devices are connected",
      "each computer is connected to all other computers",
      "devices connect to a backbone",
      "devices form a ring"
     ],
     "optsAr": [
      "أجهزة معينة بس متوصلة",
      "كل جهاز متوصل بكل الأجهزة التانية",
      "الأجهزة بتتوصل بـ backbone",
      "الأجهزة بتكوّن حلقة"
     ],
     "a": 1,
     "why": "Partial mesh connects only the devices that communicate frequently.",
     "whyAr": "الـ partial mesh بتوصل بس الأجهزة اللي بتتكلم مع بعض كتير.",
     "sec": "mesh"
    },
    {
     "type": "mc",
     "q": "The main disadvantage of mesh is:",
     "qAr": "أكبر عيب في الـ mesh:",
     "opts": [
      "poor reliability",
      "high cost because of a high level of redundancy",
      "it cannot scale",
      "it needs a token"
     ],
     "optsAr": [
      "اعتمادية ضعيفة",
      "تكلفة عالية بسبب التكرار الاحتياطي الكبير",
      "مينفعش تكبر",
      "محتاجة token"
     ],
     "a": 1,
     "why": "It is robust but expensive, so it is usually used for backbone networks.",
     "whyAr": "هي متينة بس غالية، فبتتستخدم عادةً في شبكات الـ backbone.",
     "sec": "mesh"
    },
    {
     "type": "mc",
     "q": "Which topology keeps working when one device fails?",
     "qAr": "أنهي توبولوجيا بتفضل شغالة لو جهاز فشل؟",
     "opts": [
      "bus",
      "ring (single)",
      "mesh",
      "none of them"
     ],
     "optsAr": [
      "bus",
      "ring (single)",
      "mesh",
      "ولا واحدة"
     ],
     "a": 2,
     "why": "In mesh, a failure of one device does not cause a break in the network.",
     "whyAr": "في الـ mesh، فشل جهاز واحد مش بيقطع الشبكة.",
     "sec": "compare"
    },
    {
     "type": "mc",
     "q": "Token Ring is associated with which topology, and with which standard?",
     "qAr": "Token Ring مرتبطة بأنهي توبولوجيا وأنهي معيار؟",
     "opts": [
      "bus, IEEE 802.4",
      "ring, IEEE 802.5",
      "mesh, IEEE 802.11",
      "star, IEEE 802.3"
     ],
     "optsAr": [
      "bus، IEEE 802.4",
      "ring، IEEE 802.5",
      "mesh، IEEE 802.11",
      "star، IEEE 802.3"
     ],
     "a": 1,
     "why": "Bus is Token Bus (802.4); ring is Token Ring (802.5).",
     "whyAr": "الـ bus هي Token Bus بمعيار 802.4، والـ ring هي Token Ring بمعيار 802.5.",
     "sec": "ring"
    },
    {
     "type": "mc",
     "q": "Which statement about the Internet's services view is correct?",
     "qAr": "أي جملة عن نظرة الخدمات للإنترنت صح؟",
     "opts": [
      "it provides only email",
      "it is infrastructure that provides services to applications, with a programming interface",
      "it is a single protocol",
      "it has no standards"
     ],
     "optsAr": [
      "بتوفر إيميل بس",
      "بنية تحتية بتقدم خدمات للتطبيقات، بواجهة برمجية",
      "protocol واحد",
      "ملهاش معايير"
     ],
     "a": 1,
     "why": "The slides list the web, streaming, conferencing, email, games, e-commerce and more, with hooks for apps.",
     "whyAr": "السلايد بتعدّد الويب والبث والمؤتمرات والإيميل والألعاب والتجارة وغيرهم، مع خطافات للتطبيقات.",
     "sec": "services"
    }
   ]
  },
  {
   "n": 10,
   "id": "l10",
   "title": "الشبكات ٢: الأنواع والمكونات والنماذج",
   "en": "Networks 2 · Types, Components, Models",
   "kicker": "المحاضرة ١٠ · CHAPTER 1 · NETWORKS",
   "h1": "من الـ LAN للإنترنت: أنواع الشبكات وأجهزتها ونماذجها المرجعية",
   "sub": "تصنيف الشبكات، والوسائط، والمكرر والراوتر وطبقاتهم، ونموذجا ISO/OSI و TCP/IP.",
   "sections": [
    {
     "id": "classify",
     "title": "تصنيف الشبكات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>How networks are classified <span class=\"g\">الشبكات بتتصنف إزاي</span></h2>\n  <span class=\"en2\">Lecture 10 · Network Types</span>\n  <span class=\"lead\">مش التوبولوجيا بس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Networks differ in many aspects, not only in their topology but in their communication manner. There are many criteria used to classify networks: size, communication technology and range, among others.</p>\n  </div>\n  <div class=\"ar\">الشبكات بتختلف في حاجات كتير، مش في التوبولوجيا بس، لكن في طريقة الاتصال كمان. وفيه معايير كتير لتصنيف الشبكات: الحجم، وتكنولوجيا الاتصال، والمدى، وغيرهم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>By size and range the slides classify them into <b>LAN</b> and <b>WAN</b>. The previous lecture fixed the shape; this one fixes the scale.</p>\n  </div>\n  <div class=\"ar\">وبالحجم والمدى السلايد بتصنفهم لـ <b>LAN</b> و<b>WAN</b>. المحاضرة اللي فاتت حددت الشكل، والمحاضرة دي بتحدد الحجم.</div>\n</div>"
    },
    {
     "id": "lan",
     "title": "الشبكة المحلية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>LAN <span class=\"g\">الشبكة المحلية</span></h2>\n  <span class=\"en2\">Lecture 10 · Local Area Networks</span>\n  <span class=\"lead\">جوه مكان واحد، وملك خاص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>LANs are usually privately owned, and their main purpose is to interconnect devices within a limited area such as a room, a building or a campus. The slides note that the most common technology for LANs is <b>Ethernet</b>.</p>\n  </div>\n  <div class=\"ar\">الشبكات المحلية عادةً ملك خاص، وهدفها الأساسي ربط الأجهزة في مساحة محدودة زي غرفة أو مبنى أو حرم جامعي. والسلايد بتذكر إن أشهر تكنولوجيا للـ LAN هي <b>Ethernet</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Private ownership is the point: the organization controls the cable, the devices and the rules, which is why a LAN can be fast and cheap per device.</p>\n  </div>\n  <div class=\"ar\">الملكية الخاصة هي النقطة: المؤسسة بتملك الكابل والأجهزة والقواعد، وعشان كده الـ LAN بتقدر تكون سريعة ورخيصة لكل جهاز.</div>\n</div>"
    },
    {
     "id": "wan",
     "title": "الشبكة الواسعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>WAN <span class=\"g\">الشبكة الواسعة</span></h2>\n  <span class=\"en2\">Lecture 10 · Wide Area Networks</span>\n  <span class=\"lead\">بين مدن وقارات، والإنترنت أكبرها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>WANs cover a large geographical area, up to a continent, and they connect networks rather than single devices. The biggest WAN known today is the <b>Internet</b>.</p>\n  </div>\n  <div class=\"ar\">الشبكات الواسعة بتغطي مساحة جغرافية كبيرة، لحد قارة، وبتوصل شبكات مش أجهزة فردية. وأكبر WAN معروفة النهاردة هي <b>الإنترنت</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A WAN typically uses a common set of protocols to offer certain services, because the links belong to different operators.</p>\n  </div>\n  <div class=\"ar\">والـ WAN عادةً بتستخدم مجموعة protocols مشتركة لتقديم خدمات معينة، لأن الوصلات ملك مشغلين مختلفين.</div>\n</div>"
    },
    {
     "id": "compare",
     "title": "LAN و WAN",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>LAN and WAN side by side <span class=\"g\">LAN و WAN جنب بعض</span></h2>\n  <span class=\"en2\">Lecture 10 · Comparison</span>\n  <span class=\"lead\">الفرق في الملكية والمدى.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th></th><th>LAN</th><th>WAN</th></tr>\n    <tr><td>Area</td><td>room, building, campus</td><td>city, country, continent</td></tr>\n    <tr><td>Ownership</td><td>usually privately owned</td><td>operated across providers</td></tr>\n    <tr><td>Connects</td><td>devices</td><td>networks</td></tr>\n    <tr><td>Example technology</td><td>Ethernet</td><td>the Internet</td></tr>\n  </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The cleanest way to remember it: a LAN connects devices you can walk to, a WAN connects networks you cannot.</p>\n  </div>\n  <div class=\"ar\">أسهل طريقة تتذكرها: الـ LAN بتوصل أجهزة تقدر تمشي لها، والـ WAN بتوصل شبكات مش تقدر تمشي لها.</div>\n</div>"
    },
    {
     "id": "media",
     "title": "وسائط النقل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Transmission media <span class=\"g\">وسائط النقل</span></h2>\n  <span class=\"en2\">Lecture 10 · Physical Media</span>\n  <span class=\"lead\">سلك ولا هوا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Based on the physical media used for data transmission, networks use <b>twisted pair</b>, <b>coaxial cable</b> and <b>fiber optics</b>, as well as wireless media.</p>\n  </div>\n  <div class=\"ar\">حسب الوسيط المادي لنقل البيانات، الشبكات بتستخدم <b>twisted pair</b> و<b>coaxial cable</b> و<b>fiber optics</b>، وكمان وسائط لاسلكية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides add that all these media have different characteristics which highly influence the network. The medium decides the speed and the distance before any protocol does.</p>\n  </div>\n  <div class=\"ar\">والسلايد بتضيف إن كل الوسائط دي ليها خصائص مختلفة بتأثر بشدة على الشبكة. والوسيط هو اللي بيحدد السرعة والمسافة قبل أي protocol.</div>\n</div>"
    },
    {
     "id": "devices",
     "title": "أجهزة الربط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Interconnecting devices <span class=\"g\">أجهزة الربط</span></h2>\n  <span class=\"en2\">Lecture 10 · Network Components</span>\n  <span class=\"lead\">كل جهاز وليه طبقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Intermediate devices provide support for data exchange and enable interconnected devices: routers, switches, access points and repeaters. Each component has a distinct function to manage, direct or facilitate communication and ensure data flow within a network.</p>\n  </div>\n  <div class=\"ar\">الأجهزة الوسيطة بتدعم تبادل البيانات وتمكّن ربط الأجهزة: الراوترات والسويتشات ونقاط الوصول والمكررات. وكل مكوّن ليه وظيفة مختلفة في إدارة أو توجيه أو تسهيل الاتصال وضمان سريان البيانات في الشبكة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides stress that each type of inter-networking device is deployed at a different network layer. That sentence is the bridge to the reference models later in this lecture.</p>\n  </div>\n  <div class=\"ar\">والسلايد بتأكد إن كل نوع من أجهزة الربط بيشتغل على طبقة شبكة مختلفة. والجملة دي هي الكوبري لنماذج المرجع في آخر المحاضرة.</div>\n</div>"
    },
    {
     "id": "repeater",
     "title": "المكرر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Repeater <span class=\"g\">المكرر</span></h2>\n  <span class=\"en2\">Lecture 10 · Repeater</span>\n  <span class=\"lead\">طبقة الـ physical.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>repeater</b> is a network device that operates at the <b>physical</b> network layer. Its job is to regenerate the signal so it can travel further on the same medium.</p>\n  </div>\n  <div class=\"ar\">الـ <b>repeater</b> جهاز شبكة بيشتغل على الطبقة <b>المادية</b>. وشغله إنه يعيد توليد الإشارة عشان تقدر تمشي مسافة أطول على نفس الوسيط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Because it works at the physical layer, it does not read addresses: it repeats what it receives.</p>\n  </div>\n  <div class=\"ar\">ولأنه بيشتغل على الطبقة المادية، فهو مش بيقرا عناوين: بيكرر اللي بيوصل له.</div>\n</div>"
    },
    {
     "id": "router",
     "title": "الراوتر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Router <span class=\"g\">الراوتر</span></h2>\n  <span class=\"en2\">Lecture 10 · Router</span>\n  <span class=\"lead\">طبقة الـ network، وبيربط شبكات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>router</b> is a network device which inter-connects different networks and relays data between them. Routers run <b>routing algorithms</b> to determine the best path between any two hosts and forward the data packets on those paths. Routers are active at the <b>network</b> layer.</p>\n  </div>\n  <div class=\"ar\">الـ <b>router</b> جهاز بيربط شبكات مختلفة وبيعدّي البيانات بينها. والراوترات بتشغّل <b>routing algorithms</b> لتحديد أفضل مسار بين أي جهازين وتبعت حزم البيانات على المسارات دي. والراوترات بتشتغل على طبقة <b>الشبكة</b>.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So repeater = physical layer, router = network layer. That pairing is exactly the kind of question this lecture produces.</p>\n  </div>\n  <div class=\"ar\">يعني المكرر على الطبقة المادية، والراوتر على طبقة الشبكة. والزوج ده بالظبط نوع الأسئلة اللي المحاضرة دي بتطلعها.</div>\n</div>"
    },
    {
     "id": "layers",
     "title": "ليه طبقات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Why layers <span class=\"g\">ليه طبقات</span></h2>\n  <span class=\"en2\">Lecture 10 · Reference Models</span>\n  <span class=\"lead\">تقسيم المشكلة الكبيرة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To reduce their design complexity, most networks are organized as a series of <b>layers</b>. Each layer offers a service to the one above it and uses the one below it.</p>\n  </div>\n  <div class=\"ar\">لتقليل تعقيد التصميم، أغلب الشبكات بتتنظم كسلسلة من <b>الطبقات</b>. وكل طبقة بتقدم خدمة لللي فوقها وبتستخدم اللي تحتها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Layering is the same idea as the PDLC phases: split a big job into steps with clear boundaries, so a change in one step does not force a rewrite of all the others.</p>\n  </div>\n  <div class=\"ar\">التطبيق بالطبقات نفس فكرة مراحل الـ PDLC: قسّم الشغل الكبير لخطوات بحدود واضحة، فتغيير في خطوة مش بيفرض إعادة كتابة الباقي.</div>\n</div>"
    },
    {
     "id": "osi",
     "title": "نموذج ISO/OSI",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>ISO/OSI <span class=\"g\">نموذج ISO/OSI</span></h2>\n  <span class=\"en2\">Lecture 10 · Reference Models</span>\n  <span class=\"lead\">النموذج النظري، سبع طبقات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The first, and the more theoretically general, reference model is <b>ISO/OSI</b> (International Organization for Standardization / Open Systems Interconnection). It deals with connecting <b>open systems</b> — systems that are open for communication with other systems.</p>\n  </div>\n  <div class=\"ar\">أول نموذج مرجعي، وهو الأكتر عمومية نظريًا، هو <b>ISO/OSI</b>. وبيتعامل مع ربط <b>الأنظمة المفتوحة</b>، يعني أنظمة مفتوحة للاتصال بأنظمة تانية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Its value in the exam is the idea of layers and the vocabulary: a theoretical model that says what each layer is responsible for.</p>\n  </div>\n  <div class=\"ar\">قيمته في الامتحان هي فكرة الطبقات والمصطلحات: نموذج نظري بيقول كل طبقة مسؤولة عن إيه.</div>\n</div>"
    },
    {
     "id": "tcpip",
     "title": "نموذج TCP/IP",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>TCP/IP <span class=\"g\">نموذج TCP/IP</span></h2>\n  <span class=\"en2\">Lecture 10 · Reference Models</span>\n  <span class=\"lead\">النموذج العملي اللي الإنترنت ماشية بيه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The second, and the more practical, reference model is <b>Transmission Control Protocol / Internet Protocol</b>. It is the model actually used on the Internet, which is why the protocols you meet every day are named after it.</p>\n  </div>\n  <div class=\"ar\">النموذج التاني، وهو الأكتر عملية، هو <b>TCP/IP</b>. وهو النموذج المستخدم فعليًا على الإنترنت، وعشان كده الـ protocols اللي بتقابلها كل يوم متسمية عليه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides put the two models side by side: ISO/OSI for theory, TCP/IP for practice.</p>\n  </div>\n  <div class=\"ar\">والسلايد بتحط النموذجين جنب بعض: ISO/OSI للنظرية، و TCP/IP للتطبيق.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "أخطاء شائعة ومراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Common mistakes and recap <span class=\"g\">أخطاء شائعة ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 10 · quick review</span>\n  <span class=\"lead\">أنواع الشبكات والمكونات والنماذج في صفحة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In one line each: networks are classified by size, technology and range · LAN is private, limited area, Ethernet · WAN spans a continent and the Internet is the biggest · media are twisted pair, coax, fiber and wireless · a repeater works at the physical layer, a router at the network layer · layers reduce design complexity · ISO/OSI is theoretical, TCP/IP is practical.</p>\n  </div>\n  <div class=\"ar\">في سطر لكل حاجة: الشبكات بتتصنف بالحجم والتكنولوجيا والمدى · والـ LAN خاصة ومساحة محدودة و Ethernet · والـ WAN بتغطي قارة والإنترنت أكبرها · والوسائط twisted pair و coax و fiber ولاسلكي · والمكرر على الطبقة المادية والراوتر على طبقة الشبكة · والطبقات بتقلل تعقيد التصميم · و ISO/OSI نظري و TCP/IP عملي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mistakes: calling the Internet a LAN · saying a router works at the physical layer · forgetting that a repeater does not read addresses · mixing ISO/OSI (theory) with TCP/IP (practice) · listing wireless as a protocol instead of a medium · and describing a LAN as \"public\".</p>\n  </div>\n  <div class=\"ar\">ست غلطات: تسمي الإنترنت LAN · وتقول إن الراوتر على الطبقة المادية · وتنسى إن المكرر مش بيقرا عناوين · وتخلط ISO/OSI النظري بـ TCP/IP العملي · وتعدّد اللاسلكي كـ protocol بدل ما هو وسيط · وتوصف الـ LAN بأنها عامة.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Networks are classified by:",
     "qAr": "الشبكات بتتصنف بـ:",
     "opts": [
      "topology only",
      "size, communication technology and range among other criteria",
      "the brand of computers",
      "the number of users only"
     ],
     "optsAr": [
      "التوبولوجيا بس",
      "الحجم وتكنولوجيا الاتصال والمدى وغيرها من المعايير",
      "ماركة الأجهزة",
      "عدد المستخدمين بس"
     ],
     "a": 1,
     "why": "The slides say networks differ not only in topology but in communication manner, with many classification criteria.",
     "whyAr": "السلايد بتقول إن الشبكات بتختلف مش في التوبولوجيا بس، لكن في طريقة الاتصال كمان، وفيه معايير كتير.",
     "sec": "classify"
    },
    {
     "type": "mc",
     "q": "A LAN is:",
     "qAr": "الـ LAN هي:",
     "opts": [
      "a network covering a continent",
      "a usually privately owned network interconnecting devices within a limited area",
      "the Internet",
      "a protocol"
     ],
     "optsAr": [
      "شبكة بتغطي قارة",
      "شبكة عادةً خاصة بتربط أجهزة في مساحة محدودة",
      "الإنترنت",
      "protocol"
     ],
     "a": 1,
     "why": "Room, building or campus; the most common LAN technology is Ethernet.",
     "whyAr": "غرفة أو مبنى أو حرم جامعي، وأشهر تكنولوجيا للـ LAN هي Ethernet.",
     "sec": "lan"
    },
    {
     "type": "mc",
     "q": "The most common technology for LANs is:",
     "qAr": "أشهر تكنولوجيا للشبكات المحلية:",
     "opts": [
      "Token Ring",
      "Ethernet",
      "TCP/IP",
      "WiFi"
     ],
     "optsAr": [
      "Token Ring",
      "Ethernet",
      "TCP/IP",
      "WiFi"
     ],
     "a": 1,
     "why": "The slides name Ethernet as the most common LAN technology.",
     "whyAr": "السلايد بتسمي Ethernet كأشهر تكنولوجيا للـ LAN.",
     "sec": "lan"
    },
    {
     "type": "mc",
     "q": "A WAN:",
     "qAr": "الـ WAN:",
     "opts": [
      "covers a limited area",
      "covers a large geographical area, up to a continent, and connects networks",
      "is always private",
      "is a cable type"
     ],
     "optsAr": [
      "بتغطي مساحة محدودة",
      "بتغطي مساحة جغرافية كبيرة لحد قارة، وبتوصل شبكات",
      "دايماً خاصة",
      "نوع كابل"
     ],
     "a": 1,
     "why": "The biggest WAN today is the Internet, and a WAN uses a common set of protocols to offer services.",
     "whyAr": "أكبر WAN النهاردة هي الإنترنت، والـ WAN بتستخدم protocols مشتركة لتقديم خدمات.",
     "sec": "wan"
    },
    {
     "type": "mc",
     "q": "The biggest WAN known today is:",
     "qAr": "أكبر WAN معروفة النهاردة:",
     "opts": [
      "a university network",
      "the Internet",
      "a home network",
      "a datacenter network"
     ],
     "optsAr": [
      "شبكة جامعة",
      "الإنترنت",
      "شبكة بيت",
      "شبكة داتا سنتر"
     ],
     "a": 1,
     "why": "That sentence is in the slides under WANs.",
     "whyAr": "الجملة دي موجودة في السلايد تحت الـ WAN.",
     "sec": "wan"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> a transmission medium named in the lecture?",
     "qAr": "أي واحد <b>مش</b> وسيط نقل مذكور في المحاضرة؟",
     "opts": [
      "twisted pair",
      "coaxial cable",
      "fiber optics",
      "Bluetooth protocol"
     ],
     "optsAr": [
      "twisted pair",
      "coaxial cable",
      "fiber optics",
      "Bluetooth protocol"
     ],
     "a": 3,
     "why": "The media are twisted pair, coax, fiber and wireless. A protocol is not a medium.",
     "whyAr": "الوسائط هي twisted pair و coax و fiber ولاسلكي. والـ protocol مش وسيط.",
     "sec": "media"
    },
    {
     "type": "mc",
     "q": "A repeater operates at which layer?",
     "qAr": "المكرر بيشتغل على أنهي طبقة؟",
     "opts": [
      "physical",
      "network",
      "application",
      "transport"
     ],
     "optsAr": [
      "المادية",
      "الشبكة",
      "التطبيق",
      "النقل"
     ],
     "a": 0,
     "why": "The slides: a repeater operates at the physical network layer.",
     "whyAr": "السلايد: المكرر بيشتغل على الطبقة المادية.",
     "sec": "repeater"
    },
    {
     "type": "mc",
     "q": "A router:",
     "qAr": "الراوتر:",
     "opts": [
      "works at the physical layer and repeats signals",
      "inter-connects different networks and relays data between them, running routing algorithms",
      "only connects devices in one room",
      "converts analog to digital"
     ],
     "optsAr": [
      "بيشتغل على الطبقة المادية ويكرر الإشارة",
      "بيربط شبكات مختلفة وبيعدّي البيانات بينها، وبيشغّل routing algorithms",
      "بيوصل أجهزة غرفة واحدة بس",
      "بيحوّل أنالوج لديجيتال"
     ],
     "a": 1,
     "why": "Routers find the best path between hosts and forward packets; they are active at the network layer.",
     "whyAr": "الراوترات بتلاقي أفضل مسار بين الأجهزة وتبعت الحزم، وبتشتغل على طبقة الشبكة.",
     "sec": "router"
    },
    {
     "type": "mc",
     "q": "Routers determine the best path using:",
     "qAr": "الراوترات بتحدد أفضل مسار باستخدام:",
     "opts": [
      "routing algorithms",
      "the MAC address list",
      "the user's password",
      "the cable length"
     ],
     "optsAr": [
      "routing algorithms",
      "قائمة عناوين MAC",
      "كلمة سر المستخدم",
      "طول الكابل"
     ],
     "a": 0,
     "why": "The slides: routers run routing algorithms to determine the best path and forward packets on those paths.",
     "whyAr": "السلايد: الراوترات بتشغّل routing algorithms لتحديد أفضل مسار وتبعت الحزم عليه.",
     "sec": "router"
    },
    {
     "type": "mc",
     "q": "Most networks are organized as a series of layers in order to:",
     "qAr": "أغلب الشبكات بتتنظم كسلسلة طبقات عشان:",
     "opts": [
      "increase the price",
      "reduce design complexity",
      "avoid using protocols",
      "make cables shorter"
     ],
     "optsAr": [
      "تزوّد السعر",
      "تقلل تعقيد التصميم",
      "تتجنب استخدام protocols",
      "تقصّر الكابلات"
     ],
     "a": 1,
     "why": "Layering reduces design complexity, and each layer offers a service to the one above.",
     "whyAr": "الطبقات بتقلل تعقيد التصميم، وكل طبقة بتقدم خدمة لللي فوقها.",
     "sec": "layers"
    },
    {
     "type": "mc",
     "q": "ISO/OSI is described as:",
     "qAr": "ISO/OSI توصف بأنها:",
     "opts": [
      "the practical model used on the Internet",
      "the more theoretically general reference model, dealing with open systems",
      "a routing algorithm",
      "a type of cable"
     ],
     "optsAr": [
      "النموذج العملي المستخدم على الإنترنت",
      "النموذج المرجعي الأكتر عمومية نظريًا، وبيتعامل مع الأنظمة المفتوحة",
      "routing algorithm",
      "نوع كابل"
     ],
     "a": 1,
     "why": "ISO/OSI deals with connecting open systems that are open for communication with other systems.",
     "whyAr": "ISO/OSI بتتعامل مع ربط الأنظمة المفتوحة القابلة للاتصال بأنظمة تانية.",
     "sec": "osi"
    },
    {
     "type": "mc",
     "q": "TCP/IP is described as:",
     "qAr": "TCP/IP توصف بأنها:",
     "opts": [
      "the more practical reference model used on the Internet",
      "a cable standard",
      "a topology",
      "an operating system"
     ],
     "optsAr": [
      "النموذج المرجعي الأكتر عملية والمستخدم على الإنترنت",
      "معيار كابل",
      "توبولوجيا",
      "نظام تشغيل"
     ],
     "a": 0,
     "why": "The slides put the two side by side: ISO/OSI theoretical, TCP/IP practical.",
     "whyAr": "السلايد بتحط الاتنين جنب بعض: ISO/OSI نظري و TCP/IP عملي.",
     "sec": "tcpip"
    },
    {
     "type": "mc",
     "q": "Which device is deployed at the network layer?",
     "qAr": "أنهي جهاز بيشتغل على طبقة الشبكة؟",
     "opts": [
      "repeater",
      "router",
      "cable",
      "access point only"
     ],
     "optsAr": [
      "المكرر",
      "الراوتر",
      "الكابل",
      "نقطة الوصول بس"
     ],
     "a": 1,
     "why": "Routers are active at the network layer; repeaters at the physical layer.",
     "whyAr": "الراوترات على طبقة الشبكة، والمكررات على الطبقة المادية.",
     "sec": "devices"
    },
    {
     "type": "mc",
     "q": "Interconnecting devices named in the lecture include:",
     "qAr": "أجهزة الربط المذكورة في المحاضرة تشمل:",
     "opts": [
      "routers, switches, access points, repeaters",
      "CPUs, GPUs, RAM",
      "printers and scanners",
      "keyboards and mice"
     ],
     "optsAr": [
      "راوترات وسويتشات ونقاط وصول ومكررات",
      "معالجات وكروت شاشة ورامات",
      "طابعات وسكانرات",
      "كيبوردات وماوسات"
     ],
     "a": 0,
     "why": "Each component has a distinct function to manage, direct or facilitate communication.",
     "whyAr": "وكل مكوّن ليه وظيفة مختلفة في إدارة أو توجيه أو تسهيل الاتصال.",
     "sec": "devices"
    },
    {
     "type": "mc",
     "q": "A LAN connects ____ while a WAN connects ____.",
     "qAr": "الـ LAN بتوصل ____ والـ WAN بتوصل ____.",
     "opts": [
      "networks · devices",
      "devices · networks",
      "countries · rooms",
      "protocols · media"
     ],
     "optsAr": [
      "شبكات · أجهزة",
      "أجهزة · شبكات",
      "دول · غرف",
      "protocols · وسائط"
     ],
     "a": 1,
     "why": "A LAN interconnects devices in a limited area; a WAN interconnects networks across a large area.",
     "whyAr": "الـ LAN بتربط أجهزة في مساحة محدودة، والـ WAN بتربط شبكات على مساحة كبيرة.",
     "sec": "compare"
    },
    {
     "type": "mc",
     "q": "Which statement about media is correct?",
     "qAr": "أي جملة عن الوسائط صح؟",
     "opts": [
      "all media have the same characteristics",
      "media characteristics highly influence the network",
      "wireless is not a medium",
      "fiber is a protocol"
     ],
     "optsAr": [
      "كل الوسائط ليها نفس الخصائص",
      "خصائص الوسيط بتأثر بشدة على الشبكة",
      "اللاسلكي مش وسيط",
      "الفايبر protocol"
     ],
     "a": 1,
     "why": "The slides say the media have different characteristics which highly influence the network.",
     "whyAr": "السلايد بتقول إن الوسائط ليها خصائص مختلفة بتأثر بشدة على الشبكة.",
     "sec": "media"
    },
    {
     "type": "mc",
     "q": "A repeater does not read addresses because:",
     "qAr": "المكرر مش بيقرا عناوين لأن:",
     "opts": [
      "it works at the physical layer and only regenerates the signal",
      "it is too expensive",
      "it works at the application layer",
      "it has no power"
     ],
     "optsAr": [
      "بيشتغل على الطبقة المادية وبيعيد توليد الإشارة بس",
      "غالي جدًا",
      "بيشتغل على طبقة التطبيق",
      "مفيش كهربا"
     ],
     "a": 0,
     "why": "Addressing belongs to higher layers; the repeater repeats what it receives.",
     "whyAr": "العناوين بتخص طبقات أعلى، والمكرر بيكرر اللي بيوصل له.",
     "sec": "repeater"
    },
    {
     "type": "mc",
     "q": "Which pair is correct?",
     "qAr": "أنهي زوج صح؟",
     "opts": [
      "repeater → network layer",
      "router → physical layer",
      "repeater → physical layer, router → network layer",
      "both work at the transport layer"
     ],
     "optsAr": [
      "المكرر ← طبقة الشبكة",
      "الراوتر ← الطبقة المادية",
      "المكرر ← المادية والراوتر ← الشبكة",
      "الاتنين على طبقة النقل"
     ],
     "a": 2,
     "why": "That is the pairing the slides give explicitly.",
     "whyAr": "ده الزوج اللي السلايد بتقوله صريح.",
     "sec": "devices"
    },
    {
     "type": "mc",
     "q": "Open systems in the ISO/OSI description means:",
     "qAr": "الأنظمة المفتوحة في وصف ISO/OSI معناها:",
     "opts": [
      "systems with no password",
      "systems open for communication with other systems",
      "systems that are free",
      "systems without cables"
     ],
     "optsAr": [
      "أنظمة من غير كلمة سر",
      "أنظمة مفتوحة للاتصال بأنظمة تانية",
      "أنظمة مجانية",
      "أنظمة من غير كابلات"
     ],
     "a": 1,
     "why": "ISO/OSI deals with connecting open systems, which are open for communication with other systems.",
     "whyAr": "ISO/OSI بتتعامل مع ربط الأنظمة المفتوحة القابلة للاتصال بأنظمة تانية.",
     "sec": "osi"
    }
   ]
  },
  {
   "n": 11,
   "id": "l11",
   "title": "الأنظمة المدمجة",
   "en": "Embedded Systems · Architecture, Types, Trade-offs",
   "kicker": "المحاضرة ١١ · CHAPTER 2 · EMBEDDED SYSTEMS",
   "h1": "الأنظمة المدمجة: كمبيوتر مخصص جوه جهاز أكبر",
   "sub": "المعمارية بالهاردوير والسوفتوير والـ RTOS، وأنواع الأنظمة، ومزاياها وعيوبها.",
   "sections": [
    {
     "id": "intro",
     "title": "إيه النظام وإيه المدمج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What is a system, and what makes it embedded <span class=\"g\">إيه النظام، وإيه معنى embedded</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.1</span>\n  <span class=\"lead\">جهاز جوه جهاز، وبوظيفة واحدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>system</b> is an arrangement in which a set of items are assembled to work together according to a set of rules. It is a way of working to do one or many tasks according to a fixed plan. The lecture example: a watch is a time displaying system.</p>\n  </div>\n  <div class=\"ar\">الـ <b>system</b> ترتيب بتتجمّع فيه مجموعة أجزاء تشتغل مع بعض وفق مجموعة قواعد. وهو طريقة شغل لتنفيذ مهمة أو أكتر وفق خطة ثابتة. ومثال المحاضرة: الساعة نظام بيعرض الوقت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To be <b>embedded</b> means to be attached to another thing. An embedded system is a part of a larger system, though it can also be an independent system. It can be thought of as a computer system having software (application) embedded in it.</p>\n  </div>\n  <div class=\"ar\">كلمة <b>embedded</b> معناها إنه متثبّت في حاجة تانية. النظام المدمج جزء من نظام أكبر، مع إنه ممكن يكون نظام مستقل. وممكن تتصوره كنظام كمبيوتر فيه software (تطبيق) مدمج جواه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It acts as a <b>programmed controller</b>, controlled by a <b>Real-Time Operating System (RTOS)</b>, with a dedicated function within a larger mechanical or electrical system, often with real-time computing constraints.</p>\n  </div>\n  <div class=\"ar\">وبيشتغل كـ <b>programmed controller</b>، بيتحكم فيه <b>RTOS</b> (نظام تشغيل زمن حقيقي)، وليه وظيفة مخصصة جوه نظام ميكانيكي أو كهربائي أكبر، وغالبًا بقيود زمن حقيقي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two words that carry the meaning are <b>dedicated</b> and <b>real-time</b>: the device does one job, and the answer has a deadline.</p>\n  </div>\n  <div class=\"ar\">الكلمتين اللي شايلين المعنى هما <b>dedicated</b> و<b>real-time</b>: الجهاز بيعمل وظيفة واحدة، والإجابة ليها ميعاد لازم تطلع فيه.</div>\n</div>"
    },
    {
     "id": "mcu",
     "title": "أنظمة مبنية على معالج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Microprocessor-based systems <span class=\"g\">أنظمة مبنية على معالج</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.2</span>\n  <span class=\"lead\">٩٨٪ من المعالجات مش في الكمبيوتر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Embedded systems are built as a <b>microprocessor-based</b> system. An integrated circuit is at the heart of the product, generally designed to carry out computation for real-time operations, and designed to perform a specific task within a complete device including hardware and mechanical parts.</p>\n  </div>\n  <div class=\"ar\">الأنظمة المدمجة بتُبنى كنظام <b>قائم على معالج دقيق</b>. والدائرة المتكاملة في قلب المنتج، ومصممة تعمل حسابات لعمليات زمن حقيقي، وتنفّذ مهمة محددة جوه جهاز كامل بحتوي على hardware وأجزاء ميكانيكية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The number to keep: <b>98% of all manufactured microprocessors are used in embedded systems</b>. The general-purpose computer is the exception, not the rule.</p>\n  </div>\n  <div class=\"ar\">الرقم اللي تفتكره: <b>٩٨٪ من كل المعالجات المصنّعة بتستخدم في أنظمة مدمجة</b>. يعني الكمبيوتر العام هو الاستثناء، مش القاعدة.</div>\n</div>"
    },
    {
     "id": "arch",
     "title": "المعمارية: تلات مكونات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Architecture: three components <span class=\"g\">المعمارية: تلات مكونات</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3</span>\n  <span class=\"lead\">hardware + software + RTOS.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The main components of any embedded system are three: <b>hardware</b>, <b>software</b>, and the <b>RTOS</b> that runs between them. The hardware executes, the software says what to do, and the RTOS decides when.</p>\n  </div>\n  <div class=\"ar\">المكونات الأساسية لأي نظام مدمج تلاتة: <b>hardware</b> و<b>software</b> و<b>RTOS</b> اللي بيشتغل بينهم. الهاردوير بينفّذ، والسوفتوير بيقول يعمل إيه، والـ RTOS بيقرر امتى.</div>\n</div>\n<figure class=\"fig\">\n<svg viewBox=\"0 0 320 190\" width=\"100%\" role=\"img\" aria-label=\"Application software on top of an RTOS on top of hardware\">\n  <rect x=\"30\" y=\"12\" width=\"260\" height=\"46\" rx=\"9\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"160\" y=\"33\" fill=\"#d7f5ef\" font-size=\"12.5\" text-anchor=\"middle\">APPLICATION SOFTWARE</text>\n  <text x=\"160\" y=\"49\" fill=\"#9fc9c2\" font-size=\"10\" text-anchor=\"middle\">one dedicated function</text>\n  <rect x=\"30\" y=\"70\" width=\"260\" height=\"42\" rx=\"9\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"160\" y=\"90\" fill=\"#e6ecff\" font-size=\"12.5\" text-anchor=\"middle\">RTOS</text>\n  <text x=\"160\" y=\"105\" fill=\"#aab6dd\" font-size=\"10\" text-anchor=\"middle\">scheduling · latency · resources</text>\n  <rect x=\"30\" y=\"124\" width=\"260\" height=\"46\" rx=\"9\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"160\" y=\"145\" fill=\"#efe6ff\" font-size=\"12.5\" text-anchor=\"middle\">HARDWARE</text>\n  <text x=\"160\" y=\"161\" fill=\"#c3b0e0\" font-size=\"10\" text-anchor=\"middle\">processor · memory · I/O</text>\n</svg>\n<figcaption>التلات مكونات وترتيبهم: التطبيق فوق، الـ RTOS في النص، والهاردوير تحت.</figcaption>\n</figure>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the stack downwards: every requirement travels the same way. A deadline in the application becomes a scheduling rule in the RTOS, and a scheduling rule becomes a clock in the hardware.</p>\n  </div>\n  <div class=\"ar\">اقرا الطبقات من فوق لتحت: أي مطلب بيمشي نفس الطريق. الميعاد في التطبيق بيتحول لقاعدة جدولة في الـ RTOS، وقاعدة الجدولة بتتحول لساعة في الهاردوير.</div>\n</div>"
    },
    {
     "id": "hw",
     "title": "منصة الهاردوير",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The hardware platform <span class=\"g\">منصة الهاردوير</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.1</span>\n  <span class=\"lead\">معالج + ذاكرة + مداخل ومخارج.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The embedded system uses a hardware platform to perform the operation. Its hardware is assembled with a <b>microprocessor/microcontroller</b>, and it has elements such as input/output interfaces, memory, user interface and the display unit.</p>\n  </div>\n  <div class=\"ar\">النظام المدمج بيستخدم منصة هاردوير لتنفيذ العملية. والهاردوير بتاعه متجمّع حول <b>معالج/متحكم دقيق</b>، وفيه عناصر زي واجهات الإدخال والإخراج، والذاكرة، وواجهة المستخدم، وشاشة العرض.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Note the order in the slides: the processor first, then everything that lets it meet the outside world.</p>\n  </div>\n  <div class=\"ar\">لاحظ الترتيب في السلايد: المعالج الأول، وبعده كل حاجة بتخليه يتعامل مع العالم الخارجي.</div>\n</div>"
    },
    {
     "id": "power",
     "title": "الطاقة والذاكرة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Power supply and memory <span class=\"g\">مصدر الطاقة والذاكرة</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.1</span>\n  <span class=\"lead\">كهربا، ومكان للبرنامج.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Power supply</b>: to supply the electrical power required for operating the inner circuits. <b>Memory</b>: to load the internal control programs and their data during execution.</p>\n  </div>\n  <div class=\"ar\"><b>مصدر الطاقة</b>: بيوفّر الكهربا اللازمة لتشغيل الدوائر الداخلية. و<b>الذاكرة</b>: بتحمّل برامج التحكم الداخلية وبياناتها وقت التنفيذ.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That is why the software section later lists power consumption as one of three hard limits: on a battery device the power budget is a design constraint, not a detail.</p>\n  </div>\n  <div class=\"ar\">وعشان كده جزء السوفتوير بعدين بيحط استهلاك الطاقة كواحد من تلات حدود صارمة: في جهاز شغال ببطارية، ميزانية الطاقة قيد تصميم مش تفصيلة.</div>\n</div>"
    },
    {
     "id": "proc",
     "title": "المعالج والموقتات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Processor and timers <span class=\"g\">المعالج والموقتات</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.1</span>\n  <span class=\"lead\">ينفّذ بالترتيب، ويقيس الوقت.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Processor</b>: to execute the instructions of the control program in sequence. <b>Timers</b>: used by the controller to measure or specify the execution times of internal parts of the running application and of the operating system.</p>\n  </div>\n  <div class=\"ar\"><b>المعالج</b>: بينفّذ تعليمات برنامج التحكم بالترتيب. و<b>الموقتات</b>: بيستخدمها المتحكم لقياس أو تحديد أزمنة تنفيذ الأجزاء الداخلية للتطبيق الشغّال ولنظام التشغيل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Timers are how a \"real-time\" system knows it is late: without a clock to compare against, a deadline cannot be checked.</p>\n  </div>\n  <div class=\"ar\">الموقتات هي الطريقة اللي بيها النظام «الزمن الحقيقي» يعرف إنه اتأخر: من غير ساعة يقارن بيها، مفيش طريقة يتأكد إن الميعاد اتحقق.</div>\n</div>"
    },
    {
     "id": "inout",
     "title": "الإدخال: حساس ومحوّل A-D",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Input side: sensor and A-D converter <span class=\"g\">جهة الإدخال: الحساس ومحوّل A-D</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.1</span>\n  <span class=\"lead\">من العالم الحقيقي للرقم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Input devices and circuits</b>: to link the controller with the other parts of the system and to get inputs from the outside world. A <b>sensor</b> measures the physical quantity and converts it to an electrical signal. An <b>A-D converter</b> (analog-to-digital) converts the analog signal sent by the sensor into a digital signal.</p>\n  </div>\n  <div class=\"ar\"><b>أجهزة ودوائر الإدخال</b>: بتربط المتحكم بباقي أجزاء النظام وبتاخد المدخلات من العالم الخارجي. و<b>الحساس</b> بيقيس الكمية الفيزيائية ويحوّلها لإشارة كهربائية. و<b>محوّل A-D</b> (من تماثلي لرقمي) بيحوّل الإشارة التماثلية اللي بعتها الحساس لإشارة رقمية.</div>\n</div>\n<figure class=\"fig\">\n<svg viewBox=\"0 0 320 152\" width=\"100%\" role=\"img\" aria-label=\"Sensor, analog to digital converter, controller, digital to analog converter, actuator\">\n  <defs><marker id=\"a11\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"6\" y=\"30\" width=\"66\" height=\"40\" rx=\"8\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"39\" y=\"47\" fill=\"#d7f5ef\" font-size=\"10\" text-anchor=\"middle\">SENSOR</text>\n  <text x=\"39\" y=\"60\" fill=\"#9fc9c2\" font-size=\"8\" text-anchor=\"middle\">physical</text>\n  <rect x=\"80\" y=\"30\" width=\"56\" height=\"40\" rx=\"8\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"108\" y=\"47\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">A-D</text>\n  <text x=\"108\" y=\"60\" fill=\"#aab6dd\" font-size=\"8\" text-anchor=\"middle\">to digital</text>\n  <rect x=\"144\" y=\"30\" width=\"74\" height=\"40\" rx=\"8\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"181\" y=\"47\" fill=\"#efe6ff\" font-size=\"9.5\" text-anchor=\"middle\">CONTROLLER</text>\n  <text x=\"181\" y=\"60\" fill=\"#c3b0e0\" font-size=\"8\" text-anchor=\"middle\">processor</text>\n  <rect x=\"226\" y=\"30\" width=\"56\" height=\"40\" rx=\"8\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"254\" y=\"47\" fill=\"#e6ecff\" font-size=\"10\" text-anchor=\"middle\">D-A</text>\n  <text x=\"254\" y=\"60\" fill=\"#aab6dd\" font-size=\"8\" text-anchor=\"middle\">to analog</text>\n  <rect x=\"150\" y=\"104\" width=\"100\" height=\"40\" rx=\"8\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"200\" y=\"121\" fill=\"#efe6ff\" font-size=\"10\" text-anchor=\"middle\">ACTUATOR</text>\n  <text x=\"200\" y=\"134\" fill=\"#c3b0e0\" font-size=\"8\" text-anchor=\"middle\">compares and stores</text>\n  <line x1=\"72\" y1=\"50\" x2=\"78\" y2=\"50\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a11)\"/>\n  <line x1=\"136\" y1=\"50\" x2=\"142\" y2=\"50\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a11)\"/>\n  <line x1=\"218\" y1=\"50\" x2=\"224\" y2=\"50\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a11)\"/>\n  <line x1=\"254\" y1=\"72\" x2=\"216\" y2=\"102\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a11)\"/>\n</svg>\n<figcaption>مسار الإدخال ثم الإخراج: الحساس ← A-D ← المتحكم ← D-A ← المشغّل.</figcaption>\n</figure>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The chain matters for the exam: the sensor does not send numbers, and the controller cannot read voltages. The converter is the only place where the two worlds meet.</p>\n  </div>\n  <div class=\"ar\">السلسلة مهمة للامتحان: الحساس مش بيبعت أرقام، والمتحكم مش بيقرا فولت. المحوّل هو المكان الوحيد اللي العالمين بيتقابلوا فيه.</div>\n</div>"
    },
    {
     "id": "out",
     "title": "الإخراج: محوّل D-A والمشغّل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Output side: D-A converter and actuator <span class=\"g\">جهة الإخراج: محوّل D-A والمشغّل</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.1</span>\n  <span class=\"lead\">من الرقم للحركة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Output devices and circuits</b>: to link the controller with the other parts of the system and to send outputs to the outside world. A <b>D-A converter</b> (digital-to-analog) converts the digital data fed by the processor to analog data.</p>\n  </div>\n  <div class=\"ar\"><b>أجهزة ودوائر الإخراج</b>: بتربط المتحكم بباقي أجزاء النظام وتبعث المخرجات للعالم الخارجي. و<b>محوّل D-A</b> (من رقمي لتماثلي) بيحوّل البيانات الرقمية اللي بيبعتها المعالج لبيانات تماثلية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An <b>actuator</b> takes the analog signal from the D-A converter and turns it into physical action: a motor turns, a valve opens, a heater warms. Comparing the measured output with the expected value, and deciding what to do about the difference, is the controller's job, not the actuator's.</p>\n  </div>\n  <div class=\"ar\">و<b>المشغّل (actuator)</b> بياخد الإشارة التماثلية من محوّل D-A ويحوّلها لحركة فعلية: موتور بيلف، صمام بيفتح، سخّان بيسخّن. أما مقارنة الخرج بالقياس المتوقع وتحديد التصرف فهو شغل المتحكم (controller) مش المشغّل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The comparison is the controller's small control loop: it holds the expected value, compares it with the measured output, and decides what the actuator should do next.</p>\n  </div>\n  <div class=\"ar\">المقارنة دي هي حلقة التحكم بتاعة المتحكم: هو اللي شايل القيمة المتوقعة، وبيقارنها بالخرج المقاس، وبيقرر المشغّل يعمل إيه بعد كده.</div>\n</div>"
    },
    {
     "id": "ports",
     "title": "المنافذ والمقاطعات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Ports and the interrupt controller <span class=\"g\">المنافذ ومتحكم المقاطعات</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.1</span>\n  <span class=\"lead\">توصيل، وتوقف مقصود.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Serial communication ports</b>: for transferring data serially between the controller and other systems. <b>Parallel ports</b>: for transferring data in parallel between the controller and other systems.</p>\n  </div>\n  <div class=\"ar\"><b>منافذ الاتصال التسلسلي</b>: لنقل البيانات تسلسليًا (بت واحد ورا التاني) بين المتحكم وأنظمة تانية. و<b>المنافذ المتوازية</b>: لنقل البيانات بالتوازي (أكتر من بت في نفس الوقت) بين المتحكم وأنظمة تانية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>interrupt controller</b> is used to enable the CPU of the controller to interrupt its running operations and run other operations required by fired events.</p>\n  </div>\n  <div class=\"ar\">و<b>متحكم المقاطعات</b> بيمكّن الـ CPU إنه يقطع العملية الشغالة ويشغّل عمليات تانية مطلوبة بأحداث حصلت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An interrupt is how a dedicated device stays responsive without polling: the event announces itself, and the processor answers in order of importance.</p>\n  </div>\n  <div class=\"ar\">المقاطعة هي الطريقة اللي بيها الجهاز المتخصص يفضل مستجيب من غير ما يسأل كل شوية: الحدث هو اللي بيعلن عن نفسه، والمعالج بيرد بترتيب الأهمية.</div>\n</div>"
    },
    {
     "id": "units",
     "title": "وحدات المعالج",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Essential units of the processor <span class=\"g\">الوحدات الأساسية في المعالج</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.1</span>\n  <span class=\"lead\">CU و EU و ALU.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Program Flow Control Unit (CU)</b>: it includes a fetch unit for fetching instructions from memory. <b>Execution Unit (EU)</b>: the circuits that carry out the operations the instruction asks for, including data transfer and data conversion from one form to another. <b>Arithmetic &amp; Logical Unit (ALU)</b>: the circuits that perform arithmetic and logical operations such as add, subtract, AND and OR. Instructions for program control, such as an interrupt or a jump, belong to the Control Unit (CU), not the ALU.</p>\n  </div>\n  <div class=\"ar\"><b>وحدة التحكم في مسار البرنامج (CU)</b>: فيها وحدة جلب بتجيب التعليمات من الذاكرة. و<b>وحدة التنفيذ (EU)</b>: فيها دوائر بتنفّذ تعليمات نقل البيانات وتحويلها من شكل لشكل. و<b>وحدة الحساب والمنطق (ALU)</b>: الدوائر اللي بتنفّذ العمليات الحسابية والمنطقية زي الجمع والطرح والـ AND والـ OR. أما تعليمات التحكم في البرنامج زي المقاطعة والقفز فهي شغل وحدة التحكم (CU) مش الـ ALU.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three units, three questions: where is the next instruction (CU), what does it move or convert (EU), and what does it compute or decide (ALU).</p>\n  </div>\n  <div class=\"ar\">تلات وحدات وتلات أسئلة: فين التعليمة الجاية (CU)، وبتنقل أو بتحوّل إيه (EU)، وبتحسب أو بتقرر إيه (ALU).</div>\n</div>"
    },
    {
     "id": "soft",
     "title": "السوفتوير واللغات والـ RTOS",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Software, languages and the RTOS <span class=\"g\">السوفتوير واللغات والـ RTOS</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.3.2</span>\n  <span class=\"lead\">تلات حدود، ولغتين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The software of an embedded system is written to execute a particular function. It is normally written in a high-level language and then compiled down to code that can be mounted within a <b>non-volatile memory</b> in the hardware.</p>\n  </div>\n  <div class=\"ar\">سوفتوير النظام المدمج مكتوب لتنفيذ وظيفة معينة. وعادةً بيتكتب بلغة عالية المستوى وبعدين بيتجمّع (compile) لكود يتحمّل في <b>ذاكرة غير متطايرة</b> في الهاردوير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The software should consider three limits: <b>system memory</b>, <b>processor speed</b> and <b>power consumption</b>. Commonly used operating systems include Linux, embedded Java and Windows IoT.</p>\n  </div>\n  <div class=\"ar\">والسوفتوير لازم يراعي تلات حدود: <b>ذاكرة النظام</b> و<b>سرعة المعالج</b> و<b>استهلاك الطاقة</b>. وأنظمة التشغيل الشائعة تشمل Linux و embedded Java و Windows IoT.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The most common programming languages used in embedded systems are <b>C</b> and <b>Assembly</b>. High-level languages have distinct advantages over assembly: low development time, shorter debug cycles and ease of maintenance. In <b>mix mode</b> programming, both C and Assembly are used for application development.</p>\n  </div>\n  <div class=\"ar\">أشهر لغات البرمجة في الأنظمة المدمجة هي <b>C</b> و<b>Assembly</b>. واللغات عالية المستوى ليها مزايا واضحة على الـ assembly: وقت تطوير أقل، ودورات تصحيح أقصر، وسهولة صيانة. وفي <b>mix mode</b> بيتستخدم الاتنين مع بعض في تطوير التطبيق.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The <b>RTOS</b> supervises the application software and provides a mechanism to let the processor run a process as per scheduling, following a plan to control the latencies. It sets the rules during the execution of the application program, and it is responsible for managing the different hardware resources of the embedded system.</p>\n  </div>\n  <div class=\"ar\">الـ <b>RTOS</b> بيشرف على تطبيق السوفتوير وبيوفّر آلية تخلي المعالج يشغّل عملية حسب الجدولة، وفق خطة للتحكم في التأخيرات (latencies). وبيحدد القواعد وقت تنفيذ البرنامج، وهو المسؤول عن إدارة موارد الهاردوير المختلفة في النظام المدمج.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>So the RTOS is not an optional extra like a desktop OS: it is the component that makes the word \"real-time\" true.</p>\n  </div>\n  <div class=\"ar\">يعني الـ RTOS مش إضافة اختيارية زي نظام تشغيل الكمبيوتر: هو المكوّن اللي بيخلي كلمة «زمن حقيقي» صحيحة فعلًا.</div>\n</div>"
    },
    {
     "id": "types",
     "title": "أنواع الأنظمة المدمجة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Types of embedded systems <span class=\"g\">أنواع الأنظمة المدمجة</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.4</span>\n  <span class=\"lead\">بالحجم، وبالزمن، وبالمكان.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>By scale: <b>small scale</b> systems are designed with a single 8 or 16-bit microcontroller, that may even be activated by a battery. <b>Medium scale</b> systems use a single 8, 16 or 32-bit microcontroller and have both hardware and software complexities. <b>Sophisticated (complex)</b> systems have enormous hardware and software complexities that may need IPs or configurable processors, such as aircraft control.</p>\n  </div>\n  <div class=\"ar\">بالحجم: الأنظمة <b>الصغيرة</b> بتتصمم بمتحكم واحد ٨ أو ١٦ بت، وممكن يشتغل ببطارية. و<b>المتوسطة</b> بتستخدم متحكم واحد ٨ أو ١٦ أو ٣٢ بت وفيها تعقيد هاردوير وسوفتوير. و<b>المتقدمة (المعقدة)</b> فيها تعقيد ضخم في الاتنين وممكن تحتاج IPs أو معالجات قابلة للتشكيل، زي التحكم في الطيران.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>real-time</b> embedded system gives a required output in a particular time. <b>Soft real-time</b> systems can miss some deadlines, but performance degrades if too many are missed, such as a sound system or video streaming. <b>Firm real-time</b> systems accept infrequent deadline misses but they may degrade the quality of service. <b>Hard real-time</b> systems must absolutely hit every deadline, such as nuclear, some medical and defence applications, and airbag controllers.</p>\n  </div>\n  <div class=\"ar\">النظام <b>الزمن الحقيقي</b> بيدي خرج مطلوب في وقت معين. و<b>soft real-time</b> ممكن يفوّت بعض المواعيد، لكن الأداء بيقل لو فوّت كتير، زي نظام الصوت أو بث الفيديو. و<b>firm real-time</b> بيقبل تفويت قليل لكن ممكن يقلل جودة الخدمة. و<b>hard real-time</b> لازم يحقق كل ميعاد من غير استثناء، زي التطبيقات النووية وبعض الطبية والدفاعية، وأكياس الهواء في العربية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Missed deadline</th><th>Example</th></tr>\n    <tr><td>Soft</td><td>allowed, quality drops</td><td>sound system, video streaming</td></tr>\n    <tr><td>Firm</td><td>rarely, service quality drops</td><td>infrequent misses accepted</td></tr>\n    <tr><td>Hard</td><td>never</td><td>airbag, nuclear, medical, defence</td></tr>\n  </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>By place: <b>stand-alone</b> systems take input from input ports, analog or digital, process, calculate and convert the data and give the result through connected devices, such as digital cameras, microwave ovens, washing machines, calculators and temperature measurement systems. <b>Networked</b> systems are related to a network to access resources, such as a home security system, and this is the fastest growing area; an <b>embedded web server</b> connects all embedded devices to a web server accessed and controlled by a web browser, as in ATMs, routers and IoT smart home devices. <b>Mobile</b> embedded systems are used in portable devices such as cell phones, mobiles, digital cameras, mp3 players and PDAs, and their basic limitation is the other resources and the limitation of memory.</p>\n  </div>\n  <div class=\"ar\">بالمكان: الأنظمة <b>المستقلة</b> بتاخد الإدخال من منافذ إدخال، تماثلي أو رقمي، وتعالجه وتحسبه وتحوّله وتدي النتيجة من خلال أجهزة موصولة، زي الكاميرات الرقمية والمايكروويف والغسالات والآلات الحاسبة وأجهزة قياس الحرارة. والأنظمة <b>الشبكية</b> مرتبطة بشبكة للوصول للموارد، زي نظام أمن المنزل، ودي أسرع مجال نموًا؛ و<b>embedded web server</b> بيوصل كل الأجهزة بسيرفر ويب يتم الوصول له والتحكم فيه من المتصفح، زي ماكينات ATM والراوترات وأجهزة البيت الذكي. والأنظمة <b>المحمولة</b> بتستخدم في أجهزة متنقلة زي الموبايلات والكاميرات و mp3 والـ PDA، وأهم قيد فيها هو الموارد التانية ومحدودية الذاكرة.</div>\n</div>"
    },
    {
     "id": "adv",
     "title": "المزايا والعيوب والمراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Advantages, disadvantages and recap <span class=\"g\">المزايا والعيوب ومراجعة</span></h2>\n  <span class=\"en2\">Lecture 11 · 2.5</span>\n  <span class=\"lead\">ليه بنستخدمه، وليه بيتأخر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Advantages: greater performance and efficiency; software makes it possible to provide sophisticated control; manufacturing costs reduced; an adaptive system which can compensate for failures; better diagnostics to improve repair time; easily customizable; low power consumption.</p>\n  </div>\n  <div class=\"ar\">المزايا: أداء وكفاءة أعلى؛ والسوفتوير بيخلي التحكم المتقدم ممكن؛ وتكلفة تصنيع أقل؛ ونظام متكيّف يقدر يعوّض الأعطال؛ وتشخيص أفضل يقصّر وقت الإصلاح؛ وسهولة التخصيص؛ واستهلاك طاقة أقل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Disadvantages: high development effort and larger time to market.</p>\n  </div>\n  <div class=\"ar\">العيوب: مجهود تطوير عالي، ووقت أطول للوصول للسوق.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap in one line: an embedded system is a dedicated computer inside a bigger device, built on a microprocessor, made of hardware, software and an RTOS, and classified by scale, by deadline strictness and by whether it stands alone, joins a network or moves.</p>\n  </div>\n  <div class=\"ar\">المراجعة في سطر: النظام المدمج كمبيوتر مخصص جوه جهاز أكبر، مبني على معالج، ومكوّن من هاردوير وسوفتوير و RTOS، وبيتصنف بالحجم وبصرامة الميعاد وبكونه مستقل أو شبكي أو محمول.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A system is:",
     "qAr": "النظام هو:",
     "opts": [
      "a single chip",
      "an arrangement of items assembled to work together according to a set of rules",
      "any program",
      "a network of computers"
     ],
     "optsAr": [
      "شريحة واحدة",
      "ترتيب من أجزاء متجمّعة تشتغل مع بعض وفق قواعد",
      "أي برنامج",
      "شبكة كمبيوترات"
     ],
     "a": 1,
     "why": "The slides define a system that way and give a watch as a time displaying system.",
     "whyAr": "السلايد بتعرّف النظام كده وبتدي الساعة كمثال لنظام بيعرض الوقت.",
     "sec": "intro"
    },
    {
     "type": "mc",
     "q": "An embedded system is controlled by:",
     "qAr": "النظام المدمج بيتحكم فيه:",
     "opts": [
      "a compiler",
      "a Real-Time Operating System (RTOS)",
      "a web browser",
      "an antivirus"
     ],
     "optsAr": [
      "compiler",
      "نظام تشغيل زمن حقيقي (RTOS)",
      "متصفح",
      "مكافح فيروسات"
     ],
     "a": 1,
     "why": "It acts as a programmed controller controlled by an RTOS with real-time computing constraints.",
     "whyAr": "بيشتغل كـ programmed controller بيتحكم فيه RTOS بقيود زمن حقيقي.",
     "sec": "intro"
    },
    {
     "type": "mc",
     "q": "What percentage of manufactured microprocessors are used in embedded systems?",
     "qAr": "كام في المية من المعالجات المصنّعة بتستخدم في الأنظمة المدمجة؟",
     "opts": [
      "50%",
      "75%",
      "98%",
      "100%"
     ],
     "optsAr": [
      "٥٠٪",
      "٧٥٪",
      "٩٨٪",
      "١٠٠٪"
     ],
     "a": 2,
     "why": "The slides state 98%.",
     "whyAr": "السلايد بتقول ٩٨٪.",
     "sec": "mcu"
    },
    {
     "type": "mc",
     "q": "The three main components of an embedded system are:",
     "qAr": "المكونات التلاتة الأساسية للنظام المدمج:",
     "opts": [
      "hardware, software, RTOS",
      "CPU, GPU, RAM",
      "input, output, storage",
      "client, server, network"
     ],
     "optsAr": [
      "هاردوير، سوفتوير، RTOS",
      "معالج، كارت شاشة، رام",
      "إدخال، إخراج، تخزين",
      "عميل، سيرفر، شبكة"
     ],
     "a": 0,
     "why": "Hardware, software and the RTOS are the three named components.",
     "whyAr": "الهاردوير والسوفتوير والـ RTOS هما التلاتة المذكورين.",
     "sec": "arch"
    },
    {
     "type": "mc",
     "q": "A sensor's job is to:",
     "qAr": "شغل الحساس:",
     "opts": [
      "store the program",
      "measure a physical quantity and convert it to an electrical signal",
      "display output",
      "supply power"
     ],
     "optsAr": [
      "يخزّن البرنامج",
      "يقيس كمية فيزيائية ويحوّلها لإشارة كهربائية",
      "يعرض الخرج",
      "يوفر الكهربا"
     ],
     "a": 1,
     "why": "That is the definition in the hardware section.",
     "whyAr": "ده التعريف في جزء الهاردوير.",
     "sec": "inout"
    },
    {
     "type": "mc",
     "q": "The A-D converter:",
     "qAr": "محوّل A-D:",
     "opts": [
      "converts digital to analog",
      "converts the sensor's analog signal to a digital signal",
      "stores data",
      "amplifies sound"
     ],
     "optsAr": [
      "بيحوّل رقمي لتماثلي",
      "بيحوّل إشارة الحساس التماثلية لإشارة رقمية",
      "بيخزّن البيانات",
      "بيقوّي الصوت"
     ],
     "a": 1,
     "why": "Analog-to-digital, on the input side.",
     "whyAr": "من تماثلي لرقمي، في جهة الإدخال.",
     "sec": "inout"
    },
    {
     "type": "mc",
     "q": "The D-A converter:",
     "qAr": "محوّل D-A:",
     "opts": [
      "converts the processor's digital data to analog data",
      "converts analog to digital",
      "compares outputs",
      "measures time"
     ],
     "optsAr": [
      "بيحوّل بيانات المعالج الرقمية لبيانات تماثلية",
      "بيحوّل تماثلي لرقمي",
      "بيقارن المخرجات",
      "بيقيس الوقت"
     ],
     "a": 0,
     "why": "Digital-to-analog, on the output side.",
     "whyAr": "من رقمي لتماثلي، في جهة الإخراج.",
     "sec": "out"
    },
    {
     "type": "mc",
     "q": "An actuator:",
     "qAr": "المشغّل (actuator):",
     "opts": [
      "only moves",
      "compares the D-A output to the expected output stored in it and stores the approved signal",
      "measures temperature",
      "converts A-D"
     ],
     "optsAr": [
      "بيتحرك بس",
      "بيقارن خرج D-A بالخرج المتوقع المخزّن جواه ويخزّن الإشارة المعتمدة",
      "بيقيس الحرارة",
      "بيحوّل A-D"
     ],
     "a": 1,
     "why": "The comparison is part of the definition in the slides.",
     "whyAr": "المقارنة جزء من التعريف في السلايد.",
     "sec": "out"
    },
    {
     "type": "mc",
     "q": "Timers in an embedded system are used to:",
     "qAr": "الموقتات في النظام المدمج بتستخدم عشان:",
     "opts": [
      "store data",
      "measure or specify execution times of internal parts of the application and the OS",
      "convert signals",
      "connect to a network"
     ],
     "optsAr": [
      "تخزين البيانات",
      "قياس أو تحديد أزمنة تنفيذ الأجزاء الداخلية للتطبيق ونظام التشغيل",
      "تحويل الإشارات",
      "الاتصال بشبكة"
     ],
     "a": 1,
     "why": "That is the timers' stated role.",
     "whyAr": "ده الدور المذكور للموقتات.",
     "sec": "proc"
    },
    {
     "type": "mc",
     "q": "The interrupt controller allows the CPU to:",
     "qAr": "متحكم المقاطعات بيمكّن الـ CPU إنه:",
     "opts": [
      "increase its clock speed",
      "interrupt its running operations and run other operations required by fired events",
      "store more data",
      "save power"
     ],
     "optsAr": [
      "يزوّد سرعة الساعة",
      "يقطع عملياته الشغالة ويشغّل عمليات تانية مطلوبة بأحداث حصلت",
      "يخزّن بيانات أكتر",
      "يوفّر طاقة"
     ],
     "a": 1,
     "why": "Defined exactly that way in the hardware section.",
     "whyAr": "معرّف كده بالظبط في جزء الهاردوير.",
     "sec": "ports"
    },
    {
     "type": "mc",
     "q": "Serial ports transfer data ____ while parallel ports transfer data ____.",
     "qAr": "المنافذ التسلسلية بتنقل البيانات ____ والمنافذ المتوازية بتنقلها ____.",
     "opts": [
      "in parallel · serially",
      "serially · in parallel",
      "wirelessly · by cable",
      "one way · two ways"
     ],
     "optsAr": [
      "بالتوازي · تسلسليًا",
      "تسلسليًا · بالتوازي",
      "لاسلكيًا · بكابل",
      "اتجاه واحد · اتجاهين"
     ],
     "a": 1,
     "why": "Serial = one after another; parallel = several at a time.",
     "whyAr": "تسلسلي = بت ورا بت؛ متوازي = كذا بت مع بعض.",
     "sec": "ports"
    },
    {
     "type": "mc",
     "q": "The CU includes:",
     "qAr": "وحدة التحكم (CU) فيها:",
     "opts": [
      "the ALU",
      "a fetch unit for fetching instructions from memory",
      "the D-A converter",
      "the power supply"
     ],
     "optsAr": [
      "الـ ALU",
      "وحدة جلب بتجيب التعليمات من الذاكرة",
      "محوّل D-A",
      "مصدر الطاقة"
     ],
     "a": 1,
     "why": "The slides give the fetch unit as part of the CU.",
     "whyAr": "السلايد بتحط وحدة الجلب جوه الـ CU.",
     "sec": "units"
    },
    {
     "type": "mc",
     "q": "The three limits embedded software must consider are:",
     "qAr": "التلات حدود اللي سوفتوير النظام المدمج لازم يراعيها:",
     "opts": [
      "speed, price, colour",
      "system memory, processor speed, power consumption",
      "size, weight, brand",
      "users, licences, updates"
     ],
     "optsAr": [
      "السرعة والسعر واللون",
      "ذاكرة النظام وسرعة المعالج واستهلاك الطاقة",
      "الحجم والوزن والماركة",
      "المستخدمين والتراخيص والتحديثات"
     ],
     "a": 1,
     "why": "Stated in the software section.",
     "whyAr": "مذكورة في جزء السوفتوير.",
     "sec": "soft"
    },
    {
     "type": "mc",
     "q": "The most common languages in embedded systems are:",
     "qAr": "أشهر اللغات في الأنظمة المدمجة:",
     "opts": [
      "Python and Java",
      "C and Assembly",
      "HTML and CSS",
      "SQL and R"
     ],
     "optsAr": [
      "Python و Java",
      "C و Assembly",
      "HTML و CSS",
      "SQL و R"
     ],
     "a": 1,
     "why": "The slides name C and Assembly, and mention mix mode using both.",
     "whyAr": "السلايد بتسمي C و Assembly، وبتذكر mix mode اللي بيستخدم الاتنين.",
     "sec": "soft"
    },
    {
     "type": "mc",
     "q": "A hard real-time system:",
     "qAr": "النظام hard real-time:",
     "opts": [
      "can miss some deadlines",
      "must absolutely hit every deadline",
      "never has deadlines",
      "only runs at night"
     ],
     "optsAr": [
      "ممكن يفوّت بعض المواعيد",
      "لازم يحقق كل ميعاد من غير استثناء",
      "مفيش مواعيد أصلًا",
      "بيشتغل بالليل بس"
     ],
     "a": 1,
     "why": "Hard real-time examples: nuclear, some medical and defence, airbag controllers.",
     "whyAr": "أمثلة الـ hard: النووي وبعض الطبي والدفاعي وأكياس الهواء.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "A soft real-time system such as a sound system:",
     "qAr": "النظام soft real-time زي نظام الصوت:",
     "opts": [
      "must never miss a deadline",
      "can miss some deadlines but performance degrades if too many are missed",
      "has no time constraint at all",
      "is always battery powered"
     ],
     "optsAr": [
      "مينفعش يفوّت أي ميعاد",
      "ممكن يفوّت بعض المواعيد لكن الأداء بيقل لو فوّت كتير",
      "مفيش قيد زمني خالص",
      "دايمًا ببطارية"
     ],
     "a": 1,
     "why": "That is the soft category in the slides.",
     "whyAr": "دي فئة الـ soft في السلايد.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "Small scale embedded systems are designed with:",
     "qAr": "الأنظمة المدمجة الصغيرة بتتصمم بـ:",
     "opts": [
      "a single 8 or 16-bit microcontroller",
      "a cluster of servers",
      "a GPU",
      "a quantum processor"
     ],
     "optsAr": [
      "متحكم واحد ٨ أو ١٦ بت",
      "مجموعة سيرفرات",
      "كارت شاشة",
      "معالج كمي"
     ],
     "a": 0,
     "why": "Small scale: a single 8 or 16-bit microcontroller, possibly battery activated.",
     "whyAr": "الصغيرة: متحكم واحد ٨ أو ١٦ بت، وممكن يشتغل ببطارية.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "Which is <b>not</b> listed as an advantage of embedded systems?",
     "qAr": "أي واحد <b>مش</b> مذكور كميزة للأنظمة المدمجة؟",
     "opts": [
      "low power consumption",
      "reduced manufacturing costs",
      "larger time to market",
      "better diagnostics"
     ],
     "optsAr": [
      "استهلاك طاقة أقل",
      "تكلفة تصنيع أقل",
      "وقت أطول للوصول للسوق",
      "تشخيص أفضل"
     ],
     "a": 2,
     "why": "Larger time to market is listed as a disadvantage, with high development effort.",
     "whyAr": "الوقت الأطول للوصول للسوق مذكور كعيب، مع مجهود التطوير العالي.",
     "sec": "adv"
    }
   ]
  },
  {
   "n": 12,
   "id": "l12",
   "title": "الأمن السيبراني",
   "en": "Cybersecurity · Attacks, CIA, Risk, Cloud",
   "kicker": "المحاضرة ١٢ · CHAPTER 3 · CYBERSECURITY",
   "h1": "الأمن السيبراني: الهجمات، وثلاثي CIA، وإدارة المخاطر",
   "sub": "تعريف الأمن والهجمات الشائعة ومكونات الأمن وأدواته وإدارة المخاطر وأمن السحابة.",
   "sections": [
    {
     "id": "cs",
     "title": "إيه أمن الحاسبات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What is computer security <span class=\"g\">إيه هي أمن الحاسبات</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.1</span>\n  <span class=\"lead\">حماية الموارد، مش الأجهزة بس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Computer security</b> is the protection afforded to an automated information system in order to attain the applicable objectives of preserving the <b>integrity</b>, <b>availability</b> and <b>confidentiality</b> of information system resources, which include hardware, software, firmware, information and data, and telecommunications.</p>\n  </div>\n  <div class=\"ar\"><b>أمن الحاسبات</b> هو الحماية اللي بتتقدم لنظام معلومات آلي عشان تتحقق أهداف الحفاظ على <b>السلامة (integrity)</b> و<b>التوافر (availability)</b> و<b>السرية (confidentiality)</b> لموارد نظام المعلومات، واللي بتشمل الهاردوير والسوفتوير والفيرموير والمعلومات والبيانات والاتصالات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The definition is wider than \"a computer\": the resources listed run from the chip to the network link, and data is one of them.</p>\n  </div>\n  <div class=\"ar\">التعريف أوسع من «كمبيوتر»: الموارد المذكورة بتبدأ من الشريحة لحد وصلة الشبكة، والبيانات واحدة منهم.</div>\n</div>"
    },
    {
     "id": "cyber",
     "title": "إيه الأمن السيبراني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What is cybersecurity <span class=\"g\">إيه هي الأمن السيبراني</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.1</span>\n  <span class=\"lead\">أنظمة وشبكات وأجهزة وبيانات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Cybersecurity</b> protects systems, networks, devices and data from cyberattacks, unauthorized access, damage or disruption. It combines technologies, processes and measures to safeguard information, aims to preserve data integrity and system availability, and protects organizational assets, intellectual property and personal information.</p>\n  </div>\n  <div class=\"ar\"><b>الأمن السيبراني</b> بيحمي الأنظمة والشبكات والأجهزة والبيانات من الهجمات السيبرانية والوصول غير المصرح به والتلف والتعطيل. وبيجمع تقنيات وعمليات وإجراءات لحماية المعلومات، وبيهدف للحفاظ على سلامة البيانات وتوافر الأنظمة، وبيحمي أصول المؤسسة والملكية الفكرية والمعلومات الشخصية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computer security names the objectives; cybersecurity names the scope. Same idea, bigger map.</p>\n  </div>\n  <div class=\"ar\">أمن الحاسبات بيسمّي الأهداف، والأمن السيبراني بيسمّي النطاق. نفس الفكرة بخريطة أكبر.</div>\n</div>"
    },
    {
     "id": "attack",
     "title": "إيه الهجمة السيبرانية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>What is a cyberattack <span class=\"g\">إيه هي الهجمة السيبرانية</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.2</span>\n  <span class=\"lead\">محاولة متعمدة تستغل ضعف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A <b>cyberattack</b> is a deliberate, malicious attempt to exploit weaknesses in computer systems, networks or digital devices. Attackers may seek unauthorized access, operational disruption, data theft or other harm. Attacks can compromise confidentiality, integrity and availability, and common motives include financial gain, espionage and causing damage.</p>\n  </div>\n  <div class=\"ar\"><b>الهجمة السيبرانية</b> محاولة متعمدة وخبيثة لاستغلال نقاط ضعف في أنظمة الكمبيوتر أو الشبكات أو الأجهزة الرقمية. والمهاجمين ممكن يبحثوا عن وصول غير مصرح به أو تعطيل التشغيل أو سرقة بيانات أو أذى تاني. والهجمات بتخترق السرية والسلامة والتوافر، والدوافع الشائعة: مكسب مالي وتجسس وإحداث ضرر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two words in the definition do the work: <b>deliberate</b> and <b>weakness</b>. An accident is not an attack, and an attack without an exploitable weakness is only an attempt.</p>\n  </div>\n  <div class=\"ar\">كلمتين في التعريف شايلين المعنى: <b>متعمدة</b> و<b>ضعف</b>. الحادث العارض مش هجمة، والهجمة من غير ضعف قابل للاستغلال مجرد محاولة.</div>\n</div>"
    },
    {
     "id": "malware",
     "title": "هجمات ١: خبيثة وتصيّد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Common attacks, part 1 <span class=\"g\">أشهر الهجمات، الجزء الأول</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.2</span>\n  <span class=\"lead\">برمجيات خبيثة وتضليل وحجب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Malware</b>: viruses, worms, trojans, ransomware and spyware used to damage systems, steal data or take control. <b>Phishing</b>: fake emails, websites or messages that trick people into sharing sensitive information.</p>\n  </div>\n  <div class=\"ar\"><b>البرمجيات الخبيثة</b>: فيروسات ودودة وأحصنة طروادة وفدية وتجسس، بتستخدم لتلف الأنظمة أو سرقة البيانات أو السيطرة. و<b>التصيّد (phishing)</b>: إيميلات أو مواقع أو رسائل مزيفة بتخدع الناس يشاركوا معلومات حساسة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>DoS / DDoS</b>: excessive traffic overwhelms a system; DDoS uses a network of compromised devices. <b>Man-in-the-Middle (MitM)</b>: intercepting or altering communication between two parties.</p>\n  </div>\n  <div class=\"ar\"><b>DoS / DDoS</b>: ترافيك زيادة بيغرق النظام؛ والـ DDoS بيستخدم شبكة أجهزة مخترقة. و<b>رجل في المنتصف (MitM)</b>: اعتراض أو تعديل الاتصال بين طرفين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice the difference in method: phishing attacks the person, DoS attacks capacity, MitM attacks the channel, malware attacks the machine.</p>\n  </div>\n  <div class=\"ar\">لاحظ اختلاف الطريقة: التصيّد بيهاجم الإنسان، والـ DoS بيهاجم الطاقة الاستيعابية، والـ MitM بيهاجم القناة، والبرمجيات الخبيثة بتهاجم الجهاز.</div>\n</div>"
    },
    {
     "id": "inject",
     "title": "هجمات ٢: حقن وهويات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Common attacks, part 2 <span class=\"g\">أشهر الهجمات، الجزء الثاني</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.2</span>\n  <span class=\"lead\">قواعد بيانات وهويات ومجهول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>SQL Injection</b>: exploiting database-query weaknesses to run SQL commands or manipulate sensitive data. <b>Ransomware</b>: encrypting files or systems and demanding payment to restore access. <b>Credential Stuffing</b>: trying stolen username-password pairs on other accounts.</p>\n  </div>\n  <div class=\"ar\"><b>حقن SQL</b>: استغلال ضعف في استعلامات قاعدة البيانات لتنفيذ أوامر SQL أو التلاعب ببيانات حساسة. و<b>الفدية (ransomware)</b>: تشفير الملفات أو الأنظمة وطلب دفع مقابل استرجاع الوصول. و<b>حشو بيانات الاعتماد</b>: تجربة أزواج اسم مستخدم وكلمة سر مسروقة على حسابات تانية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Insider threats</b>: employees or contractors intentionally or unintentionally causing harm. <b>Zero-day exploits and APTs</b>: exploiting unknown or unpatched weaknesses, or conducting sophisticated long-term intrusions.</p>\n  </div>\n  <div class=\"ar\"><b>التهديدات الداخلية</b>: موظفين أو متعاقدين بيسببوا ضرر بقصد أو من غير قصد. و<b>ثغرات اليوم الصفر و APT</b>: استغلال نقاط ضعف مجهولة أو غير مُرقّعة، أو تنفيذ اختراقات معقدة طويلة المدى.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Credential stuffing explains why reusing one password everywhere is dangerous: one breach on one site becomes a key to all the others.</p>\n  </div>\n  <div class=\"ar\">حشو بيانات الاعتماد بيفسّر ليه تكرار نفس كلمة السر في كل حاجة خطر: اختراق موقع واحد بيبقى مفتاح لكل الباقي.</div>\n</div>"
    },
    {
     "id": "components",
     "title": "مكونات الأمن السيبراني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Key components of cybersecurity <span class=\"g\">المكونات الأساسية للأمن السيبراني</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.3</span>\n  <span class=\"lead\">ستة مجالات تغطي المنظومة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Network security</b> protects data moving across networks using firewalls, VPNs, detection systems and secure protocols. <b>Information security</b> maintains confidentiality, integrity and availability of data. <b>Application security</b> reduces software vulnerabilities through secure coding, testing and patching. <b>Endpoint security</b> protects computers, smartphones and tablets. <b>Identity and Access Management (IAM)</b> controls access by roles and permissions. <b>Disaster recovery and business continuity</b> restores systems and data after incidents.</p>\n  </div>\n  <div class=\"ar\"><b>أمن الشبكات</b> بيحمي البيانات اللي بتمشي على الشبكات باستخدام جدران الحماية و VPN وأنظمة الكشف وبروتوكولات آمنة. و<b>أمن المعلومات</b> بيحافظ على السرية والسلامة والتوافر. و<b>أمن التطبيقات</b> بيقلل ثغرات السوفتوير بالكتابة الآمنة والاختبار والتحديث. و<b>أمن الأجهزة الطرفية</b> بيحمي الكمبيوترات والموبايلات والتابلت. و<b>إدارة الهوية والوصول (IAM)</b> بتتحكم في الوصول بالأدوار والصلاحيات. و<b>التعافي من الكوارث واستمرارية العمل</b> بيرجّع الأنظمة والبيانات بعد الحوادث.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Data security</b> means the protection of data, where data is any type of stored digital information such as voice, image, video and computer data. Its application areas are privacy and authentication, digital cash, communication security, data distribution, electronic mail and electronic voting.</p>\n  </div>\n  <div class=\"ar\"><b>أمن البيانات</b> معناه حماية البيانات، والبيانات أي نوع من المعلومات الرقمية المخزّنة زي الصوت والصورة والفيديو وبيانات الكمبيوتر. ومجالات تطبيقه: الخصوصية والمصادقة، والنقود الرقمية، وأمن الاتصالات، وتوزيع البيانات، والبريد الإلكتروني، والتصويت الإلكتروني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slides put communication security in plain words: <b>data security is private communication in a public world</b>.</p>\n  </div>\n  <div class=\"ar\">والسلايد بتحط أمن الاتصالات بكلمات بسيطة: <b>أمن البيانات هو اتصال خاص في عالم عام</b>.</div>\n</div>"
    },
    {
     "id": "cia",
     "title": "ثلاثي CIA",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The CIA triad <span class=\"g\">ثلاثي CIA</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.3</span>\n  <span class=\"lead\">سرية، سلامة، توافر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Confidentiality</b>: sensitive information is accessible only to authorized people. <b>Integrity</b>: data is protected from unauthorized alteration or tampering. <b>Availability</b>: systems and data are available to users when needed.</p>\n  </div>\n  <div class=\"ar\"><b>السرية</b>: المعلومات الحساسة ما توصلهاش غير للناس المصرح لها. و<b>السلامة</b>: البيانات محمية من التعديل أو العبث غير المصرح به. و<b>التوافر</b>: الأنظمة والبيانات متاحة للمستخدمين وقت ما يحتاجوها.</div>\n</div>\n<figure class=\"fig\">\n<svg viewBox=\"0 0 320 215\" width=\"100%\" role=\"img\" aria-label=\"CIA triad: confidentiality, integrity, availability\">\n  <polygon points=\"160,40 288,168 32,168\" fill=\"none\" stroke=\"#4a5f9e\" stroke-width=\"2.5\"/>\n  <circle cx=\"160\" cy=\"40\" r=\"7\" fill=\"#2dd4bf\"/>\n  <circle cx=\"288\" cy=\"168\" r=\"7\" fill=\"#60a5fa\"/>\n  <circle cx=\"32\" cy=\"168\" r=\"7\" fill=\"#a78bfa\"/>\n  <text x=\"160\" y=\"14\" fill=\"#d7f5ef\" font-size=\"11\" text-anchor=\"middle\">CONFIDENTIALITY</text>\n  <text x=\"160\" y=\"28\" fill=\"#9fc9c2\" font-size=\"9\" text-anchor=\"middle\">only authorized</text>\n  <text x=\"258\" y=\"196\" fill=\"#cfe0f2\" font-size=\"11\" text-anchor=\"middle\">INTEGRITY</text>\n  <text x=\"258\" y=\"184\" fill=\"#aab6dd\" font-size=\"9\" text-anchor=\"middle\">no tampering</text>\n  <text x=\"62\" y=\"196\" fill=\"#efe6ff\" font-size=\"11\" text-anchor=\"middle\">AVAILABILITY</text>\n  <text x=\"62\" y=\"184\" fill=\"#c3b0e0\" font-size=\"9\" text-anchor=\"middle\">there when needed</text>\n  <text x=\"160\" y=\"118\" fill=\"#8fa3bd\" font-size=\"10\" text-anchor=\"middle\">CIA</text>\n</svg>\n<figcaption>التلات أضلاع: سرية، سلامة، توافر. أي هجمة بتخسر واحدة منهم على الأقل.</figcaption>\n</figure>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Every attack in the previous sections breaks one of the three: phishing breaks confidentiality, ransomware breaks availability, SQL injection can break integrity.</p>\n  </div>\n  <div class=\"ar\">كل هجمة في الأجزاء اللي فاتت بتكسر واحدة من التلاتة: التصيّد بيكسر السرية، والفدية بتكسر التوافر، وحقن SQL ممكن يكسر السلامة.</div>\n</div>"
    },
    {
     "id": "improve",
     "title": "ليه مهم وإزاي نحسّنه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Why it matters, and how to improve it <span class=\"g\">ليه مهم، وإزاي نحسّنه</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.4</span>\n  <span class=\"lead\">خطوات عملية، مش نصائح عامة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computer security matters because it protects personal and organizational data, maintains customer trust and brand reputation, supports legal and regulatory compliance, enables operational continuity and disaster recovery, and defends against financial loss and intellectual-property theft.</p>\n  </div>\n  <div class=\"ar\">أمن الحاسبات مهم لأنه بيحمي بيانات الأفراد والمؤسسات، وبيفضل ثقة العملاء وسمعة العلامة، وبيدعم الالتزام القانوني والتنظيمي، وبيمكّن استمرارية العمل والتعافي من الكوارث، وبيدافع ضد الخسارة المالية وسرقة الملكية الفكرية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>How to improve it: <b>physical security</b> to prevent unauthorized physical access to hardware and critical infrastructure; regularly update and patch software and operating systems; use strong, unique passwords and <b>multi-factor authentication (MFA)</b>; install and update antivirus and anti-malware tools; educate users about phishing and social engineering; back up data regularly, test recovery plans and enforce access controls.</p>\n  </div>\n  <div class=\"ar\">إزاي نحسّنه: <b>أمن مادي</b> لمنع الوصول الفيزيائي غير المصرح به للهاردوير والبنية الحرجة؛ وتحديث وترقيع السوفتوير وأنظمة التشغيل بانتظام؛ واستخدام كلمات سر قوية وفريدة مع <b>المصادقة متعددة العوامل (MFA)</b>؛ وتثبيت وتحديث أدوات مكافحة الفيروسات؛ وتوعية المستخدمين بالتصيّد والهندسة الاجتماعية؛ ونسخ احتياطي منتظم مع اختبار خطط الاسترجاع وتطبيق ضوابط الوصول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the list again: five of the six items are process, not product. Security is mostly maintenance.</p>\n  </div>\n  <div class=\"ar\">اقرا القائمة تاني: خمسة من الستة عمليات مش منتجات. الأمن في أغلبه صيانة.</div>\n</div>"
    },
    {
     "id": "tools",
     "title": "أدوات الأمن الأساسية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Core security tools <span class=\"g\">أدوات الأمن الأساسية</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.4</span>\n  <span class=\"lead\">antivirus و firewall و IDS.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><b>Antivirus</b>: detects, prevents and removes malware using signatures, heuristics and real-time protection; examples in the source include Windows Defender, Avast and McAfee. <b>Firewall</b>: monitors and controls incoming and outgoing network traffic according to predefined security rules. <b>IDS</b>: monitors system or network activity for malicious behaviour or policy violations, then alerts administrators.</p>\n  </div>\n  <div class=\"ar\"><b>مكافح الفيروسات</b>: بيكتشف ويمنع ويشيل البرمجيات الخبيثة باستخدام التوقيعات والاستدلال والحماية اللحظية؛ والأمثلة في المصدر تشمل Windows Defender و Avast و McAfee. و<b>جدار الحماية</b>: بيراقب ويتحكم في ترافيك الشبكة الداخل والخارج وفق قواعد أمنية محددة مسبقًا. و<b>نظام كشف التسلل (IDS)</b>: بيراقب نشاط النظام أو الشبكة بحثًا عن سلوك خبيث أو مخالفة سياسة، وبعدين ينبّه المسؤولين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A firewall acts as a barrier between trusted internal networks and untrusted external networks and controls traffic; its types are network, host-based and application firewalls. An IDS detects suspicious activity and alerts administrators; unlike a firewall, its described role is detection and alerting. IDS types are Network-based IDS (NIDS) and Host-based IDS (HIDS).</p>\n  </div>\n  <div class=\"ar\">جدار الحماية بيعمل حاجز بين الشبكة الداخلية الموثوقة والشبكة الخارجية غير الموثوقة وبيتحكم في الترافيك؛ وأنواعه: شبكة، ومبني على الجهاز، وتطبيقات. والـ IDS بيكتشف النشاط المشبوه وينبّه المسؤولين؛ وبعكس جدار الحماية، دوره الموصوف هو الكشف والتنبيه. وأنواعه NIDS و HIDS.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The distinction the slides make is action versus detection: a firewall blocks, an IDS reports.</p>\n  </div>\n  <div class=\"ar\">الفرق اللي السلايد بتعمله هو تنفيذ مقابل كشف: جدار الحماية بيمنع، والـ IDS بيبلّغ.</div>\n</div>"
    },
    {
     "id": "legal",
     "title": "القانون والأخلاق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Legal and ethical considerations <span class=\"g\">الاعتبارات القانونية والأخلاقية</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.4</span>\n  <span class=\"lead\">قوانين، وأخلاقيات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Cybersecurity laws and standards vary by country and industry. <b>GDPR</b> is the General Data Protection Regulation in Europe, and <b>HIPAA</b> is the Health Insurance Portability and Accountability Act in the United States. National cybersecurity laws may also apply.</p>\n  </div>\n  <div class=\"ar\">قوانين ومعايير الأمن السيبراني بتختلف بالبلد والمجال. و<b>GDPR</b> هو لائحة حماية البيانات العامة في أوروبا، و<b>HIPAA</b> هو قانون نقل وتأمين المسؤولية الصحية في الولايات المتحدة. وممكن تنطبق قوانين أمن سيبراني وطنية كمان.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ethical practice includes respecting privacy, responsibly reporting vulnerabilities and using skills defensively.</p>\n  </div>\n  <div class=\"ar\">الممارسة الأخلاقية بتشمل احترام الخصوصية، والإبلاغ المسؤول عن الثغرات، واستخدام المهارات في الدفاع.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two laws are also a reminder that data location matters: the same record can be legal in one country and a violation in another.</p>\n  </div>\n  <div class=\"ar\">والقانونين كمان بيفكّروك إن مكان البيانات مهم: نفس السجل ممكن يكون قانوني في بلد ومخالفة في بلد تانية.</div>\n</div>"
    },
    {
     "id": "risk",
     "title": "إدارة المخاطر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Risk management <span class=\"g\">إدارة المخاطر</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.5</span>\n  <span class=\"lead\">خمس خطوات ومصطلحات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Risk management is a structured approach to identifying, assessing and controlling risks to computer systems. Risks can arise from cyberattacks, system failures, human errors or natural disasters. The goal is to protect organizational assets and maintain business continuity, and controls include technical measures such as firewalls, encryption and backups, and administrative measures such as policies, training and incident response.</p>\n  </div>\n  <div class=\"ar\">إدارة المخاطر منهج منظم لتحديد المخاطر على أنظمة الكمبيوتر وتقييمها والتحكم فيها. والمخاطر ممكن تيجي من هجمات سيبرانية أو أعطال أنظمة أو أخطاء بشرية أو كوارث طبيعية. والهدف حماية أصول المؤسسة واستمرارية العمل، والضوابط بتشمل إجراءات تقنية زي جدران الحماية والتشفير والنسخ الاحتياطي، وإجراءات إدارية زي السياسات والتدريب والاستجابة للحوادث.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Key terms: <b>risk</b> is the potential for loss or damage when a threat exploits a vulnerability; a <b>threat</b> is an event or entity that could harm a system, such as malware, hackers or hardware failure; a <b>vulnerability</b> is a weakness in a system that can be exploited; an <b>asset</b> is something valuable to an organization: data, software, hardware or reputation.</p>\n  </div>\n  <div class=\"ar\">المصطلحات الأساسية: <b>الخطر</b> هو احتمال الخسارة أو الضرر لما تهديد يستغل ثغرة؛ و<b>التهديد</b> حدث أو كيان ممكن يضر النظام، زي برمجية خبيثة أو مخترقين أو عطل هاردوير؛ و<b>الثغرة</b> ضعف في النظام ممكن يُستغل؛ و<b>الأصل</b> حاجة ليها قيمة للمؤسسة: بيانات أو سوفتوير أو هاردوير أو سمعة.</div>\n</div>\n<figure class=\"fig\">\n<svg viewBox=\"0 0 320 214\" width=\"100%\" role=\"img\" aria-label=\"Five steps of risk management\">\n  <defs><marker id=\"a12\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"60\" y=\"8\" width=\"200\" height=\"30\" rx=\"8\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"160\" y=\"27\" fill=\"#d7f5ef\" font-size=\"10.5\" text-anchor=\"middle\">1 · IDENTIFICATION</text>\n  <rect x=\"60\" y=\"48\" width=\"200\" height=\"30\" rx=\"8\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"160\" y=\"67\" fill=\"#d7f5ef\" font-size=\"10.5\" text-anchor=\"middle\">2 · ASSESSMENT</text>\n  <rect x=\"60\" y=\"88\" width=\"200\" height=\"30\" rx=\"8\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"160\" y=\"107\" fill=\"#e6ecff\" font-size=\"10.5\" text-anchor=\"middle\">3 · MITIGATION</text>\n  <rect x=\"60\" y=\"128\" width=\"200\" height=\"30\" rx=\"8\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"160\" y=\"147\" fill=\"#e6ecff\" font-size=\"10.5\" text-anchor=\"middle\">4 · MONITORING</text>\n  <rect x=\"60\" y=\"168\" width=\"200\" height=\"30\" rx=\"8\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"160\" y=\"187\" fill=\"#efe6ff\" font-size=\"10.5\" text-anchor=\"middle\">5 · REVIEW</text>\n  <line x1=\"160\" y1=\"38\" x2=\"160\" y2=\"46\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a12)\"/>\n  <line x1=\"160\" y1=\"78\" x2=\"160\" y2=\"86\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a12)\"/>\n  <line x1=\"160\" y1=\"118\" x2=\"160\" y2=\"126\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a12)\"/>\n  <line x1=\"160\" y1=\"158\" x2=\"160\" y2=\"166\" stroke=\"#9be7d6\" stroke-width=\"2.5\" marker-end=\"url(#a12)\"/>\n</svg>\n<figcaption>الخمس خطوات بالترتيب: تحديد، تقييم، تخفيف، متابعة، مراجعة.</figcaption>\n</figure>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Types of computer-system risks: <b>cybersecurity</b> risks such as malware, ransomware, phishing and DoS; <b>operational</b> risks such as hardware failure, software bugs and unpatched systems; <b>human</b> risks such as user error, social engineering and insider threats; <b>environmental</b> risks such as fires, floods, power outages and natural disasters; and <b>legal and compliance</b> risks such as breaches that violate privacy laws like GDPR or HIPAA.</p>\n  </div>\n  <div class=\"ar\">أنواع مخاطر أنظمة الكمبيوتر: مخاطر <b>سيبرانية</b> زي البرمجيات الخبيثة والفدية والتصيّد و DoS؛ ومخاطر <b>تشغيلية</b> زي عطل الهاردوير وأخطاء السوفتوير والأنظمة غير المرقّعة؛ ومخاطر <b>بشرية</b> زي خطأ المستخدم والهندسة الاجتماعية والتهديدات الداخلية؛ ومخاطر <b>بيئية</b> زي الحرائق والفيضانات وانقطاع الكهربا والكوارث الطبيعية؛ ومخاطر <b>قانونية وتنظيمية</b> زي الاختراقات اللي تخالف قوانين الخصوصية مثل GDPR أو HIPAA.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The process ends with review, not with mitigation: risks change, so a plan that is not revisited stops being a plan.</p>\n  </div>\n  <div class=\"ar\">العملية بتنتهي بالمراجعة مش بالتخفيف: المخاطر بتتغير، فالخطة اللي مش بتراجع بتبطل تكون خطة.</div>\n</div>"
    },
    {
     "id": "cloud",
     "title": "أمن السحابة والمراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Cloud security and recap <span class=\"g\">أمن السحابة والمراجعة</span></h2>\n  <span class=\"en2\">Lecture 12 · 3.6</span>\n  <span class=\"lead\">مسؤولية مشتركة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Cloud security is the policies, controls, technologies and practices used to protect cloud-hosted data, applications and infrastructure. It is an essential part of cybersecurity as organizations increasingly depend on cloud services, and it supports data protection, regulatory compliance and business continuity.</p>\n  </div>\n  <div class=\"ar\">أمن السحابة هو السياسات والضوابط والتقنيات والممارسات المستخدمة لحماية البيانات والتطبيقات والبنية المستضافة في السحابة. وهو جزء أساسي من الأمن السيبراني مع زيادة اعتماد المؤسسات على خدمات السحابة، وبيدعم حماية البيانات والالتزام التنظيمي واستمرارية العمل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Why it is important: growing dependence on cloud services for daily operations and critical applications; it protects sensitive data and privacy and reduces breach-related financial, reputational and legal harm; it supports compliance with requirements such as GDPR, HIPAA and PCI DSS; it defends against phishing, ransomware, insider threats and DoS attacks; and it uses a <b>shared-responsibility model</b> where providers secure the infrastructure and customers secure data, access and configurations.</p>\n  </div>\n  <div class=\"ar\">ليه مهم: الاعتماد المتزايد على السحابة في التشغيل اليومي والتطبيقات الحرجة؛ وبيحمي البيانات الحساسة والخصوصية ويقلل الضرر المالي والسمعي والقانوني للاختراقات؛ وبيدعم الالتزام بمتطلبات زي GDPR و HIPAA و PCI DSS؛ وبيدافع ضد التصيّد والفدية والتهديدات الداخلية و DoS؛ وبيستخدم <b>نموذج المسؤولية المشتركة</b> حيث المزوّد بيأمّن البنية والعميل بيأمّن البيانات والوصول والإعدادات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Cloud security also supports continuity and growth: business continuity and disaster recovery restore data and services after incidents, access controls, monitoring and auditing mitigate insider threats, the need for expensive on-premises infrastructure may be reduced, measures can scale with organizational needs and geographic expansion, and providers continuously improve defences including automated detection and AI-based analytics.</p>\n  </div>\n  <div class=\"ar\">وأمن السحابة بيدعم كمان الاستمرارية والنمو: استمرارية العمل والتعافي من الكوارث بيرجّعوا البيانات والخدمات بعد الحوادث، وضوابط الوصول والمراقبة والتدقيق بتقلل التهديدات الداخلية، وممكن تقل الحاجة لبنية محلية مكلفة، والإجراءات بتتوسع مع احتياجات المؤسسة والتوسع الجغرافي، والمزوّدون بيحسّنوا الدفاعات باستمرار بما فيها الكشف الآلي والتحليلات القائمة على AI.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recap: security protects three things (confidentiality, integrity, availability) against attacks that are deliberate and exploit a weakness; it is built from six components, run with tools that block or detect, governed by law and ethics, managed as a five-step risk process, and increasingly delivered from the cloud under shared responsibility.</p>\n  </div>\n  <div class=\"ar\">المراجعة: الأمن بيحمي تلات حاجات (السرية والسلامة والتوافر) ضد هجمات متعمدة بتستغل ضعف؛ ومبني من ست مكونات، وبيشتغل بأدوات بتمنع أو بتكشف، ومحكوم بالقانون والأخلاق، وبيُدار كعملية مخاطر من خمس خطوات، وبيتقدم أكتر وأكتر من السحابة بمسؤولية مشتركة.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Computer security preserves which three objectives?",
     "qAr": "أمن الحاسبات بيحافظ على أنهي تلات أهداف؟",
     "opts": [
      "speed, cost, size",
      "integrity, availability, confidentiality",
      "privacy, speed, storage",
      "backup, patching, training"
     ],
     "optsAr": [
      "السرعة والتكلفة والحجم",
      "السلامة والتوافر والسرية",
      "الخصوصية والسرعة والتخزين",
      "النسخ والترقيع والتدريب"
     ],
     "a": 1,
     "why": "The definition names integrity, availability and confidentiality of information system resources.",
     "whyAr": "التعريف بيسمي السلامة والتوافر والسرية لموارد نظام المعلومات.",
     "sec": "cs"
    },
    {
     "type": "mc",
     "q": "Information system resources include:",
     "qAr": "موارد نظام المعلومات تشمل:",
     "opts": [
      "hardware, software, firmware, data and telecommunications",
      "only data",
      "only hardware",
      "only the network"
     ],
     "optsAr": [
      "الهاردوير والسوفتوير والفيرموير والبيانات والاتصالات",
      "البيانات بس",
      "الهاردوير بس",
      "الشبكة بس"
     ],
     "a": 0,
     "why": "The slides list all five.",
     "whyAr": "السلايد بتذكر الخمسة كلهم.",
     "sec": "cs"
    },
    {
     "type": "mc",
     "q": "A cyberattack is:",
     "qAr": "الهجمة السيبرانية هي:",
     "opts": [
      "an accident",
      "a deliberate, malicious attempt to exploit weaknesses",
      "a software update",
      "a firewall rule"
     ],
     "optsAr": [
      "حادث عارض",
      "محاولة متعمدة وخبيثة لاستغلال نقاط ضعف",
      "تحديث سوفتوير",
      "قاعدة جدار حماية"
     ],
     "a": 1,
     "why": "Deliberate and malicious are both in the definition.",
     "whyAr": "متعمدة وخبيثة الاتنين في التعريف.",
     "sec": "attack"
    },
    {
     "type": "mc",
     "q": "Which of these is <b>not</b> malware?",
     "qAr": "أي واحد <b>مش</b> برمجية خبيثة؟",
     "opts": [
      "virus",
      "trojan",
      "spyware",
      "firewall"
     ],
     "optsAr": [
      "فيروس",
      "حصان طروادة",
      "برنامج تجسس",
      "جدار حماية"
     ],
     "a": 3,
     "why": "A firewall is a protective tool, not malware.",
     "whyAr": "جدار الحماية أداة حماية، مش برمجية خبيثة.",
     "sec": "malware"
    },
    {
     "type": "mc",
     "q": "Phishing works by:",
     "qAr": "التصيّد بيعمل إيه؟",
     "opts": [
      "overloading traffic",
      "fake emails, websites or messages that trick people into sharing sensitive information",
      "encrypting files",
      "intercepting cables"
     ],
     "optsAr": [
      "إغراق الترافيك",
      "إيميلات أو مواقع أو رسائل مزيفة بتخدع الناس يشاركوا معلومات حساسة",
      "تشفير الملفات",
      "اعتراض الكابلات"
     ],
     "a": 1,
     "why": "Phishing attacks the person, not the machine.",
     "whyAr": "التصيّد بيهاجم الإنسان مش الجهاز.",
     "sec": "malware"
    },
    {
     "type": "mc",
     "q": "DDoS differs from DoS because:",
     "qAr": "الـ DDoS بيختلف عن DoS لأن:",
     "opts": [
      "it uses a network of compromised devices",
      "it is not an attack",
      "it targets only databases",
      "it needs a password"
     ],
     "optsAr": [
      "بيستخدم شبكة أجهزة مخترقة",
      "مش هجمة",
      "بيستهدف قواعد البيانات بس",
      "بيحتاج كلمة سر"
     ],
     "a": 0,
     "why": "DDoS distributes the flood across many compromised devices.",
     "whyAr": "الـ DDoS بيوزّع الإغراق على أجهزة مخترقة كتير.",
     "sec": "malware"
    },
    {
     "type": "mc",
     "q": "Man-in-the-Middle means:",
     "qAr": "رجل في المنتصف معناه:",
     "opts": [
      "intercepting or altering communication between two parties",
      "installing antivirus",
      "backing up data",
      "encrypting a disk"
     ],
     "optsAr": [
      "اعتراض أو تعديل الاتصال بين طرفين",
      "تثبيت مكافح فيروسات",
      "نسخ احتياطي",
      "تشفير قرص"
     ],
     "a": 0,
     "why": "The attacker sits on the channel between the two sides.",
     "whyAr": "المهاجم بيقعد على القناة بين الطرفين.",
     "sec": "malware"
    },
    {
     "type": "mc",
     "q": "SQL Injection exploits:",
     "qAr": "حقن SQL بيستغل:",
     "opts": [
      "weak passwords",
      "database-query weaknesses to run SQL commands or manipulate data",
      "slow networks",
      "old cables"
     ],
     "optsAr": [
      "كلمات سر ضعيفة",
      "ضعف في استعلامات قاعدة البيانات لتنفيذ أوامر SQL أو التلاعب بالبيانات",
      "شبكات بطيئة",
      "كابلات قديمة"
     ],
     "a": 1,
     "why": "The input is treated as a command instead of data.",
     "whyAr": "الإدخال بيتعامل كأمر بدل ما يكون بيانات.",
     "sec": "inject"
    },
    {
     "type": "mc",
     "q": "Credential stuffing means:",
     "qAr": "حشو بيانات الاعتماد معناه:",
     "opts": [
      "creating new passwords",
      "trying stolen username-password pairs on other accounts",
      "encrypting credentials",
      "sharing passwords with the team"
     ],
     "optsAr": [
      "إنشاء كلمات سر جديدة",
      "تجربة أزواج اسم مستخدم وكلمة سر مسروقة على حسابات تانية",
      "تشفير بيانات الاعتماد",
      "مشاركة كلمات السر مع الفريق"
     ],
     "a": 1,
     "why": "It is why reusing one password everywhere is dangerous.",
     "whyAr": "وعشان كده تكرار كلمة سر واحدة في كل حاجة خطر.",
     "sec": "inject"
    },
    {
     "type": "mc",
     "q": "An insider threat is:",
     "qAr": "التهديد الداخلي هو:",
     "opts": [
      "an employee or contractor causing harm intentionally or unintentionally",
      "a virus from the internet",
      "a power outage",
      "a firewall rule"
     ],
     "optsAr": [
      "موظف أو متعاقد بيسبب ضرر بقصد أو من غير قصد",
      "فيروس من الإنترنت",
      "انقطاع كهربا",
      "قاعدة جدار حماية"
     ],
     "a": 0,
     "why": "Insiders are inside the trust boundary already.",
     "whyAr": "الداخلي أصلًا جوه حدود الثقة.",
     "sec": "inject"
    },
    {
     "type": "mc",
     "q": "Confidentiality means:",
     "qAr": "السرية معناها:",
     "opts": [
      "data is never changed",
      "sensitive information is accessible only to authorized people",
      "the system never goes down",
      "data is backed up daily"
     ],
     "optsAr": [
      "البيانات مش بتتغير أبدًا",
      "المعلومات الحساسة ما توصلهاش غير للناس المصرح لها",
      "النظام مش بيقف أبدًا",
      "البيانات بتنسخ يوميًا"
     ],
     "a": 1,
     "why": "The CIA section defines it that way.",
     "whyAr": "جزء الـ CIA بيعرّفها كده.",
     "sec": "cia"
    },
    {
     "type": "mc",
     "q": "Ransomware mainly attacks:",
     "qAr": "الفدية (ransomware) بتهاجم أساسًا:",
     "opts": [
      "availability",
      "confidentiality only",
      "network speed",
      "physical security"
     ],
     "optsAr": [
      "التوافر",
      "السرية بس",
      "سرعة الشبكة",
      "الأمن المادي"
     ],
     "a": 0,
     "why": "Encrypting files removes access, which is availability.",
     "whyAr": "تشفير الملفات بيمنع الوصول، وده توافر.",
     "sec": "cia"
    },
    {
     "type": "mc",
     "q": "A firewall's role is to:",
     "qAr": "دور جدار الحماية:",
     "opts": [
      "detect and alert only",
      "monitor and control incoming and outgoing traffic according to predefined rules",
      "encrypt files",
      "remove viruses"
     ],
     "optsAr": [
      "يكتشف وينبّه بس",
      "يراقب ويتحكم في الترافيك الداخل والخارج وفق قواعد محددة مسبقًا",
      "يشفّر الملفات",
      "يشيل الفيروسات"
     ],
     "a": 1,
     "why": "Detection and alerting is the IDS role.",
     "whyAr": "الكشف والتنبيه دور الـ IDS.",
     "sec": "tools"
    },
    {
     "type": "mc",
     "q": "Unlike a firewall, an IDS:",
     "qAr": "بعكس جدار الحماية، الـ IDS:",
     "opts": [
      "blocks traffic",
      "detects suspicious activity and alerts administrators",
      "assigns IP addresses",
      "stores backups"
     ],
     "optsAr": [
      "بيمنع الترافيك",
      "بيكتشف النشاط المشبوه وينبّه المسؤولين",
      "بيوزّع عناوين IP",
      "بيخزّن نسخ احتياطية"
     ],
     "a": 1,
     "why": "The slides contrast blocking with detection.",
     "whyAr": "السلايد بتقابل بين المنع والكشف.",
     "sec": "tools"
    },
    {
     "type": "mc",
     "q": "IDS types are:",
     "qAr": "أنواع الـ IDS:",
     "opts": [
      "NIDS and HIDS",
      "network and application firewalls",
      "soft and hard",
      "LAN and WAN"
     ],
     "optsAr": [
      "NIDS و HIDS",
      "جدران شبكة وتطبيقات",
      "soft و hard",
      "LAN و WAN"
     ],
     "a": 0,
     "why": "Network-based and host-based IDS.",
     "whyAr": "شبكي ومبني على الجهاز.",
     "sec": "tools"
    },
    {
     "type": "mc",
     "q": "GDPR and HIPAA are:",
     "qAr": "GDPR و HIPAA هما:",
     "opts": [
      "antivirus products",
      "data-protection laws in Europe and the United States",
      "routing protocols",
      "cloud providers"
     ],
     "optsAr": [
      "منتجات مكافحة فيروسات",
      "قوانين حماية بيانات في أوروبا والولايات المتحدة",
      "بروتوكولات توجيه",
      "مزودو سحابة"
     ],
     "a": 1,
     "why": "GDPR is European, HIPAA is US health data law.",
     "whyAr": "GDPR أوروبي، و HIPAA قانون بيانات صحية أمريكي.",
     "sec": "legal"
    },
    {
     "type": "mc",
     "q": "Risk is:",
     "qAr": "الخطر (risk) هو:",
     "opts": [
      "a weakness in a system",
      "the potential for loss or damage when a threat exploits a vulnerability",
      "a type of malware",
      "a backup plan"
     ],
     "optsAr": [
      "ضعف في النظام",
      "احتمال الخسارة أو الضرر لما تهديد يستغل ثغرة",
      "نوع من البرمجيات الخبيثة",
      "خطة نسخ احتياطي"
     ],
     "a": 1,
     "why": "Vulnerability is the weakness; risk is the potential loss.",
     "whyAr": "الثغرة هي الضعف؛ والخطر هو احتمال الخسارة.",
     "sec": "risk"
    },
    {
     "type": "mc",
     "q": "The risk management process order is:",
     "qAr": "ترتيب عملية إدارة المخاطر:",
     "opts": [
      "assessment, identification, review, mitigation, monitoring",
      "identification, assessment, mitigation, monitoring, review",
      "mitigation, identification, review, assessment, monitoring",
      "monitoring, review, identification, assessment, mitigation"
     ],
     "optsAr": [
      "تقييم، تحديد، مراجعة، تخفيف، متابعة",
      "تحديد، تقييم، تخفيف، متابعة، مراجعة",
      "تخفيف، تحديد، مراجعة، تقييم، متابعة",
      "متابعة، مراجعة، تحديد، تقييم، تخفيف"
     ],
     "a": 1,
     "why": "The five steps in the slides are identification, assessment, mitigation, monitoring and review.",
     "whyAr": "الخمس خطوات في السلايد: تحديد، تقييم، تخفيف، متابعة، مراجعة.",
     "sec": "risk"
    },
    {
     "type": "mc",
     "q": "Under the cloud shared-responsibility model:",
     "qAr": "في نموذج المسؤولية المشتركة للسحابة:",
     "opts": [
      "the provider secures everything",
      "the customer secures everything",
      "providers secure infrastructure; customers secure data, access and configurations",
      "nobody is responsible"
     ],
     "optsAr": [
      "المزوّد بيأمّن كل حاجة",
      "العميل بيأمّن كل حاجة",
      "المزوّد بيأمّن البنية والعميل بيأمّن البيانات والوصول والإعدادات",
      "مفيش مسؤول"
     ],
     "a": 2,
     "why": "The split is stated explicitly in the cloud section.",
     "whyAr": "التقسيم مذكور صريح في جزء السحابة.",
     "sec": "cloud"
    },
    {
     "type": "mc",
     "q": "Which is a human risk rather than an operational one?",
     "qAr": "أي واحد خطر بشري مش تشغيلي؟",
     "opts": [
      "hardware failure",
      "software bug",
      "social engineering",
      "power outage"
     ],
     "optsAr": [
      "عطل هاردوير",
      "خطأ سوفتوير",
      "هندسة اجتماعية",
      "انقطاع كهربا"
     ],
     "a": 2,
     "why": "Social engineering targets people; hardware and software failures are operational, power is environmental.",
     "whyAr": "الهندسة الاجتماعية بتستهدف الناس؛ أعطال الهاردوير والسوفتوير تشغيلية، والكهربا بيئية.",
     "sec": "risk"
    }
   ]
  }
 ]
};
  var i = -1;
  (window.STUDY.subjects || []).forEach(function (s, k) { if (s.id === 'computing') i = k; });
  if (i >= 0) window.STUDY.subjects[i] = SUBJ;
  else window.STUDY.subjects.push(SUBJ);
})();
