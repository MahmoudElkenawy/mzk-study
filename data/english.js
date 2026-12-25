/* data/english.js — محتوى مادة الإنجليزية */
window.STUDY = window.STUDY || { subjects: [] };
(function () {
  var SUBJ = {
 "id": "english",
 "name": "الإنجليزية",
 "en": "English for Computer Science",
 "short": "الإنجليزي",
 "ready": false,
 "color": "violet",
 "desc": "الإنجليزية لعلوم الحاسب: تاريخ الكمبيوتر، الأمن السيبراني، مهارات العرض، الكتابة الواضحة، الكتابة الأكاديمية، وأخلاقيات الذكاء الاصطناعي.",
 "meta": {
  "uni": "جامعة المنصورة · كلية الحاسبات والمعلومات",
  "staff": "د. هبة قنديل",
  "source": "كتاب English for Computer Science 2026-2027 (إعداد علي فاروق)"
 },
 "tools": [],
 "note": "المحتوى بيتكتب محاضرة محاضرة من ملفات المنهج.",
 "lectures": [
  {
   "n": 1,
   "id": "l1",
   "title": "تاريخ الكمبيوتر",
   "en": "History of Computers",
   "kicker": "English · Lecture 1",
   "h1": "تاريخ الكمبيوتر: من الآباكس للـ EDVAC",
   "sub": "أهداف الدرس، والمصطلحات، وأسئلة قبل القراءة، والبداية المبكرة، وأوائل أدوات الحساب، وباباج، وهوليريث، والـ Mark I، والـ ENIAC، وفون نيومان والـ EDVAC، وأسئلة الفهم.",
   "sections": [
    {
     "id": "objectives",
     "title": "أهداف الدرس والقراءة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Learning objectives and the reading <span class=\"g\">أهداف الدرس والقراءة</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.1</span>\n  <span class=\"lead\">إيه اللي المفروض تعرفه بعد الدرس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The learning objective is to acquire basic knowledge of computer history. The sub-area covered is computer history only, and the text is a short article that describes the history of computers and their precursors, mentioning the important events from 1600 up to the time the first computer was built.</p>\n  </div>\n  <div class=\"ar\">هدف الدرس إنك تكتسب معرفة أساسية بتاريخ الكمبيوتر. والمجال الوحيد اللي الدرس بيغطيه هو تاريخ الكمبيوتر، والنص مقال قصير بيوصف تاريخ الكمبيوتر والأدوات اللي سبقته، وبيذكر الأحداث المهمة من سنة ١٦٠٠ لحد ما اتبنى أول كمبيوتر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The summary says the article is written in simple language and can be used as a lead-in to a discussion about the future of computers or the pace of their evolution. That is the shape of this lecture: a short history, then comprehension questions on it.</p>\n  </div>\n  <div class=\"ar\">الملخص بيقول إن المقال مكتوب بلغة بسيطة وينفع يبقى مقدمة لنقاش عن مستقبل الكمبيوتر أو سرعة تطوره. وده شكل المحاضرة: تاريخ قصير، وبعده أسئلة فهم عليه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>objective</td><td class=\"mono\">basic knowledge of computer history</td></tr>\n    <tr><td>sub-area</td><td class=\"mono\">computer history</td></tr>\n    <tr><td>text type</td><td class=\"mono\">a short article in simple language</td></tr>\n    <tr><td>period covered</td><td class=\"mono\">from 1600 to the first computer</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "keywords",
     "title": "المصطلحات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Keywords <span class=\"g\">المصطلحات</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.2</span>\n  <span class=\"lead\">أربع كلمات مفتاحية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture gives four keywords. A <b>punched card</b> is a card on which data can be recorded in the form of punched holes. <b>Binary code</b> is code using a string of 8 binary digits to represent characters. <b>ENIAC</b> stands for Electronic Numerical Integrator and Computer. <b>EDVAC</b> stands for Electronic Discrete Variable Computer.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتدي أربع كلمات مفتاحية. الـ <b>punched card</b> كارت بيتسجل عليه البيانات في صورة ثقوب. والـ <b>binary code</b> كود بيستخدم سلسلة من ٨ أرقام ثنائية لتمثيل الحروف. و<b>ENIAC</b> اختصار Electronic Numerical Integrator and Computer. و<b>EDVAC</b> اختصار Electronic Discrete Variable Computer.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Keyword</th><th>Meaning</th></tr>\n    <tr><td>punched card</td><td class=\"mono\">a card with data recorded as punched holes</td></tr>\n    <tr><td>binary code</td><td class=\"mono\">8 binary digits to represent characters</td></tr>\n    <tr><td>ENIAC</td><td class=\"mono\">Electronic Numerical Integrator and Computer</td></tr>\n    <tr><td>EDVAC</td><td class=\"mono\">Electronic Discrete Variable Computer</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two of the four are machine names and two are storage ideas. The exam asks the expansion of each acronym, so learn them as full phrases, not as letters.</p>\n  </div>\n  <div class=\"ar\">اتنين من الأربعة أسماء أجهزة واتنين أفكار تخزين. والامتحان بيسأل عن تفكيك كل اختصار، فاحفظهم جمل كاملة مش حروف.</div>\n</div>"
    },
    {
     "id": "prereading",
     "title": "أسئلة قبل القراءة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Pre-reading questions <span class=\"g\">أسئلة قبل القراءة</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.3</span>\n  <span class=\"lead\">تلات أسئلة بتفتح الموضوع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The text opens with three questions. Why do so many people not know how the modern computer began? Why has the computer changed more rapidly than anything else? And how might the Second World War have been different if the ENIAC had not been invented then?</p>\n  </div>\n  <div class=\"ar\">النص بيفتح بتلات أسئلة. ليه ناس كتير مش عارفة الكمبيوتر الحديث بدأ إزاي؟ وليه الكمبيوتر اتغيّر أسرع من أي حاجة تانية؟ وإزاي كانت الحرب العالمية التانية تختلف لو الـ ENIAC ماكانش اتعمل وقتها؟</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The article answers the first one directly: the changes came so fast that many people could not keep up with them, so they never learned how it started. The second answer is the pace itself, which the Rolls Royce comparison makes concrete.</p>\n  </div>\n  <div class=\"ar\">المقال بيجاوب الأول مباشرة: التغييرات جت بسرعة لدرجة إن ناس كتير ماقدروش يلحقوها، فعمرهم ما عرفوا البداية كانت إزاي. والإجابة التانية هي السرعة نفسها، ومقارنة الرولز رويس بتوضّحها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p><i>Had the automobile developed at a pace equal to that of the computer during the past twenty years, today a Rolls Royce would cost less than $3.00, get 3 million miles to the gallon, deliver enough power to drive the Queen Elizabeth II, and six of them would fit on the head of a pin.</i></p>\n  </div>\n  <div class=\"ar\">لو العربية تطورت بنفس سرعة الكمبيوتر في العشرين سنة اللي فاتت، كانت الرولز رويس هتبقى بأقل من ٣ دولار، وتقطع ٣ مليون ميل بالجالون، وقوتها تكفي تسوق سفينة الملكة إليزابيث التانية، وستة منها تدخل في رأس الدبوس.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That sentence is the article&#39;s way of measuring the pace: it is not a literal prediction, it is a comparison that shows how fast computer technology moved.</p>\n  </div>\n  <div class=\"ar\">الجملة دي طريقة المقال في قياس السرعة: هي مش تنبؤ حرفي، هي مقارنة بتوضّح الكمبيوتر اتحرك بسرعة قد إيه.</div>\n</div>"
    },
    {
     "id": "early",
     "title": "البداية المبكرة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Early start <span class=\"g\">البداية المبكرة</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.4</span>\n  <span class=\"lead\">أول كمبيوتر اتباع لشركة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computers have been around for quite a few years. Some of your parents were probably around in 1951, when the first computer was bought by a business firm. Computers have changed so rapidly that many people cannot keep up with the changes.</p>\n  </div>\n  <div class=\"ar\">الكمبيوتر موجود من سنين كتير. يمكن بعض أهلك كانوا موجودين سنة ١٩٥١، لما أول كمبيوتر اشترته شركة تجارية. والكمبيوتر اتغيّر بسرعة لدرجة إن ناس كتير مش قادرين يلحقوا التغييرات.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Fact</th><th>Detail</th></tr>\n    <tr><td>1951</td><td class=\"mono\">the first computer bought by a business firm</td></tr>\n    <tr><td>the problem</td><td class=\"mono\">the changes came faster than people could follow</td></tr>\n    <tr><td>the comparison</td><td class=\"mono\">a Rolls Royce for under $3.00</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "first",
     "title": "أوائل أدوات الحساب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>The first computing aids <span class=\"g\">أوائل أدوات الحساب</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.5</span>\n  <span class=\"lead\">من العقد في الحبل للآباكس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Since ancient times people have had ways of dealing with data and numbers. Early people tied knots in rope and carved marks on clay tablets to keep track of livestock and trade. Some people consider the 5000-year-old abacus, a frame with beads strung on wires, to be the first true computing aid.</p>\n  </div>\n  <div class=\"ar\">من العصور القديمة كان للناس طرق للتعامل مع البيانات والأرقام. الناس الأوائل كانوا بيعقدوا في الحبل وينقشوا علامات على ألواح الطين عشان يتابعوا المواشي والتجارة. وفيه ناس بتعتبر الآباكس، وعمره ٥٠٠٠ سنة، إطار فيه خرز على أسلاك، أول أداة حساب حقيقية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>As trade and taxes grew more complex, people needed faster, more reliable and accurate tools for doing math and keeping records. That need is what drives the rest of the lecture.</p>\n  </div>\n  <div class=\"ar\">لما التجارة والضرايب بقت أعقد، الناس احتاجوا أدوات أسرع وأدق وأكثر اعتمادية للحساب وحفظ السجلات. والحاجة دي هي اللي بتحرك باقي المحاضرة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In the mid-1600s Blaise Pascal and his father, a tax officer, were working on taxes for the French government in Paris. In 1642 young Blaise decided to build an adding and subtraction machine to help with that tedious and time-consuming process.</p>\n  </div>\n  <div class=\"ar\">في منتصف القرن السبعتاشر، بليز باسكال وأبوه اللي كان موظف ضرائب، كانوا بيشتغلوا على ضرائب الحكومة الفرنسية في باريس. وفي ١٦٤٢ باسكال الشاب قرر يبني آلة جمع وطرح تساعد في العملية المملة اللي بتاخد وقت دي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Machine</th><th>Date</th><th>Detail</th></tr>\n    <tr><td>abacus</td><td class=\"mono\">5000 years old</td><td class=\"mono\">a frame with beads on wires</td></tr>\n    <tr><td>Pascal machine</td><td class=\"mono\">1642</td><td class=\"mono\">eight gears, like an odometer</td></tr>\n    <tr><td>Pascal problems</td><td class=\"mono\">breaking down, slow, expensive, people feared it</td></tr>\n    <tr><td>Pascal today</td><td class=\"mono\">a programming language named after him</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Pascal&#39;s machine had eight gears that worked together like an odometer. It broke down often, it was slow and extremely costly, and people were afraid to use it because they thought it might replace their jobs. Pascal is still remembered in computer technology through the language named Pascal.</p>\n  </div>\n  <div class=\"ar\">آلة باسكال كان فيها تمانية ترسات شغالة مع بعض زي عداد مسافات العربية. وكانت بتتعطل كتير، وبطيئة، ومكلفة جدًا، والناس كانوا خايفين يستخدموها لأنهم افتكروا إنها هتاخد شغلهم. وباسكال لسه مذكور في تكنولوجيا الكمبيوتر باسم اللغة اللي اسمها Pascal.</div>\n</div>"
    },
    {
     "id": "babbage",
     "title": "باباج والمحرك التحليلي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Babbage and the Analytical Engine <span class=\"g\">باباج والمحرك التحليلي</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.6</span>\n  <span class=\"lead\">أبو الكمبيوتر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The next big step came in the 1830s, when Charles Babbage decided to build a machine to help him complete and print mathematical tables. Babbage was a mathematician who taught at Cambridge University in England, and he called his calculating machine the Analytical Engine.</p>\n  </div>\n  <div class=\"ar\">الخطوة الكبيرة اللي بعدها جت في التلاتينات من القرن التسعتاشر، لما تشارلز باباج قرر يبني آلة تساعده يكمل ويطبع الجداول الرياضية. وباباج كان عالم رياضيات بيدرّس في جامعة كامبريدج في إنجلترا، وسمّى آلته الحاسبة المحرك التحليلي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The idea was amazingly like the computer we know today. It was to read a program from punched cards, figure and store the answers to different problems, and print the answer on paper. Babbage died before he could complete the machine.</p>\n  </div>\n  <div class=\"ar\">الفكرة كانت شبيهة بشكل مدهش بالكمبيوتر اللي نعرفه النهاردة. كانت المفروض تقرأ برنامج من كروت مثقوبة، وتحسب وتخزّن إجابات مشاكل مختلفة، وتطبع الإجابة على ورق. وباباج مات قبل ما يكمّل الآلة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Because of his remarkable ideas and work, Babbage is known as the Father of Computers. That title is the item that gets asked most from this section.</p>\n  </div>\n  <div class=\"ar\">بسبب أفكاره وشغله المميز، باباج معروف بأبو الكمبيوتر. واللقب ده هو أكتر بند بيتسأل من القسم دا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>1830s</td><td class=\"mono\">Babbage plans the Analytical Engine</td></tr>\n    <tr><td>his job</td><td class=\"mono\">mathematician at Cambridge</td></tr>\n    <tr><td>the three abilities</td><td class=\"mono\">read a program, store answers, print</td></tr>\n    <tr><td>his title</td><td class=\"mono\">Father of Computers</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "hollerith",
     "title": "هوليريث و IBM",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Hollerith and IBM <span class=\"g\">هوليريث و IBM</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.7</span>\n  <span class=\"lead\">من مسابقة التعداد لشركة عالمية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The next huge step came when Herman Hollerith entered a contest organized by the U.S. Census Bureau, to see who could build a machine that would count and record information the fastest. Hollerith, a young man working for the Bureau, built the Tabulating Machine, which read and sorted data from punched cards.</p>\n  </div>\n  <div class=\"ar\">الخطوة الضخمة اللي بعدها جت لما هيرمان هوليريث دخل مسابقة نظّمها مكتب التعداد الأمريكي، عشان يشوفوا مين يبني أسرع آلة بتعد وتسجل المعلومات. وهوليريث، شاب كان بيشتغل في المكتب، بنى آلة التبويب اللي كانت بتقرأ وترتب البيانات من الكروت المثقوبة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The holes in the cards matched each person&#39;s answers. Married, single and divorced were answers on the cards. The Tabulator read the cards as they passed over tiny brushes, and every time a brush found a hole it completed an electrical circuit, which made special counting dials increase the data for that answer.</p>\n  </div>\n  <div class=\"ar\">الثقوب في الكروت كانت مطابقة لإجابات كل شخص. متجوز وأعزب ومطلق كانوا إجابات على الكروت. والآلة كانت بتقرأ الكروت وهي بتعدي على فرش صغيرة، وكل مرة فرشاة تلاقي ثقب بتقفل دايرة كهربية، فتخلي عدادات خاصة تزوّد بيانات الإجابة دي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>before</td><td class=\"mono\">seven and a half years to count the census</td></tr>\n    <tr><td>after</td><td class=\"mono\">three years, with 13 million more people</td></tr>\n    <tr><td>1896</td><td class=\"mono\">Hollerith forms the Tabulating Machine Company</td></tr>\n    <tr><td>1911-1912</td><td class=\"mono\">sold, then becomes IBM</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The result is the number the exam uses: seven and a half years became three years, even with 13 million more people than the last census.</p>\n  </div>\n  <div class=\"ar\">النتيجة هي الرقم اللي الامتحان بيستخدمه: سبع سنين ونص بقت تلات سنين، رغم إن فيه ١٣ مليون زيادة عن التعداد اللي قبله.</div>\n</div>"
    },
    {
     "id": "mark1",
     "title": "الـ Mark I",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>The Mark I <span class=\"g\">الـ Mark I</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.8</span>\n  <span class=\"lead\">أول كمبيوتر كهربي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>What is considered to be the first computer was made in 1944 by Harvard Professor Howard Aiken. The Mark I was very much like Babbage&#39;s Analytical Engine in design, having mainly mechanical parts but with some electronic parts, and it was designed to be programmed to do many computing jobs.</p>\n  </div>\n  <div class=\"ar\">اللي بيتعتبر أول كمبيوتر اتعمل سنة ١٩٤٤ على إيد أستاذ هارفارد هوارد أيكن. والـ Mark I كان شبيه جدًا بتصميم المحرك التحليلي لباباج، أجزاؤه ميكانيكية أساسًا لكن فيها أجزاء إلكترونية، وكان مصمم يبرمج يعمل شغل حسابي كتير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This all-purpose machine is what we now know as the personal computer in the sense of a general-purpose machine. The Mark I was the first computer financed by IBM, about 50 feet long and 8 feet tall, used mechanical switches to open and close its electric circuits, and contained over 500 miles of wire and 750,000 parts.</p>\n  </div>\n  <div class=\"ar\">الآلة متعددة الأغراض دي هي اللي بنعرفه النهاردة ككمبيوتر شخصي بمعنى آلة عامة الغرض. والـ Mark I كان أول كمبيوتر بتمويل من IBM، طوله حوالي ٥٠ قدم وارتفاعه ٨ قدم، وكان بيستخدم مفاتيح ميكانيكية لفتح وقفل الدواير الكهربية، وفيه أكتر من ٥٠٠ ميل سلك و٧٥٠ ألف جزء.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>year</td><td class=\"mono\">1944</td></tr>\n    <tr><td>maker</td><td class=\"mono\">Howard Aiken, Harvard</td></tr>\n    <tr><td>size</td><td class=\"mono\">50 feet long, 8 feet tall</td></tr>\n    <tr><td>parts</td><td class=\"mono\">over 500 miles of wire, 750,000 parts</td></tr>\n    <tr><td>switches</td><td class=\"mono\">mechanical</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "eniac",
     "title": "الـ ENIAC",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>The ENIAC <span class=\"g\">الـ ENIAC</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.9</span>\n  <span class=\"lead\">أول كمبيوتر إلكتروني بالكامل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The first all-electronic computer was the ENIAC, the Electronic Numerical Integrator and Computer. It was a general-purpose digital computer built in 1946 by J. Presper Eckert and John Mauchly, and it contained over 18,000 vacuum tubes used instead of the mechanical switches of the Mark I.</p>\n  </div>\n  <div class=\"ar\">أول كمبيوتر إلكتروني بالكامل كان الـ ENIAC، يعني Electronic Numerical Integrator and Computer. وكان كمبيوتر رقمي عام الغرض اتبنى سنة ١٩٤٦ على إيد ج. بريسبير إيكرت وجون موشلي، وفيه أكتر من ١٨ ألف صمام مفرّغ بدل المفاتيح الميكانيكية اللي في الـ Mark I.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It was 1000 times faster than the Mark I. In twenty seconds, ENIAC could do a math problem that would have taken 40 hours for one person to finish. It was built during the Second World War and its first job was to calculate the feasibility of a design for the hydrogen bomb. It was 100 feet long and 10 feet tall.</p>\n  </div>\n  <div class=\"ar\">كان أسرع من الـ Mark I بألف مرة. وفي عشرين ثانية، الـ ENIAC كان بيعمل مسألة رياضية كانت هتاخد من شخص واحد ٤٠ ساعة. واتبنى في الحرب العالمية التانية وأول شغله كان يحسب جدوى تصميم القنبلة الهيدروجينية. وطوله ١٠٠ قدم وارتفاعه ١٠ أقدام.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th><th>Note</th></tr>\n    <tr><td>ENIAC vs Mark I</td><td class=\"mono\">1000 times faster</td><td class=\"mono\">vacuum tubes instead of switches</td></tr>\n    <tr><td>20 seconds</td><td class=\"mono\">equals 40 hours for one person</td><td class=\"mono\">-</td></tr>\n    <tr><td>first job</td><td class=\"mono\">feasibility of the hydrogen bomb design</td><td class=\"mono\">-</td></tr>\n    <tr><td>size</td><td class=\"mono\">100 feet long, 10 feet tall</td><td class=\"mono\">-</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "edvac",
     "title": "فون نيومان والـ EDVAC",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>von Neumann and the EDVAC <span class=\"g\">فون نيومان والـ EDVAC</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.10</span>\n  <span class=\"lead\">البرنامج يتخزن مش يتوصّل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A more modern type of computer began with John von Neumann&#39;s development of software written in binary code. It was von Neumann who began the practice of storing data and instructions in binary code and initiated the use of memory to store data as well as programs.</p>\n  </div>\n  <div class=\"ar\">نوع أكتر حداثة من الكمبيوتر بدأ بتطوير جون فون نيومان لبرمجيات مكتوبة بالكود الثنائي. وفون نيومان هو اللي بدأ عادة تخزين البيانات والتعليمات بالكود الثنائي وبدأ استخدام الذاكرة لتخزين البيانات والبرامج.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A computer called the EDVAC, the Electronic Discrete Variable Computer, was built using binary code in 1950. Before it, computers like the ENIAC could do only one task and then had to be rewired for a different task or program. The EDVAC&#39;s idea of storing different programs on punched cards instead of rewiring led to the computers we know today.</p>\n  </div>\n  <div class=\"ar\">كمبيوتر اسمه EDVAC، يعني Electronic Discrete Variable Computer، اتبنى بالكود الثنائي سنة ١٩٥٠. وقبله، أجهزة زي الـ ENIAC كانت تعمل مهمة واحدة بس وبعدها لازم تتوصّل أسلاكها من جديد لمهمة أو برنامج تاني. وفكرة الـ EDVAC إن البرامج تتخزن على كروت مثقوبة بدل إعادة التوصيل هي اللي أدت للكمبيوتر اللي نعرفه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th><th>Note</th></tr>\n    <tr><td>von Neumann</td><td class=\"mono\">data and instructions stored in binary</td><td class=\"mono\">and memory for programs</td></tr>\n    <tr><td>EDVAC</td><td class=\"mono\">1950</td><td class=\"mono\">built using binary code</td></tr>\n    <tr><td>before EDVAC</td><td class=\"mono\">one task, then rewiring</td><td class=\"mono\">ENIAC</td></tr>\n    <tr><td>after EDVAC</td><td class=\"mono\">store the program instead</td><td class=\"mono\">the modern computer</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "exercises",
     "title": "أسئلة الفهم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Comprehension exercises <span class=\"g\">أسئلة الفهم</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.11</span>\n  <span class=\"lead\">الستة أسئلة بإجاباتها.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question</th><th>Answer</th></tr>\n    <tr><td>Why was Pascal honored with a language named for him?</td><td class=\"mono\">He built an adding and subtraction machine in 1642 to help with the tedious tax work.</td></tr>\n    <tr><td>Who invented a machine similar to present-day computers?</td><td class=\"mono\">Charles Babbage, with the Analytical Engine: read a program from punched cards, store answers, print on paper.</td></tr>\n    <tr><td>What was Hollerith&#39;s machine involved in?</td><td class=\"mono\">The U.S. Census contest; counting took three years instead of seven and a half.</td></tr>\n    <tr><td>The technical parameters of the first electric powered computer</td><td class=\"mono\">Mark I, 1944, Howard Aiken: mechanical parts with some electronic, 50 feet by 8 feet, mechanical switches, 500 miles of wire, 750,000 parts.</td></tr>\n    <tr><td>Differences between the Mark I and the ENIAC</td><td class=\"mono\">Mark I used mechanical switches; ENIAC was all-electronic, 18,000 vacuum tubes, 1000 times faster, 100 by 10 feet.</td></tr>\n    <tr><td>Main advantage of storing data and instructions in binary</td><td class=\"mono\">No rewiring: programs are stored, so one machine runs many tasks.</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: the lecture text is from Roderick Hames, History of Computers, 1998, in English for Computer Science, Dr Heba Kandil, 2026-2027, prepared by Ali Farouk.</p>\n  </div>\n  <div class=\"ar\">المصدر: نص المحاضرة من رودريك هيمز، تاريخ الكمبيوتر، ١٩٩٨، في كتاب الإنجليزية لعلوم الحاسب للدكتورة هبة قنديل ٢٠٢٦-٢٠٢٧، إعداد علي فاروق.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A punched card records data as:",
     "qAr": "الكارت المثقوب بيسجل البيانات في صورة:",
     "opts": [
      "printed letters",
      "punched holes",
      "magnetic dots",
      "binary lights"
     ],
     "optsAr": [
      "حروف مطبوعة",
      "ثقوب",
      "نقاط مغناطيسية",
      "أنوار ثنائية"
     ],
     "a": 1,
     "why": "The keyword definition says punched holes.",
     "whyAr": "تعريف المصطلح بيقول ثقوب.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "Binary code uses how many binary digits to represent characters?",
     "qAr": "الكود الثنائي بيستخدم كام رقم ثنائي لتمثيل الحروف؟",
     "opts": [
      "4",
      "8",
      "16",
      "2"
     ],
     "optsAr": [
      "٤",
      "٨",
      "١٦",
      "٢"
     ],
     "a": 1,
     "why": "The keyword says a string of 8 binary digits.",
     "whyAr": "المصطلح بيقول سلسلة من ٨ أرقام.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "ENIAC stands for:",
     "qAr": "‏ENIAC اختصار لـ:",
     "opts": [
      "Electronic Numerical Integrator and Computer",
      "Electronic Number Input and Calculator",
      "Electric Numerical Interface and Computer",
      "Electronic Network Integrator and Calculator"
     ],
     "optsAr": [
      "Electronic Numerical Integrator and Computer",
      "Electronic Number Input and Calculator",
      "Electric Numerical Interface and Computer",
      "Electronic Network Integrator and Calculator"
     ],
     "a": 0,
     "why": "That is the expansion printed in the lecture.",
     "whyAr": "ده التفكيك المكتوب في المحاضرة.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "EDVAC stands for:",
     "qAr": "‏EDVAC اختصار لـ:",
     "opts": [
      "Electronic Digital Variable Computer",
      "Electronic Discrete Variable Computer",
      "Electric Data Variable Calculator",
      "Electronic Discrete Virtual Computer"
     ],
     "optsAr": [
      "Electronic Digital Variable Computer",
      "Electronic Discrete Variable Computer",
      "Electric Data Variable Calculator",
      "Electronic Discrete Virtual Computer"
     ],
     "a": 1,
     "why": "Discrete Variable, not digital or virtual.",
     "whyAr": "Discrete Variable مش digital ولا virtual.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "The first computer was bought by a business firm in:",
     "qAr": "أول كمبيوتر اشترته شركة تجارية كان في:",
     "opts": [
      "1944",
      "1946",
      "1951",
      "1950"
     ],
     "optsAr": [
      "١٩٤٤",
      "١٩٤٦",
      "١٩٥١",
      "١٩٥٠"
     ],
     "a": 2,
     "why": "The article says 1951.",
     "whyAr": "المقال بيقول ١٩٥١.",
     "sec": "early"
    },
    {
     "type": "mc",
     "q": "The Rolls Royce comparison is used to show:",
     "qAr": "مقارنة الرولز رويس بتستخدم عشان توضّح:",
     "opts": [
      "the price of cars",
      "the pace of change in computer technology",
      "the size of computers",
      "the cost of the ENIAC"
     ],
     "optsAr": [
      "سعر العربيات",
      "سرعة التغيير في تكنولوجيا الكمبيوتر",
      "حجم الكمبيوتر",
      "تكلفة الـ ENIAC"
     ],
     "a": 1,
     "why": "It measures how fast computers changed.",
     "whyAr": "هي بتقيس سرعة تغيّر الكمبيوتر.",
     "sec": "prereading"
    },
    {
     "type": "mc",
     "q": "The 5000-year-old abacus is described as:",
     "qAr": "الآباكس اللي عمره ٥٠٠٠ سنة موصوف إنه:",
     "opts": [
      "the first electronic computer",
      "the first true computing aid",
      "a French tax machine",
      "a punched card reader"
     ],
     "optsAr": [
      "أول كمبيوتر إلكتروني",
      "أول أداة حساب حقيقية",
      "آلة ضرائب فرنسية",
      "قارئ كروت مثقوبة"
     ],
     "a": 1,
     "why": "The text calls it the first true computing aid.",
     "whyAr": "النص بيسميه أول أداة حساب حقيقية.",
     "sec": "first"
    },
    {
     "type": "mc",
     "q": "Blaise Pascal built his machine in:",
     "qAr": "بليز باسكال بنى آلته في:",
     "opts": [
      "1642",
      "1830",
      "1896",
      "1944"
     ],
     "optsAr": [
      "١٦٤٢",
      "١٨٣٠",
      "١٨٩٦",
      "١٩٤٤"
     ],
     "a": 0,
     "why": "1642 is the date in the text.",
     "whyAr": "١٦٤٢ هو التاريخ في النص.",
     "sec": "first"
    },
    {
     "type": "mc",
     "q": "Pascal&#39;s machine had how many gears?",
     "qAr": "آلة باسكال كان فيها كام ترس؟",
     "opts": [
      "four",
      "six",
      "eight",
      "ten"
     ],
     "optsAr": [
      "أربعة",
      "ستة",
      "ثمانية",
      "عشرة"
     ],
     "a": 2,
     "why": "Eight gears, working like an odometer.",
     "whyAr": "تمانين ترس، شغالين زي عداد المسافة.",
     "sec": "first"
    },
    {
     "type": "mc",
     "q": "One reason people were afraid to use Pascal&#39;s machine was:",
     "qAr": "سبب إن الناس خافوا يستخدموا آلة باسكال:",
     "opts": [
      "it was too fast",
      "they thought it might replace their jobs",
      "it needed electricity",
      "it printed wrong answers"
     ],
     "optsAr": [
      "كانت سريعة جدًا",
      "افتكروا إنها هتاخد شغلهم",
      "كانت محتاجة كهربا",
      "كانت بتطبع إجابات غلط"
     ],
     "a": 1,
     "why": "Fear of losing jobs is stated in the text.",
     "whyAr": "الخوف من فقدان الشغل مذكور في النص.",
     "sec": "first"
    },
    {
     "type": "mc",
     "q": "Charles Babbage called his machine:",
     "qAr": "تشارلز باباج سمّى آلته:",
     "opts": [
      "the Tabulating Machine",
      "the Analytical Engine",
      "the Mark I",
      "the EDVAC"
     ],
     "optsAr": [
      "آلة التبويب",
      "المحرك التحليلي",
      "الـ Mark I",
      "الـ EDVAC"
     ],
     "a": 1,
     "why": "The Analytical Engine, planned in the 1830s.",
     "whyAr": "المحرك التحليلي، اتخطط في التلاتينات من القرن التسعتاشر.",
     "sec": "babbage"
    },
    {
     "type": "mc",
     "q": "Babbage is known as:",
     "qAr": "باباج معروف بـ:",
     "opts": [
      "the Father of Computers",
      "the inventor of IBM",
      "the first programmer",
      "the father of binary code"
     ],
     "optsAr": [
      "أبو الكمبيوتر",
      "مخترع IBM",
      "أول مبرمج",
      "أبو الكود الثنائي"
     ],
     "a": 0,
     "why": "His title in the lecture.",
     "whyAr": "لقبه في المحاضرة.",
     "sec": "babbage"
    },
    {
     "type": "mc",
     "q": "The Analytical Engine was designed to:",
     "qAr": "المحرك التحليلي كان مصمم عشان:",
     "opts": [
      "print books",
      "read a program from punched cards, store answers and print them",
      "count the census",
      "drive a ship"
     ],
     "optsAr": [
      "يطبع كتب",
      "يقرأ برنامج من كروت مثقوبة ويخزن الإجابات ويطبعها",
      "يعد التعداد",
      "يسوق سفينة"
     ],
     "a": 1,
     "why": "Those are the three abilities listed.",
     "whyAr": "دي التلات قدرات المذكورة.",
     "sec": "babbage"
    },
    {
     "type": "mc",
     "q": "Hollerith built his machine for:",
     "qAr": "هوليريث بنى آلته لـ:",
     "opts": [
      "the French tax office",
      "a U.S. Census Bureau contest",
      "Harvard University",
      "IBM"
     ],
     "optsAr": [
      "مكتب الضرايب الفرنسي",
      "مسابقة مكتب التعداد الأمريكي",
      "جامعة هارفارد",
      "IBM"
     ],
     "a": 1,
     "why": "The contest was organized by the Census Bureau.",
     "whyAr": "المسابقة نظّمها مكتب التعداد.",
     "sec": "hollerith"
    },
    {
     "type": "mc",
     "q": "With Hollerith&#39;s machine, counting the census took:",
     "qAr": "بآلة هوليريث، عد التعداد بقى بياخد:",
     "opts": [
      "seven and a half years",
      "three years",
      "one year",
      "twenty seconds"
     ],
     "optsAr": [
      "سبع سنين ونص",
      "تلات سنين",
      "سنة",
      "عشرين ثانية"
     ],
     "a": 1,
     "why": "It fell from seven and a half to three years.",
     "whyAr": "نزل من سبع سنين ونص لتلات سنين.",
     "sec": "hollerith"
    },
    {
     "type": "mc",
     "q": "Hollerith&#39;s company later became:",
     "qAr": "شركة هوليريث بعد كده بقت:",
     "opts": [
      "Microsoft",
      "IBM",
      "Intel",
      "Apple"
     ],
     "optsAr": [
      "مايكروسوفت",
      "IBM",
      "إنتل",
      "أبل"
     ],
     "a": 1,
     "why": "It became International Business Machines.",
     "whyAr": "بقت International Business Machines.",
     "sec": "hollerith"
    },
    {
     "type": "mc",
     "q": "The Mark I was built in 1944 by:",
     "qAr": "الـ Mark I اتبنى سنة ١٩٤٤ على إيد:",
     "opts": [
      "Howard Aiken",
      "John Mauchly",
      "John von Neumann",
      "Herman Hollerith"
     ],
     "optsAr": [
      "هوارد أيكن",
      "جون موشلي",
      "جون فون نيومان",
      "هيرمان هوليريث"
     ],
     "a": 0,
     "why": "Harvard Professor Howard Aiken.",
     "whyAr": "أستاذ هارفارد هوارد أيكن.",
     "sec": "mark1"
    },
    {
     "type": "mc",
     "q": "The Mark I contained:",
     "qAr": "الـ Mark I كان فيه:",
     "opts": [
      "18,000 vacuum tubes",
      "over 500 miles of wire and 750,000 parts",
      "eight gears",
      "punched cards only"
     ],
     "optsAr": [
      "١٨ ألف صمام",
      "أكتر من ٥٠٠ ميل سلك و٧٥٠ ألف جزء",
      "تمانين ترس",
      "كروت مثقوبة بس"
     ],
     "a": 1,
     "why": "Those are the Mark I figures.",
     "whyAr": "دي أرقام الـ Mark I.",
     "sec": "mark1"
    },
    {
     "type": "mc",
     "q": "The ENIAC was built in:",
     "qAr": "الـ ENIAC اتبنى في:",
     "opts": [
      "1944",
      "1946",
      "1950",
      "1951"
     ],
     "optsAr": [
      "١٩٤٤",
      "١٩٤٦",
      "١٩٥٠",
      "١٩٥١"
     ],
     "a": 1,
     "why": "1946, by Eckert and Mauchly.",
     "whyAr": "١٩٤٦، على إيد إيكرت وموشلي.",
     "sec": "eniac"
    },
    {
     "type": "mc",
     "q": "ENIAC was how much faster than the Mark I?",
     "qAr": "الـ ENIAC كان أسرع من الـ Mark I بكام مرة؟",
     "opts": [
      "10 times",
      "100 times",
      "1000 times",
      "10000 times"
     ],
     "optsAr": [
      "١٠ مرات",
      "١٠٠ مرة",
      "١٠٠٠ مرة",
      "١٠٠٠٠ مرة"
     ],
     "a": 2,
     "why": "1000 times faster.",
     "whyAr": "أسرع بألف مرة.",
     "sec": "eniac"
    },
    {
     "type": "mc",
     "q": "ENIAC&#39;s first job was:",
     "qAr": "أول شغل للـ ENIAC كان:",
     "opts": [
      "counting the census",
      "calculating the feasibility of the hydrogen bomb design",
      "printing tables",
      "sorting punched cards"
     ],
     "optsAr": [
      "عد التعداد",
      "حساب جدوى تصميم القنبلة الهيدروجينية",
      "طباعة جداول",
      "ترتيب كروت مثقوبة"
     ],
     "a": 1,
     "why": "It was built during the war for that calculation.",
     "whyAr": "اتبنى في الحرب للحساب ده.",
     "sec": "eniac"
    },
    {
     "type": "mc",
     "q": "John von Neumann began the practice of:",
     "qAr": "جون فون نيومان بدأ عادة:",
     "opts": [
      "printing tables",
      "storing data and instructions in binary code",
      "using vacuum tubes",
      "punching cards"
     ],
     "optsAr": [
      "طباعة الجداول",
      "تخزين البيانات والتعليمات بالكود الثنائي",
      "استخدام الصمامات",
      "تثقيب الكروت"
     ],
     "a": 1,
     "why": "Binary storage plus memory for programs.",
     "whyAr": "تخزين ثنائي مع ذاكرة للبرامج.",
     "sec": "edvac"
    },
    {
     "type": "mc",
     "q": "The EDVAC was built in:",
     "qAr": "الـ EDVAC اتبنى في:",
     "opts": [
      "1944",
      "1946",
      "1950",
      "1951"
     ],
     "optsAr": [
      "١٩٤٤",
      "١٩٤٦",
      "١٩٥٠",
      "١٩٥١"
     ],
     "a": 2,
     "why": "1950, using binary code.",
     "whyAr": "١٩٥٠، بالكود الثنائي.",
     "sec": "edvac"
    },
    {
     "type": "mc",
     "q": "The main advantage of storing programs was:",
     "qAr": "أهم ميزة لتخزين البرامج كانت:",
     "opts": [
      "smaller machines",
      "no rewiring for a different task",
      "cheaper cards",
      "faster printing"
     ],
     "optsAr": [
      "أجهزة أصغر",
      "مفيش إعادة توصيل لمهمة مختلفة",
      "كروت أرخص",
      "طباعة أسرع"
     ],
     "a": 1,
     "why": "Before it, computers had to be rewired per task.",
     "whyAr": "قبله، الأجهزة كانت بتتعاد توصيلها لكل مهمة.",
     "sec": "edvac"
    }
   ]
  },
  {
   "n": 2,
   "id": "l2",
   "title": "دودة ILOVEYOU",
   "en": "The ILOVEYOU Worm",
   "kicker": "English · Lecture 2",
   "h1": "دودة ILOVEYOU: إزاي فيروس واحد شلّ العالم",
   "sub": "أهداف الدرس، والمصطلحات (malware وVBScript وsocial engineering وBarok trojan)، وأسئلة قبل القراءة، ووصف الدودة، وليه نجحت، وانتشارها، وتأثيرها العالمي، ومؤلفوها، ومين صلّحها، وتركيبها، والتبعات القانونية، وأسئلة الفهم.",
   "sections": [
    {
     "id": "objectives",
     "title": "أهداف الدرس والقراءة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Learning objectives and the reading <span class=\"g\">أهداف الدرس والقراءة</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.1</span>\n  <span class=\"lead\">تلات أهداف وثلاث مجالات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The objectives are to understand why the ILOVEYOU worm was so successful, to understand the architecture of the ILOVEYOU worm as a basic script virus, and to recognize how big an effect a single virus can have on global IT. The sub-areas covered are the computer virus, the computer worm, and popular worms and viruses.</p>\n  </div>\n  <div class=\"ar\">الأهداف إنك تفهم ليه فيروس ILOVEYOU كان ناجح لهذه الدرجة، وتفهم تركيب الفيروس كفيروس سكربت أساسي، وتدرك حجم تأثير فيروس واحد على تكنولوجيا المعلومات في العالم. والمجالات المغطاة هي فيروس الكمبيوتر، ودودة الكمبيوتر، والديدان والفيروسات المشهورة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The summary says the article gives the creation and history of the worm: a basic description and the features that made it effective, then how it spread and its worldwide effect, then the author and the man who wrote the software that repaired the damage, then how the worm affects computers, and it ends with the legal measures against the author.</p>\n  </div>\n  <div class=\"ar\">الملخص بيقول إن المقال بيدي إنشاء الدودة وتاريخها: وصف أساسي والخصائص اللي خلّتها فعّالة، وبعدها إزاي انتشرت وتأثيرها العالمي، وبعدها المؤلف والراجل اللي كتب البرنامج اللي صلّح الضرر، وبعدها إزاي الدودة بتأثر على الأجهزة، وبينتهي بالإجراءات القانونية ضد المؤلف.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Objective 1</td><td class=\"mono\">why it was so successful</td></tr>\n    <tr><td class=\"mono\">Objective 2</td><td class=\"mono\">its architecture as a basic script virus</td></tr>\n    <tr><td class=\"mono\">Objective 3</td><td class=\"mono\">how big an effect one virus can have on global IT</td></tr>\n    <tr><td class=\"mono\">Sub-areas</td><td class=\"mono\">computer virus, computer worm, popular worms and viruses</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "keywords",
     "title": "المصطلحات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Keywords <span class=\"g\">المصطلحات</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.2</span>\n  <span class=\"lead\">أربع كلمات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The four keywords are malware, VBScript, social engineering and the Barok trojan. Malware is software designed to infiltrate or damage a computer system without the owner&#39;s informed consent. VBScript is Visual Basic Scripting Edition, an Active Scripting technology used in Windows to implement component-based scripting support, a language developed by Microsoft. Social engineering is the practice of obtaining confidential information by manipulating users. The Barok trojan is a trojan horse that gathers information such as user name, IP address and passwords, and attempts to send it to the creator of the virus.</p>\n  </div>\n  <div class=\"ar\">المصطلحات الأربعة هي malware و VBScript و social engineering و Barok trojan. الـ malware برمجيات مصممة تتسلل لنظام حاسوب أو تضرره من غير موافقة صاحبها الواعية. والـ VBScript هو Visual Basic Scripting Edition، تقنية Active Scripting مستخدمة في ويندوز لتطبيق دعم سكربت قايم على المكونات، ولغة طوّرتها مايكروسوفت. والـ social engineering هو الحصول على معلومات سرية بالتلاعب بالمستخدمين. والـ Barok trojan حصان طروادة بيجمع معلومات زي اسم المستخدم وعنوان IP وكلمات السر وبيحاول يبعتها لمنشئ الفيروس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Keyword</th><th>Meaning</th></tr>\n    <tr><td>malware</td><td class=\"mono\">software that infiltrates or damages a system without informed consent</td></tr>\n    <tr><td>VBScript</td><td class=\"mono\">Visual Basic Scripting Edition, by Microsoft, used in Windows</td></tr>\n    <tr><td>social engineering</td><td class=\"mono\">obtaining confidential information by manipulating users</td></tr>\n    <tr><td>Barok trojan</td><td class=\"mono\">gathers user name, IP address and passwords, sends them to the creator</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two named people in the reading are tied to two different things: the worm itself is believed to have been written by Michael Buen, and the Barok trojan by Onel de Guzman. Keep the trojan and the worm apart.</p>\n  </div>\n  <div class=\"ar\">الاتنين المذكورين في النص مرتبطين بحاجتين مختلفتين: الدودة نفسها يُعتقد إن مايكل بوين كتبها، والـ Barok trojan كتبه أونيل دي جوزمان. خلّي الطروادة والدودة منفصلين.</div>\n</div>"
    },
    {
     "id": "prereading",
     "title": "أسئلة قبل القراءة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Pre-reading questions <span class=\"g\">أسئلة قبل القراءة</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.3</span>\n  <span class=\"lead\">تلات أسئلة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The text opens with three questions: what attacks have you heard about, have you ever had a virus or worm in your mail, and name a few of the most famous viruses. The article answers the third one by describing the most damaging worm ever, and it answers the second by showing exactly what a worm in the mail looks like.</p>\n  </div>\n  <div class=\"ar\">النص بيفتح بتلات أسئلة: إيه الهجمات اللي سمعت عنها، وهل حصل إن كان فيه فيروس أو دودة في بريدك، واذكر شوية من أشهر الفيروسات. والمقال بيجاوب التالت بوصف أكتر دودة ضررًا في التاريخ، وبيجاوب التاني بإنه بيوضّح شكل الدودة في البريد بالظبط.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Question</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">what attacks have you heard about</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">have you ever had a virus or worm in your mail</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">name a few of the most famous viruses</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "description",
     "title": "الدودة كانت إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>What it was <span class=\"g\">الدودة كانت إيه</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.4</span>\n  <span class=\"lead\">اسمها وشكل الرسالة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The ILOVEYOU worm, also known as VBS/Loveletter and Love Bug worm, is a computer worm written in VBScript. The worm, first discovered in Hong Kong, arrived in e-mail boxes on May 4, 2000, with the simple subject ILOVEYOU and an attachment LOVE-LETTER-FOR-YOU.TXT.vbs.</p>\n  </div>\n  <div class=\"ar\">دودة ILOVEYOU، والمعروفة كمان بـ VBS/Loveletter و Love Bug، دودة كمبيوتر مكتوبة بالـ VBScript. والدودة، اللي اتكشفت أول مرة في هونج كونج، وصلت لصناديق البريد في ٤ مايو ٢٠٠٠، بموضوع بسيط هو ILOVEYOU ومرفق LOVE-LETTER-FOR-YOU.TXT.vbs.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>Aliases</td><td class=\"mono\">VBS/Loveletter, Love Bug worm</td></tr>\n    <tr><td>Language</td><td class=\"mono\">VBScript</td></tr>\n    <tr><td>First discovered</td><td class=\"mono\">Hong Kong</td></tr>\n    <tr><td>Date</td><td class=\"mono\">May 4, 2000</td></tr>\n    <tr><td>Subject</td><td class=\"mono\">ILOVEYOU</td></tr>\n    <tr><td>Attachment</td><td class=\"mono\">LOVE-LETTER-FOR-YOU.TXT.vbs</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The double extension is the trick: the file looks like a text file because of .TXT, but the last extension .vbs is what Windows runs.</p>\n  </div>\n  <div class=\"ar\">الامتداد المزدوج هو الخدعة: الملف بيبان كملف نصي بسبب .TXT، لكن الامتداد الأخير .vbs هو اللي ويندوز بيشغّله.</div>\n</div>"
    },
    {
     "id": "effective",
     "title": "ليه نجحت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Why it worked <span class=\"g\">ليه نجحت</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.5</span>\n  <span class=\"lead\">حاجتين خلوها فعّالة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two aspects of the worm made it effective. It relied on social engineering to entice users to open the e-mail and ensure its continued propagation. And it employed a mechanism, VBScripts, that, while not entirely novel, had not been exploited to such a degree previously to direct attention to their potential, reducing the layers of protection that would have to be navigated for success.</p>\n  </div>\n  <div class=\"ar\">فيه حاجتين خلّوا الدودة فعّالة. إنها اعتمدت على الهندسة الاجتماعية عشان تغري المستخدمين يفتحوا الإيميل وتضمن استمرار انتشارها. وإنها استخدمت آلية، وهي الـ VBScripts، ورغم إنها مش جديدة تمامًا، إلا إنها مكنتش مستغلة بالقدر ده قبل كده عشان تلفت النظر لإمكاناتها، وده قلّل طبقات الحماية اللي كان لازم تتعدى عشان تنجح.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Aspect 1</td><td class=\"mono\">social engineering: entice users to open the e-mail</td></tr>\n    <tr><td>Aspect 2</td><td class=\"mono\">VBScripts: not new, but never exploited to this degree</td></tr>\n    <tr><td>Result</td><td class=\"mono\">fewer layers of protection to pass</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "spread",
     "title": "إزاي انتشرت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>How it spread <span class=\"g\">إزاي انتشرت</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.6</span>\n  <span class=\"lead\">غربًا مع بداية الشغل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Its massive spread moved westward as workers arrived at their offices and encountered messages generated by people from the East. Because the virus used mailing lists as its source of targets, the messages often appeared to come from an acquaintance and so might be considered safe, providing further incentive to open them. All it took was a few users at each site to access the VBS attachment to generate the thousands and thousands of e-mails that would cripple e-mail systems under their weight, not to mention overwrite thousands of files on workstations and accessible servers.</p>\n  </div>\n  <div class=\"ar\">انتشارها الضخم اتحرك غربًا مع وصول الموظفين لمكاتبهم ولقاء رسايل مولّدة من ناس من الشرق. وبما إن الفيروس استخدم قوايم البريد كمصدر للأهداف، الرسايل كانت كتير بتبان جاية من شخص يعرفه، فبتتحسب آمنة، وده زوّد الدافع لفتحها. وكان كفاية كام مستخدم في كل موقع يفتحوا مرفق الـ VBS عشان يتولّد آلاف وآلاف الإيميلات اللي بتشل أنظمة البريد تحت وزنها، ناهيك عن إنها تمسح آلاف الملفات على الأجهزة والسيرفرات المتاحة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Direction</td><td class=\"mono\">westward, following the working day</td></tr>\n    <tr><td>Targets</td><td class=\"mono\">mailing lists, so messages looked like they came from an acquaintance</td></tr>\n    <tr><td>Tipping point</td><td class=\"mono\">a few users per site opening the VBS attachment</td></tr>\n    <tr><td>Result</td><td class=\"mono\">thousands of e-mails that crippled mail systems</td></tr>\n    <tr><td>And</td><td class=\"mono\">overwrote thousands of files on workstations and servers</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "effects",
     "title": "التأثير في العالم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The worldwide effect <span class=\"g\">التأثير في العالم</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.7</span>\n  <span class=\"lead\">يوم واحد، ١٠٪، ٥.٥ مليار.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It began in the Philippines on May 4, 2000, and spread across the world in one day, travelling from Hong Kong to Europe to the United States, infecting 10 percent of all computers connected to the Internet and causing about 5.5 billion dollars in damage. Most of the damage was the labor of getting rid of the virus. The Pentagon, the CIA and the British Parliament had to shut down their e-mail systems to get rid of the worm, as did most large corporations.</p>\n  </div>\n  <div class=\"ar\">بدأت في الفلبين في ٤ مايو ٢٠٠٠، وانتشرت في العالم في يوم واحد، من هونج كونج لأوروبا لأمريكا، وأصابت ١٠ في المية من كل الأجهزة المتصلة بالإنترنت، وسبّبت حوالي ٥.٥ مليار دولار خساير. وأغلب «الضرر» كان شغل التخلص من الفيروس. والبنتاجون والـ CIA والبرلمان البريطاني اضطروا يقفلوا أنظمة البريد بتاعتهم عشان يتخلصوا من الدودة، وكذلك أغلب الشركات الكبيرة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This particular malware caused widespread outrage, making it the most damaging worm ever. The worm overwrote important files, as well as music, multimedia and more, with a copy of itself, and it sent the worm to everyone on a user&#39;s contact list. It only affected computers running the Microsoft Windows operating system: while any computer accessing e-mail could receive an ILOVEYOU e-mail, only Microsoft Windows systems would be infected.</p>\n  </div>\n  <div class=\"ar\">البرمجية الخبيثة دي أثارت غضب واسع، وخلّتها أكتر دودة ضررًا في التاريخ. والدودة كتبت فوق ملفات مهمة، وكمان موسيقى وملتيميديا وغيرها، بنسخة من نفسها، وبعتت نفسها لكل واحد في قايمة جهات الاتصال بتاعة المستخدم. وكانت بتأثر بس على الأجهزة اللي بتشغّل نظام مايكروسوفت ويندوز: أي جهاز بيوصل البريد ممكن يستقبل إيميل ILOVEYOU، لكن أنظمة ويندوز بس هي اللي بتتصاب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>Started</td><td class=\"mono\">the Philippines, May 4, 2000</td></tr>\n    <tr><td>Spread in</td><td class=\"mono\">one day: Hong Kong, Europe, United States</td></tr>\n    <tr><td>Infected</td><td class=\"mono\">10% of computers connected to the Internet</td></tr>\n    <tr><td>Damage</td><td class=\"mono\">about $5.5 billion, mostly the labour of removal</td></tr>\n    <tr><td>Shut down e-mail</td><td class=\"mono\">the Pentagon, the CIA, the British Parliament, most large corporations</td></tr>\n    <tr><td>Title</td><td class=\"mono\">the most damaging worm ever</td></tr>\n    <tr><td>Platform</td><td class=\"mono\">Microsoft Windows only</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "authors",
     "title": "مين كتبها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Who wrote it <span class=\"g\">مين كتبها</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.8</span>\n  <span class=\"lead\">طالب ومحاولة Graduation.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The ILOVEYOU worm is believed to have been written by Michael Buen. The Barok trojan horse used by the worm is believed to have been written by Onel de Guzman, a Filipino student of AMA Computer University in Makati, Philippines. An international manhunt for the perpetrator finally led to a young programming student. On May 11, one week after the virus spread, he held a news conference and said that he did not mean to cause so much harm.</p>\n  </div>\n  <div class=\"ar\">يُعتقد إن دودة ILOVEYOU كتبها مايكل بوين. وحصان طروادة Barok اللي استخدمته الدودة يُعتقد إن أونيل دي جوزمان كتبه، وهو طالب فلبيني في جامعة AMA للكمبيوتر في ماكاتي بالفلبين. ومطاردة دولية للجاني وصلت في الآخر لطالب برمجة شاب. وفي ١١ مايو، بعد أسبوع من انتشار الفيروس، عمل مؤتمر صحفي وقال إنه ماكانش يقصد يسبب ضرر بالحجم ده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>He was unable to graduate because the university rejected his thesis on the basis of its illegality. Helped by a group of friends called the Grammersoft Group, he distributed his virus the day before the school held their graduation ceremony.</p>\n  </div>\n  <div class=\"ar\">وماتقدرش يتخرج لأن الجامعة رفضت رسالته على أساس إنها غير قانونية. وبمساعدة مجموعة أصحاب اسمها Grammersoft Group، وزّع فيروسه في اليوم اللي قبل حفل التخرج.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Worm author</td><td class=\"mono\">Michael Buen (believed)</td></tr>\n    <tr><td>Trojan author</td><td class=\"mono\">Onel de Guzman</td></tr>\n    <tr><td>Who he was</td><td class=\"mono\">Filipino student, AMA Computer University, Makati</td></tr>\n    <tr><td>Manhunt</td><td class=\"mono\">international, ended with a young programming student</td></tr>\n    <tr><td>May 11</td><td class=\"mono\">news conference: did not mean to cause so much harm</td></tr>\n    <tr><td>Why no degree</td><td class=\"mono\">his thesis was rejected as illegal</td></tr>\n    <tr><td>Distributed</td><td class=\"mono\">the day before graduation, with the Grammersoft Group</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "detection",
     "title": "مين صلّحها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Who fixed it <span class=\"g\">مين صلّحها</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.9</span>\n  <span class=\"lead\">٢٤ ساعة بس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Narinnat Suksawat, a 25-year-old Thai software engineer, was the first person to write software that repaired the damage caused by the worm, releasing it to the public on May 5, 2000, 24 hours after the worm had spread. Rational Killer, the program he created, removed virus files and restored the previously removed system files so they again functioned normally.</p>\n  </div>\n  <div class=\"ar\">نارينات سوكساوات، مهندس برمجيات تايلاندي عمره ٢٥ سنة، كان أول واحد يكتب برنامج يصلّح الضرر اللي سببته الدودة، وأصدره للجمهور في ٥ مايو ٢٠٠٠، ٢٤ ساعة بعد انتشار الدودة. والبرنامج اللي عمله، Rational Killer، شال ملفات الفيروس ورجّع ملفات النظام اللي اتشالت عشان تشتغل طبيعي تاني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two months later Narinnat was offered a senior consultant job at Sun Microsystems and worked there for two years. He resigned to start his own business, and today he owns a software company named Moscii Systems, a system management software company in Thailand.</p>\n  </div>\n  <div class=\"ar\">وبعد شهرين اتعرض عليه شغل مستشار أول في Sun Microsystems واشتغل فيها سنتين. واستقال عشان يبدأ بيزنس خاص بيه، والنهاردة بيملك شركة برمجيات اسمها Moscii Systems، شركة برمجيات إدارة أنظمة في تايلاندا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Who</td><td class=\"mono\">Narinnat Suksawat, 25, Thai software engineer</td></tr>\n    <tr><td>What</td><td class=\"mono\">the first software that repaired the damage</td></tr>\n    <tr><td>When</td><td class=\"mono\">May 5, 2000, 24 hours after the worm</td></tr>\n    <tr><td>Program</td><td class=\"mono\">Rational Killer: removed virus files, restored system files</td></tr>\n    <tr><td>Then</td><td class=\"mono\">senior consultant at Sun Microsystems for two years</td></tr>\n    <tr><td>Today</td><td class=\"mono\">owns Moscii Systems, Thailand</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "architecture",
     "title": "الدودة بتشتغل إزاي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>How the worm works <span class=\"g\">الدودة بتشتغل إزاي</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.10</span>\n  <span class=\"lead\">ريدجستري وامتدادات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The worm is written using Microsoft Visual Basic Scripting, VBS, and requires that the end-user run the script in order to deliver its payload. It adds a set of registry keys to the Windows registry that allow the malware to start up at every boot. The worm then searches all drives connected to the infected computer and replaces files with the extensions JPG, JPEG, VBS, VBE, JS, JSE, CSS, WSH, SCT, DOC and HTA with copies of itself, while appending a .VBS extension to the file name.</p>\n  </div>\n  <div class=\"ar\">الدودة مكتوبة بـ Microsoft Visual Basic Scripting، VBS، وبتطلب إن المستخدم يشغّل السكربت عشان توصّل شحنتها. وبتضيف مجموعة مفاتيح في ريدجستري ويندوز تخلي البرمجية تبدأ مع كل تشغيل. وبعدها بتفتش كل الأقراص المتصلة بالجهاز المصاب وبتستبدل الملفات اللي امتداداتها JPG و JPEG و VBS و VBE و JS و JSE و CSS و WSH و SCT و DOC و HTA بنسخ من نفسها، وبتضيف امتداد .VBS لاسم الملف.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The malware also locates MP3 and MP2 files and, when found, makes the files hidden, copies itself with the same file name and appends .VBS. The worm propagates by sending out copies of itself to all entries in the Microsoft Outlook address book. It also has an additional component that downloads and executes an infected program called variously WIN-BUGSFIX.EXE or Microsoftv25.exe, a password-stealing program which e-mails cached passwords.</p>\n  </div>\n  <div class=\"ar\">والبرمجية كمان بتلاقي ملفات MP3 و MP2، ولما تلاقيها بتخفيها وبتنسخ نفسها بنفس اسم الملف وبتضيف .VBS. والدودة بتنتشر بإنها تبعت نسخ من نفسها لكل المدخلات في دفتر عناوين مايكروسوفت أوتلوك. وفيها كمان مكوّن إضافي بينزّل ويشغّل برنامج مصاب اسمه WIN-BUGSFIX.EXE أو Microsoftv25.exe، وهو برنامج بيسرق كلمات السر ويبعت كلمات السر المخزنة بالإيميل.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Language</td><td class=\"mono\">Microsoft Visual Basic Scripting (VBS)</td></tr>\n    <tr><td>Needs</td><td class=\"mono\">the end-user to run the script</td></tr>\n    <tr><td>Registry</td><td class=\"mono\">keys added so it starts at every boot</td></tr>\n    <tr><td>Replaces</td><td class=\"mono\">JPG, JPEG, VBS, VBE, JS, JSE, CSS, WSH, SCT, DOC, HTA</td></tr>\n    <tr><td>MP3 and MP2</td><td class=\"mono\">hidden, replaced by a copy with .VBS</td></tr>\n    <tr><td>Propagation</td><td class=\"mono\">all entries in the Outlook address book</td></tr>\n    <tr><td>Payload</td><td class=\"mono\">WIN-BUGSFIX.EXE or Microsoftv25.exe, steals cached passwords</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "legal",
     "title": "التبعات القانونية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>The legal aftermath <span class=\"g\">التبعات القانونية</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.11</span>\n  <span class=\"lead\">مفيش قانون، فاتعمل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>As there were no laws against virus-writing at the time, on August 21, 2000 the prosecutors dropped all charges against Onel A. de Guzman in a resolution signed by Jovencito Zuno. The original charges dealt with the illegal use of passwords for credit card and bank transactions. The Philippines E-Commerce Law, Republic Act No. 8792, passed on June 14, 2000, laid out penalties for cybercrime: those who spread computer viruses or otherwise engage in cybercrime, including copyright infringement and software cracking, can be fined a minimum of 100,000 pesos, about 2,000 dollars, and a maximum commensurate with the damage caused, and imprisoned for six months to three years.</p>\n  </div>\n  <div class=\"ar\">بما إنه ماكانش فيه قوانين ضد كتابة الفيروسات وقتها، في ٢١ أغسطس ٢٠٠٠ النيابة أسقطت كل التهم عن أونيل دي جوزمان بقرار موقّع من جوفينسيتو زونو. والتهم الأصلية كانت عن الاستخدام غير القانوني لكلمات السر في معاملات الكروت والبنوك. وقانون التجارة الإلكترونية الفلبيني، Republic Act No. 8792، اللي صدر في ١٤ يونيو ٢٠٠٠، حدد عقوبات للجرائم الإلكترونية: اللي ينشروا فيروسات أو يعملوا جرائم إلكترونية، بما فيها انتهاك حقوق النشر وكسر البرمجيات، بيتغرّموا بحد أدنى ١٠٠ ألف بيزو، حوالي ٢٠٠٠ دولار، وحد أقصى مناسب للضرر، وبيتحبسوا من ست شهور لتلات سنين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Aug 21, 2000</td><td class=\"mono\">all charges dropped against Onel de Guzman</td></tr>\n    <tr><td>Signed by</td><td class=\"mono\">Jovencito Zuno</td></tr>\n    <tr><td>Original charges</td><td class=\"mono\">illegal use of passwords for card and bank transactions</td></tr>\n    <tr><td>Why dropped</td><td class=\"mono\">no laws against virus writing at the time</td></tr>\n    <tr><td>New law</td><td class=\"mono\">E-Commerce Law, Republic Act No. 8792, June 14, 2000</td></tr>\n    <tr><td>Minimum fine</td><td class=\"mono\">100,000 pesos, about $2,000</td></tr>\n    <tr><td>Maximum fine</td><td class=\"mono\">commensurate with the damage</td></tr>\n    <tr><td>Prison</td><td class=\"mono\">six months to three years</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "exercises",
     "title": "أسئلة الفهم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Comprehension exercises <span class=\"g\">أسئلة الفهم</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.12</span>\n  <span class=\"lead\">الخمسة بإجاباتهم.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question</th><th>Answer</th></tr>\n    <tr><td>What kind of attachment was in the worm?</td><td class=\"mono\">LOVE-LETTER-FOR-YOU.TXT.vbs</td></tr>\n    <tr><td>In what language was it written?</td><td class=\"mono\">VBScript, Microsoft Visual Basic Scripting</td></tr>\n    <tr><td>When was it detected?</td><td class=\"mono\">first discovered in Hong Kong, arrived May 4, 2000</td></tr>\n    <tr><td>Who created the Barok trojan?</td><td class=\"mono\">Onel de Guzman, AMA Computer University, Makati</td></tr>\n    <tr><td>What did the Pentagon do?</td><td class=\"mono\">shut down its e-mail system to get rid of the worm</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The discussion topics at the end ask why the virus was so dangerous, why it attacked only Windows, what legal consequences the authors of viruses should face, and what each user can do to protect a computer against worms.</p>\n  </div>\n  <div class=\"ar\">موضوعات النقاش في الآخر بتسأل ليه الفيروس كان خطير لهذه الدرجة، وليه هجم على ويندوز بس، وإيه التبعات القانونية اللي لازم يتحملها مؤلفو الفيروسات، وكل مستخدم يعمل إيه يحمي بيه جهازه من الديدان.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: the article ILOVEYOU Worm, in English for Computer Science, Dr Heba Kandil, 2026-2027.</p>\n  </div>\n  <div class=\"ar\">المصدر: مقال ILOVEYOU Worm في كتاب الإنجليزية لعلوم الحاسب للدكتورة هبة قنديل ٢٠٢٦-٢٠٢٧.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The ILOVEYOU worm was written in:",
     "qAr": "دودة ILOVEYOU اتكتبت بـ:",
     "opts": [
      "C++",
      "VBScript",
      "Python",
      "Java"
     ],
     "optsAr": [
      "C++",
      "VBScript",
      "Python",
      "Java"
     ],
     "a": 1,
     "why": "Microsoft Visual Basic Scripting.",
     "whyAr": "Microsoft Visual Basic Scripting.",
     "sec": "description"
    },
    {
     "type": "mc",
     "q": "The worm arrived in e-mail boxes on:",
     "qAr": "الدودة وصلت لصناديق البريد في:",
     "opts": [
      "May 4, 2000",
      "June 14, 2000",
      "August 21, 2000",
      "May 11, 2000"
     ],
     "optsAr": [
      "٤ مايو ٢٠٠٠",
      "١٤ يونيو ٢٠٠٠",
      "٢١ أغسطس ٢٠٠٠",
      "١١ مايو ٢٠٠٠"
     ],
     "a": 0,
     "why": "May 4, 2000.",
     "whyAr": "٤ مايو ٢٠٠٠.",
     "sec": "description"
    },
    {
     "type": "mc",
     "q": "The attachment was named:",
     "qAr": "المرفق اسمه:",
     "opts": [
      "ILOVEYOU.txt",
      "LOVE-LETTER-FOR-YOU.TXT.vbs",
      "LOVE.exe",
      "LOVE-LETTER.doc"
     ],
     "optsAr": [
      "ILOVEYOU.txt",
      "LOVE-LETTER-FOR-YOU.TXT.vbs",
      "LOVE.exe",
      "LOVE-LETTER.doc"
     ],
     "a": 1,
     "why": "A double extension: .TXT then .vbs.",
     "whyAr": "امتداد مزدوج: .TXT وبعده .vbs.",
     "sec": "description"
    },
    {
     "type": "mc",
     "q": "The worm was first discovered in:",
     "qAr": "الدودة اتكشفت أول مرة في:",
     "opts": [
      "the Philippines",
      "Hong Kong",
      "Europe",
      "the United States"
     ],
     "optsAr": [
      "الفلبين",
      "هونج كونج",
      "أوروبا",
      "أمريكا"
     ],
     "a": 1,
     "why": "First discovered in Hong Kong.",
     "whyAr": "اتكشفت في هونج كونج.",
     "sec": "description"
    },
    {
     "type": "mc",
     "q": "Which two aspects made the worm effective?",
     "qAr": "أنهي حاجتين خلّوا الدودة فعّالة؟",
     "opts": [
      "social engineering and VBScripts",
      "encryption and firewalls",
      "spam and ads",
      "hardware and software"
     ],
     "optsAr": [
      "الهندسة الاجتماعية والـ VBScripts",
      "التشفير والجدران النارية",
      "السبام والإعلانات",
      "الهاردوير والبرمجيات"
     ],
     "a": 0,
     "why": "Both are named in the slide.",
     "whyAr": "الاتنين مذكورين في السلايد.",
     "sec": "effective"
    },
    {
     "type": "mc",
     "q": "Social engineering is:",
     "qAr": "الهندسة الاجتماعية هي:",
     "opts": [
      "obtaining confidential information by manipulating users",
      "writing code",
      "building networks",
      "testing software"
     ],
     "optsAr": [
      "الحصول على معلومات سرية بالتلاعب بالمستخدمين",
      "كتابة كود",
      "بناء شبكات",
      "اختبار البرمجيات"
     ],
     "a": 0,
     "why": "The keyword definition.",
     "whyAr": "تعريف المصطلح.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "The Barok trojan gathers:",
     "qAr": "طروادة Barok بتجمع:",
     "opts": [
      "user name, IP address and passwords",
      "photos",
      "music",
      "documents only"
     ],
     "optsAr": [
      "اسم المستخدم وعنوان IP وكلمات السر",
      "صور",
      "موسيقى",
      "مستندات بس"
     ],
     "a": 0,
     "why": "And sends them to the creator.",
     "whyAr": "وبتبعتهم لمنشئ الفيروس.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "The Barok trojan is believed to have been written by:",
     "qAr": "طروادة Barok يُعتقد إن كاتبها:",
     "opts": [
      "Michael Buen",
      "Onel de Guzman",
      "Narinnat Suksawat",
      "Jovencito Zuno"
     ],
     "optsAr": [
      "مايكل بوين",
      "أونيل دي جوزمان",
      "نارينات سوكساوات",
      "جوفينسيتو زونو"
     ],
     "a": 1,
     "why": "De Guzman wrote the trojan; Buen the worm.",
     "whyAr": "دي جوزمان كتب الطروادة وبوين الدودة.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "The worm spread westward because:",
     "qAr": "الدودة انتشرت غربًا لأن:",
     "opts": [
      "workers arrived at their offices and found messages from the East",
      "the internet is faster in the west",
      "the author lived in Europe",
      "Windows was new"
     ],
     "optsAr": [
      "الموظفين وصلوا مكاتبهم ولاقوا رسايل من الشرق",
      "الإنترنت أسرع في الغرب",
      "المؤلف كان عايش في أوروبا",
      "ويندوز كان جديد"
     ],
     "a": 0,
     "why": "The working day moved west.",
     "whyAr": "يوم الشغل اتحرك غربًا.",
     "sec": "spread"
    },
    {
     "type": "mc",
     "q": "Messages looked safe because they came from:",
     "qAr": "الرسايل كانت بتبان آمنة لأنها جاية من:",
     "opts": [
      "the government",
      "mailing lists, so they seemed to come from an acquaintance",
      "Microsoft",
      "a bank"
     ],
     "optsAr": [
      "الحكومة",
      "قوايم بريد، فبتبان من شخص يعرفه",
      "مايكروسوفت",
      "بنك"
     ],
     "a": 1,
     "why": "Mailing lists were the source of targets.",
     "whyAr": "قوايم البريد كانت مصدر الأهداف.",
     "sec": "spread"
    },
    {
     "type": "mc",
     "q": "How many computers connected to the Internet were infected?",
     "qAr": "كام في المية من الأجهزة المتصلة بالإنترنت اتصابت؟",
     "opts": [
      "1 percent",
      "5 percent",
      "10 percent",
      "50 percent"
     ],
     "optsAr": [
      "١٪",
      "٥٪",
      "١٠٪",
      "٥٠٪"
     ],
     "a": 2,
     "why": "10 percent.",
     "whyAr": "١٠ في المية.",
     "sec": "effects"
    },
    {
     "type": "mc",
     "q": "The damage caused by the worm was about:",
     "qAr": "الخساير اللي سببتها الدودة كانت حوالي:",
     "opts": [
      "$5.5 million",
      "$5.5 billion",
      "$55 million",
      "$550 million"
     ],
     "optsAr": [
      "٥.٥ مليون دولار",
      "٥.٥ مليار دولار",
      "٥٥ مليون دولار",
      "٥٥٠ مليون دولار"
     ],
     "a": 1,
     "why": "About 5.5 billion dollars.",
     "whyAr": "حوالي ٥.٥ مليار دولار.",
     "sec": "effects"
    },
    {
     "type": "mc",
     "q": "Most of the damage was:",
     "qAr": "أغلب الضرر كان:",
     "opts": [
      "lost hardware",
      "the labor of getting rid of the virus",
      "stolen money",
      "new software"
     ],
     "optsAr": [
      "هاردوير تالف",
      "شغل التخلص من الفيروس",
      "فلوس مسروقة",
      "برمجيات جديدة"
     ],
     "a": 1,
     "why": "Labour, not stolen money.",
     "whyAr": "شغل، مش فلوس مسروقة.",
     "sec": "effects"
    },
    {
     "type": "mc",
     "q": "Which organisations shut down their e-mail systems?",
     "qAr": "أنهي جهات قفلت أنظمة البريد بتاعتها؟",
     "opts": [
      "the Pentagon, the CIA and the British Parliament",
      "schools",
      "hospitals only",
      "banks only"
     ],
     "optsAr": [
      "البنتاجون والـ CIA والبرلمان البريطاني",
      "المدارس",
      "المستشفيات بس",
      "البنوك بس"
     ],
     "a": 0,
     "why": "Along with most large corporations.",
     "whyAr": "مع أغلب الشركات الكبيرة.",
     "sec": "effects"
    },
    {
     "type": "mc",
     "q": "The worm infected only computers running:",
     "qAr": "الدودة أصابت بس الأجهزة اللي بتشغّل:",
     "opts": [
      "Linux",
      "macOS",
      "Microsoft Windows",
      "Android"
     ],
     "optsAr": [
      "لينكس",
      "ماك",
      "مايكروسوفت ويندوز",
      "أندرويد"
     ],
     "a": 2,
     "why": "Only Windows systems were infected.",
     "whyAr": "أنظمة ويندوز بس هي اللي بتتصاب.",
     "sec": "effects"
    },
    {
     "type": "mc",
     "q": "The worm is believed to have been written by:",
     "qAr": "يُعتقد إن الدودة كتبها:",
     "opts": [
      "Michael Buen",
      "Onel de Guzman",
      "Narinnat Suksawat",
      "Ali Farouk"
     ],
     "optsAr": [
      "مايكل بوين",
      "أونيل دي جوزمان",
      "نارينات سوكساوات",
      "علي فاروق"
     ],
     "a": 0,
     "why": "Buen for the worm, de Guzman for the trojan.",
     "whyAr": "بوين للدودة ودي جوزمان للطروادة.",
     "sec": "authors"
    },
    {
     "type": "mc",
     "q": "Onel de Guzman could not graduate because:",
     "qAr": "أونيل دي جوزمان ماتخرجش لأن:",
     "opts": [
      "he failed exams",
      "the university rejected his thesis as illegal",
      "he moved abroad",
      "he had no money"
     ],
     "optsAr": [
      "سقط في الامتحانات",
      "الجامعة رفضت رسالته لأنها غير قانونية",
      "سافر بره",
      "ماكانش معاه فلوس"
     ],
     "a": 1,
     "why": "The thesis was rejected on the basis of its illegality.",
     "whyAr": "الرسالة اترفضت لأنها غير قانونية.",
     "sec": "authors"
    },
    {
     "type": "mc",
     "q": "He distributed the virus:",
     "qAr": "وزّع الفيروس:",
     "opts": [
      "a year before",
      "the day before the graduation ceremony",
      "after graduation",
      "during the ceremony"
     ],
     "optsAr": [
      "سنة قبل",
      "اليوم اللي قبل حفل التخرج",
      "بعد التخرج",
      "أثناء الحفل"
     ],
     "a": 1,
     "why": "With the Grammersoft Group.",
     "whyAr": "مع مجموعة Grammersoft.",
     "sec": "authors"
    },
    {
     "type": "mc",
     "q": "Who wrote the software that repaired the damage?",
     "qAr": "مين كتب البرنامج اللي صلّح الضرر؟",
     "opts": [
      "Narinnat Suksawat",
      "Michael Buen",
      "Onel de Guzman",
      "Jovencito Zuno"
     ],
     "optsAr": [
      "نارينات سوكساوات",
      "مايكل بوين",
      "أونيل دي جوزمان",
      "جوفينسيتو زونو"
     ],
     "a": 0,
     "why": "A 25-year-old Thai software engineer.",
     "whyAr": "مهندس برمجيات تايلاندي عمره ٢٥ سنة.",
     "sec": "detection"
    },
    {
     "type": "mc",
     "q": "His program was released:",
     "qAr": "برنامجه اتصدر:",
     "opts": [
      "24 hours after the worm spread",
      "a month later",
      "the same hour",
      "a year later"
     ],
     "optsAr": [
      "٢٤ ساعة بعد انتشار الدودة",
      "بعد شهر",
      "في نفس الساعة",
      "بعد سنة"
     ],
     "a": 0,
     "why": "May 5, 2000.",
     "whyAr": "٥ مايو ٢٠٠٠.",
     "sec": "detection"
    },
    {
     "type": "mc",
     "q": "The repair program was named:",
     "qAr": "برنامج الإصلاح اسمه:",
     "opts": [
      "Rational Killer",
      "Love Killer",
      "VBS Cleaner",
      "Moscii"
     ],
     "optsAr": [
      "Rational Killer",
      "Love Killer",
      "VBS Cleaner",
      "Moscii"
     ],
     "a": 0,
     "why": "It removed virus files and restored system files.",
     "whyAr": "شال ملفات الفيروس ورجّع ملفات النظام.",
     "sec": "detection"
    },
    {
     "type": "mc",
     "q": "The worm starts at every boot because it:",
     "qAr": "الدودة بتبدأ مع كل تشغيل لأنها:",
     "opts": [
      "adds registry keys",
      "deletes the registry",
      "renames Windows",
      "installs Linux"
     ],
     "optsAr": [
      "بتضيف مفاتيح في الريدجستري",
      "بتمسح الريدجستري",
      "بتغيّر اسم ويندوز",
      "بتنزّل لينكس"
     ],
     "a": 0,
     "why": "Registry keys allow startup at every boot.",
     "whyAr": "مفاتيح الريدجستري بتخليها تبدأ مع كل تشغيل.",
     "sec": "architecture"
    },
    {
     "type": "mc",
     "q": "The worm propagates by sending copies to:",
     "qAr": "الدودة بتنتشر بإنها تبعت نسخ لـ:",
     "opts": [
      "all entries in the Outlook address book",
      "random IP addresses",
      "the author",
      "government servers"
     ],
     "optsAr": [
      "كل المدخلات في دفتر عناوين أوتلوك",
      "عناوين IP عشوائية",
      "المؤلف",
      "سيرفرات الحكومة"
     ],
     "a": 0,
     "why": "The Outlook address book.",
     "whyAr": "دفتر عناوين أوتلوك.",
     "sec": "architecture"
    },
    {
     "type": "mc",
     "q": "WIN-BUGSFIX.EXE is:",
     "qAr": "‏WIN-BUGSFIX.EXE هو:",
     "opts": [
      "an antivirus",
      "a password-stealing program",
      "a Windows update",
      "a text editor"
     ],
     "optsAr": [
      "مكافح فيروسات",
      "برنامج بيسرق كلمات السر",
      "تحديث ويندوز",
      "محرر نصوص"
     ],
     "a": 1,
     "why": "It e-mails cached passwords.",
     "whyAr": "بيبعت كلمات السر المخزنة بالإيميل.",
     "sec": "architecture"
    },
    {
     "type": "mc",
     "q": "Charges against de Guzman were dropped because:",
     "qAr": "التهم عن دي جوزمان اتسقطت لأن:",
     "opts": [
      "there were no laws against virus-writing at the time",
      "he was a minor",
      "he apologized",
      "the damage was small"
     ],
     "optsAr": [
      "ماكانش فيه قوانين ضد كتابة الفيروسات وقتها",
      "كان قاصر",
      "اعتذر",
      "الضرر كان صغير"
     ],
     "a": 0,
     "why": "Dropped on August 21, 2000.",
     "whyAr": "اتسقطت في ٢١ أغسطس ٢٠٠٠.",
     "sec": "legal"
    },
    {
     "type": "mc",
     "q": "The Philippine E-Commerce Law is:",
     "qAr": "قانون التجارة الإلكترونية الفلبيني هو:",
     "opts": [
      "Republic Act No. 8792",
      "Republic Act No. 7928",
      "Republic Act No. 2000",
      "Republic Act No. 55"
     ],
     "optsAr": [
      "Republic Act No. 8792",
      "Republic Act No. 7928",
      "Republic Act No. 2000",
      "Republic Act No. 55"
     ],
     "a": 0,
     "why": "Passed June 14, 2000.",
     "whyAr": "صدر في ١٤ يونيو ٢٠٠٠.",
     "sec": "legal"
    },
    {
     "type": "mc",
     "q": "Under that law, the minimum fine is:",
     "qAr": "تحت القانون ده، الحد الأدنى للغرامة:",
     "opts": [
      "10,000 pesos",
      "100,000 pesos",
      "1,000,000 pesos",
      "no fine"
     ],
     "optsAr": [
      "١٠ آلاف بيزو",
      "١٠٠ ألف بيزو",
      "مليون بيزو",
      "مفيش غرامة"
     ],
     "a": 1,
     "why": "About $2,000.",
     "whyAr": "حوالي ٢٠٠٠ دولار.",
     "sec": "legal"
    },
    {
     "type": "mc",
     "q": "The prison term under the law is:",
     "qAr": "مدة الحبس تحت القانون:",
     "opts": [
      "one week to one month",
      "six months to three years",
      "five to ten years",
      "life"
     ],
     "optsAr": [
      "أسبوع لشهر",
      "ست شهور لتلات سنين",
      "خمس لعشر سنين",
      "المؤبد"
     ],
     "a": 1,
     "why": "Six months to three years.",
     "whyAr": "ست شهور لتلات سنين.",
     "sec": "legal"
    }
   ]
  }
 ]
};
  var i = -1;
  (window.STUDY.subjects || []).forEach(function (s, k) { if (s.id === 'english') i = k; });
  if (i >= 0) window.STUDY.subjects[i] = SUBJ;
  else window.STUDY.subjects.push(SUBJ);
})();
