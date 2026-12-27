/* data/english.js — محتوى مادة الإنجليزية */
window.STUDY = window.STUDY || { subjects: [] };
(function () {
  var SUBJ = {
 "id": "english",
 "name": "الإنجليزية",
 "en": "English for Computer Science",
 "short": "الإنجليزي",
 "ready": true,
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
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Keywords <span class=\"g\">المصطلحات</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.2</span>\n  <span class=\"lead\">أربع كلمات مفتاحية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture gives four keywords. A <b>punched card</b> is a card on which data can be recorded in the form of punched holes. <b>Binary code</b> is code using a string of 8 binary digits to represent characters. <b>ENIAC</b> stands for Electronic Numerical Integrator and Computer. <b>EDVAC</b> stands for Electronic Discrete Variable Automatic Computer.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتدي أربع كلمات مفتاحية. الـ <b>punched card</b> كارت بيتسجل عليه البيانات في صورة ثقوب. والـ <b>binary code</b> كود بيستخدم سلسلة من ٨ أرقام ثنائية لتمثيل الحروف. و<b>ENIAC</b> اختصار Electronic Numerical Integrator and Computer. و<b>EDVAC</b> اختصار Electronic Discrete Variable Automatic Computer.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Keyword</th><th>Meaning</th></tr>\n    <tr><td>punched card</td><td class=\"mono\">a card with data recorded as punched holes</td></tr>\n    <tr><td>binary code</td><td class=\"mono\">8 binary digits to represent characters</td></tr>\n    <tr><td>ENIAC</td><td class=\"mono\">Electronic Numerical Integrator and Computer</td></tr>\n    <tr><td>EDVAC</td><td class=\"mono\">Electronic Discrete Variable Automatic Computer</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two of the four are machine names and two are storage ideas. The exam asks the expansion of each acronym, so learn them as full phrases, not as letters.</p>\n  </div>\n  <div class=\"ar\">اتنين من الأربعة أسماء أجهزة واتنين أفكار تخزين. والامتحان بيسأل عن تفكيك كل اختصار، فاحفظهم جمل كاملة مش حروف.</div>\n</div>"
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
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>von Neumann and the EDVAC <span class=\"g\">فون نيومان والـ EDVAC</span></h2>\n  <span class=\"en2\">English · Lecture 1 · 1.10</span>\n  <span class=\"lead\">البرنامج يتخزن مش يتوصّل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A more modern type of computer began with John von Neumann&#39;s development of software written in binary code. It was von Neumann who began the practice of storing data and instructions in binary code and initiated the use of memory to store data as well as programs.</p>\n  </div>\n  <div class=\"ar\">نوع أكتر حداثة من الكمبيوتر بدأ بتطوير جون فون نيومان لبرمجيات مكتوبة بالكود الثنائي. وفون نيومان هو اللي بدأ عادة تخزين البيانات والتعليمات بالكود الثنائي وبدأ استخدام الذاكرة لتخزين البيانات والبرامج.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A computer called the EDVAC, the Electronic Discrete Variable Automatic Computer, was built using binary code in 1950. Before it, computers like the ENIAC could do only one task and then had to be rewired for a different task or program. The EDVAC&#39;s idea of storing different programs on punched cards instead of rewiring led to the computers we know today.</p>\n  </div>\n  <div class=\"ar\">كمبيوتر اسمه EDVAC، يعني Electronic Discrete Variable Automatic Computer، اتبنى بالكود الثنائي سنة ١٩٥٠. وقبله، أجهزة زي الـ ENIAC كانت تعمل مهمة واحدة بس وبعدها لازم تتوصّل أسلاكها من جديد لمهمة أو برنامج تاني. وفكرة الـ EDVAC إن البرامج تتخزن على كروت مثقوبة بدل إعادة التوصيل هي اللي أدت للكمبيوتر اللي نعرفه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th><th>Note</th></tr>\n    <tr><td>von Neumann</td><td class=\"mono\">data and instructions stored in binary</td><td class=\"mono\">and memory for programs</td></tr>\n    <tr><td>EDVAC</td><td class=\"mono\">1950</td><td class=\"mono\">built using binary code</td></tr>\n    <tr><td>before EDVAC</td><td class=\"mono\">one task, then rewiring</td><td class=\"mono\">ENIAC</td></tr>\n    <tr><td>after EDVAC</td><td class=\"mono\">store the program instead</td><td class=\"mono\">the modern computer</td></tr>\n    </table></div>\n</div>"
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
      "Electronic Discrete Variable Automatic Computer",
      "Electric Data Variable Calculator",
      "Electronic Discrete Virtual Computer"
     ],
     "optsAr": [
      "Electronic Digital Variable Computer",
      "Electronic Discrete Variable Automatic Computer",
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
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Keywords <span class=\"g\">المصطلحات</span></h2>\n  <span class=\"en2\">English · Lecture 2 · 2.2</span>\n  <span class=\"lead\">أربع كلمات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The four keywords are malware, VBScript, social engineering and the Barok trojan. Malware is software designed to infiltrate or damage a computer system without the owner&#39;s informed consent. VBScript is Visual Basic Scripting Edition, an Active Scripting technology used in Windows to implement component-based scripting support, a language developed by Microsoft. Social engineering is the practice of obtaining confidential information by manipulating users. The Barok trojan is a trojan horse that gathers information such as user name, IP address and passwords, and attempts to send it to the creator of the virus.</p>\n  </div>\n  <div class=\"ar\">المصطلحات الأربعة هي malware و VBScript و social engineering و Barok trojan. الـ malware برمجيات مصممة تتسلل لنظام حاسوب أو تضرره من غير موافقة صاحبها الواعية. والـ VBScript هو Visual Basic Scripting Edition، تقنية Active Scripting مستخدمة في ويندوز لتطبيق دعم سكربت قايم على المكونات، ولغة طوّرتها مايكروسوفت. والـ social engineering هو الحصول على معلومات سرية بالتلاعب بالمستخدمين. والـ Barok trojan حصان طروادة بيجمع معلومات زي اسم المستخدم وعنوان IP وكلمات السر وبيحاول يبعتها لمنشئ الفيروس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Keyword</th><th>Meaning</th></tr>\n    <tr><td>malware</td><td class=\"mono\">software that infiltrates or damages a system without informed consent</td></tr>\n    <tr><td>VBScript</td><td class=\"mono\">Visual Basic Scripting Edition, by Microsoft, used in Windows</td></tr>\n    <tr><td>social engineering</td><td class=\"mono\">obtaining confidential information by manipulating users</td></tr>\n    <tr><td>Barok trojan</td><td class=\"mono\">gathers user name, IP address and passwords, sends them to the creator</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two named people in the reading are tied to two different things: the ILOVEYOU worm is attributed to Onel de Guzman, a student at AMA Computer University, with Michael Buen named as a collaborator; the Barok trojan is linked to the same group. Keep the trojan and the worm apart.</p>\n  </div>\n  <div class=\"ar\">الاتنين المذكورين في النص مرتبطين بحاجتين مختلفتين: الدودة نفسها يُعتقد إن مايكل بوين كتبها، والـ Barok trojan كتبه أونيل دي جوزمان. خلّي الطروادة والدودة منفصلين.</div>\n</div>"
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
  },
  {
   "n": 3,
   "id": "l3",
   "title": "عملية تطوير البرمجيات",
   "en": "Software Development Process",
   "kicker": "English · Lecture 3",
   "h1": "عملية تطوير البرمجيات: من طلب العميل للتنفيذ",
   "sub": "أهداف الدرس، والمصطلحات التمانية، وأسئلة قبل القراءة، وتعريف العملية، ومعايير CMM وCMMI وISO وSPICE وSix Sigma، وخطوات التطوير، والـ Waterfall، والـ Iterative، واستطلاع الـ Agile، وXP وTDD، والتمارين.",
   "sections": [
    {
     "id": "objectives",
     "title": "أهداف الدرس والقراءة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Learning objectives and the reading <span class=\"g\">أهداف الدرس والقراءة</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.1</span>\n  <span class=\"lead\">أربع أهداف ومجالين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The objectives are to recognize the differences between the Iterative and Waterfall processes of software development, to be able to give examples of the Iterative Process, to understand the whole process from the customer&#39;s order to implementation, and to acquire basic vocabulary linked with the software development process. The sub-areas covered are software engineering and software development methodologies.</p>\n  </div>\n  <div class=\"ar\">الأهداف أربعة: إنك تفرّق بين الـ Iterative والـ Waterfall في تطوير البرمجيات، وتقدر تدّي أمثلة على الـ Iterative Process، وتفهم العملية كلها من طلب العميل لحد التنفيذ، وتكتسب المصطلحات الأساسية المرتبطة بعملية تطوير البرمجيات. والمجالين اللي الدرس بيغطيهم هما software engineering و software development methodologies.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The summary says the text deals with the problem of software development. It starts with a short description of some standards, the methodologies that were introduced to unify the process of creating software. In a section called The Main Steps of Software Development the reader is introduced to the typical steps that a team follows while developing software, and for each step there is a brief description of its basic characteristics. Then the text describes two different approaches to software development in which the previously listed steps are applied. The final part discusses the iterative development process and its three main types, and presents some advantages and disadvantages of the iterative process compared with the Waterfall Process model described earlier.</p>\n  </div>\n  <div class=\"ar\">الملخص بيقول إن النص بيتكلم عن مشكلة تطوير البرمجيات. بيبدأ بوصف قصير لشوية معايير، وهي المنهجيات اللي اتعملت عشان توحّد عملية إنشاء البرمجيات. وفي قسم اسمه The Main Steps of Software Development بيتعرّف القارئ على الخطوات المعتادة اللي الفريق بيمشي عليها وهو بيطوّر برمجيات، ولكل خطوة وصف قصير لخصائصها الأساسية. وبعدين النص بيوصف طريقتين مختلفتين للتطوير بيتم فيهم تطبيق الخطوات اللي اتذكرت. والجزء الأخير بيناقش الـ iterative development process وأنواعه التلاتة الأساسية، وبيعرض شوية مميزات وعيوب للـ iterative مقارنة بموديل الـ Waterfall اللي اتوصف قبل كده.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Objective 1</td><td class=\"mono\">recognize differences between the Iterative and Waterfall processes</td></tr>\n    <tr><td class=\"mono\">Objective 2</td><td class=\"mono\">give examples of the Iterative Process</td></tr>\n    <tr><td class=\"mono\">Objective 3</td><td class=\"mono\">understand the whole process from the customer&#39;s order to implementation</td></tr>\n    <tr><td class=\"mono\">Objective 4</td><td class=\"mono\">acquire basic vocabulary of the software development process</td></tr>\n    <tr><td class=\"mono\">Sub-area 1</td><td class=\"mono\">software engineering</td></tr>\n    <tr><td class=\"mono\">Sub-area 2</td><td class=\"mono\">software development methodologies</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "keywords",
     "title": "المصطلحات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Keywords <span class=\"g\">المصطلحات</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.2</span>\n  <span class=\"lead\">تمانية كلمات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The eight keywords are software, hardware, developer, agile development, code, maintenance, bug and up-front. Software means in general computer programs. Hardware means all the physical parts of the computer. A developer is the person who develops the software. Agile development is a way of building software. Code, or coding, refers to the process of transforming a concept into a program code. Maintenance means looking after the written software. A bug is an error in software, something that spoils the flow of the program. Up-front design, analysis or requirements is the oldest method of building software.</p>\n  </div>\n  <div class=\"ar\">المصطلحات التمانية هي software و hardware و developer و agile development و code و maintenance و bug و up-front. الـ software بشكل عام هي برامج الكمبيوتر. والـ hardware هي كل الأجزاء المادية في الكمبيوتر. والـ developer هو الشخص اللي بيطوّر البرمجيات. والـ agile development طريقة لبناء البرمجيات. والـ code أو coding بيشير لعملية تحويل فكرة لمفهوم لبرنامج مكتوب. والـ maintenance معناها «الاهتمام» بالبرمجيات بعد ما تتكتب. والـ bug خطأ في البرمجيات، حاجة بتخرّب سير البرنامج. والـ up-front، سواء design أو analysis أو requirements، هي أقدم طريقة لبناء البرمجيات، يعني تحدد كل حاجة قبل ما تبدأ.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Keyword</th><th>Meaning</th></tr>\n    <tr><td>software</td><td class=\"mono\">in general, computer programs</td></tr>\n    <tr><td>hardware</td><td class=\"mono\">all the physical parts of the computer</td></tr>\n    <tr><td>developer</td><td class=\"mono\">person who develops the software</td></tr>\n    <tr><td>agile development</td><td class=\"mono\">a way of building software</td></tr>\n    <tr><td>code (coding)</td><td class=\"mono\">transforming a concept into a program code</td></tr>\n    <tr><td>maintenance</td><td class=\"mono\">looking after the written software</td></tr>\n    <tr><td>bug</td><td class=\"mono\">an error in software, something that spoils the flow of the program</td></tr>\n    <tr><td>up-front (design, analysis, requirements)</td><td class=\"mono\">the oldest method of building software</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "prereading",
     "title": "أسئلة قبل القراءة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Pre-reading questions <span class=\"g\">أسئلة قبل القراءة</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.3</span>\n  <span class=\"lead\">أربع أسئلة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The text opens with four questions: what kind of job do you see yourself holding five years from now, do you know any companies developing software and would you like to join any of them, how do you imagine work is organized in these companies and what software development methods do you know, and have you used any of these methods so far. These are the same four questions repeated in the exercises at the end as pre-reading exercises.</p>\n  </div>\n  <div class=\"ar\">النص بيفتح بأربع أسئلة: إيه نوع الشغل اللي شايف نفسك فيه بعد خمس سنين، وهل تعرف شركات بتطوّر برمجيات وتحب تشتغل في واحدة منهم، وإزاي بتتخيل تنظيم الشغل في الشركات دي وإيه طرق تطوير البرمجيات اللي تعرفها، وهل استخدمت أي طريقة منهم لحد دلوقتي. ونفس الأربع أسئلة متكررة في آخر المحاضرة تحت اسم pre-reading exercises.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question</th><th>Text</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">what kind of job do you see yourself holding five years from now</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">do you know any companies developing software, would you like to join any of them</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">how do you imagine work is organized in these companies, what methods do you know</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">have you used any of these methods so far</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "process",
     "title": "عملية تطوير البرمجيات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Software development process <span class=\"g\">عملية تطوير البرمجيات</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.4</span>\n  <span class=\"lead\">التعريف والمعايير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A software development process is a structure imposed on the development of a software product. Synonyms include software life cycle and software process. There are several models for such processes, each describing approaches to a variety of tasks or activities that take place during the process. A growing body of software development organizations implement process methodologies. Many of them are in the defense industry, which in the U.S. requires a rating based on process models to obtain contracts. The international standard for describing the method of selecting, implementing and monitoring the life cycle of software is ISO 12207.</p>\n  </div>\n  <div class=\"ar\">عملية تطوير البرمجيات هي هيكل مفروض على تطوير منتج برمجي. والمرادفات منها software life cycle و software process. وفيه كذا موديل للعمليات دي، وكل واحد بيوصف طرق التعامل مع مهام أو أنشطة مختلفة بتحصل أثناء العملية. وعدد متزايد من منظمات تطوير البرمجيات بيطبّق منهجيات العمليات، وكتير منهم في صناعة الدفاع، واللي في أمريكا بتطلب تقييم قايم على process models عشان تحصل على عقود. والمعيار الدولي اللي بيوصف طريقة اختيار وتنفيذ ومتابعة دورة حياة البرمجيات هو ISO 12207.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Software development process</td><td class=\"mono\">a structure imposed on the development of a software product</td></tr>\n    <tr><td class=\"mono\">Synonyms</td><td class=\"mono\">software life cycle, software process</td></tr>\n    <tr><td class=\"mono\">Models</td><td class=\"mono\">several, each describing approaches to tasks during the process</td></tr>\n    <tr><td class=\"mono\">Who uses methodologies</td><td class=\"mono\">a growing body of organizations, many in the defense industry</td></tr>\n    <tr><td class=\"mono\">Why defense</td><td class=\"mono\">in the U.S. a rating based on process models is required to obtain contracts</td></tr>\n    <tr><td class=\"mono\">International standard</td><td class=\"mono\">ISO 12207, for selecting, implementing and monitoring the life cycle</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "standards",
     "title": "معايير العملية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Process standards <span class=\"g\">معايير العملية</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.5</span>\n  <span class=\"lead\">CMM وCMMI وISO وSix Sigma.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The Capability Maturity Model, CMM, is one of the leading models. Independent assessments grade organizations on how well they follow their defined processes, not on the quality of those processes or the software produced. CMM is gradually being replaced by CMMI. ISO 9000 describes standards for formally organizing processes with documentation.</p>\n  </div>\n  <div class=\"ar\">الـ Capability Maturity Model، يعني CMM، واحد من أهم الموديلات. والتقييمات المستقلة بتقيّم المنظمات على مدى التزامها بالعمليات اللي هي عرّفتها، مش على جودة العمليات دي ولا على جودة البرمجيات اللي بتنتجها. والـ CMM بيتم استبداله تدريجيًا بالـ CMMI. والـ ISO 9000 بيوصف معايير لتنظيم العمليات رسميًا مع التوثيق.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>ISO 15504, also known as Software Process Improvement and Capability Determination, SPICE, is a framework for the assessment of software processes. This standard is aimed at setting out a clear model for process comparison. SPICE is used much like CMM and CMMI. It models processes to manage, control, guide and monitor software development. This model is then used to measure what a development organization or project team actually does during software development. This information is analyzed to identify weaknesses and drive improvement, and it also identifies strengths that can be continued or integrated into common practice for that organization or team.</p>\n  </div>\n  <div class=\"ar\">الـ ISO 15504، والمعروف كمان بـ Software Process Improvement and Capability Determination أو SPICE، هو إطار لتقييم عمليات البرمجيات. والمعيار ده هدفه وضع موديل واضح لمقارنة العمليات. والـ SPICE بيستخدم زي الـ CMM والـ CMMI بالظبط. بيبني موديل للعمليات عشان يدير ويضبط ويوجّه ويتابع تطوير البرمجيات، وبعدها الموديل ده بيستخدم لقياس اللي المنظمة أو فريق المشروع بيعمله فعلًا أثناء التطوير. والمعلومات دي بتتحلل عشان تكتشف نقاط الضعف وتدفع التحسين، وبتكتشف كمان نقاط القوة اللي ممكن تكمل أو تندمج في الممارسة العامة للمنظمة أو الفريق.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six Sigma is a methodology to manage process variations that uses data and statistical analysis to measure and improve a company&#39;s operational performance. It works by identifying and eliminating defects in manufacturing and service-related processes. The maximum permissible defect is 3.4 per one million opportunities. However, Six Sigma is manufacturing-oriented and needs further research on its relevance to software development.</p>\n  </div>\n  <div class=\"ar\">الـ Six Sigma منهجية لإدارة تباين العمليات، بتستخدم البيانات والتحليل الإحصائي لقياس وتحسين الأداء التشغيلي للشركة. وبتشتغل بإنها تحدد العيوب وتشيلها في عمليات التصنيع والخدمات. والحد الأقصى المسموح للعيوب هو ٣.٤ عيب في كل مليون فرصة. لكن الـ Six Sigma متوجهة للتصنيع ومحتاجة بحث إضافي عن مدى صلاحيتها لتطوير البرمجيات.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Standard</th><th>What it is</th></tr>\n    <tr><td>CMM</td><td class=\"mono\">Capability Maturity Model; assessments grade how well an organization follows its defined processes, not their quality; being replaced by CMMI</td></tr>\n    <tr><td>CMMI</td><td class=\"mono\">the successor of CMM</td></tr>\n    <tr><td>ISO 9000</td><td class=\"mono\">standards for formally organizing processes with documentation</td></tr>\n    <tr><td>ISO 15504 (SPICE)</td><td class=\"mono\">Software Process Improvement and Capability Determination; a framework for assessing software processes, aimed at a clear model for process comparison</td></tr>\n    <tr><td>SPICE use</td><td class=\"mono\">models processes to manage, control, guide and monitor development, then measures what the team actually does</td></tr>\n    <tr><td>Six Sigma</td><td class=\"mono\">manages process variation with data and statistical analysis; eliminates defects</td></tr>\n    <tr><td>Six Sigma limit</td><td class=\"mono\">3.4 defects per one million opportunities</td></tr>\n    <tr><td>Six Sigma caveat</td><td class=\"mono\">manufacturing-oriented, needs research for software development</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "steps1",
     "title": "خطوات التطوير، الجزء الأول",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Main steps, first half <span class=\"g\">خطوات التطوير، الجزء الأول</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.6</span>\n  <span class=\"lead\">تحليل المجال والمتطلبات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Often the first step in attempting to design a new piece of software, whether it be an addition to existing software, a new application, a new subsystem or a whole new system, is what is generally referred to as Domain Analysis. Assuming that the developers, including the analysts, are not sufficiently knowledgeable in the subject area of the new software, the first task is to investigate the so-called domain of the software. The more knowledgeable they are about the domain already, the less the work required. Another objective of this work is to get the analysts, who will later try to elicit and gather the requirements from the area, experts or professionals to speak with them in the domain&#39;s own terminology and to better understand what is being said by these people, otherwise they will not be taken seriously. So this phase is an important prelude to extracting and gathering the requirements.</p>\n  </div>\n  <div class=\"ar\">كتير أول خطوة في محاولة تصميم برنامج جديد، سواء كان إضافة لبرنامج موجود أو تطبيق جديد أو subsystem جديد أو نظام جديد بالكامل، هي اللي بتتسمى Domain Analysis. وبافتراض إن المطورين، ومنهم المحللين، مش عندهم معرفة كافية بمجال البرنامج الجديد، فأول مهمة إنهم يدرسوا اللي بنسميه domain البرنامج. وكل ما كانوا عارفين المجال أكتر، كل ما كان الشغل المطلوب أقل. وفيه هدف تاني للشغل ده: إن المحللين، اللي هيحاولوا بعد كده يستخرجوا ويجمعوا المتطلبات من المجال، لازم يخلّوا الخبراء والمتخصصين يتكلموا معاهم بمصطلحات المجال نفسه، ويفهموا كويس اللي الناس دي بتقوله، وإلا مش هياخدوهم بجدية. فالمرحلة دي مقدمة مهمة لاستخراج المتطلبات وجمعها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The quote in the slide captures the kind of situation an analyst who has not done his homework well may face in speaking with a professional from the domain: I know you believe you understood what you think I said, but I am not sure you realize what you heard is not what I meant.</p>\n  </div>\n  <div class=\"ar\">والاقتباس اللي في السلايد بيوصف الموقف اللي محلل ماعملش واجبه كويس ممكن يتعرض له وهو بيتكلم مع متخصص من المجال: «أنا عارف إنك فاكر إنك فهمت اللي أنا فاكر إني قلته، بس مش متأكد إنك مدرك إن اللي سمعته مش اللي أنا قصدته».</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Software Elements Analysis: the most important task in creating a software product is extracting the requirements. Customers typically know what they want, but not what software should do, while incomplete, ambiguous or contradictory requirements are recognized by skilled and experienced software engineers. Frequently demonstrating live code may help reduce the risk that the requirements are incorrect. Specification is the task of precisely describing the software to be written, possibly in a rigorous way. In practice most successful specifications are written to understand and fine-tune applications that were already well developed, although safety-critical software systems are often carefully specified prior to application development. Specifications are most important for external interfaces that must remain stable.</p>\n  </div>\n  <div class=\"ar\">تحليل عناصر البرمجيات: أهم مهمة في إنشاء منتج برمجي هي استخراج المتطلبات. العملاء عادةً عارفين هما عايزين إيه، لكن مش عارفين البرنامج لازم يعمل إيه، والمتطلبات الناقصة أو الغامضة أو المتناقضة بيعرفها مهندسو البرمجيات الشاطرين وأصحاب الخبرة. وعرض كود شغال على العميل بشكل متكرر ممكن يقلّل خطر إن المتطلبات تكون غلط. والـ Specification هي مهمة وصف البرنامج المطلوب كتابته بدقة، وممكن بطريقة صارمة. وعمليًا أغلب المواصفات الناجحة بتتكتب عشان تفهم وتظبّط تطبيقات كانت متطورة كويس أصلًا، رغم إن أنظمة البرمجيات الحرجة على السلامة بتتوصف بعناية قبل التطوير. والمواصفات أهم حاجة للواجهات الخارجية اللي لازم تفضل مستقرة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Software architecture: the architecture of a software system refers to an abstract representation of that system. Architecture is concerned with making sure the software system will meet the requirements of the product, as well as ensuring that future requirements can be addressed. The architecture step also addresses interfaces between the software system and other software products, as well as the underlying hardware or the host operating system.</p>\n  </div>\n  <div class=\"ar\">معمارية البرمجيات: معمارية نظام برمجي بتشير لتمثيل مجرّد للنظام ده. والمعمارية بتشغل بالها بالتأكد إن النظام البرمجي هيحقق متطلبات المنتج، وكمان تضمن إن المتطلبات المستقبلية ممكن تتغطى. وخطوة المعمارية بتغطي كمان الواجهات بين النظام البرمجي وبرمجيات تانية، وكمان الهاردوير اللي تحته أو نظام التشغيل المضيف.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>What it means</th></tr>\n    <tr><td class=\"mono\">Domain Analysis</td><td class=\"mono\">investigate the domain of the software first; less work if the team already knows it</td></tr>\n    <tr><td class=\"mono\">Why it matters</td><td class=\"mono\">analysts must speak the domain terminology or they are not taken seriously</td></tr>\n    <tr><td class=\"mono\">Software Elements Analysis</td><td class=\"mono\">extracting the requirements; customers know what they want, not what software should do</td></tr>\n    <tr><td class=\"mono\">How to lower the risk</td><td class=\"mono\">demonstrate live code frequently</td></tr>\n    <tr><td class=\"mono\">Specification</td><td class=\"mono\">precisely describing the software to be written, possibly rigorously</td></tr>\n    <tr><td class=\"mono\">Where it matters most</td><td class=\"mono\">external interfaces that must remain stable, and safety-critical systems</td></tr>\n    <tr><td class=\"mono\">Architecture</td><td class=\"mono\">an abstract representation of the system</td></tr>\n    <tr><td class=\"mono\">Architecture covers</td><td class=\"mono\">meeting product requirements, future requirements, interfaces to other software, hardware and the host OS</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "steps2",
     "title": "خطوات التطوير، الجزء الثاني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Main steps, second half <span class=\"g\">خطوات التطوير، الجزء الثاني</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.7</span>\n  <span class=\"lead\">الكود والاختبار والصيانة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Implementation, or coding: reducing a design to code may be the most obvious part of the software engineering job, but it is not necessarily the largest portion. Testing of parts of software, especially where code by two different engineers must work together, falls to the software engineer.</p>\n  </div>\n  <div class=\"ar\">التنفيذ، أو الـ coding: تحويل التصميم لكود ممكن يكون أوضح جزء في شغل هندسة البرمجيات، لكنه مش بالضرورة أكبر جزء. واختبار أجزاء من البرنامج، خصوصًا الأماكن اللي كود اتنين مهندسين مختلفين لازم يشتغلوا فيها مع بعض، بيقع على مهندس البرمجيات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Documentation: an important and often overlooked task is documenting the internal design of software for the purpose of future maintenance and enhancement. Documentation is most important for external interfaces. Software Training and Support: a large percentage of software projects fail because the developers fail to realize that it does not matter how much time and planning a development team puts into creating software if nobody in an organization ends up using it. People are occasionally resistant to change and avoid venturing into an unfamiliar area, so as a part of the deployment phase it is very important to have training classes for the most enthusiastic software users, shifting the training towards the neutral users intermixed with the avid supporters, and finally incorporate the rest of the organization into adopting the new software. Users will have lots of questions and software problems, which leads to the next phase of the software.</p>\n  </div>\n  <div class=\"ar\">التوثيق: مهمة مهمة وكتير بيتغافلوا عنها، وهي توثيق التصميم الداخلي للبرنامج بهدف الصيانة والتحسين المستقبلي. والتوثيق أهم حاجة للواجهات الخارجية. أما تدريب المستخدمين ودعمهم: نسبة كبيرة من مشاريع البرمجيات بيفشل لأن المطورين مابيدركوش إنه مفيش فايدة من الوقت والتخطيط اللي الفريق بيحطه في إنشاء البرنامج لو مفيش حد في المنظمة بيستخدمه في الآخر. والناس أحيانًا بتقاوم التغيير وبتتجنب الدخول في مجال مش مألوف، فكجزء من مرحلة النشر مهم جدًا تعمل حصص تدريب لأكتر المستخدمين حماسًا، وبعدين تنقل التدريب للمستخدمين المحايدين مخلوطين بالمؤيدين المتحمسين، وأخيرًا تدخل باقي المنظمة في تبنّي البرنامج الجديد. والمستخدمين هيبقى عندهم أسئلة ومشاكل كتير، وده بيودينا للمرحلة اللي بعدها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Maintenance: maintaining and enhancing software to cope with newly discovered problems or new requirements can take far more time than the initial development of the software. Not only may it be necessary to add code that does not fit the original design, but just determining how the software works at some point after it is completed may require significant effort by a software engineer. About 60 percent of all software engineering work is maintenance, but this statistic can be misleading. A small part of that is fixing bugs. Most maintenance is extending systems to do new things, which in many ways can be considered new work.</p>\n  </div>\n  <div class=\"ar\">الصيانة: صيانة البرمجيات وتحسينها عشان تواجه مشاكل مكتشفة حديثًا أو متطلبات جديدة ممكن تاخد وقت أطول بكتير من التطوير الأولي. ومش بس ممكن تحتاج تضيف كود مش متوافق مع التصميم الأصلي، لكن مجرد إنك تعرف البرنامج بيشتغل إزاي بعد ما خلص ممكن يحتاج مجهود كبير من مهندس البرمجيات. وحوالي ٦٠ في المية من كل شغل هندسة البرمجيات صيانة، لكن الإحصائية دي ممكن تكون مضللة. جزء صغير منها إصلاح أخطاء. وأغلب الصيانة توسيع الأنظمة عشان تعمل حاجات جديدة، واللي ممكن يتعتبر شغل جديد من كذا ناحية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>What it means</th></tr>\n    <tr><td class=\"mono\">Implementation (coding)</td><td class=\"mono\">reducing a design to code; the most obvious part, not necessarily the largest</td></tr>\n    <tr><td class=\"mono\">Testing</td><td class=\"mono\">testing parts of the software, especially where two engineers&#39; code must work together</td></tr>\n    <tr><td class=\"mono\">Documentation</td><td class=\"mono\">documenting the internal design for future maintenance and enhancement</td></tr>\n    <tr><td class=\"mono\">Documentation priority</td><td class=\"mono\">most important for external interfaces</td></tr>\n    <tr><td class=\"mono\">Training and support</td><td class=\"mono\">projects fail when nobody uses the software; train enthusiasts first, then neutral users, then the rest</td></tr>\n    <tr><td class=\"mono\">Maintenance</td><td class=\"mono\">maintaining and enhancing software for new problems and requirements</td></tr>\n    <tr><td class=\"mono\">Maintenance share</td><td class=\"mono\">about 60 percent of all software engineering work</td></tr>\n    <tr><td class=\"mono\">What maintenance really is</td><td class=\"mono\">mostly extending systems to do new things, which is new work; only a small part is bug fixing</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "waterfall",
     "title": "عملية الشلال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Waterfall processes <span class=\"g\">عملية الشلال</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.8</span>\n  <span class=\"lead\">ثمانية خطوات بالترتيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The best-known and oldest process is the waterfall model, where developers roughly follow these steps in order: state requirements, analyze requirements, design a solution approach, architect a software framework for that solution, develop code, test perhaps unit tests then system tests, deploy, and post-implementation. After each step is finished the process proceeds to the next step, just as builders do not revise the foundation of a house after the framing has been erected.</p>\n  </div>\n  <div class=\"ar\">أشهر وأقدم عملية هي موديل الـ waterfall، والمطورين فيه بيمشوا تقريبًا على الخطوات دي بالترتيب: تحديد المتطلبات، تحليل المتطلبات، تصميم أسلوب الحل، بناء إطار برمجي للحل ده، تطوير الكود، الاختبار وغالبًا unit tests وبعدها system tests، النشر، وبعد التنفيذ. وبعد ما كل خطوة تخلص العملية بتنتقل للخطوة اللي بعدها، زي بالظبط البنّايين اللي مابيرجعوش يعدّلوا في أساس البيت بعد ما الهيكل اترفع.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>There is a misconception that the process has no provision for correcting errors in early steps, for example in the requirements. In fact this is where the domain of requirements management comes in, which includes change control. This approach is used in high-risk projects, particularly large defense contracts. The problems in waterfall do not arise from immature engineering practices, particularly in requirements analysis and requirements management. Studies of the failure rate of the DOD-STD-2167 specification, which enforced waterfall, have shown that the more closely a project follows its process, specifically in up-front requirements gathering, the more likely the project is to release features that are not used in their current form.</p>\n  </div>\n  <div class=\"ar\">فيه فهم غلط إن العملية دي مالهاش أي ترتيب لتصحيح الأخطاء في الخطوات الأولى، مثلًا في المتطلبات. الحقيقة إن هنا بييجي مجال requirements management، واللي بيشمل التحكم في التغيير. والطريقة دي بتستخدم في المشاريع عالية المخاطر، خصوصًا عقود الدفاع الكبيرة. ومشاكل الـ waterfall مابتجيش من ممارسات هندسية غير ناضجة، خصوصًا في تحليل المتطلبات وإدارتها. والدراسات على معدل فشل مواصفة DOD-STD-2167، اللي كانت بتفرض الـ waterfall، وضّحت إنه كل ما المشروع التزم أكتر بعملية، وتحديدًا بجمع المتطلبات من الأول، كل ما زاد احتمال إنه يطلع features مش مستخدمة في شكلها الحالي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>Waterfall order</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">state requirements</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">analyze requirements</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">design a solution approach</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">architect a software framework for that solution</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">develop code</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">test (perhaps unit tests then system tests)</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">deploy</td></tr>\n    <tr><td class=\"mono\">8</td><td class=\"mono\">post-implementation</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The house analogy explains why the order is strict: you do not revise the foundation after the framing is up. The escape hatch for early errors is requirements management with change control, not a return to the first step.</p>\n  </div>\n  <div class=\"ar\">تشبيه البيت بيفسّر ليه الترتيب صارم: إنت مابترجعش تعدّل الأساس بعد ما الهيكل اترفع. والمخرج للأخطاء الأولى هو requirements management مع التحكم في التغيير، مش الرجوع لأول خطوة.</div>\n</div>"
    },
    {
     "id": "iterative",
     "title": "العمليات التكرارية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Iterative processes <span class=\"g\">العمليات التكرارية</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.9</span>\n  <span class=\"lead\">خطوات صغيرة ومتكررة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Iterative development prescribes the construction of initially small but ever larger portions of a software project to help all those involved to uncover important issues early before problems or faulty assumptions can lead to disaster. Iterative processes are preferred by commercial developers because it allows the potential of reaching the design goals of a customer who does not know how to define what they want.</p>\n  </div>\n  <div class=\"ar\">التطوير التكراري بيفرض بناء أجزاء صغيرة في الأول وبعدين بتكبر تدريجيًا من مشروع البرمجيات، عشان يساعد كل الأطراف إنهم يكتشفوا المشاكل المهمة بدري قبل ما المشاكل أو الافتراضات الغلط تؤدي لكارثة. والعمليات التكرارية مفضلة عند المطورين التجاريين لأنها بتفتح احتمال الوصول لأهداف تصميم عميل مش عارف يعرّف هو عايز إيه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Agile software development processes are built on the foundation of iterative development. To that foundation they add a lighter, more people-centric viewpoint than traditional approaches. Agile processes use feedback, rather than planning, as their primary control mechanism. The feedback is driven by regular tests and releases of the evolving software.</p>\n  </div>\n  <div class=\"ar\">عمليات الـ Agile software development مبنية على أساس التطوير التكراري. وبتضيف على الأساس ده نظرة أخف وأكتر تمركزًا على الناس من الطرق التقليدية. والعمليات الـ Agile بتستخدم الـ feedback، مش التخطيط، كآلية التحكم الأساسية. والـ feedback بييجي من اختبارات وإصدارات منتظمة للبرنامج اللي بيتطور.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Agile processes seem to be more efficient than older methodologies, using less programmer time to produce more functional, higher quality software, but have the drawback from a business perspective that they do not provide long-term planning capability. However, polls show gains, sometimes significant.</p>\n  </div>\n  <div class=\"ar\">العمليات الـ Agile بتبان أكتر كفاءة من المنهجيات الأقدم، بتستخدم وقت مبرمج أقل عشان تنتج برمجيات أكتر وظيفية وأعلى جودة، لكن فيها عيب من ناحية البيزنس إنها مابتقدمش قدرة تخطيط طويل المدى. ومع ذلك الاستطلاعات بتوضح مكاسب، وأحيانًا كبيرة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Iterative development</td><td class=\"mono\">build small portions that grow, to uncover issues early</td></tr>\n    <tr><td class=\"mono\">Why commercial developers prefer it</td><td class=\"mono\">it can reach the design goals of a customer who cannot define what they want</td></tr>\n    <tr><td class=\"mono\">Agile foundation</td><td class=\"mono\">built on iterative development</td></tr>\n    <tr><td class=\"mono\">Agile adds</td><td class=\"mono\">a lighter, more people-centric viewpoint</td></tr>\n    <tr><td class=\"mono\">Agile control mechanism</td><td class=\"mono\">feedback rather than planning</td></tr>\n    <tr><td class=\"mono\">Source of feedback</td><td class=\"mono\">regular tests and releases of the evolving software</td></tr>\n    <tr><td class=\"mono\">Agile efficiency</td><td class=\"mono\">less programmer time, more functional and higher quality software</td></tr>\n    <tr><td class=\"mono\">Agile drawback</td><td class=\"mono\">no long-term planning capability</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "survey",
     "title": "استطلاع الـ Agile",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>The Agile survey <span class=\"g\">استطلاع الـ Agile</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.10</span>\n  <span class=\"lead\">٢٠٠٦ و٢٠٠٧ بالأرقام.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A survey published in August 2006 by Version One and Agile Alliance, based on polling more than 700 companies, shows the following benefits of the Agile approach. The survey was repeated in August 2007 with about 1,700 respondents. The stability of results on a broader set of respondents suggests that we see the actual trend.</p>\n  </div>\n  <div class=\"ar\">استطلاع اتنشر في أغسطس ٢٠٠٦ من Version One و Agile Alliance، وقايم على سؤال أكتر من ٧٠٠ شركة، بيوضح الفوايد دي لطريقة الـ Agile. والاستطلاع اتكرر في أغسطس ٢٠٠٧ بحوالي ١٧٠٠ مشارك. وثبات النتائج على عدد أكبر من المشاركين بيقول إننا بنشوف الاتجاه الحقيقي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Benefit</th><th>Improvements reported</th></tr>\n    <tr><td class=\"mono\">Accelerated time to market</td><td class=\"mono\">10% or higher: 86% (2006), 90% (2007); 25% or higher: 60% (2006), 54% (2007)</td></tr>\n    <tr><td class=\"mono\">Increased productivity</td><td class=\"mono\">10% or higher: 87% (2006), 83% (2007); 25% or higher: 55% (2006), 55% (2007)</td></tr>\n    <tr><td class=\"mono\">Reduced software defects</td><td class=\"mono\">10% or higher: 86% (2006), 85% (2007); 25% or higher: 55% (2006), 54% (2007)</td></tr>\n    <tr><td class=\"mono\">Reduced cost</td><td class=\"mono\">10% or higher: 63% (2006), 28% (2007); 25% or higher: 26% (2006), 28% (2007)</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Among other interesting improvements reported were an enhanced ability to manage changing priorities, alignment between IT and business goals, improved team morale and reduced project risk. There is also an interesting chart at versionone.com that shows the Agile development value proposition in comparison to traditional development.</p>\n  </div>\n  <div class=\"ar\">ومن التحسينات التانية المثيرة اللي اتذكرت: قدرة أحسن على إدارة الأولويات المتغيرة، وتوافق بين أهداف الـ IT وأهداف البيزنس، وروح معنوية أحسن للفريق، وتقليل مخاطر المشروع. وفيه كمان رسم بياني مهم على موقع versionone.com بيوضح قيمة الـ Agile مقارنة بالتطوير التقليدي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The 2007 numbers show one clear drop: reduced cost at the 10 percent level fell from 63 percent to 28 percent of respondents, while every other benefit held roughly steady.</p>\n  </div>\n  <div class=\"ar\">أرقام ٢٠٠٧ فيها هبوط واضح واحد: تقليل التكلفة عند مستوى ١٠ في المية نزل من ٦٣ في المية لـ ٢٨ في المية من المشاركين، بينما كل الفوايد التانية فضلت تقريبًا ثابتة.</div>\n</div>"
    },
    {
     "id": "xp",
     "title": "البرمجة القصوى وTDD",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Extreme Programming and TDD <span class=\"g\">البرمجة القصوى وTDD</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.11</span>\n  <span class=\"lead\">اختبارات الأول، وبعدين كود.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Extreme Programming, XP, is the best-known iterative process. In XP the phases are carried out in extremely small, or continuous, steps compared to the older batch processes. The intentionally incomplete first pass through the steps might take a day or a week, rather than the months or years of each complete step in the Waterfall model. First one writes automated tests, to provide concrete goals for development. Next is coding by a pair of programmers, which is complete when all the tests pass and the programmers cannot think of any more tests that are needed. Design and architecture emerge out of refactoring and come after coding. Design is done by the same people who do the coding. Only the last feature, merging design and code, is common to all the other agile processes. The incomplete but functional system is deployed or demonstrated for some subset of the users, at least one of which is on the development team. At this point the practitioners start again on writing tests for the next most important part of the system.</p>\n  </div>\n  <div class=\"ar\">الـ Extreme Programming، يعني XP، أشهر عملية تكرارية. وفيها المراحل بتتنفذ بخطوات صغيرة جدًا أو مستمرة، مقارنة بالعمليات القديمة اللي بتمشي دفعات. والمرور الأول، اللي بيكون ناقص عن قصد، ممكن ياخد يوم أو أسبوع، مش شهور أو سنين لكل خطوة كاملة زي موديل الـ Waterfall. الأول بتكتب اختبارات آلية، عشان تدي أهداف ملموسة للتطوير. وبعدها الكود، بإن اتنين مبرمجين يشتغلوا مع بعض، والكود بيخلص لما كل الاختبارات تعدي والمبرمجين مايبقاش فيه اختبارات تانية محتاجة. والتصميم والمعمارية بيطلعوا من الـ refactoring وبييجوا بعد الكود، والتصميم بيعمله نفس الناس اللي بتكتب الكود. الميزة الأخيرة بس، وهي دمج التصميم والكود، هي المشتركة مع كل العمليات الـ Agile التانية. والنظام الناقص لكن الشغال بيتم نشره أو عرضه على شريحة من المستخدمين، واحد منهم على الأقل في فريق التطوير. وعند النقطة دي الممارسين بيبدأوا تاني يكتبوا اختبارات للجزء الأهم اللي بعده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Test Driven Development, TDD, is a useful output of the Agile camp but raises a conundrum. TDD requires that a unit test be written for a class before the class is written. Therefore the class firstly has to be discovered and secondly defined in sufficient detail to allow the write-test-once-and-code-until-class-passes model that TDD actually uses. This is counter to Agile approaches, particularly so-called Agile Modeling, where developers are still encouraged to code early, with light design. To get the claimed benefits of TDD, a full design down to class and responsibilities, captured using for example Design By Contract, is necessary. This counts towards iterative development with a design locked down, but not iterative design, as heavy refactoring and re-engineering negate the usefulness of TDD.</p>\n  </div>\n  <div class=\"ar\">الـ Test Driven Development، يعني TDD، مخرج مفيد من مدرسة الـ Agile لكنه بيثير إشكال. الـ TDD بيطلب إنك تكتب unit test للـ class قبل ما تكتب الـ class نفسه. فبالتالي الـ class لازم أولًا «يتكتشف»، وتانيًا يتعرّف بتفصيل كافي يسمح بموديل اكتب الاختبار مرة واحدة واكتب كود لحد ما الـ class يعدّي، وهو اللي الـ TDD بيستخدمه فعلًا. وده عكس منهج الـ Agile، خصوصًا اللي بنسميه Agile Modeling، اللي فيه المطورين لسه بيتشجعوا يكتبوا كود بدري بتصميم خفيف. وعشان تحصل على الفوايد المعلنة للـ TDD، لازم تصميم كامل لحد الـ class والمسؤوليات، متسجل مثلًا بـ Design By Contract. وده بيتحسب تطوير تكراري بتصميم مثبّت، لكن مش تصميم تكراري، لأن الـ refactoring وإعادة الهندسة الكتير بيلغوا فايدة الـ TDD.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Critics of iterative development point out that these processes place what may be an unreasonable expectation upon the recipient of the software: that they must possess the skills and experience of a seasoned software developer. The approach can also be very expensive if iterations are not small enough to mitigate risk, like saying: if you do not know what kind of house you want, let me build you one and see if you like it, and if you do not, we will tear it all down and start over. By analogy the critic argues that up-front design is as necessary for software development as it is for architecture. The problem with this criticism is that the whole point of iterative programming is that you do not have to build the whole house before you get feedback from the recipient. Indeed conventional programming places more of this burden on the recipient, as the requirements and planning phases take place entirely before development begins and testing only occurs after development is officially over.</p>\n  </div>\n  <div class=\"ar\">منتقدو التطوير التكراري بيقولوا إن العمليات دي بتحط توقع ممكن يكون غير معقول على اللي بياخد البرنامج: إنه لازم يمتلك مهارات وخبرة مطور برمجيات محترف. والطريقة كمان ممكن تكون مكلفة جدًا لو التكرارات مش صغيرة كفاية لتقليل المخاطر، زي إن حد يقول: لو مش عارف إنت عايز بيت إيه، خليني أبني لك واحد ونشوف يعجبك ولا لأ، ولو ماعجبكش نهده ونبدأ من الأول. وبالمثل المنتقد بيقول إن التصميم المسبق ضروري لتطوير البرمجيات زي ما هو ضروري للمعمارية. والمشكلة في النقد ده إن كل فكرة البرمجة التكرارية إنك مش لازم تبني البيت كله قبل ما تاخد رأي اللي هياخده. بل البرمجة التقليدية بتحط حمل أكبر على اللي هياخد البرنامج، لأن المتطلبات والتخطيط بيتم بالكامل قبل التطوير، والاختبار بيحصل بس بعد ما التطوير يخلص رسميًا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In fact a relatively quiet turn around in the Agile community has occurred on the notion of evolving the software without the requirements locked down. In the old world this was called requirements creep and never made commercial sense. The Agile community has similarly been burnt, because in the end, when the customer asks for something that breaks the architecture and will not pay for the re-work, the project terminates in an Agile manner. These approaches have been developed along with web-based technologies, so they are actually more akin to maintenance life cycles, given that most of the architecture and capability of the solutions is embodied within the technology selected as the backbone of the application.</p>\n  </div>\n  <div class=\"ar\">في الحقيقة حصل تحوّل هادي نسبيًا في مجتمع الـ Agile حول فكرة تطوير البرنامج من غير ما المتطلبات تتثبّت. في العالم القديم كان اسمه requirements creep ومكانش ليه معنى تجاري أبدًا. ومجتمع الـ Agile اتحرق برضه، لأنه في الآخر لما العميل يطلب حاجة بتكسر المعمارية ومارضيش يدفع لإعادة الشغل، المشروع بينتهي بطريقة Agile. والطرق دي اتطورت مع تقنيات الويب، فهي فعليًا أقرب لدورات حياة الصيانة، بما إن أغلب معمارية وقدرات الحلول متجسدة في التقنية اللي اتاختارت كعمود فقري للتطبيق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">XP (Extreme Programming)</td><td class=\"mono\">the best-known iterative process; extremely small or continuous steps</td></tr>\n    <tr><td class=\"mono\">First pass</td><td class=\"mono\">intentionally incomplete; a day or a week instead of months or years</td></tr>\n    <tr><td class=\"mono\">Order in XP</td><td class=\"mono\">automated tests first, then coding by a pair, then design from refactoring</td></tr>\n    <tr><td class=\"mono\">When coding is complete</td><td class=\"mono\">all tests pass and no more tests can be thought of</td></tr>\n    <tr><td class=\"mono\">TDD</td><td class=\"mono\">write a unit test for a class before the class; the class must be discovered and defined in detail</td></tr>\n    <tr><td class=\"mono\">TDD needs</td><td class=\"mono\">a full design down to class and responsibilities, for example Design By Contract</td></tr>\n    <tr><td class=\"mono\">Critics say</td><td class=\"mono\">it demands a seasoned developer and can be expensive if iterations are not small</td></tr>\n    <tr><td class=\"mono\">The answer to critics</td><td class=\"mono\">you do not build the whole house before getting feedback</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "exercises",
     "title": "التمارين",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Exercises <span class=\"g\">التمارين</span></h2>\n  <span class=\"en2\">English · Lecture 3 · 3.12</span>\n  <span class=\"lead\">تسعة بإجاباتهم.</span>\n</div><div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Question</th><th>Answer</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">What is the idea behind Test Driven Development?</td><td class=\"mono\">A unit test is written for a class before the class is written, so the class has to be discovered and defined in sufficient detail; a full design down to class and responsibilities is necessary to get its benefits.</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">What are the main benefits of using Agile Methods?</td><td class=\"mono\">Accelerated time to market, increased productivity, reduced software defects and reduced cost; also an enhanced ability to manage changing priorities, alignment between IT and business goals, improved team morale and reduced project risk.</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">What is the main aim of introducing the SPICE standard?</td><td class=\"mono\">Setting out a clear model for process comparison.</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">What is the aim of Six Sigma and how can it help performance?</td><td class=\"mono\">It manages process variations using data and statistical analysis to measure and improve operational performance, by identifying and eliminating defects; the maximum permissible defect is 3.4 per one million opportunities.</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">Which steps involve most contact with the customer?</td><td class=\"mono\">A topic for discussion, not answered in the text.</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">What kind of projects often requires the Waterfall Process?</td><td class=\"mono\">High-risk projects, particularly large defense contracts.</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">What is the function of requirements management in Waterfall?</td><td class=\"mono\">It covers change control, so errors in early steps such as the requirements can still be corrected.</td></tr>\n    <tr><td class=\"mono\">8</td><td class=\"mono\">What is agile development mainly based on?</td><td class=\"mono\">It is built on the foundation of iterative development and uses feedback, rather than planning, as its primary control mechanism.</td></tr>\n    <tr><td class=\"mono\">9</td><td class=\"mono\">What condition must coding fulfill before it can be completed?</td><td class=\"mono\">Coding is complete when all the tests pass and the programmers cannot think of any more tests that are needed.</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The further exercises ask two things. First, students work in two teams, A and B, where group A are the customers and group B the developers, and they imagine how the iterative process works on any application, for example building a house, simulate it, and prepare a very short report summing up the negotiations between the teams. Second, prepare a comparison between iterative and waterfall processes in table form, and answer which features of these techniques you think are better, and which ones you use and why.</p>\n  </div>\n  <div class=\"ar\">التمارين الإضافية بتطلب حاجتين. الأولى إن الطلبة يشتغلوا في فريقين A و B، فريق A هم العملاء وفريق B هم المطورين، ويتخيلوا إزاي العملية التكرارية بتشتغل على أي تطبيق، مثلًا بناء بيت، ويعملوا محاكاة لها، ويجهزوا تقرير قصير جدًا يلخص المفاوضات بين الفريقين. والتانية إنك تجهز مقارنة بين العمليات التكرارية والـ waterfall في شكل جدول، وتجاوب: أنهي خصائص في الطريقتين شايفها أحسن، وأنهي واحدة بتستخدمها وليه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The possible topics for discussion are: do you agree with the critics of the iterative processes, what are the steps of software development that are indispensable for creating a good academic project, and imagine you are the manager of a team of several people, write the outline of a project you have heard about during your studies and say how you would divide the work within your team to make the final product perfect.</p>\n  </div>\n  <div class=\"ar\">وموضوعات النقاش المحتملة: هل توافق منتقدي العمليات التكرارية، وإيه خطوات تطوير البرمجيات اللي مفيش غنى عنها لعمل مشروع أكاديمي كويس، وتخيل إنك مدير فريق من كذا شخص واكتب مخطط مشروع سمعت عنه في دراستك وقول هتقسم الشغل في فريقك إزاي عشان المنتج النهائي يطلع ممتاز.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: the article Software Development Process, in English for Computer Science, Dr Heba Kandil, 2026-2027.</p>\n  </div>\n  <div class=\"ar\">المصدر: مقال Software Development Process في كتاب الإنجليزية لعلوم الحاسب للدكتورة هبة قنديل ٢٠٢٦-٢٠٢٧.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A software development process is:",
     "qAr": "عملية تطوير البرمجيات هي:",
     "opts": [
      "a structure imposed on the development of a software product",
      "a programming language",
      "a testing tool",
      "a hardware design"
     ],
     "optsAr": [
      "هيكل مفروض على تطوير منتج برمجي",
      "لغة برمجة",
      "أداة اختبار",
      "تصميم هاردوير"
     ],
     "a": 0,
     "why": "A structure imposed on development; synonyms are software life cycle and software process.",
     "whyAr": "هيكل مفروض على التطوير، ومرادفاتها software life cycle و software process.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "The international standard for selecting, implementing and monitoring the software life cycle is:",
     "qAr": "المعيار الدولي لاختيار وتنفيذ ومتابعة دورة حياة البرمجيات هو:",
     "opts": [
      "ISO 9000",
      "ISO 12207",
      "ISO 15504",
      "CMMI"
     ],
     "optsAr": [
      "ISO 9000",
      "ISO 12207",
      "ISO 15504",
      "CMMI"
     ],
     "a": 1,
     "why": "ISO 12207.",
     "whyAr": "ISO 12207.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "Independent assessments of CMM grade organizations on:",
     "qAr": "التقييمات المستقلة للـ CMM بتقيّم المنظمات على:",
     "opts": [
      "the quality of the software produced",
      "how well they follow their defined processes",
      "the size of the team",
      "the number of customers"
     ],
     "optsAr": [
      "جودة البرمجيات المنتجة",
      "مدى التزامها بالعمليات اللي عرّفتها",
      "حجم الفريق",
      "عدد العملاء"
     ],
     "a": 1,
     "why": "Not on the quality of the processes or the software.",
     "whyAr": "مش على جودة العمليات ولا البرمجيات.",
     "sec": "standards"
    },
    {
     "type": "mc",
     "q": "CMM is gradually being replaced by:",
     "qAr": "الـ CMM بيتم استبداله تدريجيًا بـ:",
     "opts": [
      "SPICE",
      "CMMI",
      "Six Sigma",
      "XP"
     ],
     "optsAr": [
      "SPICE",
      "CMMI",
      "Six Sigma",
      "XP"
     ],
     "a": 1,
     "why": "CMMI.",
     "whyAr": "CMMI.",
     "sec": "standards"
    },
    {
     "type": "mc",
     "q": "SPICE is also known as:",
     "qAr": "الـ SPICE معروف كمان بـ:",
     "opts": [
      "Software Process Improvement and Capability Determination",
      "Standard Process Inspection Code Engine",
      "Software Program Interface Control Element",
      "System Process Integration Capability Evaluation"
     ],
     "optsAr": [
      "Software Process Improvement and Capability Determination",
      "Standard Process Inspection Code Engine",
      "Software Program Interface Control Element",
      "System Process Integration Capability Evaluation"
     ],
     "a": 0,
     "why": "ISO 15504 is SPICE.",
     "whyAr": "الـ ISO 15504 هو SPICE.",
     "sec": "standards"
    },
    {
     "type": "mc",
     "q": "The main aim of the SPICE standard is:",
     "qAr": "الهدف الأساسي لمعيار SPICE:",
     "opts": [
      "writing code faster",
      "setting out a clear model for process comparison",
      "reducing hardware cost",
      "training users"
     ],
     "optsAr": [
      "كتابة كود أسرع",
      "وضع موديل واضح لمقارنة العمليات",
      "تقليل تكلفة الهاردوير",
      "تدريب المستخدمين"
     ],
     "a": 1,
     "why": "A clear model for process comparison.",
     "whyAr": "موديل واضح لمقارنة العمليات.",
     "sec": "standards"
    },
    {
     "type": "mc",
     "q": "Six Sigma works by:",
     "qAr": "الـ Six Sigma بيشتغل بـ:",
     "opts": [
      "identifying and eliminating defects in manufacturing and service processes",
      "hiring more developers",
      "writing more tests",
      "shortening meetings"
     ],
     "optsAr": [
      "تحديد العيوب وإزالتها في عمليات التصنيع والخدمات",
      "توظيف مطورين أكتر",
      "كتابة اختبارات أكتر",
      "تقصير الاجتماعات"
     ],
     "a": 0,
     "why": "Data and statistical analysis to measure and improve operational performance.",
     "whyAr": "بيانات وتحليل إحصائي لقياس وتحسين الأداء التشغيلي.",
     "sec": "standards"
    },
    {
     "type": "mc",
     "q": "The maximum permissible defect in Six Sigma is:",
     "qAr": "الحد الأقصى المسموح للعيوب في Six Sigma:",
     "opts": [
      "3.4 per one thousand",
      "3.4 per one million opportunities",
      "34 per one million",
      "0.34 per one hundred"
     ],
     "optsAr": [
      "٣.٤ في الألف",
      "٣.٤ في كل مليون فرصة",
      "٣٤ في المليون",
      "٠.٣٤ في المية"
     ],
     "a": 1,
     "why": "3.4 per one million opportunities.",
     "whyAr": "٣.٤ في كل مليون فرصة.",
     "sec": "standards"
    },
    {
     "type": "mc",
     "q": "The first step in designing new software is often:",
     "qAr": "أول خطوة في تصميم برنامج جديد غالبًا:",
     "opts": [
      "testing",
      "Domain Analysis",
      "deployment",
      "maintenance"
     ],
     "optsAr": [
      "الاختبار",
      "تحليل المجال Domain Analysis",
      "النشر",
      "الصيانة"
     ],
     "a": 1,
     "why": "Investigating the domain of the software.",
     "whyAr": "دراسة مجال البرنامج.",
     "sec": "steps1"
    },
    {
     "type": "mc",
     "q": "Domain Analysis matters because analysts must:",
     "qAr": "تحليل المجال مهم لأن المحللين لازم:",
     "opts": [
      "speak the domain terminology or they are not taken seriously",
      "write the code themselves",
      "avoid the customer",
      "skip the requirements"
     ],
     "optsAr": [
      "يتكلموا بمصطلحات المجال وإلا مش هياخدوهم بجدية",
      "يكتبوا الكود بنفسهم",
      "يتجنبوا العميل",
      "يتخطوا المتطلبات"
     ],
     "a": 0,
     "why": "Otherwise they will not be taken seriously.",
     "whyAr": "وإلا مش هياخدوا بجدية.",
     "sec": "steps1"
    },
    {
     "type": "mc",
     "q": "The most important task in creating a software product is:",
     "qAr": "أهم مهمة في إنشاء منتج برمجي:",
     "opts": [
      "extracting the requirements",
      "choosing a language",
      "buying hardware",
      "writing documentation"
     ],
     "optsAr": [
      "استخراج المتطلبات",
      "اختيار لغة",
      "شراء هاردوير",
      "كتابة التوثيق"
     ],
     "a": 0,
     "why": "Customers know what they want, but not what software should do.",
     "whyAr": "العملاء عارفين عايزين إيه، لكن مش عارفين البرنامج لازم يعمل إيه.",
     "sec": "steps1"
    },
    {
     "type": "mc",
     "q": "Frequently demonstrating live code helps to:",
     "qAr": "عرض كود شغال بشكل متكرر بيساعد في:",
     "opts": [
      "reduce the risk that the requirements are incorrect",
      "reduce cost of hardware",
      "shorten the training",
      "avoid testing"
     ],
     "optsAr": [
      "تقليل خطر إن المتطلبات تكون غلط",
      "تقليل تكلفة الهاردوير",
      "تقصير التدريب",
      "تجنب الاختبار"
     ],
     "a": 0,
     "why": "It reduces the risk of incorrect requirements.",
     "whyAr": "بيقلل خطر المتطلبات الغلط.",
     "sec": "steps1"
    },
    {
     "type": "mc",
     "q": "Specifications are most important for:",
     "qAr": "المواصفات أهم حاجة لـ:",
     "opts": [
      "internal comments",
      "external interfaces that must remain stable",
      "the marketing plan",
      "the team schedule"
     ],
     "optsAr": [
      "التعليقات الداخلية",
      "الواجهات الخارجية اللي لازم تفضل مستقرة",
      "خطة التسويق",
      "جدول الفريق"
     ],
     "a": 1,
     "why": "External interfaces that must remain stable.",
     "whyAr": "الواجهات الخارجية اللي لازم تفضل مستقرة.",
     "sec": "steps1"
    },
    {
     "type": "mc",
     "q": "Architecture is concerned with:",
     "qAr": "المعمارية بتشغل بالها بـ:",
     "opts": [
      "an abstract representation of the system and meeting present and future requirements",
      "writing the code",
      "testing units",
      "training users"
     ],
     "optsAr": [
      "تمثيل مجرّد للنظام وتحقيق المتطلبات الحالية والمستقبلية",
      "كتابة الكود",
      "اختبار الوحدات",
      "تدريب المستخدمين"
     ],
     "a": 0,
     "why": "It also covers interfaces to other software, hardware and the host OS.",
     "whyAr": "وكمان بتغطي الواجهات مع برمجيات تانية والهاردوير ونظام التشغيل.",
     "sec": "steps1"
    },
    {
     "type": "mc",
     "q": "Reducing a design to code is:",
     "qAr": "تحويل التصميم لكود:",
     "opts": [
      "the largest portion of the job",
      "the most obvious part but not necessarily the largest",
      "not part of the job",
      "only done by testers"
     ],
     "optsAr": [
      "أكبر جزء في الشغل",
      "أوضح جزء لكن مش بالضرورة الأكبر",
      "مش جزء من الشغل",
      "بيعملها المختبرين بس"
     ],
     "a": 1,
     "why": "The most obvious part, not necessarily the largest.",
     "whyAr": "أوضح جزء، مش بالضرورة الأكبر.",
     "sec": "steps2"
    },
    {
     "type": "mc",
     "q": "Documentation is most important for:",
     "qAr": "التوثيق أهم حاجة لـ:",
     "opts": [
      "external interfaces",
      "the sales team",
      "the office network",
      "the payroll"
     ],
     "optsAr": [
      "الواجهات الخارجية",
      "فريق البيع",
      "شبكة المكتب",
      "الرواتب"
     ],
     "a": 0,
     "why": "And it is often overlooked.",
     "whyAr": "وكتير بيتغافلوا عنه.",
     "sec": "steps2"
    },
    {
     "type": "mc",
     "q": "A large percentage of software projects fail because:",
     "qAr": "نسبة كبيرة من المشاريع بتفشل لأن:",
     "opts": [
      "nobody in the organization ends up using the software",
      "the code is too short",
      "the hardware is new",
      "the tests are automated"
     ],
     "optsAr": [
      "مفيش حد في المنظمة بيستخدم البرنامج في الآخر",
      "الكود قصير أوي",
      "الهاردوير جديد",
      "الاختبارات آلية"
     ],
     "a": 0,
     "why": "Usage, not effort, decides success.",
     "whyAr": "الاستخدام هو اللي بيحدد النجاح، مش المجهود.",
     "sec": "steps2"
    },
    {
     "type": "mc",
     "q": "About what share of software engineering work is maintenance?",
     "qAr": "حوالي كام في المية من شغل هندسة البرمجيات صيانة؟",
     "opts": [
      "20 percent",
      "40 percent",
      "60 percent",
      "90 percent"
     ],
     "optsAr": [
      "٢٠٪",
      "٤٠٪",
      "٦٠٪",
      "٩٠٪"
     ],
     "a": 2,
     "why": "About 60 percent, mostly extending systems, not bug fixing.",
     "whyAr": "حوالي ٦٠ في المية، وأغلبها توسيع أنظمة مش إصلاح أخطاء.",
     "sec": "steps2"
    },
    {
     "type": "mc",
     "q": "Which is the correct first step of the waterfall model?",
     "qAr": "أول خطوة صح في موديل الـ waterfall:",
     "opts": [
      "develop code",
      "state requirements",
      "deploy",
      "test"
     ],
     "optsAr": [
      "تطوير الكود",
      "تحديد المتطلبات",
      "النشر",
      "الاختبار"
     ],
     "a": 1,
     "why": "State requirements, then analyze them.",
     "whyAr": "تحديد المتطلبات وبعدها تحليلها.",
     "sec": "waterfall"
    },
    {
     "type": "mc",
     "q": "Waterfall is used in:",
     "qAr": "الـ Waterfall بيستخدم في:",
     "opts": [
      "small websites",
      "high-risk projects, particularly large defense contracts",
      "homework",
      "mobile games"
     ],
     "optsAr": [
      "مواقع صغيرة",
      "مشاريع عالية المخاطر، خصوصًا عقود الدفاع الكبيرة",
      "الواجب",
      "ألعاب الموبايل"
     ],
     "a": 1,
     "why": "High-risk projects and large defense contracts.",
     "whyAr": "مشاريع عالية المخاطر وعقود الدفاع الكبيرة.",
     "sec": "waterfall"
    },
    {
     "type": "mc",
     "q": "Requirements management in waterfall provides:",
     "qAr": "إدارة المتطلبات في الـ waterfall بتوفر:",
     "opts": [
      "change control, so early errors can be corrected",
      "automatic coding",
      "free hosting",
      "faster hardware"
     ],
     "optsAr": [
      "التحكم في التغيير، فأخطاء البداية ممكن تتصحح",
      "كتابة كود أوتوماتيك",
      "استضافة مجانية",
      "هاردوير أسرع"
     ],
     "a": 0,
     "why": "It includes change control.",
     "whyAr": "بتشمل التحكم في التغيير.",
     "sec": "waterfall"
    },
    {
     "type": "mc",
     "q": "Studies of DOD-STD-2167 showed that the closer a project follows its process:",
     "qAr": "دراسات DOD-STD-2167 وضّحت إنه كل ما المشروع التزم أكتر بعملية:",
     "opts": [
      "the cheaper it becomes",
      "the more likely it releases features that are not used in their current form",
      "the faster it ships",
      "the fewer people it needs"
     ],
     "optsAr": [
      "كل ما بقى أرخص",
      "كل ما زاد احتمال إنه يطلع features مش مستخدمة في شكلها الحالي",
      "كل ما يشحن أسرع",
      "كل ما يحتاج ناس أقل"
     ],
     "a": 1,
     "why": "More process fidelity meant more unused features.",
     "whyAr": "التزام أكبر بالعملية يعني features غير مستخدمة أكتر.",
     "sec": "waterfall"
    },
    {
     "type": "mc",
     "q": "Iterative development builds:",
     "qAr": "التطوير التكراري بيبني:",
     "opts": [
      "the whole system at once",
      "initially small but ever larger portions",
      "only the documentation",
      "only the tests"
     ],
     "optsAr": [
      "النظام كله مرة واحدة",
      "أجزاء صغيرة في الأول وبتكبر تدريجيًا",
      "التوثيق بس",
      "الاختبارات بس"
     ],
     "a": 1,
     "why": "To uncover issues early.",
     "whyAr": "عشان يكتشف المشاكل بدري.",
     "sec": "iterative"
    },
    {
     "type": "mc",
     "q": "Agile processes use as their primary control mechanism:",
     "qAr": "العمليات الـ Agile بتستخدم كآلية تحكم أساسية:",
     "opts": [
      "planning",
      "feedback",
      "documentation",
      "contracts"
     ],
     "optsAr": [
      "التخطيط",
      "الـ feedback",
      "التوثيق",
      "العقود"
     ],
     "a": 1,
     "why": "Feedback, driven by regular tests and releases.",
     "whyAr": "الـ feedback، وبييجي من اختبارات وإصدارات منتظمة.",
     "sec": "iterative"
    },
    {
     "type": "mc",
     "q": "The main drawback of Agile from a business perspective is:",
     "qAr": "أهم عيب في الـ Agile من ناحية البيزنس:",
     "opts": [
      "it costs more",
      "it does not provide long-term planning capability",
      "it needs more hardware",
      "it cannot be tested"
     ],
     "optsAr": [
      "تكلفته أعلى",
      "مابيقدمش قدرة تخطيط طويل المدى",
      "محتاج هاردوير أكتر",
      "مش ممكن اختباره"
     ],
     "a": 1,
     "why": "No long-term planning capability.",
     "whyAr": "مفيش قدرة تخطيط طويل المدى.",
     "sec": "iterative"
    },
    {
     "type": "mc",
     "q": "In the 2007 survey, accelerated time to market of 10 percent or higher was reported by:",
     "qAr": "في استطلاع ٢٠٠٧، تحسين سرعة الوصول للسوق ١٠ في المية أو أكتر ذكره:",
     "opts": [
      "54 percent",
      "86 percent",
      "90 percent",
      "28 percent"
     ],
     "optsAr": [
      "٥٤٪",
      "٨٦٪",
      "٩٠٪",
      "٢٨٪"
     ],
     "a": 2,
     "why": "90 percent in 2007, up from 86 percent in 2006.",
     "whyAr": "٩٠ في المية في ٢٠٠٧ بعد ٨٦ في المية في ٢٠٠٦.",
     "sec": "survey"
    },
    {
     "type": "mc",
     "q": "Which benefit dropped sharply in 2007 at the 10 percent level?",
     "qAr": "أنهي فايدة نزلت بحدة في ٢٠٠٧ عند مستوى ١٠ في المية؟",
     "opts": [
      "reduced cost",
      "increased productivity",
      "reduced defects",
      "time to market"
     ],
     "optsAr": [
      "تقليل التكلفة",
      "زيادة الإنتاجية",
      "تقليل العيوب",
      "سرعة الوصول للسوق"
     ],
     "a": 0,
     "why": "From 63 percent to 28 percent.",
     "whyAr": "من ٦٣ في المية لـ ٢٨ في المية.",
     "sec": "survey"
    },
    {
     "type": "mc",
     "q": "XP stands for:",
     "qAr": "الـ XP اختصار لـ:",
     "opts": [
      "Extreme Programming",
      "Extra Process",
      "Extended Prototyping",
      "Expert Practice"
     ],
     "optsAr": [
      "Extreme Programming",
      "Extra Process",
      "Extended Prototyping",
      "Expert Practice"
     ],
     "a": 0,
     "why": "The best-known iterative process.",
     "whyAr": "أشهر عملية تكرارية.",
     "sec": "xp"
    },
    {
     "type": "mc",
     "q": "In XP, what comes first?",
     "qAr": "في الـ XP، إيه اللي بييجي الأول؟",
     "opts": [
      "coding",
      "automated tests",
      "design",
      "deployment"
     ],
     "optsAr": [
      "الكود",
      "الاختبارات الآلية",
      "التصميم",
      "النشر"
     ],
     "a": 1,
     "why": "Tests first, to give concrete goals.",
     "whyAr": "الاختبارات الأول، عشان تدي أهداف ملموسة.",
     "sec": "xp"
    },
    {
     "type": "mc",
     "q": "Coding in XP is complete when:",
     "qAr": "الكود في الـ XP بيخلص لما:",
     "opts": [
      "the deadline arrives",
      "all tests pass and no more tests can be thought of",
      "the manager agrees",
      "the design is finished"
     ],
     "optsAr": [
      "الميعاد ييجي",
      "كل الاختبارات تعدي ومفيش اختبارات تانية تتخيلها",
      "المدير يوافق",
      "التصميم يخلص"
     ],
     "a": 1,
     "why": "All tests pass and no more tests are needed.",
     "whyAr": "كل الاختبارات تعدي ومفيش اختبارات تانية.",
     "sec": "xp"
    },
    {
     "type": "mc",
     "q": "TDD requires that:",
     "qAr": "الـ TDD بيطلب إن:",
     "opts": [
      "a unit test be written for a class before the class is written",
      "design comes before tests",
      "tests are written after release",
      "no tests are written"
     ],
     "optsAr": [
      "unit test يتكتب للـ class قبل ما الـ class يتكتب",
      "التصميم قبل الاختبارات",
      "الاختبارات بعد النشر",
      "مفيش اختبارات"
     ],
     "a": 0,
     "why": "Write the test, then code until the class passes.",
     "whyAr": "اكتب الاختبار، وبعدين كود لحد ما الـ class يعدي.",
     "sec": "xp"
    },
    {
     "type": "mc",
     "q": "The main criticism of iterative development is that it:",
     "qAr": "أهم نقد للتطوير التكراري إنه:",
     "opts": [
      "expects the recipient to have the skills of a seasoned developer",
      "costs nothing",
      "cannot be tested",
      "needs no requirements"
     ],
     "optsAr": [
      "بيتوقع من اللي بياخد البرنامج مهارات مطور محترف",
      "مابيكلفش حاجة",
      "مش ممكن اختباره",
      "مش محتاج متطلبات"
     ],
     "a": 0,
     "why": "And it can be expensive if iterations are not small.",
     "whyAr": "وممكن يكون مكلف لو التكرارات مش صغيرة.",
     "sec": "xp"
    }
   ]
  },
  {
   "n": 4,
   "id": "l4",
   "title": "مهارات العرض والعامية الأمريكية",
   "en": "Presentation Skills and Slang American",
   "kicker": "English · Lecture 4",
   "h1": "مهارات العرض: إزاي تجهّز وتقدّم، ونطق العامية الأمريكية",
   "sub": "الجزء الأول: المستمعين، والتحضير والهدف، والمرئيات وخريطة الأفكار، والافتتاحية والجسم والنهاية، ولغة الجسد، والصوت، والتوتر، والنصايح والخمسة P. الجزء التاني: ستاشر نصيحة في نطق العامية الأمريكية.",
   "sections": [
    {
     "id": "intro",
     "title": "مهارة مش موهبة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Part one: a skill, not a talent <span class=\"g\">مهارة مش موهبة</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.1</span>\n  <span class=\"lead\">محدش بيتولد خطيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>People often think of the ability to give a good presentation as being more of a talent than a skill. It would do many of us a lot of comfort to think that there is such a thing as born speakers, because this would easily excuse us from the duty toward ourselves to make an effort to improve our presentation skills. This course is called Presentation Skills because we believe that the ability to give a good presentation is something that people can learn and acquire through observation, practice and hard work. Always remember those good speakers came about by making a conscious effort to be so. Nobody is a born speaker.</p>\n  </div>\n  <div class=\"ar\">الناس كتير بتفكر في القدرة على تقديم عرض كويس على إنها موهبة أكتر منها مهارة. وفكرة إن فيه حاجة اسمها «خطيب مولود» بتريّح ناس كتير، لأنها بتعفيهم من الواجب ناحية نفسهم إنهم يعملوا مجهود يحسّنوا بيه مهارات العرض بتاعتهم. والكورس ده اسمه Presentation Skills لأننا مؤمنين إن القدرة على تقديم عرض كويس حاجة الناس بتتعلمها وتكتسبها بالمشاهدة والتمرين والشغل الجد. وافتكر دايمًا إن الخطباين الشاطرين وصلوا لكده بمجهود واعي. مفيش حد بيتولد خطيب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Because listeners can process far more than any speaker can provide, they have a surplus of processing. What do they do with that surplus? They have a number of choices: they could use it to the benefit of their understanding, analyzing and questioning of the speaker&#39;s speech, or, on the contrary, they can use it to do something that is completely irrelevant to the speech.</p>\n  </div>\n  <div class=\"ar\">ولأن المستمعين بيقدروا يعالجوا معلومات أكتر بكتير من اللي أي متكلم بيقدمه، بيبقى عندهم فايض في المعالجة. وبيروح فين الفايض ده؟ عندهم كذا اختيار: ممكن يستخدموه في صالح فهمهم وتحليلهم وتساؤلهم عن كلام المتكلم، أو العكس، يستخدموه في حاجة مالهاش أي علاقة بالكلام.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">The common belief</td><td class=\"mono\">good presenting is a talent, and some people are born speakers</td></tr>\n    <tr><td class=\"mono\">The course position</td><td class=\"mono\">it is a skill, learned by observation, practice and hard work</td></tr>\n    <tr><td class=\"mono\">Nobody is</td><td class=\"mono\">a born speaker</td></tr>\n    <tr><td class=\"mono\">Listener surplus</td><td class=\"mono\">listeners process more than the speaker provides; they either use it to understand and question, or for something irrelevant</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "listeners",
     "title": "افتكر المستمعين",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Think of your listeners <span class=\"g\">افتكر المستمعين</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.2</span>\n  <span class=\"lead\">نافذة تواصلك ٢.٥ لـ ٥٪.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Listening is much more difficult than reading. Listeners listen somewhere between 25 percent and 50 percent of the time. The information must be taken in on the fly with no backtracking. Short-term memory holds only 5 to 7 points. And people remember only 10 percent of what they hear versus 50 percent of what they read.</p>\n  </div>\n  <div class=\"ar\">الاستماع أصعب بكتير من القراءة. والمستمعين بيسمعوا في حدود ٢٥ لـ ٥٠ في المية من الوقت. والمعلومة لازم تتاخد «على الطاير» من غير رجوع. والذاكرة قصيرة المدى بتشيل من ٥ لـ ٧ نقاط بس. والناس بتفتكر ١٠ في المية بس من اللي بتسمعه، مقابل ٥٠ في المية من اللي بتقراه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If your audience only listens part of the time and remembers only 10 percent of what they hear, then your window of communication is around 2.5 percent to 5.0 percent of your total presentation time. Therefore: pity your poor listeners, and do everything you can to help your listeners to listen and remember.</p>\n  </div>\n  <div class=\"ar\">ولو جمهورك بيسمع جزء من الوقت بس وبيفتكر ١٠ في المية من اللي سمعه، فنافذة تواصلك حوالي ٢.٥ لـ ٥ في المية من وقت العرض كله. عشان كده: ارحم مستمعينك المساكين، واعمل كل حاجة تقدر عليها تساعدهم يسمعوا ويفتكروا.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Why do we fail to listen? The slides list: predicting what is to be said and switching off, the topic being very complex to catch, the topic being extremely simple, being tired or worried, physical noise, linguistic noise, and the speaker having problems in communicating with his attendees.</p>\n  </div>\n  <div class=\"ar\">وليه بنفشل في الاستماع؟ السلايدات بتعدّد: إن الواحد يتوقع اللي هيتراح ويقفل دماغه، أو الموضوع معقد جدًا لدرجة إنه مايتلقطش، أو الموضوع بسيط جدًا، أو الواحد تعبان أو قلقان، أو ضوضاء مادية، أو ضوضاء لغوية، أو إن المتكلم نفسه عنده مشكلة في التواصل مع الحضور.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Listening vs reading</td><td class=\"mono\">listening is much more difficult</td></tr>\n    <tr><td class=\"mono\">How much they listen</td><td class=\"mono\">25 percent to 50 percent of the time</td></tr>\n    <tr><td class=\"mono\">No backtracking</td><td class=\"mono\">information is taken in on the fly</td></tr>\n    <tr><td class=\"mono\">Short-term memory</td><td class=\"mono\">holds only 5 to 7 points</td></tr>\n    <tr><td class=\"mono\">Remembering</td><td class=\"mono\">10 percent of what they hear, 50 percent of what they read</td></tr>\n    <tr><td class=\"mono\">Communication window</td><td class=\"mono\">about 2.5 percent to 5.0 percent of the presentation time</td></tr>\n    <tr><td class=\"mono\">Why we fail to listen</td><td class=\"mono\">prediction and switch off, complex topic, too simple topic, tired or worried, physical noise, linguistic noise, a speaker who cannot communicate</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These percentages come from Mehrabian's studies of how listeners judge a speaker's feelings when the words, the tone and the face disagree. They apply to that narrow case only, not to presentations in general, so they cannot be used to argue that content matters least.</p>\n  </div>\n  <div class=\"ar\">النسب دي جاية من دراسات مهرابيان عن إزاي المستمع بيحكم على مشاعر المتكلم لما الكلام ونبرة الصوت وتعبير الوش يتعارضوا. بتنطبق على الحالة الضيقة دي بس، مش على العروض التقديمية بشكل عام، فمينفعش تستخدمها عشان تقول إن المحتوى أقل حاجة بتفرق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Factor</th><th>Percentage</th></tr>\n    <tr><td class=\"mono\">Appearance and visuals</td><td class=\"mono\">55%</td></tr>\n    <tr><td class=\"mono\">Voice</td><td class=\"mono\">38%</td></tr>\n    <tr><td class=\"mono\">Content</td><td class=\"mono\">7%</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "preparation",
     "title": "التحضير والهدف",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Preparation and objective <span class=\"g\">التحضير والهدف</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.3</span>\n  <span class=\"lead\">جهّز أو استعد للفشل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It is imperative to prepare for your presentation very well. If preparation is overlooked, it is most likely that the presentation will not be successful, especially for the novice speaker who needs a confidence boost with the comfort of knowing his stuff beforehand. Even an experienced speaker would tell you that presentations that are prepared carefully would deliver better results than unprepared or impromptu speeches. Fail to prepare, prepare to fail.</p>\n  </div>\n  <div class=\"ar\">لازم تحضّر لعرضك كويس جدًا. ولو التحضير اتغافل، فأغلب الظن إن العرض مش هينجح، خصوصًا للمتكلم المبتدئ اللي محتاج دفعة ثقة ومعاه راحة إنه عارف موضوعه من قبلها. وحتى المتكلم الخبير هيقولك إن العروض اللي اتحضّرت بعناية بتدي نتايج أحسن من الكلام غير المحضّر أو المرتجل. جهّز أو استعد للفشل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Depending on the objective that you want to deliver, your target audience, level of formality and purpose of presentation, you should decide on the shape or form of your presentation. For example, showing a new line of production for the top management of your company would require a presentation that basically informs, while a presentation given to kids in a nursery is intended basically to entertain. The different presentation styles are: persuade, inform, negotiate, motivate, entertain.</p>\n  </div>\n  <div class=\"ar\">وحسب الهدف اللي عايز توصله، وجمهورك المستهدف، ومستوى الرسمية، والغرض من العرض، تحدد شكل العرض بتاعك. مثلًا عرض خط إنتاج جديد للإدارة العليا في شركتك بيحتاج عرض هدفه الأساسي إنه يعلم، بينما عرض لولاد في حضانة هدفه الأساسي إنه يسلّي. وأنماط العرض المختلفة هي: الإقناع، والإعلام، والتفاوض، والتحفيز، والتسلية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Objective clarification: identify the required output of your presentation, select the proper presentation style that would best fit your objectives, and your objective should be SMART: Specific, Measurable, Achievable, Realistic and Timed.</p>\n  </div>\n  <div class=\"ar\">توضيح الهدف: حدد المخرج المطلوب من عرضك، واختار نمط العرض اللي يناسب أهدافك، وهدفك لازم يكون SMART: محدد، وقابل للقياس، وقابل للتحقيق، وواقعي، ومحدد بوقت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Identifying your target audience: your target audience should be a major factor in preparing your presentation. The success of your presentation is determined by the level of acceptance and understanding of your audience to your presentation. To identify your audience a series of sequential questions should be adopted, and through the answers you would be able to set your objective. You want your audience to focus on what you present, not the way you present it.</p>\n  </div>\n  <div class=\"ar\">تحديد الجمهور المستهدف: جمهورك لازم يكون عامل أساسي في تحضير العرض. ونجاح عرضك بيتحدد بمستوى قبول جمهورك وفهمه ليه. وعشان تحدد جمهورك لازم تمشي على سلسلة أسئلة متتابعة، وبإجاباتها تقدر تحدد هدفك. وإنت عايز جمهورك يركّز على اللي بتقدمه، مش على طريقة تقديمه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Preparation</td><td class=\"mono\">imperative; unprepared or impromptu speeches give worse results</td></tr>\n    <tr><td class=\"mono\">Novice speaker</td><td class=\"mono\">needs a confidence boost by knowing his stuff beforehand</td></tr>\n    <tr><td class=\"mono\">The rule</td><td class=\"mono\">fail to prepare, prepare to fail</td></tr>\n    <tr><td class=\"mono\">Styles</td><td class=\"mono\">persuade, inform, negotiate, motivate, entertain</td></tr>\n    <tr><td class=\"mono\">Example inform</td><td class=\"mono\">a new production line for top management</td></tr>\n    <tr><td class=\"mono\">Example entertain</td><td class=\"mono\">a presentation to kids in a nursery</td></tr>\n    <tr><td class=\"mono\">SMART</td><td class=\"mono\">Specific, Measurable, Achievable, Realistic, Timed</td></tr>\n    <tr><td class=\"mono\">Audience</td><td class=\"mono\">a major factor; success depends on their acceptance and understanding</td></tr>\n    <tr><td class=\"mono\">The aim</td><td class=\"mono\">focus on what you present, not the way you present it</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "visuals",
     "title": "المرئيات وخريطة الأفكار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Visuals and the map of ideas <span class=\"g\">المرئيات وخريطة الأفكار</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.4</span>\n  <span class=\"lead\">واضح ومرئي وبسيط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Visuals must be clear: instantly recognizable in context to your verbal message, focused on one idea per slide, and directly related to the communication objective. They must be visible: you have to be able to see it to believe it, and visuals should be legible to the most distant viewer. And they must be simple: eliminate extraneous information. Your visuals should support your communication objectives, enhance your verbal message and not detract from it, and set the tone and emotional content of the verbal message. Good visuals are clear, visible and simple.</p>\n  </div>\n  <div class=\"ar\">المرئيات لازم تكون واضحة: تتعرّف عليها فورًا في سياق كلامك، وكل سلايد فيها فكرة واحدة، ومتعلقة مباشرة بهدف التواصل. ولازم تكون مرئية: لازم تشوفها عشان تصدّقها، ولازم تكون مقروءة لأبعد واحد في الجمهور. ولازم تكون بسيطة: شيل أي معلومة زيادة. والمرئيات بتاعتك لازم تدعم أهداف التواصل، وتقوّي كلامك مش تضعّفه، وتحدد نبرة الكلام والمحتوى العاطفي. والمرئيات الكويسة واضحة ومرئية وبسيطة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Having set your objective together with an understanding of your target audience, you then need to start developing your presentation. Start by developing a map of ideas, also very often referred to as a brain dump. Arrange for yourself a number of sessions when you can have some quiet, place your objective written before you, and allow yourself to think of all the relevant ideas to your presentation topic. At this point you should not rule out any ideas. Prepare a piece of paper and have a pen in your hand as you think, and once any idea comes to your mind, scribble it quickly on your sheet of paper. Your objective at this stage is to capture all the possible thoughts related to the subject.</p>\n  </div>\n  <div class=\"ar\">بعد ما تحدد هدفك وتفهم جمهورك، تبدأ تطوّر العرض. ابدأ بخريطة أفكار، واللي بتتسمى كمان brain dump. رتّب لنفسك كذا جلسة هادية، وحط هدفك مكتوب قدامك، وسيب نفسك تفكر في كل الأفكار المتعلقة بموضوع العرض. وفي المرحلة دي ماتستبعدش أي فكرة. جهّز ورقة وقلم وإنت بتفكر، وأول ما أي فكرة تيجي في دماغك اكتبها بسرعة على الورقة. هدفك في المرحلة دي إنك تلتقط كل الأفكار الممكنة المتعلقة بالموضوع.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Selection: having allowed yourself to dump all your ideas on paper, now comes the assessment and selection stage. You will have to think very carefully of each scribble, you might find yourself grouping the ideas and then weighing them against one another. In any case you will have to make sure that whatever you include in your presentation will be relevant to your objective and your audience, and can be well-defended. Remember that it is quality, not quantity, that counts, so do not try to squeeze as many points as you can into the presentation simply because your map of ideas was rich enough to contain so many points. Be selective in what you will ultimately include. At the end of the preparation exercise you should end up with a list of points that shall be discussed in your presentation, and the next step is to give them the context by building your talk.</p>\n  </div>\n  <div class=\"ar\">الاختيار: بعد ما سيبت نفسك ترمي كل أفكارك على الورق، بييجي دور التقييم والاختيار. هتفكر بعناية في كل شخبطة، وممكن تلاقي نفسك بتجمّع الأفكار وبتوزنها ضد بعضها. وفي كل الحالات لازم تتأكد إن كل اللي هتحطه في العرض متعلق بهدفك وجمهورك، وتقدر تدافع عنه. وافتكر إن اللي بيتحسب هو الجودة مش الكمية، فمتجهدش نفسك تحشر أكبر عدد من النقاط في العرض لمجرد إن خريطة أفكارك كانت غنية. كون انتقائي في اللي هتضمّنه في الآخر. وفي آخر تمرين التحضير لازم تطلع بقايمة نقاط هتتناقش في العرض، والخطوة اللي بعدها إنك تديها السياق ببناء الكلام.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Clear</td><td class=\"mono\">recognizable in context, one idea per slide, related to the objective</td></tr>\n    <tr><td class=\"mono\">Visible</td><td class=\"mono\">legible to the most distant viewer</td></tr>\n    <tr><td class=\"mono\">Simple</td><td class=\"mono\">eliminate extraneous information</td></tr>\n    <tr><td class=\"mono\">Visuals should</td><td class=\"mono\">support the objective, enhance the message, set tone and emotion</td></tr>\n    <tr><td class=\"mono\">Map of ideas</td><td class=\"mono\">also called a brain dump; quiet sessions, objective in front of you</td></tr>\n    <tr><td class=\"mono\">Rule at that stage</td><td class=\"mono\">do not rule out any idea; scribble every idea quickly</td></tr>\n    <tr><td class=\"mono\">Selection</td><td class=\"mono\">group and weigh ideas; keep what is relevant and defensible</td></tr>\n    <tr><td class=\"mono\">Quality not quantity</td><td class=\"mono\">do not squeeze points in because the map was rich</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "opening",
     "title": "بناء العرض والافتتاحية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Building the talk and the opening <span class=\"g\">بناء العرض والافتتاحية</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.5</span>\n  <span class=\"lead\">أول انطباع بيفضل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Presentations and reports are ways of communicating ideas and information to a group. But unlike a report, a presentation carries the speaker&#39;s personality better and allows immediate interaction between all the participants. A good presentation has content, which contains information that people need, but unlike reports, which are read at the reader&#39;s own pace, presentations must account for how much information the audience can absorb in one sitting. And it has structure: a logical beginning, middle and end, sequenced and paced so that the audience can understand it. Whereas reports have appendices and footnotes to guide the reader, the speaker must be careful not to lose the audience when wandering from the main point. Any presentation structure is composed of an opening, a body and a closing.</p>\n  </div>\n  <div class=\"ar\">العروض والتقارير طرق لتوصيل أفكار ومعلومات لمجموعة. لكن على عكس التقرير، العرض بيوصّل شخصية المتكلم أحسن وبيسمح بتفاعل فوري بين كل المشاركين. والعرض الكويس فيه محتوى، وهو معلومات الناس محتاجاها، لكن على عكس التقارير اللي بتتقرأ بسرعة القارئ نفسه، العرض لازم يحسب كمية المعلومات اللي الجمهور يقدر يستوعبها في قعدة واحدة. وفيه هيكل: بداية منطقية ووسط ونهاية، مرتبين بإيقاع يخلي الجمهور يفهم. وبينما التقارير فيها ملاحق وحواشي ترشد القارئ، المتكلم لازم يخلي باله مايضيّعش الجمهور لما يبعد عن النقطة الأساسية. وأي هيكل عرض بيتكوّن من افتتاحية وجسم ونهاية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The opening is one of the very critical moments in a presentation. It is common belief that first impressions always last. If that is true, then nothing could be more important to a presentation than those opening moments. To make sure you have invested the opening correctly, check that you include: attention, benefits, credentials, and direction and destination.</p>\n  </div>\n  <div class=\"ar\">الافتتاحية واحدة من أهم اللحظات الحرجة في العرض. والاعتقاد الشايع إن أول انطباع بيفضل. ولو ده صح، فمفيش حاجة أهم في العرض من لحظاته الأولى. وعشان تتأكد إنك استثمرت الافتتاحية صح، شيك إنك حاطط فيها: لفت الانتباه، والفوايد، والمؤهلات، والاتجاه والوجهة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Attention: to make a slide stand out, change the font or background. Benefits: people need to realize the benefit they will gain by listening to you; if you make it clear at the start what benefit they are to expect, that is a good incentive for them to keep listening, but you have to mention a benefit relevant to this particular group of people, which you should have found out if you researched your audience. Credentials: people need to put their trust in you in order to listen to you. If you approach an audience who do not know you, they will be wondering who you are and whether you are qualified to talk about the subject. It is normal for them to question your knowledge and experience in order to decide whether to believe you, so it is sometimes advisable at the beginning to satisfy this curiosity by mentioning your credentials in relation to the topic. Direction and destination: set their expectation on the content of your presentation. It is best to outline your presentation at the very beginning than to have them wondering by the end why you have not discussed something they expected. Giving your audience an outline helps them see the big picture, and they will be more relaxed throughout the presentation by knowing which part you have reached. Many speakers fall into the mistake of getting so caught up in fine details that they forget to mention the purpose of the presentation, and they have everybody wondering halfway through what this is all about.</p>\n  </div>\n  <div class=\"ar\">لفت الانتباه: عشان السلايد تبان، غيّر الخط أو الخلفية. والفوايد: الناس محتاجة تدرك الفايدة اللي هتكسبها من سماعك، ولو وضّحت من الأول الفايدة اللي مستنياها، ده حافز كويس إنهم يفضلوا سامعين، بس لازم تذكر فايدة متعلقة بالناس دول بالتحديد، واللي كان المفروض تكتشفها لو درست جمهورك. والمؤهلات: الناس محتاجة تحط ثقتها فيك عشان تسمعك، ولو بتتكلم لجمهور مايعرفكش هيتساءلوا إنت مين وهل إنت مؤهل تتكلم في الموضوع، ومن الطبيعي إنهم يشككوا في معرفتك وخبرتك عشان يقرروا يصدقوك ولا لأ، فساعات يستحسن في البداية إنك تشبع الفضول ده بذكر مؤهلاتك المتعلقة بموضوع الكلام. والاتجاه والوجهة: حدد توقعاتهم عن محتوى العرض، والأفضل إنك تعرض مخطط العرض من الأول بدل ما يسألوا في الآخر ليه ماتكلمتش في حاجة كانوا مستنيينها. وإعطاء الجمهور مخطط بيساعدهم يشوفوا الصورة الكبيرة، وبيبقوا أهدى طول العرض لأنهم عارفين إنت وصلت فين. وكتير من المتكلمين بيغلطوا لما يغرقوا في تفاصيل صغيرة وينسوا يذكروا غرض العرض، فيبقى الكل في نص العرض بيسأل نفسه ده عن إيه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ways to open a presentation, as the slides show: a question, for example how many of you have an idea regarding the inflation rate in the Egyptian stock market; a quotation, for example one may smile, and smile, and be a villain, by William Shakespeare in Hamlet; anecdotes, telling a short story, preferably a personal one; shock openings, for example regardless of your respectable presence here, I am sorry to say, you guys are wasting your time, unless; and historical background, for example 20 years ago, when I last visited this place, this place was nothing but desert area.</p>\n  </div>\n  <div class=\"ar\">وطرق افتتاح العرض زي ما السلايدات بتوضح: سؤال، مثلًا كام واحد فيكم عنده فكرة عن معدل التضخم في البورصة المصرية؛ أو اقتباس، مثلًا «الواحد ممكن يبتسم ويبتسم ويبقى شرير» لويليام شكسبير من هاملت؛ أو حكاية قصيرة، ويفضّل شخصية؛ أو افتتاحية صادمة، مثلًا «بغض النظر عن حضوركم المحترم هنا، أنا آسف أقول إنكم بتضيعوا وقتكم، إلا لو»؛ أو خلفية تاريخية، مثلًا «من ٢٠ سنة لما زرت المكان ده آخر مرة، كان صحرا مفيش فيه حاجة».</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Opening must contain</td><td class=\"mono\">attention, benefits, credentials, direction and destination</td></tr>\n    <tr><td class=\"mono\">Attention</td><td class=\"mono\">change the font or background to make a slide stand out</td></tr>\n    <tr><td class=\"mono\">Benefits</td><td class=\"mono\">state the benefit, and make it relevant to this group</td></tr>\n    <tr><td class=\"mono\">Credentials</td><td class=\"mono\">mention your qualification in relation to the topic</td></tr>\n    <tr><td class=\"mono\">Direction and destination</td><td class=\"mono\">outline the presentation so they see the big picture</td></tr>\n    <tr><td class=\"mono\">Opening types</td><td class=\"mono\">question, quotation, anecdote, shock opening, historical background</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "body",
     "title": "الجسم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The body <span class=\"g\">الجسم</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.6</span>\n  <span class=\"lead\">خمس هياكل للكلام.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The body of your presentation is the first thing you should give some thought. With your map of ideas at hand you are set to start. The map of ideas should set the framework for your talk. Do not stray into side issues that would waste time and confuse your audience. During your talk it is always advisable to summarize your point after spending some time on developing it, so you ensure that you have driven the message correctly. You will also need a structure to follow.</p>\n  </div>\n  <div class=\"ar\">جسم العرض هو أول حاجة المفروض تفكر فيها. وخريطة الأفكار في إيدك تبدأ. وخريطة الأفكار هي اللي تحدد إطار الكلام. وماتتوهش في موضوعات جانبية بتضيع وقت وتلخبط الجمهور. وأثناء كلامك دايمًا يستحسن إنك تلخّص النقطة بعد ما تصرف وقت في تطويرها، عشان تتأكد إنك وصّلت الرسالة صح. وهتحتاج كمان هيكل تمشي عليه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>There are many different possible structures to base a speech or an argument on. Problem and solution structure: present the problem then its solution, very common. Chronological structure: by order of time. Topical structure: each topic is discussed independently with clear cut lines and announcement by the speaker. Spatial structure: general to particular or particular to general. Theory and practice structure: present the theory first and then show how it can be applied, very common in scientific lectures and presentations.</p>\n  </div>\n  <div class=\"ar\">فيه هياكل كتير ممكن تبني عليها كلامك أو حجتك. هيكل المشكلة والحل: اعرض المشكلة وبعدين حلها، وهو شايع جدًا. والهيكل الزمني: بترتيب الوقت. والهيكل الموضوعي: كل موضوع بيتناقش لوحده بخطوط واضحة وإعلان من المتكلم. والهيكل المكاني: من العام للخاص أو من الخاص للعام. وهيكل النظرية والتطبيق: اعرض النظرية الأول وبعدين وضّح إزاي تتطبق، وهو شايع جدًا في المحاضرات والعروض العلمية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Some aspects should be considered in your body. Organize: provide structure and framework for the data you will present, list points to be covered and provide a road map of how you will get there. Illustrate: help listeners to visualize, convert data to information, paint a picture, tell a story, make comparisons. Repeat: improve audience reception of data, remember that listeners listen only 25 to 50 percent of the time, and repetition often suggests importance.</p>\n  </div>\n  <div class=\"ar\">وفيه جوانب لازم تراعيها في الجسم. التنظيم: وفّر هيكل وإطار للبيانات اللي هتعرضها، وعدّد النقاط اللي هتتغطى، ووفّر خريطة طريق توضح إزاي توصلها. والتوضيح: ساعد المستمعين يتخيلوا، وحوّل البيانات لمعلومات، وارسم صورة، واحكي حكاية، واعمل مقارنات. والتكرار: حسّن استقبال الجمهور للبيانات، وافتكر إن المستمعين بيسمعوا ٢٥ لـ ٥٠ في المية بس من الوقت، والتكرار كتير بيوحي بالأهمية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Structure</th><th>How it works</th></tr>\n    <tr><td class=\"mono\">Problem / Solution</td><td class=\"mono\">present the problem then its solution, very common</td></tr>\n    <tr><td class=\"mono\">Chronological</td><td class=\"mono\">by order of time</td></tr>\n    <tr><td class=\"mono\">Topical</td><td class=\"mono\">each topic independently, with clear lines and announcement</td></tr>\n    <tr><td class=\"mono\">Spatial</td><td class=\"mono\">general to particular, or particular to general</td></tr>\n    <tr><td class=\"mono\">Theory / Practice</td><td class=\"mono\">theory first, then how it applies, common in science</td></tr>\n    <tr><td class=\"mono\">Organize</td><td class=\"mono\">structure, list of points, a road map</td></tr>\n    <tr><td class=\"mono\">Illustrate</td><td class=\"mono\">visualize, convert data to information, paint a picture, compare</td></tr>\n    <tr><td class=\"mono\">Repeat</td><td class=\"mono\">improves reception; listeners hear 25 to 50 percent; repetition suggests importance</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "closing",
     "title": "النهاية والتقديم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The closing and delivery <span class=\"g\">النهاية والتقديم</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.7</span>\n  <span class=\"lead\">متقراش ولا تحفظ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The closing can be a question, a quotation, an anecdote, a summary, or a call for action. Most common delivery methods are reading, memorizing and speaking. Reading: many people revert to reading as the most obvious and easiest method of delivery. Yes, it ensures you have not missed a word you prepared, but will it ensure that each of those words will be communicated effectively to your audience? The answer is no. By reading you miss out on a lot of important factors of a presentation: eye contact, body language and expressive voice.</p>\n  </div>\n  <div class=\"ar\">النهاية ممكن تكون سؤال، أو اقتباس، أو حكاية، أو تلخيص، أو طلب فعل. وأشهر طرق التقديم هي القراءة والحفظ والكلام. القراءة: ناس كتير بترجع للقراءة لأنها أوضح وأسهل طريقة، وصحيح إنها بتضمن إنك ما فوّتتش كلمة جهزتها، لكن هل بتضمن إن كل كلمة تتوصل بفاعلية للجمهور؟ الإجابة لأ. بالقراءة بتفقد عوامل مهمة كتير في العرض: التواصل بالعين، ولغة الجسد، والصوت المعبّر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Memorizing might seem like a good alternative to reading because it allows more freedom of movement and body language by not having a paper in your hand. However, the truth is that memorizing is just another form of reading. It is no better when it comes to natural interaction and good expression, because you would be reading from the back of your mind. You will still sound mechanical, and even worse, you will not have the flexibility to make any spontaneous adaptations to your presentation.</p>\n  </div>\n  <div class=\"ar\">الحفظ ممكن يبان بديل كويس للقراءة لأنه بيسمح بحرية حركة ولغة جسد أكتر من غير ورقة في إيدك. لكن الحقيقة إن الحفظ مجرد شكل تاني من القراءة. ومش أحسن في التفاعل الطبيعي والتعبير الكويس، لأنك هتبقى بتقرأ من ورا دماغك. وهتفضل تبان آلي، والأسوأ إنك مش هيكون عندك المرونة تعمل تعديلات تلقائية في عرضك.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Speaking extemporaneously is the recommended method of delivery. It means you are in fact not following a very well-defined script through your presentation, but more conveniently following an outline that guides you through the points to talk about but does not dictate the words you shall be using. Factors affecting the quality of the delivery method include location, culture, duration, number of audience, audience knowledge and physical conditions. A proper delivery means: prepare the presentation, adopt a proper plan, implement your thoughts, a strong opening, rich and clear content, and a memorable closing.</p>\n  </div>\n  <div class=\"ar\">الكلام المرتجل بتحضير، يعني extemporaneously، هو الطريقة الموصى بها. معناها إنك فعليًا مش بتتبع سكريبت محدد جدًا في العرض، لكن بتتبع مخطط يرشدك للنقاط اللي تتكلم فيها من غير ما يفرض عليك الكلمات اللي هتستخدمها. والعوامل اللي بتأثر في جودة طريقة التقديم: المكان، والثقافة، والمدة، وعدد الجمهور، ومعرفة الجمهور، والظروف المادية. والتقديم الصح معناه: تحضّر العرض، وتتبنى خطة مناسبة، وتنفّذ أفكارك، وافتتاحية قوية، ومحتوى غني وواضح، ونهاية تفضل في الذاكرة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Closing options</td><td class=\"mono\">question, quotation, anecdote, summarize, ask for action</td></tr>\n    <tr><td class=\"mono\">Reading</td><td class=\"mono\">misses eye contact, body language and expressive voice</td></tr>\n    <tr><td class=\"mono\">Memorizing</td><td class=\"mono\">another form of reading; mechanical, no flexibility</td></tr>\n    <tr><td class=\"mono\">Recommended</td><td class=\"mono\">speaking extemporaneously, following an outline not a script</td></tr>\n    <tr><td class=\"mono\">Delivery factors</td><td class=\"mono\">location, culture, duration, audience number, audience knowledge, physical conditions</td></tr>\n    <tr><td class=\"mono\">Proper delivery</td><td class=\"mono\">prepared, planned, strong opening, rich content, memorable closing</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "bodylang",
     "title": "لغة الجسد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Body language <span class=\"g\">لغة الجسد</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.8</span>\n  <span class=\"lead\">ابتسامة وعين وإيدين ووقفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One of the easiest ways to create a good first impression is by making use of body language through a smile. A sincere smile delivers a message of a warm welcome, as if to say: I am happy to be here and I am glad you are here too. However, you need to be careful. Sometimes a forced smile can have an adverse effect on your audience. If your smile is not sincere it shall not be a felt smile; it might fall into the category of the false smile or the miserable smile. So do not push yourself too much on smiling if you do not feel like it.</p>\n  </div>\n  <div class=\"ar\">من أسهل الطرق لعمل انطباع أول كويس استخدام لغة الجسد بالابتسامة. والابتسامة الصادقة بتوصل رسالة ترحيب حار، كأنها بتقول: أنا مبسوط إني هنا ومبسوط إنك هنا كمان. لكن لازم تخلي بالك: أحيانًا الابتسامة المتكلفة تأثيرها بيبقى عكسي على الجمهور. ولو ابتسامتك مش صادقة فهي مش «محسوسة»، وممكن تدخل في خانة الابتسامة الكاذبة أو البائسة. فمتجهدش نفسك في الابتسام لو مش حاسس بيها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Eye contact is another very effective element of body language. By being able to look your audience in the eye you give the message that you have an interest in reaching out to them and communicating with them, that you are confident and have things under control, and that you are sincere, because the expression in your eyes will help convey whatever message you are making very effectively. But what do we mean by looking your audience in the eye? Your audience is not one person. There are typically quite a few people in the presentation, so you will have to try to establish eye contact with as many of them, usually collectively in one direction then in another. In all cases you should not allow yourself to fall into the common mistake of looking at a single person during your talk, even if looking at them gives you comfort or reassurance, because the rest of your audience are entitled to the same interest from you. Avoid eye movement that is short and jerky. Eye contact is considered established when it lasts for 2 to 3 seconds, and jerky glances will project an unconfident and apprehensive character.</p>\n  </div>\n  <div class=\"ar\">التواصل بالعين عنصر تاني فعال جدًا في لغة الجسد. ولما تقدر تبص لجمهورك في عينه، بتبعت رسالة إنك مهتم توصل لهم وتتكلم معاهم، وإنك واثق وإيدك على الموضوع، وإنك صادق، لأن التعبير في عينيك بيساعد في توصيل رسالتك بفاعلية. لكن يعني إيه تبص لجمهورك في عينه؟ جمهورك مش شخص واحد، وفيه عادةً ناس كتير في العرض، فلازم تحاول تعمل تواصل بالعين مع أكبر عدد منهم، غالبًا بشكل جماعي في اتجاه وبعدين في اتجاه تاني. وفي كل الحالات ماتسمحش لنفسك تقع في الغلطة الشايعة إنك تبص لشخص واحد طول كلامك، حتى لو البص ليه بيريّحك أو بيطمنك، لأن باقي الجمهور ليهم نفس الحق في اهتمامك. وابعد عن حركة العين القصيرة المتشنجة. والتواصل بالعين بيتحسب قايم لما يفضل من ٢ لـ ٣ ثواني، والنظرات المتشنجة بتوضّح شخصية مش واثقة وقلقانة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Your hands are another prominent aspect of your body language. For starters you should avoid playing with anything in your hands, because such motion will only serve as a distraction to your audience: they will watch the movement of your hands attentively rather than try to understand your speech. Other hand motions might seem provocative, such as touching your face or running your hands through your hair excessively, and even worse is scratching. To make sure you will not be misusing your hands: try to keep them empty, and if you use a pen or pointer at a certain point, get rid of it once its function is over. Do not sway your hands or move them nervously; instead use them to add expression to what you are saying by gesturing. When you use gestures, try to make your movement noticed, so do not move your hands at a low level, instead stretch your arms at full length from the shoulders.</p>\n  </div>\n  <div class=\"ar\">إيديك عنصر بارز تاني في لغة الجسد. وتبدأ بإنك تتجنب اللعب بأي حاجة في إيدك، لأن الحركة دي مجرد تشتيت للجمهور: هيتفرجوا على حركة إيديك بانتباه بدل ما يحاولوا يفهموا كلامك. وفيه حركات إيد ممكن تبان مستفزة زي لمس وشك أو تمرير إيديك في شعرك كتير، والأسوأ إنك تحكّ. وعشان تتأكد إنك مش بتسيء استخدام إيديك: خليهم فاضيين، ولو استخدمت قلم أو مؤشر في لحظة معينة شيله أول ما وظيفته تخلص. وماتلوّحش بإيديك ولا تحرّكهم بتوتر، لكن استخدمهم إنهم يضيفوا تعبير لكلامك بالإشارات. ولما تستخدم إشارات، خلّي حركتك ملحوظة، فمتتحركش في مستوى واطي، لكن مد إيديك بالكامل من الكتفين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Position and posture: in many presentations you may notice a speaker who walks excessively along his stage. That is because it is easy to fall into such a state of hyperactivity when you are nervous, which is only typical in a presentation. Therefore you need to make a conscious effort not to fall into any of the following mistakes of excessive movement of the feet: hopping from one foot to another, taking two steps forward and two steps back, rocking to and fro, swaying from side to side, and standing on the sides of your shoes. Any of these movements will be irritating to your audience and will cause a distraction to their attention.</p>\n  </div>\n  <div class=\"ar\">الوقفة والوضع: في عروض كتير ممكن تلاحظ متكلم بيمشي كتير على المسرح، لأن الواحد لما يتوتر بيسهل يقع في حالة فرط حركة، وده طبيعي في العرض. فمحتاج مجهود واعي إنك ماتقعش في أي من الأخطاء دي في حركة الرجلين الزيادة: التنقل من رجل لرجل، وخطوتين لقدام وخطوتين لورا، والتمايل لقدام وورا، والتمايل من جنب لجنب، والوقوف على حرف الجزمة. أي حركة من دول هتضايق الجمهور وهتشتت انتباههم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Element</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Smile</td><td class=\"mono\">a sincere smile welcomes; a forced one becomes false or miserable</td></tr>\n    <tr><td class=\"mono\">Eye contact says</td><td class=\"mono\">interest, confidence and control, sincerity</td></tr>\n    <tr><td class=\"mono\">Eye contact rule</td><td class=\"mono\">spread it, do not fix on one person</td></tr>\n    <tr><td class=\"mono\">How long</td><td class=\"mono\">2 to 3 seconds; avoid short jerky glances</td></tr>\n    <tr><td class=\"mono\">Hands to avoid</td><td class=\"mono\">playing with an object, touching the face, hair, scratching</td></tr>\n    <tr><td class=\"mono\">Hands to do</td><td class=\"mono\">keep them empty, gesture at full length from the shoulders</td></tr>\n    <tr><td class=\"mono\">Feet mistakes</td><td class=\"mono\">hopping, two steps forward and back, rocking, swaying, standing on shoe sides</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "voice",
     "title": "الصوت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Voice <span class=\"g\">الصوت</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.9</span>\n  <span class=\"lead\">خمس صفات صوتية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The voice is probably the most valuable tool of the presenter. It carries most of the content that the audience takes away. One of the oddities of speech is that we can easily tell others what is wrong with their voice, for example too fast, too high, too soft, but we have trouble listening to and changing our own voices. There are five main terms used for defining vocal qualities.</p>\n  </div>\n  <div class=\"ar\">الصوت يمكن يكون أهم أداة عند المتكلم. وهو اللي بيوصّل معظم المحتوى اللي الجمهور بياخده معاه. ومن غرائب الكلام إننا بنقدر نقول للناس بسهولة إيه الغلط في صوتهم، مثلًا سريع أوي، أو عالي أوي، أو واطي أوي، لكن بنلاقي صعوبة نسمع أصواتنا ونغيّرها. وفيه خمس مصطلحات أساسية لوصف صفات الصوت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Volume: the goal is to be heard without shouting; good speakers lower their voice to draw the audience in and raise it to make a point. Tone: an airplane has a different sound than leaves being rustled by the wind; a voice that carries fear can frighten the audience, while a voice that carries laughter can get the audience to smile. Pitch: Pee Wee Herman has a high voice, Barbara Walters has a moderate voice, while James Earl Jones has a low voice. Pace: talking too fast causes the words and syllables to be short, while talking slowly lengthens them; varying the pace helps to maintain the audience&#39;s interest. Color: both projection and tone variance can be practiced by taking the line this new policy is going to be exciting and saying it first with surprise, then with irony, then with grief, and finally with anger; the key is to over-act.</p>\n  </div>\n  <div class=\"ar\">الـ Volume: الهدف إنك تتسمع من غير ما تصرخ، والمتكلمين الشاطرين بيوطّوا صوتهم عشان يجذبوا الجمهور جوه ويرفعوه عشان يوصلوا نقطة. والـ Tone: الطيارة صوتها مختلف عن ورق الشجر لما الريح تحركه، والصوت اللي فيه خوف ممكن يخوّف الجمهور، والصوت اللي فيه ضحك ممكن يخلّي الجمهور يبتسم. والـ Pitch: بي وي هيرمان صوته عالي، وباربرا والترز صوتها متوسط، وجيمس إيرل جونز صوته واطي. والـ Pace: الكلام السريع بيخلّي الكلمات والمقاطع قصيرة، والكلام البطيء بيطوّلها، وتغيير السرعة بيساعد في الحفاظ على اهتمام الجمهور. والـ Color: مشروعية الصوت وتباين النبرة ممكن تتمارسهما بجملة «السياسة الجديدة دي هتبقى مثيرة»، تقولها الأول بمفاجأة، وبعدين بسخرية، وبعدين بحزن، وأخيرًا بغضب، والمفتاح إنك تبالغ في التمثيل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>There are two methods for improving your voice: practice listening to your voice, and listen to your voice.</p>\n  </div>\n  <div class=\"ar\">وفيه طريقتين لتحسين صوتك: إنك تتمرّن على سماع صوتك، وإنك تسمع صوتك. يعني تسجّل نفسك وتسمعها بجدية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Term</th><th>Meaning</th></tr>\n    <tr><td class=\"mono\">Volume</td><td class=\"mono\">be heard without shouting; lower to draw them in, raise to make a point</td></tr>\n    <tr><td class=\"mono\">Tone</td><td class=\"mono\">carries emotion; fear frightens, laughter makes them smile</td></tr>\n    <tr><td class=\"mono\">Pitch</td><td class=\"mono\">high, moderate or low</td></tr>\n    <tr><td class=\"mono\">Pace</td><td class=\"mono\">fast shortens syllables, slow lengthens them; vary it to keep interest</td></tr>\n    <tr><td class=\"mono\">Color</td><td class=\"mono\">say the same line with surprise, irony, grief, then anger; over-act</td></tr>\n    <tr><td class=\"mono\">Improve your voice</td><td class=\"mono\">practice listening to your voice, and listen to your voice</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "nerves",
     "title": "التوتر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Nerves <span class=\"g\">التوتر</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.10</span>\n  <span class=\"lead\">ارحّب بالتوتر مش تحاربه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The main enemy of any presenter is tension. Symptoms of a nervous speaker are: shaking knees, shaking hands, sore throat, mind blank, voice ruin, sweat and a nervous laugh.</p>\n  </div>\n  <div class=\"ar\">العدو الأساسي لأي متكلم هو التوتر. وأعراض المتكلم المتوتر: رجفة في الركب، ورجفة في الإيدين، والتهاب في الزور، وتفريغ في الدماغ، وخراب في الصوت، وعرق، وضحكة عصبية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>First, do not fight nerves, welcome them. Then you can get on with the presentation instead of focusing on being nervous. Actors recognize the value of nerves, they add to the value of the performance, because adrenaline starts to kick in; it is a leftover from our ancestors&#39; fight or flight syndrome. If you welcome nerves, then the presentation becomes a challenge and you become better. If you let your nerves take over, then you go into the flight mode by withdrawing from the audience. When you feel tension or anxiety, remember that everyone gets them, but the winners use them to their advantage, while the losers get overwhelmed by them.</p>\n  </div>\n  <div class=\"ar\">أول حاجة، ماتحاربش التوتر، ارحّب بيه. وبعدها تقدر تكمل العرض بدل ما تركّز على إنك متوتر. والممثلين بيعرفوا قيمة التوتر، لأنه بيضيف لقيمة الأداء، لأن الأدرينالين بيبدأ يشتغل، وهو بقايا من متلازمة «القتال أو الهروب» عند أجدادنا. ولو رحّبت بالتوتر، العرض بيبقى تحدي وإنت بتبقى أحسن. ولو سيبت التوتر يسيطر عليك، بتدخل في وضع الهروب بالانسحاب من الجمهور. ولما تحس بتوتر أو قلق، افتكر إن كل الناس بيجيلهم، لكن الفايزين بيستخدموه في صالحهم والخاسرين بيتغلبوا عليه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>How to overcome your tension? Tension can be reduced by performing some relaxation exercises. Before the presentation: lie on the floor with your back flat, pull your feet towards you so that your knees are up in the air, relax, close your eyes, feel your back spreading out and supporting your weight, feel your neck lengthening, and work your way through your body relaxing one section at a time, your toes, feet, legs, torso and so on; when finished, stand up slowly and try to maintain the relaxed feeling in a standing position. If you cannot lie down: stand with your feet about 6 inches apart, arms hanging by your sides and fingers unclenched, gently shake each part of your body starting with your hands, then arms, shoulders, torso and legs, concentrate on shaking out the tension, then slowly rotate your shoulders forwards and then backwards, then move on to your head and rotate it slowly clockwise and then counter-clockwise. Mental visualization: before the presentation, visualize the room, the audience and you giving the presentation, and mentally go over what you are going to do from the moment you start to the end. During the presentation: take a moment to yourself by getting a drink of water, take a deep breath, concentrate on relaxing the most tense part of your body, and then return to the presentation saying to yourself I can do it.</p>\n  </div>\n  <div class=\"ar\">وإزاي تتغلب على التوتر؟ التوتر ممكن يقل بتمارين استرخاء. قبل العرض: استلقي على الأرض وضهرك مفرود، واسحب رجليك ناحيتك عشان ركبك تبقى في الهوا، واسترخي، واقفل عينيك، وحس إن ضهرك بيفرد وبيشيل وزنك، وحس برقبتك بتطول، وامشي على جسمك كله بترخي جزء جزء، صوابع رجلك، رجلك، سمانتك، جسمك، وهكذا، ولما تخلص اقف ببطء وحاول تحافظ على الإحساس بالاسترخاء وإنت واقف. ولو مش قادر تستلقي: اقف ورجليك بينهم حوالي ٦ بوصات، وإيديك مرخية على جانبيك وصوابعك مفتوحة، ورجّ كل جزء في جسمك بلطف بداية من إيديك وبعدها دراعاتك وكتفيك وجسمك ورجليك، وركّز إنك ترج التوتر بره، وبعدها لف كتفيك ببطء لقدام وبعدها لورا، وبعدها انتقل لراسك ولفها ببطء مع عقارب الساعة وبعدين عكسها. والتخيل الذهني: قبل العرض تخيل القاعة والجمهور وإنت بتقدم، وعدي في دماغك اللي هتعمله من أول ما تبدأ لآخر العرض. وأثناء العرض: خد لحظة لنفسك بشربة ماية، وخد نفس عميق، وركّز على ترخية أكتر جزء متوتر في جسمك، وارجع للعرض وإنت بتقول لنفسك «أنا أقدر».</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You do not need to get rid of anxiety and tension. Channel the energy into concentration and expressiveness. Know that anxiety and tension is not as noticeable to the audience as it is to you. Know that even the best presenters make mistakes, and the key is to continue on after the mistake: if you pick up and continue, so will the audience. Winners continue, losers stop.</p>\n  </div>\n  <div class=\"ar\">إنت مش محتاج تتخلص من القلق والتوتر. وجّه الطاقة دي للتركيز والتعبير. واعرف إن القلق والتوتر مش باين للجمهور قد ما هو باين لك. واعرف إن حتى أحسن المتكلمين بيغلطوا، والمفتاح إنك تكمل بعد الغلطة: لو لمّيت نفسك وكملت، الجمهور هيكمل معاك. الفايزين بيكملوا والخاسرين بيقفوا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">The enemy</td><td class=\"mono\">tension</td></tr>\n    <tr><td class=\"mono\">Symptoms</td><td class=\"mono\">shaking knees, shaking hands, sore throat, mind blank, voice ruin, sweat, nervous laugh</td></tr>\n    <tr><td class=\"mono\">The rule</td><td class=\"mono\">do not fight nerves, welcome them</td></tr>\n    <tr><td class=\"mono\">Why</td><td class=\"mono\">adrenaline, a leftover of the fight or flight syndrome; actors value it</td></tr>\n    <tr><td class=\"mono\">If nerves win</td><td class=\"mono\">flight mode: withdrawing from the audience</td></tr>\n    <tr><td class=\"mono\">Relaxation lying down</td><td class=\"mono\">flat back, knees up, relax each section from toes up</td></tr>\n    <tr><td class=\"mono\">Relaxation standing</td><td class=\"mono\">feet 6 inches apart, shake out each part, rotate shoulders and head</td></tr>\n    <tr><td class=\"mono\">Visualization</td><td class=\"mono\">see the room, the audience and yourself presenting</td></tr>\n    <tr><td class=\"mono\">During the talk</td><td class=\"mono\">water, deep breath, relax the tensest part, say I can do it</td></tr>\n    <tr><td class=\"mono\">The key</td><td class=\"mono\">mistakes happen; continue, and the audience continues with you</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "tips",
     "title": "نصايح والـ خمسة P",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Tips and the five P&#39;s <span class=\"g\">نصايح والـ خمسة P</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.11</span>\n  <span class=\"lead\">اعمل وما تعملش.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tips for a great presentation. Do: pause at the time when there would normally be punctuation marks, use colored backgrounds and slides, learn the name of each participant as fast as possible, listen intently to comments, encourage questions, and consider the length of the day and your presentation length with respect. Do not: read from handouts, put your hands in your pocket, play with your hand keys, wave a pointer in the air, lean on the podium for long periods, speak to your visual aids, stand between your visual aids and your audience, or speak in a monotone voice.</p>\n  </div>\n  <div class=\"ar\">نصايح لعرض ممتاز. اعمل: وقّف في الأماكن اللي بيبقى فيها علامات ترقيم طبيعيًا، واستخدم خلفيات وسلايدات ملوّنة، واتعلم اسم كل مشارك بأسرع ما يمكن، واسمعلهم بتأني، وشجّع الأسئلة، واعتبر طول اليوم وطول عرضك بالنسبة له. وما تعملش: متقراش من الأوراق، ومتحطش إيديك في جيبك، ومتلعبش بمفاتيحك، ومتلوّحش بمؤشر في الهوا، ومتسندش على المنصة فترات طويلة، ومتتكلمش للوسائل الإيضاحية بتاعتك، ومتقفش بين الوسائل والجمهور، ومتتكلمش بصوت رتيب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The five P&#39;s for a powerful presentation: have a point, support the point, explore the point, apply the point, deliver the point. Each of the 5 P&#39;s work in concert with each other. Research suggests that a very high number of presenters fail to make their point clear simply because they often present volumes of information unsupported by colorful mental imagery for the audience. Remember too that whenever the term audience is used, that could mean 2 or even 200 people.</p>\n  </div>\n  <div class=\"ar\">الخمسة P لعرض قوي: يكون عندك نقطة، وتدعم النقطة، وتستكشف النقطة، وتطبّق النقطة، وتوصّل النقطة. وكل واحدة بتشتغل مع التانية. والبحث بيقول إن عدد كبير جدًا من المتكلمين بيفشلوا يوضحوا نقطتهم ببساطة لأنهم بيعرضوا كميات كبيرة من المعلومات من غير صور ذهنية ملوّنة للجمهور. وافتكر إن كلمة «جمهور» ممكن تعني شخصين أو ٢٠٠ شخص.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One of the errors witnessed time and time again in a presentation is the failure to apply the point. This is where many presenters often tell a story, use an anecdote or an example without giving the link or application to the listener&#39;s real world where they can use it. Failure to debrief your point, or tell them why you told it, is what is called an FTD, a failure to debrief.</p>\n  </div>\n  <div class=\"ar\">من الأخطاء اللي بتتكرر في العروض إن المتكلم بيفشل في تطبيق النقطة. وهنا كتير من المتكلمين بيحكوا حكاية أو يستخدموا مثال من غير ما يدوا الرابط أو التطبيق لعالم المستمع الحقيقي اللي يقدر يستخدمه فيه. والفشل في شرح النقطة، يعني إنك تقولهم ليه حكيتها، هو اللي بنسميه FTD، اختصار failure to debrief.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Do</td><td class=\"mono\">pause at punctuation, colored slides, learn names, listen, encourage questions, mind the length</td></tr>\n    <tr><td class=\"mono\">Do not</td><td class=\"mono\">read handouts, hands in pockets, play with keys, wave a pointer, lean on the podium, speak to the visuals, stand in front of them, monotone voice</td></tr>\n    <tr><td class=\"mono\">The five P&#39;s</td><td class=\"mono\">have, support, explore, apply, deliver the point</td></tr>\n    <tr><td class=\"mono\">Common failure</td><td class=\"mono\">volumes of information with no colorful mental imagery</td></tr>\n    <tr><td class=\"mono\">FTD</td><td class=\"mono\">failure to debrief: telling a story without saying why</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "slang1",
     "title": "العامية الأمريكية، ١ لـ ٨",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Part two: slang, tips 1 to 8 <span class=\"g\">العامية الأمريكية، ١ لـ ٨</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.12</span>\n  <span class=\"lead\">نطق ولينك.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 1, homophones. The example is fact, facts, fax. Homophones are two words that differ in spelling and meaning but agree in pronunciation.</p>\n  </div>\n  <div class=\"ar\">النصيحة الأولى، homophones: زي fact و facts و fax. والـ homophones كلمتين مختلفين في الكتابة والمعنى لكن متفقين في النطق.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 2, linking. All English alphabet letters are consonants except A, E, I, O and U, which are vowels. Y and W are called semi-vowels. How do you link two consecutive words in pronunciation? There are four possibilities: the first word ends with a consonant and the second begins with a consonant; the first ends with a vowel and the second begins with a vowel; the first ends with a consonant and the second begins with a vowel; the first ends with a vowel and the second begins with a consonant. First case, first word ends with C and second begins with C, example first time, rule drop the first consonant, practice good girl. Second case, first ends with V and second begins with V, example the arm, rule overlap the letters: if the first word ends with e pronounced y, the end; if the first word ends with o pronounced w, go on. Remember that the is pronounced the if followed by a vowel and tha if followed by a consonant: the moon, the alphabet. Third case, first ends with C and second begins with V, example first aids, rule clip the C and then link it to the V: first aids becomes firs taids, practice like it becomes li kit. Fourth case, first ends with V and second begins with C, example do nothing, rule do nothing.</p>\n  </div>\n  <div class=\"ar\">النصيحة التانية، الـ linking. كل حروف الإنجليزي ساكنة ما عدا A و E و I و O و U اللي هي متحركة، والـ Y والـ W بنسميهم أنصاف متحركة. وإزاي تربط كلمتين ورا بعض في النطق؟ فيه أربع احتمالات: الكلمة الأولى تنتهي بساكن والتانية تبدأ بساكن، أو الأولى بمتحرك والتانية بمتحرك، أو الأولى بساكن والتانية بمتحرك، أو الأولى بمتحرك والتانية بساكن. الحالة الأولى، الأولى بساكن والتانية بساكن، مثال first time، والقاعدة إنك تحذف الساكن الأول، وتمرين good girl. والحالة التانية، الأولى بمتحرك والتانية بمتحرك، مثال the arm، والقاعدة إن الحروف تتراكب: لو الكلمة الأولى ختمت بـ e بتتنطق y، زي the end؛ ولو ختمت بـ o بتتنطق w، زي go on. وافتكر إن the بتتنطق «the» لو بعدها متحرك، و«tha» لو بعدها ساكن: the moon و the alphabet. والحالة التالتة، الأولى بساكن والتانية بمتحرك، مثال first aids، والقاعدة إنك تقص الـ C وتربطها بالـ V، فتبقى firs taids، والتمرين like it بتبقى li kit. والحالة الرابعة، الأولى بمتحرك والتانية بساكن، مثال do nothing، والقاعدة do nothing.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 3, the letter t. Either the letter t in American English is pronounced d or ce, or it is not pronounced at all, for example party, twenty, thirty, forty. And t at the end of a word is not pronounced, for example next, just, what.</p>\n  </div>\n  <div class=\"ar\">النصيحة التالتة، حرف الـ t. إما إنه في الإنجليزي الأمريكي يتنطق d أو ce، أو مايتنطقش خالص، زي party و twenty و thirty و forty. والـ t في آخر الكلمة مايتنطقش، زي next و just و what.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 4, tough and soft sounds, for example finished and missed. The rule is: if the verb ended with a soft sound then ed is pronounced as t, and if the verb ended with a hard sound then ed is pronounced as d.</p>\n  </div>\n  <div class=\"ar\">النصيحة الرابعة، الأصوات الناعمة والخشنة، زي finished و missed. والقاعدة: لو الفعل ختم بصوت ناعم فالـ ed بتتنطق t، ولو ختم بصوت خشن فالـ ed بتتنطق d.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 5, the effect of adding s, for example friend and friends. The rule is: if adding the letter s for plural will add a new sound syllable to the single word, then pronounce it as a single syllable only, for example friends is pronounced friens, and practice month and months. Note that cat and cats: adding s to cat does not add a new sound syllable.</p>\n  </div>\n  <div class=\"ar\">النصيحة الخامسة، تأثير إضافة الـ s، زي friend و friends. والقاعدة: لو إضافة الـ s للجمع هتضيف مقطع صوتي جديد للكلمة، فتنطقها مقطع واحد بس، زي friends بتتنطق friens، والتمرين month و months. وخد بالك من cat و cats: إضافة الـ s لكلمة cat مابتضيفش مقطع صوتي جديد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 6, o and a, for example ward and word. The rule is: ward, pronounce a as o; word, pronounce o as e. Practice warm and work.</p>\n  </div>\n  <div class=\"ar\">النصيحة السادسة، الـ o والـ a، زي ward و word. والقاعدة: ward بتنطق الـ a زي o، و word بتنطق الـ o زي e. والتمرين warm و work.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 7, inter, for example internet and international. The rule is: just drop the t from words consisting of the inter section. Practice interconnected, interface and interview.</p>\n  </div>\n  <div class=\"ar\">النصيحة السابعة، inter، زي internet و international. والقاعدة: احذف الـ t من الكلمات اللي فيها مقطع inter. والتمرين interconnected و interface و interview.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 8, common informal linking. Want to becomes wanna, for example I wanna go shopping. Going to becomes gonna, for example I am gonna sleep. Have got to becomes gotta, for example I gotta study. Wanted to becomes waned, for example I waned be better. Have to becomes hafta, for example I hafta see the dentist today. Note: use wanna for wishing, gonna for intention or futurity, and gotta for obligation. Give me becomes geme, for example geme an example please. Leave me becomes leme, for example leme alone please. Let me becomes lami, for example lami go.</p>\n  </div>\n  <div class=\"ar\">النصيحة التمانية، اللينك غير الرسمي الشايع. Want to بتبقى wanna، زي I wanna go shopping. و going to بتبقى gonna، زي I am gonna sleep. و have got to بتبقى gotta، زي I gotta study. و wanted to بتبقى waned، زي I waned be better. و have to بتبقى hafta، زي I hafta see the dentist today. وملاحظة: استخدم wanna للتمني، و gonna للنية أو المستقبل، و gotta للالتزام. و give me بتبقى geme، زي geme an example please. و leave me بتبقى leme، زي leme alone please. و let me بتبقى lami، زي lami go.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Tip</th><th>Rule and examples</th></tr>\n    <tr><td class=\"mono\">1 homophones</td><td class=\"mono\">fact, facts, fax: same sound, different spelling and meaning</td></tr>\n    <tr><td class=\"mono\">2 linking C+C</td><td class=\"mono\">first time: drop the first consonant; good girl</td></tr>\n    <tr><td class=\"mono\">2 linking V+V</td><td class=\"mono\">the arm: overlap; e sounds y, o sounds w; the vs tha</td></tr>\n    <tr><td class=\"mono\">2 linking C+V</td><td class=\"mono\">first aids = firs taids; like it = li kit</td></tr>\n    <tr><td class=\"mono\">2 linking V+C</td><td class=\"mono\">do nothing</td></tr>\n    <tr><td class=\"mono\">3 the letter t</td><td class=\"mono\">sounds d or ce or is silent; party, twenty, thirty, forty; next, just, what</td></tr>\n    <tr><td class=\"mono\">4 tough and soft</td><td class=\"mono\">finished, missed: soft sound ed = t, hard sound ed = d</td></tr>\n    <tr><td class=\"mono\">5 adding s</td><td class=\"mono\">friends = friens; month, months; cat, cats</td></tr>\n    <tr><td class=\"mono\">6 o and a</td><td class=\"mono\">ward a as o; word o as e; warm, work</td></tr>\n    <tr><td class=\"mono\">7 inter</td><td class=\"mono\">drop the t; interconnected, interface, interview</td></tr>\n    <tr><td class=\"mono\">8 informal</td><td class=\"mono\">wanna, gonna, gotta, waned, hafta, geme, leme, lami</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "slang2",
     "title": "العامية الأمريكية، ٩ لـ ١٦",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Slang, tips 9 to 16 <span class=\"g\">العامية الأمريكية، ٩ لـ ١٦</span></h2>\n  <span class=\"en2\">English · Lecture 4 · 4.13</span>\n  <span class=\"lead\">حروف صامتة ونبرة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 9, h. In why, who, when and where the h is silent, for example where are you going after the class. In he, him, his, her, has, have and had you drop the h, for example I told her to deliver the report.</p>\n  </div>\n  <div class=\"ar\">النصيحة التاسعة، حرف الـ h. في why و who و when و where الـ h صامتة، زي where are you going after the class. وفي he و him و his و her و has و have و had بتشيل الـ h، زي I told her to deliver the report.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 10, stitch then stretch and vice versa, for example record as a noun and record as a verb. The rule is: some words have the same spelling in their noun and verb forms, and it is only the pronunciation that differs. Stress on the first syllable of the word to mean the noun, stretch then stitch; stress on the second syllable to mean the verb, stitch then stretch. Example result.</p>\n  </div>\n  <div class=\"ar\">النصيحة العاشرة، stitch then stretch والعكس، زي record كاسم و record كفعل. والقاعدة: فيه كلمات نفس الكتابة في الاسم والفعل، والفرق بس في النطق. التشديد على المقطع الأول معناه اسم، stretch then stitch، والتشديد على المقطع التاني معناه فعل، stitch then stretch. ومثال result.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 11, rising and falling sounds, for example dean and main. The rule is: the rising sound ea starts from low to loud, and the falling sound ai, or a plus consonant plus e, starts from loud to low. Practice mean, ideal, really, plain, make, take.</p>\n  </div>\n  <div class=\"ar\">النصيحة الحادية عشر، الأصوات الصاعدة والنازلة، زي dean و main. والقاعدة: الصوت الصاعد ea بيبدأ من واطي لعالي، والصوت النازل ai، أو a زائد ساكن زائد e، بيبدأ من عالي لواطي. والتمرين mean و ideal و really و plain و make و take.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 12, g. Examples are green, guard, garden, region, register, biology, physiology, gorgeous and age. The rule is: g followed by e, i or y is pronounced dj, with integer as the exception.</p>\n  </div>\n  <div class=\"ar\">النصيحة الاتناشر، حرف الـ g. أمثلة: green و guard و garden و region و register و biology و physiology و gorgeous و age. والقاعدة: الـ g لو بعدها e أو i أو y بتتنطق dj، والاستثناء كلمة integer.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 13, mn, for example column and autumn. The rule is: whenever m is followed by n at the end of a word, the n is silent. Practice hymn and damn.</p>\n  </div>\n  <div class=\"ar\">النصيحة التلتاشر، mn، زي column و autumn. والقاعدة: كل ما الـ m يجي بعدها n في آخر الكلمة، الـ n صامتة. والتمرين hymn و damn.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 14, rh and mb, for example rhetoric, rheo and rhine, and thumb, lamb and climb. The rule is: whenever r is followed by h, the h is silent; and whenever m is followed by b at the end of a word, the b is silent.</p>\n  </div>\n  <div class=\"ar\">النصيحة الرابعة عشر، rh و mb، زي rhetoric و rheo و rhine، و thumb و lamb و climb. والقاعدة: كل ما الـ r يجي بعدها h فالـ h صامتة، وكل ما الـ m يجي بعدها b في آخر الكلمة فالـ b صامتة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 15, c, for example church, ceiling, cycle, circle and cat. The rule is: ch is pronounced tj; c followed by e, y or i is pronounced s; otherwise pronounce it k.</p>\n  </div>\n  <div class=\"ar\">النصيحة الخامسة عشر، حرف الـ c، زي church و ceiling و cycle و circle و cat. والقاعدة: ch بتتنطق tj، والـ c لو بعدها e أو y أو i بتتنطق s، وغير كده بتتنطق k.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Tip 16, quiet and quite. The slide gives the same Arabic transcription for both: quiet is written as كوايت and quite is written as كوايت.</p>\n  </div>\n  <div class=\"ar\">النصيحة السادسة عشر، quiet و quite. والسلايد بيكتب الاتنين بنفس النطق العربي: quiet مكتوبة «كوايت» و quite مكتوبة «كوايت». وده اللي في الكتاب بالحرف.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Tip</th><th>Rule and examples</th></tr>\n    <tr><td class=\"mono\">9 h</td><td class=\"mono\">silent in why, who, when, where; dropped in he, him, his, her, has, have, had</td></tr>\n    <tr><td class=\"mono\">10 stitch then stretch</td><td class=\"mono\">first syllable = noun, second syllable = verb; record, result</td></tr>\n    <tr><td class=\"mono\">11 rising and falling</td><td class=\"mono\">ea rises low to loud; ai or a+consonant+e falls loud to low</td></tr>\n    <tr><td class=\"mono\">12 g</td><td class=\"mono\">g before e, i, y sounds dj; exception integer</td></tr>\n    <tr><td class=\"mono\">13 mn</td><td class=\"mono\">n silent at the end after m; column, autumn, hymn, damn</td></tr>\n    <tr><td class=\"mono\">14 rh, mb</td><td class=\"mono\">h silent after r; b silent at the end after m</td></tr>\n    <tr><td class=\"mono\">15 c</td><td class=\"mono\">ch = tj; c before e, i, y = s; otherwise k</td></tr>\n    <tr><td class=\"mono\">16 quiet, quite</td><td class=\"mono\">the book gives the same Arabic transcription for both</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: Chapter 2, Presentation Skills and Slang American, in English for Computer Science, Dr Heba Kandil, 2026-2027.</p>\n  </div>\n  <div class=\"ar\">المصدر: الفصل التاني، Presentation Skills and Slang American، في كتاب الإنجليزية لعلوم الحاسب للدكتورة هبة قنديل ٢٠٢٦-٢٠٢٧.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The course believes that a good presentation is:",
     "qAr": "الكورس شايف إن العرض الكويس:",
     "opts": [
      "a talent you are born with",
      "a skill learned by observation, practice and hard work",
      "a matter of luck",
      "only for managers"
     ],
     "optsAr": [
      "موهبة بتتولد بيها",
      "مهارة بتتعلم بالمشاهدة والتمرين والشغل الجد",
      "مسألة حظ",
      "للمديرين بس"
     ],
     "a": 1,
     "why": "Nobody is a born speaker.",
     "whyAr": "مفيش حد بيتولد خطيب.",
     "sec": "intro"
    },
    {
     "type": "mc",
     "q": "Listeners listen how much of the time?",
     "qAr": "المستمعين بيسمعوا قد إيه من الوقت؟",
     "opts": [
      "75 to 90 percent",
      "25 to 50 percent",
      "10 percent",
      "always"
     ],
     "optsAr": [
      "٧٥ لـ ٩٠ في المية",
      "٢٥ لـ ٥٠ في المية",
      "١٠ في المية",
      "دايمًا"
     ],
     "a": 1,
     "why": "Between 25 and 50 percent.",
     "whyAr": "بين ٢٥ و٥٠ في المية.",
     "sec": "listeners"
    },
    {
     "type": "mc",
     "q": "Short-term memory holds only:",
     "qAr": "الذاكرة قصيرة المدى بتشيل:",
     "opts": [
      "2 to 3 points",
      "5 to 7 points",
      "20 points",
      "unlimited points"
     ],
     "optsAr": [
      "٢ لـ ٣ نقاط",
      "٥ لـ ٧ نقاط",
      "٢٠ نقطة",
      "عدد غير محدود"
     ],
     "a": 1,
     "why": "5 to 7 points.",
     "whyAr": "٥ لـ ٧ نقاط.",
     "sec": "listeners"
    },
    {
     "type": "mc",
     "q": "People remember what percentage of what they hear?",
     "qAr": "الناس بتفتكر كام في المية من اللي بتسمعه؟",
     "opts": [
      "10 percent",
      "25 percent",
      "50 percent",
      "90 percent"
     ],
     "optsAr": [
      "١٠٪",
      "٢٥٪",
      "٥٠٪",
      "٩٠٪"
     ],
     "a": 0,
     "why": "10 percent of what they hear, versus 50 percent of what they read.",
     "whyAr": "١٠ في المية من المسموع مقابل ٥٠ في المية من المقروء.",
     "sec": "listeners"
    },
    {
     "type": "mc",
     "q": "The window of communication is about:",
     "qAr": "نافذة التواصل حوالي:",
     "opts": [
      "2.5 to 5.0 percent",
      "10 to 20 percent",
      "25 to 50 percent",
      "50 to 70 percent"
     ],
     "optsAr": [
      "٢.٥ لـ ٥ في المية",
      "١٠ لـ ٢٠ في المية",
      "٢٥ لـ ٥٠ في المية",
      "٥٠ لـ ٧٠ في المية"
     ],
     "a": 0,
     "why": "Because they listen part of the time and remember 10 percent.",
     "whyAr": "لأنهم بيسمعوا جزء من الوقت وبيفتكروا ١٠ في المية.",
     "sec": "listeners"
    },
    {
     "type": "mc",
     "q": "When the words, the tone and the face conflict, which channel carried the most weight in the studies behind these percentages?",
     "qAr": "لما الكلام ونبرة الصوت وتعبير الوش يتعارضوا، أنهي قناة كان لها الوزن الأكبر في دراسات مهرابيان؟",
     "opts": [
      "content",
      "voice",
      "appearance and visuals",
      "the room"
     ],
     "optsAr": [
      "المحتوى",
      "الصوت",
      "المظهر والمرئيات",
      "القاعة"
     ],
     "a": 2,
     "why": "Appearance and visuals carried 55 percent when the cues conflicted. That is the narrow case Mehrabian measured, not how much each factor affects an audience in a presentation.",
     "whyAr": "المظهر والمرئيات أخدوا ٥٥ في المية لما الإشارات اتعارضت. دي الحالة الضيقة اللي مهرابيان قاسها، مش تأثير كل عامل على الجمهور في العرض.",
     "sec": "listeners"
    },
    {
     "type": "mc",
     "q": "The preparation rule in the lecture is:",
     "qAr": "قاعدة التحضير في المحاضرة:",
     "opts": [
      "prepare to speak",
      "fail to prepare, prepare to fail",
      "never prepare",
      "prepare only slides"
     ],
     "optsAr": [
      "استعد إنك تتكلم",
      "جهّز أو استعد للفشل",
      "ماتحضّرش أبدًا",
      "حضّر السلايدات بس"
     ],
     "a": 1,
     "why": "Fail to prepare, prepare to fail.",
     "whyAr": "جهّز أو استعد للفشل.",
     "sec": "preparation"
    },
    {
     "type": "mc",
     "q": "A presentation to kids in a nursery is intended mainly to:",
     "qAr": "عرض لولاد في حضانة هدفه الأساسي:",
     "opts": [
      "inform",
      "persuade",
      "entertain",
      "negotiate"
     ],
     "optsAr": [
      "يعلم",
      "يقنع",
      "يسلّي",
      "يتفاوض"
     ],
     "a": 2,
     "why": "Basically to entertain.",
     "whyAr": "الأساسي إنه يسلّي.",
     "sec": "preparation"
    },
    {
     "type": "mc",
     "q": "SMART stands for:",
     "qAr": "الـ SMART يعني:",
     "opts": [
      "Specific, Measurable, Achievable, Realistic, Timed",
      "Simple, Modern, Active, Rapid, True",
      "Strong, Main, Able, Real, Total",
      "Specific, Modern, Accurate, Ready, Tested"
     ],
     "optsAr": [
      "Specific, Measurable, Achievable, Realistic, Timed",
      "Simple, Modern, Active, Rapid, True",
      "Strong, Main, Able, Real, Total",
      "Specific, Modern, Accurate, Ready, Tested"
     ],
     "a": 0,
     "why": "Specific, Measurable, Achievable, Realistic, Timed.",
     "whyAr": "محدد وقابل للقياس وقابل للتحقيق وواقعي ومحدد بوقت.",
     "sec": "preparation"
    },
    {
     "type": "mc",
     "q": "You want your audience to focus on:",
     "qAr": "إنت عايز جمهورك يركّز على:",
     "opts": [
      "the way you present it",
      "what you present",
      "your clothes",
      "your accent"
     ],
     "optsAr": [
      "طريقة تقديمك",
      "اللي بتقدمه",
      "هدومك",
      "لهجتك"
     ],
     "a": 1,
     "why": "What you present, not the way you present it.",
     "whyAr": "اللي بتقدمه، مش طريقة تقديمه.",
     "sec": "preparation"
    },
    {
     "type": "mc",
     "q": "Good visuals are:",
     "qAr": "المرئيات الكويسة:",
     "opts": [
      "clear, visible and simple",
      "colorful and crowded",
      "small and detailed",
      "text only"
     ],
     "optsAr": [
      "واضحة ومرئية وبسيطة",
      "ملوّنة ومزدحمة",
      "صغيرة ومفصلة",
      "نص بس"
     ],
     "a": 0,
     "why": "Clear, visible, simple.",
     "whyAr": "واضحة، مرئية، بسيطة.",
     "sec": "visuals"
    },
    {
     "type": "mc",
     "q": "The map of ideas is also called:",
     "qAr": "خريطة الأفكار بتتسمى كمان:",
     "opts": [
      "brain dump",
      "mind map only",
      "draft",
      "outline"
     ],
     "optsAr": [
      "brain dump",
      "mind map بس",
      "مسودة",
      "مخطط"
     ],
     "a": 0,
     "why": "Also very often referred to as a brain dump.",
     "whyAr": "وبتتسمى كتير brain dump.",
     "sec": "visuals"
    },
    {
     "type": "mc",
     "q": "At the map of ideas stage you should:",
     "qAr": "في مرحلة خريطة الأفكار لازم:",
     "opts": [
      "rule out weak ideas immediately",
      "not rule out any ideas",
      "write only three ideas",
      "start with the slides"
     ],
     "optsAr": [
      "تستبعد الأفكار الضعيفة فورًا",
      "ماتستبعدش أي فكرة",
      "تكتب تلات أفكار بس",
      "تبدأ بالسلايدات"
     ],
     "a": 1,
     "why": "Capture all possible thoughts.",
     "whyAr": "التقط كل الأفكار الممكنة.",
     "sec": "visuals"
    },
    {
     "type": "mc",
     "q": "In the selection stage you must keep what is:",
     "qAr": "في مرحلة الاختيار لازم تحتفظ باللي:",
     "opts": [
      "longest",
      "relevant and well-defended",
      "newest",
      "funniest"
     ],
     "optsAr": [
      "أطول",
      "متعلق بالهدف وقابل للدفاع عنه",
      "أحدث",
      "أظرف"
     ],
     "a": 1,
     "why": "Relevant to objective and audience, and defensible.",
     "whyAr": "متعلق بالهدف والجمهور وقابل للدفاع عنه.",
     "sec": "visuals"
    },
    {
     "type": "mc",
     "q": "The four elements of a strong opening are:",
     "qAr": "العناصر الأربعة للافتتاحية القوية:",
     "opts": [
      "attention, benefits, credentials, direction and destination",
      "question, quotation, story, shock",
      "content, structure, pace, voice",
      "opening, body, closing, questions"
     ],
     "optsAr": [
      "انتباه، فوايد، مؤهلات، اتجاه ووجهة",
      "سؤال، اقتباس، حكاية، صدمة",
      "محتوى، هيكل، إيقاع، صوت",
      "افتتاحية، جسم، نهاية، أسئلة"
     ],
     "a": 0,
     "why": "Attention, benefits, credentials, direction and destination.",
     "whyAr": "انتباه وفوايد ومؤهلات واتجاه ووجهة.",
     "sec": "opening"
    },
    {
     "type": "mc",
     "q": "Giving the audience an outline at the start:",
     "qAr": "إعطاء الجمهور مخطط في البداية:",
     "opts": [
      "wastes time",
      "helps them see the big picture and relax",
      "is not recommended",
      "confuses them"
     ],
     "optsAr": [
      "بيضيع وقت",
      "بيساعدهم يشوفوا الصورة الكبيرة ويهدوا",
      "مش مستحب",
      "بيلخبطهم"
     ],
     "a": 1,
     "why": "They know which part you have reached.",
     "whyAr": "بيعرفوا إنت وصلت فين.",
     "sec": "opening"
    },
    {
     "type": "mc",
     "q": "The quotation one may smile, and smile, and be a villain is by:",
     "qAr": "الاقتباس «الواحد ممكن يبتسم ويبتسم ويبقى شرير» لـ:",
     "opts": [
      "Shakespeare, Hamlet",
      "Shaw",
      "Dickens",
      "Hemingway"
     ],
     "optsAr": [
      "شكسبير، هاملت",
      "شو",
      "ديكنز",
      "همنجواي"
     ],
     "a": 0,
     "why": "William Shakespeare, Hamlet.",
     "whyAr": "ويليام شكسبير، هاملت.",
     "sec": "opening"
    },
    {
     "type": "mc",
     "q": "Theory and practice structure is very common in:",
     "qAr": "هيكل النظرية والتطبيق شايع جدًا في:",
     "opts": [
      "sales meetings",
      "scientific lectures and presentations",
      "interviews",
      "phone calls"
     ],
     "optsAr": [
      "اجتماعات البيع",
      "المحاضرات والعروض العلمية",
      "المقابلات",
      "التليفونات"
     ],
     "a": 1,
     "why": "Very common in scientific lectures.",
     "whyAr": "شايع جدًا في المحاضرات العلمية.",
     "sec": "body"
    },
    {
     "type": "mc",
     "q": "Repetition in the body:",
     "qAr": "التكرار في الجسم:",
     "opts": [
      "is always bad",
      "improves reception and suggests importance",
      "wastes the window",
      "should be avoided"
     ],
     "optsAr": [
      "دايمًا وحش",
      "بيحسّن الاستقبال وبيوحي بالأهمية",
      "بيضيع النافذة",
      "لازم نتجنبه"
     ],
     "a": 1,
     "why": "Listeners hear 25 to 50 percent, and repetition suggests importance.",
     "whyAr": "المستمعين بيسمعوا ٢٥ لـ ٥٠ في المية، والتكرار بيوحي بالأهمية.",
     "sec": "body"
    },
    {
     "type": "mc",
     "q": "The recommended delivery method is:",
     "qAr": "طريقة التقديم الموصى بها:",
     "opts": [
      "reading",
      "memorizing",
      "speaking extemporaneously",
      "playing a recording"
     ],
     "optsAr": [
      "القراءة",
      "الحفظ",
      "الكلام المرتجل بتحضير",
      "تشغيل تسجيل"
     ],
     "a": 2,
     "why": "Following an outline, not a script.",
     "whyAr": "بتمشي على مخطط مش سكريبت.",
     "sec": "closing"
    },
    {
     "type": "mc",
     "q": "Reading a presentation makes you lose:",
     "qAr": "القراءة في العرض بتخليك تفقد:",
     "opts": [
      "eye contact, body language and expressive voice",
      "your notes",
      "the audience count",
      "nothing"
     ],
     "optsAr": [
      "التواصل بالعين ولغة الجسد والصوت المعبّر",
      "ملاحظاتك",
      "عدد الجمهور",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "All three are named.",
     "whyAr": "التلاتة مذكورين.",
     "sec": "closing"
    },
    {
     "type": "mc",
     "q": "Eye contact is considered established when it lasts:",
     "qAr": "التواصل بالعين بيتحسب قايم لما يفضل:",
     "opts": [
      "less than a second",
      "2 to 3 seconds",
      "10 seconds",
      "as long as possible"
     ],
     "optsAr": [
      "أقل من ثانية",
      "٢ لـ ٣ ثواني",
      "١٠ ثواني",
      "أطول وقت ممكن"
     ],
     "a": 1,
     "why": "2 to 3 seconds; avoid jerky glances.",
     "whyAr": "٢ لـ ٣ ثواني، وابعد عن النظرات المتشنجة.",
     "sec": "bodylang"
    },
    {
     "type": "mc",
     "q": "The five vocal qualities are:",
     "qAr": "صفات الصوت الخمسة:",
     "opts": [
      "volume, tone, pitch, pace, color",
      "loud, soft, fast, slow, clear",
      "voice, body, eyes, hands, feet",
      "tone, speed, accent, breath, pause"
     ],
     "optsAr": [
      "الحجم والنبرة والحدّة والسرعة واللون",
      "عالي وواطي وسريع وبطيء وواضح",
      "صوت وجسم وعين وإيدين ورجلين",
      "نبرة وسرعة ولحن ونَفَس ووقفة"
     ],
     "a": 0,
     "why": "Volume, tone, pitch, pace, color.",
     "whyAr": "Volume و Tone و Pitch و Pace و Color.",
     "sec": "voice"
    },
    {
     "type": "mc",
     "q": "The main enemy of any presenter is:",
     "qAr": "العدو الأساسي لأي متكلم:",
     "opts": [
      "the audience",
      "tension",
      "the microphone",
      "the slides"
     ],
     "optsAr": [
      "الجمهور",
      "التوتر",
      "المايك",
      "السلايدات"
     ],
     "a": 1,
     "why": "Tension.",
     "whyAr": "التوتر.",
     "sec": "nerves"
    },
    {
     "type": "mc",
     "q": "What should you do with nerves?",
     "qAr": "تعمل إيه مع التوتر؟",
     "opts": [
      "fight them",
      "welcome them",
      "hide them with reading",
      "cancel the talk"
     ],
     "optsAr": [
      "تحاربه",
      "ترحّب بيه",
      "تخفيه بالقراءة",
      "تلغي العرض"
     ],
     "a": 1,
     "why": "Do not fight nerves, welcome them.",
     "whyAr": "ماتحاربش التوتر، ارحّب بيه.",
     "sec": "nerves"
    },
    {
     "type": "mc",
     "q": "Nerves are linked to:",
     "qAr": "التوتر مرتبط بـ:",
     "opts": [
      "adrenaline and the fight or flight syndrome",
      "low blood sugar",
      "the room size",
      "the slides"
     ],
     "optsAr": [
      "الأدرينالين ومتلازمة القتال أو الهروب",
      "سكر الدم الواطي",
      "حجم القاعة",
      "السلايدات"
     ],
     "a": 0,
     "why": "A leftover from the fight or flight syndrome.",
     "whyAr": "بقايا من متلازمة القتال أو الهروب.",
     "sec": "nerves"
    },
    {
     "type": "mc",
     "q": "FTD means:",
     "qAr": "الـ FTD معناها:",
     "opts": [
      "failure to deliver",
      "failure to debrief",
      "fast talk delivery",
      "final test draft"
     ],
     "optsAr": [
      "فشل التوصيل",
      "فشل شرح النقطة",
      "تقديم سريع",
      "مسودة اختبار نهائي"
     ],
     "a": 1,
     "why": "Telling a story without saying why.",
     "whyAr": "إنك تحكي حكاية من غير ما تقول ليه.",
     "sec": "tips"
    },
    {
     "type": "mc",
     "q": "The five P&#39;s are:",
     "qAr": "الخمسة P هي:",
     "opts": [
      "point, support, explore, apply, deliver",
      "plan, prepare, practice, present, pause",
      "person, place, purpose, pace, pitch",
      "point, pause, project, pitch, perform"
     ],
     "optsAr": [
      "نقطة، دعم، استكشاف، تطبيق، توصيل",
      "تخطيط، تحضير، تمرين، تقديم، وقفة",
      "شخص، مكان، غرض، إيقاع، حدّة",
      "نقطة، وقفة، إسقاط، حدّة، أداء"
     ],
     "a": 0,
     "why": "Have, support, explore, apply and deliver the point.",
     "whyAr": "امتلك النقطة، ادعمها، استكشفها، طبّقها، وصّلها.",
     "sec": "tips"
    },
    {
     "type": "mc",
     "q": "Homophones are two words that:",
     "qAr": "الـ homophones كلمتين:",
     "opts": [
      "differ in spelling and meaning but agree in pronunciation",
      "are spelled the same",
      "mean the same",
      "are always nouns"
     ],
     "optsAr": [
      "مختلفين في الكتابة والمعنى ومتفقين في النطق",
      "نفس الكتابة",
      "نفس المعنى",
      "دائماً أسماء"
     ],
     "a": 0,
     "why": "Fact, facts, fax.",
     "whyAr": "fact و facts و fax.",
     "sec": "slang1"
    },
    {
     "type": "mc",
     "q": "In the linking rule C+C, for example first time, you:",
     "qAr": "في قاعدة اللينك ساكن مع ساكن، زي first time، إنت:",
     "opts": [
      "drop the first consonant",
      "add a vowel",
      "double the consonant",
      "stress the second word"
     ],
     "optsAr": [
      "تحذف الساكن الأول",
      "تضيف متحرك",
      "تضاعف الساكن",
      "تشدد الكلمة التانية"
     ],
     "a": 0,
     "why": "Drop the first consonant; practice good girl.",
     "whyAr": "احذف الساكن الأول، والتمرين good girl.",
     "sec": "slang1"
    },
    {
     "type": "mc",
     "q": "In American English, t at the end of a word is:",
     "qAr": "في الإنجليزي الأمريكي، الـ t في آخر الكلمة:",
     "opts": [
      "emphasised",
      "not pronounced",
      "pronounced as s",
      "doubled"
     ],
     "optsAr": [
      "متشدد عليها",
      "مايتنطقش",
      "بتتنطق s",
      "بتتضاعف"
     ],
     "a": 1,
     "why": "Next, just, what.",
     "whyAr": "next و just و what.",
     "sec": "slang1"
    },
    {
     "type": "mc",
     "q": "If a verb ends with a soft sound, ed is pronounced:",
     "qAr": "لو الفعل ختم بصوت ناعم، الـ ed بتتنطق:",
     "opts": [
      "t",
      "d",
      "id",
      "ed"
     ],
     "optsAr": [
      "t",
      "d",
      "id",
      "ed"
     ],
     "a": 0,
     "why": "Soft sound gives t; hard sound gives d.",
     "whyAr": "الصوت الناعم بيدي t والخشن بيدي d.",
     "sec": "slang1"
    },
    {
     "type": "mc",
     "q": "Friends is pronounced:",
     "qAr": "‏friends بتتنطق:",
     "opts": [
      "friends with two syllables",
      "friens",
      "friend-es",
      "frien-dis"
     ],
     "optsAr": [
      "مقطعين",
      "friens",
      "friend-es",
      "frien-dis"
     ],
     "a": 1,
     "why": "One syllable only.",
     "whyAr": "مقطع واحد بس.",
     "sec": "slang1"
    },
    {
     "type": "mc",
     "q": "In words with inter, the rule is:",
     "qAr": "في الكلمات اللي فيها inter، القاعدة:",
     "opts": [
      "drop the t",
      "double the t",
      "stress the t",
      "add an e"
     ],
     "optsAr": [
      "تحذف الـ t",
      "تضاعف الـ t",
      "تشدد على الـ t",
      "تضيف e"
     ],
     "a": 0,
     "why": "Internet, interface, interview.",
     "whyAr": "internet و interface و interview.",
     "sec": "slang1"
    },
    {
     "type": "mc",
     "q": "Gotta is used for:",
     "qAr": "‏gotta بتستخدم لـ:",
     "opts": [
      "wishing",
      "intention or futurity",
      "obligation",
      "past actions"
     ],
     "optsAr": [
      "التمني",
      "النية أو المستقبل",
      "الالتزام",
      "الأفعال الماضية"
     ],
     "a": 2,
     "why": "Wanna for wishing, gonna for intention, gotta for obligation.",
     "whyAr": "wanna للتمني، gonna للنية، gotta للالتزام.",
     "sec": "slang1"
    },
    {
     "type": "mc",
     "q": "In why, who, when and where, the h is:",
     "qAr": "في why و who و when و where، الـ h:",
     "opts": [
      "loud",
      "silent",
      "doubled",
      "stressed"
     ],
     "optsAr": [
      "عالية",
      "صامتة",
      "مضاعفة",
      "متشدد عليها"
     ],
     "a": 1,
     "why": "Silent.",
     "whyAr": "صامتة.",
     "sec": "slang2"
    },
    {
     "type": "mc",
     "q": "In record as a noun and record as a verb:",
     "qAr": "في record كاسم و record كفعل:",
     "opts": [
      "the spelling differs",
      "the stress moves: first syllable noun, second syllable verb",
      "both are identical in pronunciation",
      "the verb has no stress"
     ],
     "optsAr": [
      "الكتابة مختلفة",
      "التشديد بيتحرك: المقطع الأول اسم والتاني فعل",
      "الاتنين نفس النطق",
      "الفعل مالوش تشديد"
     ],
     "a": 1,
     "why": "Stitch then stretch and vice versa.",
     "whyAr": "‏stitch then stretch والعكس.",
     "sec": "slang2"
    },
    {
     "type": "mc",
     "q": "g before e, i or y is pronounced:",
     "qAr": "الـ g قبل e أو i أو y بتتنطق:",
     "opts": [
      "dj",
      "k",
      "g hard",
      "s"
     ],
     "optsAr": [
      "dj",
      "k",
      "g خشن",
      "s"
     ],
     "a": 0,
     "why": "With integer as the exception.",
     "whyAr": "والاستثناء integer.",
     "sec": "slang2"
    },
    {
     "type": "mc",
     "q": "In column and autumn, the n is:",
     "qAr": "في column و autumn، الـ n:",
     "opts": [
      "silent",
      "loud",
      "doubled",
      "pronounced as m"
     ],
     "optsAr": [
      "صامتة",
      "عالية",
      "مضاعفة",
      "بتتنطق m"
     ],
     "a": 0,
     "why": "m followed by n at the end makes n silent.",
     "whyAr": "الـ m بعدها n في آخر الكلمة بتخلي الـ n صامتة.",
     "sec": "slang2"
    },
    {
     "type": "mc",
     "q": "In thumb, lamb and climb, the b is:",
     "qAr": "في thumb و lamb و climb، الـ b:",
     "opts": [
      "silent",
      "loud",
      "pronounced as p",
      "doubled"
     ],
     "optsAr": [
      "صامتة",
      "عالية",
      "بتتنطق p",
      "مضاعفة"
     ],
     "a": 0,
     "why": "m followed by b at the end makes b silent.",
     "whyAr": "الـ m بعدها b في آخر الكلمة بتخلي الـ b صامتة.",
     "sec": "slang2"
    },
    {
     "type": "mc",
     "q": "c before e, i or y is pronounced:",
     "qAr": "الـ c قبل e أو i أو y بتتنطق:",
     "opts": [
      "k",
      "s",
      "tj",
      "dj"
     ],
     "optsAr": [
      "k",
      "s",
      "tj",
      "dj"
     ],
     "a": 1,
     "why": "Church is ch = tj; cat is k.",
     "whyAr": "‏church فيها ch = tj، و cat فيها k.",
     "sec": "slang2"
    }
   ]
  },
  {
   "n": 5,
   "id": "l5",
   "title": "الكتابة لجمهورك",
   "en": "Writing for Your Audience",
   "kicker": "English · Lecture 5",
   "h1": "الكتابة لجمهورك: إزاي تكتب لللي بيقرا مش لنفسك",
   "sub": "الكتابة التقنية وخصائصها التمانية، والجمهور المستهدف، وتحديد الأدوار والقرب من المعرفة، ومثال نظام الحرم الجامعي، وتحديد اللي الجمهور محتاج يتعلمه، وتظبيط التوثيق، ولعنة المعرفة، والكلمات البسيطة والحياد الثقافي والتعبيرات الاصطلاحية، وأجزاء الكلام بتمارينها.",
   "sections": [
    {
     "id": "what",
     "title": "الكتابة التقنية إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What technical writing is <span class=\"g\">الكتابة التقنية إيه</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.1</span>\n  <span class=\"lead\">معلومات لجمهور محدد لغرض محدد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Technical writing is the writing of those involved in the technical fields, that is, science and engineering. Examples in science and engineering are writing technical reports, writing technical proposals, and the various forms of technical communication and documentation.</p>\n  </div>\n  <div class=\"ar\">الكتابة التقنية هي كتابة اللي بيشتغلوا في المجالات التقنية، يعني العلوم والهندسة. وأمثلتها في العلوم والهندسة: كتابة التقارير التقنية، وكتابة المقترحات التقنية، والأشكال المختلفة للتواصل والتوثيق التقني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The purpose of technical writing is the delivery of technical information to readers in a manner that is adapted to their needs, level of understanding and background. Technical writing is intended to communicate to a specific audience, for a specific purpose.</p>\n  </div>\n  <div class=\"ar\">والغرض من الكتابة التقنية هو توصيل المعلومات التقنية للقراء بطريقة متكيّفة مع احتياجاتهم ومستوى فهمهم وخلفيتهم. والكتابة التقنية هدفها التواصل مع جمهور محدد، لغرض محدد.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">What it is</td><td class=\"mono\">the writing of people in technical fields: science and engineering</td></tr>\n    <tr><td class=\"mono\">Examples</td><td class=\"mono\">technical reports, technical proposals, technical communication and documentation</td></tr>\n    <tr><td class=\"mono\">Purpose</td><td class=\"mono\">delivering technical information adapted to the readers&#39; needs, understanding and background</td></tr>\n    <tr><td class=\"mono\">Two constants</td><td class=\"mono\">a specific audience, and a specific purpose</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "chars",
     "title": "خصائص الكتابة التقنية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Characteristics of technical writing <span class=\"g\">خصائص الكتابة التقنية</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.2</span>\n  <span class=\"lead\">تمان خصائص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The characteristics are: clarity, conciseness, specific audience, specific purpose, accuracy, correctness, comprehensiveness and accessibility. Clarity means technical writing should be easily understood by the intended audience, using clear words and unambiguous sentences to convey information. Conciseness means it should communicate information clearly and briefly without unnecessary words or repetition, while keeping all essential details. Specific audience means it should be targeted to particular readers, considering their needs, knowledge and level of understanding. Specific purpose means it should be written for a specific purpose, such as explaining a process, providing instructions, or presenting technical information.</p>\n  </div>\n  <div class=\"ar\">الخصائص هي: الوضوح، والإيجاز، والجمهور المحدد، والغرض المحدد، والدقة، والصحة، والشمول، وسهولة الوصول. الوضوح معناه إن الكتابة التقنية تتفهم بسهولة من الجمهور المقصود، بكلمات واضحة وجمل غير غامضة. والإيجاز معناه توصيل المعلومة بوضوح وباختصار من غير كلمات أو تكرار غير ضروري، مع الحفاظ على كل التفاصيل الأساسية. والجمهور المحدد معناه إن الكتابة موجهة لقراء معينين بمراعاة احتياجاتهم ومعرفتهم ومستوى فهمهم. والغرض المحدد معناه إنها مكتوبة لغرض معين، زي شرح عملية، أو تقديم تعليمات، أو عرض معلومات تقنية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Accuracy means technical writing should provide factual, precise and unbiased information to ensure that readers can rely on its content. Correctness means it should follow grammatical rules, correct punctuation, and appropriate technical conventions and formatting standards. Comprehensiveness means it should contain all necessary information, including relevant background, procedures, results, conclusions and recommendations. Accessibility means it should make information easy to locate by using headings, subheadings, lists, tables, a table of contents and an index.</p>\n  </div>\n  <div class=\"ar\">والدقة معناها إن الكتابة التقنية بتقدم معلومات واقعية ودقيقة وغير متحيزة عشان القراء يقدروا يعتمدوا على محتواها. والصحة معناها إنها تتبع القواعد النحوية والترقيم الصحيح والأعراف التقنية المناسبة ومعايير التنسيق. والشمول معناه إنها تحتوي كل المعلومات الضرورية، ومنها الخلفية ذات الصلة والإجراءات والنتائج والاستنتاجات والتوصيات. وسهولة الوصول معناها إن المعلومات يسهل تلاقيها باستخدام العناوين والعناوين الفرعية والقوايم والجداول وفهرس المحتويات والفهرس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Characteristic</th><th>Meaning</th></tr>\n    <tr><td class=\"mono\">1 Clarity</td><td class=\"mono\">easily understood, clear words, unambiguous sentences</td></tr>\n    <tr><td class=\"mono\">2 Conciseness</td><td class=\"mono\">clear and brief, no unnecessary words or repetition, all essential details kept</td></tr>\n    <tr><td class=\"mono\">3 Specific audience</td><td class=\"mono\">targeted readers, their needs, knowledge and level of understanding</td></tr>\n    <tr><td class=\"mono\">4 Specific purpose</td><td class=\"mono\">explain a process, provide instructions, present technical information</td></tr>\n    <tr><td class=\"mono\">5 Accuracy</td><td class=\"mono\">factual, precise and unbiased information readers can rely on</td></tr>\n    <tr><td class=\"mono\">6 Correctness</td><td class=\"mono\">grammar, punctuation, technical conventions and formatting standards</td></tr>\n    <tr><td class=\"mono\">7 Comprehensiveness</td><td class=\"mono\">background, procedures, results, conclusions and recommendations</td></tr>\n    <tr><td class=\"mono\">8 Accessibility</td><td class=\"mono\">headings, subheadings, lists, tables, table of contents, index</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "audience",
     "title": "الجمهور المستهدف",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Target audience <span class=\"g\">الجمهور المستهدف</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.3</span>\n  <span class=\"lead\">الفرق بين اللي يعرفه واللي محتاجه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Good documentation equals the knowledge and skills your audience needs to do a task minus your audience&#39;s current knowledge and skills. In other words, make sure your document provides the information that your audience needs but does not already have. Therefore we explain how to define your audience, determine what your audience needs to learn, and fit documentation to your audience.</p>\n  </div>\n  <div class=\"ar\">التوثيق الكويس بيساوي المعرفة والمهارات اللي جمهورك محتاجها عشان يعمل مهمة، ناقص المعرفة والمهارات اللي عنده حاليًا. يعني بالكلام التاني: اتأكد إن المستند بيقدم المعلومة اللي جمهورك محتاجها ومش عارفها أصلًا. وعشان كده بنشرح إزاي تحدد جمهورك، وتحدد إيه اللي جمهورك محتاج يتعلمه، وتظبّط التوثيق على جمهورك.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">The formula</td><td class=\"mono\">knowledge and skills the audience needs to do a task, minus their current knowledge and skills</td></tr>\n    <tr><td class=\"mono\">In other words</td><td class=\"mono\">give them what they need but do not already have</td></tr>\n    <tr><td class=\"mono\">Step 1</td><td class=\"mono\">define your audience</td></tr>\n    <tr><td class=\"mono\">Step 2</td><td class=\"mono\">determine what your audience needs to learn</td></tr>\n    <tr><td class=\"mono\">Step 3</td><td class=\"mono\">fit documentation to your audience</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "define",
     "title": "حدد جمهورك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Define your audience <span class=\"g\">حدد جمهورك</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.4</span>\n  <span class=\"lead\">الدور والقرب من المعرفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Understanding who your audience is will guide the content, tone and style of your documentation. Serious documentation efforts spend considerable time and energy on defining their audience. These efforts might involve surveys, user experience studies, focus groups and documentation testing. You probably do not have that much time, so this unit takes a simpler approach by identifying your audience&#39;s roles and identifying your audience&#39;s proximity to the knowledge.</p>\n  </div>\n  <div class=\"ar\">فهم مين جمهورك هيوجّه محتوى التوثيق ونبرته وأسلوبه. ومجهودات التوثيق الجدية بتصرف وقت وطاقة كبيرين في تحديد الجمهور، وممكن تشمل استبيانات ودراسات تجربة المستخدم ومجموعات تركيز واختبار للتوثيق. وإنت غالبًا مش عندك الوقت ده كله، فالوحدة دي بتاخد طريقة أبسط: تحديد أدوار جمهورك، وتحديد قرب جمهورك من المعرفة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Why define</td><td class=\"mono\">it guides content, tone and style</td></tr>\n    <tr><td class=\"mono\">Serious efforts</td><td class=\"mono\">surveys, user experience studies, focus groups, documentation testing</td></tr>\n    <tr><td class=\"mono\">Simpler approach 1</td><td class=\"mono\">identify your audience&#39;s roles</td></tr>\n    <tr><td class=\"mono\">Simpler approach 2</td><td class=\"mono\">identify your audience&#39;s proximity to the knowledge</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "roles",
     "title": "أدوار الجمهور",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Audience roles <span class=\"g\">أدوار الجمهور</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.5</span>\n  <span class=\"lead\">الدور أول تقريب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Sample roles include software engineers, technical non-engineer roles such as technical program managers, scientists, professionals in scientific fields for example physicians, undergraduate engineering students, graduate engineering students, and non-technical positions. We happily appreciate that many people in non-technical roles have great technical and mathematical skills. However, roles remain an essential first-order approximation in defining your audience, because people within the same role generally share certain base skills and knowledge.</p>\n  </div>\n  <div class=\"ar\">من الأدوار النموذجية: مهندسو البرمجيات، والأدوار التقنية غير الهندسية زي مديري البرامج التقنية، والعلماء، والمتخصصون في مجالات علمية زي الأطباء، وطلبة البكالوريوس في الهندسة، وطلبة الدراسات العليا في الهندسة، والوظايف غير التقنية. وإحنا بنقدّر إن ناس كتير في أدوار غير تقنية عندهم مهارات تقنية ورياضية كبيرة. لكن الأدوار تفضل تقريب أولي أساسي في تحديد جمهورك، لأن الناس في نفس الدور بيتشاركوا عادةً مهارات ومعرفة أساسية معينة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For example, most software engineers know popular sorting algorithms, big O notation and at least one programming language, so you can depend on software engineers knowing what O(n) means, but you cannot depend on non-technical roles knowing O(n). A research report targeted at physicians should look very different from a newspaper article about the same research aimed at a lay audience. And a professor&#39;s explanation of a new machine learning approach to graduate students should differ from the explanation to first-year undergraduate students.</p>\n  </div>\n  <div class=\"ar\">مثلًا، أغلب مهندسي البرمجيات يعرفوا خوارزميات الترتيب المشهورة وتدوين big O ولغة برمجة واحدة على الأقل، فتقدر تعتمد على إن مهندس البرمجيات عارف معنى O(n)، لكن ماتقدرش تعتمد على إن الأدوار غير التقنية عارفة O(n). وتقرير بحثي موجه للأطباء لازم يبقى مختلف جدًا عن مقالة في جريدة عن نفس البحث لجمهور عام. وشرح أستاذ لطريقة جديدة في تعلم الآلة لطلبة الدراسات العليا لازم يختلف عن شرحها لطلبة أولى بكالوريوس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Roles</td><td class=\"mono\">software engineers, technical non-engineer roles, scientists, physicians, undergraduate and graduate engineering students, non-technical positions</td></tr>\n    <tr><td class=\"mono\">Why roles work</td><td class=\"mono\">people in the same role share base skills and knowledge</td></tr>\n    <tr><td class=\"mono\">Example 1</td><td class=\"mono\">software engineers know O(n), non-technical roles may not</td></tr>\n    <tr><td class=\"mono\">Example 2</td><td class=\"mono\">a research report for physicians differs from a newspaper article for a lay audience</td></tr>\n    <tr><td class=\"mono\">Example 3</td><td class=\"mono\">graduate students get a different explanation than first-year students</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "proximity",
     "title": "القرب من المعرفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Proximity to the knowledge <span class=\"g\">القرب من المعرفة</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.6</span>\n  <span class=\"lead\">الدور لوحده مش كفاية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Writing would be so much easier if everyone in the same role shared exactly the same knowledge. Unfortunately, knowledge within the same role quickly diverges: Amal is an expert in Python, Sharon&#39;s expertise is C++, and Micah&#39;s is in Java; Kara loves Linux, but David only knows iOS. Roles by themselves are insufficient for defining an audience. That is, you must also consider your audience&#39;s proximity to the knowledge. The software engineers in Project Frombus know something about related Project Dingus but nothing about unrelated Project Carambola. The average heart specialist knows more about ear problems than the average software engineer but far less than an audiologist.</p>\n  </div>\n  <div class=\"ar\">الكتابة كانت هتبقى أسهل بكتير لو كل الناس في نفس الدور عندهم بالظبط نفس المعرفة. للأسف، المعرفة جوه نفس الدور بتفترق بسرعة: أمل خبيرة في بايثون، وشيرون خبرتها في C++، وميكا في جافا؛ وكارا بتحب لينكس، وديفيد يعرف iOS بس. فالأدوار لوحدها مش كافية لتحديد الجمهور، يعني لازم تراعي كمان قرب جمهورك من المعرفة. ومهندسو البرمجيات في مشروع Frombus يعرفوا حاجة عن مشروع Dingus المرتبط بيه، لكن ولا حاجة عن Carambola اللي مش مرتبط. وأخصائي القلب العادي يعرف عن مشاكل الودن أكتر من مهندس البرمجيات العادي، لكن أقل بكتير من أخصائي السمع.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Time also affects proximity. Almost all software engineers, for example, studied calculus. However, most software engineers do not use calculus in their jobs, so their knowledge of calculus gradually fades. Conversely, experienced engineers typically know vastly more about their current project than new engineers on the same project.</p>\n  </div>\n  <div class=\"ar\">والوقت كمان بيأثر على القرب. كل مهندسي البرمجيات تقريبًا درسوا التفاضل والتكامل، لكن أغلبهم مايستخدموهوش في شغلهم، فمعرفتهم بيه بتخف تدريجيًا. وعلى العكس، المهندسين أصحاب الخبرة عادةً يعرفوا عن مشروعهم الحالي أكتر بكتير من المهندسين الجدد في نفس المشروع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Knowledge diverges</td><td class=\"mono\">Amal Python, Sharon C++, Micah Java; Kara Linux, David iOS</td></tr>\n    <tr><td class=\"mono\">Roles are insufficient</td><td class=\"mono\">you must also consider proximity to the knowledge</td></tr>\n    <tr><td class=\"mono\">Project proximity</td><td class=\"mono\">Frombus engineers know Dingus, not Carambola</td></tr>\n    <tr><td class=\"mono\">Domain proximity</td><td class=\"mono\">a heart specialist knows ear problems better than a software engineer, worse than an audiologist</td></tr>\n    <tr><td class=\"mono\">Time effect</td><td class=\"mono\">calculus fades without use; experienced engineers know their project better than new ones</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "sample",
     "title": "تحليل جمهور بالمثال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Sample audience analysis <span class=\"g\">تحليل جمهور بالمثال</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.7</span>\n  <span class=\"lead\">نظام إدارة الحرم الجامعي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The target audience for the Smart Campus Management System falls into the following roles: software engineers and technical product managers. The target audience has the following proximity to the knowledge. My target audience already knows REST APIs, which are similar to the APIs used in the Smart Campus Management System. My target audience knows Python, but has limited experience developing applications using the new Django framework. My target audience studied databases and SQL at university, but some members of the team need a refresher on database relationships and JOIN operations.</p>\n  </div>\n  <div class=\"ar\">الجمهور المستهدف لنظام إدارة الحرم الجامعي الذكي بيقع في الأدوار دي: مهندسو البرمجيات، ومديرو المنتج التقنيون. والجمهور المستهدف عنده القرب ده من المعرفة: جمهوري عارف الـ REST APIs أصلًا، وهي شبيهة بالـ APIs المستخدمة في النظام. وجمهوري عارف بايثون، لكن خبرته محدودة في تطوير تطبيقات بإطار Django الجديد. وجمهوري درس قواعد البيانات و SQL في الجامعة، لكن بعض أعضاء الفريق محتاجين مراجعة على علاقات قواعد البيانات وعمليات JOIN.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Roles</td><td class=\"mono\">software engineers, technical product managers</td></tr>\n    <tr><td class=\"mono\">Knows already</td><td class=\"mono\">REST APIs, similar to the ones the system uses</td></tr>\n    <tr><td class=\"mono\">Partly knows</td><td class=\"mono\">Python, but limited experience with the new Django framework</td></tr>\n    <tr><td class=\"mono\">Needs a refresher</td><td class=\"mono\">database relationships and JOIN operations, studied at university</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "needs",
     "title": "الجمهور محتاج يتعلم إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>What the audience needs to learn <span class=\"g\">الجمهور محتاج يتعلم إيه</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.8</span>\n  <span class=\"lead\">قايمة مهام بالترتيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Write down a list of everything your target audience needs to learn to accomplish goals. In some cases the list should hold tasks that the target audience needs to perform. For the Smart Campus example, after reading the documentation the audience will know how to do the following tasks: use REST APIs to retrieve student and course information, develop a simple web application using the Django framework, connect a Django application to a database, define database relationships between students, courses and instructors, and use SQL JOIN operations to retrieve related data from multiple tables.</p>\n  </div>\n  <div class=\"ar\">اكتب قايمة بكل اللي جمهورك المستهدف محتاج يتعلمه عشان يحقق أهدافه. وفي حالات كتير القايمة لازم تشيل المهام اللي الجمهور محتاج ينفذها. وفي مثال الحرم الجامعي، بعد قراءة التوثيق الجمهور هيعرف يعمل المهام دي: يستخدم REST APIs عشان يجيب بيانات الطلبة والمواد، ويطوّر تطبيق ويب بسيط بإطار Django، ويوصّل تطبيق Django بقاعدة بيانات، ويحدد علاقات قاعدة البيانات بين الطلبة والمواد والمدرسين، ويستخدم عمليات SQL JOIN عشان يجيب بيانات مرتبطة من أكتر من جدول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Note that your audience must sometimes master tasks in a certain order. For example, your audience might need to learn how to build and execute programs in a new development environment before learning how to write particular kinds of programs.</p>\n  </div>\n  <div class=\"ar\">وخد بالك إن جمهورك ساعات لازم يتقن المهام بترتيب معين. مثلًا، ممكن يحتاج يتعلم إزاي يبني وينفّذ برامج في بيئة تطوير جديدة قبل ما يتعلم يكتب أنواع معينة من البرامج.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Task 1</td><td class=\"mono\">use REST APIs to retrieve student and course information</td></tr>\n    <tr><td class=\"mono\">Task 2</td><td class=\"mono\">develop a simple web application using the Django framework</td></tr>\n    <tr><td class=\"mono\">Task 3</td><td class=\"mono\">connect a Django application to a database</td></tr>\n    <tr><td class=\"mono\">Task 4</td><td class=\"mono\">define database relationships between students, courses and instructors</td></tr>\n    <tr><td class=\"mono\">Task 5</td><td class=\"mono\">use SQL JOIN operations to retrieve related data from multiple tables</td></tr>\n    <tr><td class=\"mono\">Order matters</td><td class=\"mono\">build and execute programs in a new environment before writing particular kinds of programs</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "fit",
     "title": "ظبّط التوثيق على جمهورك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Fit documentation to your audience <span class=\"g\">ظبّط التوثيق على جمهورك</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.9</span>\n  <span class=\"lead\">المفردات والمفاهيم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You must create explanations that satisfy your audience&#39;s curiosity rather than your own. How do you step out of yourself in order to fit documentation to the audience? Unfortunately we can offer no easy answers, but we can offer a few parameters to focus on.</p>\n  </div>\n  <div class=\"ar\">لازم تعمل شروح بتشبع فضول جمهورك، مش فضولك إنت. وإزاي تخرج من نفسك عشان تظبّط التوثيق على الجمهور؟ للأسف مفيش إجابات سهلة، لكن فيه شوية معايير تركز عليها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Vocabulary and concepts: match your vocabulary to your audience. Be mindful of proximity: the people on your team probably understand your team&#39;s abbreviations, but do people on other teams understand those same abbreviations? As your target audience widens, assume that you must explain more. Similarly, experienced people on your software team probably understand the implementation details and data structures of your team&#39;s project, but nearly everyone else, including new members of your team, does not. Unless you are writing specifically for other experienced members of your team, you typically must explain more than you expect.</p>\n  </div>\n  <div class=\"ar\">المفردات والمفاهيم: ظبّط مفرداتك على جمهورك. وخلي بالك من القرب: الناس في فريقك غالبًا فاهمين اختصارات فريقك، لكن هل الناس في فرق تانية فاهمين نفس الاختصارات؟ وكل ما جمهورك المستهدف يتوسع، افترض إنك لازم تشرح أكتر. وبالمثل، الناس الخبراء في فريق البرمجيات غالبًا فاهمين تفاصيل التنفيذ وهياكل البيانات في مشروع الفريق، لكن تقريبًا كل حد تاني، ومنهم الأعضاء الجدد في فريقك، مش فاهمينها. ولو مش بتكتب تحديدًا لأعضاء خبراء تانيين في فريقك، فعادةً لازم تشرح أكتر مما تتوقع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">The aim</td><td class=\"mono\">satisfy your audience&#39;s curiosity, not your own</td></tr>\n    <tr><td class=\"mono\">Vocabulary</td><td class=\"mono\">match it to your audience</td></tr>\n    <tr><td class=\"mono\">Abbreviations</td><td class=\"mono\">your team knows them, other teams may not</td></tr>\n    <tr><td class=\"mono\">Wider audience</td><td class=\"mono\">assume you must explain more</td></tr>\n    <tr><td class=\"mono\">Implementation details</td><td class=\"mono\">only your experienced team members know them</td></tr>\n    <tr><td class=\"mono\">Rule of thumb</td><td class=\"mono\">explain more than you expect to</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "curse",
     "title": "لعنة المعرفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Curse of knowledge <span class=\"g\">لعنة المعرفة</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.10</span>\n  <span class=\"lead\">الخبير ينسى إن المبتدئ مايعرفش.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Experts often suffer from the curse of knowledge, which means that their expert understanding of a topic ruins their explanations to newcomers. As experts it is easy to forget that novices do not know what you already know. Novices might not understand explanations that make passing reference to subtle interactions and deep systems that the expert does not stop to explain. From the novice&#39;s point of view, the curse of knowledge is a File not found linker error due to a module not yet compiled.</p>\n  </div>\n  <div class=\"ar\">الخبراء كتير بيعانوا من لعنة المعرفة، ومعناها إن فهمهم الخبير لموضوع بيخرّب شرحهم للمبتدئين. وبصفتك خبير، سهل تنسى إن المبتدئين مايعرفوش اللي إنت عارفه. والمبتدئين ممكن مايفهموش شروح بتمر مرور الكرام على تفاعلات دقيقة وأنظمة عميقة والخبير ماوقفش يشرحها. ومن وجهة نظر المبتدئ، لعنة المعرفة زي خطأ linker اسمه File not found بسبب موديول لسه ماتجمّعش.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise gives a paragraph aimed at physicians who have never programmed before: C is a mid-level language, higher than assembly language but lower than Python and Java. The C language provides programmers fine-grained control over all aspects of a program. For example, using the C Standard Library, it is easy to allocate and free blocks of memory. In C, manipulating pointers directly is mundane. The answer says this paragraph suffers immensely from the curse of knowledge, because the target audience has never programmed before, so the following terms are inappropriate or unfamiliar: language, mid-level language, assembly language, Python, Java, program, C Standard Library, allocate and free blocks of memory, and pointers.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيدي فقرة موجهة لأطباء ماعملوش برمجة قبل كده: إن C لغة متوسطة المستوى، أعلى من لغة التجميع وأقل من بايثون وجافا، وبتدي المبرمجين تحكم دقيق في كل جوانب البرنامج، ومثلًا باستخدام مكتبة C القياسية بيسهل تحجز وتحرر بلوكات الذاكرة، وفي C التعامل المباشر مع المؤشرات حاجة عادية. والإجابة بتقول إن الفقرة دي بتعاني بشدة من لعنة المعرفة، لأن الجمهور المستهدف ماعملش برمجة قبل كده، فالمصطلحات دي غير مناسبة أو غير مألوفة: language، و mid-level language، و assembly language، و Python، و Java، و program، و C Standard Library، و allocate and free blocks of memory، و pointers.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The second part asks: suppose the preceding paragraph was aimed at undergraduate computer science students new to C but comfortable with Python. Does the paragraph still suffer from the curse of knowledge? The answer: yes, it also suffers for the alternative audience, because the average Python programmer is unaware of manipulating memory or pointers. A better introductory paragraph would compare and contrast C with Python.</p>\n  </div>\n  <div class=\"ar\">والجزء التاني بيسأل: لو الفقرة دي كانت موجهة لطلبة بكالوريوس علوم حاسب جداد في C لكن مرتاحين في بايثون، هل لسه بتعاني من لعنة المعرفة؟ الإجابة: أيوه، بتعاني كمان مع الجمهور البديل، لأن مبرمج بايثون العادي مش عارف حاجة عن التحكم في الذاكرة ولا المؤشرات. والفقرة المقدمة الأحسن كانت هتقارن C ببايثون.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Curse of knowledge</td><td class=\"mono\">expert understanding ruins explanations to newcomers</td></tr>\n    <tr><td class=\"mono\">Novices</td><td class=\"mono\">do not know what you already know</td></tr>\n    <tr><td class=\"mono\">For the novice it feels like</td><td class=\"mono\">a File not found linker error, a module not yet compiled</td></tr>\n    <tr><td class=\"mono\">Exercise audience 1</td><td class=\"mono\">physicians who never programmed: language, assembly, Python, Java, C Standard Library, memory blocks, pointers are all unfamiliar</td></tr>\n    <tr><td class=\"mono\">Exercise audience 2</td><td class=\"mono\">undergraduate students new to C but comfortable with Python: still cursed, because they do not know memory or pointers</td></tr>\n    <tr><td class=\"mono\">Better opening</td><td class=\"mono\">compare and contrast C with Python</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "words",
     "title": "كلمات بسيطة وثقافة وتعبيرات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Simple words, culture and idioms <span class=\"g\">كلمات بسيطة وثقافة وتعبيرات</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.11</span>\n  <span class=\"lead\">بلاش تعبيرات محلية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>English has become the dominant language for technical communication worldwide. However, a significant percentage of technical readers are more comfortable in languages other than English. Therefore prefer simple words over complex words, and avoid obsolete or overly complex English words. Sesquipedalian and rare words repel some readers.</p>\n  </div>\n  <div class=\"ar\">الإنجليزي بقى اللغة المسيطرة على التواصل التقني في العالم. لكن نسبة كبيرة من القراء التقنيين مرتاحين أكتر في لغات غير الإنجليزي. وعشان كده فضّل الكلمات البسيطة على المعقدة، وابعد عن الكلمات الإنجليزية القديمة أو المعقدة زيادة. والكلمات الطويلة الغريبة بتنفّر بعض القراء.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Keep your writing culturally neutral. Do not require readers to understand the intricacies of NASCAR, cricket or sumo in order to understand how a piece of software works. Idioms are phrases whose overall meaning differs from the literal meaning of the individual words in that phrase. For example, a piece of cake, and Bob&#39;s your uncle. Cake? Bob? Most readers from the United States recognize the first idiom; most British readers recognize the second. If you are writing strictly for a British audience then Bob&#39;s your uncle can be fine, but if you are writing for an international audience then replace that idiom with this task is done.</p>\n  </div>\n  <div class=\"ar\">خلي كتابتك محايدة ثقافيًا. ماتطلبش من القراء يفهموا تفاصيل NASCAR أو الكريكيت أو السومو عشان يفهموا برنامج بيشتغل إزاي. والتعبيرات الاصطلاحية هي عبارات معناها الكلي مختلف عن المعنى الحرفي لكلماتها. مثلًا a piece of cake، و Bob&#39;s your uncle. كيكة؟ وبوب؟ أغلب القراء من أمريكا بيعرفوا التعبير الأول، وأغلب القراء البريطانيين بيعرفوا التاني. ولو بتكتب لجمهور بريطاني بس فالتاني ممكن يبقى كويس، لكن لو بتكتب لجمهور دولي فبدّله بـ this task is done.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Idioms are so deeply ingrained in our speech that the special nonliteral meaning of idioms becomes invisible to us. That is, idioms are another form of the curse of knowledge. Note that some people in your audience use translation software to read your documentation, and translation software tends to struggle more with cultural references and idioms than with plain, simple English.</p>\n  </div>\n  <div class=\"ar\">التعبيرات الاصطلاحية متجذرة في كلامنا لدرجة إن معناها الخاص غير الحرفي بيبقى غير مرئي لينا. يعني التعبيرات الاصطلاحية شكل تاني من لعنة المعرفة. وخد بالك إن بعض الناس في جمهورك بيستخدموا برامج ترجمة عشان يقرأوا التوثيق، وبرامج الترجمة بتتعثر أكتر مع الإشارات الثقافية والتعبيرات الاصطلاحية من الإنجليزي البسيط الواضح.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks to identify the problems in three sentences. As of Version 3.0, it was still kosher to call the Frambus method: in some places in the world kosher has become slang for acceptable usage, but many readers will wonder how religious dietary laws pertain to software. Deciding which Blog Resource constraints are combinable is a sticky wicket: a sticky wicket is British slang which does not travel well, and substituting challenging problem fixes it. Be that as it may, you still have to write unit tests: be that as it may is an idiom, and substituting the transition However fixes the problem.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب تحدد مشاكل تلات جمل. جملة As of Version 3.0, it was still kosher to call the Frambus method: في أماكن kosher بقت عامية معناها «مقبول»، لكن قراء كتير هيتساءلوا إيه علاقة قوانين الأكل الدينية بالبرمجيات. وجملة Deciding which Blog Resource constraints are combinable is a sticky wicket: الـ sticky wicket عامية بريطانية مابتفهمش بره بريطانيا، ولو بدلتها بـ challenging problem المشكلة تتحل. وجملة Be that as it may, you still have to write unit tests: التعبير ده اصطلاحي، ولو بدلته بالانتقال However المشكلة تتحل.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Simple words</td><td class=\"mono\">prefer them; avoid obsolete or overly complex words</td></tr>\n    <tr><td class=\"mono\">Why</td><td class=\"mono\">many technical readers are more comfortable outside English</td></tr>\n    <tr><td class=\"mono\">Cultural neutrality</td><td class=\"mono\">no NASCAR, cricket or sumo knowledge required</td></tr>\n    <tr><td class=\"mono\">Idioms</td><td class=\"mono\">phrases whose overall meaning differs from the literal words</td></tr>\n    <tr><td class=\"mono\">Examples</td><td class=\"mono\">a piece of cake (US), Bob&#39;s your uncle (UK)</td></tr>\n    <tr><td class=\"mono\">Idioms are</td><td class=\"mono\">another form of the curse of knowledge</td></tr>\n    <tr><td class=\"mono\">Translation software</td><td class=\"mono\">struggles more with cultural references and idioms</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "grammar",
     "title": "القدر الكافي من النحو",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Just enough grammar <span class=\"g\">القدر الكافي من النحو</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.12</span>\n  <span class=\"lead\">أجزاء الكلام التمانية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Grammarians do not all agree on the number or types of parts of speech. The table in the slide focuses on the parts of speech relevant to this course: noun, pronoun, adjective, verb, adverb, preposition, conjunction and transition. A noun is a person, place, concept or thing, as in Sam runs races. A pronoun is a word that stands in for a noun or a larger structure already named, as in Sam runs races, he likes to compete. An adjective is a word or phrase that modifies a noun, as in Sam wears blue shoes. A verb is an action word or phrase, as in Sam runs races. An adverb is a word or phrase that modifies a verb, an adjective or another adverb, as in Sam runs slowly.</p>\n  </div>\n  <div class=\"ar\">علما النحو مابيتفقوش كلهم على عدد أجزاء الكلام ولا أنواعها. والجدول في السلايد بيركز على أجزاء الكلام المهمة للكورس: الاسم، والضمير، والصفة، والفعل، والحال، وحرف الجر، وحرف العطف، والانتقال. والاسم شخص أو مكان أو مفهوم أو شيء، زي Sam runs races. والضمير اسم بيحل محل اسم تاني أو تركيب أكبر، زي Sam runs races, he likes to compete. والصفة كلمة أو عبارة بتوصف اسم، زي Sam wears blue shoes. والفعل كلمة أو عبارة حركة، زي Sam runs races. والحال كلمة أو عبارة بتوصف فعل أو صفة أو حال تاني، زي Sam runs slowly.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A preposition is a word or phrase specifying the positional relationship of two nouns, as in Sam&#39;s sneakers are seldom on his shelf. A conjunction is a word that connects two nouns or phrases, as in Sam&#39;s trophies and ribbons live only in his imagination. A transition is a word or phrase that connects two sentences, as in Sam runs races weekly, however, he finishes races weakly.</p>\n  </div>\n  <div class=\"ar\">وحرف الجر كلمة أو عبارة بتحدد العلاقة المكانية بين اسمين، زي Sam&#39;s sneakers are seldom on his shelf. وحرف العطف كلمة بتربط اسمين أو عبارتين، زي Sam&#39;s trophies and ribbons live only in his imagination. والانتقال كلمة أو عبارة بتربط جملتين، زي Sam runs races weekly, however, he finishes races weakly.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Part of speech</th><th>Definition</th><th>Example</th></tr>\n    <tr><td class=\"mono\">Noun</td><td class=\"mono\">a person, place, concept or thing</td><td class=\"mono\">Sam runs races.</td></tr>\n    <tr><td class=\"mono\">Pronoun</td><td class=\"mono\">a noun that replaces another noun or larger structure</td><td class=\"mono\">Sam runs races. He likes to compete.</td></tr>\n    <tr><td class=\"mono\">Adjective</td><td class=\"mono\">modifies a noun</td><td class=\"mono\">Sam wears blue shoes.</td></tr>\n    <tr><td class=\"mono\">Verb</td><td class=\"mono\">an action word or phrase</td><td class=\"mono\">Sam runs races.</td></tr>\n    <tr><td class=\"mono\">Adverb</td><td class=\"mono\">modifies a verb, an adjective or another adverb</td><td class=\"mono\">Sam runs slowly.</td></tr>\n    <tr><td class=\"mono\">Preposition</td><td class=\"mono\">positional relationship of two nouns</td><td class=\"mono\">Sam&#39;s sneakers are seldom on his shelf.</td></tr>\n    <tr><td class=\"mono\">Conjunction</td><td class=\"mono\">connects two nouns or phrases</td><td class=\"mono\">Sam&#39;s trophies and ribbons live only in his imagination.</td></tr>\n    <tr><td class=\"mono\">Transition</td><td class=\"mono\">connects two sentences</td><td class=\"mono\">Sam runs races weekly. However, he finishes races weakly.</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "parts",
     "title": "الأسماء والضمائر والأفعال والباقي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Nouns, pronouns, verbs and the rest <span class=\"g\">الأسماء والضمائر والأفعال والباقي</span></h2>\n  <span class=\"en2\">English · Lecture 5 · 5.13</span>\n  <span class=\"lead\">تمارين محلولة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Nouns represent people, places or things. Judy, Antarctica and hammers are all nouns, but so are intangible concepts like robustness and perfection. In the example passage, an object must copy any underlying values that the object wants to change, and the protocol buffers in the codebase are huge, so copying the protocol buffers is unacceptably expensive, the nouns are formatted in bold in the slide.</p>\n  </div>\n  <div class=\"ar\">الأسماء بتمثل أشخاص أو أماكن أو أشياء. Judy و Antarctica و hammers كلها أسماء، وكذلك المفاهيم غير المادية زي robustness و perfection. وفي المقطع اللي بيقول إن الأوبجكت لازم ينسخ أي قيم أساسية عايز يغيّرها، وإن protocol buffers في الكود بيز كبيرة جدًا فنقلها مكلف بشكل غير مقبول، الأسماء محددة بالخط العريض في السلايد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Pronouns are an indirection layer, pointers to or substitutions for other nouns or sentences. In Janet writes great code. She is a senior staff engineer, the first sentence establishes Janet as a noun and the second replaces the noun Janet with the pronoun She. In the following example the pronoun This replaces an entire sentence: Most applications are not sufficiently tested. This is poor engineering. The exercise asks for the three pronouns in: the cafeteria featured peanut butter and plum jam on rye toast; employees found it awesome and wished they could eat this every day. The pronouns are it and they and this.</p>\n  </div>\n  <div class=\"ar\">الضمائر طبقة غير مباشرة، مؤشرات أو بدائل لأسماء أو جمل تانية. وفي جملة Janet writes great code. She is a senior staff engineer، الجملة الأولى بتحدد Janet كاسم والتانية بتحل الضمير She محل الاسم Janet. وفي المثال اللي بعدها الضمير This بيحل محل جملة كاملة: Most applications are not sufficiently tested. This is poor engineering. والتمرين بيطلب التلات ضمائر في المقطع بتاع الكافتيريا والموظفين، والضمائر هي it و they و this.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A verb is an action word or phrase. When you want to represent the relationship between two nouns, an actor and a target, the verb does the work: it identifies what the actor does to the target. Each sentence must contain at least one verb, as in Sakai prefers pasta, Rick likes the ocean, Smurfs are blue, Jess suffers from allergies. Some sentences contain multiple verbs, as in Nala suffers from allergies and sneezes constantly, or the program runs slowly but fails quickly. Depending on tense and conjugation a verb could consist of one word or multiple words: Tina was eating breakfast a few hours ago, Tina is eating lunch right now, Tina will eat dinner tonight at 7:00.</p>\n  </div>\n  <div class=\"ar\">الفعل كلمة أو عبارة حركة. ولما تعايز تعبّر عن العلاقة بين اسمين، فاعل وهدف، الفعل هو اللي بيعمل الشغل: بيحدد الفاعل بيعمل إيه في الهدف. وكل جملة لازم فيها فعل واحد على الأقل، زي Sakai prefers pasta و Rick likes the ocean و Smurfs are blue و Jess suffers from allergies. وفيه جمل فيها أكتر من فعل، زي Nala suffers from allergies and sneezes constantly، أو the program runs slowly but fails quickly. وحسب الزمن والتصريف الفعل ممكن يكون كلمة أو أكتر: Tina was eating breakfast a few hours ago، و Tina is eating lunch right now، و Tina will eat dinner tonight at 7:00.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Adjectives modify nouns: Tom likes red balloons, he prepares delicious food, he fixed eight bugs at work. Most adverbs modify verbs: Jane efficiently fixes bugs, and the adverb is not necessarily right next to its verb, as in Jane fixes bugs efficiently. Adverbs can also modify adjectives or other adverbs. The exercise asks for the four adjectives in: engineering is a great career for a brilliant mind; I know a clever engineer who could excel at any intellectual task. They are great, brilliant, clever and intellectual.</p>\n  </div>\n  <div class=\"ar\">الصفات بتوصف الأسماء: Tom likes red balloons، و he prepares delicious food، و he fixed eight bugs at work. وأغلب الأحوال بتوصف الأفعال: Jane efficiently fixes bugs، والحال مش لازم يبقى جنب فعله بالظبط، زي Jane fixes bugs efficiently. والأحوال ممكن كمان توصف صفات أو أحوال تانية. والتمرين بيطلب الأربع صفات في المقطع بتاع الهندسة والمهندس الذكي، وهم great و brilliant و clever و intellectual.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Prepositions specify the relationship between two things. Some answer where is this thing relative to that other thing: the submenu lies under the menu, the definition appears next to the term, the print function falls within the main routine. Others answer when is this event relative to that other event: the program evaluates the addition operation before evaluating the subtraction operation, the cron daemon executes the script every Tuesday at noon. A few prepositions, for example by and of, answer other kinds of questions about relationships: the C Programming Language by Kernighan and Richie remains popular. Note that some English words fall into multiple grammatical categories: under is usually a preposition, but it can also serve as an adverb or adjective depending on context. The exercise asks for the two prepositions in: parameters may optionally appear within a URL, after the path. They are within and after.</p>\n  </div>\n  <div class=\"ar\">حروف الجر بتحدد العلاقة بين حاجتين. بعضها بيجاوب على سؤال «فين الحاجة دي بالنسبة للحاجة التانية»: the submenu lies under the menu، و the definition appears next to the term، و the print function falls within the main routine. وبعضها بيجاوب على سؤال «إمتى الحدث ده بالنسبة للحدث التاني»: the program evaluates the addition operation before evaluating the subtraction operation، و the cron daemon executes the script every Tuesday at noon. وشوية حروف جر، زي by و of، بتجاوب أسئلة تانية عن العلاقات: the C Programming Language by Kernighan and Richie remains popular. وخد بالك إن كلمات إنجليزية كتير بتقع في أكتر من خانة نحوية: under عادةً حرف جر، لكن ممكن يبقى حال أو صفة حسب السياق. والتمرين بيطلب حرفي الجر في جملة الباراميترز في الـ URL، وهم within و after.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Conjunctions connect phrases or nouns within a sentence; transitions connect sentences themselves. The most important conjunctions are and, but and or. In Olivia writes great internal code and documentation but seldom works on open-source projects, and connects code with documentation, while but connects the first half of the sentence with the second. The most important transitions in technical writing are however, therefore and for example. In Juan is a wonderful coder. However, he rarely writes sufficient tests. For example, Juan coded a 5,000-line FFT package that contained only a single 10-line unit test, notice how the transitions connect and contextualize the sentences. The final exercise asks for the most appropriate transition: Barbara typically studies problems for a long time before writing the first line of code, blank she spontaneously coded a method the other day when she was suddenly inspired. The best transition is However.</p>\n  </div>\n  <div class=\"ar\">حروف العطف بتربط عبارات أو أسماء جوه الجملة، والانتقالات بتربط الجمل نفسها. وأهم حروف العطف: and و but و or. وفي جملة Olivia writes great internal code and documentation but seldom works on open-source projects، الـ and بتربط code بـ documentation، والـ but بتربط النص الأول من الجملة بالتاني. وأهم الانتقالات في الكتابة التقنية: however و therefore و for example. وفي المقطع بتاع Juan اللي بيكتب كود رائع لكن نادرًا ما بيكتب اختبارات كافية، ومثال إنه كتب باكدج FFT بـ ٥٠٠٠ سطر فيه unit test واحد بـ ١٠ سطور، لاحظ إزاي الانتقالات بتربط الجمل وتديها سياق. والتمرين الأخير بيطلب أنسب انتقال لجملة باربرا اللي بتدرس المشاكل وقت طويل قبل ما تكتب أول سطر كود، وبعدين كتبت ميثود فجأة لما اتلهمت، وأفضل انتقال هو However.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: Lecture 7, Writing for Your Audience, English Technical Writing Part 2, Dr. Yasmin Alsakar.</p>\n  </div>\n  <div class=\"ar\">المصدر: المحاضرة السابعة Writing for Your Audience، الجزء التاني من الكتابة التقنية الإنجليزية، للدكتورة ياسمين السقار.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Technical writing is the writing of:",
     "qAr": "الكتابة التقنية هي كتابة:",
     "opts": [
      "people in technical fields, science and engineering",
      "novelists",
      "journalists",
      "poets"
     ],
     "optsAr": [
      "الناس في المجالات التقنية، العلوم والهندسة",
      "الروائيين",
      "الصحفيين",
      "الشعراء"
     ],
     "a": 0,
     "why": "The writing of those involved in technical fields.",
     "whyAr": "كتابة اللي بيشتغلوا في المجالات التقنية.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "The purpose of technical writing is:",
     "qAr": "الغرض من الكتابة التقنية:",
     "opts": [
      "to entertain readers",
      "to deliver technical information adapted to the readers&#39; needs, understanding and background",
      "to sell products",
      "to tell stories"
     ],
     "optsAr": [
      "تسلية القراء",
      "توصيل معلومات تقنية متكيّفة مع احتياجات القراء وفهمهم وخلفيتهم",
      "بيع منتجات",
      "حكي حكايات"
     ],
     "a": 1,
     "why": "Adapted to their needs, level of understanding and background.",
     "whyAr": "متكيّفة مع احتياجاتهم ومستوى فهمهم وخلفيتهم.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Technical writing is intended to communicate to:",
     "qAr": "الكتابة التقنية هدفها التواصل مع:",
     "opts": [
      "everyone",
      "a specific audience for a specific purpose",
      "only experts",
      "only beginners"
     ],
     "optsAr": [
      "كل الناس",
      "جمهور محدد لغرض محدد",
      "الخبراء بس",
      "المبتدئين بس"
     ],
     "a": 1,
     "why": "A specific audience, for a specific purpose.",
     "whyAr": "جمهور محدد، لغرض محدد.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which characteristic means using clear words and unambiguous sentences?",
     "qAr": "أنهي خاصية معناها كلمات واضحة وجمل غير غامضة؟",
     "opts": [
      "conciseness",
      "clarity",
      "accuracy",
      "accessibility"
     ],
     "optsAr": [
      "الإيجاز",
      "الوضوح",
      "الدقة",
      "سهولة الوصول"
     ],
     "a": 1,
     "why": "Clarity.",
     "whyAr": "الوضوح.",
     "sec": "chars"
    },
    {
     "type": "mc",
     "q": "Conciseness means communicating clearly and briefly:",
     "qAr": "الإيجاز معناه توصيل المعلومة بوضوح واختصار:",
     "opts": [
      "while dropping details",
      "while keeping all essential details",
      "using long sentences",
      "with repetition"
     ],
     "optsAr": [
      "مع إسقاط التفاصيل",
      "مع الحفاظ على كل التفاصيل الأساسية",
      "بجمل طويلة",
      "بتكرار"
     ],
     "a": 1,
     "why": "Without unnecessary words, but all essential details stay.",
     "whyAr": "من غير كلمات زيادة، لكن التفاصيل الأساسية تفضل.",
     "sec": "chars"
    },
    {
     "type": "mc",
     "q": "Accessibility is achieved by using:",
     "qAr": "سهولة الوصول بتتحقق باستخدام:",
     "opts": [
      "footnotes only",
      "headings, subheadings, lists, tables, a table of contents and an index",
      "long paragraphs",
      "pictures only"
     ],
     "optsAr": [
      "الحواشي بس",
      "العناوين والعناوين الفرعية والقوايم والجداول وفهرس المحتويات والفهرس",
      "فقرات طويلة",
      "صور بس"
     ],
     "a": 1,
     "why": "Headings, lists, tables, a table of contents, an index.",
     "whyAr": "عناوين وقوايم وجداول وفهرس محتويات وفهرس.",
     "sec": "chars"
    },
    {
     "type": "mc",
     "q": "Correctness means following:",
     "qAr": "الصحة معناها اتباع:",
     "opts": [
      "grammar, punctuation, technical conventions and formatting standards",
      "the manager&#39;s style",
      "the shortest path",
      "only the spell checker"
     ],
     "optsAr": [
      "القواعد النحوية والترقيم والأعراف التقنية ومعايير التنسيق",
      "أسلوب المدير",
      "أقصر طريق",
      "مدقق التهجئة بس"
     ],
     "a": 0,
     "why": "Grammar, punctuation, conventions, formatting.",
     "whyAr": "نحو وترقيم وأعراف وتنسيق.",
     "sec": "chars"
    },
    {
     "type": "mc",
     "q": "Good documentation equals:",
     "qAr": "التوثيق الكويس بيساوي:",
     "opts": [
      "everything you know",
      "the knowledge the audience needs minus what they already have",
      "the longest document",
      "the newest technology"
     ],
     "optsAr": [
      "كل اللي إنت عارفه",
      "المعرفة اللي الجمهور محتاجها ناقص اللي عنده أصلًا",
      "أطول مستند",
      "أحدث تقنية"
     ],
     "a": 1,
     "why": "Knowledge and skills needed, minus current knowledge and skills.",
     "whyAr": "المعرفة والمهارات المطلوبة ناقص المعرفة الحالية.",
     "sec": "audience"
    },
    {
     "type": "mc",
     "q": "The simpler approach to defining an audience identifies:",
     "qAr": "الطريقة الأبسط لتحديد الجمهور بتحدد:",
     "opts": [
      "the audience&#39;s roles and their proximity to the knowledge",
      "their age and gender",
      "their salary",
      "their devices"
     ],
     "optsAr": [
      "أدوار الجمهور وقربه من المعرفة",
      "سنهم ونوعهم",
      "مرتبهم",
      "أجهزتهم"
     ],
     "a": 0,
     "why": "Roles, then proximity to the knowledge.",
     "whyAr": "الأدوار، وبعدين القرب من المعرفة.",
     "sec": "define"
    },
    {
     "type": "mc",
     "q": "Which is a sample role in the lecture?",
     "qAr": "أنهي دور نموذجي في المحاضرة؟",
     "opts": [
      "technical program manager",
      "taxi driver",
      "chef",
      "football coach"
     ],
     "optsAr": [
      "مدير برنامج تقني",
      "سواق تاكسي",
      "شيف",
      "مدرب كورة"
     ],
     "a": 0,
     "why": "Technical, non-engineer roles such as technical program managers.",
     "whyAr": "أدوار تقنية غير هندسية زي مديري البرامج التقنية.",
     "sec": "roles"
    },
    {
     "type": "mc",
     "q": "You can depend on software engineers knowing:",
     "qAr": "تقدر تعتمد على إن مهندسي البرمجيات عارفين:",
     "opts": [
      "O(n)",
      "medical diagnosis",
      "cricket rules",
      "NASCAR history"
     ],
     "optsAr": [
      "O(n)",
      "التشخيص الطبي",
      "قواعد الكريكيت",
      "تاريخ NASCAR"
     ],
     "a": 0,
     "why": "Big O notation; you cannot depend on non-technical roles knowing O(n).",
     "whyAr": "تدوين big O، لكن ماتقدرش تعتمد على الأدوار غير التقنية.",
     "sec": "roles"
    },
    {
     "type": "mc",
     "q": "Roles by themselves are insufficient because:",
     "qAr": "الأدوار لوحدها مش كافية لأن:",
     "opts": [
      "knowledge within the same role diverges",
      "roles change every year",
      "people lie about roles",
      "roles are not measurable"
     ],
     "optsAr": [
      "المعرفة جوه نفس الدور بتفترق",
      "الأدوار بتتغير كل سنة",
      "الناس بتكدب في أدوارها",
      "الأدوار مش قابلة للقياس"
     ],
     "a": 0,
     "why": "Amal Python, Sharon C++, Micah Java.",
     "whyAr": "أمل بايثون، شيرون C++، ميكا جافا.",
     "sec": "proximity"
    },
    {
     "type": "mc",
     "q": "Time affects proximity because:",
     "qAr": "الوقت بيأثر على القرب لأن:",
     "opts": [
      "knowledge fades when unused",
      "people forget their names",
      "projects end",
      "documents get old"
     ],
     "optsAr": [
      "المعرفة بتخف لما ماتستخدمش",
      "الناس بتنسى أسماءها",
      "المشاريع بتخلص",
      "المستندات بتقدم"
     ],
     "a": 0,
     "why": "Most engineers do not use calculus, so it fades.",
     "whyAr": "أغلب المهندسين مايستخدموش التكامل فبيخف.",
     "sec": "proximity"
    },
    {
     "type": "mc",
     "q": "In the Smart Campus example, the audience already knows:",
     "qAr": "في مثال الحرم الجامعي، الجمهور عارف أصلًا:",
     "opts": [
      "Django",
      "REST APIs",
      "JOIN operations",
      "database relationships"
     ],
     "optsAr": [
      "Django",
      "REST APIs",
      "عمليات JOIN",
      "علاقات قواعد البيانات"
     ],
     "a": 1,
     "why": "REST APIs, similar to the ones the system uses.",
     "whyAr": "REST APIs، وهي شبيهة بالمستخدمة في النظام.",
     "sec": "sample"
    },
    {
     "type": "mc",
     "q": "In the same example, the team needs a refresher on:",
     "qAr": "وفي نفس المثال، الفريق محتاج مراجعة على:",
     "opts": [
      "Python",
      "REST APIs",
      "database relationships and JOIN operations",
      "Django installation"
     ],
     "optsAr": [
      "بايثون",
      "REST APIs",
      "علاقات قواعد البيانات وعمليات JOIN",
      "تثبيت Django"
     ],
     "a": 2,
     "why": "Some members need a refresher there.",
     "whyAr": "بعض الأعضاء محتاجين مراجعة فيها.",
     "sec": "sample"
    },
    {
     "type": "mc",
     "q": "The first task listed for the Smart Campus documentation is:",
     "qAr": "أول مهمة في توثيق الحرم الجامعي:",
     "opts": [
      "connect Django to a database",
      "use REST APIs to retrieve student and course information",
      "use SQL JOIN",
      "define database relationships"
     ],
     "optsAr": [
      "توصيل Django بقاعدة بيانات",
      "استخدام REST APIs لجلب بيانات الطلبة والمواد",
      "استخدام SQL JOIN",
      "تحديد علاقات قاعدة البيانات"
     ],
     "a": 1,
     "why": "Use REST APIs first.",
     "whyAr": "استخدام REST APIs الأول.",
     "sec": "needs"
    },
    {
     "type": "mc",
     "q": "Sometimes the audience must master tasks:",
     "qAr": "ساعات الجمهور لازم يتقن المهام:",
     "opts": [
      "in a certain order",
      "all at once",
      "in random order",
      "without practice"
     ],
     "optsAr": [
      "بترتيب معين",
      "كلها مرة واحدة",
      "بترتيب عشوائي",
      "من غير تمرين"
     ],
     "a": 0,
     "why": "For example, build and execute programs before writing particular kinds.",
     "whyAr": "مثلًا يبني وينفّذ برامج قبل ما يكتب أنواع معينة.",
     "sec": "needs"
    },
    {
     "type": "mc",
     "q": "You must create explanations that satisfy:",
     "qAr": "لازم تعمل شروح بتشبع:",
     "opts": [
      "your own curiosity",
      "your audience&#39;s curiosity",
      "the manager&#39;s curiosity",
      "no one"
     ],
     "optsAr": [
      "فضولك إنت",
      "فضول جمهورك",
      "فضول المدير",
      "حد"
     ],
     "a": 1,
     "why": "The audience&#39;s curiosity, not your own.",
     "whyAr": "فضول الجمهور، مش فضولك.",
     "sec": "fit"
    },
    {
     "type": "mc",
     "q": "As your target audience widens, assume that:",
     "qAr": "كل ما جمهورك يتوسع، افترض إن:",
     "opts": [
      "you must explain more",
      "you must explain less",
      "nothing changes",
      "you need more slides"
     ],
     "optsAr": [
      "لازم تشرح أكتر",
      "لازم تشرح أقل",
      "مفيش تغيير",
      "محتاج سلايدات أكتر"
     ],
     "a": 0,
     "why": "Explain more as the audience widens.",
     "whyAr": "اشرح أكتر كل ما الجمهور يتوسع.",
     "sec": "fit"
    },
    {
     "type": "mc",
     "q": "The curse of knowledge means:",
     "qAr": "لعنة المعرفة معناها:",
     "opts": [
      "experts forget that novices do not know what they know",
      "beginners learn faster",
      "knowledge is expensive",
      "experts write too little"
     ],
     "optsAr": [
      "الخبراء بينسوا إن المبتدئين مايعرفوش اللي هما عارفينه",
      "المبتدئين بيتعلموا أسرع",
      "المعرفة غالية",
      "الخبراء بيكتبوا قليل"
     ],
     "a": 0,
     "why": "Expert understanding ruins explanations to newcomers.",
     "whyAr": "فهم الخبير بيخرّب شرحه للمبتدئين.",
     "sec": "curse"
    },
    {
     "type": "mc",
     "q": "For a novice, the curse of knowledge feels like:",
     "qAr": "بالنسبة للمبتدئ، لعنة المعرفة زي:",
     "opts": [
      "a File not found linker error due to a module not yet compiled",
      "a spelling mistake",
      "a slow internet connection",
      "a broken keyboard"
     ],
     "optsAr": [
      "خطأ linker اسمه File not found بسبب موديول لسه ماتجمّعش",
      "غلطة إملائية",
      "إنترنت بطيء",
      "كيبورد بايظ"
     ],
     "a": 0,
     "why": "That is the slide&#39;s comparison.",
     "whyAr": "ده تشبيه السلايد.",
     "sec": "curse"
    },
    {
     "type": "mc",
     "q": "The C paragraph aimed at physicians suffers because they do not know:",
     "qAr": "فقرة C الموجهة للأطباء بتعاني لأنهم مايعرفوش:",
     "opts": [
      "language, assembly language, Python, Java, memory blocks, pointers",
      "how to read",
      "how to use a computer",
      "English"
     ],
     "optsAr": [
      "لغة، لغة تجميع، بايثون، جافا، بلوكات ذاكرة، مؤشرات",
      "يقرأوا",
      "يستخدموا كمبيوتر",
      "إنجليزي"
     ],
     "a": 0,
     "why": "All those terms are unfamiliar to them.",
     "whyAr": "كل المصطلحات دي غير مألوفة لهم.",
     "sec": "curse"
    },
    {
     "type": "mc",
     "q": "Aimed at Python programmers new to C, the paragraph:",
     "qAr": "لو موجهة لمبرمجي بايثون جداد في C، الفقرة:",
     "opts": [
      "is now clear",
      "still suffers, because they do not know memory or pointers",
      "needs no change",
      "is too simple"
     ],
     "optsAr": [
      "بقت واضحة",
      "لسه بتعاني، لأنهم مايعرفوش الذاكرة ولا المؤشرات",
      "مش محتاجة تغيير",
      "بسيطة أوي"
     ],
     "a": 1,
     "why": "A better opening would compare C with Python.",
     "whyAr": "الفقرة الأحسن كانت هتقارن C ببايثون.",
     "sec": "curse"
    },
    {
     "type": "mc",
     "q": "The lecture advises preferring:",
     "qAr": "المحاضرة بتنصح تفضّل:",
     "opts": [
      "complex words",
      "simple words",
      "rare words",
      "long words"
     ],
     "optsAr": [
      "كلمات معقدة",
      "كلمات بسيطة",
      "كلمات نادرة",
      "كلمات طويلة"
     ],
     "a": 1,
     "why": "Simple words; avoid obsolete or overly complex ones.",
     "whyAr": "كلمات بسيطة، وابعد عن القديمة أو المعقدة زيادة.",
     "sec": "words"
    },
    {
     "type": "mc",
     "q": "Idioms are:",
     "qAr": "التعبيرات الاصطلاحية هي:",
     "opts": [
      "phrases whose overall meaning differs from the literal meaning of their words",
      "long technical terms",
      "grammar rules",
      "punctuation marks"
     ],
     "optsAr": [
      "عبارات معناها الكلي مختلف عن المعنى الحرفي لكلماتها",
      "مصطلحات تقنية طويلة",
      "قواعد نحوية",
      "علامات ترقيم"
     ],
     "a": 0,
     "why": "A piece of cake, Bob&#39;s your uncle.",
     "whyAr": "a piece of cake و Bob&#39;s your uncle.",
     "sec": "words"
    },
    {
     "type": "mc",
     "q": "Bob&#39;s your uncle is understood by most:",
     "qAr": "‏Bob&#39;s your uncle بيفهمها أغلب:",
     "opts": [
      "British readers",
      "United States readers",
      "all readers",
      "no readers"
     ],
     "optsAr": [
      "القراء البريطانيين",
      "قراء أمريكا",
      "كل القراء",
      "ولا قارئ"
     ],
     "a": 0,
     "why": "Most British readers; US readers know a piece of cake.",
     "whyAr": "أغلب البريطانيين، والأمريكان يعرفوا a piece of cake.",
     "sec": "words"
    },
    {
     "type": "mc",
     "q": "Idioms are described as:",
     "qAr": "التعبيرات الاصطلاحية موصوفة إنها:",
     "opts": [
      "another form of the curse of knowledge",
      "the clearest form of writing",
      "a grammar category",
      "a kind of table"
     ],
     "optsAr": [
      "شكل تاني من لعنة المعرفة",
      "أوضح شكل للكتابة",
      "فئة نحوية",
      "نوع من الجداول"
     ],
     "a": 0,
     "why": "Their nonliteral meaning becomes invisible to us.",
     "whyAr": "معناها غير الحرفي بيبقى غير مرئي لينا.",
     "sec": "words"
    },
    {
     "type": "mc",
     "q": "Translation software struggles most with:",
     "qAr": "برامج الترجمة بتتعثر أكتر مع:",
     "opts": [
      "plain English",
      "cultural references and idioms",
      "short sentences",
      "numbers"
     ],
     "optsAr": [
      "الإنجليزي البسيط",
      "الإشارات الثقافية والتعبيرات الاصطلاحية",
      "الجمل القصيرة",
      "الأرقام"
     ],
     "a": 1,
     "why": "More than with plain, simple English.",
     "whyAr": "أكتر من الإنجليزي البسيط الواضح.",
     "sec": "words"
    },
    {
     "type": "mc",
     "q": "A pronoun is:",
     "qAr": "الضمير هو:",
     "opts": [
      "a noun that replaces another noun or larger structure",
      "an action word",
      "a modifier of nouns",
      "a connector of sentences"
     ],
     "optsAr": [
      "اسم بيحل محل اسم تاني أو تركيب أكبر",
      "كلمة حركة",
      "موصّف للأسماء",
      "رابط للجمل"
     ],
     "a": 0,
     "why": "An indirection layer, a pointer or substitution.",
     "whyAr": "طبقة غير مباشرة، مؤشر أو بديل.",
     "sec": "parts"
    },
    {
     "type": "mc",
     "q": "In Sam runs slowly, slowly is:",
     "qAr": "في Sam runs slowly، كلمة slowly:",
     "opts": [
      "a noun",
      "a verb",
      "an adverb",
      "a preposition"
     ],
     "optsAr": [
      "اسم",
      "فعل",
      "حال",
      "حرف جر"
     ],
     "a": 2,
     "why": "It modifies the verb runs.",
     "whyAr": "بتوصف الفعل runs.",
     "sec": "grammar"
    },
    {
     "type": "mc",
     "q": "A transition connects:",
     "qAr": "الانتقال بيربط:",
     "opts": [
      "two nouns",
      "two sentences",
      "two paragraphs only",
      "nothing"
     ],
     "optsAr": [
      "اسمين",
      "جملتين",
      "فقرتين بس",
      "ولا حاجة"
     ],
     "a": 1,
     "why": "Conjunctions connect within a sentence; transitions connect sentences.",
     "whyAr": "حروف العطف بتربط جوه الجملة، والانتقالات بتربط الجمل.",
     "sec": "grammar"
    },
    {
     "type": "mc",
     "q": "The most important conjunctions are:",
     "qAr": "أهم حروف العطف:",
     "opts": [
      "and, but, or",
      "however, therefore, for example",
      "in, on, at",
      "is, was, were"
     ],
     "optsAr": [
      "and, but, or",
      "however, therefore, for example",
      "in, on, at",
      "is, was, were"
     ],
     "a": 0,
     "why": "And, but, or.",
     "whyAr": "and و but و or.",
     "sec": "parts"
    },
    {
     "type": "mc",
     "q": "The most important transitions in technical writing are:",
     "qAr": "أهم الانتقالات في الكتابة التقنية:",
     "opts": [
      "and, but, or",
      "however, therefore, for example",
      "the, a, an",
      "under, within, after"
     ],
     "optsAr": [
      "and, but, or",
      "however, therefore, for example",
      "the, a, an",
      "under, within, after"
     ],
     "a": 1,
     "why": "However, therefore, for example.",
     "whyAr": "however و therefore و for example.",
     "sec": "parts"
    },
    {
     "type": "mc",
     "q": "In Barbara typically studies problems for a long time, blank she spontaneously coded a method, the best transition is:",
     "qAr": "في جملة باربرا اللي بتدرس المشاكل وقت طويل، وبعدين كتبت ميثود فجأة، أنسب انتقال:",
     "opts": [
      "Therefore",
      "However",
      "For example",
      "And"
     ],
     "optsAr": [
      "Therefore",
      "However",
      "For example",
      "And"
     ],
     "a": 1,
     "why": "However.",
     "whyAr": "However.",
     "sec": "parts"
    }
   ]
  },
  {
   "n": 6,
   "id": "l6",
   "title": "الكتابة بوضوح وفاعلية",
   "en": "Writing Clearly and Effectively",
   "kicker": "English · Lecture 6",
   "h1": "الكتابة بوضوح: المبني للمعلوم، والأفعال القوية، والجمل القصيرة، والقوايم والفقرات",
   "sub": "المبني للمعلوم والمجهول بقواعده وتمارينه، والأفعال القوية، وتقليل there is، وتقليل الصفات والأحوال، والجمل القصيرة، وتحويل الجمل لقوايم، والكلمات الزيادة، والجمل التابعة وthat/which، والقوايم المتوازية، والجداول، والفقرات بمعاييرها.",
   "sections": [
    {
     "id": "voice1",
     "title": "المبني للمعلوم والمجهول",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Active and passive voice <span class=\"g\">المبني للمعلوم والمجهول</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.1</span>\n  <span class=\"lead\">الفاعل قبل الفعل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The vast majority of sentences in technical writing should be in active voice. This unit teaches you how to distinguish passive voice from active voice, and how to convert passive voice to active voice because active voice is usually clearer.</p>\n  </div>\n  <div class=\"ar\">الغالبية العظمى من الجمل في الكتابة التقنية لازم تكون في الـ active voice. والوحدة دي بتعلّمك إزاي تفرّق بين الـ passive والـ active، وإزاي تحوّل الـ passive للـ active لأن الـ active عادةً أوضح.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In an active voice sentence, an actor acts on a target, so an active voice sentence follows this formula: actor plus verb plus target. A passive voice sentence reverses the formula: target plus verb plus actor. For example, the active voice sentence The cat sat on the mat has actor The cat, verb sat, target the mat. The same sentence in passive voice is The mat was sat on by the cat, where the target is The mat, the passive verb is was sat, and the actor is the cat.</p>\n  </div>\n  <div class=\"ar\">في جملة الـ active، فاعل بيعمل فعل في هدف، فالصيغة: فاعل زائد فعل زائد هدف. وجملة الـ passive بتعكس الصيغة: هدف زائد فعل زائد فاعل. مثلًا الجملة المبنية للمعلوم The cat sat on the mat فيها الفاعل The cat، والفعل sat، والهدف the mat. ونفس الجملة في المبني للمجهول The mat was sat on by the cat، والهدف The mat، والفعل المبني للمجهول was sat، والفاعل the cat.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Some passive voice sentences omit an actor. For example, The mat was sat on: the actor is unknown, the passive verb is was sat, the target is the mat. Who or what sat on the mat? A cat? A dog? A T-Rex? Readers can only guess. Good sentences in technical documentation identify who is doing what to whom.</p>\n  </div>\n  <div class=\"ar\">وبعض جمل الـ passive بتحذف الفاعل خالص، زي The mat was sat on: الفاعل مجهول، والفعل was sat، والهدف the mat. فمين اللي قعد على السجادة؟ قطة؟ كلب؟ ديناصور؟ القراء بيخمّنوا بس. والجمل الكويسة في التوثيق التقني بتحدد مين بيعمل إيه في مين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Active formula</td><td class=\"mono\">actor + verb + target</td></tr>\n    <tr><td class=\"mono\">Passive formula</td><td class=\"mono\">target + verb + actor</td></tr>\n    <tr><td class=\"mono\">Active example</td><td class=\"mono\">The cat sat on the mat (actor, verb, target)</td></tr>\n    <tr><td class=\"mono\">Passive example</td><td class=\"mono\">The mat was sat on by the cat (target, passive verb, actor)</td></tr>\n    <tr><td class=\"mono\">Passive without actor</td><td class=\"mono\">The mat was sat on; readers can only guess who</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "voice2",
     "title": "إزاي تعرف الفعل المبني للمجهول",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Recognizing passive verbs <span class=\"g\">إزاي تعرف الفعل المبني للمجهول</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.2</span>\n  <span class=\"lead\">be زائد التصريف التالت.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Passive verbs typically have the formula: passive verb equals form of be plus past participle verb. A form of be in a passive verb is typically one of is, are, was, were. A past participle verb is typically a plain verb plus the suffix ed, for example interpreted, generated, formed. Unfortunately some past participle verbs are irregular, that is, the past participle form does not end with ed, for example sat, known, frozen. Putting the form of be and the past participle together yields passive verbs such as was interpreted, is generated, was formed, is frozen.</p>\n  </div>\n  <div class=\"ar\">الأفعال المبنية للمجهول عادةً صيغتها: صيغة من be زائد الفعل في التصريف التالت. وصيغة be في الفعل المبني للمجهول عادةً is أو are أو was أو were. والتصريف التالت عادةً فعل عادي زائد ed، زي interpreted و generated و formed. وللأسف فيه أفعال شاذة تصريفها التالت مابينتهيش بـ ed، زي sat و known و frozen. وبجمع be مع التصريف التالت تطلع أفعال مبنية للمجهول زي was interpreted و is generated و was formed و is frozen.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If the phrase contains an actor, a preposition ordinarily follows the passive verb, and that preposition is often a key clue to help you spot passive voice. The examples combine the passive verb and the preposition: was interpreted as, is generated by, was formed by, is frozen by.</p>\n  </div>\n  <div class=\"ar\">ولو الجملة فيها فاعل، فعادةً بييجي حرف جر بعد الفعل المبني للمجهول، والحرف ده غالبًا دليل مهم يساعدك تكتشف الـ passive. والأمثلة بتجمع الفعل مع حرف الجر: was interpreted as و is generated by و was formed by و is frozen by.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Imperative verbs are typically active. It is easy to mistakenly classify sentences starting with an imperative verb as passive. An imperative verb is a command, and many items in numbered lists start with imperative verbs, for example Open and Set in Open the configuration file and Set the Frombus variable to False. Sentences that start with an imperative verb are typically in active voice, even though they do not explicitly mention an actor; instead they imply an actor, and the implied actor is you.</p>\n  </div>\n  <div class=\"ar\">الأفعال الأمريّة عادةً active. وسهل تغلط وتصنّف جملة بتبدأ بفعل أمري على إنها passive. والفعل الأمري أمر، وكتير من عناصر القوايم المرقمة بتبدأ بأفعال أمر، زي Open و Set في Open the configuration file و Set the Frombus variable to False. والجمل اللي بتبدأ بفعل أمري عادةً active، حتى لو ماذكرتش الفاعل صريح، لأنها بتضمّن فاعل، والفاعل المضمر هو «إنت».</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Passive verb formula</td><td class=\"mono\">form of be + past participle</td></tr>\n    <tr><td class=\"mono\">Forms of be</td><td class=\"mono\">is, are, was, were</td></tr>\n    <tr><td class=\"mono\">Past participle</td><td class=\"mono\">verb + ed: interpreted, generated, formed</td></tr>\n    <tr><td class=\"mono\">Irregular past participles</td><td class=\"mono\">sat, known, frozen</td></tr>\n    <tr><td class=\"mono\">Clue</td><td class=\"mono\">a preposition after the passive verb: by, as</td></tr>\n    <tr><td class=\"mono\">Imperative verbs</td><td class=\"mono\">commands, typically active; the implied actor is you</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "voice3",
     "title": "التمرين وليه الـ active أفضل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Practice and why active wins <span class=\"g\">التمرين وليه الـ active أفضل</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.3</span>\n  <span class=\"lead\">تمارين محلولة وأربع ميزات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to mark each sentence Passive or Active. MutableInput provides read-only access is active. Read-only access is provided by MutableInput is passive. Performance was measured is passive. Python was invented by Guido van Rossum in the twentieth century is passive. David Korn discovered the KornShell quite by accident is active. This information is used by the policy enforcement team is passive. Click the Submit button is active, because Click is an imperative verb. The orbit was calculated by Katherine Johnson is passive.</p>\n  </div>\n  <div class=\"ar\">التمرين بيطلب تحدد كل جملة مبنية للمجهول ولا للمعلوم. جملة MutableInput provides read-only access مبنية للمعلوم. وجملة Read-only access is provided by MutableInput مبنية للمجهول. و Performance was measured مجهول. و Python was invented by Guido van Rossum in the twentieth century مجهول. و David Korn discovered the KornShell quite by accident معلوم. و This information is used by the policy enforcement team مجهول. و Click the Submit button معلوم، لأن Click فعل أمري. و The orbit was calculated by Katherine Johnson مجهول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Many sentences contain multiple verbs, some active and some passive. For example, Code is interpreted by Python, but code is compiled by C++ contains two passive verbs. Partially converted, it becomes Python interprets code, but code is compiled by C++, which is active then passive. Fully converted it becomes Python interprets code, but C++ compiles code, active then active. The exercise asks you to categorize each verb in three sentences: The QA team loves ice cream, but the writers prefer sorbet is Active, Active. Performance metrics are required by the team, though I prefer wild guesses is Passive, Active. When software engineers attempt something new and innovative, a reward should be given is Active, Passive.</p>\n  </div>\n  <div class=\"ar\">وجمل كتير فيها أكتر من فعل، بعضه active وبعضه passive. مثلًا Code is interpreted by Python, but code is compiled by C++ فيها فعلين مجهولين. ولو حوّلتها جزئيًا تبقى Python interprets code, but code is compiled by C++، يعني معلوم وبعده مجهول. ولو حوّلتها بالكامل تبقى Python interprets code, but C++ compiles code، معلوم ومعلوم. والتمرين بيطلب تصنيف كل فعل في تلات جمل: الجملة الأولى QA team loves و writers prefer هي Active, Active. والتانية Performance metrics are required مجهول و I prefer معلوم، يعني Passive, Active. والتالتة attempt معلوم و a reward should be given مجهول، يعني Active, Passive.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Use the active voice most of the time and the passive voice sparingly. Active voice provides four advantages. Most readers mentally convert passive voice to active voice, so why subject your readers to extra processing time? By sticking to active voice you enable readers to skip the preprocessor stage and go straight to compilation. Passive voice obfuscates your ideas, turning sentences on their head, and reports action indirectly. Some passive voice sentences omit an actor altogether, which forces the reader to guess the actor&#39;s identity. And active voice is generally shorter than passive voice. Be bold, be active.</p>\n  </div>\n  <div class=\"ar\">استخدم الـ active معظم الوقت والـ passive قليلًا. والـ active ليه أربع ميزات. أغلب القراء بيحوّلوا الـ passive للـ active في دماغهم، فليه تحمّلهم وقت معالجة زيادة؟ بالالتزام بالـ active بتخلي القارئ يتخطى مرحلة المعالجة الأولية ويروح للتنفيذ على طول. والـ passive بيلخبط أفكارك ويقلب الجملة على دماغها وبيبلّغ عن الحدث بشكل غير مباشر. وبعض جمل الـ passive بتحذف الفاعل خالص فبتجبر القارئ يخمّن مين الفاعل. والـ active عمومًا أقصر من الـ passive. كن جسورًا، كن مبنيًا للمعلوم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Scientific research reports are optional material. Passive voice runs rampant through certain scientific research reports, where experimenters and their equipment often disappear, leading to passive sentences that start: It has been suggested that, Data was taken, Statistics were calculated, Results were evaluated. Do we know who is doing what to whom? No. Does the passive voice somehow make the information more objective? No. Many scientific journals have embraced active voice, and we encourage the remainder to join the quest for clarity. The exercise asks you to rewrite four sentences in active voice: The Mungifier didn&#39;t parse the flags; The Op registration process generates a wrapper; The Frombus system selects only one experiment per layer; Asterisks identify quality metrics, and ampersands identify bad metrics.</p>\n  </div>\n  <div class=\"ar\">تقارير البحث العلمي مادة اختيارية. الـ passive منتشر جدًا في تقارير علمية معينة، وبيختفي فيها المجرّبون وأجهزتهم، فتبدأ الجمل بـ It has been suggested that و Data was taken و Statistics were calculated و Results were evaluated. فهل نعرف مين بيعمل إيه في مين؟ لأ. وهل الـ passive بيخلي المعلومة أكتر موضوعية؟ لأ. ومجلات علمية كتير تبنت الـ active، وإحنا بنشجع الباقي ينضم لرحلة الوضوح. والتمرين بيطلب تحويل أربع جمل للـ active: The Mungifier didn&#39;t parse the flags، و The Op registration process generates a wrapper، و The Frombus system selects only one experiment per layer، و Asterisks identify quality metrics, and ampersands identify bad metrics.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Prefer</td><td class=\"mono\">active voice most of the time, passive sparingly</td></tr>\n    <tr><td class=\"mono\">Advantage 1</td><td class=\"mono\">readers convert passive to active mentally, so active saves them the work</td></tr>\n    <tr><td class=\"mono\">Advantage 2</td><td class=\"mono\">passive obfuscates ideas and reports action indirectly</td></tr>\n    <tr><td class=\"mono\">Advantage 3</td><td class=\"mono\">passive may omit the actor and force guessing</td></tr>\n    <tr><td class=\"mono\">Advantage 4</td><td class=\"mono\">active is generally shorter</td></tr>\n    <tr><td class=\"mono\">Scientific reports</td><td class=\"mono\">It has been suggested, Data was taken, Statistics were calculated, Results were evaluated</td></tr>\n    <tr><td class=\"mono\">The verdict</td><td class=\"mono\">passive does not make information more objective</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "verbs",
     "title": "اختار أفعال قوية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Choose strong verbs <span class=\"g\">اختار أفعال قوية</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.4</span>\n  <span class=\"lead\">بلاش is و occur و happen.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Many technical writers believe that the verb is the most important part of a sentence: pick the right verb and the rest of the sentence will take care of itself. Unfortunately some writers reuse only a small set of mild verbs. Picking the right verb takes a little more time but produces more satisfying results. To engage and educate readers, choose precise, strong, specific verbs, and reduce imprecise, weak or generic verbs such as forms of be (is, are, am, was, were), occur and happen.</p>\n  </div>\n  <div class=\"ar\">كتير من الكتّاب التقنيين شايفين إن الفعل هو أهم جزء في الجملة: اختار الفعل الصح وباقي الجملة هتظبط لوحدها. وللأسف بعض الكتّاب بيعيدوا استخدام مجموعة صغيرة من الأفعال الباهتة. واختيار الفعل الصح بياخد وقت أكتر شوية لكنه بيدي نتايج أحسن. وعشان تجذب القراء وتعلّمهم، اختار أفعال دقيقة وقوية ومحددة، وقلل الأفعال الضعيفة أو العامة زي صيغ be (is و are و am و was و were) و occur و happen.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For example, consider how strengthening the weak verb ignites a more engaging sentence. The exception occurs when dividing by zero becomes Dividing by zero raises the exception. This error message happens when becomes The system generates this error message when. We are very careful to ensure becomes We carefully ensure. Many writers rely on forms of be as if they were the only spices on the rack; sprinkle in different verbs and watch your prose become more appetizing. That said, a form of be is sometimes the best choice of verb, so do not feel that you have to eliminate every form of be from your writing. Note that generic verbs often signal other problems, such as an imprecise or missing actor in a sentence, or a passive voice sentence.</p>\n  </div>\n  <div class=\"ar\">مثلًا شوف إزاي تقوية الفعل الضعيف بتولّع جملة أجذب. The exception occurs when dividing by zero تبقى Dividing by zero raises the exception. و This error message happens when تبقى The system generates this error message when. و We are very careful to ensure تبقى We carefully ensure. وكتير من الكتّاب بيعتمدوا على صيغ be كأنها التوابل الوحيدة في الرف؛ رشّ أفعال مختلفة وشوف كلامك بيبقى ألذ. ومع ذلك، صيغة be ساعات بتكون أحسن اختيار، فمتحسش إنك لازم تشيل كل صيغ be من كتابتك. وخد بالك إن الأفعال العامة غالبًا بتشير لمشاكل تانية، زي فاعل غير محدد أو غايب في الجملة، أو جملة مبنية للمجهول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to clarify two sentences by picking more specific verbs. When a variable declaration doesn&#39;t have a datatype, a compiler error happens could become When a variable declaration doesn&#39;t specify a datatype, the compiler generates an error message, or If you declare a variable but don&#39;t specify a datatype, the compiler generates an error message. Compiler errors occur when you leave off a semicolon at the end of a statement could become Compilers issue errors when you omit a semicolon at the end of a statement, or A missing semicolon at the end of a statement triggers compiler errors.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب توضيح جملتين باختيار أفعال أكتر تحديدًا. جملة When a variable declaration doesn&#39;t have a datatype, a compiler error happens ممكن تبقى When a variable declaration doesn&#39;t specify a datatype, the compiler generates an error message، أو If you declare a variable but don&#39;t specify a datatype, the compiler generates an error message. وجملة Compiler errors occur when you leave off a semicolon at the end of a statement ممكن تبقى Compilers issue errors when you omit a semicolon at the end of a statement، أو A missing semicolon at the end of a statement triggers compiler errors.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Weak verbs</td><td class=\"mono\">forms of be (is, are, am, was, were), occur, happen</td></tr>\n    <tr><td class=\"mono\">Weak example 1</td><td class=\"mono\">The exception occurs when dividing by zero</td></tr>\n    <tr><td class=\"mono\">Strong example 1</td><td class=\"mono\">Dividing by zero raises the exception</td></tr>\n    <tr><td class=\"mono\">Weak example 2</td><td class=\"mono\">This error message happens when</td></tr>\n    <tr><td class=\"mono\">Strong example 2</td><td class=\"mono\">The system generates this error message when</td></tr>\n    <tr><td class=\"mono\">Weak example 3</td><td class=\"mono\">We are very careful to ensure</td></tr>\n    <tr><td class=\"mono\">Strong example 3</td><td class=\"mono\">We carefully ensure</td></tr>\n    <tr><td class=\"mono\">Caveat</td><td class=\"mono\">a form of be is sometimes the best choice</td></tr>\n    <tr><td class=\"mono\">Signal</td><td class=\"mono\">generic verbs often mean a missing actor or a passive sentence</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "thereis",
     "title": "قلل there is و there are",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Reduce there is and there are <span class=\"g\">قلل there is و there are</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.5</span>\n  <span class=\"lead\">فاعل حقيقي وفعل حقيقي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Sentences that start with There is or There are marry a generic noun to a generic verb. Generic weddings bore readers. Show true love for your readers by providing a real subject and a real verb. In the best-case scenario you may simply delete There is or There are, and possibly another word or two later in the sentence. For example, consider There is a variable called met_trick that stores the current accuracy. Removing There is replaces the generic subject with a better subject, so either A variable named met_trick stores the current accuracy or The met_trick variable stores the current accuracy is clearer than the original.</p>\n  </div>\n  <div class=\"ar\">الجمل اللي بتبدأ بـ There is أو There are بتجوّز اسم عام لفعل عام، والجَواز العام بيزهّق القراء. وريّح قراءك بفاعل حقيقي وفعل حقيقي. وفي أحسن الحالات ممكن تحذف There is أو There are، وممكن كلمة أو اتنين بعدها في الجملة. مثلًا There is a variable called met_trick that stores the current accuracy: حذف There is بيستبدل الفاعل العام بفاعل أحسن، فتبقى A variable named met_trick stores the current accuracy أو The met_trick variable stores the current accuracy، والاتنين أوضح من الأصل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>You can sometimes repair a There is or There are sentence by moving the true subject and true verb from the end of the sentence to the beginning. For example, notice that the pronoun you appears towards the end of There are two disturbing facts about Perl you should know; replacing There are with You strengthens the sentence into You should know two disturbing facts about Perl. In other situations writers start sentences with There is or There are to avoid the hassle of creating true subjects or verbs. If no subject exists, consider creating one. For example, There is no guarantee that the updates will be received in sequential order does not identify the receiving entity; replacing There is with a meaningful subject such as clients creates a clearer experience: Clients might not receive the updates in sequential order.</p>\n  </div>\n  <div class=\"ar\">وساعات تقدر تصلّح جملة There is بنقل الفاعل والفعل الحقيقيين من آخر الجملة لأولها. مثلًا الضمير you ظاهر في آخر There are two disturbing facts about Perl you should know، ولو استبدلت There are بـ You الجملة تقوى: You should know two disturbing facts about Perl. وفي حالات تانية الكتّاب بيبدأوا بـ There is عشان يتهربوا من تعب تكوين فاعل وفعل حقيقيين. ولو مفيش فاعل، فكّر تعمل واحد. مثلًا There is no guarantee that the updates will be received in sequential order مابيحددش الجهة المستلمة، ولو استبدلت There is بفاعل معبّر زي clients الجملة تبقى أوضح: Clients might not receive the updates in sequential order.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to clarify four sentences by removing There is. There is a lot of overlap between X and Y becomes X and Y overlap a lot. There is no creator stack for the main thread becomes The main thread does not provide a creator stack. There is a low-level, TensorFlow, Python interface to load a saved model becomes TensorFlow provides a low-level Python interface to load a saved model. There is a sharding function named distribute that assigns keys becomes The distribute sharding function assigns keys.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب توضيح أربع جمل بحذف There is. There is a lot of overlap between X and Y تبقى X and Y overlap a lot. و There is no creator stack for the main thread تبقى The main thread does not provide a creator stack. و There is a low-level, TensorFlow, Python interface to load a saved model تبقى TensorFlow provides a low-level Python interface to load a saved model. و There is a sharding function named distribute that assigns keys تبقى The distribute sharding function assigns keys.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Problem</td><td class=\"mono\">There is and There are join a generic noun to a generic verb</td></tr>\n    <tr><td class=\"mono\">Fix 1</td><td class=\"mono\">delete There is or There are</td></tr>\n    <tr><td class=\"mono\">Fix 2</td><td class=\"mono\">move the true subject and verb to the front</td></tr>\n    <tr><td class=\"mono\">Fix 3</td><td class=\"mono\">create a subject if none exists</td></tr>\n    <tr><td class=\"mono\">Example</td><td class=\"mono\">There is a variable called met_trick becomes The met_trick variable stores the current accuracy</td></tr>\n    <tr><td class=\"mono\">Exercise</td><td class=\"mono\">X and Y overlap a lot; the main thread does not provide a creator stack; TensorFlow provides a low-level Python interface; the distribute sharding function assigns keys</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "adjadv",
     "title": "قلل الصفات والأحوال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Minimize adjectives and adverbs <span class=\"g\">قلل الصفات والأحوال</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.6</span>\n  <span class=\"lead\">أرقام بدل كلام تسويقي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Adjectives and adverbs tend to be too loosely defined and subjective for technical readers. Worse, they can make technical documentation sound dangerously like marketing material. For example, consider this passage from a technical document: Setting this flag makes the application run screamingly fast. Granted, screamingly fast gets readers&#39; attention but not necessarily in a good way. Feed your technical readers factual data instead of marketing speak. Refactor amorphous adverbs and adjectives into objective numerical information, for example: Setting this flag makes the application run 225 to 250 percent faster. Does the change strip the sentence of some of its charm? Yes, a little, but the revamped sentence gains accuracy and credibility.</p>\n  </div>\n  <div class=\"ar\">الصفات والأحوال عادةً تعريفها مرن أكتر من اللازم وذاتية بالنسبة للقراء التقنيين. والأسوأ إنها ممكن تخلي التوثيق التقني يبان زي المادة التسويقية، وده خطر. مثلًا جملة Setting this flag makes the application run screamingly fast: كلمة screamingly fast بتلفت الانتباه لكن مش بالضرورة لصالحك. فغذّي قارئك التقني بيانات واقعية بدل الكلام التسويقي، وحوّل الصفات والأحوال المائعة لمعلومات رقمية موضوعية، مثلًا: Setting this flag makes the application run 225 to 250 percent faster. وهل التغيير ده شال شوية جاذبية من الجملة؟ أيوه شوية، لكن الجملة المعدلة كسبت دقة ومصداقية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Problem</td><td class=\"mono\">adjectives and adverbs are loose, subjective and sound like marketing</td></tr>\n    <tr><td class=\"mono\">Example</td><td class=\"mono\">the application runs screamingly fast</td></tr>\n    <tr><td class=\"mono\">Fix</td><td class=\"mono\">objective numbers: 225 to 250 percent faster</td></tr>\n    <tr><td class=\"mono\">Trade-off</td><td class=\"mono\">a little charm lost, accuracy and credibility gained</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "short",
     "title": "جمل قصيرة وفكرة واحدة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Short sentences and one idea <span class=\"g\">جمل قصيرة وفكرة واحدة</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.7</span>\n  <span class=\"lead\">كل جملة فكرة واحدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Using short sentences can make our writing clearer, more effective and easier for readers to understand. The techniques are: focus each sentence on a single idea, convert some long sentences to lists, eliminate or reduce extraneous words, and reduce subordinate clauses as optional material.</p>\n  </div>\n  <div class=\"ar\">الجمل القصيرة بتخلي كتابتنا أوضح وأكتر فاعلية وأسهل على القارئ. والتقنيات هي: ركّز كل جملة على فكرة واحدة، وحوّل بعض الجمل الطويلة لقوايم، وشيل أو قلل الكلمات الزيادة، وقلل الجمل التابعة كجزء اختياري.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Focus each sentence on a single idea, thought or concept. Just as statements in a program execute a single task, sentences should execute a single idea. For example, the very long sentence The late 1950s was a key era for programming languages because IBM introduced Fortran in 1957 and John McCarthy introduced Lisp the following year, which gave programmers both an iterative way of solving problems and a recursive way contains multiple thoughts. Breaking it into single-idea sentences yields: The late 1950s was a key era for programming languages. IBM introduced Fortran in 1957. John McCarthy invented Lisp the following year. Consequently, by the late 1950s, programmers could solve problems iteratively or recursively.</p>\n  </div>\n  <div class=\"ar\">ركّز كل جملة على فكرة أو مفهوم واحد. زي ما التعليمات في البرنامج بتنفذ مهمة واحدة، الجمل لازم تنفذ فكرة واحدة. مثلًا الجملة الطويلة عن أواخر الخمسينات وFortran وLisp فيها أفكار كتير. وتقسيمها لجمل فكرة واحدة بيطلع: The late 1950s was a key era for programming languages. و IBM introduced Fortran in 1957. و John McCarthy invented Lisp the following year. و Consequently, by the late 1950s, programmers could solve problems iteratively or recursively.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to convert a long bash sentence into shorter ones without revising too much. The answer: In bash, use an if, then, and fi statement to implement a simple conditional branching block. The if statement evaluates an expression. The then statement introduces a block of statements to run when the if expression is true. The fi statement marks the end of the conditional branching block. The resulting paragraph remains unclear but is still much easier to read than the original sentence.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب تحويل جملة bash طويلة لجمل أقصر من غير تعديل كتير. والإجابة: In bash, use an if, then, and fi statement to implement a simple conditional branching block. و The if statement evaluates an expression. و The then statement introduces a block of statements to run when the if expression is true. و The fi statement marks the end of the conditional branching block. والفقرة الناتجة لسه مش أوضح حاجة، لكنها أسهل بكتير في القراءة من الجملة الأصلية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Technique 1</td><td class=\"mono\">focus each sentence on a single idea</td></tr>\n    <tr><td class=\"mono\">Technique 2</td><td class=\"mono\">convert some long sentences to lists</td></tr>\n    <tr><td class=\"mono\">Technique 3</td><td class=\"mono\">eliminate or reduce extraneous words</td></tr>\n    <tr><td class=\"mono\">Technique 4</td><td class=\"mono\">reduce subordinate clauses (optional)</td></tr>\n    <tr><td class=\"mono\">Why</td><td class=\"mono\">sentences should execute a single idea, like a program statement executes a single task</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "lists1",
     "title": "من الجمل الطويلة للقوايم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Long sentences to lists <span class=\"g\">من الجمل الطويلة للقوايم</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.8</span>\n  <span class=\"lead\">لو شفت or حوّل لقايمة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Inside many long technical sentences is a list yearning to break free. For example, consider: To alter the usual flow of a loop, you may use either a break statement (which hops you out of the current loop) or a continue statement (which skips past the remainder of the current iteration of the current loop). When you see the conjunction or in a long sentence, consider refactoring that sentence into a bulleted list. When you see an embedded list of items or tasks within a long sentence, consider refactoring that sentence into a bulleted or numbered list. The example contains the conjunction or, so it converts into: To alter the usual flow of a loop, call one of the following statements, then break, which hops you out of the current loop, and continue, which skips past the remainder of the current iteration of the current loop.</p>\n  </div>\n  <div class=\"ar\">جوه جمل تقنية طويلة كتير فيه قايمة بتستنى تتحرر. مثلًا: To alter the usual flow of a loop, you may use either a break statement (which hops you out of the current loop) or a continue statement (which skips past the remainder of the current iteration of the current loop). ولما تشوف حرف العطف or في جملة طويلة، فكر تحوّلها لقايمة نقطية. ولما تشوف قايمة مدسوسة من عناصر أو مهام جوه جملة طويلة، فكر تحوّلها لقايمة نقطية أو مرقمة. والمثال فيه or، فبيتحوّل لـ: To alter the usual flow of a loop, call one of the following statements، وبعدها break اللي بيطلعك من الحلقة الحالية، و continue اللي بيتخطى باقي التكرار الحالي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to refactor two sentences so the answer contains a list. The first is about getting started with the Frambus app: find the app at a suitable store, pay for it with a valid credit or debit card, download it, configure it by assigning a value for the Foo variable in the /etc/Frambus file, and run it by saying the magic word twice. The answer turns it into a numbered sequence: find the app at a suitable store; pay for the app using a valid credit or debit card; download the app; configure the app by assigning a value for the Foo variable in the /etc/Frambus file; run the app by saying the magic word twice.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب إعادة صياغة جملتين بحيث الإجابة تحتوي على قايمة. الأولى عن البدء بتطبيق Frambus: تلاقي التطبيق في متجر مناسب، وتدفع بكرت ائتمان أو خصم ساري، وتنزّله، وتظبّطه بتخصيص قيمة لمتغير Foo في ملف /etc/Frambus، وتشغّله بقول الكلمة السحرية مرتين. والإجابة بتحوّلها لتسلسل مرقم: find the app at a suitable store، و pay for the app using a valid credit or debit card، و download the app، و configure the app by assigning a value for the Foo variable in the /etc/Frambus file، و run the app by saying the magic word twice.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The second sentence is about KornShell: KornShell was invented by David Korn in 1983, then a computer scientist at Bell Labs, as a superset of features, enhancements and improvements over the Bourne Shell (which it was backwards compatible with), which was invented by Stephen Bourne in 1977, who was also a computer scientist at Bell Labs. The answer: The following two Bell Labs computer scientists invented popular shells, then Stephen Bourne invented the Bourne Shell in 1977, David Korn invented the KornShell in 1983, and the KornShell is a backwards-compatible superset of the Bourne Shell, containing many improvements over the older shell.</p>\n  </div>\n  <div class=\"ar\">والجملة التانية عن KornShell: اتخترعها ديفيد كورن سنة ١٩٨٣ وكان وقتها عالم حاسب في Bell Labs، كمجموعة أكبر من الميزات والتحسينات على Bourne Shell اللي كان متوافق معاها للخلف، واللي اخترعها ستيفن بورن سنة ١٩٧٧ وكان كمان عالم حاسب في Bell Labs. والإجابة: The following two Bell Labs computer scientists invented popular shells، وبعدها Stephen Bourne invented the Bourne Shell in 1977، و David Korn invented the KornShell in 1983، و the KornShell is a backwards-compatible superset of the Bourne Shell, containing many improvements over the older shell.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Trigger 1</td><td class=\"mono\">the conjunction or in a long sentence</td></tr>\n    <tr><td class=\"mono\">Trigger 2</td><td class=\"mono\">an embedded list of items or tasks inside a sentence</td></tr>\n    <tr><td class=\"mono\">Fix</td><td class=\"mono\">a bulleted list for unordered items, a numbered list for ordered steps</td></tr>\n    <tr><td class=\"mono\">Example</td><td class=\"mono\">break and continue statements become two bullets</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "extraneous",
     "title": "شيل الكلمات الزيادة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Eliminate extraneous words <span class=\"g\">شيل الكلمات الزيادة</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.9</span>\n  <span class=\"lead\">فعل بدل عبارة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Many sentences contain filler, textual junk food that consumes space without nourishing the reader. For example, see if you can spot the unnecessary words in: An input value greater than 100 causes the triggering of logging. Replacing causes the triggering of with the much shorter verb triggers yields An input value greater than 100 triggers logging. With practice you will spot the extra words and feel enormous happiness in removing or reducing them. Another example: This design document provides a detailed description of Project Frambus. The phrase provides a detailed description of reduces to the verb describes or details, so the sentence becomes This design document describes Project Frambus.</p>\n  </div>\n  <div class=\"ar\">جمل كتير فيها حشو، أكل غير مفيد بياخد مساحة من غير ما يغذي القارئ. مثلًا An input value greater than 100 causes the triggering of logging: استبدال causes the triggering of بالفعل الأقصر triggers بيدي An input value greater than 100 triggers logging. وبالتمرين هتكتشف الكلمات الزيادة وتحس بسعادة كبيرة وإنت بتشيلها. ومثال تاني: This design document provides a detailed description of Project Frambus، وعبارة provides a detailed description of بتختصر للفعل describes أو details، فالجملة تبقى This design document describes Project Frambus.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The table suggests replacements for common bloated phrases: at this point in time becomes now, determine the location of becomes find, and is able to becomes can.</p>\n  </div>\n  <div class=\"ar\">والجدول بيقترح بدايل لعبارات منفوخة شايعة: at this point in time تبقى now، و determine the location of تبقى find، و is able to تبقى can.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to shorten four sentences without changing their meaning. In spite of the fact that Arnold writes buggy code, he writes error-free documentation becomes Although Arnold writes buggy code, he writes error-free documentation, or Arnold writes buggy code. However, he writes error-free documentation. Changing the sentence from passive voice to active voice enhances the clarification of the key points becomes Changing the sentence from passive voice to active voice clarifies the key points. Determine whether Rikona is able to write code in COBOL becomes Determine whether Rikona can code in COBOL. Frambus causes the production of bugs, which will be chronicled in logs by the LogGenerator method becomes Frambus produces bugs, which the LogGenerator method logs.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب اختصار أربع جمل من غير تغيير المعنى. In spite of the fact that Arnold writes buggy code, he writes error-free documentation تبقى Although Arnold writes buggy code, he writes error-free documentation، أو Arnold writes buggy code. However, he writes error-free documentation. و Changing the sentence from passive voice to active voice enhances the clarification of the key points تبقى Changing the sentence from passive voice to active voice clarifies the key points. و Determine whether Rikona is able to write code in COBOL تبقى Determine whether Rikona can code in COBOL. و Frambus causes the production of bugs, which will be chronicled in logs by the LogGenerator method تبقى Frambus produces bugs, which the LogGenerator method logs.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Wordy</th><th>Concise</th></tr>\n    <tr><td class=\"mono\">at this point in time</td><td class=\"mono\">now</td></tr>\n    <tr><td class=\"mono\">determine the location of</td><td class=\"mono\">find</td></tr>\n    <tr><td class=\"mono\">is able to</td><td class=\"mono\">can</td></tr>\n    <tr><td class=\"mono\">causes the triggering of</td><td class=\"mono\">triggers</td></tr>\n    <tr><td class=\"mono\">provides a detailed description of</td><td class=\"mono\">describes</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "clauses",
     "title": "قلل الجمل التابعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Reduce subordinate clauses <span class=\"g\">قلل الجمل التابعة</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.10</span>\n  <span class=\"lead\">that و which.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A clause is an independent logical fragment of a sentence, which contains an actor and an action. Every sentence contains a main clause and zero or more subordinate clauses. Subordinate clauses modify the idea in the main clause and, as the name implies, are less important than the main clause. For example, in Python is an interpreted programming language, which was invented in 1991, the main clause is Python is an interpreted programming language and the subordinate clause is which was invented in 1991. You can usually identify subordinate clauses by the words that introduce them; the list, by no means complete, includes which, that, because, whose, until, unless and since. Some subordinate clauses begin with a comma and some do not: I prefer to code in C++ because I like strong data typing begins with because and has no comma.</p>\n  </div>\n  <div class=\"ar\">الجملة التابعة جزء منطقي مستقل من الجملة، فيه فاعل وحدث. وكل جملة فيها جملة رئيسية وصفر أو أكتر من الجمل التابعة. والجمل التابعة بتعدّل الفكرة في الجملة الرئيسية، وزي ما الاسم بيقول، هي أقل أهمية منها. مثلًا في Python is an interpreted programming language, which was invented in 1991، الجملة الرئيسية هي Python is an interpreted programming language والتابعة هي which was invented in 1991. وتقدر غالبًا تحدد الجمل التابعة بالكلمات اللي بتقدمها، والقايمة ومنها which و that و because و whose و until و unless و since. وبعض الجمل التابعة بتبدأ بفاصلة وبعضها لأ: I prefer to code in C++ because I like strong data typing بتبدأ بـ because ومن غير فاصلة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>When editing, scrutinize subordinate clauses and keep the one sentence equals one idea, single-responsibility principle in mind. Do the subordinate clauses in a sentence extend the single idea, or do they branch off into a separate idea? If the latter, consider dividing the offending clauses into separate sentences. The exercise asks which sentences should be branched off. Python is an interpreted language, which means that the language can execute source code directly is fine, because the clause extends the main idea. Bash is a modern shell scripting language that takes many of its features from KornShell 88, which was developed at Bell Labs should be divided in two, because the first clause extends the idea and the second goes in another direction. Lisp is a programming language that relies on Polish prefix notation, which is one of the systems invented by the Polish logician Jan Łukasiewicz should be divided in two, because the second clause takes the reader too far from the main clause. I don&#39;t want to say that Fortran is old, but only radiocarbon dating can determine its true age is fine, because the clause is critical to the sentence.</p>\n  </div>\n  <div class=\"ar\">وقت التحرير، راجع الجمل التابعة وحافظ على مبدأ «جملة واحدة تساوي فكرة واحدة» ومسؤولية واحدة. هل الجمل التابعة بتوسّع الفكرة الواحدة ولا بتتشعب لفكرة منفصلة؟ لو التانية، فكر تقسّمها لجمل مستقلة. والتمرين بيسأل أنهي جمل لازم تتقسم: جملة Python is an interpreted language, which means that the language can execute source code directly كويسة لأن الجملة التابعة بتوسّع الفكرة الأساسية. وجملة Bash is a modern shell scripting language that takes many of its features from KornShell 88, which was developed at Bell Labs لازم تتقسم لاتنين، لأن الأولى بتوسّع الفكرة والتانية بتروح اتجاه تاني. وجملة Lisp is a programming language that relies on Polish prefix notation, which is one of the systems invented by the Polish logician Jan Łukasiewicz لازم تتقسم، لأن التانية بتاخد القارئ بعيد أوي عن الجملة الرئيسية. وجملة I don&#39;t want to say that Fortran is old, but only radiocarbon dating can determine its true age كويسة لأن الجملة التابعة أساسية للجملة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Distinguish that from which. Both introduce subordinate clauses. In the United States, reserve which for nonessential subordinate clauses, and use that for an essential subordinate clause that the sentence cannot live without. For example, the key message in Python is an interpreted language, which Guido van Rossum invented is that Python is an interpreted language, and the sentence can survive without Guido van Rossum invented. By contrast, Fortran is perfect for mathematical calculations that don&#39;t involve linear algebra requires the clause. If you read a sentence aloud and hear a pause just before the subordinate clause, then use which; if you do not hear a pause, use that. Place a comma before which, and do not place a comma before that.</p>\n  </div>\n  <div class=\"ar\">وفرّق بين that و which. الاتنين بيقدّموا جمل تابعة. وفي أمريكا، خلّي which للجمل التابعة غير الأساسية، واستخدم that للجملة التابعة الأساسية اللي الجملة مش تقدر تعيش من غيرها. مثلًا الرسالة الأساسية في Python is an interpreted language, which Guido van Rossum invented هي إن بايثون لغة مفسّرة، والجملة تعيش من غير «غيدو فان روسم اخترعها». وعلى العكس Fortran is perfect for mathematical calculations that don&#39;t involve linear algebra محتاجة الجملة التابعة. ولو قريت الجملة بصوت عالي وسمعت وقفة قبل الجملة التابعة، استخدم which؛ ولو ماسمعتش وقفة، استخدم that. وحط فاصلة قبل which، ومتحطش فاصلة قبل that.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Clause</td><td class=\"mono\">an independent logical fragment with an actor and an action</td></tr>\n    <tr><td class=\"mono\">Every sentence</td><td class=\"mono\">a main clause, plus zero or more subordinate clauses</td></tr>\n    <tr><td class=\"mono\">Introducers</td><td class=\"mono\">which, that, because, whose, until, unless, since</td></tr>\n    <tr><td class=\"mono\">Test</td><td class=\"mono\">does the clause extend the idea, or branch into a new one?</td></tr>\n    <tr><td class=\"mono\">which</td><td class=\"mono\">nonessential clause; a pause and a comma before it</td></tr>\n    <tr><td class=\"mono\">that</td><td class=\"mono\">essential clause the sentence cannot live without; no comma</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "lists2",
     "title": "قوايم بتشتغل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Lists that work <span class=\"g\">قوايم بتشتغل</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.11</span>\n  <span class=\"lead\">نوع القايمة وتوازيها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three types of lists dominate technical writing: bulleted lists, numbered lists and embedded lists. Use a bulleted list for unordered items and a numbered list for ordered items. In other words, if you rearrange the items in a bulleted list the list&#39;s meaning does not change; if you rearrange the items in a numbered list the list&#39;s meaning changes. For example, the list of Bash string manipulation mechanisms is bulleted because rearranging its items does not change the meaning: deleting a substring from the start of a string, reading an entire file into one string variable. The list of steps to reconfigure the server must be numbered because rearranging its items would change the meaning: stop the server, edit the configuration file, restart the server.</p>\n  </div>\n  <div class=\"ar\">تلات أنواع قوايم بتهيمن على الكتابة التقنية: النقطية، والمرقمة، والمدسوسة. استخدم النقطية للعناصر غير المرتبة والمرقمة للعناصر المرتبة. يعني لو رتّبت عناصر القايمة النقطية بشكل مختلف المعنى مايتغيرش، ولو رتّبت عناصر المرقمة بشكل مختلف المعنى يتغير. مثلًا قايمة آليات معالجة النصوص في Bash نقطية لأن إعادة ترتيبها ماتغيّرش المعنى: حذف نص فرعي من أول النص، وقراءة ملف كامل في متغير نصي واحد. وقايمة خطوات إعادة ضبط السيرفر لازم تكون مرقمة لأن إعادة ترتيبها تغيّر المعنى: وقّف السيرفر، وعدّل ملف الضبط، وشغّل السيرفر تاني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An embedded list, sometimes called a run-in list, contains items stuffed within a sentence. For example, The llamacatcher API enables callers to create and query llamas, analyze alpacas, delete vicunas, and track dromedaries contains an embedded list with four items. Generally speaking, embedded lists are a poor way to present technical information, so try to transform them into bulleted or numbered lists: The llamacatcher API enables callers to do the following, then create and query llamas, analyze alpacas, delete vicunas, and track dromedaries as separate items.</p>\n  </div>\n  <div class=\"ar\">والقايمة المدسوسة، وبتتسمى كمان run-in list، فيها عناصر محشورة جوه الجملة. مثلًا The llamacatcher API enables callers to create and query llamas, analyze alpacas, delete vicunas, and track dromedaries فيها قايمة مدسوسة بأربع عناصر. وعمومًا القوايم المدسوسة طريقة ضعيفة لعرض المعلومة التقنية، فحاول تحوّلها لقوايم نقطية أو مرقمة: The llamacatcher API enables callers to do the following، وبعدها العناصر الأربعة كل واحد في بند لوحده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to convert a paragraph into one or more lists. Today at work I have to code three unit tests, write a design document, and review Janet&#39;s latest document; after work I have to wash my car without using any water and then dry it without using any towels. One possible answer: I must do the following at work today, then code three unit tests, write a design document, review Janet&#39;s latest document; and after work, I must do the following, then wash my car without using any water, and dry my car without using any towels.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب تحويل فقرة لقايمة أو أكتر: عندي النهاردة في الشغل أكتب تلات unit tests، وأكتب مستند تصميم، وأراجع آخر مستند لجانيت؛ وبعد الشغل أغسل العربية من غير ماية وبعدين أنشفها من غير فوط. وإجابة ممكنة: I must do the following at work today، وبعدها العناصر التلاتة كل واحد في بند، وبعدين After work, I must do the following، وبعدها الغسيل والتجفيف كل واحد في بند مرقم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Keep list items parallel. Effective lists are parallel and defective lists tend to be nonparallel: all items in a parallel list look like they belong together, matching on grammar, logical category, capitalization and punctuation. Conversely, at least one item in a nonparallel list fails at least one of those consistency checks. For example, the list Carrots, Potatoes, Cabbages is parallel because all items are plural nouns, edible, in title case and without periods or commas. The list Carrots, Potatoes, The summer light obscures all memories of winter is painfully nonparallel along all parameters. And the list Carrots contain lots of Vitamin A, Potatoes taste delicious, Cabbages provide oodles of Vitamin K is parallel because all items are complete sentences with complete sentence capitalization and punctuation. The first item in a list establishes a pattern that readers expect to see repeated in subsequent items.</p>\n  </div>\n  <div class=\"ar\">خلّي عناصر القايمة متوازية. القوايم الفعالة متوازية والمعيبة غالبًا غير متوازية: كل عناصر القايمة المتوازية بتبان منتمية لبعض، ومتطابقة في النحو والفئة المنطقية وطريقة الكتابة بالحروف الكبيرة والترقيم. وعلى العكس، عنصر واحد على الأقل في القايمة غير المتوازية بيفشل في واحد من الشروط دي. مثلًا قايمة Carrots و Potatoes و Cabbages متوازية لأن كلها أسماء جمع وأكل وبنفس طريقة الكتابة ومن غير نقط أو فواصل. وقايمة Carrots و Potatoes و The summer light obscures all memories of winter غير متوازية بشكل صارخ في كل المعايير. وقايمة Carrots contain lots of Vitamin A و Potatoes taste delicious و Cabbages provide oodles of Vitamin K متوازية لأن كل عناصرها جمل كاملة بحروف كبيرة ونقطة. وأول عنصر في القايمة بيحدد نمط القارئ مستني يشوفه مكرر في باقي العناصر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercises test parallelism. Broccoli inspires feelings of love or hate; Potatoes taste delicious; Cabbages is nonparallel, because the first two items are complete sentences and the third is not, and you should not be fooled by the capitalization and punctuation of the third item. The red dots represent sick trees; Immature trees are represented by the blue dots; The green dots represent healthy trees is also nonparallel, because the first and third items are in active voice and the second is passive.</p>\n  </div>\n  <div class=\"ar\">والتمارين بتختبر التوازي. قايمة Broccoli inspires feelings of love or hate و Potatoes taste delicious و Cabbages غير متوازية، لأن أول عنصرين جمل كاملة والتالت لأ، وماتنخدعش بالحرف الكبير والنقطة في التالت. وقايمة The red dots represent sick trees و Immature trees are represented by the blue dots و The green dots represent healthy trees غير متوازية كمان، لأن الأول والتالت في المبني للمعلوم والتاني في المبني للمجهول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Start numbered list items with imperative verbs. An imperative verb is a command, such as open or start. For example, the parallel numbered list Download the Frambus app from Google Play or iTunes, Configure the Frambus app&#39;s settings, Start the Frambus app all begin with imperative verbs. The list Instantiate the Froobus class, Invoke the Froobus.Salmonella() method, The process stalls is nonparallel because two items start with an imperative verb and the third does not.</p>\n  </div>\n  <div class=\"ar\">ابدأ عناصر القايمة المرقمة بأفعال أمرية. والفعل الأمري أمر، زي open أو start. مثلًا القايمة المتوازية Download the Frambus app from Google Play or iTunes و Configure the Frambus app&#39;s settings و Start the Frambus app كلها بتبدأ بأفعال أمرية. وقايمة Instantiate the Froobus class و Invoke the Froobus.Salmonella() method و The process stalls غير متوازية لأن أول عنصرين بأفعال أمرية والتالت لأ.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to make a five-item list parallel so every element begins with an imperative verb. The answer: Stop Frambus. Open the key configuration file, /etc/frambus, with an ASCII text editor. Change the Carambola parameter from its default value (32) to 64. Save and close the configuration file. Restart Frambus.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب تخلي قايمة خمس عناصر متوازية وكل عنصر يبدأ بفعل أمري. والإجابة: Stop Frambus. و Open the key configuration file, /etc/frambus, with an ASCII text editor. و Change the Carambola parameter from its default value (32) to 64. و Save and close the configuration file. و Restart Frambus.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Punctuate items appropriately. Though different style guides offer conflicting advice, the Google developer documentation style guide recommends, with some exceptions, starting each list item with a capital letter, for example Loops, Conditionals, Variable declarations. If a list item is a sentence, use appropriate sentence-ending punctuation, for example Open the program, and Click the settings icon.</p>\n  </div>\n  <div class=\"ar\">ارقّم العناصر بشكل مناسب. ورغم إن أدلة الأسلوب بتختلف، دليل أسلوب توثيق مطوري جوجل بينصح، مع بعض الاستثناءات، إن كل عنصر يبدأ بحرف كبير، زي Loops و Conditionals و Variable declarations. ولو العنصر جملة كاملة، استخدم علامة نهاية الجملة المناسبة، زي Open the program. و Click the settings icon.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Bulleted</td><td class=\"mono\">unordered items; rearranging does not change the meaning</td></tr>\n    <tr><td class=\"mono\">Numbered</td><td class=\"mono\">ordered items; rearranging changes the meaning</td></tr>\n    <tr><td class=\"mono\">Embedded</td><td class=\"mono\">items stuffed inside a sentence; a poor way, convert it</td></tr>\n    <tr><td class=\"mono\">Parallel</td><td class=\"mono\">match on grammar, logical category, capitalization, punctuation</td></tr>\n    <tr><td class=\"mono\">Imperative verbs</td><td class=\"mono\">start numbered items with a command: Open, Set, Download</td></tr>\n    <tr><td class=\"mono\">Punctuation</td><td class=\"mono\">capital first letter; sentence punctuation if the item is a sentence</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "tables",
     "title": "الجداول ومقدماتها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Tables and introductions <span class=\"g\">الجداول ومقدماتها</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.12</span>\n  <span class=\"lead\">عنوان لكل عمود.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Analytic minds tend to love tables. Given a page containing multiple paragraphs and a single table, engineers&#39; eyes zoom towards the table. Consider the following guidelines when creating tables: label each column with a meaningful header, and do not make readers guess what each column holds; avoid putting too much text into a table cell, and if a table cell holds more than two sentences ask yourself whether that information belongs in some other format; and although different columns can hold different types of data, strive for parallelism within individual columns, so the cells within a particular column should not be a mixture of numerical data and famous circus performers. Note that some tables do not render well across all form factors: a table that looks great on your laptop may look awful on your phone.</p>\n  </div>\n  <div class=\"ar\">العقول التحليلية عادةً بتحب الجداول. ولو الصفحة فيها فقرات كتير وجدول واحد، عين المهندس هتزوّم على الجدول. واعمل بالمعايير دي وإنت بتعمل جدول: سمّي كل عمود بعنوان معبّر، وماتخليش القراء يخمّنوا كل عمود فيه إيه؛ وابعد عن حط نص كتير في خلية، ولو الخلية فيها أكتر من جملتين اسأل نفسك هل المعلومة دي مكانها صيغة تانية؛ ورغم إن الأعمدة المختلفة ممكن تشيل أنواع بيانات مختلفة، اسعَ للتوازي جوه العمود الواحد، فخلايا العمود الواحد ماتبقاش خليط من بيانات رقمية ومشاهير سيرك. وخد بالك إن بعض الجداول مابتتعرضش كويس على كل الشاشات: جدول شكله حلو على اللابتوب ممكن يبقى بشع على الموبايل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We recommend introducing each list and table with a sentence that tells readers what the list or table represents. In other words, give the list or table context. Terminate the introductory sentence with a colon rather than a period. Although not a requirement, we recommend putting the word following into the introductory sentence. Examples: The following list identifies key performance parameters. Take the following steps to install the Frambus package. The following table summarizes our product&#39;s features against our key competitors&#39; features.</p>\n  </div>\n  <div class=\"ar\">بننصح بتقديم كل قايمة وكل جدول بجملة تقول للقراء القايمة أو الجدول بيمثل إيه، يعني دّيه سياق. وأنهي جملة المقدمة بنقطتين مش بنقطة. ورغم إنه مش شرط، بننصح تحط كلمة following في جملة المقدمة. أمثلة: The following list identifies key performance parameters. و Take the following steps to install the Frambus package. و The following table summarizes our product&#39;s features against our key competitors&#39; features.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exercise asks you to write an introductory sentence for a table of programming languages. Two possible answers: The following table contains a few key facts about some popular programming languages, or The following table identifies the inventor, year of invention and key feature of three popular programming languages. The table itself lists Lisp with John McCarthy in 1958 and recursion, C++ with Bjarne Stroustrup in 1979 and OOP, and Python with Guido van Rossum in 1994 and simplicity.</p>\n  </div>\n  <div class=\"ar\">والتمرين بيطلب تكتب جملة مقدمة لجدول عن لغات البرمجة. إجابتين ممكنين: The following table contains a few key facts about some popular programming languages، أو The following table identifies the inventor, year of invention and key feature of three popular programming languages. والجدول نفسه فيه Lisp مع جون ماكارثي سنة ١٩٥٨ والاستدعاء الذاتي recursion، و C++ مع بيارنه ستروستروب سنة ١٩٧٩ والبرمجة الكائنية OOP، و Python مع غيدو فان روسم سنة ١٩٩٤ والبساطة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Header</td><td class=\"mono\">label each column meaningfully</td></tr>\n    <tr><td class=\"mono\">Cell size</td><td class=\"mono\">no more than about two sentences</td></tr>\n    <tr><td class=\"mono\">Parallelism</td><td class=\"mono\">within a column, keep the same kind of data</td></tr>\n    <tr><td class=\"mono\">Rendering</td><td class=\"mono\">a table can look awful on a phone</td></tr>\n    <tr><td class=\"mono\">Introduction</td><td class=\"mono\">a sentence ending with a colon, preferably with following</td></tr>\n    <tr><td class=\"mono\">Example</td><td class=\"mono\">Lisp 1958 recursion; C++ 1979 OOP; Python 1994 simplicity</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "paragraphs",
     "title": "الفقرات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Paragraphs <span class=\"g\">الفقرات</span></h2>\n  <span class=\"en2\">English · Lecture 6 · 6.13</span>\n  <span class=\"lead\">what وwhy وhow.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Before writing effective paragraphs there are three guidelines: write a great opening sentence, focus each paragraph on a single topic, and do not make paragraphs too long or too short.</p>\n  </div>\n  <div class=\"ar\">قبل ما تكتب فقرات فعالة فيه تلات معايير: اكتب جملة افتتاحية ممتازة، وركّز كل فقرة على موضوع واحد، وماتخليش الفقرة طويلة أوي ولا قصيرة أوي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The opening sentence is the most important sentence of any paragraph. Busy readers focus on opening sentences and sometimes skip over subsequent sentences, so focus your writing energy on opening sentences. Good opening sentences establish the paragraph&#39;s central point. For example, the paragraph that starts A loop runs the same block of code multiple times has an effective opening sentence, because it establishes the theme as an introduction to loops. By contrast, the paragraph that starts A block of code is any set of contiguous code within the same function sends readers in the wrong direction. The exercise asks whether The Pythagorean Theorem states that the sum of the squares of both legs of a right triangle is equal to the square of the hypotenuse is an effective opening for a paragraph about clustering algorithms. It is defective, because it implies the paragraph will focus on the Pythagorean Theorem, while the paragraph&#39;s focus is actually clustering algorithms. A more effective opening sentence would be: Different clustering algorithms measure distances differently.</p>\n  </div>\n  <div class=\"ar\">الجملة الافتتاحية أهم جملة في الفقرة. والقراء المشغولين بيركزوا على الجمل الافتتاحية وساعات بيتخطوا اللي بعدها، فركّز طاقتك في الكتابة على الجمل الافتتاحية. والجمل الافتتاحية الكويسة بتحدد النقطة الأساسية للفقرة. مثلًا الفقرة اللي بتبدأ بـ A loop runs the same block of code multiple times افتتاحيتها فعالة لأنها بتحدد الموضوع كمقدمة للحلقات. وعلى العكس، الفقرة اللي بتبدأ بـ A block of code is any set of contiguous code within the same function بتودّي القراء في اتجاه غلط. والتمرين بيسأل هل جملة نظرية فيثاغورس افتتاحية فعالة لفقرة عن خوارزميات التجميع العنقودي: الإجابة إنها معيبة، لأنها بتوحي إن الفقرة هتركز على نظرية فيثاغورس، بينما تركيزها الفعلي على خوارزميات التجميع. والافتتاحية الأحسن: Different clustering algorithms measure distances differently.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Focus each paragraph on a single topic. A paragraph should represent an independent unit of logic: restrict each paragraph to the current topic, and do not describe what will happen in a future topic or what happened in a past topic. When revising, ruthlessly delete or move to another paragraph any sentence that does not directly relate to the current topic. For example, in the paragraph about the Pythagorean Theorem, the second sentence about the perimeter of a triangle and the fifth sentence about calculating the perimeter of the ping-pong table are crossed out, so the paragraph focuses exclusively on the Pythagorean Theorem. The exercise asks you to remove the extraneous sentence from a paragraph about spreadsheets: the third sentence, Spreadsheets also provide mathematical functions such as means and standard deviations, distracts from the theme of organizing data and should move to another paragraph about mathematical operations in spreadsheets.</p>\n  </div>\n  <div class=\"ar\">ركّز كل فقرة على موضوع واحد. والفقرة لازم تمثل وحدة منطق مستقلة: حدّد كل فقرة بالموضوع الحالي، وماتوصفش اللي هيحصل في موضوع جاي ولا اللي حصل في موضوع فات. ووقت المراجعة، اشطب بلا رحمة أو انقل لفقرة تانية أي جملة مش متعلقة مباشرة بالموضوع الحالي. مثلًا في فقرة نظرية فيثاغورس، الجملة التانية عن محيط المثلث والجملة الخامسة عن حساب محيط تربة البينج بونج اتشطبوا، فبقت الفقرة عن نظرية فيثاغورس بس. والتمرين بيطلب تشيل الجملة الزيادة من فقرة عن الجداول الحسابية: الجملة التالتة عن الدوال الرياضية زي المتوسط والانحراف المعياري بتشتت عن موضوع تنظيم البيانات ولازم تنتقل لفقرة تانية عن العمليات الرياضية في الجداول.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Do not make paragraphs too long or too short. Long paragraphs are visually intimidating: very long paragraphs form a dreaded wall of text that readers ignore. Readers generally welcome paragraphs containing three to five sentences, but will avoid paragraphs containing more than about seven sentences, so when revising consider dividing very long paragraphs into two separate paragraphs. Conversely, do not make paragraphs too short: if your document contains plenty of one-sentence paragraphs, your organization is faulty, so seek ways to combine those one-sentence paragraphs into cohesive multi-sentence paragraphs or possibly into lists.</p>\n  </div>\n  <div class=\"ar\">وماتخليش الفقرات طويلة أوي ولا قصيرة أوي. الفقرات الطويلة بترهب بصريًا: الفقرة الطويلة جدًا بتعمل «حيطة نص» اللي القراء بيتجنبوها. والقراء عمومًا بيرحبوا بفقرات من تلات لخمس جمل، وبيتجنبوا الفقرات اللي فيها أكتر من حوالي سبع جمل، فاعتبر تقسيم الفقرات الطويلة جدًا لاتنين. وعلى العكس، ماتخليش الفقرات قصيرة أوي: لو المستند فيه فقرات كتير من جملة واحدة فتنظيمك فيه خلل، فدوّر على طرق تدمج بيها الفقرات دي في فقرات متماسكة أو في قوايم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Answer what, why and how. Good paragraphs answer three questions: what are you trying to tell your reader, why is it important for the reader to know this, and how should the reader use this knowledge, or how should the reader know your point to be true. For example, the paragraph about the garp() function answers all three: what, that garp() returns the delta between a dataset&#39;s mean and median; why, that many people believe unquestioningly that a mean always holds the truth, however a mean is easily influenced by a few very large or very small data points; and how, that you call garp() to help determine whether a few very large or very small data points are influencing the mean too much, and a relatively small garp() value suggests the mean is more meaningful than when the value is relatively high.</p>\n  </div>\n  <div class=\"ar\">جاوب على إيه وليه وإزاي. الفقرات الكويسة بتجاوب على تلات أسئلة: عايز تقول للقارئ إيه، وليه مهم إنه يعرف ده، وإزاي يستخدم المعرفة دي أو إزاي يتأكد إن كلامك صح. مثلًا الفقرة عن دالة garp() بتجاوب التلاتة: إيه، إن الدالة بترجع الفرق بين المتوسط والوسيط في مجموعة بيانات؛ وليه، إن ناس كتير بتفتكر إن المتوسط دايمًا هو الحقيقة، لكن المتوسط بيتأثر بسهولة بقيم كبيرة أوي أو صغيرة أوي؛ وإزاي، إنك تنادي garp() عشان تعرف إذا كانت القيم الشاذة بتأثر على المتوسط أكتر من اللازم، وإن قيمة garp() الصغيرة معناها إن المتوسط أ meaningful من لما القيمة تبقى عالية نسبيًا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Guideline 1</td><td class=\"mono\">write a great opening sentence; it sets the central point</td></tr>\n    <tr><td class=\"mono\">Guideline 2</td><td class=\"mono\">one topic per paragraph; delete unrelated sentences</td></tr>\n    <tr><td class=\"mono\">Guideline 3</td><td class=\"mono\">three to five sentences; avoid more than about seven, avoid one-sentence paragraphs</td></tr>\n    <tr><td class=\"mono\">Answer what</td><td class=\"mono\">what are you telling the reader</td></tr>\n    <tr><td class=\"mono\">Answer why</td><td class=\"mono\">why is it important to know</td></tr>\n    <tr><td class=\"mono\">Answer how</td><td class=\"mono\">how to use it, or how to know it is true</td></tr>\n    <tr><td class=\"mono\">Source</td><td class=\"mono\">Lecture 8, Writing Clearly and Effectively, Dr. Yasmin Alsakar</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: Lecture 8, Writing Clearly and Effectively, in English Technical Writing Part 2, Dr. Yasmin Alsakar.</p>\n  </div>\n  <div class=\"ar\">المصدر: المحاضرة الثامنة Writing Clearly and Effectively، الجزء التاني من الكتابة التقنية الإنجليزية، للدكتورة ياسمين السقار.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "An active voice sentence follows the formula:",
     "qAr": "جملة المبني للمعلوم صيغتها:",
     "opts": [
      "target + verb + actor",
      "actor + verb + target",
      "verb + target",
      "target + verb"
     ],
     "optsAr": [
      "هدف + فعل + فاعل",
      "فاعل + فعل + هدف",
      "فعل + هدف",
      "هدف + فعل"
     ],
     "a": 1,
     "why": "Actor, verb, target.",
     "whyAr": "فاعل، فعل، هدف.",
     "sec": "voice1"
    },
    {
     "type": "mc",
     "q": "The passive voice of The cat sat on the mat is:",
     "qAr": "المبني للمجهول لجملة The cat sat on the mat:",
     "opts": [
      "The mat was sat on by the cat",
      "The cat was sitting",
      "The mat sits",
      "The cat sat the mat"
     ],
     "optsAr": [
      "The mat was sat on by the cat",
      "The cat was sitting",
      "The mat sits",
      "The cat sat the mat"
     ],
     "a": 0,
     "why": "Target first, then the passive verb, then the actor.",
     "whyAr": "الهدف الأول، وبعدين الفعل المبني للمجهول، وبعدين الفاعل.",
     "sec": "voice1"
    },
    {
     "type": "mc",
     "q": "A passive verb is typically:",
     "qAr": "الفعل المبني للمجهول عادةً:",
     "opts": [
      "a form of be plus a past participle",
      "a noun plus a verb",
      "an imperative",
      "an adjective"
     ],
     "optsAr": [
      "صيغة من be زائد التصريف التالت",
      "اسم زائد فعل",
      "فعل أمري",
      "صفة"
     ],
     "a": 0,
     "why": "For example was interpreted, is generated.",
     "whyAr": "مثلًا was interpreted و is generated.",
     "sec": "voice2"
    },
    {
     "type": "mc",
     "q": "Which is an irregular past participle?",
     "qAr": "أنهي تصريف تالت شاذ؟",
     "opts": [
      "interpreted",
      "generated",
      "frozen",
      "formed"
     ],
     "optsAr": [
      "interpreted",
      "generated",
      "frozen",
      "formed"
     ],
     "a": 2,
     "why": "Sat, known and frozen are irregular.",
     "whyAr": "sat و known و frozen شاذة.",
     "sec": "voice2"
    },
    {
     "type": "mc",
     "q": "A key clue for spotting passive voice is:",
     "qAr": "دليل مهم لاكتشاف المبني للمجهول:",
     "opts": [
      "a preposition after the passive verb",
      "a capital letter",
      "a colon",
      "a list"
     ],
     "optsAr": [
      "حرف جر بعد الفعل المبني للمجهول",
      "حرف كبير",
      "نقطتين",
      "قايمة"
     ],
     "a": 0,
     "why": "by, as.",
     "whyAr": "by و as.",
     "sec": "voice2"
    },
    {
     "type": "mc",
     "q": "Sentences starting with an imperative verb are typically:",
     "qAr": "الجمل اللي بتبدأ بفعل أمري عادةً:",
     "opts": [
      "passive",
      "active",
      "neither",
      "unclear"
     ],
     "optsAr": [
      "مجهول",
      "معلوم",
      "لا ده ولا ده",
      "غير واضح"
     ],
     "a": 1,
     "why": "The implied actor is you.",
     "whyAr": "الفاعل المضمر هو إنت.",
     "sec": "voice2"
    },
    {
     "type": "mc",
     "q": "Click the Submit button is:",
     "qAr": "جملة Click the Submit button:",
     "opts": [
      "passive",
      "active",
      "a fragment",
      "a question"
     ],
     "optsAr": [
      "مجهول",
      "معلوم",
      "جزء ناقص",
      "سؤال"
     ],
     "a": 1,
     "why": "Click is an imperative verb.",
     "whyAr": "Click فعل أمري.",
     "sec": "voice3"
    },
    {
     "type": "mc",
     "q": "Performance was measured is:",
     "qAr": "جملة Performance was measured:",
     "opts": [
      "active",
      "passive",
      "imperative",
      "a list"
     ],
     "optsAr": [
      "معلوم",
      "مجهول",
      "أمري",
      "قايمة"
     ],
     "a": 1,
     "why": "Passive with no actor.",
     "whyAr": "مجهول من غير فاعل.",
     "sec": "voice3"
    },
    {
     "type": "mc",
     "q": "Which is an advantage of active voice?",
     "qAr": "أنهي ميزة للمبني للمعلوم؟",
     "opts": [
      "it is generally shorter",
      "it hides the actor",
      "it sounds more official",
      "it is longer"
     ],
     "optsAr": [
      "عمومًا أقصر",
      "بيخفي الفاعل",
      "بيبان أكتر رسمية",
      "أطول"
     ],
     "a": 0,
     "why": "Also readers convert passive to active anyway.",
     "whyAr": "وكمان القراء بيحوّلوا المجهول لمعلوم أصلًا.",
     "sec": "voice3"
    },
    {
     "type": "mc",
     "q": "Passive voice in scientific reports:",
     "qAr": "المبني للمجهول في التقارير العلمية:",
     "opts": [
      "makes the information more objective",
      "does not make it more objective",
      "is required",
      "is banned"
     ],
     "optsAr": [
      "بيخلي المعلومة أكتر موضوعية",
      "مابيخليهاش أكتر موضوعية",
      "مطلوب",
      "ممنوع"
     ],
     "a": 1,
     "why": "The slide answers no to that question.",
     "whyAr": "السلايد بترد لأ على السؤال ده.",
     "sec": "voice3"
    },
    {
     "type": "mc",
     "q": "Generic verbs to reduce include:",
     "qAr": "الأفعال العامة اللي نقللها:",
     "opts": [
      "forms of be, occur, happen",
      "generate, raise, trigger",
      "open, start, stop",
      "describe, detail"
     ],
     "optsAr": [
      "صيغ be و occur و happen",
      "generate و raise و trigger",
      "open و start و stop",
      "describe و detail"
     ],
     "a": 0,
     "why": "Imprecise, weak or generic verbs.",
     "whyAr": "أفعال غير دقيقة أو ضعيفة أو عامة.",
     "sec": "verbs"
    },
    {
     "type": "mc",
     "q": "The strong version of The exception occurs when dividing by zero is:",
     "qAr": "النسخة القوية من The exception occurs when dividing by zero:",
     "opts": [
      "Dividing by zero raises the exception",
      "The exception happens",
      "Zero divides",
      "An exception exists"
     ],
     "optsAr": [
      "Dividing by zero raises the exception",
      "The exception happens",
      "Zero divides",
      "An exception exists"
     ],
     "a": 0,
     "why": "Raises instead of occurs.",
     "whyAr": "raises بدل occurs.",
     "sec": "verbs"
    },
    {
     "type": "mc",
     "q": "Generic verbs often signal:",
     "qAr": "الأفعال العامة غالبًا بتشير لـ:",
     "opts": [
      "a missing actor or a passive sentence",
      "a good sentence",
      "a table",
      "a list"
     ],
     "optsAr": [
      "فاعل غايب أو جملة مبنية للمجهول",
      "جملة كويسة",
      "جدول",
      "قايمة"
     ],
     "a": 0,
     "why": "An imprecise or missing actor, or passive voice.",
     "whyAr": "فاعل غير محدد أو غايب، أو مبني للمجهول.",
     "sec": "verbs"
    },
    {
     "type": "mc",
     "q": "There is and There are sentences marry:",
     "qAr": "جمل There is و There are بتجوّز:",
     "opts": [
      "a generic noun to a generic verb",
      "two actors",
      "two targets",
      "a list to a table"
     ],
     "optsAr": [
      "اسم عام لفعل عام",
      "فاعلين",
      "هدفين",
      "قايمة بجدول"
     ],
     "a": 0,
     "why": "Generic weddings bore readers.",
     "whyAr": "الجَواز العام بيزهّق القراء.",
     "sec": "thereis"
    },
    {
     "type": "mc",
     "q": "There is a variable called met_trick that stores the current accuracy becomes:",
     "qAr": "جملة There is a variable called met_trick that stores the current accuracy تبقى:",
     "opts": [
      "The met_trick variable stores the current accuracy",
      "There is accuracy",
      "A variable is stored",
      "It stores"
     ],
     "optsAr": [
      "The met_trick variable stores the current accuracy",
      "There is accuracy",
      "A variable is stored",
      "It stores"
     ],
     "a": 0,
     "why": "A real subject replaces the generic one.",
     "whyAr": "فاعل حقيقي بيحل محل العام.",
     "sec": "thereis"
    },
    {
     "type": "mc",
     "q": "There is no guarantee that the updates will be received in sequential order becomes:",
     "qAr": "جملة There is no guarantee that the updates will be received in sequential order تبقى:",
     "opts": [
      "Clients might not receive the updates in sequential order",
      "Updates are guaranteed",
      "There are updates",
      "Sequential order exists"
     ],
     "optsAr": [
      "Clients might not receive the updates in sequential order",
      "Updates are guaranteed",
      "There are updates",
      "Sequential order exists"
     ],
     "a": 0,
     "why": "A meaningful subject such as clients.",
     "whyAr": "فاعل معبّر زي clients.",
     "sec": "thereis"
    },
    {
     "type": "mc",
     "q": "Screamingly fast should be replaced by:",
     "qAr": "كلمة screamingly fast تتبدل بـ:",
     "opts": [
      "objective numbers such as 225 to 250 percent faster",
      "very fast",
      "super fast",
      "fast enough"
     ],
     "optsAr": [
      "أرقام موضوعية زي 225 to 250 percent faster",
      "very fast",
      "super fast",
      "fast enough"
     ],
     "a": 0,
     "why": "Refactor into objective numerical information.",
     "whyAr": "حوّلها لمعلومات رقمية موضوعية.",
     "sec": "adjadv"
    },
    {
     "type": "mc",
     "q": "Why minimize adjectives and adverbs?",
     "qAr": "ليه نقلل الصفات والأحوال؟",
     "opts": [
      "they are loose, subjective and sound like marketing",
      "they are too short",
      "they are passive",
      "they are lists"
     ],
     "optsAr": [
      "لأنها مرنة وذاتية وبتبان تسويقية",
      "لأنها قصيرة أوي",
      "لأنها مبنية للمجهول",
      "لأنها قوايم"
     ],
     "a": 0,
     "why": "Accuracy and credibility are gained.",
     "whyAr": "الدقة والمصداقية بتتكسب.",
     "sec": "adjadv"
    },
    {
     "type": "mc",
     "q": "Each sentence should execute:",
     "qAr": "كل جملة لازم تنفذ:",
     "opts": [
      "a single idea",
      "as many ideas as possible",
      "two ideas",
      "no idea"
     ],
     "optsAr": [
      "فكرة واحدة",
      "أكبر عدد أفكار",
      "فكرتين",
      "ولا فكرة"
     ],
     "a": 0,
     "why": "Like a program statement executes a single task.",
     "whyAr": "زي تعليمة البرنامج اللي بتنفذ مهمة واحدة.",
     "sec": "short"
    },
    {
     "type": "mc",
     "q": "When you see the conjunction or in a long sentence, consider:",
     "qAr": "لما تشوف or في جملة طويلة، فكر:",
     "opts": [
      "refactoring into a bulleted list",
      "deleting the sentence",
      "adding more ors",
      "making it passive"
     ],
     "optsAr": [
      "تحوّلها لقايمة نقطية",
      "تحذف الجملة",
      "تضيف or أكتر",
      "تخليها مبنية للمجهول"
     ],
     "a": 0,
     "why": "An embedded list wants to break free.",
     "whyAr": "القايمة المدسوسة عايزة تتحرر.",
     "sec": "lists1"
    },
    {
     "type": "mc",
     "q": "Causes the triggering of should become:",
     "qAr": "‏causes the triggering of تبقى:",
     "opts": [
      "triggers",
      "causes",
      "triggering",
      "is triggered"
     ],
     "optsAr": [
      "triggers",
      "causes",
      "triggering",
      "is triggered"
     ],
     "a": 0,
     "why": "A shorter verb.",
     "whyAr": "فعل أقصر.",
     "sec": "extraneous"
    },
    {
     "type": "mc",
     "q": "Is able to should become:",
     "qAr": "‏is able to تبقى:",
     "opts": [
      "can",
      "could",
      "able",
      "is"
     ],
     "optsAr": [
      "can",
      "could",
      "able",
      "is"
     ],
     "a": 0,
     "why": "The table gives can.",
     "whyAr": "الجدول بيقول can.",
     "sec": "extraneous"
    },
    {
     "type": "mc",
     "q": "In the United States, which is reserved for:",
     "qAr": "في أمريكا، which بتتخصص لـ:",
     "opts": [
      "nonessential subordinate clauses",
      "essential clauses",
      "main clauses",
      "questions"
     ],
     "optsAr": [
      "الجمل التابعة غير الأساسية",
      "الجمل الأساسية",
      "الجمل الرئيسية",
      "الأسئلة"
     ],
     "a": 0,
     "why": "That is for essential clauses.",
     "whyAr": "و that للجمل الأساسية.",
     "sec": "clauses"
    },
    {
     "type": "mc",
     "q": "If you hear a pause before the subordinate clause, use:",
     "qAr": "لو سمعت وقفة قبل الجملة التابعة، استخدم:",
     "opts": [
      "that",
      "which",
      "who",
      "whose"
     ],
     "optsAr": [
      "that",
      "which",
      "who",
      "whose"
     ],
     "a": 1,
     "why": "A pause means which, with a comma.",
     "whyAr": "الوقفة معناها which، مع فاصلة.",
     "sec": "clauses"
    },
    {
     "type": "mc",
     "q": "A bulleted list is for:",
     "qAr": "القايمة النقطية للـ:",
     "opts": [
      "ordered items",
      "unordered items",
      "embedded items",
      "tables"
     ],
     "optsAr": [
      "عناصر مرتبة",
      "عناصر غير مرتبة",
      "عناصر مدسوسة",
      "الجداول"
     ],
     "a": 1,
     "why": "Rearranging a bulleted list does not change the meaning.",
     "whyAr": "إعادة ترتيب النقطية ماتغيّرش المعنى.",
     "sec": "lists2"
    },
    {
     "type": "mc",
     "q": "A parallel list matches on:",
     "qAr": "القايمة المتوازية بتتطابق في:",
     "opts": [
      "grammar, logical category, capitalization and punctuation",
      "length only",
      "font only",
      "color only"
     ],
     "optsAr": [
      "النحو والفئة المنطقية وطريقة الكتابة والترقيم",
      "الطول بس",
      "الخط بس",
      "اللون بس"
     ],
     "a": 0,
     "why": "All four parameters.",
     "whyAr": "الأربع معايير.",
     "sec": "lists2"
    },
    {
     "type": "mc",
     "q": "Numbered list items should start with:",
     "qAr": "عناصر القايمة المرقمة لازم تبدأ بـ:",
     "opts": [
      "an imperative verb",
      "a noun",
      "an adjective",
      "a transition"
     ],
     "optsAr": [
      "فعل أمري",
      "اسم",
      "صفة",
      "انتقال"
     ],
     "a": 0,
     "why": "A command such as Open or Set.",
     "whyAr": "أمر زي Open أو Set.",
     "sec": "lists2"
    },
    {
     "type": "mc",
     "q": "A table cell should hold:",
     "qAr": "خلية الجدول لازم تشيل:",
     "opts": [
      "no more than about two sentences",
      "as much text as possible",
      "only numbers",
      "only names"
     ],
     "optsAr": [
      "مش أكتر من حوالي جملتين",
      "أكبر نص ممكن",
      "أرقام بس",
      "أسماء بس"
     ],
     "a": 0,
     "why": "More than that belongs in another format.",
     "whyAr": "أكتر من كده مكانه صيغة تانية.",
     "sec": "tables"
    },
    {
     "type": "mc",
     "q": "An introductory sentence for a list or table should end with:",
     "qAr": "جملة تقديم القايمة أو الجدول تنتهي بـ:",
     "opts": [
      "a period",
      "a colon",
      "a question mark",
      "a comma"
     ],
     "optsAr": [
      "نقطة",
      "نقطتين",
      "علامة استفهام",
      "فاصلة"
     ],
     "a": 1,
     "why": "A colon, not a period.",
     "whyAr": "نقطتين، مش نقطة.",
     "sec": "tables"
    },
    {
     "type": "mc",
     "q": "The opening sentence of a paragraph is:",
     "qAr": "الجملة الافتتاحية للفقرة:",
     "opts": [
      "the least important",
      "the most important sentence of the paragraph",
      "optional",
      "always a question"
     ],
     "optsAr": [
      "الأقل أهمية",
      "أهم جملة في الفقرة",
      "اختيارية",
      "دايمًا سؤال"
     ],
     "a": 1,
     "why": "Busy readers focus on it.",
     "whyAr": "القراء المشغولين بيركزوا عليها.",
     "sec": "paragraphs"
    },
    {
     "type": "mc",
     "q": "Readers generally welcome paragraphs of:",
     "qAr": "القراء عمومًا بيرحبوا بفقرات من:",
     "opts": [
      "one sentence",
      "three to five sentences",
      "ten to twelve sentences",
      "twenty sentences"
     ],
     "optsAr": [
      "جملة واحدة",
      "تلات لخمس جمل",
      "عشر لتلاتاشر جملة",
      "عشرين جملة"
     ],
     "a": 1,
     "why": "And avoid more than about seven.",
     "whyAr": "وبيتجنبوا أكتر من حوالي سبع.",
     "sec": "paragraphs"
    },
    {
     "type": "mc",
     "q": "Good paragraphs answer:",
     "qAr": "الفقرات الكويسة بتجاوب على:",
     "opts": [
      "what, why and how",
      "who and when",
      "where and which",
      "how much and how many"
     ],
     "optsAr": [
      "إيه وليه وإزاي",
      "مين وإمتى",
      "فين وأنهي",
      "بكام وكام"
     ],
     "a": 0,
     "why": "What, why, how.",
     "whyAr": "إيه، ليه، إزاي.",
     "sec": "paragraphs"
    }
   ]
  },
  {
   "n": 7,
   "id": "l7",
   "title": "الكتابة البحثية الأكاديمية ١",
   "en": "Academic Research Writing I",
   "kicker": "English · Lecture 7",
   "h1": "ورقة المسح: من اختيار الموضوع لحد المراجع",
   "sub": "ورقة المسح إيه والفرق بينها وبين المراجعة الأدبية، وخطوات كتابتها الستة، وأدوات البحث، والشكل القياسي بأقسامه التسعة، وإرشادات التنسيق، والعنوان والملخص، والكلمات المفتاحية، والمقدمة، والمراجعة الأدبية والثغرات، والأقسام الاختيارية، والخاتمة والمراجع، وأمثلة مواضيع.",
   "sections": [
    {
     "id": "what",
     "title": "ورقة المسح إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What a survey paper is <span class=\"g\">ورقة المسح إيه</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.1</span>\n  <span class=\"lead\">بتجمع وتصنّف وتقيّم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A survey is an examination and analysis of a specific topic within a specific field. It serves as an academic document designed to inform, analyze and synthesize knowledge regarding the topic. Unlike a standard research paper writing task that generates original data, a survey paper gathers, classifies and critically evaluates what scholars have already published, offering readers a comprehensive snapshot of the current state of knowledge in that field.</p>\n  </div>\n  <div class=\"ar\">المسح هو فحص وتحليل لموضوع محدد جوه مجال محدد. وهو مستند أكاديمي هدفه يعرّف ويحلل ويجمع المعرفة عن الموضوع. وعلى عكس ورقة البحث العادية اللي بتولّد بيانات أصلية، ورقة المسح بتجمع وتصنّف وتقيّم نقديًا اللي العلماء نشروه قبل كده، وبتدي القارئ صورة شاملة لحالة المعرفة الحالية في المجال ده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Survey papers are widely assigned in disciplines such as computer science, economics, engineering, marketing research, medical sciences and management studies. The primary goals are to educate the audience, offer detailed insights, and present a cohesive narrative that spans historical context, key concepts, current trends and practical applications.</p>\n  </div>\n  <div class=\"ar\">وأوراق المسح بتتطلب كتير في تخصصات زي علوم الحاسب، والاقتصاد، والهندسة، وأبحاث التسويق، والعلوم الطبية، ودراسات الإدارة. والأهداف الأساسية إنها تعلّم الجمهور، وتقدم رؤى مفصلة، وتعرض سرد متماسك بيغطي السياق التاريخي والمفاهيم الأساسية والاتجاهات الحالية والتطبيقات العملية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Survey</td><td class=\"mono\">examination and analysis of a specific topic within a specific field</td></tr>\n    <tr><td class=\"mono\">Purpose</td><td class=\"mono\">inform, analyze and synthesize knowledge</td></tr>\n    <tr><td class=\"mono\">Unlike a research paper</td><td class=\"mono\">it does not generate original data; it gathers, classifies and critically evaluates published work</td></tr>\n    <tr><td class=\"mono\">What it offers</td><td class=\"mono\">a comprehensive snapshot of the current state of knowledge</td></tr>\n    <tr><td class=\"mono\">Disciplines</td><td class=\"mono\">computer science, economics, engineering, marketing research, medical sciences, management studies</td></tr>\n    <tr><td class=\"mono\">Goals</td><td class=\"mono\">educate, give insights, present a cohesive narrative: history, concepts, trends, applications</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "vs",
     "title": "الفرق بين المسح والمراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Survey paper vs literature review <span class=\"g\">الفرق بين المسح والمراجعة</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.2</span>\n  <span class=\"lead\">قسم ولا ورقة كاملة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Many students treat these two formats as identical, but there is a key difference. A literature review is a section that summarizes and discusses previous studies, usually as part of a larger research paper or thesis. A survey paper is a complete research paper that collects, organizes, summarizes and compares previous studies about a specific topic.</p>\n  </div>\n  <div class=\"ar\">طلبة كتير بيعتبروا الشكلين واحد، لكن فيه فرق أساسي. المراجعة الأدبية قسم بيلخص ويناقش دراسات سابقة، وعادةً بيكون جزء من ورقة بحث أو رسالة أكبر. أما ورقة المسح فهي ورقة بحث كاملة بتجمع وتنظم وتلخص وتقارن الدراسات السابقة عن موضوع محدد.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Format</th><th>What it is</th></tr>\n    <tr><td class=\"mono\">Literature review</td><td class=\"mono\">a section that summarizes and discusses previous studies, usually part of a larger paper or thesis</td></tr>\n    <tr><td class=\"mono\">Survey paper</td><td class=\"mono\">a complete research paper that collects, organizes, summarizes and compares previous studies on one topic</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "steps",
     "title": "خطوات كتابة ورقة المسح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Steps to write a survey paper <span class=\"g\">خطوات كتابة ورقة المسح</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.3</span>\n  <span class=\"lead\">ست خطوات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Step 1, choose your topic: you must choose a topic that is both interesting to you and relevant to your audience. If you are struggling with choosing a topic, always opt for the ones that have the most literature, because that is the secret to getting a comprehensive research paper done right. Step 2, define the scope: you must define the scope of your survey paper and the specific research questions that will guide your literature review. This helps you establish boundaries and ensure that your paper is focused and well-structured.</p>\n  </div>\n  <div class=\"ar\">الخطوة الأولى، اختار موضوعك: لازم تختار موضوع يهمك ويهم جمهورك في نفس الوقت. ولو بتلاقي صعوبة في الاختيار، اختار دايمًا المواضيع اللي فيها أدبيات أكتر، لأن ده السر في إن ورقة بحث شاملة تطلع صح. والخطوة التانية، حدد النطاق: لازم تحدد نطاق ورقة المسح والأسئلة البحثية المحددة اللي هتوجّه مراجعتك الأدبية، وده بيساعدك تحدد الحدود وتخلي ورقتك مركزة ومنظمة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Step 3, collect relevant research: collect existing research on your chosen topic through various academic databases and literature reviews. Rely on up-to-date and recent discoveries and advances, and always ensure the database is credible; then you can determine what sources are considered trustworthy and reputable within the specific domain. Step 4, choose relevant research pieces: select the most relevant and significant research pieces to include in your literature overview, and methodically analyze each source and critically evaluate its relevance, rigour, validity and contribution to the field before settling for it.</p>\n  </div>\n  <div class=\"ar\">والخطوة التالتة، اجمع الأبحاث المرتبطة: اجمع الأبحاث الموجودة عن موضوعك من قواعد البيانات الأكاديمية والمراجعات الأدبية، واعتمد على اكتشافات وتطورات حديثة، واتأكد دايمًا إن قاعدة البيانات موثوقة، وبعدها تحدد المصادر اللي بتتحسب موثوقة ومعتبرة في المجال. والخطوة الرابعة، اختار الأبحاث المرتبطة: اختار أهم وأبرز الأبحاث اللي تدخل في مراجعتك، وحلّل كل مصدر بطريقة منهجية وقيّم نقديًا صلته ودقته وصلاحيته وإضافته للمجال قبل ما تستقر عليه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Step 5, organize and structure your paper: follow your well-established outline, give a thorough review, and compose compelling body paragraphs. Do not forget to include detailed methodology and highlight key findings and revolutionary ideas. Step 6, conclude: finish off your writing with a powerful conclusion that does not just summarize the key arguments but also indicates future research directions.</p>\n  </div>\n  <div class=\"ar\">والخطوة الخامسة، نظّم ورقتك وهيكلها: امشي على المخطط اللي عملته، واعمل مراجعة شاملة، واكتب فقرات جسم قوية، وماتنساش تحط المنهجية بتفصيل وتبرز أهم النتايج والأفكار الثورية. والخطوة السادسة، اختم: أنهي كتابتك بخاتمة قوية مش بس بتلخص الحجج الأساسية، لكن كمان بتشير لاتجاهات البحث المستقبلية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>What to do</th></tr>\n    <tr><td class=\"mono\">1 Choose your topic</td><td class=\"mono\">interesting to you, relevant to your audience; if stuck, pick the topic with the most literature</td></tr>\n    <tr><td class=\"mono\">2 Define the scope</td><td class=\"mono\">the scope and the research questions that guide the review</td></tr>\n    <tr><td class=\"mono\">3 Collect relevant research</td><td class=\"mono\">academic databases, up-to-date work, credible sources</td></tr>\n    <tr><td class=\"mono\">4 Choose research pieces</td><td class=\"mono\">most relevant and significant; evaluate relevance, rigour, validity, contribution</td></tr>\n    <tr><td class=\"mono\">5 Organize and structure</td><td class=\"mono\">follow the outline, thorough review, methodology, key findings</td></tr>\n    <tr><td class=\"mono\">6 Conclude</td><td class=\"mono\">summarize the key arguments and indicate future research directions</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "tools",
     "title": "أدوات البحث",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Research tools <span class=\"g\">أدوات البحث</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.4</span>\n  <span class=\"lead\">من البحث للتنسيق.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Research workflow tools listed in the slide are Google Scholar, Scopus, Web of Science, PubMed, Zotero, ChatGPT, Notion, Overleaf, Research Rabbit, Rayyan, Connected Papers and Elicit.</p>\n  </div>\n  <div class=\"ar\">أدوات سير عمل البحث اللي في السلايد: Google Scholar و Scopus و Web of Science و PubMed و Zotero و ChatGPT و Notion و Overleaf و Research Rabbit و Rayyan و Connected Papers و Elicit.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Academic resources that can help from beginning to end: Google Scholar is the greatest place to look for peer-reviewed articles from a variety of topics. Zotero and EndNote are tools that help you collect, organize and format references in whatever way you need. Litmaps is a tool that shows you how academic papers are connected and helps you locate groups of similar research. Grammarly can help you uncover faults with grammar, tone and clarity, but it should not take the place of peer review. Purdue OWL is a good place to go for rules on how to format in APA, MLA and Chicago styles. Notion and Obsidian are digital note-taking apps that help you construct outlines and categorize sources by theme.</p>\n  </div>\n  <div class=\"ar\">والموارد الأكاديمية اللي بتساعدك من الأول للآخر: Google Scholar أحسن مكان تدور فيه على مقالات محكّمة في مواضيع متنوعة. و Zotero و EndNote أدوات بتساعدك تجمع وتنظم وتنسّق المراجع بالطريقة اللي محتاجها. و Litmaps أداة بتوضح إزاي الأوراق الأكاديمية مرتبطة ببعضها وبتساعدك تلاقي مجموعات بحث متشابهة. و Grammarly بيساعدك تكتشف أخطاء النحو والنبرة والوضوح، لكنه مش بديل عن مراجعة الأقران. و Purdue OWL مكان كويس لقواعد التنسيق بأنماط APA و MLA و Chicago. و Notion و Obsidian تطبيقات تدوين رقمي بتساعدك تبني مخططات وتصنّف المصادر حسب الموضوع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Tool</th><th>What it does</th></tr>\n    <tr><td class=\"mono\">Google Scholar</td><td class=\"mono\">peer-reviewed articles across topics</td></tr>\n    <tr><td class=\"mono\">Zotero, EndNote</td><td class=\"mono\">collect, organize and format references</td></tr>\n    <tr><td class=\"mono\">Litmaps</td><td class=\"mono\">shows how papers are connected, finds similar research</td></tr>\n    <tr><td class=\"mono\">Grammarly</td><td class=\"mono\">grammar, tone and clarity, but not a substitute for peer review</td></tr>\n    <tr><td class=\"mono\">Purdue OWL</td><td class=\"mono\">rules for APA, MLA and Chicago formatting</td></tr>\n    <tr><td class=\"mono\">Notion, Obsidian</td><td class=\"mono\">note-taking, outlines, categorizing sources by theme</td></tr>\n    <tr><td class=\"mono\">Also listed</td><td class=\"mono\">Scopus, Web of Science, PubMed, ChatGPT, Overleaf, Research Rabbit, Rayyan, Connected Papers, Elicit</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "format",
     "title": "الشكل القياسي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Standard format <span class=\"g\">الشكل القياسي</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.5</span>\n  <span class=\"lead\">تسعة أقسام.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A properly formatted survey paper includes the following sections. Title: specific, keyword-rich and clearly scoped, for example A Survey on Deep Learning in Medical Imaging, 2016 to 2025. Abstract: a 150 to 250 word summary covering scope, methodology and key findings. Introduction: background, objectives and paper structure. Background or taxonomy: a classification system that organizes the reviewed topics into logical categories. Literature review or body: themed analysis of selected papers, written critically rather than descriptively.</p>\n  </div>\n  <div class=\"ar\">ورقة المسح المنسقة صح فيها الأقسام دي. العنوان: محدد وغني بالكلمات المفتاحية ونطاقه واضح، مثلًا A Survey on Deep Learning in Medical Imaging من ٢٠١٦ لـ ٢٠٢٥. والملخص: تلخيص من ١٥٠ لـ ٢٥٠ كلمة بيغطي النطاق والمنهجية وأهم النتايج. والمقدمة: الخلفية والأهداف وهيكل الورقة. والخلفية أو التصنيف: نظام تصنيف ينظم المواضيع المراجعة في فئات منطقية. والمراجعة الأدبية أو الجسم: تحليل موضوعي للأوراق المختارة، مكتوب بشكل نقدي مش وصفي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Comparative analysis: side-by-side evaluation using tables or figures. Research gaps: identifies unanswered questions in existing literature, which is essential for research proposal writing. Conclusion: summary of major findings. References: properly formatted using APA, Harvard, IEEE, MLA or Chicago style.</p>\n  </div>\n  <div class=\"ar\">والتحليل المقارن: تقييم جنب لجنب بالجداول أو الأشكال. والثغرات البحثية: بيحدد الأسئلة اللي لسه من غير إجابة في الأدبيات، وده أساسي لكتابة مقترح البحث. والخاتمة: تلخيص أهم النتايج. والمراجع: منسقة صح بأنماط APA أو Harvard أو IEEE أو MLA أو Chicago.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Section</th><th>What it holds</th></tr>\n    <tr><td class=\"mono\">Title</td><td class=\"mono\">specific, keyword-rich, clearly scoped</td></tr>\n    <tr><td class=\"mono\">Abstract</td><td class=\"mono\">150 to 250 words: scope, methodology, key findings</td></tr>\n    <tr><td class=\"mono\">Introduction</td><td class=\"mono\">background, objectives, paper structure</td></tr>\n    <tr><td class=\"mono\">Background / Taxonomy</td><td class=\"mono\">a classification system for the reviewed topics</td></tr>\n    <tr><td class=\"mono\">Literature review / Body</td><td class=\"mono\">themed, critical analysis, not descriptive</td></tr>\n    <tr><td class=\"mono\">Comparative analysis</td><td class=\"mono\">side-by-side evaluation with tables or figures</td></tr>\n    <tr><td class=\"mono\">Research gaps</td><td class=\"mono\">unanswered questions, essential for a research proposal</td></tr>\n    <tr><td class=\"mono\">Conclusion</td><td class=\"mono\">summary of major findings</td></tr>\n    <tr><td class=\"mono\">References</td><td class=\"mono\">APA, Harvard, IEEE, MLA or Chicago</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "structure",
     "title": "إرشادات التنسيق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Formatting guidelines <span class=\"g\">إرشادات التنسيق</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.6</span>\n  <span class=\"lead\">خط وتباعد وهوامش.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To ensure a professional academic presentation, follow these general formatting guidelines. Font: use a clear and readable font, following the required formatting guidelines. Line spacing: apply consistent line spacing throughout the paper, according to the required format. Margins: use appropriate and consistent page margins as specified by the university, conference or journal. Headings: use clear and consistent headings and subheadings to organize the paper. Page numbers: include page numbers in the position specified by the required formatting style. Citations and references: follow the required citation style, for example APA, IEEE, MLA or Chicago, consistently throughout the paper. Tables and figures: number and label all tables and figures, and refer to them appropriately within the text.</p>\n  </div>\n  <div class=\"ar\">عشان تضمن شكل أكاديمي احترافي، امشي على الإرشادات دي. الخط: استخدم خط واضح ومقروء حسب الإرشادات المطلوبة. وتباعد السطور: طبّق تباعد ثابت في الورقة كلها حسب الشكل المطلوب. والهوامش: استخدم هوامش مناسبة وثابتة حسب اللي تحدده الجامعة أو المؤتمر أو المجلة. والعناوين: استخدم عناوين وعناوين فرعية واضحة وثابتة لتنظيم الورقة. وأرقام الصفحات: حطها في المكان اللي بيحدده نمط التنسيق. والاقتباسات والمراجع: اتبع نمط الاقتباس المطلوب زي APA أو IEEE أو MLA أو Chicago بشكل ثابت في الورقة كلها. والجداول والأشكال: رقّم كل الجداول والأشكال وسمّيها وأشر لها في النص.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Element</th><th>Guideline</th></tr>\n    <tr><td class=\"mono\">Font</td><td class=\"mono\">clear, readable, as required</td></tr>\n    <tr><td class=\"mono\">Line spacing</td><td class=\"mono\">consistent throughout</td></tr>\n    <tr><td class=\"mono\">Margins</td><td class=\"mono\">as specified by the university, conference or journal</td></tr>\n    <tr><td class=\"mono\">Headings</td><td class=\"mono\">clear and consistent headings and subheadings</td></tr>\n    <tr><td class=\"mono\">Page numbers</td><td class=\"mono\">in the position the style specifies</td></tr>\n    <tr><td class=\"mono\">Citations and references</td><td class=\"mono\">one required style, used consistently</td></tr>\n    <tr><td class=\"mono\">Tables and figures</td><td class=\"mono\">numbered, labelled, referred to in the text</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "title",
     "title": "العنوان والملخص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Title and abstract <span class=\"g\">العنوان والملخص</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.7</span>\n  <span class=\"lead\">أربع مكونات للملخص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Your survey paper title should be clear and concise, reflecting the paper&#39;s main topic and purpose. This page should include the name or names of the authors, institutional affiliation or affiliations, date of submission and contact details.</p>\n  </div>\n  <div class=\"ar\">عنوان ورقة المسح لازم يكون واضح وموجز، وبيعكس الموضوع الأساسي والغرض. والصفحة دي لازم تشمل اسم المؤلف أو المؤلفين، والانتماء المؤسسي، وتاريخ التقديم، وبيانات التواصل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A well-structured abstract includes four key components. Background: contextualizes the research problem or question. Objective: states the specific aim of the study, for example this paper investigates. Results: summarizes key findings, including data or statistical outcomes. Conclusion: highlights the significance and implications of the research.</p>\n  </div>\n  <div class=\"ar\">والملخص المنظم كويس فيه أربع مكونات. الخلفية: بتضع مشكلة أو سؤال البحث في سياقه. والهدف: بيحدد الغرض المحدد للدراسة، مثلًا «الورقة دي تبحث في». والنتايج: بتلخص أهم النتايج ومنها البيانات أو النتايج الإحصائية. والخاتمة: بتبرز أهمية البحث وتأثيراته.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Title page</td><td class=\"mono\">author names, institutional affiliation, date of submission, contact details</td></tr>\n    <tr><td class=\"mono\">Abstract Background</td><td class=\"mono\">contextualizes the research problem</td></tr>\n    <tr><td class=\"mono\">Abstract Objective</td><td class=\"mono\">the specific aim: this paper investigates</td></tr>\n    <tr><td class=\"mono\">Abstract Results</td><td class=\"mono\">key findings, data or statistics</td></tr>\n    <tr><td class=\"mono\">Abstract Conclusion</td><td class=\"mono\">significance and implications</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "keywords",
     "title": "الكلمات المفتاحية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Keywords <span class=\"g\">الكلمات المفتاحية</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.8</span>\n  <span class=\"lead\">من ٣ لـ ٥ كلمات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Select terms that reflect the core themes and topics. Keywords aid in literature searches and indexing. Include approximately 3 to 5 keywords that represent the main topics of the paper, and include concepts like background of the study and key concepts.</p>\n  </div>\n  <div class=\"ar\">اختار مصطلحات بتعكس المحاور والمواضيع الأساسية. والكلمات المفتاحية بتساعد في البحث في الأدبيات والفهرسة. وحط حوالي ٣ لـ ٥ كلمات مفتاحية بتمثل مواضيع الورقة الأساسية، ومنها مفاهيم زي خلفية الدراسة والمفاهيم الأساسية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">What</td><td class=\"mono\">terms reflecting the core themes and topics</td></tr>\n    <tr><td class=\"mono\">Why</td><td class=\"mono\">they aid literature searches and indexing</td></tr>\n    <tr><td class=\"mono\">How many</td><td class=\"mono\">approximately 3 to 5</td></tr>\n    <tr><td class=\"mono\">Also include</td><td class=\"mono\">concepts such as background of the study and key concepts</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "intro",
     "title": "المقدمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Introduction <span class=\"g\">المقدمة</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.9</span>\n  <span class=\"lead\">السياق والإضافة والتنظيم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The introduction sets the context, explains the importance of the research, and provides the background information to help the reader understand the topic. It also includes research contributions, which highlight the main contributions of the survey paper and what it adds beyond previous studies, and paper organization, which briefly describes how the remaining sections of the survey paper are organized and what each section covers.</p>\n  </div>\n  <div class=\"ar\">المقدمة بتحدد السياق، وبتشرح أهمية البحث، وبتقدم معلومات الخلفية اللي تساعد القارئ يفهم الموضوع. وفيها كمان إسهامات البحث، وبتبرز أهم إضافات ورقة المسح وشنو اللي بتضيفه فوق الدراسات السابقة، وتنظيم الورقة، وبيوصف بإيجاز إزاي باقي الأقسام منظمة وكل قسم بيغطي إيه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Introduction</td><td class=\"mono\">sets the context, explains importance, gives background</td></tr>\n    <tr><td class=\"mono\">Research contributions</td><td class=\"mono\">what the survey adds beyond previous studies</td></tr>\n    <tr><td class=\"mono\">Paper organization</td><td class=\"mono\">how the remaining sections are organized and what each covers</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "litreview",
     "title": "المراجعة الأدبية والثغرات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Literature review and gaps <span class=\"g\">المراجعة الأدبية والثغرات</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.10</span>\n  <span class=\"lead\">مقارنة وثغرات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The literature review section summarizes and evaluates the strengths and weaknesses of existing studies, and identifies patterns, trends and gaps, establishing a foundation and context for the survey paper. Comparative analysis provides a side-by-side comparison of existing studies using tables or figures to highlight similarities and differences. Research gaps identifies unanswered questions, limitations and areas that have not been sufficiently explored in existing research.</p>\n  </div>\n  <div class=\"ar\">قسم المراجعة الأدبية بيلخص ويقيّم نقاط قوة وضعف الدراسات الموجودة، ويحدد الأنماط والاتجاهات والثغرات، وبيأسس قاعدة وسياق لورقة المسح. والتحليل المقارن بيدي مقارنة جنب لجنب للدراسات الموجودة بالجداول أو الأشكال لإبراز التشابه والاختلاف. والثغرات البحثية بتحدد الأسئلة من غير إجابة والقيود والمجالات اللي ماتغطتش كفاية في الأبحاث الموجودة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Literature review</td><td class=\"mono\">summarizes and evaluates strengths and weaknesses, finds patterns, trends and gaps</td></tr>\n    <tr><td class=\"mono\">Comparative analysis</td><td class=\"mono\">side-by-side comparison with tables or figures</td></tr>\n    <tr><td class=\"mono\">Research gaps</td><td class=\"mono\">unanswered questions, limitations, underexplored areas</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "extra",
     "title": "أقسام إضافية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Additional sections <span class=\"g\">أقسام إضافية</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.11</span>\n  <span class=\"lead\">اختيارية حسب الموضوع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These sections are optional and depend on the topic, scope and specific needs of each survey paper. Methodologies and approaches describes and compares the different methods used in previous studies, highlighting their strengths and weaknesses. Case studies presents real-world examples or specific applications to explain how the discussed techniques are used in practice. Limitations and challenges discusses the main difficulties, limitations and challenges identified in the reviewed studies. Datasets describes the datasets used in previous studies, including their sources, sizes and main characteristics. Evaluation metrics explains the measures used to evaluate and compare the performance of different methods, such as accuracy, precision, recall and F1-score.</p>\n  </div>\n  <div class=\"ar\">الأقسام دي اختيارية وبتعتمد على الموضوع والنطاق والاحتياجات الخاصة لكل ورقة مسح. والمنهجيات والطرق بتبين وتقارن الطرق المختلفة المستخدمة في الدراسات السابقة وبتبرز قوتها وضعفها. ودراسات الحالة بتعرض أمثلة واقعية أو تطبيقات محددة توضح إزاي التقنيات المستخدمة بتتطبق عمليًا. والقيود والتحديات بتناقش أهم الصعوبات والقيود والتحديات اللي اتحددت في الدراسات المراجعة. ومجموعات البيانات بتوصف البيانات المستخدمة في الدراسات السابقة ومنها مصادرها وأحجامها وخصائصها الأساسية. ومقاييس التقييم بتشرح المقاييس المستخدمة لتقييم ومقارنة أداء الطرق المختلفة، زي accuracy و precision و recall و F1-score.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Optional section</th><th>What it covers</th></tr>\n    <tr><td class=\"mono\">Methodologies and approaches</td><td class=\"mono\">compare methods and their strengths and weaknesses</td></tr>\n    <tr><td class=\"mono\">Case studies</td><td class=\"mono\">real-world examples and applications</td></tr>\n    <tr><td class=\"mono\">Limitations and challenges</td><td class=\"mono\">difficulties identified in the reviewed studies</td></tr>\n    <tr><td class=\"mono\">Datasets</td><td class=\"mono\">sources, sizes, main characteristics</td></tr>\n    <tr><td class=\"mono\">Evaluation metrics</td><td class=\"mono\">accuracy, precision, recall, F1-score</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "conclude",
     "title": "الخاتمة والمراجع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Conclusion and references <span class=\"g\">الخاتمة والمراجع</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.12</span>\n  <span class=\"lead\">تلخيص واتجاهات مستقبلية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In the conclusion, summarize the main points and findings, significance and recommendations to wrap up the text and suggest future research directions. The references are a complete list of cited sources in the proper format, crediting original authors and offering further reading resources.</p>\n  </div>\n  <div class=\"ar\">في الخاتمة، لخّص النقاط والنتايج الأساسية والأهمية والتوصيات عشان تقفل النص وتقترح اتجاهات بحث مستقبلية. والمراجع قايمة كاملة بالمصادر المقتبسة بالشكل الصح، بتحفظ حق المؤلفين الأصليين وبتقدم مصادر للقراءة الإضافية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Conclusion</td><td class=\"mono\">main points, findings, significance, recommendations, future directions</td></tr>\n    <tr><td class=\"mono\">References</td><td class=\"mono\">complete list of cited sources, proper format, crediting authors</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "topics",
     "title": "مواضيع وأمثلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Topics and examples <span class=\"g\">مواضيع وأمثلة</span></h2>\n  <span class=\"en2\">English · Lecture 7 · 7.13</span>\n  <span class=\"lead\">أمثلة مواضيع مسح.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slide gives example survey paper topics by area. Artificial intelligence and machine learning: generative AI in education, deep learning for medical image analysis. Healthcare and smart applications: AI in medical diagnosis, machine learning in predictive healthcare. Software engineering: software testing techniques, microservices architecture. Data science and analytics: sentiment analysis using NLP, recommendation systems. Cybersecurity: machine learning for intrusion detection, phishing detection techniques. Internet of Things: IoT in smart homes, security and privacy in IoT. Blockchain technology: blockchain in supply chain, digital identity management. Cloud and edge computing: recent advances in cloud computing, edge computing in IoT systems.</p>\n  </div>\n  <div class=\"ar\">السلايد بتدي أمثلة مواضيع لورقة مسح حسب المجال. الذكاء الاصطناعي وتعلم الآلة: الذكاء التوليدي في التعليم، والتعلم العميق لتحليل الصور الطبية. والرعاية الصحية والتطبيقات الذكية: الذكاء الاصطناعي في التشخيص الطبي، وتعلم الآلة في الرعاية الصحية التنبؤية. وهندسة البرمجيات: تقنيات اختبار البرمجيات، ومعمارية الخدمات المصغرة microservices. وعلوم وتحليلات البيانات: تحليل المشاعر بالمعالجة الطبيعية NLP، وأنظمة التوصية. والأمن السيبراني: تعلم الآلة لكشف التسلل، وتقنيات كشف التصيد. وإنترنت الأشياء: إنترنت الأشياء في البيوت الذكية، والأمن والخصوصية فيه. وتقنية البلوكتشين: البلوكتشين في سلسلة التوريد، وإدارة الهوية الرقمية. والحوسبة السحابية والحافية: التطورات الحديثة في الحوسبة السحابية، والحوسبة الحافية في أنظمة إنترنت الأشياء.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: Lecture 9, Academic Research Writing Part I, in English Technical Writing Part 2, Dr. Yasmin Alsakar.</p>\n  </div>\n  <div class=\"ar\">المصدر: المحاضرة التاسعة Academic Research Writing Part I، الجزء التاني من الكتابة التقنية الإنجليزية، للدكتورة ياسمين السقار.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Area</th><th>Example topics</th></tr>\n    <tr><td class=\"mono\">AI and ML</td><td class=\"mono\">generative AI in education; deep learning for medical image analysis</td></tr>\n    <tr><td class=\"mono\">Healthcare</td><td class=\"mono\">AI in medical diagnosis; ML in predictive healthcare</td></tr>\n    <tr><td class=\"mono\">Software engineering</td><td class=\"mono\">software testing techniques; microservices architecture</td></tr>\n    <tr><td class=\"mono\">Data science</td><td class=\"mono\">sentiment analysis using NLP; recommendation systems</td></tr>\n    <tr><td class=\"mono\">Cybersecurity</td><td class=\"mono\">ML for intrusion detection; phishing detection techniques</td></tr>\n    <tr><td class=\"mono\">IoT</td><td class=\"mono\">IoT in smart homes; security and privacy in IoT</td></tr>\n    <tr><td class=\"mono\">Blockchain</td><td class=\"mono\">blockchain in supply chain; digital identity management</td></tr>\n    <tr><td class=\"mono\">Cloud and edge</td><td class=\"mono\">recent advances in cloud computing; edge computing in IoT systems</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A survey paper, unlike a standard research paper:",
     "qAr": "ورقة المسح، على عكس ورقة البحث العادية:",
     "opts": [
      "generates original data",
      "gathers, classifies and critically evaluates published work",
      "only lists studies",
      "is a thesis"
     ],
     "optsAr": [
      "بتولّد بيانات أصلية",
      "بتجمع وتصنّف وتقيّم نقديًا الأعمال المنشورة",
      "بتعدّد الدراسات بس",
      "رسالة علمية"
     ],
     "a": 1,
     "why": "It offers a snapshot of the current state of knowledge.",
     "whyAr": "بتدي صورة لحالة المعرفة الحالية.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which is a discipline where survey papers are widely assigned?",
     "qAr": "أنهي تخصص بتتطلب فيه أوراق المسح كتير؟",
     "opts": [
      "computer science",
      "poetry",
      "music performance",
      "painting"
     ],
     "optsAr": [
      "علوم الحاسب",
      "الشعر",
      "الأداء الموسيقي",
      "الرسم"
     ],
     "a": 0,
     "why": "Also economics, engineering, marketing, medical sciences, management.",
     "whyAr": "وكمان الاقتصاد والهندسة والتسويق والعلوم الطبية والإدارة.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "The primary goals of a survey paper include:",
     "qAr": "الأهداف الأساسية لورقة المسح منها:",
     "opts": [
      "educate, give insights, present a cohesive narrative",
      "sell a product",
      "collect money",
      "train staff"
     ],
     "optsAr": [
      "تعليم الجمهور وتقديم رؤى وسرد متماسك",
      "بيع منتج",
      "جمع فلوس",
      "تدريب موظفين"
     ],
     "a": 0,
     "why": "Educate the audience, offer detailed insights, present a cohesive narrative.",
     "whyAr": "تعليم الجمهور ورؤى مفصلة وسرد متماسك.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "A literature review is:",
     "qAr": "المراجعة الأدبية هي:",
     "opts": [
      "a complete research paper",
      "a section within a larger paper or thesis",
      "a dataset",
      "a citation style"
     ],
     "optsAr": [
      "ورقة بحث كاملة",
      "قسم جوه ورقة أو رسالة أكبر",
      "مجموعة بيانات",
      "نمط اقتباس"
     ],
     "a": 1,
     "why": "A section that summarizes and discusses previous studies.",
     "whyAr": "قسم بيلخص ويناقش الدراسات السابقة.",
     "sec": "vs"
    },
    {
     "type": "mc",
     "q": "A survey paper is:",
     "qAr": "ورقة المسح هي:",
     "opts": [
      "a section of a thesis",
      "a complete research paper that collects, organizes, summarizes and compares previous studies",
      "an abstract only",
      "a reference list"
     ],
     "optsAr": [
      "قسم من رسالة",
      "ورقة بحث كاملة بتجمع وتنظم وتلخص وتقارن الدراسات السابقة",
      "ملخص بس",
      "قايمة مراجع"
     ],
     "a": 1,
     "why": "A complete paper on a specific topic.",
     "whyAr": "ورقة كاملة عن موضوع محدد.",
     "sec": "vs"
    },
    {
     "type": "mc",
     "q": "If you struggle to choose a topic, the lecture advises picking:",
     "qAr": "لو اتحيرت في اختيار الموضوع، المحاضرة بتنصح تختار:",
     "opts": [
      "the shortest topic",
      "the topic with the most literature",
      "the newest topic",
      "the hardest topic"
     ],
     "optsAr": [
      "أقصر موضوع",
      "الموضوع اللي فيه أدبيات أكتر",
      "أحدث موضوع",
      "أصعب موضوع"
     ],
     "a": 1,
     "why": "That is the secret to a comprehensive paper.",
     "whyAr": "ده السر في ورقة شاملة.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "Defining the scope helps you:",
     "qAr": "تحديد النطاق بيساعدك:",
     "opts": [
      "write faster",
      "establish boundaries and stay focused",
      "avoid references",
      "skip the abstract"
     ],
     "optsAr": [
      "تكتب أسرع",
      "تحدد الحدود وتفضل مركز",
      "تتجنب المراجع",
      "تتخطى الملخص"
     ],
     "a": 1,
     "why": "Focused and well-structured.",
     "whyAr": "مركز ومنظم.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "When collecting research you must rely on:",
     "qAr": "وقت جمع الأبحاث لازم تعتمد على:",
     "opts": [
      "any website",
      "up-to-date discoveries and credible databases",
      "old textbooks only",
      "social media"
     ],
     "optsAr": [
      "أي موقع",
      "اكتشافات حديثة وقواعد بيانات موثوقة",
      "كتب قديمة بس",
      "السوشيال ميديا"
     ],
     "a": 1,
     "why": "Credible database, trustworthy sources in the domain.",
     "whyAr": "قاعدة بيانات موثوقة ومصادر معتبرة في المجال.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "Before settling on a source you must evaluate its:",
     "qAr": "قبل ما تستقر على مصدر لازم تقيّم:",
     "opts": [
      "price",
      "relevance, rigour, validity and contribution",
      "length",
      "font"
     ],
     "optsAr": [
      "سعره",
      "صلته ودقته وصلاحيته وإضافته",
      "طوله",
      "خطه"
     ],
     "a": 1,
     "why": "Four criteria.",
     "whyAr": "أربع معايير.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "The conclusion of a survey paper should:",
     "qAr": "خاتمة ورقة المسح لازم:",
     "opts": [
      "only summarize",
      "summarize key arguments and indicate future research directions",
      "list references",
      "repeat the abstract"
     ],
     "optsAr": [
      "تلخص بس",
      "تلخص الحجج وتشير لاتجاهات بحث مستقبلية",
      "تعدّد المراجع",
      "تكرر الملخص"
     ],
     "a": 1,
     "why": "Future directions matter.",
     "whyAr": "الاتجاهات المستقبلية مهمة.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "Which tool shows how academic papers are connected?",
     "qAr": "أنهي أداة بتوضح إزاي الأوراق مرتبطة؟",
     "opts": [
      "Grammarly",
      "Litmaps",
      "Overleaf",
      "PubMed"
     ],
     "optsAr": [
      "Grammarly",
      "Litmaps",
      "Overleaf",
      "PubMed"
     ],
     "a": 1,
     "why": "Litmaps locates groups of similar research.",
     "whyAr": "Litmaps بتلاقي مجموعات بحث متشابهة.",
     "sec": "tools"
    },
    {
     "type": "mc",
     "q": "Grammarly should not take the place of:",
     "qAr": "Grammarly مش بديل عن:",
     "opts": [
      "peer review",
      "spell check",
      "the abstract",
      "the title"
     ],
     "optsAr": [
      "مراجعة الأقران",
      "تدقيق التهجئة",
      "الملخص",
      "العنوان"
     ],
     "a": 0,
     "why": "It helps with grammar, tone and clarity only.",
     "whyAr": "بيساعد في النحو والنبرة والوضوح بس.",
     "sec": "tools"
    },
    {
     "type": "mc",
     "q": "Purdue OWL is a good place for:",
     "qAr": "Purdue OWL مكان كويس لـ:",
     "opts": [
      "data collection",
      "APA, MLA and Chicago formatting rules",
      "statistics",
      "peer review"
     ],
     "optsAr": [
      "جمع البيانات",
      "قواعد تنسيق APA و MLA و Chicago",
      "الإحصاء",
      "مراجعة الأقران"
     ],
     "a": 1,
     "why": "Formatting rules.",
     "whyAr": "قواعد التنسيق.",
     "sec": "tools"
    },
    {
     "type": "mc",
     "q": "The abstract of a survey paper is about:",
     "qAr": "ملخص ورقة المسح حوالي:",
     "opts": [
      "50 to 100 words",
      "150 to 250 words",
      "500 to 1000 words",
      "one page"
     ],
     "optsAr": [
      "٥٠ لـ ١٠٠ كلمة",
      "١٥٠ لـ ٢٥٠ كلمة",
      "٥٠٠ لـ ١٠٠٠ كلمة",
      "صفحة"
     ],
     "a": 1,
     "why": "150 to 250 words covering scope, methodology and findings.",
     "whyAr": "١٥٠ لـ ٢٥٠ كلمة بتغطي النطاق والمنهجية والنتايج.",
     "sec": "format"
    },
    {
     "type": "mc",
     "q": "Which section organizes reviewed topics into logical categories?",
     "qAr": "أنهي قسم بينظم المواضيع في فئات منطقية؟",
     "opts": [
      "references",
      "background or taxonomy",
      "conclusion",
      "title"
     ],
     "optsAr": [
      "المراجع",
      "الخلفية أو التصنيف",
      "الخاتمة",
      "العنوان"
     ],
     "a": 1,
     "why": "A classification system.",
     "whyAr": "نظام تصنيف.",
     "sec": "format"
    },
    {
     "type": "mc",
     "q": "The literature review body should be written:",
     "qAr": "جسم المراجعة الأدبية لازم يتكتب:",
     "opts": [
      "descriptively",
      "critically rather than descriptively",
      "as a list",
      "as an abstract"
     ],
     "optsAr": [
      "وصفيًا",
      "نقديًا مش وصفيًا",
      "كقايمة",
      "كملخص"
     ],
     "a": 1,
     "why": "Themed, critical analysis.",
     "whyAr": "تحليل موضوعي نقدي.",
     "sec": "format"
    },
    {
     "type": "mc",
     "q": "Research gaps are essential for:",
     "qAr": "الثغرات البحثية أساسية لـ:",
     "opts": [
      "research proposal writing",
      "the title page",
      "the font choice",
      "the margins"
     ],
     "optsAr": [
      "كتابة مقترح البحث",
      "صفحة العنوان",
      "اختيار الخط",
      "الهوامش"
     ],
     "a": 0,
     "why": "They identify unanswered questions.",
     "whyAr": "بتحدد الأسئلة من غير إجابة.",
     "sec": "format"
    },
    {
     "type": "mc",
     "q": "Tables and figures in the paper must be:",
     "qAr": "الجداول والأشكال لازم تكون:",
     "opts": [
      "unnumbered",
      "numbered, labelled and referred to in the text",
      "in the appendix only",
      "in the abstract"
     ],
     "optsAr": [
      "من غير أرقام",
      "مرقمة ومسماة ومشار ليها في النص",
      "في الملحق بس",
      "في الملخص"
     ],
     "a": 1,
     "why": "Number, label and refer to them.",
     "whyAr": "رقّمها وسمّيها وأشر لها.",
     "sec": "structure"
    },
    {
     "type": "mc",
     "q": "The title page should include:",
     "qAr": "صفحة العنوان لازم تشمل:",
     "opts": [
      "author names, affiliation, submission date, contact details",
      "the references",
      "the abstract",
      "the datasets"
     ],
     "optsAr": [
      "أسماء المؤلفين والانتماء وتاريخ التقديم وبيانات التواصل",
      "المراجع",
      "الملخص",
      "مجموعات البيانات"
     ],
     "a": 0,
     "why": "All four items.",
     "whyAr": "الأربع عناصر.",
     "sec": "title"
    },
    {
     "type": "mc",
     "q": "The four components of an abstract are:",
     "qAr": "مكونات الملخص الأربعة:",
     "opts": [
      "background, objective, results, conclusion",
      "title, author, date, contact",
      "font, spacing, margins, headings",
      "table, figure, list, reference"
     ],
     "optsAr": [
      "خلفية، هدف، نتايج، خاتمة",
      "عنوان، مؤلف، تاريخ، تواصل",
      "خط، تباعد، هوامش، عناوين",
      "جدول، شكل، قايمة، مرجع"
     ],
     "a": 0,
     "why": "Background, objective, results, conclusion.",
     "whyAr": "خلفية وهدف ونتايج وخاتمة.",
     "sec": "title"
    },
    {
     "type": "mc",
     "q": "How many keywords are recommended?",
     "qAr": "كام كلمة مفتاحية مستحسن؟",
     "opts": [
      "1 to 2",
      "3 to 5",
      "10 to 15",
      "as many as possible"
     ],
     "optsAr": [
      "١ لـ ٢",
      "٣ لـ ٥",
      "١٠ لـ ١٥",
      "أكبر عدد ممكن"
     ],
     "a": 1,
     "why": "Approximately 3 to 5.",
     "whyAr": "حوالي ٣ لـ ٥.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "Keywords mainly help with:",
     "qAr": "الكلمات المفتاحية بتساعد أساسًا في:",
     "opts": [
      "literature searches and indexing",
      "formatting",
      "the conclusion",
      "page numbers"
     ],
     "optsAr": [
      "البحث في الأدبيات والفهرسة",
      "التنسيق",
      "الخاتمة",
      "أرقام الصفحات"
     ],
     "a": 0,
     "why": "Searches and indexing.",
     "whyAr": "البحث والفهرسة.",
     "sec": "keywords"
    },
    {
     "type": "mc",
     "q": "The introduction includes research contributions and:",
     "qAr": "المقدمة فيها إسهامات البحث و:",
     "opts": [
      "paper organization",
      "the reference list",
      "the datasets",
      "the appendix"
     ],
     "optsAr": [
      "تنظيم الورقة",
      "قايمة المراجع",
      "مجموعات البيانات",
      "الملحق"
     ],
     "a": 0,
     "why": "Paper organization describes the remaining sections.",
     "whyAr": "تنظيم الورقة بيوصف باقي الأقسام.",
     "sec": "intro"
    },
    {
     "type": "mc",
     "q": "Comparative analysis uses:",
     "qAr": "التحليل المقارن بيستخدم:",
     "opts": [
      "tables or figures",
      "footnotes only",
      "audio",
      "code"
     ],
     "optsAr": [
      "جداول أو أشكال",
      "حواشي بس",
      "صوت",
      "كود"
     ],
     "a": 0,
     "why": "Side-by-side comparison with tables or figures.",
     "whyAr": "مقارنة جنب لجنب بالجداول أو الأشكال.",
     "sec": "litreview"
    },
    {
     "type": "mc",
     "q": "Which is an optional section?",
     "qAr": "أنهي قسم اختياري؟",
     "opts": [
      "Abstract",
      "Datasets",
      "References",
      "Title"
     ],
     "optsAr": [
      "الملخص",
      "مجموعات البيانات",
      "المراجع",
      "العنوان"
     ],
     "a": 1,
     "why": "Optional sections depend on the topic and scope.",
     "whyAr": "الأقسام الاختيارية بتعتمد على الموضوع والنطاق.",
     "sec": "extra"
    },
    {
     "type": "mc",
     "q": "Evaluation metrics mentioned include:",
     "qAr": "مقاييس التقييم المذكورة منها:",
     "opts": [
      "accuracy, precision, recall, F1-score",
      "font, margin, spacing",
      "title, abstract, keywords",
      "APA, MLA, IEEE"
     ],
     "optsAr": [
      "accuracy و precision و recall و F1-score",
      "خط وهامش وتباعد",
      "عنوان وملخص وكلمات مفتاحية",
      "APA و MLA و IEEE"
     ],
     "a": 0,
     "why": "Four metrics.",
     "whyAr": "أربع مقاييس.",
     "sec": "extra"
    },
    {
     "type": "mc",
     "q": "References must be formatted in:",
     "qAr": "المراجع لازم تتنسق بـ:",
     "opts": [
      "one style used consistently, such as APA, Harvard, IEEE, MLA or Chicago",
      "any mix of styles",
      "no particular style",
      "the author&#39;s choice per entry"
     ],
     "optsAr": [
      "نمط واحد ثابت زي APA أو Harvard أو IEEE أو MLA أو Chicago",
      "خليط من الأنماط",
      "من غير نمط",
      "اختيار المؤلف لكل مدخل"
     ],
     "a": 0,
     "why": "Consistency is the point.",
     "whyAr": "الثبات هو المهم.",
     "sec": "conclude"
    },
    {
     "type": "mc",
     "q": "Which is an example survey topic in cybersecurity?",
     "qAr": "أنهي مثال لموضوع مسح في الأمن السيبراني؟",
     "opts": [
      "phishing detection techniques",
      "IoT in smart homes",
      "blockchain in supply chain",
      "sentiment analysis"
     ],
     "optsAr": [
      "تقنيات كشف التصيد",
      "إنترنت الأشياء في البيوت الذكية",
      "البلوكتشين في سلسلة التوريد",
      "تحليل المشاعر"
     ],
     "a": 0,
     "why": "And ML for intrusion detection.",
     "whyAr": "وكمان تعلم الآلة لكشف التسلل.",
     "sec": "topics"
    }
   ]
  },
  {
   "n": 8,
   "id": "l8",
   "title": "الكتابة البحثية الأكاديمية ٢",
   "en": "Academic Research Writing II",
   "kicker": "English · Lecture 8",
   "h1": "هيكل ورقة المسح والتأليف والاقتباس واستخدام الذكاء الاصطناعي",
   "sub": "هيكل ورقة المسح في ست خطوات، والتأليف والمؤلف المشارك والمراسل، والأسماء والانتماءات والرموز، والفقرات الأكاديمية، والمقارنة والتركيب، والمفردات وأدوات الربط، وإعادة الصياغة والتلخيص، والاقتباس والمراجع، واستخدام الذكاء الاصطناعي بضوابطه.",
   "sections": [
    {
     "id": "structure",
     "title": "هيكلة ورقة المسح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Structuring a survey paper <span class=\"g\">هيكلة ورقة المسح</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.1</span>\n  <span class=\"lead\">ست خطوات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A survey paper does more than list studies: it organizes and critically reviews knowledge about a topic. The structure has six steps. Title and abstract present the topic, scope, approach and main findings. Introduction explains the topic, its importance, objectives and scope. Review method or scope describes databases, keywords, selection criteria and time period when relevant. Thematic review groups studies by themes, methods, datasets or research questions. Discussion compares findings and identifies trends, limitations and research gaps. Conclusion and future work summarize insights and suggest promising directions.</p>\n  </div>\n  <div class=\"ar\">ورقة المسح بتعمل أكتر من إنها تعدّد الدراسات: هي بتنظم وتراجع المعرفة عن موضوع بشكل نقدي. والهيكل فيه ست خطوات. العنوان والملخص بيعرضوا الموضوع والنطاق والمنهج وأهم النتايج. والمقدمة بتشرح الموضوع وأهميته وأهدافه ونطاقه. وطريقة المراجعة أو النطاق بتوصف قواعد البيانات والكلمات المفتاحية ومعايير الاختيار والفترة الزمنية لما يكون مناسب. والمراجعة الموضوعية بتجمّع الدراسات حسب المحاور أو الطرق أو مجموعات البيانات أو الأسئلة البحثية. والمناقشة بتقارن النتايج وتحدد الاتجاهات والقيود والثغرات البحثية. والخاتمة والعمل المستقبلي بتلخص الرؤى وتقترح اتجاهات واعدة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>What it does</th></tr>\n    <tr><td class=\"mono\">1 Title and abstract</td><td class=\"mono\">topic, scope, approach, main findings</td></tr>\n    <tr><td class=\"mono\">2 Introduction</td><td class=\"mono\">the topic, its importance, objectives and scope</td></tr>\n    <tr><td class=\"mono\">3 Review method / scope</td><td class=\"mono\">databases, keywords, selection criteria, time period</td></tr>\n    <tr><td class=\"mono\">4 Thematic review</td><td class=\"mono\">group studies by themes, methods, datasets or research questions</td></tr>\n    <tr><td class=\"mono\">5 Discussion</td><td class=\"mono\">compare findings, identify trends, limitations and research gaps</td></tr>\n    <tr><td class=\"mono\">6 Conclusion and future work</td><td class=\"mono\">summarize insights, suggest promising directions</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "authorship",
     "title": "التأليف",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Authorship <span class=\"g\">التأليف</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.2</span>\n  <span class=\"lead\">حق ومسؤولية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Authorship gives credit and implies accountability for published work, so there are academic, social and financial implications. It is very important to make sure people who have contributed to a paper are given credit as authors, and also that people who are recognized as authors understand their responsibility and accountability for what is being published.</p>\n  </div>\n  <div class=\"ar\">التأليف بيدي حق وبيضمّن مسؤولية عن العمل المنشور، فله آثار أكاديمية واجتماعية ومالية. ومهم جدًا تتأكد إن اللي ساهموا في الورقة خدوا حقهم كمؤلفين، وإن اللي بيتحسبوا مؤلفين فاهمين مسؤوليتهم ومحاسبتهم عن اللي بيتنشر.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Why it matters</td><td class=\"mono\">credit and accountability, with academic, social and financial implications</td></tr>\n    <tr><td class=\"mono\">Contributors</td><td class=\"mono\">must be given credit as authors</td></tr>\n    <tr><td class=\"mono\">Recognized authors</td><td class=\"mono\">must understand their responsibility for what is published</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "coauthor",
     "title": "المؤلف المشارك والمراسل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Co-author and corresponding author <span class=\"g\">المؤلف المشارك والمراسل</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.3</span>\n  <span class=\"lead\">مين بيكلم المجلة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A co-author is any person who has made a significant contribution to a journal article; co-authors also share responsibility and accountability for the results of the published research. One author is selected to be the corresponding author when a paper has multiple authors. The corresponding author handles all communication with the journal regarding the article, signs the publishing agreement on behalf of all authors, ensures that all authors&#39; contact details are correct, confirms the correct order of authors&#39; names, and ensures that all authors&#39; affiliations are accurate and consistent in the manuscript and submission system. The corresponding author also takes responsibility for applicable Article Processing Charges, and the corresponding author&#39;s affiliation determines eligibility for publication fee waivers and Open Access agreements.</p>\n  </div>\n  <div class=\"ar\">المؤلف المشارك هو أي شخص عمل مساهمة كبيرة في مقالة في مجلة، والمؤلفين المشاركين بيتشاركوا المسؤولية والمحاسبة عن نتايج البحث المنشور. ولما الورقة يبقى لها أكتر من مؤلف بيتختار واحد يكون المؤلف المراسل. والمراسل بيتولى كل التواصل مع المجلة بخصوص المقالة، وبيوقع اتفاقية النشر باسم كل المؤلفين، وبيتأكد إن بيانات التواصل لكل المؤلفين صح، وبيأكد الترتيب الصح لأسماء المؤلفين، وبيتأكد إن انتماءات كل المؤلفين دقيقة ومتسقة في المخطوطة ونظام التقديم. والمراسل كمان بيتحمل رسوم معالجة المقالة APC، وانتماؤه هو اللي بيحدد الأهلية لإعفاءات الرسوم واتفاقيات الوصول المفتوح.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Role</th><th>Duty</th></tr>\n    <tr><td class=\"mono\">Co-author</td><td class=\"mono\">significant contribution; shares responsibility and accountability for the results</td></tr>\n    <tr><td class=\"mono\">Corresponding author</td><td class=\"mono\">one author selected when there are multiple authors</td></tr>\n    <tr><td class=\"mono\">Communication</td><td class=\"mono\">handles all contact with the journal</td></tr>\n    <tr><td class=\"mono\">Agreement</td><td class=\"mono\">signs the publishing agreement for all authors</td></tr>\n    <tr><td class=\"mono\">Contact details</td><td class=\"mono\">ensures every author&#39;s details are correct</td></tr>\n    <tr><td class=\"mono\">Name order</td><td class=\"mono\">confirms the correct order of authors</td></tr>\n    <tr><td class=\"mono\">Affiliations</td><td class=\"mono\">accurate and consistent in manuscript and submission system</td></tr>\n    <tr><td class=\"mono\">APCs</td><td class=\"mono\">takes responsibility for applicable Article Processing Charges</td></tr>\n    <tr><td class=\"mono\">Waivers</td><td class=\"mono\">the corresponding author&#39;s affiliation determines eligibility for fee waivers and Open Access agreements</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "names",
     "title": "الأسماء والانتماءات والرموز",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Names, affiliations and symbols <span class=\"g\">الأسماء والانتماءات والرموز</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.4</span>\n  <span class=\"lead\">النجمة للمراسل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The example shows how authors&#39; names, affiliations, the corresponding author symbol and contact email are presented: Author Name1, Author Name2 and Author Name1,2 with an asterisk, then affiliation 1, affiliation 2, a note that the asterisk marks the author to whom any correspondence should be addressed, and the e-mail author@institution.com.</p>\n  </div>\n  <div class=\"ar\">المثال بيوضح إزاي بتتعرض أسماء المؤلفين والانتماءات ورمز المؤلف المراسل وإيميل التواصل: Author Name1 و Author Name2 و Author Name1,2 وعليهم نجمة، وبعدها الانتماء ١ والانتماء ٢، وملاحظة إن النجمة بتحدد المؤلف اللي أي مراسلة تتوجه له، والإيميل author@institution.com.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The symbols used next to authors&#39; names: the asterisk means corresponding author; the dagger means equal contribution in some journals; the number 123 marks author affiliations; and the hash sign means special note or equal contribution depending on the journal.</p>\n  </div>\n  <div class=\"ar\">والرموز اللي بتتحط جنب أسماء المؤلفين: النجمة معناها المؤلف المراسل؛ والرمز † معناه مساهمة متساوية في بعض المجلات؛ والأرقام ١٢٣ بتحدد انتماءات المؤلفين؛ وعلامة # معناها ملاحظة خاصة أو مساهمة متساوية حسب المجلة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Symbol</th><th>Meaning</th></tr>\n    <tr><td class=\"mono\">*</td><td class=\"mono\">Corresponding Author</td></tr>\n    <tr><td class=\"mono\">†</td><td class=\"mono\">Equal Contribution (in some journals)</td></tr>\n    <tr><td class=\"mono\">123</td><td class=\"mono\">Author Affiliations</td></tr>\n    <tr><td class=\"mono\">#</td><td class=\"mono\">Special Note / Equal Contribution (depending on journal)</td></tr>\n    <tr><td class=\"mono\">E-mail</td><td class=\"mono\">the contact address for correspondence</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "paragraphs",
     "title": "الفقرات الأكاديمية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Academic paragraphs <span class=\"g\">الفقرات الأكاديمية</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.5</span>\n  <span class=\"lead\">جملة موضوعية ودليل وشرح وربط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A strong academic paragraph usually develops one main idea, and it has four parts. The topic sentence states the paragraph&#39;s central point. Supporting evidence uses findings, examples or results from relevant studies. Explanation or analysis explains what the evidence means and why it matters. The linking sentence connects the paragraph to the next idea or section.</p>\n  </div>\n  <div class=\"ar\">الفقرة الأكاديمية القوية عادةً بتطوّر فكرة واحدة أساسية، وفيها أربع أجزاء. الجملة الموضوعية بتحدد النقطة الأساسية للفقرة. والأدلة الداعمة بتستخدم نتايج أو أمثلة أو نتايج من دراسات مرتبطة. والشرح أو التحليل بيوضح معنى الدليل وليه مهم. وجملة الربط بتربط الفقرة بالفكرة أو القسم اللي بعدها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The model paragraph reads: Recent studies have explored deep learning for plant disease detection. CNN-based models can learn discriminative visual features from leaf images. However, their performance may decrease when images contain complex backgrounds. This limitation has encouraged researchers to investigate attention mechanisms and transformer-based models. Notice the order: a topic sentence, evidence, a limitation, and a linking sentence that opens the next idea.</p>\n  </div>\n  <div class=\"ar\">والفقرة النموذجية بتقول: دراسات حديثة استكشفت التعلم العميق لكشف أمراض النباتات. والموديلات القايمة على CNN بتتعلم خصائص بصرية مميزة من صور الورق. لكن أداءها ممكن يقل لما الصور تحتوي خلفيات معقدة. والقيود دي شجعت الباحثين يستكشفوا آليات الانتباه والموديلات القايمة على transformers. ولاحظ الترتيب: جملة موضوعية، ودليل، وقيود، وجملة ربط بتفتح الفكرة اللي بعدها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Part</th><th>What it does</th></tr>\n    <tr><td class=\"mono\">Topic sentence</td><td class=\"mono\">states the paragraph&#39;s central point</td></tr>\n    <tr><td class=\"mono\">Supporting evidence</td><td class=\"mono\">findings, examples or results from relevant studies</td></tr>\n    <tr><td class=\"mono\">Explanation / analysis</td><td class=\"mono\">what the evidence means and why it matters</td></tr>\n    <tr><td class=\"mono\">Linking sentence</td><td class=\"mono\">connects the paragraph to the next idea or section</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "synthesis",
     "title": "المقارنة والتركيب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Comparing and synthesizing <span class=\"g\">المقارنة والتركيب</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.6</span>\n  <span class=\"lead\">متوصفش كل ورقة لوحدها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Do not describe each paper separately; bring studies together around a shared question or theme. The description approach is limited: Study A used a CNN, Study B used a transformer, Study C used a hybrid model. Synthesis is stronger: CNNs are widely used for visual feature learning, whereas transformers can model long-range relationships, and hybrid approaches attempt to combine both strengths.</p>\n  </div>\n  <div class=\"ar\">ماتوصفش كل ورقة لوحدها، لكن جمّع الدراسات حول سؤال أو محور مشترك. الوصف طريقة محدودة: دراسة A استخدمت CNN، ودراسة B استخدمت transformer، ودراسة C استخدمت موديل هجين. أما التركيب فأقوى: الـ CNN مستخدمة على نطاق واسع لتعلم الخصائص البصرية، بينما الـ transformer بيقدر يمثل العلاقات بعيدة المدى، والطرق الهجينة بتحاول تجمع قوة الاتنين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Compare studies using these dimensions: research objective and problem; methods, models and datasets; evaluation metrics and reported results; strengths and limitations; similarities and conflicting findings; and unresolved questions and research gaps. Useful verbs are compared, outperformed, adopted, reported, demonstrated, addressed and overlooked.</p>\n  </div>\n  <div class=\"ar\">وقارن الدراسات بالمعايير دي: هدف البحث ومشكلته؛ والطرق والموديلات ومجموعات البيانات؛ ومقاييس التقييم والنتايج المعلنة؛ ونقاط القوة والقيود؛ والتشابه والنتايج المتعارضة؛ والأسئلة اللي لسه من غير حل والثغرات البحثية. وأفعال مفيدة: compared و outperformed و adopted و reported و demonstrated و addressed و overlooked.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Limited</td><td class=\"mono\">Study A used a CNN. Study B used a transformer. Study C used a hybrid model.</td></tr>\n    <tr><td class=\"mono\">Stronger</td><td class=\"mono\">CNNs are widely used for visual feature learning, whereas transformers model long-range relationships; hybrid approaches combine both strengths.</td></tr>\n    <tr><td class=\"mono\">Dimension 1</td><td class=\"mono\">research objective and problem</td></tr>\n    <tr><td class=\"mono\">Dimension 2</td><td class=\"mono\">methods, models and datasets</td></tr>\n    <tr><td class=\"mono\">Dimension 3</td><td class=\"mono\">evaluation metrics and reported results</td></tr>\n    <tr><td class=\"mono\">Dimension 4</td><td class=\"mono\">strengths and limitations</td></tr>\n    <tr><td class=\"mono\">Dimension 5</td><td class=\"mono\">similarities and conflicting findings</td></tr>\n    <tr><td class=\"mono\">Dimension 6</td><td class=\"mono\">unresolved questions and research gaps</td></tr>\n    <tr><td class=\"mono\">Useful verbs</td><td class=\"mono\">compared, outperformed, adopted, reported, demonstrated, addressed, overlooked</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "vocab",
     "title": "المفردات وأدوات الربط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Academic vocabulary and linking words <span class=\"g\">المفردات وأدوات الربط</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.7</span>\n  <span class=\"lead\">إضافة ومقابلة ونتيجة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To add information use furthermore, moreover, in addition, similarly and also. To contrast ideas use however, in contrast, whereas, nevertheless and on the other hand. To show cause or result use therefore, consequently, thus, as a result and hence.</p>\n  </div>\n  <div class=\"ar\">لإضافة معلومة استخدم furthermore و moreover و in addition و similarly و also. ولمقابلة الأفكار استخدم however و in contrast و whereas و nevertheless و on the other hand. ولإظهار السبب أو النتيجة استخدم therefore و consequently و thus و as a result و hence.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Academic vocabulary to use: investigate, examine, evaluate, demonstrate, indicate, suggest, reveal, contribute, limitation and implication.</p>\n  </div>\n  <div class=\"ar\">والمفردات الأكاديمية: investigate و examine و evaluate و demonstrate و indicate و suggest و reveal و contribute و limitation و implication.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Function</th><th>Words</th></tr>\n    <tr><td class=\"mono\">To add information</td><td class=\"mono\">furthermore, moreover, in addition, similarly, also</td></tr>\n    <tr><td class=\"mono\">To contrast ideas</td><td class=\"mono\">however, in contrast, whereas, nevertheless, on the other hand</td></tr>\n    <tr><td class=\"mono\">To show cause or result</td><td class=\"mono\">therefore, consequently, thus, as a result, hence</td></tr>\n    <tr><td class=\"mono\">Academic vocabulary</td><td class=\"mono\">investigate, examine, evaluate, demonstrate, indicate, suggest, reveal, contribute, limitation, implication</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "paraphrase",
     "title": "إعادة الصياغة والتلخيص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Paraphrasing and summarizing <span class=\"g\">إعادة الصياغة والتلخيص</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.8</span>\n  <span class=\"lead\">غيّر التركيب واذكر المصدر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Paraphrasing means restating a specific idea using your own sentence structure and wording while preserving its original meaning. Summarizing means presenting only the main points of a longer source in a shorter form. The original idea is: the model achieved high accuracy but required substantial computational resources. The paraphrase is: the model was highly accurate, although it demanded considerable computing power. The summary is: the study reported a trade-off between accuracy and computational cost.</p>\n  </div>\n  <div class=\"ar\">إعادة الصياغة معناها تعيد قول فكرة محددة بتركيب جملة وكلمات بتاعتك مع الحفاظ على المعنى الأصلي. والتلخيص معناه تعرض النقاط الأساسية بس من مصدر أطول في شكل أقصر. والفكرة الأصلية: الموديل حقق دقة عالية لكن احتاج موارد حسابية كبيرة. وإعادة الصياغة: الموديل كان دقيق جدًا رغم إنه طلب قدرة حوسبة كبيرة. والتلخيص: الدراسة أعلنت مقايضة بين الدقة والتكلفة الحسابية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Important: changing a few words is not enough. Always cite the source, even when you paraphrase or summarize.</p>\n  </div>\n  <div class=\"ar\">مهم: تغيير كام كلمة مش كفاية. واذكر المصدر دايمًا، حتى لما تعيد الصياغة أو تلخص.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Paraphrasing</td><td class=\"mono\">restate a specific idea in your own structure and wording, keeping the meaning</td></tr>\n    <tr><td class=\"mono\">Summarizing</td><td class=\"mono\">present only the main points of a longer source, shorter</td></tr>\n    <tr><td class=\"mono\">Original</td><td class=\"mono\">the model achieved high accuracy but required substantial computational resources</td></tr>\n    <tr><td class=\"mono\">Paraphrase</td><td class=\"mono\">the model was highly accurate, although it demanded considerable computing power</td></tr>\n    <tr><td class=\"mono\">Summary</td><td class=\"mono\">the study reported a trade-off between accuracy and computational cost</td></tr>\n    <tr><td class=\"mono\">Rule</td><td class=\"mono\">changing a few words is not enough; always cite the source</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "citation",
     "title": "الاقتباس والمراجع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Citation and referencing <span class=\"g\">الاقتباس والمراجع</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.9</span>\n  <span class=\"lead\">مصدر لكل فكرة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Citations show where ideas, evidence, figures and methods came from. Place an in-text citation close to the borrowed idea, for example in APA style (Ahmed et al., 2024). The reference list provides complete publication details so readers can locate each cited source. The example reference in APA style is: Ahmed, M., Ali, S., and Hassan, R. (2024). Deep learning for plant disease recognition. Journal of Intelligent Systems, 12(2), 100-112, with a DOI link. Use one referencing style consistently, for example APA, IEEE or the journal&#39;s required style, and verify every citation and reference.</p>\n  </div>\n  <div class=\"ar\">الاقتباسات بتوضح مصادر الأفكار والأدلة والأشكال والطرق. وحط الاقتباس داخل النص قريب من الفكرة المنقولة، مثلًا بنمط APA: (Ahmed et al., 2024). وقايمة المراجع بتدي تفاصيل النشر الكاملة عشان القراء يلاقوا كل مصدر. والمثال بنمط APA: Ahmed, M., Ali, S., and Hassan, R. (2024). Deep learning for plant disease recognition. Journal of Intelligent Systems, 12(2), 100-112، مع رابط DOI. واستخدم نمط مراجع واحد بشكل ثابت، زي APA أو IEEE أو نمط المجلة المطلوب، وراجع كل اقتباس ومرجع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">In-text citation</td><td class=\"mono\">placed close to the borrowed idea, for example (Ahmed et al., 2024)</td></tr>\n    <tr><td class=\"mono\">Reference list</td><td class=\"mono\">complete publication details so readers can locate the source</td></tr>\n    <tr><td class=\"mono\">APA example</td><td class=\"mono\">Ahmed, M., Ali, S., & Hassan, R. (2024). Deep learning for plant disease recognition. Journal of Intelligent Systems, 12(2), 100-112</td></tr>\n    <tr><td class=\"mono\">Consistency</td><td class=\"mono\">one style: APA, IEEE or the journal&#39;s required style</td></tr>\n    <tr><td class=\"mono\">Verify</td><td class=\"mono\">every citation and reference</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "ai",
     "title": "استخدام الذكاء الاصطناعي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>AI use in writing <span class=\"g\">استخدام الذكاء الاصطناعي</span></h2>\n  <span class=\"en2\">English · Lecture 8 · 8.10</span>\n  <span class=\"lead\">يساعد مش يحل محلك.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI can support you in brainstorming keywords, improving grammar, clarifying complex sentences and organizing an outline. AI must not replace you: do not submit unverified AI-generated claims, fabricated references, or text you cannot explain.</p>\n  </div>\n  <div class=\"ar\">الذكاء الاصطناعي يقدر يساعدك في عصف الكلمات المفتاحية، وتحسين النحو، وتوضيح الجمل المعقدة، وتنظيم المخطط. لكنه ممنوع يحل محلك: ماتقدّمش ادعاءات مولّدة بالذكاء الاصطناعي من غير تحقق، ولا مراجع ملفقة، ولا نص مش قادر تشرحه.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The good practice checklist: verify every fact, quotation, citation and reference against the original source; do not upload confidential, unpublished or sensitive research data to unapproved tools; follow your university&#39;s and target journal&#39;s AI-use and disclosure policies; and take responsibility for the final text, originality, accuracy and authorship. Remember: AI may assist the writing process, but the researcher remains accountable.</p>\n  </div>\n  <div class=\"ar\">وقايمة الممارسة الكويسة: راجع كل حقيقة واقتباس واستشهاد ومرجع ضد المصدر الأصلي؛ وماترفعش بيانات بحث سرية أو غير منشورة أو حساسة على أدوات غير معتمدة؛ واتبع سياسات استخدام الذكاء الاصطناعي والإفصاح في جامعتك والمجلة المستهدفة؛ وتحمّل مسؤولية النص النهائي والأصالة والدقة والتأليف. وافتكر: الذكاء الاصطناعي ممكن يساعد في عملية الكتابة، لكن الباحث هو اللي بيفضل مسؤول.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">AI can</td><td class=\"mono\">brainstorm keywords, improve grammar, clarify sentences, organize an outline</td></tr>\n    <tr><td class=\"mono\">AI must not</td><td class=\"mono\">produce unverified claims, fabricated references, or text you cannot explain</td></tr>\n    <tr><td class=\"mono\">Verify</td><td class=\"mono\">every fact, quotation, citation and reference against the original</td></tr>\n    <tr><td class=\"mono\">Data</td><td class=\"mono\">no confidential, unpublished or sensitive data on unapproved tools</td></tr>\n    <tr><td class=\"mono\">Policies</td><td class=\"mono\">follow your university&#39;s and the target journal&#39;s AI-use and disclosure rules</td></tr>\n    <tr><td class=\"mono\">Responsibility</td><td class=\"mono\">the researcher stays accountable for the final text, originality, accuracy and authorship</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: Lecture 10, Academic Research Writing Part II, in English Technical Writing Part 2, Dr. Yasmin Alsakar.</p>\n  </div>\n  <div class=\"ar\">المصدر: المحاضرة العاشرة Academic Research Writing Part II، الجزء التاني من الكتابة التقنية الإنجليزية، للدكتورة ياسمين السقار.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A survey paper organizes and:",
     "qAr": "ورقة المسح بتنظم و:",
     "opts": [
      "critically reviews knowledge about a topic",
      "lists studies without comment",
      "sells research",
      "copies abstracts"
     ],
     "optsAr": [
      "بتراجع المعرفة عن موضوع بشكل نقدي",
      "بتعدّد الدراسات من غير تعليق",
      "بتبيع أبحاث",
      "بتنقل الملخصات"
     ],
     "a": 0,
     "why": "It does more than list studies.",
     "whyAr": "بتعمل أكتر من تعداد الدراسات.",
     "sec": "structure"
    },
    {
     "type": "mc",
     "q": "The review method section describes:",
     "qAr": "قسم طريقة المراجعة بيوصف:",
     "opts": [
      "databases, keywords, selection criteria and time period",
      "the author&#39;s biography",
      "the font",
      "the appendix"
     ],
     "optsAr": [
      "قواعد البيانات والكلمات المفتاحية ومعايير الاختيار والفترة الزمنية",
      "سيرة المؤلف",
      "الخط",
      "الملحق"
     ],
     "a": 0,
     "why": "When relevant.",
     "whyAr": "لما يكون مناسب.",
     "sec": "structure"
    },
    {
     "type": "mc",
     "q": "The thematic review groups studies by:",
     "qAr": "المراجعة الموضوعية بتجمّع الدراسات حسب:",
     "opts": [
      "themes, methods, datasets or research questions",
      "alphabetical order",
      "country of the author",
      "publication cost"
     ],
     "optsAr": [
      "المحاور أو الطرق أو مجموعات البيانات أو الأسئلة البحثية",
      "الترتيب الأبجدي",
      "بلد المؤلف",
      "تكلفة النشر"
     ],
     "a": 0,
     "why": "Grouping is the point.",
     "whyAr": "التجميع هو الهدف.",
     "sec": "structure"
    },
    {
     "type": "mc",
     "q": "Authorship implies:",
     "qAr": "التأليف بيضمّن:",
     "opts": [
      "credit and accountability",
      "only money",
      "only fame",
      "nothing"
     ],
     "optsAr": [
      "حق ومسؤولية",
      "فلوس بس",
      "شهرة بس",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "With academic, social and financial implications.",
     "whyAr": "مع آثار أكاديمية واجتماعية ومالية.",
     "sec": "authorship"
    },
    {
     "type": "mc",
     "q": "A co-author is someone who:",
     "qAr": "المؤلف المشارك هو اللي:",
     "opts": [
      "made a significant contribution and shares responsibility",
      "typed the paper",
      "paid the fee",
      "attended the conference"
     ],
     "optsAr": [
      "عمل مساهمة كبيرة وبيتشارك المسؤولية",
      "كتب الورقة على الكيبورد",
      "دفع الرسوم",
      "حضر المؤتمر"
     ],
     "a": 0,
     "why": "Significant contribution, shared accountability.",
     "whyAr": "مساهمة كبيرة ومسؤولية مشتركة.",
     "sec": "coauthor"
    },
    {
     "type": "mc",
     "q": "The corresponding author:",
     "qAr": "المؤلف المراسل:",
     "opts": [
      "handles all communication with the journal",
      "writes alone",
      "reviews other papers",
      "designs the figures"
     ],
     "optsAr": [
      "بيتولى كل التواصل مع المجلة",
      "بيكتب لوحده",
      "بيراجع أوراق تانية",
      "بيصمم الأشكال"
     ],
     "a": 0,
     "why": "And signs the publishing agreement for all authors.",
     "whyAr": "وبيوقع اتفاقية النشر باسم كل المؤلفين.",
     "sec": "coauthor"
    },
    {
     "type": "mc",
     "q": "Who takes responsibility for Article Processing Charges?",
     "qAr": "مين بيتحمل رسوم معالجة المقالة؟",
     "opts": [
      "the corresponding author",
      "the reader",
      "the journal editor",
      "the university library"
     ],
     "optsAr": [
      "المؤلف المراسل",
      "القارئ",
      "محرر المجلة",
      "مكتبة الجامعة"
     ],
     "a": 0,
     "why": "APCs are the corresponding author&#39;s responsibility.",
     "whyAr": "الرسوم مسؤولية المؤلف المراسل.",
     "sec": "coauthor"
    },
    {
     "type": "mc",
     "q": "The asterisk next to an author&#39;s name means:",
     "qAr": "النجمة جنب اسم المؤلف معناها:",
     "opts": [
      "corresponding author",
      "equal contribution",
      "affiliation",
      "special note"
     ],
     "optsAr": [
      "المؤلف المراسل",
      "مساهمة متساوية",
      "الانتماء",
      "ملاحظة خاصة"
     ],
     "a": 0,
     "why": "Corresponding Author.",
     "whyAr": "المؤلف المراسل.",
     "sec": "names"
    },
    {
     "type": "mc",
     "q": "The symbol 123 next to names marks:",
     "qAr": "الرمز ١٢٣ جنب الأسماء بيحدد:",
     "opts": [
      "author affiliations",
      "equal contribution",
      "the corresponding author",
      "the email"
     ],
     "optsAr": [
      "انتماءات المؤلفين",
      "مساهمة متساوية",
      "المؤلف المراسل",
      "الإيميل"
     ],
     "a": 0,
     "why": "Author Affiliations.",
     "whyAr": "انتماءات المؤلفين.",
     "sec": "names"
    },
    {
     "type": "mc",
     "q": "A strong academic paragraph develops:",
     "qAr": "الفقرة الأكاديمية القوية بتطوّر:",
     "opts": [
      "one main idea",
      "many ideas",
      "only a citation",
      "only a definition"
     ],
     "optsAr": [
      "فكرة أساسية واحدة",
      "أفكار كتير",
      "اقتباس بس",
      "تعريف بس"
     ],
     "a": 0,
     "why": "One main idea, in four parts.",
     "whyAr": "فكرة واحدة، في أربع أجزاء.",
     "sec": "paragraphs"
    },
    {
     "type": "mc",
     "q": "The topic sentence:",
     "qAr": "الجملة الموضوعية:",
     "opts": [
      "states the paragraph&#39;s central point",
      "gives the reference",
      "ends the paragraph",
      "lists the datasets"
     ],
     "optsAr": [
      "بتحدد النقطة الأساسية للفقرة",
      "بتدي المرجع",
      "بتنهي الفقرة",
      "بتعدّد البيانات"
     ],
     "a": 0,
     "why": "It opens with the central point.",
     "whyAr": "بتبدأ بالنقطة الأساسية.",
     "sec": "paragraphs"
    },
    {
     "type": "mc",
     "q": "The linking sentence:",
     "qAr": "جملة الربط:",
     "opts": [
      "connects the paragraph to the next idea",
      "adds a citation",
      "repeats the topic",
      "gives the method"
     ],
     "optsAr": [
      "بتربط الفقرة بالفكرة اللي بعدها",
      "بتضيف اقتباس",
      "بتكرر الموضوع",
      "بتدي الطريقة"
     ],
     "a": 0,
     "why": "It links to the next idea or section.",
     "whyAr": "بتربط بالفكرة أو القسم اللي بعده.",
     "sec": "paragraphs"
    },
    {
     "type": "mc",
     "q": "Synthesis means:",
     "qAr": "التركيب معناه:",
     "opts": [
      "describing each paper separately",
      "bringing studies together around a shared question or theme",
      "listing references",
      "copying abstracts"
     ],
     "optsAr": [
      "وصف كل ورقة لوحدها",
      "جمع الدراسات حول سؤال أو محور مشترك",
      "تعداد المراجع",
      "نقل الملخصات"
     ],
     "a": 1,
     "why": "Not one paper at a time.",
     "whyAr": "مش ورقة ورقة.",
     "sec": "synthesis"
    },
    {
     "type": "mc",
     "q": "Which is a dimension for comparing studies?",
     "qAr": "أنهي معيار لمقارنة الدراسات؟",
     "opts": [
      "evaluation metrics and reported results",
      "the author&#39;s age",
      "the journal&#39;s color",
      "the font size"
     ],
     "optsAr": [
      "مقاييس التقييم والنتايج المعلنة",
      "سن المؤلف",
      "لون المجلة",
      "حجم الخط"
     ],
     "a": 0,
     "why": "Also objectives, methods, strengths, gaps.",
     "whyAr": "وكمان الأهداف والطرق والقوة والثغرات.",
     "sec": "synthesis"
    },
    {
     "type": "mc",
     "q": "Which verb means a study did better than another?",
     "qAr": "أنهي فعل معناه دراسة تفوقت على تانية؟",
     "opts": [
      "outperformed",
      "adopted",
      "overlooked",
      "reported"
     ],
     "optsAr": [
      "outperformed",
      "adopted",
      "overlooked",
      "reported"
     ],
     "a": 0,
     "why": "Outperformed.",
     "whyAr": "outperformed.",
     "sec": "synthesis"
    },
    {
     "type": "mc",
     "q": "Which word shows cause or result?",
     "qAr": "أنهي كلمة بتوضح سبب أو نتيجة؟",
     "opts": [
      "whereas",
      "therefore",
      "moreover",
      "similarly"
     ],
     "optsAr": [
      "whereas",
      "therefore",
      "moreover",
      "similarly"
     ],
     "a": 1,
     "why": "Therefore, consequently, thus, as a result, hence.",
     "whyAr": "therefore و consequently و thus و as a result و hence.",
     "sec": "vocab"
    },
    {
     "type": "mc",
     "q": "Which word contrasts ideas?",
     "qAr": "أنهي كلمة بتقابل الأفكار؟",
     "opts": [
      "furthermore",
      "however",
      "thus",
      "in addition"
     ],
     "optsAr": [
      "furthermore",
      "however",
      "thus",
      "in addition"
     ],
     "a": 1,
     "why": "However, in contrast, whereas, nevertheless.",
     "whyAr": "however و in contrast و whereas و nevertheless.",
     "sec": "vocab"
    },
    {
     "type": "mc",
     "q": "Paraphrasing means:",
     "qAr": "إعادة الصياغة معناها:",
     "opts": [
      "restating an idea in your own structure and wording while keeping the meaning",
      "copying the sentence",
      "shortening the whole source",
      "changing a few words"
     ],
     "optsAr": [
      "إعادة قول الفكرة بتركيبك وكلماتك مع الحفاظ على المعنى",
      "نقل الجملة",
      "تقصير المصدر كله",
      "تغيير كام كلمة"
     ],
     "a": 0,
     "why": "Changing a few words is not enough.",
     "whyAr": "تغيير كام كلمة مش كفاية.",
     "sec": "paraphrase"
    },
    {
     "type": "mc",
     "q": "Summarizing means:",
     "qAr": "التلخيص معناه:",
     "opts": [
      "presenting only the main points of a longer source, shorter",
      "rewriting every sentence",
      "quoting the whole text",
      "adding your opinion"
     ],
     "optsAr": [
      "عرض النقاط الأساسية بس من مصدر أطول، بشكل أقصر",
      "إعادة كتابة كل جملة",
      "اقتباس النص كله",
      "إضافة رأيك"
     ],
     "a": 0,
     "why": "Main points, shorter form.",
     "whyAr": "النقاط الأساسية، شكل أقصر.",
     "sec": "paraphrase"
    },
    {
     "type": "mc",
     "q": "When you paraphrase or summarize you must:",
     "qAr": "لما تعيد الصياغة أو تلخص لازم:",
     "opts": [
      "cite the source",
      "skip the reference",
      "ask the author",
      "change the meaning"
     ],
     "optsAr": [
      "تذكر المصدر",
      "تتخطى المرجع",
      "تسأل المؤلف",
      "تغيّر المعنى"
     ],
     "a": 0,
     "why": "Always cite the source.",
     "whyAr": "اذكر المصدر دايمًا.",
     "sec": "paraphrase"
    },
    {
     "type": "mc",
     "q": "An in-text citation in APA style looks like:",
     "qAr": "الاقتباس داخل النص بنمط APA شكله:",
     "opts": [
      "(Ahmed et al., 2024)",
      "Ahmed 2024 only in the title",
      "[1]",
      "no citation"
     ],
     "optsAr": [
      "(Ahmed et al., 2024)",
      "أحمد ٢٠٢٤ في العنوان بس",
      "[1]",
      "من غير اقتباس"
     ],
     "a": 0,
     "why": "Placed close to the borrowed idea.",
     "whyAr": "بيتحط قريب من الفكرة المنقولة.",
     "sec": "citation"
    },
    {
     "type": "mc",
     "q": "Citations should be placed:",
     "qAr": "الاقتباسات بتتحط:",
     "opts": [
      "close to the borrowed idea",
      "at the end of the document only",
      "in the abstract",
      "in the title"
     ],
     "optsAr": [
      "قريب من الفكرة المنقولة",
      "في آخر المستند بس",
      "في الملخص",
      "في العنوان"
     ],
     "a": 0,
     "why": "Close to the idea.",
     "whyAr": "قريب من الفكرة.",
     "sec": "citation"
    },
    {
     "type": "mc",
     "q": "You should use:",
     "qAr": "لازم تستخدم:",
     "opts": [
      "one referencing style consistently",
      "several styles mixed",
      "no style",
      "a different style per page"
     ],
     "optsAr": [
      "نمط مراجع واحد بشكل ثابت",
      "أنماط مختلطة",
      "من غير نمط",
      "نمط مختلف لكل صفحة"
     ],
     "a": 0,
     "why": "APA, IEEE or the journal&#39;s required style.",
     "whyAr": "APA أو IEEE أو نمط المجلة.",
     "sec": "citation"
    },
    {
     "type": "mc",
     "q": "AI may help with:",
     "qAr": "الذكاء الاصطناعي ممكن يساعد في:",
     "opts": [
      "brainstorming keywords, grammar, clarity, outlines",
      "fabricating references",
      "unverified claims",
      "submitting text you cannot explain"
     ],
     "optsAr": [
      "عصف الكلمات المفتاحية والنحو والوضوح والمخططات",
      "تلفيق المراجع",
      "ادعاءات من غير تحقق",
      "تقديم نص مش قادر تشرحه"
     ],
     "a": 0,
     "why": "Support, not replacement.",
     "whyAr": "مساعدة، مش بديل.",
     "sec": "ai"
    },
    {
     "type": "mc",
     "q": "According to the checklist you must not:",
     "qAr": "حسب القايمة ممنوع:",
     "opts": [
      "upload confidential or sensitive data to unapproved tools",
      "verify citations",
      "follow policies",
      "take responsibility"
     ],
     "optsAr": [
      "ترفع بيانات سرية أو حساسة على أدوات غير معتمدة",
      "تراجع الاقتباسات",
      "تتبع السياسات",
      "تتحمل المسؤولية"
     ],
     "a": 0,
     "why": "And you must verify every fact and citation.",
     "whyAr": "ولازم تراجع كل حقيقة واقتباس.",
     "sec": "ai"
    }
   ]
  },
  {
   "n": 9,
   "id": "l9",
   "title": "الاستخدام الأخلاقي للذكاء الاصطناعي",
   "en": "Ethical AI Use in Academic Writing",
   "kicker": "English · Lecture 9",
   "h1": "الذكاء الاصطناعي في الكتابة الأكاديمية: الفوايد والمخاطر والمبادئ",
   "sub": "الذكاء الاصطناعي في التعليم، والكتابة بمساعدته وأدواتها، ودوره في مراحل الكتابة، والدعم اللغوي لغير الناطقين، ودعم ما قبل الكتابة، والتغذية الراجعة الفورية، وسهولة الوصول، والتحديات الأخلاقية الستة، والانتحال والاعتماد الزايد والمحتوى الملفق والتأليف والخصوصية وعدم التكافؤ، وخمسة مبادئ للاستخدام الأخلاقي، وأسئلة المراجعة.",
   "sections": [
    {
     "id": "intro",
     "title": "المقدمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Introduction <span class=\"g\">المقدمة</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.1</span>\n  <span class=\"lead\">الذكاء الاصطناعي بقى جزء من التعليم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Artificial Intelligence has become an integral component of contemporary education, particularly within fields related to computer science and information technology. Modern students increasingly rely on AI-powered tools for a wide range of academic activities, including writing assistance, code generation, summarization of complex materials, explanation of technical concepts and language translation. These tools have reshaped how students interact with knowledge and manage academic tasks.</p>\n  </div>\n  <div class=\"ar\">الذكاء الاصطناعي بقى جزء أساسي من التعليم المعاصر، خصوصًا في المجالات المرتبطة بعلوم الحاسب وتكنولوجيا المعلومات. والطلبة دلوقتي بيعتمدوا أكتر على أدوات مدعومة بالذكاء الاصطناعي في أنشطة أكاديمية كتير، منها مساعدة الكتابة، وتوليد الكود، وتلخيص المواد المعقدة، وشرح المفاهيم التقنية، والترجمة. والأدوات دي غيّرت شكل تعامل الطلبة مع المعرفة وإدارتهم للمهام الأكاديمية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In the context of academic writing, AI applications provide valuable support in grammar checking, idea generation, language refinement, content summarization and adherence to academic writing conventions. For many students, especially those studying in a second language, AI serves as a bridge between technical understanding and effective written communication. Despite these advantages, the rapid expansion of AI use raises critical ethical questions: educators and institutions increasingly ask whether it is acceptable to submit AI-generated content as original work, how originality can be preserved, and whether heavy reliance on AI may weaken critical thinking skills.</p>\n  </div>\n  <div class=\"ar\">وفي سياق الكتابة الأكاديمية، تطبيقات الذكاء الاصطناعي بتقدم دعم مهم في تدقيق النحو، وتوليد الأفكار، وتحسين اللغة، وتلخيص المحتوى، والالتزام بأعراف الكتابة الأكاديمية. ولطلبة كتير، خصوصًا اللي بيدرسوا بلغة تانية، الذكاء الاصطناعي بيمثل جسر بين الفهم التقني والتواصل المكتوب الفعال. ورغم الفوايد دي، التوسع السريع في الاستخدام بيثير أسئلة أخلاقية حرجة: هل يجوز تقديم محتوى مولّد بالذكاء الاصطناعي كعمل أصلي، وإزاي تتحفظ الأصالة، وهل الاعتماد الكبير عليه ممكن يضعف مهارات التفكير النقدي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">AI in education</td><td class=\"mono\">an integral component, especially in computer science and IT</td></tr>\n    <tr><td class=\"mono\">Academic uses</td><td class=\"mono\">writing assistance, code generation, summarization, explanation, translation</td></tr>\n    <tr><td class=\"mono\">Writing support</td><td class=\"mono\">grammar checking, idea generation, language refinement, summarization, academic conventions</td></tr>\n    <tr><td class=\"mono\">For second-language students</td><td class=\"mono\">a bridge between technical understanding and written communication</td></tr>\n    <tr><td class=\"mono\">The questions raised</td><td class=\"mono\">submitting AI content as original, preserving originality, weakening critical thinking</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "what",
     "title": "الكتابة بمساعدة الذكاء الاصطناعي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What AI-assisted writing is <span class=\"g\">الكتابة بمساعدة الذكاء الاصطناعي</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.2</span>\n  <span class=\"lead\">مساعد مش مؤلف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI-assisted academic writing refers to the use of software systems or machine learning models to support the process of creating, revising or improving written academic content. These systems are typically built using Natural Language Processing techniques, which enable machines to understand, generate and refine human language. Rather than functioning as independent authors, AI tools are designed to assist students during different stages of the writing process: they can help clarify complex texts, improve sentence structure, enhance vocabulary and increase overall coherence. When used properly, AI tools act as intelligent writing aids that complement human thinking rather than replace it.</p>\n  </div>\n  <div class=\"ar\">الكتابة الأكاديمية بمساعدة الذكاء الاصطناعي معناها استخدام أنظمة برمجية أو موديلات تعلم آلة لدعم عملية إنشاء أو تعديل أو تحسين محتوى أكاديمي مكتوب. والأنظمة دي عادةً مبنية بتقنيات معالجة اللغة الطبيعية NLP، اللي بتمكّن الآلة تفهم وتولّد وتحسّن اللغة البشرية. وأدوات الذكاء الاصطناعي مش مؤلفين مستقلين، لكنها مصممة تساعد الطلبة في مراحل مختلفة من الكتابة: توضّح نصوص معقدة، وتحسّن تركيب الجملة، وتثري المفردات، وتزود التماسك. ولو استخدمت صح فهي أدوات كتابة ذكية بتكمل التفكير البشري مش تحل محله.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Students commonly use a variety of AI-based tools: chatbots such as ChatGPT, Claude and Gemini provide explanations and brainstorming assistance; grammar and style tools like Grammarly and word processors help refine language accuracy; paraphrasing tools such as QuillBot assist with rewording text; summarization tools help condense long academic articles; referencing tools like Zotero and Mendeley support citation management; and translation tools such as Google Translate and DeepL facilitate multilingual academic communication. Through these tools AI assists students in understanding complex material, organizing arguments, strengthening academic tone, correcting grammatical issues and reducing anxiety associated with large writing tasks. However, the effectiveness and ethical acceptability of these tools depend entirely on how they are used.</p>\n  </div>\n  <div class=\"ar\">والطلبة عادةً بيستخدموا تشكيلة أدوات: الشات بوتس زي ChatGPT و Claude و Gemini بتقدم شروح ومساعدة في العصف الذهني؛ وأدوات النحو والأسلوب زي Grammarly ومعالجات النصوص بتحسّن دقة اللغة؛ وأدوات إعادة الصياغة زي QuillBot بتساعد في إعادة صياغة النص؛ وأدوات التلخيص بتساعد في اختصار المقالات الطويلة؛ وأدوات المراجع زي Zotero و Mendeley بتدعم إدارة الاقتباسات؛ وأدوات الترجمة زي Google Translate و DeepL بتسهّل التواصل الأكاديمي متعدد اللغات. وبالأدوات دي الذكاء الاصطناعي بيساعد الطلبة يفهموا مواد معقدة وينظموا الحجج ويقوّوا النبرة الأكاديمية ويصححوا أخطاء النحو ويقللوا القلق المرتبط بمهام الكتابة الكبيرة. لكن فاعلية الأدوات دي وقبولها الأخلاقي بيعتمدوا بالكامل على طريقة استخدامها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Definition</td><td class=\"mono\">software or ML models supporting creating, revising or improving academic text</td></tr>\n    <tr><td class=\"mono\">Built on</td><td class=\"mono\">Natural Language Processing</td></tr>\n    <tr><td class=\"mono\">Role</td><td class=\"mono\">assist, not act as independent authors</td></tr>\n    <tr><td class=\"mono\">Chatbots</td><td class=\"mono\">ChatGPT, Claude, Gemini</td></tr>\n    <tr><td class=\"mono\">Grammar and style</td><td class=\"mono\">Grammarly, word processors</td></tr>\n    <tr><td class=\"mono\">Paraphrasing</td><td class=\"mono\">QuillBot</td></tr>\n    <tr><td class=\"mono\">Referencing</td><td class=\"mono\">Zotero, Mendeley</td></tr>\n    <tr><td class=\"mono\">Translation</td><td class=\"mono\">Google Translate, DeepL</td></tr>\n    <tr><td class=\"mono\">What decides acceptability</td><td class=\"mono\">how the tools are used</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "role",
     "title": "دور الذكاء الاصطناعي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The role of AI <span class=\"g\">دور الذكاء الاصطناعي</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.3</span>\n  <span class=\"lead\">مساعد ثانوي دايمًا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI tools play a supportive role across multiple stages of academic writing. During the early phases, AI can help students break down complex assignments into manageable steps, generate outlines and explore possible arguments or perspectives. This reduces cognitive load and provides a structured starting point, especially for students facing writer&#39;s block. During drafting and revision, AI contributes by improving clarity, correcting grammatical inconsistencies and enhancing coherence. It also helps students identify awkward phrasing or overly informal language, replacing it with more suitable academic expressions. Importantly, AI tools can offer immediate feedback, allowing students to revise iteratively rather than waiting for delayed instructor responses.</p>\n  </div>\n  <div class=\"ar\">أدوات الذكاء الاصطناعي بتلعب دور مساعد في مراحل كتير من الكتابة الأكاديمية. في المراحل المبكرة، بتساعد الطلبة يقسّموا المهام المعقدة لخطوات قابلة للتنفيذ، ويولّدوا مخططات، ويستكشفوا حجج أو وجهات نظر محتملة. وده بيقلل الحمل الذهني وبيوفر نقطة بداية منظمة، خصوصًا للطلبة اللي بيتعرضوا لانسداد الكتابة. وأثناء الصياغة والمراجعة، بيساهم في تحسين الوضوح وتصحيح التناقضات النحوية وزيادة التماسك، ويساعد في اكتشاف الصياغات الركيكة أو اللغة غير الرسمية واستبدالها بتعبيرات أكاديمية أنسب. والأهم إنه بيقدم تغذية راجعة فورية، فالطالب يراجع على مراحل بدل ما يستنى رد المدرّس المتأخر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>However, while AI can significantly improve the quality of written expression, it must not take over the intellectual responsibility of idea generation, analysis or interpretation. Academic writing fundamentally evaluates a student&#39;s understanding and reasoning, not just linguistic accuracy. Therefore, AI&#39;s role must always remain secondary to human authorship. The lecture also frames the benefits that will be detailed next: linguistic support, enhancement of pre-writing activities, instant feedback, and increased accessibility and inclusivity, each addressing a specific challenge students face in higher education.</p>\n  </div>\n  <div class=\"ar\">لكن رغم إن الذكاء الاصطناعي بيحسّن جودة التعبير المكتوب بشكل كبير، ممنوع ياخد المسؤولية الفكرية لتوليد الأفكار أو التحليل أو التفسير. فالكتابة الأكاديمية في الأساس بتقيّم فهم الطالب واستدلاله، مش بس دقة اللغة. وعشان كده دور الذكاء الاصطناعي لازم يفضل دايمًا ثانوي بالنسبة للتأليف البشري. والمحاضرة بتحدد الفوايد اللي هتتفصل بعد كده: الدعم اللغوي، وتحسين مراحل ما قبل الكتابة، والتغذية الراجعة الفورية، وزيادة سهولة الوصول والشمول، وكل واحدة بترد على تحدي معين بيواجه الطلبة في التعليم العالي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Early phases</td><td class=\"mono\">break down assignments, generate outlines, explore arguments</td></tr>\n    <tr><td class=\"mono\">Drafting and revision</td><td class=\"mono\">clarity, grammar, coherence, academic phrasing</td></tr>\n    <tr><td class=\"mono\">Feedback</td><td class=\"mono\">immediate, so revision is iterative</td></tr>\n    <tr><td class=\"mono\">Must not take over</td><td class=\"mono\">idea generation, analysis, interpretation</td></tr>\n    <tr><td class=\"mono\">What is evaluated</td><td class=\"mono\">understanding and reasoning, not only linguistic accuracy</td></tr>\n    <tr><td class=\"mono\">AI&#39;s role</td><td class=\"mono\">always secondary to human authorship</td></tr>\n    <tr><td class=\"mono\">Four benefits</td><td class=\"mono\">linguistic support, pre-writing, instant feedback, accessibility</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "language",
     "title": "الدعم اللغوي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Language support <span class=\"g\">الدعم اللغوي</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.4</span>\n  <span class=\"lead\">لغير الناطقين بالإنجليزي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One of the most significant advantages of AI-assisted academic writing is its support for students who are non-native speakers of English. Academic writing requires a high level of language accuracy, formality and clarity, which can be challenging for students writing in a second language. AI tools help reduce this barrier by allowing students to express their ideas more accurately and professionally. They assist non-native speakers by correcting grammatical errors and verb tense mistakes, improving sentence structure and coherence, replacing informal expressions with academic language, and suggesting appropriate academic vocabulary.</p>\n  </div>\n  <div class=\"ar\">من أهم مزايا الكتابة بمساعدة الذكاء الاصطناعي دعمه للطلبة اللي الإنجليزي مش لغتهم الأم. فالكتابة الأكاديمية بتطلب مستوى عالي من دقة اللغة والرسمية والوضوح، وده ممكن يكون صعب على اللي بيكتبوا بلغة تانية. وأدوات الذكاء الاصطناعي بتقلل الحاجز ده بإنها تخلي الطلبة يعبّروا عن أفكارهم بدقة واحترافية أكتر، وبتساعدهم بتصحيح أخطاء النحو وأزمنة الأفعال، وتحسين تركيب الجملة والتماسك، واستبدال التعبيرات غير الرسمية بلغة أكاديمية، واقتراح مفردات أكاديمية مناسبة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>For example, an AI tool may transform a poorly structured sentence such as The results is not good because experiment was wrong into The results are inconclusive because the experiment was not conducted properly. Through such corrections students not only improve their submissions but also learn correct academic language patterns over time.</p>\n  </div>\n  <div class=\"ar\">مثلًا، أداة ذكاء اصطناعي ممكن تحوّل جملة سيئة التركيب زي The results is not good because experiment was wrong لـ The results are inconclusive because the experiment was not conducted properly. وبتصحيحات زي دي الطلبة مش بس بيحسّنوا تسليماتهم، لكن بيتعلموا أنماط اللغة الأكاديمية الصح مع الوقت.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Who benefits most</td><td class=\"mono\">non-native English speakers</td></tr>\n    <tr><td class=\"mono\">Why</td><td class=\"mono\">academic writing needs accuracy, formality and clarity</td></tr>\n    <tr><td class=\"mono\">Fix 1</td><td class=\"mono\">grammatical errors and verb tense</td></tr>\n    <tr><td class=\"mono\">Fix 2</td><td class=\"mono\">sentence structure and coherence</td></tr>\n    <tr><td class=\"mono\">Fix 3</td><td class=\"mono\">informal expressions become academic language</td></tr>\n    <tr><td class=\"mono\">Fix 4</td><td class=\"mono\">suggesting academic vocabulary</td></tr>\n    <tr><td class=\"mono\">Example</td><td class=\"mono\">The results is not good because experiment was wrong becomes The results are inconclusive because the experiment was not conducted properly</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "prewriting",
     "title": "دعم ما قبل الكتابة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Pre-writing support <span class=\"g\">دعم ما قبل الكتابة</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.5</span>\n  <span class=\"lead\">من الفكرة للمخطط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI is especially beneficial during the early stages of academic writing, where many students struggle to begin. The pre-writing phase requires organizing ideas, identifying key arguments and developing a clear writing structure. AI tools provide guidance that helps students overcome uncertainty and cognitive overload at this critical stage. During pre-writing, AI can support students by brainstorming ideas related to the topic, assisting with concept mapping, helping formulate thesis statements, and generating structured outlines. By offering these forms of support, AI reduces the mental effort required to start writing and allows students to concentrate more on analytical thinking and content development rather than struggling with organization alone.</p>\n  </div>\n  <div class=\"ar\">الذكاء الاصطناعي مفيد بشكل خاص في المراحل المبكرة من الكتابة الأكاديمية، حيث كتير من الطلبة بيلاقوا صعوبة في البداية. فمرحلة ما قبل الكتابة بتطلب تنظيم الأفكار وتحديد الحجج الأساسية وتطوير هيكل كتابة واضح، والأدوات بتقدم إرشاد بيساعد الطلبة يتغلبوا على عدم اليقين والحمل الذهني الزايد في المرحلة الحرجة دي. وفيها بيساعد في عصف الأفكار المتعلقة بالموضوع، والمساعدة في رسم خرائط المفاهيم، والمساعدة في صياغة جملة الأطروحة thesis، وتوليد مخططات منظمة. وبهذا الدعم بيقل المجهود الذهني المطلوب لبدء الكتابة، والطلبة بيركزوا أكتر على التفكير التحليلي وتطوير المحتوى بدل ما يعانوا من التنظيم لوحده.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">The problem</td><td class=\"mono\">many students struggle to begin; pre-writing needs ideas, arguments and structure</td></tr>\n    <tr><td class=\"mono\">Brainstorming</td><td class=\"mono\">ideas related to the topic</td></tr>\n    <tr><td class=\"mono\">Concept mapping</td><td class=\"mono\">organizing concepts visually</td></tr>\n    <tr><td class=\"mono\">Thesis statements</td><td class=\"mono\">help formulating them</td></tr>\n    <tr><td class=\"mono\">Outlines</td><td class=\"mono\">generating structured outlines</td></tr>\n    <tr><td class=\"mono\">Result</td><td class=\"mono\">less mental effort to start, more focus on analysis and content</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "feedback",
     "title": "التغذية الراجعة الفورية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Instant feedback <span class=\"g\">التغذية الراجعة الفورية</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.6</span>\n  <span class=\"lead\">مراجعة على مراحل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Another major benefit of AI in academic writing is the availability of instant feedback. Unlike traditional academic feedback, which may take days or weeks, AI tools respond immediately to student input. This enables continuous revision and encourages students to improve their writing through multiple iterations. AI-based feedback commonly focuses on clarity and logical flow, sentence coherence, academic tone, structural organization, and grammar and punctuation. This immediate interaction promotes active learning and allows students to recognize and correct mistakes in real time, reinforcing better writing habits.</p>\n  </div>\n  <div class=\"ar\">من الفوايد الكبيرة كمان توفر التغذية الراجعة الفورية. وعلى عكس التغذية الراجعة الأكاديمية التقليدية اللي ممكن تاخد أيام أو أسابيع، أدوات الذكاء الاصطناعي بترد فورًا على مدخلات الطالب، وده بيمكّن المراجعة المستمرة وبيشجع الطالب يحسّن كتابته على مراحل متعددة. والتغذية الراجعة دي عادةً بتركز على الوضوح والتسلسل المنطقي، وتماسك الجمل، والنبرة الأكاديمية، والتنظيم الهيكلي، والنحو والترقيم. والتفاعل الفوري ده بيعزز التعلم النشط وبيخلي الطلبة يكتشفوا أخطاءهم ويصححوها في الوقت الحقيقي، وده بيرسّخ عادات كتابة أحسن.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Traditional feedback</td><td class=\"mono\">may take days or weeks</td></tr>\n    <tr><td class=\"mono\">AI feedback</td><td class=\"mono\">immediate, enabling continuous revision</td></tr>\n    <tr><td class=\"mono\">Focus 1</td><td class=\"mono\">clarity and logical flow</td></tr>\n    <tr><td class=\"mono\">Focus 2</td><td class=\"mono\">sentence coherence</td></tr>\n    <tr><td class=\"mono\">Focus 3</td><td class=\"mono\">academic tone</td></tr>\n    <tr><td class=\"mono\">Focus 4</td><td class=\"mono\">structural organization</td></tr>\n    <tr><td class=\"mono\">Focus 5</td><td class=\"mono\">grammar and punctuation</td></tr>\n    <tr><td class=\"mono\">Result</td><td class=\"mono\">active learning, mistakes corrected in real time</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "access",
     "title": "سهولة الوصول والشمول",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Accessibility and inclusivity <span class=\"g\">سهولة الوصول والشمول</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.7</span>\n  <span class=\"lead\">دعم غير حاكم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI also plays an important role in enhancing accessibility and inclusivity within higher education. Certain students face additional challenges in academic writing due to learning difficulties, anxiety or limited educational resources, and AI tools help reduce these barriers by providing personalized and non-judgmental support. AI is particularly helpful for students who have learning disabilities such as dyslexia, experience writing anxiety, come from underprepared academic backgrounds, or require additional writing scaffolding. By offering structured guidance and adaptive feedback, AI helps create a more equitable academic environment where students can focus on understanding content rather than struggling solely with language mechanics.</p>\n  </div>\n  <div class=\"ar\">الذكاء الاصطناعي بيلعب دور مهم كمان في تحسين سهولة الوصول والشمول في التعليم العالي. فبعض الطلبة بيواجهوا تحديات إضافية في الكتابة الأكاديمية بسبب صعوبات التعلم أو القلق أو محدودية الموارد التعليمية، والأدوات دي بتقلل الحواجز دي بتقديم دعم شخصي وغير حاكم. وهو مفيد بشكل خاص للطلبة اللي عندهم صعوبات تعلم زي الديسلكسيا، أو بيعانوا من قلق الكتابة، أو جايين من خلفيات أكاديمية غير مجهزة كفاية، أو محتاجين دعم إضافي في الكتابة. وبتقديم إرشاد منظم وتغذية راجعة متكيفة، بيساعد في خلق بيئة أكاديمية أكتر إنصافًا يقدر فيها الطالب يركز على فهم المحتوى بدل ما يعاني من ميكانيكا اللغة لوحدها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Who needs support</td><td class=\"mono\">learning difficulties, anxiety, limited resources</td></tr>\n    <tr><td class=\"mono\">What AI provides</td><td class=\"mono\">personalized and non-judgmental support</td></tr>\n    <tr><td class=\"mono\">Dyslexia</td><td class=\"mono\">structured guidance helps</td></tr>\n    <tr><td class=\"mono\">Writing anxiety</td><td class=\"mono\">adaptive feedback lowers the barrier</td></tr>\n    <tr><td class=\"mono\">Underprepared backgrounds</td><td class=\"mono\">scaffolding</td></tr>\n    <tr><td class=\"mono\">Result</td><td class=\"mono\">a more equitable academic environment</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "challenges",
     "title": "التحديات الأخلاقية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Ethical challenges <span class=\"g\">التحديات الأخلاقية</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.8</span>\n  <span class=\"lead\">ست مشاكل أساسية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Although AI provides valuable support for academic writing, its use also introduces a range of ethical challenges and academic risks. These concerns arise primarily when AI tools are used without proper understanding, verification or responsibility. As AI becomes more capable of generating human-like text, the boundary between assistance and substitution becomes increasingly blurred, making ethical awareness essential. The ethical challenges associated with AI-assisted academic writing are multifaceted and include issues related to plagiarism and originality, overdependence on technology, misinformation, authorship ambiguity, privacy, and unequal access. Each of these challenges poses a direct threat to academic integrity if left unaddressed.</p>\n  </div>\n  <div class=\"ar\">رغم إن الذكاء الاصطناعي بيقدم دعم مهم للكتابة الأكاديمية، استخدامه بيجيب كمان مجموعة تحديات أخلاقية ومخاطر أكاديمية. والمشاكل دي بتظهر أساسًا لما الأدوات تتستخدم من غير فهم سليم أو تحقق أو مسؤولية. وكل ما الذكاء الاصطناعي يبقى أقدر على توليد نص شبيه بكلام البشر، الحد بين المساعدة والاستبدال بيبقى أكتر ضبابية، فبيبقى الوعي الأخلاقي ضروري. والتحديات الأخلاقية متعددة الأوجه وبتشمل قضايا تتعلق بالانتحال والأصالة، والاعتماد الزايد على التقنية، والمعلومات المضللة، وغموض التأليف، والخصوصية، وعدم تكافؤ الوصول. وكل تحدي من دول بيمثل تهديد مباشر للنزاهة الأكاديمية لو ماتعالجش.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Challenge</th><th>The risk</th></tr>\n    <tr><td class=\"mono\">1 Plagiarism and originality</td><td class=\"mono\">AI-generated or heavily paraphrased text</td></tr>\n    <tr><td class=\"mono\">2 Overdependence</td><td class=\"mono\">losing critical thinking and reading skills</td></tr>\n    <tr><td class=\"mono\">3 Misinformation</td><td class=\"mono\">inaccurate or fabricated content</td></tr>\n    <tr><td class=\"mono\">4 Authorship ambiguity</td><td class=\"mono\">who really wrote it</td></tr>\n    <tr><td class=\"mono\">5 Privacy</td><td class=\"mono\">data stored or reused for training</td></tr>\n    <tr><td class=\"mono\">6 Unequal access</td><td class=\"mono\">some students have better tools</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "plagiarism",
     "title": "الانتحال والأصالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Plagiarism and originality <span class=\"g\">الانتحال والأصالة</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.9</span>\n  <span class=\"lead\">حتى لو إنت اللي كتبت الأمر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>One of the most critical ethical issues related to AI use in academic writing is plagiarism. When AI tools generate or heavily paraphrase text, determining authorship becomes problematic. If a student submits AI-generated content as their own work, the principle of originality is violated, even if the student prompted the AI. Common forms of AI-related plagiarism include submitting fully AI-generated assignments, paraphrasing AI-produced text without understanding or citation, using AI to rewrite large passages from online sources, and including AI-generated references or facts that have not been verified. AI-generated content does not represent the student&#39;s independent intellectual effort, so submitting it as original work is considered a serious breach of academic integrity.</p>\n  </div>\n  <div class=\"ar\">من أخطر القضايا الأخلاقية المرتبطة باستخدام الذكاء الاصطناعي في الكتابة الأكاديمية الانتحال. فلما الأدوات تولّد نص أو تعيد صياغته بشكل كبير، تحديد المؤلف بيبقى مشكلة. ولو الطالب قدّم محتوى مولّد بالذكاء الاصطناعي كإنه عمله، فمبدأ الأصالة بينتهك، حتى لو هو اللي كتب الأمر للذكاء الاصطناعي. وأشكال الانتحال المرتبط بيه: تقديم واجبات مولّدة بالكامل، وإعادة صياغة نص منتجه الذكاء الاصطناعي من غير فهم أو اقتباس، واستخدامه لإعادة كتابة مقاطع كبيرة من مصادر على الإنترنت، وإدراج مراجع أو حقائق مولّدة من غير تحقق. والمحتوى المولّد مش بيمثل مجهود الطالب الفكري المستقل، فتقدميه كعمل أصلي يعتبر خرق خطير للنزاهة الأكاديمية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">The problem</td><td class=\"mono\">authorship becomes unclear with generated or heavily paraphrased text</td></tr>\n    <tr><td class=\"mono\">Rule</td><td class=\"mono\">submitting AI content as your own violates originality, even if you prompted it</td></tr>\n    <tr><td class=\"mono\">Form 1</td><td class=\"mono\">fully AI-generated assignments</td></tr>\n    <tr><td class=\"mono\">Form 2</td><td class=\"mono\">paraphrasing AI text without understanding or citation</td></tr>\n    <tr><td class=\"mono\">Form 3</td><td class=\"mono\">rewriting large passages from online sources</td></tr>\n    <tr><td class=\"mono\">Form 4</td><td class=\"mono\">unverified AI-generated references or facts</td></tr>\n    <tr><td class=\"mono\">Verdict</td><td class=\"mono\">a serious breach of academic integrity</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "overdep",
     "title": "الاعتماد الزايد والمحتوى الغلط",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Overdependence and false content <span class=\"g\">الاعتماد الزايد والمحتوى الغلط</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.10</span>\n  <span class=\"lead\">ضعف التفكير ومراجع ملفقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Another major risk is overdependence. When students rely excessively on AI tools to summarize, interpret or generate content, they may gradually disengage from essential academic skills. Critical reading, analytical reasoning and independent argument construction are central to higher education, yet these skills can weaken if AI replaces cognitive effort. Overdependence may lead students to avoid reading original research articles, depend on summaries rather than forming interpretations, skip in-depth analysis, and lose confidence in their own writing abilities. Over time this behaviour results in shallow understanding and reduced academic growth, particularly in disciplines that require problem-solving and analytical depth.</p>\n  </div>\n  <div class=\"ar\">من المخاطر الكبيرة كمان الاعتماد الزايد. فلما الطلبة يعتمدوا بشكل مفرط على الأدوات في التلخيص والتفسير وتوليد المحتوى، ممكن تدريجيًا يبعدوا عن المهارات الأكاديمية الأساسية. فالقراءة النقدية والاستدلال التحليلي وبناء الحجة المستقل محورية في التعليم العالي، لكن المهارات دي ممكن تضعف لو الذكاء الاصطناعي حل محل المجهود الذهني. والاعتماد الزايد ممكن يخلي الطالب يتجنب قراءة الأبحاث الأصلية، ويعتمد على الملخصات بدل تكوين تفسيرات، ويتخطى التحليل العميق، ويفقد الثقة في قدراته الكتابية. ومع الوقت السلوك ده بيؤدي لفهم سطحي ونمو أكاديمي أقل، خصوصًا في التخصصات اللي بتطلب حل مشاكل وعمق تحليلي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Despite their sophistication, AI systems are not infallible, and one significant ethical risk is the generation of inaccurate or fabricated content. AI tools may produce plausible-sounding information that is factually incorrect, incomplete or entirely invented. Examples include incorrect historical dates or definitions, fabricated academic references, faulty scientific explanations and missing contextual details. For instance, an AI system may generate a scholarly reference that does not exist in any academic database. If students fail to verify such outputs, they risk submitting unreliable or false academic content, so all AI-assisted material must be carefully cross-checked against legitimate academic sources.</p>\n  </div>\n  <div class=\"ar\">ورغم تطور أنظمة الذكاء الاصطناعي، فهي مش معصومة، ومن المخاطر الأخلاقية المهمة توليد محتوى غير دقيق أو ملفق. فالأدوات ممكن تنتج معلومات تبدو معقولة لكنها غلط واقعيًا أو ناقصة أو مخترعة بالكامل. وأمثلة ده: تواريخ أو تعريفات تاريخية غلط، ومراجع أكاديمية ملفقة، وشروح علمية بها أخطاء، وتفاصيل سياقية ناقصة. مثلًا النظام ممكن يولّد مرجع علمي مش موجود في أي قاعدة بيانات أكاديمية. ولو الطلبة ماحققوش في المخرجات دي، فهم معرضين لتقديم محتوى غير موثوق أو غلط، فعشان كده كل مادة بمساعدة الذكاء الاصطناعي لازم تتراجع بعناية ضد مصادر أكاديمية موثوقة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Overdependence leads to</td><td class=\"mono\">avoiding original articles, relying on summaries, skipping analysis, losing confidence</td></tr>\n    <tr><td class=\"mono\">Long-term result</td><td class=\"mono\">shallow understanding and reduced academic growth</td></tr>\n    <tr><td class=\"mono\">AI is not</td><td class=\"mono\">infallible</td></tr>\n    <tr><td class=\"mono\">Inaccuracy 1</td><td class=\"mono\">incorrect historical dates or definitions</td></tr>\n    <tr><td class=\"mono\">Inaccuracy 2</td><td class=\"mono\">fabricated academic references</td></tr>\n    <tr><td class=\"mono\">Inaccuracy 3</td><td class=\"mono\">faulty scientific explanations</td></tr>\n    <tr><td class=\"mono\">Inaccuracy 4</td><td class=\"mono\">missing contextual details</td></tr>\n    <tr><td class=\"mono\">Rule</td><td class=\"mono\">cross-check all AI-assisted material against legitimate sources</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "authorship",
     "title": "التأليف والخصوصية وعدم التكافؤ",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Authorship, privacy and inequality <span class=\"g\">التأليف والخصوصية وعدم التكافؤ</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.11</span>\n  <span class=\"lead\">تلات مشاكل تانية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI-assisted writing also raises fundamental questions about authorship. Academic writing is expected to reflect a student&#39;s personal understanding, reasoning and interpretation. When AI contributes substantially to the ideas or structure of an assignment, it becomes unclear who the true author is. Ethical academic writing requires that the student controls the ideas and arguments, that conclusions are based on personal reasoning, and that AI contributions remain limited to support functions. If most of the intellectual input originates from AI, the authenticity of the student&#39;s authorship is compromised, undermining the purpose of academic assessment.</p>\n  </div>\n  <div class=\"ar\">الكتابة بمساعدة الذكاء الاصطناعي بتثير كمان أسئلة أساسية عن التأليف. فالكتابة الأكاديمية المفروض تعكس فهم الطالب الشخصي واستدلاله وتفسيره، ولما الذكاء الاصطناعي يساهم بشكل كبير في أفكار أو هيكل الواجب، بيبقى مش واضح مين المؤلف الحقيقي. والكتابة الأكاديمية الأخلاقية بتطلب إن الطالب يتحكم في الأفكار والحجج، وإن النتايج تبقى قايمة على استدلاله الشخصي، وإن مساهمات الذكاء الاصطناعي تفضل محدودة بوظايف الدعم. ولو معظم المدخلات الفكرية جاية من الذكاء الاصطناعي، فأصالة تأليف الطالب بتتأثر، وده بيقوّض الغرض من التقييم الأكاديمي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Another ethical challenge relates to privacy and data security. Many AI tools process user input through remote servers, where text may be stored or reused for system training. This raises concerns when students upload sensitive academic materials such as unpublished research, assignments or confidential data. Key privacy risks include unauthorized data storage, reuse of academic text for AI model training, and exposure of sensitive information. Students must be aware of the privacy policies of AI platforms and exercise caution when sharing academic content online.</p>\n  </div>\n  <div class=\"ar\">وتحدي أخلاقي تاني بيتعلق بالخصوصية وأمن البيانات. أدوات كتير بتعالج مدخلات المستخدم على سيرفرات بعيدة، والنص ممكن يتخزن أو يتعاد استخدامه في تدريب النظام. وده بيثير قلق لما الطلبة يرفعوا مواد أكاديمية حساسة زي أبحاث غير منشورة أو واجبات أو بيانات سرية. وأهم مخاطر الخصوصية: تخزين غير مصرح به للبيانات، وإعادة استخدام النص الأكاديمي في تدريب الموديلات، وانكشاف معلومات حساسة. فلازم الطلبة يعرفوا سياسات الخصوصية للمنصات ويكونوا حذرين في مشاركة المحتوى الأكاديمي على الإنترنت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Finally, AI-assisted writing may unintentionally increase inequality among students. Those with better access to advanced AI tools, high-speed internet or paid services may gain advantages over others. This unequal access challenges the fairness of academic assessment and raises broader ethical concerns about equity in education.</p>\n  </div>\n  <div class=\"ar\">وأخيرًا، الكتابة بمساعدة الذكاء الاصطناعي ممكن تزيد عدم المساواة بين الطلبة من غير قصد. فاللي عنده وصول أحسن لأدوات متقدمة أو إنترنت سريع أو خدمات مدفوعة ممكن ياخد ميزة على غيره. والتفاوت ده بيتحدى عدالة التقييم الأكاديمي وبيثير قلق أخلاقي أوسع عن الإنصاف في التعليم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Authorship requires</td><td class=\"mono\">the student controls ideas, conclusions from personal reasoning, AI limited to support</td></tr>\n    <tr><td class=\"mono\">If AI does most of it</td><td class=\"mono\">authenticity is compromised and assessment loses purpose</td></tr>\n    <tr><td class=\"mono\">Privacy risk 1</td><td class=\"mono\">unauthorized data storage</td></tr>\n    <tr><td class=\"mono\">Privacy risk 2</td><td class=\"mono\">reuse of academic text for model training</td></tr>\n    <tr><td class=\"mono\">Privacy risk 3</td><td class=\"mono\">exposure of sensitive information</td></tr>\n    <tr><td class=\"mono\">Inequality</td><td class=\"mono\">better access to tools, internet or paid services gives an advantage</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "principles",
     "title": "مبادئ الاستخدام الأخلاقي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Principles of ethical AI use <span class=\"g\">مبادئ الاستخدام الأخلاقي</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.12</span>\n  <span class=\"lead\">خمسة مبادئ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To balance the benefits of AI with the risks, students and institutions must adopt clear ethical principles governing AI usage in academic writing. These principles protect academic integrity, ensure fairness and preserve the educational purpose of academic work. Ethical AI usage is not about rejecting technology but about applying it responsibly and transparently. The core principles are transparency, verification and critical review, preservation of human authorship, adherence to institutional policies, and a strong commitment to academic integrity.</p>\n  </div>\n  <div class=\"ar\">عشان توازن بين فوايد الذكاء الاصطناعي ومخاطره، لازم الطلبة والمؤسسات يتبنوا مبادئ أخلاقية واضحة تحكم استخدامه في الكتابة الأكاديمية. والمبادئ دي بتحمي النزاهة الأكاديمية وتضمن العدالة وتحافظ على الغرض التعليمي للعمل الأكاديمي. والاستخدام الأخلاقي مش رفض للتقنية، لكن تطبيقها بمسؤولية وشفافية. والمبادئ الأساسية هي الشفافية، والتحقق والمراجعة النقدية، والحفاظ على التأليف البشري، والالتزام بسياسات المؤسسة، والالتزام القوي بالنزاهة الأكاديمية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Transparency: students should openly acknowledge when and how AI tools were used during the writing process, especially if institutional policies require disclosure. Transparency promotes honesty and allows instructors to fairly evaluate the student&#39;s contribution. Ethical transparency involves clearly stating the purpose of AI usage, specifying whether AI was used for grammar correction, clarity or idea exploration, and avoiding concealment of AI-generated contributions. For example, a student may include a statement such as: AI tools were used to improve grammar and clarity; all ideas and conclusions are my own. Such disclosure demonstrates responsibility without undermining academic credibility.</p>\n  </div>\n  <div class=\"ar\">الشفافية: الطلبة لازم يعترفوا بشكل علني بإمتى وإزاي استخدموا أدوات الذكاء الاصطناعي في عملية الكتابة، خصوصًا لو سياسات المؤسسة بتطلب الإفصاح. والشفافية بتعزز الصدق وبتخلي المدرّس يقيّم مساهمة الطالب بعدل. والشفافية الأخلاقية بتشمل توضيح الغرض من الاستخدام، وتحديد إذا كان استخدم في تصحيح النحو أو الوضوح أو استكشاف الأفكار، وتجنب إخفاء المساهمات المولّدة. مثلًا الطالب ممكن يكتب: أدوات الذكاء الاصطناعي استُخدمت لتحسين النحو والوضوح، وكل الأفكار والنتايج بتاعتي. والإفصاح ده بيوضح المسؤولية من غير ما يقوّض المصداقية الأكاديمية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Verification and critical review: AI systems are not reliable sources of truth and should never be trusted blindly. Every suggestion or output must be carefully reviewed, verified and, if necessary, revised by the student. Critical review requires students to check factual accuracy using trusted sources, cross-reference scientific claims and references, ensure technical definitions remain correct, and rewrite content in their own words. Through this process, AI becomes a supporting editor rather than an unchecked content generator.</p>\n  </div>\n  <div class=\"ar\">التحقق والمراجعة النقدية: أنظمة الذكاء الاصطناعي مش مصادر موثوقة للحقيقة وممنوع الوثوق بيها بشكل أعمى. وكل اقتراح أو مخرج لازم يراجعه الطالب ويتحقق منه ويعدّله لو لزم. والمراجعة النقدية بتطلب التحقق من الدقة الواقعية بمصادر موثوقة، ومقارنة الادعاءات والمراجع العلمية، والتأكد إن التعريفات التقنية صح، وإعادة كتابة المحتوى بكلمات الطالب. وبهذه العملية الذكاء الاصطناعي يبقى محرر مساعد مش مولّد محتوى من غير رقابة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Preservation of human authorship: maintaining human authorship is at the core of ethical academic writing. Students are expected to demonstrate personal understanding, reasoning and intellectual effort, and AI tools must not replace these fundamental academic responsibilities. To preserve authorship, students must maintain control over core ideas and arguments, data interpretation and analysis, and conclusions and critical insights. AI may assist with expression and organization, but the intellectual substance of the work must always originate from the student.</p>\n  </div>\n  <div class=\"ar\">الحفاظ على التأليف البشري: ده جوهر الكتابة الأكاديمية الأخلاقية. الطلبة مطالبين يوضحوا فهمهم الشخصي واستدلالهم ومجهودهم الفكري، وأدوات الذكاء الاصطناعي ممنوع تحل محل المسؤوليات الأكاديمية الأساسية دي. وعشان يحافظ على التأليف، لازم الطالب يتحكم في الأفكار والحجج الأساسية، وتفسير البيانات وتحليلها، والنتايج والرؤى النقدية. والذكاء الاصطناعي ممكن يساعد في التعبير والتنظيم، لكن الجوهر الفكري للعمل لازم يكون دايمًا من الطالب.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Compliance with institutional policies: every university defines its own policies regarding acceptable AI use, and ethical practice requires strict compliance with these rules. Ignoring or misunderstanding these policies does not excuse academic misconduct. Students must review their institution&#39;s AI guidelines, understand allowed and prohibited uses, and follow disclosure requirements where applicable. Commitment to academic integrity: academic integrity is the foundation of ethical education and encompasses honesty, originality, accountability and respect for intellectual property. AI usage must never compromise these values, so a commitment to integrity means producing original work, properly citing all sources, engaging in critical analysis, and taking responsibility for submitted content. AI should support these principles, not weaken them.</p>\n  </div>\n  <div class=\"ar\">الالتزام بسياسات المؤسسة: كل جامعة بتحدد سياساتها عن الاستخدام المقبول، والممارسة الأخلاقية بتطلب التزام صارم بيها، وتجاهل السياسات دي أو سوء فهمها مش عذر للسلوك الأكاديمي غير السليم. فلازم الطالب يراجع إرشادات مؤسسته، ويفهم الاستخدامات المسموحة والممنوعة، ويتبع متطلبات الإفصاح لما تنطبق. والالتزام بالنزاهة الأكاديمية: النزاهة أساس التعليم الأخلاقي وبتشمل الصدق والأصالة والمسؤولية واحترام الملكية الفكرية، واستخدام الذكاء الاصطناعي ممنوع يمس القيم دي، فالالتزام معناه إنتاج عمل أصلي، واقتباس كل المصادر صح، والقيام بتحليل نقدي، وتحمل مسؤولية المحتوى المقدّم. والذكاء الاصطناعي لازم يدعم المبادئ دي مش يضعفها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Principle</th><th>What it means</th></tr>\n    <tr><td class=\"mono\">1 Transparency</td><td class=\"mono\">say when and how AI was used, and for what purpose</td></tr>\n    <tr><td class=\"mono\">2 Verification and critical review</td><td class=\"mono\">check facts, cross-reference, rewrite in your own words</td></tr>\n    <tr><td class=\"mono\">3 Human authorship</td><td class=\"mono\">you control ideas, analysis and conclusions</td></tr>\n    <tr><td class=\"mono\">4 Institutional policies</td><td class=\"mono\">review guidelines, know what is allowed, disclose as required</td></tr>\n    <tr><td class=\"mono\">5 Academic integrity</td><td class=\"mono\">original work, cited sources, critical analysis, responsibility</td></tr>\n    <tr><td class=\"mono\">Sample disclosure</td><td class=\"mono\">AI tools were used to improve grammar and clarity; all ideas and conclusions are my own</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "review",
     "title": "أسئلة المراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Review questions <span class=\"g\">أسئلة المراجعة</span></h2>\n  <span class=\"en2\">English · Lecture 9 · 9.13</span>\n  <span class=\"lead\">أربعة بإجاباتها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Review question 1: AI-assisted academic writing mainly refers to replacing students with machines, using AI tools to support writing tasks, or automatic grading of assignments. The answer is using AI tools to support writing tasks.</p>\n  </div>\n  <div class=\"ar\">سؤال المراجعة الأول: الكتابة الأكاديمية بمساعدة الذكاء الاصطناعي أساسًا معناها استبدال الطلبة بماكينات، ولا استخدام أدوات الذكاء الاصطناعي لدعم مهام الكتابة، ولا تصحيح الواجبات آليًا. الإجابة: استخدام أدوات الذكاء الاصطناعي لدعم مهام الكتابة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Review question 2: instant AI feedback mainly helps students to submit faster, avoid instructors, improve writing iteratively, or skip editing. The answer is improve writing iteratively. Review question 3: a major risk of AI tools is that they may be slow, generate fabricated references, use simple language, or improve accuracy. The answer is generate fabricated references. Review question 4: transparency in AI usage means hiding AI tools, using AI secretly, acknowledging how AI was used, or avoiding all AI tools. The answer is acknowledging how AI was used.</p>\n  </div>\n  <div class=\"ar\">سؤال المراجعة التاني: التغذية الراجعة الفورية بتساعد الطالب يسلّم أسرع، أو يتجنب المدرّس، أو يحسّن كتابته على مراحل، أو يتخطى التحرير. الإجابة: يحسّن كتابته على مراحل. وسؤال المراجعة التالت: من المخاطر الكبيرة إن الأدوات ممكن تكون بطيئة، أو تولّد مراجع ملفقة، أو تستخدم لغة بسيطة، أو تحسّن الدقة. الإجابة: تولّد مراجع ملفقة. وسؤال المراجعة الرابع: الشفافية في الاستخدام معناها إخفاء الأدوات، أو استخدامها في السر، أو الإقرار بإزاي استخدمت، أو تجنب كل الأدوات. الإجابة: الإقرار بإزاي استخدمت.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Question</th><th>Answer</th></tr>\n    <tr><td class=\"mono\">Q1</td><td class=\"mono\">AI-assisted writing refers to</td><td class=\"mono\">using AI tools to support writing tasks</td></tr>\n    <tr><td class=\"mono\">Q2</td><td class=\"mono\">Instant AI feedback helps students</td><td class=\"mono\">improve writing iteratively</td></tr>\n    <tr><td class=\"mono\">Q3</td><td class=\"mono\">A major risk of AI tools is they may</td><td class=\"mono\">generate fabricated references</td></tr>\n    <tr><td class=\"mono\">Q4</td><td class=\"mono\">Transparency in AI usage means</td><td class=\"mono\">acknowledging how AI was used</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Source: Lecture 11, Ethical AI Use in Academic Writing, in English Technical Writing Part 2, Dr. Yasmin Alsakar.</p>\n  </div>\n  <div class=\"ar\">المصدر: المحاضرة الحادية عشر Ethical AI Use in Academic Writing، الجزء التاني من الكتابة التقنية الإنجليزية، للدكتورة ياسمين السقار.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "AI-assisted academic writing mainly refers to:",
     "qAr": "الكتابة الأكاديمية بمساعدة الذكاء الاصطناعي أساسًا معناها:",
     "opts": [
      "replacing students with machines",
      "using AI tools to support writing tasks",
      "automatic grading",
      "banning tools"
     ],
     "optsAr": [
      "استبدال الطلبة بماكينات",
      "استخدام أدوات الذكاء الاصطناعي لدعم مهام الكتابة",
      "التصحيح الآلي",
      "منع الأدوات"
     ],
     "a": 1,
     "why": "The review question answer.",
     "whyAr": "إجابة سؤال المراجعة.",
     "sec": "review"
    },
    {
     "type": "mc",
     "q": "AI writing systems are typically built using:",
     "qAr": "أنظمة الكتابة بالذكاء الاصطناعي عادةً مبنية بـ:",
     "opts": [
      "Natural Language Processing",
      "database engines",
      "compilers",
      "operating systems"
     ],
     "optsAr": [
      "معالجة اللغة الطبيعية NLP",
      "محركات قواعد بيانات",
      "مترجمات",
      "أنظمة تشغيل"
     ],
     "a": 0,
     "why": "NLP techniques.",
     "whyAr": "تقنيات NLP.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "AI tools in academic writing are designed to:",
     "qAr": "أدوات الذكاء الاصطناعي في الكتابة الأكاديمية مصممة إنها:",
     "opts": [
      "act as independent authors",
      "assist students at different stages",
      "replace instructors",
      "grade exams"
     ],
     "optsAr": [
      "تكون مؤلفين مستقلين",
      "تساعد الطلبة في مراحل مختلفة",
      "تحل محل المدرسين",
      "تصحح الامتحانات"
     ],
     "a": 1,
     "why": "They complement human thinking rather than replace it.",
     "whyAr": "بتكمل التفكير البشري مش تحل محله.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which is a paraphrasing tool named in the lecture?",
     "qAr": "أنهي أداة إعادة صياغة مذكورة في المحاضرة؟",
     "opts": [
      "QuillBot",
      "Zotero",
      "DeepL",
      "Gemini"
     ],
     "optsAr": [
      "QuillBot",
      "Zotero",
      "DeepL",
      "Gemini"
     ],
     "a": 0,
     "why": "QuillBot rewords text.",
     "whyAr": "QuillBot بتعيد صياغة النص.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Zotero and Mendeley are:",
     "qAr": "Zotero و Mendeley هم:",
     "opts": [
      "referencing tools",
      "chatbots",
      "translation tools",
      "summarizers"
     ],
     "optsAr": [
      "أدوات مراجع",
      "شات بوتس",
      "أدوات ترجمة",
      "أدوات تلخيص"
     ],
     "a": 0,
     "why": "Citation management.",
     "whyAr": "إدارة الاقتباسات.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Google Translate and DeepL are:",
     "qAr": "Google Translate و DeepL هم:",
     "opts": [
      "translation tools",
      "grammar tools",
      "referencing tools",
      "chatbots"
     ],
     "optsAr": [
      "أدوات ترجمة",
      "أدوات نحو",
      "أدوات مراجع",
      "شات بوتس"
     ],
     "a": 0,
     "why": "Multilingual academic communication.",
     "whyAr": "تواصل أكاديمي متعدد اللغات.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "AI must not take over:",
     "qAr": "الذكاء الاصطناعي ممنوع ياخد:",
     "opts": [
      "grammar correction",
      "idea generation, analysis and interpretation",
      "formatting",
      "spelling"
     ],
     "optsAr": [
      "تصحيح النحو",
      "توليد الأفكار والتحليل والتفسير",
      "التنسيق",
      "التهجئة"
     ],
     "a": 1,
     "why": "Its role stays secondary to human authorship.",
     "whyAr": "دوره يفضل ثانوي للتأليف البشري.",
     "sec": "role"
    },
    {
     "type": "mc",
     "q": "Academic writing fundamentally evaluates:",
     "qAr": "الكتابة الأكاديمية في الأساس بتقيّم:",
     "opts": [
      "linguistic accuracy only",
      "understanding and reasoning",
      "typing speed",
      "font choice"
     ],
     "optsAr": [
      "دقة اللغة بس",
      "الفهم والاستدلال",
      "سرعة الكتابة",
      "اختيار الخط"
     ],
     "a": 1,
     "why": "Not just linguistic accuracy.",
     "whyAr": "مش دقة اللغة بس.",
     "sec": "role"
    },
    {
     "type": "mc",
     "q": "Instant AI feedback mainly helps students to:",
     "qAr": "التغذية الراجعة الفورية بتساعد الطالب أساسًا إنه:",
     "opts": [
      "submit faster",
      "avoid instructors",
      "improve writing iteratively",
      "skip editing"
     ],
     "optsAr": [
      "يسلّم أسرع",
      "يتجنب المدرّس",
      "يحسّن كتابته على مراحل",
      "يتخطى التحرير"
     ],
     "a": 2,
     "why": "Iterative improvement.",
     "whyAr": "التحسين على مراحل.",
     "sec": "review"
    },
    {
     "type": "mc",
     "q": "AI support for non-native speakers includes:",
     "qAr": "دعم الذكاء الاصطناعي لغير الناطقين بيشمل:",
     "opts": [
      "correcting grammar and verb tense",
      "writing the whole paper",
      "choosing the journal",
      "grading"
     ],
     "optsAr": [
      "تصحيح النحو وأزمنة الأفعال",
      "كتابة الورقة كلها",
      "اختيار المجلة",
      "التصحيح"
     ],
     "a": 0,
     "why": "Also structure, informal expressions, vocabulary.",
     "whyAr": "وكمان التركيب والتعبيرات غير الرسمية والمفردات.",
     "sec": "language"
    },
    {
     "type": "mc",
     "q": "The poor sentence The results is not good because experiment was wrong becomes:",
     "qAr": "الجملة الضعيفة The results is not good because experiment was wrong تبقى:",
     "opts": [
      "The results are inconclusive because the experiment was not conducted properly",
      "The results is bad",
      "The experiment was wrong",
      "Good results were not found"
     ],
     "optsAr": [
      "The results are inconclusive because the experiment was not conducted properly",
      "The results is bad",
      "The experiment was wrong",
      "Good results were not found"
     ],
     "a": 0,
     "why": "The lecture example.",
     "whyAr": "مثال المحاضرة.",
     "sec": "language"
    },
    {
     "type": "mc",
     "q": "During pre-writing, AI can help with:",
     "qAr": "في مرحلة ما قبل الكتابة، الذكاء الاصطناعي بيساعد في:",
     "opts": [
      "brainstorming, concept mapping, thesis statements, outlines",
      "grading",
      "publishing",
      "peer review"
     ],
     "optsAr": [
      "عصف الأفكار ورسم المفاهيم وجملة الأطروحة والمخططات",
      "التصحيح",
      "النشر",
      "مراجعة الأقران"
     ],
     "a": 0,
     "why": "Four pre-writing supports.",
     "whyAr": "أربع دعائم لما قبل الكتابة.",
     "sec": "prewriting"
    },
    {
     "type": "mc",
     "q": "AI feedback commonly focuses on:",
     "qAr": "التغذية الراجعة من الذكاء الاصطناعي بتركز عادةً على:",
     "opts": [
      "clarity, coherence, tone, organization, grammar",
      "the topic choice",
      "the journal",
      "the author"
     ],
     "optsAr": [
      "الوضوح والتماسك والنبرة والتنظيم والنحو",
      "اختيار الموضوع",
      "المجلة",
      "المؤلف"
     ],
     "a": 0,
     "why": "Five focus areas.",
     "whyAr": "خمس مجالات.",
     "sec": "feedback"
    },
    {
     "type": "mc",
     "q": "AI is particularly helpful for students who:",
     "qAr": "الذكاء الاصطناعي مفيد بشكل خاص للطلبة اللي:",
     "opts": [
      "have dyslexia, writing anxiety, underprepared backgrounds",
      "have perfect English",
      "are professors",
      "publish books"
     ],
     "optsAr": [
      "عندهم ديسلكسيا أو قلق كتابة أو خلفيات غير مجهزة",
      "إنجليزيتهم ممتازة",
      "أساتذة",
      "بينشروا كتب"
     ],
     "a": 0,
     "why": "Personalized, non-judgmental support.",
     "whyAr": "دعم شخصي غير حاكم.",
     "sec": "access"
    },
    {
     "type": "mc",
     "q": "A major risk of AI tools is that they may:",
     "qAr": "من المخاطر الكبيرة إن الأدوات ممكن:",
     "opts": [
      "be slow",
      "generate fabricated references",
      "use simple language",
      "improve accuracy"
     ],
     "optsAr": [
      "تكون بطيئة",
      "تولّد مراجع ملفقة",
      "تستخدم لغة بسيطة",
      "تحسّن الدقة"
     ],
     "a": 1,
     "why": "Fabricated references.",
     "whyAr": "مراجع ملفقة.",
     "sec": "review"
    },
    {
     "type": "mc",
     "q": "Submitting AI-generated content as your own work violates:",
     "qAr": "تقديم محتوى مولّد كإنه شغلك بينتهك:",
     "opts": [
      "the principle of originality",
      "the font policy",
      "the deadline",
      "the word count"
     ],
     "optsAr": [
      "مبدأ الأصالة",
      "سياسة الخط",
      "الموعد النهائي",
      "عدد الكلمات"
     ],
     "a": 0,
     "why": "Even if the student prompted the AI.",
     "whyAr": "حتى لو الطالب كتب الأمر.",
     "sec": "plagiarism"
    },
    {
     "type": "mc",
     "q": "Which is a form of AI-related plagiarism?",
     "qAr": "أنهي شكل من أشكال الانتحال المرتبط بالذكاء الاصطناعي؟",
     "opts": [
      "paraphrasing AI text without understanding or citation",
      "checking facts",
      "citing sources",
      "rewriting in your own words"
     ],
     "optsAr": [
      "إعادة صياغة نص الذكاء الاصطناعي من غير فهم أو اقتباس",
      "التحقق من الحقائق",
      "ذكر المصادر",
      "إعادة الكتابة بكلماتك"
     ],
     "a": 0,
     "why": "Also unverified AI references.",
     "whyAr": "وكمان مراجع غير محققة.",
     "sec": "plagiarism"
    },
    {
     "type": "mc",
     "q": "Overdependence on AI may lead students to:",
     "qAr": "الاعتماد الزايد ممكن يخلي الطلبة:",
     "opts": [
      "read more original research",
      "avoid reading original research and skip analysis",
      "write better alone",
      "cite more"
     ],
     "optsAr": [
      "يقرأوا أبحاث أصلية أكتر",
      "يتجنبوا قراءة الأبحاث ويتخطوا التحليل",
      "يكتبوا أحسن لوحدهم",
      "يقتبسوا أكتر"
     ],
     "a": 1,
     "why": "Shallow understanding over time.",
     "whyAr": "فهم سطحي مع الوقت.",
     "sec": "overdep"
    },
    {
     "type": "mc",
     "q": "AI tools may produce information that is:",
     "qAr": "أدوات الذكاء الاصطناعي ممكن تنتج معلومات:",
     "opts": [
      "always accurate",
      "factually incorrect, incomplete or invented",
      "peer reviewed",
      "always cited"
     ],
     "optsAr": [
      "دقيقة دايمًا",
      "غلط واقعيًا أو ناقصة أو مخترعة",
      "محكّمة",
      "مقتبسة دايمًا"
     ],
     "a": 1,
     "why": "AI is not infallible.",
     "whyAr": "الذكاء الاصطناعي مش معصوم.",
     "sec": "overdep"
    },
    {
     "type": "mc",
     "q": "All AI-assisted material must be:",
     "qAr": "كل مادة بمساعدة الذكاء الاصطناعي لازم:",
     "opts": [
      "cross-checked against legitimate academic sources",
      "published immediately",
      "kept secret",
      "translated"
     ],
     "optsAr": [
      "تتراجع ضد مصادر أكاديمية موثوقة",
      "تتنشر فورًا",
      "تتحفظ في السر",
      "تترجم"
     ],
     "a": 0,
     "why": "Verification is a principle.",
     "whyAr": "التحقق مبدأ.",
     "sec": "overdep"
    },
    {
     "type": "mc",
     "q": "Ethical authorship requires that:",
     "qAr": "التأليف الأخلاقي بيطلب إن:",
     "opts": [
      "the student controls ideas and arguments",
      "AI writes the conclusions",
      "AI picks the topic",
      "nobody reviews"
     ],
     "optsAr": [
      "الطالب يتحكم في الأفكار والحجج",
      "الذكاء الاصطناعي يكتب النتايج",
      "الذكاء الاصطناعي يختار الموضوع",
      "مفيش مراجعة"
     ],
     "a": 0,
     "why": "Conclusions from personal reasoning.",
     "whyAr": "النتايج من استدلال شخصي.",
     "sec": "authorship"
    },
    {
     "type": "mc",
     "q": "A key privacy risk of AI tools is:",
     "qAr": "من مخاطر الخصوصية الأساسية:",
     "opts": [
      "reuse of academic text for model training",
      "too many fonts",
      "slow internet",
      "wrong citations"
     ],
     "optsAr": [
      "إعادة استخدام النص الأكاديمي في تدريب الموديلات",
      "خطوط كتير",
      "إنترنت بطيء",
      "اقتباسات غلط"
     ],
     "a": 0,
     "why": "Also unauthorized storage and exposure.",
     "whyAr": "وكمان تخزين غير مصرح وانكشاف.",
     "sec": "authorship"
    },
    {
     "type": "mc",
     "q": "AI-assisted writing may increase inequality because:",
     "qAr": "الكتابة بمساعدة الذكاء الاصطناعي ممكن تزيد عدم المساواة لأن:",
     "opts": [
      "some students have better access to tools and paid services",
      "everyone has the same tools",
      "AI is always free",
      "tools are slow"
     ],
     "optsAr": [
      "بعض الطلبة عندهم وصول أحسن للأدوات والخدمات المدفوعة",
      "الكل عنده نفس الأدوات",
      "الذكاء الاصطناعي مجاني دايمًا",
      "الأدوات بطيئة"
     ],
     "a": 0,
     "why": "Unequal access challenges fairness.",
     "whyAr": "التفاوت بيتحدى العدالة.",
     "sec": "authorship"
    },
    {
     "type": "mc",
     "q": "Transparency in AI usage means:",
     "qAr": "الشفافية في الاستخدام معناها:",
     "opts": [
      "hiding AI tools",
      "acknowledging how AI was used",
      "using AI secretly",
      "avoiding all AI"
     ],
     "optsAr": [
      "إخفاء الأدوات",
      "الإقرار بإزاي استخدم الذكاء الاصطناعي",
      "استخدامه في السر",
      "تجنب كل الذكاء الاصطناعي"
     ],
     "a": 1,
     "why": "Open acknowledgement, especially if policy requires it.",
     "whyAr": "إقرار علني، خصوصًا لو السياسة بتطلب.",
     "sec": "review"
    },
    {
     "type": "mc",
     "q": "Verification and critical review requires students to:",
     "qAr": "التحقق والمراجعة النقدية بيطلب من الطالب:",
     "opts": [
      "trust every output",
      "check facts, cross-reference claims, rewrite in their own words",
      "copy the output",
      "ignore references"
     ],
     "optsAr": [
      "يثق في كل مخرج",
      "يتحقق من الحقائق ويقارن الادعاءات ويكتب بكلماته",
      "ينقل المخرج",
      "يتجاهل المراجع"
     ],
     "a": 1,
     "why": "AI becomes a supporting editor.",
     "whyAr": "الذكاء الاصطناعي يبقى محرر مساعد.",
     "sec": "principles"
    },
    {
     "type": "mc",
     "q": "A commitment to academic integrity means:",
     "qAr": "الالتزام بالنزاهة الأكاديمية معناه:",
     "opts": [
      "original work, cited sources, critical analysis, responsibility",
      "using AI silently",
      "skipping citations",
      "copying references"
     ],
     "optsAr": [
      "عمل أصلي ومصادر مقتبسة وتحليل نقدي ومسؤولية",
      "استخدام الذكاء الاصطناعي في صمت",
      "تخطي الاقتباسات",
      "نقل المراجع"
     ],
     "a": 0,
     "why": "AI should support these, not weaken them.",
     "whyAr": "الذكاء الاصطناعي يدعمها مش يضعفها.",
     "sec": "principles"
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
