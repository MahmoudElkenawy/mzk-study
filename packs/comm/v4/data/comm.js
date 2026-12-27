/* data/comm.js — محتوى مادة مهارات الاتصال */
window.STUDY = window.STUDY || { subjects: [] };
(function () {
  var SUBJ = {
 "id": "comm",
 "name": "مهارات الاتصال",
 "en": "Communication Skills",
 "short": "الاتصال",
 "ready": true,
 "color": "cyan",
 "desc": "مهارات الاتصال وحقوق الإنسان وأخلاقيات الحاسوب: الاتصال وأنواعه ودورته وعوائقه، الاجتماعات والأجندة، أخلاقيات الحاسوب وسياستها، الحاسوب والمجتمع، جرائم الحاسوب وتحليلها، التشفير، أخلاقيات الذكاء الاصطناعي، وأخلاقيات الطائرات بدون طيار.",
 "meta": {
  "uni": "جامعة المنصورة · كلية الحاسبات والمعلومات",
  "staff": "د. شاهيندا الخولي · د. حازم مختار",
  "source": "Communication Skills Lectures 1-3 + Human Rights and Computer Ethics + AI Ethics + Ethics for Drones"
 },
 "tools": [],
 "note": "المحتوى بيتكتب محاضرة محاضرة من ملفات المنهج.",
 "lectures": [
  {
   "n": 1,
   "id": "l1",
   "title": "مقدمة في الاتصال",
   "en": "Introduction to Communication",
   "kicker": "Communication Skills · Lecture 1",
   "h1": "مقدمة في الاتصال: التعريف والأنواع ودورة الاتصال",
   "sub": "خطة المادة، وتعريف الاتصال، وأنواعه، وفوايده، وخطوات التدريب، ودورة الاتصال، والمصدر، والرسالة، والشفرة، وفهم الجمهور، وأصحاب المصلحة، وتكييف اللغة.",
   "sections": [
    {
     "id": "topics",
     "title": "خطة المادة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Course topics <span class=\"g\">خطة المادة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.1</span>\n  <span class=\"lead\">أربعتاشر موضوع في المادة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The course covers fourteen topics: types of communication, benefits of effective communication, the communication cycle, key principles of communication, barriers to effective communication, perspectives in communication, categories of meetings, characteristics of successful meetings, writing an agenda, effective speaking skills, effective presentation skills, effective listening skills, effective writing, and writing a professional document.</p>\n  </div>\n  <div class=\"ar\">المادة بتغطي أربعتاشر موضوع: أنواع الاتصال، وفوايد الاتصال الفعّال، ودورة الاتصال، ومبادئ الاتصال الأساسية، وعوائق الاتصال الفعّال، والمنظورات في الاتصال، وأنواع الاجتماعات، وخصائص الاجتماعات الناجحة، وكتابة الأجندة، ومهارات الكلام الفعّال، ومهارات العرض الفعّال، ومهارات الاستماع الفعّال، والكتابة الفعّالة، وكتابة مستند احترافي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Topic</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">Types of communication</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">Benefits of effective communication</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">The communication cycle</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">Key principles of communication</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">Barriers to effective communication</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">Perspectives in communication</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">Categories of meetings</td></tr>\n    <tr><td class=\"mono\">8</td><td class=\"mono\">Characteristics of successful meetings</td></tr>\n    <tr><td class=\"mono\">9</td><td class=\"mono\">Writing an agenda</td></tr>\n    <tr><td class=\"mono\">10</td><td class=\"mono\">Effective speaking skills</td></tr>\n    <tr><td class=\"mono\">11</td><td class=\"mono\">Effective presentation skills</td></tr>\n    <tr><td class=\"mono\">12</td><td class=\"mono\">Effective listening skills</td></tr>\n    <tr><td class=\"mono\">13</td><td class=\"mono\">Effective writing</td></tr>\n    <tr><td class=\"mono\">14</td><td class=\"mono\">Writing a professional document</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The list runs from the idea of communication itself, through the cycle and its barriers, to meetings, and it ends with the four skills: speaking, presenting, listening and writing.</p>\n  </div>\n  <div class=\"ar\">القائمة بتبدأ من فكرة الاتصال نفسها، وبتعدي على الدورة وعوائقها، وتوصل للاجتماعات، وبتنتهي بالمهارات الأربعة: الكلام، والعرض، والاستماع، والكتابة.</div>\n</div>"
    },
    {
     "id": "what",
     "title": "الاتصال إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What is communication? <span class=\"g\">الاتصال إيه</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.2</span>\n  <span class=\"lead\">تعريفين، مش تعريف واحد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Communication is the written and spoken interaction that takes place between people who operate in some contexts. It is also the art of creating and sharing ideas.</p>\n  </div>\n  <div class=\"ar\">الاتصال هو التفاعل المكتوب والمنطوق اللي بيحصل بين ناس بيشتغلوا في سياقات معينة. وهو كمان فن إنك تخلق أفكار وتشاركها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Part of the definition</th><th>What it names</th></tr>\n    <tr><td class=\"mono\">written and spoken interaction</td><td class=\"mono\">between people who operate in some contexts</td></tr>\n    <tr><td class=\"mono\">the art</td><td class=\"mono\">of creating and sharing ideas</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Two things are worth noticing. The definition mentions writing and speaking, so communication is not only talking. And it says creating ideas as well as sharing them, so communication starts before the message is sent.</p>\n  </div>\n  <div class=\"ar\">فيه حاجتين لازم تلاحظهم. التعريف بيذكر الكتابة والكلام، يعني الاتصال مش مجرد كلام. وبيقول إنك تخلق الأفكار وتشاركها، يعني الاتصال بيبدأ قبل ما الرسالة تتبعت.</div>\n</div>"
    },
    {
     "id": "types",
     "title": "أنواع الاتصال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Types of communication <span class=\"g\">أنواع الاتصال</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.3</span>\n  <span class=\"lead\">اتنين بس في المحاضرة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture gives two types. Two-way communication is an exchange in which both sides send and receive. One to many communication has a single sender and a group of receivers, which is the shape of a lecture, a presentation or an announcement.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتدي نوعين. الاتصال ثنائي الاتجاه اللي فيه الطرفين بيبعتوا ويستقبلوا. والاتصال من واحد لكثير اللي فيه مُرسل واحد وجماعة مستقبلين، وده شكل المحاضرة أو العرض أو الإعلان.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Shape</th><th>Example</th></tr>\n    <tr><td>Two-way</td><td class=\"mono\">both sides send and receive</td><td class=\"mono\">a conversation, a phone call</td></tr>\n    <tr><td>One to many</td><td class=\"mono\">one sender, a group of receivers</td><td class=\"mono\">a lecture, a presentation</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "benefits",
     "title": "فوايد الاتصال الفعّال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Benefits of effective communication <span class=\"g\">فوايد الاتصال الفعّال</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.4</span>\n  <span class=\"lead\">خمس فوايد بتتسأل زي ما هي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Effective communication has five benefits: it builds effective relationships, it solves problems more quickly, it leads to better decision making, it keeps a steady work flow, and it gets your ideas and proposals accepted, which is how you meet your goals.</p>\n  </div>\n  <div class=\"ar\">الاتصال الفعّال ليه خمس فوايد: بيبني علاقات فعّالة، وبيحل المشاكل أسرع، وبيوصل لقرارات أحسن، وبيحافظ على سير عمل منتظم، وبيخلّي أفكارك ومقترحاتك تتقبل، وده اللي بتحقق بيه أهدافك.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Benefit</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">Building effective relationships</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">Quicker problem solving</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">Better decision making</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">Steady work flow</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">Ideas and proposals accepted</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The first four are about the work and the team. The fifth is about you: acceptance of your ideas is listed as a benefit of communicating well, not as a talent.</p>\n  </div>\n  <div class=\"ar\">الأربعة الأولى عن الشغل والفريق. والخامسة عنك: إن أفكارك تتقبل هو مذكور كفايدة للاتصال الجيد، مش كموهبة.</div>\n</div>"
    },
    {
     "id": "steps",
     "title": "الاستفادة من الفرص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Making the most of opportunities <span class=\"g\">الاستفادة من الفرص</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.5</span>\n  <span class=\"lead\">أربع خطوات للتدريب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Good communication helps you make the most of opportunities. The course looks at the key principles that improve your communication in any situation, and at strategies that increase your effectiveness in different areas, through four steps: face-to-face and virtual meetings, presentations, e-mail and social media, and written documents and online tools.</p>\n  </div>\n  <div class=\"ar\">الاتصال الجيد بيساعدك تستفيد من الفرص. والمادة بتتكلم عن المبادئ الأساسية اللي بتحسّن اتصالك في أي موقف، وعن استراتيجيات بتزوّد فعّاليتك في مجالات مختلفة، من خلال أربع خطوات: الاجتماعات المباشرة والافتراضية، والعروض، والإيميل والسوشيال ميديا، والمستندات المكتوبة والأدوات الأونلاين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>Where you practise</th></tr>\n    <tr><td class=\"mono\">Step 1</td><td class=\"mono\">face-to-face and virtual meetings</td></tr>\n    <tr><td class=\"mono\">Step 2</td><td class=\"mono\">presentations</td></tr>\n    <tr><td class=\"mono\">Step 3</td><td class=\"mono\">e-mail and social media</td></tr>\n    <tr><td class=\"mono\">Step 4</td><td class=\"mono\">written documents and online tools</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The four steps are the four places the rest of the course returns to: meetings, presentations, messages and documents.</p>\n  </div>\n  <div class=\"ar\">الأربع خطوات هما الأربع أماكن اللي باقي المادة بترجع لها: الاجتماعات، والعروض، والرسائل، والمستندات.</div>\n</div>"
    },
    {
     "id": "cycle",
     "title": "دورة الاتصال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The communication cycle <span class=\"g\">دورة الاتصال</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.6</span>\n  <span class=\"lead\">سبع مكوّنات وضجيج.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Every form of communication requires interacting with another person or a group of people, your audience. Communication is an exchange of messages between a sender and a receiver through a medium or channel. The message is encoded by the sender through sounds, written words, images, video, spoken language or body language such as gestures, facial expressions and tone of voice. It then reaches the receiver, the audience, who decodes it and may decide to respond.</p>\n  </div>\n  <div class=\"ar\">كل شكل من أشكال الاتصال محتاج تفاعل مع شخص تاني أو جماعة، وهما الجمهور بتاعك. والاتصال تبادل رسائل بين مُرسل ومستقبل من خلال وسيط أو قناة. والرسالة بتتشفّر على المُرسل بأصوات أو كلمات مكتوبة أو صور أو فيديو أو لغة منطوقة أو لغة جسد زي الإيماءات وتعبيرات الوجه ونبرة الصوت. وبعدها بتوصل للمستقبل، الجمهور، اللي بيفكّها وممكن يقرر يرد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The channel is the medium itself: face-to-face, video, a video call, a video conference, speech, e-mail, letters, social media or wikis. Noise is interference on the message, and context is the situation the exchange happens in.</p>\n  </div>\n  <div class=\"ar\">القناة هي الوسيط نفسه: مباشر، أو فيديو، أو مكالمة فيديو، أو مؤتمر فيديو، أو كلام، أو إيميل، أو خطابات، أو سوشيال ميديا، أو ويكي. والضجيج noise هو تدخّل في الرسالة، والسياق context هو الموقف اللي التبادل بيحصل فيه.</div>\n</div>\n<figure class=\"fig\">\n<svg viewBox=\"0 0 320 190\" width=\"100%\" role=\"img\" aria-label=\"The communication cycle: source, message, encoding, channel, decoding, receiver, feedback\">\n  <defs><marker id=\"c1a\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#9be7d6\"/></marker></defs>\n  <rect x=\"6\" y=\"52\" width=\"66\" height=\"44\" rx=\"8\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"39\" y=\"70\" fill=\"#efe6ff\" font-size=\"9.5\" text-anchor=\"middle\">SOURCE</text>\n  <text x=\"39\" y=\"84\" fill=\"#c3b0e0\" font-size=\"8\" text-anchor=\"middle\">sender</text>\n  <rect x=\"82\" y=\"52\" width=\"60\" height=\"44\" rx=\"8\" fill=\"#12303a\" stroke=\"#2f6f78\"/>\n  <text x=\"112\" y=\"70\" fill=\"#d7f5ef\" font-size=\"9\" text-anchor=\"middle\">MESSAGE</text>\n  <text x=\"112\" y=\"84\" fill=\"#9fc9c2\" font-size=\"8\" text-anchor=\"middle\">encoded</text>\n  <rect x=\"152\" y=\"52\" width=\"66\" height=\"44\" rx=\"8\" fill=\"#1b2440\" stroke=\"#4a5f9e\"/>\n  <text x=\"185\" y=\"70\" fill=\"#e6ecff\" font-size=\"9\" text-anchor=\"middle\">CHANNEL</text>\n  <text x=\"185\" y=\"84\" fill=\"#aab6dd\" font-size=\"8\" text-anchor=\"middle\">medium</text>\n  <rect x=\"228\" y=\"52\" width=\"86\" height=\"44\" rx=\"8\" fill=\"#2a1f3d\" stroke=\"#6b4f9e\"/>\n  <text x=\"271\" y=\"70\" fill=\"#efe6ff\" font-size=\"9\" text-anchor=\"middle\">RECEIVER</text>\n  <text x=\"271\" y=\"84\" fill=\"#c3b0e0\" font-size=\"8\" text-anchor=\"middle\">decodes</text>\n  <line x1=\"72\" y1=\"74\" x2=\"80\" y2=\"74\" stroke=\"#9be7d6\" stroke-width=\"2\" marker-end=\"url(#c1a)\"/>\n  <line x1=\"142\" y1=\"74\" x2=\"150\" y2=\"74\" stroke=\"#9be7d6\" stroke-width=\"2\" marker-end=\"url(#c1a)\"/>\n  <line x1=\"218\" y1=\"74\" x2=\"226\" y2=\"74\" stroke=\"#9be7d6\" stroke-width=\"2\" marker-end=\"url(#c1a)\"/>\n  <path d=\"M271,100 C271,132 60,132 39,100\" fill=\"none\" stroke=\"#e0b45a\" stroke-width=\"2\" stroke-dasharray=\"5 4\" marker-end=\"url(#c1a)\"/>\n  <text x=\"155\" y=\"140\" fill=\"#e0b45a\" font-size=\"8.5\" text-anchor=\"middle\">feedback</text>\n  <text x=\"112\" y=\"34\" fill=\"#f2a3a3\" font-size=\"8.5\" text-anchor=\"middle\">noise — interference on the message</text>\n  <line x1=\"112\" y1=\"38\" x2=\"112\" y2=\"50\" stroke=\"#f2a3a3\" stroke-width=\"1.4\"/>\n  <rect x=\"6\" y=\"150\" width=\"308\" height=\"30\" rx=\"7\" fill=\"none\" stroke=\"#3d4a63\" stroke-dasharray=\"4 3\"/>\n  <text x=\"160\" y=\"169\" fill=\"#8fa3bd\" font-size=\"9\" text-anchor=\"middle\">context — the situation the exchange happens in</text>\n</svg>\n<figcaption>دورة الاتصال: المصدر بيشفّر الرسالة، والقناة بتنقلها، والمستقبل بيفكّها ويرد. والضجيج بيدخل على الرسالة في أي نقطة، والسياق بيحيط الدورة كلها.</figcaption>\n</figure>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the diagram as a loop, not a line: the feedback arrow returns to the source, and the source becomes a receiver of the reply. That is why the same person encodes and decodes.</p>\n  </div>\n  <div class=\"ar\">اقرأ الرسم كحلقة مش خط: سهم الـ feedback بيرجع للمصدر، والمصدر بيبقى مستقبل للرد. وعشان كده نفس الشخص بيشفّر ويفكّ.</div>\n</div>"
    },
    {
     "id": "source",
     "title": "المصدر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The source <span class=\"g\">المصدر</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.7</span>\n  <span class=\"lead\">أربع أسئلة قبل ما تبدأ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The sender is the source of communication. To be a good source, be clear about the message, know exactly what you want, be sure about why you are communicating, and know what result you expect.</p>\n  </div>\n  <div class=\"ar\">المُرسل هو مصدر الاتصال. وعشان تكون مصدر جيد، كن واضح في الرسالة، واعرف بالظبط إنت عايز إيه، وتأكد ليه بتتواصل، واعرف إيه النتيجة اللي متوقعها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question the source answers</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">be clear</td><td class=\"mono\">about the message</td></tr>\n    <tr><td class=\"mono\">know what</td><td class=\"mono\">you want exactly</td></tr>\n    <tr><td class=\"mono\">know why</td><td class=\"mono\">you are communicating</td></tr>\n    <tr><td class=\"mono\">know the result</td><td class=\"mono\">you expect</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "message",
     "title": "الرسالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>The message <span class=\"g\">الرسالة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.8</span>\n  <span class=\"lead\">من غيرها مفيش اتصال.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The message is the information you want to communicate. Without the message there is no cause for communication. To be ready to begin a communication, summarize the information you need to share.</p>\n  </div>\n  <div class=\"ar\">الرسالة هي المعلومة اللي عايز توصلها. ومن غير الرسالة مفيش سبب للاتصال. وعشان تكون جاهز تبدأ اتصال، لخّص المعلومة اللي محتاج تشاركها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Meaning</th></tr>\n    <tr><td class=\"mono\">message</td><td class=\"mono\">the information you want to communicate</td></tr>\n    <tr><td class=\"mono\">without it</td><td class=\"mono\">no cause for communication</td></tr>\n    <tr><td class=\"mono\">preparation</td><td class=\"mono\">summarize the information you need to share</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "encoding",
     "title": "الشفرة والترميز",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Encoding <span class=\"g\">الشفرة والترميز</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.9</span>\n  <span class=\"lead\">تحويل الرسالة لصيغة تنفع الطرف التاني.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Encoding is the process of taking the message and transferring it into a format that can be shared with another party, the audience. It requires knowing the audience and ensuring the message provides all the information they need to understand it.</p>\n  </div>\n  <div class=\"ar\">الـ encoding هو إنك تاخد الرسالة وتحوّلها لصيغة ينفع تشاركها مع طرف تاني، وهو الجمهور. وبيحتاج إنك تعرف الجمهور، وتتأكد إن الرسالة فيها كل المعلومات اللي محتاجينها عشان يفهموا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Meaning</th></tr>\n    <tr><td class=\"mono\">Encoding</td><td class=\"mono\">turning the message into a shareable format</td></tr>\n    <tr><td class=\"mono\">Requirement 1</td><td class=\"mono\">knowing the audience</td></tr>\n    <tr><td class=\"mono\">Requirement 2</td><td class=\"mono\">the message carries all the information they need</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Encoding is not only writing words down. Sound, images, video, gestures, facial expression and tone of voice are all encodings, which is why the same sentence can carry two different meanings.</p>\n  </div>\n  <div class=\"ar\">الـ encoding مش مجرد كتابة كلام. الصوت والصور والفيديو والإيماءات وتعبيرات الوجه ونبرة الصوت كلها طرق ترميز، وعشان كده نفس الجملة ينفع تشيل معنيين مختلفين.</div>\n</div>"
    },
    {
     "id": "audience",
     "title": "افهم جمهورك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Understand your audience <span class=\"g\">افهم جمهورك</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.10</span>\n  <span class=\"lead\">المحتوى والطريقة على مقاسهم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It is important to understand and be aware of your audience. You should tailor the content and the mode of communication to suit their features, which include their interests and beliefs, their background, their roles and their personalities. Assuming that they share your views and your background knowledge may lead to misunderstandings. Prepare thoroughly before communicating with people you have just met and who may be from a different context.</p>\n  </div>\n  <div class=\"ar\">مهم إنك تفهم جمهورك وتكون واعي بيه. ولازم تفصّل المحتوى وطريقة الاتصال على مقاس خصائصهم، وهي اهتماماتهم ومعتقداتهم، وخلفيتهم، وأدوارهم، وشخصياتهم. وافتراض إنهم شايعين نفس وجهات نظرك وخلفيتك ممكن يؤدي لسوء فهم. واستعد كويس قبل ما تتكلم مع ناس لسه قابلتهم وممكن يكونوا من سياق مختلف.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Feature</th><th>Why it changes your message</th></tr>\n    <tr><td>Interests and beliefs</td><td class=\"mono\">what they care about and accept</td></tr>\n    <tr><td>Background</td><td class=\"mono\">what they already know</td></tr>\n    <tr><td>Roles</td><td class=\"mono\">their position in the situation</td></tr>\n    <tr><td>Personalities</td><td class=\"mono\">how they prefer to be addressed</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last two sentences are the exam point: the danger is assuming the audience shares your views, and the remedy is preparation before the first contact.</p>\n  </div>\n  <div class=\"ar\">آخر جملتين هما نقطة الامتحان: الخطر إنك تفترض إن الجمهور شايل نفس وجهات نظرك، والعلاج هو الاستعداد قبل أول تواصل.</div>\n</div>"
    },
    {
     "id": "stakeholders",
     "title": "البيئة الخارجية وأصحاب المصلحة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>External environment and internal stakeholders <span class=\"g\">البيئة الخارجية وأصحاب المصلحة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.11</span>\n  <span class=\"lead\">مين برّه ومين جوّه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The external environment is made up of the media, banks, consultants, the general public, competitors, partner organisations, the government, suppliers and customers. The internal stakeholders are directors, management, employees, trustees and shareholders.</p>\n  </div>\n  <div class=\"ar\">البيئة الخارجية مكوّنة من الإعلام، والبنوك، والاستشاريين، والجمهور العام، والمنافسين، والمنظمات الشريكة، والحكومة، والموردين، والعملاء. وأصحاب المصلحة الداخليين هما المديرين، والإدارة، والموظفين، والأمناء، والمساهمين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Side</th><th>Who</th></tr>\n    <tr><td>External</td><td class=\"mono\">media, banks, consultants, general public</td></tr>\n    <tr><td>External</td><td class=\"mono\">competitors, partner organisations, government</td></tr>\n    <tr><td>External</td><td class=\"mono\">suppliers, customers</td></tr>\n    <tr><td>Internal</td><td class=\"mono\">directors, management, employees</td></tr>\n    <tr><td>Internal</td><td class=\"mono\">trustees, shareholders</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Nine names outside and five inside: that is the count the exam uses, and the same name is never on both lists.</p>\n  </div>\n  <div class=\"ar\">تسعة أسماء برّه وخمسة جوّه: ده العدد اللي بيستخدمه الامتحان، ونفس الاسم مابيجيش في القائمتين.</div>\n</div>"
    },
    {
     "id": "language",
     "title": "تكييف اللغة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Adapting your language <span class=\"g\">تكييف اللغة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 1 · 1.12</span>\n  <span class=\"lead\">مصطلحات تفهمها إنت بس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Follow standard grammatical rules and terminology. Avoid technical terminology and acronyms, or provide clear explanations when they are used. If you are a football fan you will understand terms such as cross, offside and long ball, but these words will seem obscure to others.</p>\n  </div>\n  <div class=\"ar\">اتبع القواعد النحوية والمصطلحات القياسية. وابعد عن المصطلحات الفنية والاختصارات، أو وفّر شرح واضح لما تستخدمها. فلو إنت مشجع كورة هتفهم كلمات زي cross و offside و long ball، لكن الكلمات دي هتبقى غامضة لناس تانية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slide carries a cartoon captioned \"Does your accountant speak your language?\", where a man delivers a sentence of jargon and a colleague answers that he understood only the \"blah blah bit\". The point is the same: jargon excludes the listener even when the sentence is correct.</p>\n  </div>\n  <div class=\"ar\">السلايد فيها كاريكاتير مكتوب عليه «هل محاسبك بيتكلم لغتك؟»، وفيه راجل بيقول جملة مصطلحات وزمايله بيردوا إنهم مافهموش غير الجزء اللي فيه «بلاه بلاه». والنقطة نفسها: المصطلحات بتستبعد المستمع حتى لو الجملة صحيحة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Rule</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Do</td><td class=\"mono\">standard grammar and terminology</td></tr>\n    <tr><td class=\"mono\">Avoid</td><td class=\"mono\">technical terminology and acronyms</td></tr>\n    <tr><td class=\"mono\">If you must use them</td><td class=\"mono\">provide clear explanations</td></tr>\n    <tr><td class=\"mono\">Example</td><td class=\"mono\">cross, offside, long ball — clear to fans only</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Communication is defined in the lecture as:",
     "qAr": "الاتصال معرّف في المحاضرة إنه:",
     "opts": [
      "only spoken words",
      "the written and spoken interaction between people who operate in some contexts",
      "the exchange of documents only",
      "a technical skill for engineers"
     ],
     "optsAr": [
      "كلام منطوق بس",
      "التفاعل المكتوب والمنطوق بين ناس بيشتغلوا في سياقات معينة",
      "تبادل مستندات بس",
      "مهارة فنية للمهندسين"
     ],
     "a": 1,
     "why": "The definition names written and spoken interaction.",
     "whyAr": "التعريف بيذكر التفاعل المكتوب والمنطوق.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Communication is also described as the art of:",
     "qAr": "الاتصال كمان موصوف إنه فن:",
     "opts": [
      "creating and sharing ideas",
      "writing reports",
      "selling products",
      "memorising speeches"
     ],
     "optsAr": [
      "خلق ومشاركة الأفكار",
      "كتابة التقارير",
      "بيع المنتجات",
      "حفظ الخطب"
     ],
     "a": 0,
     "why": "The second half of the definition.",
     "whyAr": "النص التاني من التعريف.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which of these is a type of communication in the lecture?",
     "qAr": "أنهي نوع من أنواع الاتصال مذكور في المحاضرة؟",
     "opts": [
      "three-way communication",
      "two-way communication",
      "mass-only communication",
      "written-only communication"
     ],
     "optsAr": [
      "اتصال تلاتي",
      "اتصال ثنائي الاتجاه",
      "اتصال جماهيري بس",
      "اتصال مكتوب بس"
     ],
     "a": 1,
     "why": "The lecture gives two-way and one to many.",
     "whyAr": "المحاضرة بتدي ثنائي الاتجاه ومن واحد لكثير.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "One to many communication means:",
     "qAr": "الاتصال من واحد لكثير معناه:",
     "opts": [
      "everyone sends at once",
      "a single sender with a group of receivers",
      "no receiver at all",
      "two people alternating"
     ],
     "optsAr": [
      "الكل بيبعت في نفس الوقت",
      "مُرسل واحد مع جماعة مستقبلين",
      "مفيش مستقبل خالص",
      "اتنين بيتبادلوا"
     ],
     "a": 1,
     "why": "A lecture or presentation has that shape.",
     "whyAr": "المحاضرة أو العرض ليهم الشكل ده.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "Which is NOT listed as a benefit of effective communication?",
     "qAr": "أنهي واحدة مش من فوايد الاتصال الفعّال؟",
     "opts": [
      "quicker problem solving",
      "better decision making",
      "higher salary automatically",
      "steady work flow"
     ],
     "optsAr": [
      "حل مشاكل أسرع",
      "قرارات أحسن",
      "راتب أعلى أوتوماتيك",
      "سير عمل منتظم"
     ],
     "a": 2,
     "why": "The five benefits do not include salary.",
     "whyAr": "الخمس فوايد مافيهمش الراتب.",
     "sec": "benefits"
    },
    {
     "type": "mc",
     "q": "Effective communication helps you meet your goals by:",
     "qAr": "الاتصال الفعّال بيساعدك تحقق أهدافك عن طريق:",
     "opts": [
      "getting your ideas and proposals accepted",
      "avoiding all meetings",
      "writing shorter e-mails",
      "speaking less"
     ],
     "optsAr": [
      "إن أفكارك ومقترحاتك تتقبل",
      "تجنّب كل الاجتماعات",
      "إيميلات أقصر",
      "كلام أقل"
     ],
     "a": 0,
     "why": "Acceptance of ideas is the fifth benefit.",
     "whyAr": "قبول الأفكار هو الفايدة الخامسة.",
     "sec": "benefits"
    },
    {
     "type": "mc",
     "q": "Which is step 1 of the four steps of the course?",
     "qAr": "أنهي الخطوة الأولى من الأربع خطوات؟",
     "opts": [
      "presentations",
      "face-to-face and virtual meetings",
      "social media",
      "online tools"
     ],
     "optsAr": [
      "العروض",
      "الاجتماعات المباشرة والافتراضية",
      "السوشيال ميديا",
      "الأدوات الأونلاين"
     ],
     "a": 1,
     "why": "Meetings come first, then presentations.",
     "whyAr": "الاجتماعات الأول وبعدها العروض.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "Step 3 of the course covers:",
     "qAr": "الخطوة التالتة بتغطي:",
     "opts": [
      "e-mail and social media",
      "written documents",
      "meetings",
      "presentations"
     ],
     "optsAr": [
      "الإيميل والسوشيال ميديا",
      "المستندات المكتوبة",
      "الاجتماعات",
      "العروض"
     ],
     "a": 0,
     "why": "Step 3 is e-mail and social media.",
     "whyAr": "الخطوة التالتة هي الإيميل والسوشيال ميديا.",
     "sec": "steps"
    },
    {
     "type": "mc",
     "q": "In the communication cycle the sender is called the:",
     "qAr": "في دورة الاتصال المُرسل اسمه:",
     "opts": [
      "channel",
      "source",
      "feedback",
      "context"
     ],
     "optsAr": [
      "القناة",
      "المصدر",
      "التغذية الراجعة",
      "السياق"
     ],
     "a": 1,
     "why": "The sender is the source of communication.",
     "whyAr": "المُرسل هو مصدر الاتصال.",
     "sec": "cycle"
    },
    {
     "type": "mc",
     "q": "Encoding means:",
     "qAr": "الـ encoding معناه:",
     "opts": [
      "receiving the message accurately",
      "turning the message into a format that can be shared",
      "choosing the meeting time",
      "reading the reply"
     ],
     "optsAr": [
      "استقبال الرسالة بدقة",
      "تحويل الرسالة لصيغة ينفع تشاركها",
      "اختيار وقت الاجتماع",
      "قراءة الرد"
     ],
     "a": 1,
     "why": "That is the definition of encoding.",
     "whyAr": "ده تعريف الـ encoding.",
     "sec": "encoding"
    },
    {
     "type": "mc",
     "q": "A message can be encoded through:",
     "qAr": "الرسالة ينفع تتشفّر عن طريق:",
     "opts": [
      "sounds and written words only",
      "sounds, written words, images, video, spoken language and body language",
      "e-mail only",
      "printed documents only"
     ],
     "optsAr": [
      "أصوات وكلمات مكتوبة بس",
      "أصوات وكلمات مكتوبة وصور وفيديو ولغة منطوقة ولغة جسد",
      "إيميل بس",
      "مستندات مطبوعة بس"
     ],
     "a": 1,
     "why": "The lecture lists all of these encodings.",
     "whyAr": "المحاضرة بتذكر كل الطرق دي.",
     "sec": "cycle"
    },
    {
     "type": "mc",
     "q": "Noise in the communication cycle is:",
     "qAr": "الضجيج في دورة الاتصال هو:",
     "opts": [
      "loud sound in the room only",
      "interference on the message",
      "a slow internet connection only",
      "the feedback"
     ],
     "optsAr": [
      "صوت عالي في الأوضة بس",
      "تدخّل في الرسالة",
      "إنترنت بطيء بس",
      "التغذية الراجعة"
     ],
     "a": 1,
     "why": "Noise is any interference on the message.",
     "whyAr": "الضجيج أي تدخّل في الرسالة.",
     "sec": "cycle"
    },
    {
     "type": "mc",
     "q": "Context in communication is:",
     "qAr": "السياق في الاتصال هو:",
     "opts": [
      "the room size",
      "the situation in which you are communicating",
      "the number of listeners",
      "the length of the message"
     ],
     "optsAr": [
      "حجم الأوضة",
      "الموقف اللي بتتواصل فيه",
      "عدد المستمعين",
      "طول الرسالة"
     ],
     "a": 1,
     "why": "Context is the situation of the exchange.",
     "whyAr": "السياق هو موقف التبادل.",
     "sec": "cycle"
    },
    {
     "type": "mc",
     "q": "Feedback in the cycle is drawn as:",
     "qAr": "التغذية الراجعة في الرسم بتظهر كـ:",
     "opts": [
      "a straight line to the receiver",
      "an arrow returning to the source",
      "a box between message and channel",
      "a label on the channel"
     ],
     "optsAr": [
      "خط مستقيم للمستقبل",
      "سهم راجع للمصدر",
      "مربع بين الرسالة والقناة",
      "علامة على القناة"
     ],
     "a": 1,
     "why": "The loop closes back to the source.",
     "whyAr": "الحلقة بتقفل راجعة للمصدر.",
     "sec": "cycle"
    },
    {
     "type": "mc",
     "q": "To be a good source you must know:",
     "qAr": "عشان تكون مصدر جيد لازم تعرف:",
     "opts": [
      "only the topic",
      "what you want, why you are communicating, and the result you expect",
      "only the audience age",
      "the meeting room"
     ],
     "optsAr": [
      "الموضوع بس",
      "إنت عايز إيه وليه بتتواصل والنتيجة المتوقعة",
      "سن الجمهور بس",
      "قاعة الاجتماع"
     ],
     "a": 1,
     "why": "The source answers four questions.",
     "whyAr": "المصدر بيجاوب أربع أسئلة.",
     "sec": "source"
    },
    {
     "type": "mc",
     "q": "Without the message:",
     "qAr": "من غير الرسالة:",
     "opts": [
      "communication still happens",
      "there is no cause for communication",
      "the channel is empty",
      "feedback stops"
     ],
     "optsAr": [
      "الاتصال بيحصل برضه",
      "مفيش سبب للاتصال",
      "القناة فاضية",
      "التغذية الراجعة بتقف"
     ],
     "a": 1,
     "why": "The lecture states it directly.",
     "whyAr": "المحاضرة بتقولها مباشرة.",
     "sec": "message"
    },
    {
     "type": "mc",
     "q": "Before starting a communication you should:",
     "qAr": "قبل ما تبدأ اتصال لازم:",
     "opts": [
      "summarize the information you need to share",
      "pick a long channel",
      "write the agenda",
      "count the audience"
     ],
     "optsAr": [
      "تلخّص المعلومة اللي محتاج تشاركها",
      "تختار قناة طويلة",
      "تكتب الأجندة",
      "تعد الجمهور"
     ],
     "a": 0,
     "why": "Preparation is summarizing the information.",
     "whyAr": "الاستعداد هو تلخيص المعلومة.",
     "sec": "message"
    },
    {
     "type": "mc",
     "q": "Encoding requires:",
     "qAr": "الـ encoding بيحتاج:",
     "opts": [
      "knowing the audience and giving all the information they need",
      "speaking loudly",
      "using technical terms",
      "a written channel"
     ],
     "optsAr": [
      "معرفة الجمهور وتوفير كل المعلومات اللي محتاجينها",
      "الكلام بصوت عالي",
      "استخدام مصطلحات فنية",
      "قناة مكتوبة"
     ],
     "a": 0,
     "why": "Both requirements are named in the slide.",
     "whyAr": "الشرطين مذكورين في السلايد.",
     "sec": "encoding"
    },
    {
     "type": "mc",
     "q": "Audience features you should tailor to include:",
     "qAr": "خصائص الجمهور اللي تفصّل عليها تشمل:",
     "opts": [
      "interests and beliefs, background, roles and personalities",
      "height and weight",
      "salary and address",
      "device type"
     ],
     "optsAr": [
      "الاهتمامات والمعتقدات والخلفية والأدوار والشخصيات",
      "الطول والوزن",
      "الراتب والعنوان",
      "نوع الجهاز"
     ],
     "a": 0,
     "why": "Those four are listed in the slide.",
     "whyAr": "الأربعة دول مذكورين في السلايد.",
     "sec": "audience"
    },
    {
     "type": "mc",
     "q": "Assuming the audience shares your views:",
     "qAr": "افتراض إن الجمهور شايل نفس وجهات نظرك:",
     "opts": [
      "speeds up communication",
      "may lead to misunderstandings",
      "is recommended",
      "is required for feedback"
     ],
     "optsAr": [
      "بيسرّع الاتصال",
      "ممكن يؤدي لسوء فهم",
      "مستحسن",
      "مطلوب للتغذية الراجعة"
     ],
     "a": 1,
     "why": "The slide warns against it.",
     "whyAr": "السلايد بتحذّر منه.",
     "sec": "audience"
    },
    {
     "type": "mc",
     "q": "Which is part of the external environment?",
     "qAr": "أنهي واحد من البيئة الخارجية؟",
     "opts": [
      "employees",
      "shareholders",
      "suppliers",
      "directors"
     ],
     "optsAr": [
      "الموظفين",
      "المساهمين",
      "الموردين",
      "المديرين"
     ],
     "a": 2,
     "why": "Suppliers are external; the other three are internal.",
     "whyAr": "الموردين خارجيين والتلاتة التانية داخليين.",
     "sec": "stakeholders"
    },
    {
     "type": "mc",
     "q": "Which is an internal stakeholder?",
     "qAr": "أنهي واحد من أصحاب المصلحة الداخليين؟",
     "opts": [
      "competitors",
      "trustees",
      "the general public",
      "the media"
     ],
     "optsAr": [
      "المنافسين",
      "الأمناء",
      "الجمهور العام",
      "الإعلام"
     ],
     "a": 1,
     "why": "Trustees are internal.",
     "whyAr": "الأمناء داخليين.",
     "sec": "stakeholders"
    },
    {
     "type": "mc",
     "q": "Technical terminology and acronyms should be:",
     "qAr": "المصطلحات الفنية والاختصارات لازم:",
     "opts": [
      "used as much as possible",
      "avoided, or explained clearly when used",
      "written in English only",
      "replaced by images"
     ],
     "optsAr": [
      "تستخدم قد ما يمكن",
      "تتجنب أو تتشرح بوضوح لما تستخدم",
      "تتكتب بالإنجليزي بس",
      "تتبدل بصور"
     ],
     "a": 1,
     "why": "Avoid them, or explain them.",
     "whyAr": "تتجنبها أو تشرحها.",
     "sec": "language"
    },
    {
     "type": "mc",
     "q": "The football example (cross, offside, long ball) shows that:",
     "qAr": "مثال الكورة (cross, offside, long ball) بيوضّح إن:",
     "opts": [
      "sports language is always clear",
      "familiar terms seem obscure to people outside the field",
      "jargon is necessary",
      "short words are better"
     ],
     "optsAr": [
      "لغة الرياضة دايمًا واضحة",
      "المصطلحات المألوفة تبقى غامضة لناس بره المجال",
      "المصطلحات ضرورية",
      "الكلمات القصيرة أفضل"
     ],
     "a": 1,
     "why": "The point is exclusion of the listener.",
     "whyAr": "النقطة هي استبعاد المستمع.",
     "sec": "language"
    }
   ]
  },
  {
   "n": 2,
   "id": "l2",
   "title": "دورة الاتصال وعوائقها",
   "en": "The Communication Cycle",
   "kicker": "Communication Skills · Lecture 2",
   "h1": "دورة الاتصال: القناة والفك والتغذية الراجعة والعوائق",
   "sub": "القناة، وفك الرسالة، والمستقبل، والتغذية الراجعة، والسياق، وعوائق الاتصال، والمنظورات، واللغة كفلتر، والخبرة السابقة، والمشاعر، والبيئة.",
   "sections": [
    {
     "id": "channel",
     "title": "القناة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Channel <span class=\"g\">القناة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.1</span>\n  <span class=\"lead\">الوسيلة على حسب الرسالة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The channel is the method or methods used to convey your message. The channel you use depends on the type of message. The lecture lists face to face conversation, video conference, telephone calls and written communication such as e-mails, and it states that each channel has its advantages and disadvantages.</p>\n  </div>\n  <div class=\"ar\">القناة هي الوسيلة أو الوسايل اللي بتوصّل بيها رسالتك. والقناة اللي تستخدمها بتعتمد على نوع الرسالة. والمحاضرة بتذكر المحادثة المباشرة، ومؤتمر الفيديو، والمكالمات التليفونية، والاتصال المكتوب زي الإيميلات، وبتقول إن كل قناة ليها مميزات وعيوب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Channel</th><th>Advantage</th><th>Disadvantage</th></tr>\n    <tr><td>Face to face</td><td class=\"mono\">immediate, rich in cues</td><td class=\"mono\">needs both people present</td></tr>\n    <tr><td>Video conference</td><td class=\"mono\">distance plus visual cues</td><td class=\"mono\">depends on the connection</td></tr>\n    <tr><td>Telephone</td><td class=\"mono\">fast and personal</td><td class=\"mono\">no visual cues</td></tr>\n    <tr><td>Written (e-mail)</td><td class=\"mono\">a record you can keep</td><td class=\"mono\">no tone of voice, slower feedback</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exam question here is never \"which channel is best\" in general. It is \"which channel fits this message\", so the message type decides.</p>\n  </div>\n  <div class=\"ar\">سؤال الامتحان هنا مش «أنهي قناة أحسن» بشكل عام. السؤال «أنهي قناة تناسب الرسالة دي»، فنوع الرسالة هو اللي بيحسم.</div>\n</div>"
    },
    {
     "id": "decoding",
     "title": "فك الرسالة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Decoding <span class=\"g\">فك الرسالة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.2</span>\n  <span class=\"lead\">الاستقبال الدقيق.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Decoding is the process of receiving the message accurately. It requires that the audience has the means to understand the content. Decoding the message successfully needs the ability to read and comprehend, listening actively, and asking clarifying questions.</p>\n  </div>\n  <div class=\"ar\">الـ decoding هو عملية استقبال الرسالة بدقة. وبيحتاج إن الجمهور عنده الوسائل اللي تخليه يفهم المحتوى. وفك الرسالة بنجاح محتاج القدرة على القراءة والفهم، والاستماع النشط، وسؤال أسئلة توضيحية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Requirement</th><th>What it adds</th></tr>\n    <tr><td>Ability to read and comprehend</td><td class=\"mono\">the content is understood, not just received</td></tr>\n    <tr><td>Listen actively</td><td class=\"mono\">attention, not only hearing</td></tr>\n    <tr><td>Ask clarifying questions</td><td class=\"mono\">confirm instead of guessing</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Encoding and decoding are the same idea from two sides: the sender turns the idea into a format, the receiver turns the format back into an idea. If the two formats do not match, the message arrives but the meaning does not.</p>\n  </div>\n  <div class=\"ar\">الـ encoding والـ decoding نفس الفكرة من اتجاهين: المُرسل بيحوّل الفكرة لصيغة، والمستقبل بيرجّع الصيغة لفكرة. ولو الصيغتين مش متطابقتين، الرسالة بتوصل لكن المعنى مابيوصلش.</div>\n</div>"
    },
    {
     "id": "receiver",
     "title": "المستقبل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Receiver <span class=\"g\">المستقبل</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.3</span>\n  <span class=\"lead\">بيرد على قد توقعاته.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The receiver of the message will think about it through his own individual expectations, opinions and perspectives. To increase the chances of getting your expected response, address your audience&#39;s concerns and specific business.</p>\n  </div>\n  <div class=\"ar\">مستقبل الرسالة بيفكر فيها من خلال توقعاته وآرائه ومنظوره الشخصي. وعشان تزوّد فرص إنك تاخد الرد اللي متوقعه، خاطب اهتمامات جمهورك وشغله المحدد.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Point</th><th>Detail</th></tr>\n    <tr><td>The receiver thinks through</td><td class=\"mono\">own expectations, opinions, perspectives</td></tr>\n    <tr><td>To get your expected response</td><td class=\"mono\">address their concerns and their business</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is why the same message gets two different replies from two people. The reply reflects the receiver&#39;s frame, not only your words.</p>\n  </div>\n  <div class=\"ar\">وعشان كده نفس الرسالة بتاخد ردين مختلفين من شخصين. الرد بيعكس إطار المستقبل، مش كلامك بس.</div>\n</div>"
    },
    {
     "id": "feedback",
     "title": "التغذية الراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Feedback <span class=\"g\">التغذية الراجعة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.4</span>\n  <span class=\"lead\">قياس النجاح والتصحيح.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Feedback lets you gauge how successful you were at communicating, and it offers a chance to adjust your communication process for the future. You can read body language and ask questions to ensure understanding, and check whether the expected result is obtained.</p>\n  </div>\n  <div class=\"ar\">التغذية الراجعة بتخليك تقيس إنت نجحت قد إيه في الاتصال، وبتديك فرصة تعدّل طريقة اتصالك بعد كده. وتقدر تقرأ لغة الجسد وتسأل أسئلة عشان تتأكد من الفهم، وتشوف إذا كانت النتيجة المتوقعة اتحققت ولا لأ.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>What feedback does</th><th>Detail</th></tr>\n    <tr><td>Gauge</td><td class=\"mono\">how successful the communication was</td></tr>\n    <tr><td>Adjust</td><td class=\"mono\">the process for the future</td></tr>\n    <tr><td>Read</td><td class=\"mono\">body language</td></tr>\n    <tr><td>Ask</td><td class=\"mono\">questions to ensure understanding</td></tr>\n    <tr><td>Check</td><td class=\"mono\">whether the expected result was obtained</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Feedback is not only a reply in words. Silence, a confused face or a question all count, and each one tells you something different about what was understood.</p>\n  </div>\n  <div class=\"ar\">التغذية الراجعة مش رد بالكلام بس. السكوت أو وش مش فاهم أو سؤال كلهم بيتحسبوا، وكل واحد بيقولك حاجة مختلفة عن اللي اتفهم.</div>\n</div>"
    },
    {
     "id": "context",
     "title": "السياق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Context <span class=\"g\">السياق</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.5</span>\n  <span class=\"lead\">بيحدد النبرة والأسلوب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Context is the situation in which you are communicating. It involves the environment of the sender and the receiver, and the relationship between the sender and the audience. The context helps determine the tone and style of your communication.</p>\n  </div>\n  <div class=\"ar\">السياق هو الموقف اللي بتتواصل فيه. وبيشمل بيئة المُرسل والمستقبل، والعلاقة بين المُرسل والجمهور. والسياق بيساعد في تحديد نبرة وأسلوب اتصالك.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Context</td><td class=\"mono\">the situation you communicate in</td></tr>\n    <tr><td>Element 1</td><td class=\"mono\">the environment of the sender and the receiver</td></tr>\n    <tr><td>Element 2</td><td class=\"mono\">the relationship between the sender and the audience</td></tr>\n    <tr><td>Effect</td><td class=\"mono\">it determines the tone and style</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Same words, two contexts: asking a colleague for a file and asking your manager are not the same message, even with identical sentences.</p>\n  </div>\n  <div class=\"ar\">نفس الكلام في سياقين: طلب ملف من زميل وطلبه من مديرك مش نفس الرسالة، حتى لو الجمل نفسها.</div>\n</div>"
    },
    {
     "id": "barriers",
     "title": "عوائق الاتصال الفعّال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Barriers to effective communication <span class=\"g\">عوائق الاتصال الفعّال</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.6</span>\n  <span class=\"lead\">خمسة أشكال من الضجيج.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The transmission of messages is not always straightforward. While the receiver hears or sees the message, a series of problems act as noise: the way the message is expressed, different culture, beliefs or language, different expectations, different experiences, and different technology or communication style. Noise may limit the ability to understand or assimilate the message. Communication skills are the tools to remove these barriers.</p>\n  </div>\n  <div class=\"ar\">نقل الرسايل مش دايمًا سهل. والمستقبل ممكن يسمع أو يشوف الرسالة، لكن سلسلة مشاكل بتشتغل كضجيج: طريقة التعبير عن الرسالة، واختلاف الثقافة أو المعتقدات أو اللغة، واختلاف التوقعات، واختلاف الخبرات، واختلاف التكنولوجيا أو أسلوب الاتصال. والضجيج ممكن يحدّ من القدرة على الفهم أو الاستيعاب. ومهارات الاتصال هي الأدوات اللي بتشيل العوائق دي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Source of noise</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">the way the message is expressed</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">different culture, beliefs or language</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">different expectations</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">different experiences</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">different technology or communication style</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last sentence is the definition of the course itself: the skills in the rest of the lectures are the tools that remove these five barriers.</p>\n  </div>\n  <div class=\"ar\">الجملة الأخيرة هي تعريف المادة نفسها: المهارات اللي في باقي المحاضرات هي الأدوات اللي بتشيل العوائق الخمسة دي.</div>\n</div>"
    },
    {
     "id": "perspectives",
     "title": "المنظورات في الاتصال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Perspectives in communication <span class=\"g\">المنظورات في الاتصال</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.7</span>\n  <span class=\"lead\">الإدراك فلتر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We do not always start with the same perspective as the person we are communicating with. Our individual perceptions are the filter through which we communicate with others. The lecture gives visual perceptions as the first example, using the young woman and old woman optical illusion, one drawing that can be seen as either a young woman turning away or an old woman. Language is the second.</p>\n  </div>\n  <div class=\"ar\">مش دايمًا بنبدأ من نفس المنظور اللي بيبدأ منه الشخص اللي بنتكلم معاه. وإدراكنا الشخصي هو الفلتر اللي بنتواصل من خلاله. والمحاضرة بتدي الإدراك البصري كمثال أول، بخدعة الست الشابة والست العجوزة، رسمة واحدة ينفع تتشاف كست شابة بتبص بعيد أو كست عجوزة. واللغة هي المثال التاني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The illusion is the argument: one drawing, two correct readings, and neither viewer is wrong about what they see. Two people in one conversation can do the same thing with one message.</p>\n  </div>\n  <div class=\"ar\">الخدعة البصرية هي الحجة: رسمة واحدة وقراءتين صح، ومفيش واحد فيهم غلطان في اللي شايفه. واتنين في محادثة واحدة ممكن يعملوا نفس الحاجة برسالة واحدة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Filter</th><th>Example</th></tr>\n    <tr><td>Visual perception</td><td class=\"mono\">the young woman / old woman illusion</td></tr>\n    <tr><td>Language</td><td class=\"mono\">the same words can mean different things</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "language",
     "title": "اللغة كفلتر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Language as a filter <span class=\"g\">اللغة كفلتر</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.8</span>\n  <span class=\"lead\">نفس الكلمات، معنيين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The same words can have very different meanings depending on how we interpret them. The slide gives one sentence twice: \"A woman without her man is nothing.\" and \"A woman. Without her, man is nothing.\"</p>\n  </div>\n  <div class=\"ar\">نفس الكلمات ممكن يكون ليها معاني مختلفة جدًا حسب إزاي بنفسّرها. والسلايد بتدي جملة واحدة مرتين: «A woman without her man is nothing» و«A woman. Without her, man is nothing».</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Punctuation</th><th>What the sentence says</th></tr>\n    <tr><td class=\"mono\">A woman without her man is nothing.</td><td class=\"mono\">a woman is worthless without a man</td></tr>\n    <tr><td class=\"mono\">A woman. Without her, man is nothing.</td><td class=\"mono\">a man is worthless without a woman</td></tr>\n  </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Not one word changed. Only the punctuation and the grouping changed, and the meaning reversed. That is the strongest example in the lecture of language acting as a filter.</p>\n  </div>\n  <div class=\"ar\">مفيش كلمة اتغيرت. اللي اتغير الترقيم والتقسيم بس، والمعنى انقلب. وده أقوى مثال في المحاضرة على إن اللغة بتبقى فلتر.</div>\n</div>"
    },
    {
     "id": "factors",
     "title": "عوامل تانية بتأثر على المنظور",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Other factors affecting our perspectives <span class=\"g\">عوامل تانية بتأثر على المنظور</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.9</span>\n  <span class=\"lead\">تلاتة غير الإدراك واللغة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three more factors affect our perspectives: past experiences, feelings, and environment.</p>\n  </div>\n  <div class=\"ar\">فيه تلات عوامل تانية بتأثر على منظوراتنا: الخبرات السابقة، والمشاعر، والبيئة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Factor</th><th>What it changes</th></tr>\n    <tr><td>Past experiences</td><td class=\"mono\">what happened before shapes what you expect now</td></tr>\n    <tr><td>Feelings</td><td class=\"mono\">your mood today, and how you feel about this person</td></tr>\n    <tr><td>Environment</td><td class=\"mono\">where you are and who is around</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Add them to visual perception and language and the lecture has five filters: how you see, what words mean to you, what happened before, how you feel, and where you are.</p>\n  </div>\n  <div class=\"ar\">ضيفهم على الإدراك البصري واللغة، فالمحاضرة بتبقى فيها خمس فلاتر: إزاي بتشوف، والكلمات معناها إيه عندك، وإيه اللي حصل قبل كده، وإنت حاسس بإيه، وإنت فين.</div>\n</div>"
    },
    {
     "id": "past",
     "title": "الخبرة السابقة في الشغل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Past experience at work <span class=\"g\">الخبرة السابقة في الشغل</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.10</span>\n  <span class=\"lead\">تمانية حالات وأثرها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slide gives eight pairs: a past experience and the effect it has on the next communication. Your boss reacted negatively to this topic in the past, so you hesitate to discuss it even when it is necessary for your work. Your co-worker forgot important information several times, so you assume it will happen again and overload them with reminders. Your boss ignored your idea in the last meeting, so you do not bring up another idea that could have made an impact. You got nervous the last time you gave a presentation, so you start out even more nervous next time.</p>\n  </div>\n  <div class=\"ar\">السلايد بتدي تمانية أزواج: خبرة سابقة وأثرها على الاتصال اللي بعدها. مديرك رد بشكل سلبي على الموضوع ده قبل كده، فبتتردد تناقشه حتى لو محتاجه لشغلك. زميلك نسا معلومات مهمة كذا مرة، فبتفترض إنه هينسى تاني وبتغرقهم بالتذكيرات. مديرك تجاهل فكرتك في آخر اجتماع، فمابتعرضش فكرة تانية كان ممكن تعمل فرق. اتوترت آخر مرة عملت عرض، فبتبدأ المرة الجاية متوتر أكتر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The other four: the group reacted well to your last sales pitch, so you use a similar style for the next one. The last twenty customers rejected your new product, so you fail to offer it to the 21st customer and beyond, some of whom may have wanted it. The last e-mail you received from a colleague was rude, as you perceived it, so you send a rude e-mail in return. Your subordinate was disagreeable the last time you asked him to work overtime, so you do not ask him this time, even though he would have agreed.</p>\n  </div>\n  <div class=\"ar\">الأربعة التانية: الجماعة ردت بشكل جيد على عرض البيع الأخير، فبتستخدم نفس الأسلوب في اللي بعده. آخر عشرين عميل رفضوا المنتج الجديد، فمابتعرضوش على العميل الواحد والعشرين واللي بعده، وناس فيهم كان ممكن يكونوا عايزينه. آخر إيميل من زميل كان وقح زي ما إنت فهمته، فبترد بإيميل وقح. مرؤوسك كان متعاون بشكل سيئ آخر مرة طلبت منه يشتغل أوفر تايم، فمابتطلبش منه المرة دي، رغم إنه كان ممكن يوافق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Past experience</th><th>Effect on the next communication</th></tr>\n    <tr><td>Boss reacted negatively before</td><td class=\"mono\">you hesitate to raise the topic</td></tr>\n    <tr><td>Co-worker forgot before</td><td class=\"mono\">you overload with reminders</td></tr>\n    <tr><td>Boss ignored your idea</td><td class=\"mono\">you stop bringing ideas</td></tr>\n    <tr><td>You got nervous before</td><td class=\"mono\">you start more nervous next time</td></tr>\n    <tr><td>Pitch went well</td><td class=\"mono\">you reuse the same style</td></tr>\n    <tr><td>Twenty customers rejected</td><td class=\"mono\">you skip the 21st customer</td></tr>\n    <tr><td>A rude e-mail</td><td class=\"mono\">you answer rudely</td></tr>\n    <tr><td>Subordinate was disagreeable</td><td class=\"mono\">you stop asking him</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Four of the eight push you to do less than you should, and the e-mail row is marked with the slide&#39;s own brackets: you perceived it as rude. The perception itself is the filter.</p>\n  </div>\n  <div class=\"ar\">أربعة من التمانية بيدفعوك تعمل أقل من اللي لازم، وسطر الإيميل متعلّم في السلايد نفسه بـ«إنت فهمته وقح». والإدراك نفسه هو الفلتر.</div>\n</div>"
    },
    {
     "id": "feelings",
     "title": "المشاعر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Feelings <span class=\"g\">المشاعر</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.11</span>\n  <span class=\"lead\">مزاجك النهاردة ورأيك في الشخص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Feelings have two aspects. The first aspect is the way that you feel in a given day. The second aspect refers to how you feel about a specific person.</p>\n  </div>\n  <div class=\"ar\">المشاعر ليها جانبين. الجانب الأول هو إحساسك في يوم معين. والجانب التاني هو إحساسك ناحية شخص معين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Aspect</th><th>Detail</th></tr>\n    <tr><td>Aspect 1</td><td class=\"mono\">how you feel on a given day</td></tr>\n    <tr><td>Aspect 2</td><td class=\"mono\">how you feel about a specific person</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The first is temporary and changes the same message from morning to evening. The second is about the relationship, and it is the one that lasts.</p>\n  </div>\n  <div class=\"ar\">الأول مؤقت وبيغيّر نفس الرسالة من الصبح للمسا. والتاني عن العلاقة، وهو اللي بيفضل.</div>\n</div>"
    },
    {
     "id": "environment",
     "title": "البيئة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Environment <span class=\"g\">البيئة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 2 · 2.12</span>\n  <span class=\"lead\">بتتكلم بشكل مختلف حسب المكان والناس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We communicate differently in different environments. The slide asks four questions: colleagues or friends? Subordinates or boss? Strangers or people you know well? And the place you are in.</p>\n  </div>\n  <div class=\"ar\">بنتواصل بشكل مختلف في بيئات مختلفة. والسلايد بتسأل أربع أسئلة: زمايل ولا أصحاب؟ مرؤوسين ولا مدير؟ غربا ولا ناس تعرفهم كويس؟ والمكان اللي إنت فيه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question</th><th>What changes</th></tr>\n    <tr><td>Colleagues or friends?</td><td class=\"mono\">the relationship decides the tone</td></tr>\n    <tr><td>Subordinates or boss?</td><td class=\"mono\">the direction of the relationship changes the words</td></tr>\n    <tr><td>Strangers or people you know well?</td><td class=\"mono\">shared background or none</td></tr>\n    <tr><td>The place you are in</td><td class=\"mono\">the setting itself</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>These four questions are the same idea as context in section 5, seen from the sender&#39;s side: the relationship and the place decide the tone and the style.</p>\n  </div>\n  <div class=\"ar\">الأربع أسئلة دول نفس فكرة السياق في القسم الخامس، لكن من ناحية المُرسل: العلاقة والمكان هما اللي بيحددوا النبرة والأسلوب.</div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The channel of communication is:",
     "qAr": "قناة الاتصال هي:",
     "opts": [
      "the message itself",
      "the method or methods used to convey your message",
      "the receiver's reply",
      "the noise"
     ],
     "optsAr": [
      "الرسالة نفسها",
      "الطريقة أو الطرق اللي بتوصّل بيها رسالتك",
      "رد المستقبل",
      "الضجيج"
     ],
     "a": 1,
     "why": "The channel is the method of conveying.",
     "whyAr": "القناة هي طريقة التوصيل.",
     "sec": "channel"
    },
    {
     "type": "mc",
     "q": "The channel you use depends on:",
     "qAr": "القناة اللي تستخدمها بتعتمد على:",
     "opts": [
      "the time of day",
      "the type of message",
      "the number of words",
      "your age"
     ],
     "optsAr": [
      "وقت اليوم",
      "نوع الرسالة",
      "عدد الكلمات",
      "سنّك"
     ],
     "a": 1,
     "why": "The slide says it depends on the type of message.",
     "whyAr": "السلايد بتقول إنها بتعتمد على نوع الرسالة.",
     "sec": "channel"
    },
    {
     "type": "mc",
     "q": "Which is true about channels?",
     "qAr": "أنهي جملة صح عن القنوات؟",
     "opts": [
      "every channel is equally good",
      "each channel has its advantages and disadvantages",
      "written channels have no disadvantages",
      "telephone has visual cues"
     ],
     "optsAr": [
      "كل القنوات زي بعض",
      "كل قناة ليها مميزات وعيوب",
      "القنوات المكتوبة مالهاش عيوب",
      "التليفون فيه إشارات بصرية"
     ],
     "a": 1,
     "why": "The lecture states it for each channel.",
     "whyAr": "المحاضرة بتقولها لكل قناة.",
     "sec": "channel"
    },
    {
     "type": "mc",
     "q": "Decoding is the process of:",
     "qAr": "الـ decoding هو عملية:",
     "opts": [
      "sending the message",
      "receiving the message accurately",
      "choosing the channel",
      "writing the agenda"
     ],
     "optsAr": [
      "إرسال الرسالة",
      "استقبال الرسالة بدقة",
      "اختيار القناة",
      "كتابة الأجندة"
     ],
     "a": 1,
     "why": "Decoding is accurate reception.",
     "whyAr": "الـ decoding استقبال دقيق.",
     "sec": "decoding"
    },
    {
     "type": "mc",
     "q": "Successful decoding needs:",
     "qAr": "فك الرسالة بنجاح محتاج:",
     "opts": [
      "reading and comprehending, active listening, clarifying questions",
      "speaking loudly",
      "a written channel",
      "a short message"
     ],
     "optsAr": [
      "قراءة وفهم، واستماع نشط، وأسئلة توضيحية",
      "كلام بصوت عالي",
      "قناة مكتوبة",
      "رسالة قصيرة"
     ],
     "a": 0,
     "why": "Those three are listed.",
     "whyAr": "التلاتة دول مذكورين.",
     "sec": "decoding"
    },
    {
     "type": "mc",
     "q": "The receiver thinks about the message through:",
     "qAr": "المستقبل بيفكر في الرسالة من خلال:",
     "opts": [
      "the channel only",
      "own expectations, opinions and perspectives",
      "the sender's notes",
      "the agenda"
     ],
     "optsAr": [
      "القناة بس",
      "توقعاته وآرائه ومنظوره",
      "ملاحظات المُرسل",
      "الأجندة"
     ],
     "a": 1,
     "why": "Individual expectations, opinions, perspectives.",
     "whyAr": "توقعات وآراء ومنظور شخصي.",
     "sec": "receiver"
    },
    {
     "type": "mc",
     "q": "To increase the chance of your expected response you should:",
     "qAr": "عشان تزوّد فرص الرد اللي متوقعه لازم:",
     "opts": [
      "send a longer message",
      "address the audience's concerns and specific business",
      "avoid feedback",
      "use more channels"
     ],
     "optsAr": [
      "تبعت رسالة أطول",
      "تخاطب اهتمامات الجمهور وشغله المحدد",
      "تتجنب التغذية الراجعة",
      "تستخدم قنوات أكتر"
     ],
     "a": 1,
     "why": "Address their concerns and business.",
     "whyAr": "خاطب اهتماماتهم وشغلهم.",
     "sec": "receiver"
    },
    {
     "type": "mc",
     "q": "Feedback lets you:",
     "qAr": "التغذية الراجعة بتخليك:",
     "opts": [
      "gauge how successful you were",
      "skip the channel",
      "change the message",
      "avoid questions"
     ],
     "optsAr": [
      "تقيس إنت نجحت قد إيه",
      "تتخطى القناة",
      "تغيّر الرسالة",
      "تتجنب الأسئلة"
     ],
     "a": 0,
     "why": "It measures success and allows adjustment.",
     "whyAr": "بتقيس النجاح وتسمح بالتعديل.",
     "sec": "feedback"
    },
    {
     "type": "mc",
     "q": "Ways to get feedback include:",
     "qAr": "طرق الحصول على تغذية راجعة تشمل:",
     "opts": [
      "reading body language and asking questions",
      "speaking faster",
      "using jargon",
      "avoiding the audience"
     ],
     "optsAr": [
      "قراءة لغة الجسد وسؤال أسئلة",
      "الكلام أسرع",
      "استخدام المصطلحات",
      "تجنّب الجمهور"
     ],
     "a": 0,
     "why": "Body language and questions ensure understanding.",
     "whyAr": "لغة الجسد والأسئلة بتتأكد من الفهم.",
     "sec": "feedback"
    },
    {
     "type": "mc",
     "q": "Context involves:",
     "qAr": "السياق بيشمل:",
     "opts": [
      "the environment of sender and receiver, and their relationship",
      "the number of words",
      "the software used",
      "the meeting agenda"
     ],
     "optsAr": [
      "بيئة المُرسل والمستقبل، والعلاقة بينهم",
      "عدد الكلمات",
      "البرنامج المستخدم",
      "أجندة الاجتماع"
     ],
     "a": 0,
     "why": "Both elements are named.",
     "whyAr": "العنصرين مذكورين.",
     "sec": "context"
    },
    {
     "type": "mc",
     "q": "Context helps determine:",
     "qAr": "السياق بيساعد في تحديد:",
     "opts": [
      "the tone and style",
      "the channel cost",
      "the number of receivers",
      "the message length"
     ],
     "optsAr": [
      "النبرة والأسلوب",
      "تكلفة القناة",
      "عدد المستقبلين",
      "طول الرسالة"
     ],
     "a": 0,
     "why": "The slide says tone and style.",
     "whyAr": "السلايد بتقول النبرة والأسلوب.",
     "sec": "context"
    },
    {
     "type": "mc",
     "q": "Which is a source of noise listed in the lecture?",
     "qAr": "أنهي واحد من مصادر الضجيج المذكورة؟",
     "opts": [
      "different expectations",
      "the channel name",
      "the room number",
      "the message length"
     ],
     "optsAr": [
      "اختلاف التوقعات",
      "اسم القناة",
      "رقم الأوضة",
      "طول الرسالة"
     ],
     "a": 0,
     "why": "Expectations are one of the five.",
     "whyAr": "التوقعات واحدة من الخمسة.",
     "sec": "barriers"
    },
    {
     "type": "mc",
     "q": "Noise may:",
     "qAr": "الضجيج ممكن:",
     "opts": [
      "improve understanding",
      "limit the ability to understand or assimilate the message",
      "change the channel",
      "remove barriers"
     ],
     "optsAr": [
      "يحسّن الفهم",
      "يحدّ من القدرة على الفهم أو الاستيعاب",
      "يغيّر القناة",
      "يشيل العوائق"
     ],
     "a": 1,
     "why": "Noise limits understanding.",
     "whyAr": "الضجيج بيحدّ من الفهم.",
     "sec": "barriers"
    },
    {
     "type": "mc",
     "q": "Communication skills are described as:",
     "qAr": "مهارات الاتصال موصوفة إنها:",
     "opts": [
      "the tools to remove barriers",
      "the barriers themselves",
      "a type of channel",
      "a form of feedback"
     ],
     "optsAr": [
      "الأدوات اللي بتشيل العوائق",
      "العوائق نفسها",
      "نوع من القنوات",
      "شكل من التغذية الراجعة"
     ],
     "a": 0,
     "why": "They are the tools against barriers.",
     "whyAr": "هي الأدوات ضد العوائق.",
     "sec": "barriers"
    },
    {
     "type": "mc",
     "q": "Our individual perceptions are described as:",
     "qAr": "إدراكنا الشخصي موصوف إنه:",
     "opts": [
      "the filter through which we communicate",
      "the channel",
      "the feedback",
      "the message"
     ],
     "optsAr": [
      "الفلتر اللي بنتواصل من خلاله",
      "القناة",
      "التغذية الراجعة",
      "الرسالة"
     ],
     "a": 0,
     "why": "Perceptions act as a filter.",
     "whyAr": "الإدراك بيشتغل كفلتر.",
     "sec": "perspectives"
    },
    {
     "type": "mc",
     "q": "The young woman / old woman drawing is used to show:",
     "qAr": "رسمة الست الشابة والعجوزة بتستخدم عشان توضّح:",
     "opts": [
      "visual perception as a filter",
      "the channel choice",
      "how to write an agenda",
      "feedback types"
     ],
     "optsAr": [
      "الإدراك البصري كفلتر",
      "اختيار القناة",
      "كتابة الأجندة",
      "أنواع التغذية الراجعة"
     ],
     "a": 0,
     "why": "It is the visual perception example.",
     "whyAr": "هي مثال الإدراك البصري.",
     "sec": "perspectives"
    },
    {
     "type": "mc",
     "q": "The sentence 'A woman without her man is nothing' against 'A woman. Without her, man is nothing.' shows:",
     "qAr": "الجملتين بتوضّحوا:",
     "opts": [
      "grammar rules",
      "how the same words can mean different things",
      "the best channel",
      "how to give feedback"
     ],
     "optsAr": [
      "قواعد النحو",
      "إن نفس الكلمات ممكن يكون ليها معاني مختلفة",
      "أحسن قناة",
      "إزاي تدّي تغذية راجعة"
     ],
     "a": 1,
     "why": "Language acts as a filter.",
     "whyAr": "اللغة بتشتغل كفلتر.",
     "sec": "language"
    },
    {
     "type": "mc",
     "q": "What changed between the two sentences?",
     "qAr": "إيه اللي اتغير بين الجملتين؟",
     "opts": [
      "the words",
      "the punctuation and grouping",
      "the language",
      "the channel"
     ],
     "optsAr": [
      "الكلمات",
      "الترقيم والتقسيم",
      "اللغة",
      "القناة"
     ],
     "a": 1,
     "why": "Not one word changed.",
     "whyAr": "مفيش كلمة اتغيرت.",
     "sec": "language"
    },
    {
     "type": "mc",
     "q": "Which three factors affect our perspectives?",
     "qAr": "أنهي تلات عوامل بتأثر على منظوراتنا؟",
     "opts": [
      "past experiences, feelings, environment",
      "channel, feedback, context",
      "encoding, decoding, noise",
      "speaking, listening, writing"
     ],
     "optsAr": [
      "الخبرات السابقة والمشاعر والبيئة",
      "القناة والتغذية الراجعة والسياق",
      "الترميز والفك والضجيج",
      "الكلام والاستماع والكتابة"
     ],
     "a": 0,
     "why": "Those three are listed in slide 21.",
     "whyAr": "التلاتة دول مذكورين في السلايد ٢١.",
     "sec": "factors"
    },
    {
     "type": "mc",
     "q": "If your boss ignored your idea in the last meeting, the past experience effect is:",
     "qAr": "لو مديرك تجاهل فكرتك في آخر اجتماع، أثر الخبرة السابقة إنك:",
     "opts": [
      "you bring more ideas",
      "you do not bring up another idea",
      "you change the channel",
      "you ask for feedback"
     ],
     "optsAr": [
      "بتعرض أفكار أكتر",
      "مابتعرضش فكرة تانية",
      "بتغيّر القناة",
      "بتطلب تغذية راجعة"
     ],
     "a": 1,
     "why": "You stop offering ideas that could have made an impact.",
     "whyAr": "بتبطّل تعرض أفكار كان ممكن تعمل فرق.",
     "sec": "past"
    },
    {
     "type": "mc",
     "q": "The last twenty customers rejected your product. The effect is:",
     "qAr": "آخر عشرين عميل رفضوا المنتج. الأثر إنك:",
     "opts": [
      "offer it more",
      "fail to offer it to the 21st customer",
      "change the price",
      "change the message"
     ],
     "optsAr": [
      "بتعرضه أكتر",
      "مابتعرضوش على العميل ٢١",
      "بتغيّر السعر",
      "بتغيّر الرسالة"
     ],
     "a": 1,
     "why": "Some of those later customers may have wanted it.",
     "whyAr": "ناس من العملاء اللي بعدهم كان ممكن يكونوا عايزينه.",
     "sec": "past"
    },
    {
     "type": "mc",
     "q": "The two aspects of feelings are:",
     "qAr": "جانبي المشاعر هما:",
     "opts": [
      "how you feel on a given day, and how you feel about a specific person",
      "how you feel about the channel and the message",
      "past and future",
      "noise and feedback"
     ],
     "optsAr": [
      "إحساسك في يوم معين، وإحساسك ناحية شخص معين",
      "إحساسك عن القناة والرسالة",
      "الماضي والمستقبل",
      "الضجيج والتغذية الراجعة"
     ],
     "a": 0,
     "why": "The slide names those two.",
     "whyAr": "السلايد بتذكر الاتنين دول.",
     "sec": "feelings"
    },
    {
     "type": "mc",
     "q": "The environment questions include:",
     "qAr": "أسئلة البيئة تشمل:",
     "opts": [
      "colleagues or friends?",
      "which channel is cheapest?",
      "how long is the message?",
      "who wrote the agenda?"
     ],
     "optsAr": [
      "زمايل ولا أصحاب؟",
      "أنهي قناة أرخص؟",
      "الرسالة طويلة قد إيه؟",
      "مين كتب الأجندة؟"
     ],
     "a": 0,
     "why": "Relationships and place are the environment questions.",
     "whyAr": "العلاقات والمكان هما أسئلة البيئة.",
     "sec": "environment"
    }
   ]
  },
  {
   "n": 3,
   "id": "l3",
   "title": "الاجتماعات المباشرة",
   "en": "Face-to-Face Meetings",
   "kicker": "Communication Skills · Lecture 3",
   "h1": "الاجتماعات المباشرة: الأنواع وخصائص النجاح والرئيس",
   "sub": "الاجتماعات المباشرة، وأنواع الاجتماعات الأربعة، وخصائص الاجتماع الناجح الستة، والتحضير، والهدف، والهيكل والأجندة، والوقت، والمشاركة، ورئيس الاجتماع، والاجتماعات التليفونية والافتراضية.",
   "sections": [
    {
     "id": "meetings",
     "title": "الاجتماعات المباشرة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Face-to-face meetings <span class=\"g\">الاجتماعات المباشرة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.1</span>\n  <span class=\"lead\">ليه الاجتماعات، وإيه اللي بيضيّعها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Meetings are a common method for making decisions, sharing information or planning projects. Meetings have a purpose: they are opportunities to meet colleagues, managers, clients and business partners. So we must be able to speak and write clearly to be easy to understand, with careful listening. Poor communication, meaning poor meeting preparation and lack of training, wastes time.</p>\n  </div>\n  <div class=\"ar\">الاجتماعات طريقة شائعة لاتخاذ القرارات أو مشاركة المعلومات أو تخطيط المشاريع. والاجتماعات ليها هدف: هي فرصة تقابل فيها زمايل ومديرين وعملاء وشركاء شغل. وعشان كده لازم نقدر نتكلم ونكتب بوضوح عشان يسهل فهمنا، مع استماع جيد. والاتصال الضعيف، يعني تحضير ضعيف للاجتماع وقلة تدريب، بيضيّع الوقت.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Purpose</td><td class=\"mono\">make decisions, share information, plan projects</td></tr>\n    <tr><td class=\"mono\">Also</td><td class=\"mono\">an opportunity to meet colleagues, managers, clients, partners</td></tr>\n    <tr><td class=\"mono\">Requires</td><td class=\"mono\">clear speaking and writing, careful listening</td></tr>\n    <tr><td class=\"mono\">What wastes time</td><td class=\"mono\">poor preparation and lack of training</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last line is the reason this lecture exists: a meeting is not expensive because of its length, it is expensive because of poor preparation.</p>\n  </div>\n  <div class=\"ar\">آخر سطر هو سبب وجود المحاضرة: الاجتماع مش مكلف بسبب طوله، هو مكلف بسبب سوء التحضير.</div>\n</div>"
    },
    {
     "id": "categories",
     "title": "أنواع الاجتماعات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Categories of meetings <span class=\"g\">أنواع الاجتماعات</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.2</span>\n  <span class=\"lead\">أربعة أنواع بأربع أهداف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture gives four categories: team meetings, decision-making meetings, information meetings and brainstorming meetings. The category decides the shape of the meeting: its length, its agenda and whether a decision is expected at the end.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتدي أربع أنواع: اجتماعات الفريق، واجتماعات اتخاذ القرار، واجتماعات المعلومات، واجتماعات العصف الذهني. والنوع هو اللي بيحدد شكل الاجتماع: طوله، وأجندته، وهل متوقع قرار في آخره ولا لأ.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Category</th><th>Shape</th><th>Objective</th></tr>\n    <tr><td>Team</td><td class=\"mono\">short, regular, informal</td><td class=\"mono\">report progress, align objectives</td></tr>\n    <tr><td>Decision-making</td><td class=\"mono\">important decisions</td><td class=\"mono\">brainstorm, share, evaluate, vote</td></tr>\n    <tr><td>Information</td><td class=\"mono\">sharing data</td><td class=\"mono\">presentation plus Q&A</td></tr>\n    <tr><td>Brainstorming</td><td class=\"mono\">explore and find solutions</td><td class=\"mono\">many ideas, no decision</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three of the four end in something: progress, a decision, understanding. The fourth, brainstorming, deliberately does not aim at a decision.</p>\n  </div>\n  <div class=\"ar\">تلاتة من الأربعة بينتهوا بحاجة: تقدم، أو قرار، أو فهم. والرابع، العصف الذهني، مقصود إنه مابيوصلش لقرار.</div>\n</div>"
    },
    {
     "id": "team",
     "title": "اجتماعات الفريق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Team meetings <span class=\"g\">اجتماعات الفريق</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.3</span>\n  <span class=\"lead\">قصير ومنتظم وغير رسمي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Team meetings are short, regular and mostly informal. The objective is to report progress, identify any challenges, and align the objectives and resources of the team. Agendas can be standard for each meeting, and the meetings result in clear actions.</p>\n  </div>\n  <div class=\"ar\">اجتماعات الفريق قصيرة ومنتظمة وأغلبها غير رسمي. والهدف إنك تعرض التقدم، وتحدد أي تحديات، وتوحّد أهداف الفريق وموارده. والأجندة ممكن تكون قياسية لكل اجتماع، والاجتماعات بتنتهي بأفعال واضحة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td class=\"mono\">Length</td><td class=\"mono\">short</td></tr>\n    <tr><td class=\"mono\">Frequency</td><td class=\"mono\">regular</td></tr>\n    <tr><td class=\"mono\">Style</td><td class=\"mono\">mostly informal</td></tr>\n    <tr><td class=\"mono\">Agenda</td><td class=\"mono\">can be standard each time</td></tr>\n    <tr><td class=\"mono\">Objective</td><td class=\"mono\">progress, challenges, aligned objectives and resources</td></tr>\n    <tr><td class=\"mono\">Output</td><td class=\"mono\">clear actions</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "decision",
     "title": "اجتماعات اتخاذ القرار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Decision-making meetings <span class=\"g\">اجتماعات اتخاذ القرار</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.4</span>\n  <span class=\"lead\">أربع عمليات قبل القرار.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Decision-making meetings are held to make important decisions. The key processes may include brainstorming, sharing information, evaluating options and voting.</p>\n  </div>\n  <div class=\"ar\">اجتماعات اتخاذ القرار بتتعمل عشان تتخذ قرارات مهمة. والعمليات الأساسية ممكن تشمل العصف الذهني، ومشاركة المعلومات، وتقييم الخيارات، والتصويت.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Process</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">brainstorming</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">sharing information</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">evaluating options</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">voting</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Notice that brainstorming appears here as one step inside a decision meeting, while the brainstorming meeting itself has no decision as its objective. The same activity sits in two different categories.</p>\n  </div>\n  <div class=\"ar\">لاحظ إن العصف الذهني بيظهر هنا كخطوة جوه اجتماع قرار، لكن اجتماع العصف الذهني نفسه هدفه مش القرار. نفس النشاط بيقع في نوعين مختلفين.</div>\n</div>"
    },
    {
     "id": "info",
     "title": "اجتماعات المعلومات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Information meetings <span class=\"g\">اجتماعات المعلومات</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.5</span>\n  <span class=\"lead\">عرض ومناقشة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Information meetings are held to share information, such as financial or operational data. They use oral presentations supported by visuals and followed by Q&amp;A sessions. The participants could include senior management and team members.</p>\n  </div>\n  <div class=\"ar\">اجتماعات المعلومات بتتعمل عشان تشارك معلومات، زي بيانات مالية أو تشغيلية. وبتستخدم عروض شفهية مدعومة بمرئيات وبعدها جلسات أسئلة وأجوبة. والمشاركين ممكن يكونوا إدارة عليا وأعضاء فريق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Purpose</td><td class=\"mono\">share information (financial, operational)</td></tr>\n    <tr><td class=\"mono\">Format</td><td class=\"mono\">oral presentation with visuals</td></tr>\n    <tr><td class=\"mono\">Then</td><td class=\"mono\">Q&amp;A session</td></tr>\n    <tr><td class=\"mono\">Participants</td><td class=\"mono\">senior management and team members</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "brainstorm",
     "title": "اجتماعات العصف الذهني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Brainstorming meetings <span class=\"g\">اجتماعات العصف الذهني</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.6</span>\n  <span class=\"lead\">أفكار كتير، ومفيش قرار.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Brainstorming meetings are usually held when it is necessary to explore new opportunities or find solutions to a problem. The objective is to generate many ideas from a range of different perspectives. These are collected, discussed and evaluated, but participants do not aim to reach a decision.</p>\n  </div>\n  <div class=\"ar\">اجتماعات العصف الذهني بتتعمل عادة لما يكون لازم نستكشف فرص جديدة أو نلاقي حلول لمشكلة. والهدف إننا نولّد أفكار كتير من منظورات مختلفة. والأفكار دي بتتجمع وتتناقش وتتقيّم، لكن المشاركين مابيستهدفوش الوصول لقرار.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">When</td><td class=\"mono\">explore opportunities, find solutions</td></tr>\n    <tr><td class=\"mono\">Objective</td><td class=\"mono\">many ideas from different perspectives</td></tr>\n    <tr><td class=\"mono\">Then</td><td class=\"mono\">collected, discussed, evaluated</td></tr>\n    <tr><td class=\"mono\">Not</td><td class=\"mono\">reach a decision</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is the one category where the exam can trap you: if the question says the participants aim to reach a decision, the answer is false.</p>\n  </div>\n  <div class=\"ar\">ده النوع اللي ممكن يوقّعك في الامتحان: لو السؤال قال إن المشاركين بيستهدفوا الوصول لقرار، الإجابة غلط.</div>\n</div>"
    },
    {
     "id": "characteristics",
     "title": "خصائص الاجتماعات الناجحة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Characteristics of successful meetings <span class=\"g\">خصائص الاجتماعات الناجحة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.7</span>\n  <span class=\"lead\">ستة معايير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A successful meeting has six characteristics: well preparation, a clear objective, a clear structure, effective use of time, participation, and an effective chair.</p>\n  </div>\n  <div class=\"ar\">الاجتماع الناجح ليه ست خصائص: تحضير جيد، وهدف واضح، وهيكل واضح، واستخدام فعّال للوقت، ومشاركة، ورئيس اجتماع فعّال.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Characteristic</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">well preparation</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">clear objective</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">clear structure</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">effective use of time</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">participatory</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">effectively chaired</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The six are checked one by one in the next sections, and each one has its own exam item.</p>\n  </div>\n  <div class=\"ar\">الستة بيتفحصوا واحد واحد في الأقسام اللي بعدها، وكل واحد ليه بند امتحان خاص بيه.</div>\n</div>"
    },
    {
     "id": "prep",
     "title": "التحضير الجيد",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Well preparation <span class=\"g\">التحضير الجيد</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.8</span>\n  <span class=\"lead\">قبل الاجتماع بمدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Participants should be informed well in advance of the objective, the agenda and the date of the meeting. They should read any documents circulated in advance, and they should be ready to take an active role in the meeting without being overly dominating or disruptive.</p>\n  </div>\n  <div class=\"ar\">المشاركين لازم يكونوا عارفين قبلها بمدة الهدف والأجندة وتاريخ الاجتماع. ولازم يقرأوا أي مستندات اتوزّعت قبلها، ويكونوا مستعدين ياخدوا دور نشط في الاجتماع من غير ما يبقوا مسيطرين زيادة أو معطّلين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Informed in advance of</td><td class=\"mono\">objective, agenda, date</td></tr>\n    <tr><td class=\"mono\">Read</td><td class=\"mono\">documents circulated in advance</td></tr>\n    <tr><td class=\"mono\">Ready to</td><td class=\"mono\">take an active role</td></tr>\n    <tr><td class=\"mono\">Without</td><td class=\"mono\">being overly dominating or disruptive</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "objective",
     "title": "هدف واضح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Clear objective <span class=\"g\">هدف واضح</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.9</span>\n  <span class=\"lead\">غياب الهدف بيضيّع الوقت.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Lack of purpose leads to irrelevant contributions and loss of direction, and it wastes time and energy. After an effective meeting, participants should feel they have achieved the goal of the meeting, know what the next steps are, and know who is responsible for them.</p>\n  </div>\n  <div class=\"ar\">غياب الهدف بيؤدي لمداخلات مالها لازمة وفقدان الاتجاه، وبيضيّع الوقت والطاقة. وبعد اجتماع فعّال، المشاركين لازم يحسوا إنهم حققوا هدف الاجتماع، ويعرفوا الخطوات الجاية إيه، ويعرفوا مين مسؤول عنها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Lack of purpose</td><td class=\"mono\">irrelevant contributions, lost direction, wasted time</td></tr>\n    <tr><td class=\"mono\">After an effective meeting</td><td class=\"mono\">the goal feels achieved</td></tr>\n    <tr><td class=\"mono\">Plus</td><td class=\"mono\">the next steps are known</td></tr>\n    <tr><td class=\"mono\">Plus</td><td class=\"mono\">who is responsible for them is known</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The test of a clear objective is in the last two rows: next steps and owners. A meeting that ends without those two has not delivered its objective.</p>\n  </div>\n  <div class=\"ar\">اختبار الهدف الواضح في آخر سطرين: الخطوات الجاية ومين مسؤول. والاجتماع اللي بينتهي من غير الاتنين دول ماسلّمش هدفه.</div>\n</div>"
    },
    {
     "id": "structure",
     "title": "الهيكل الواضح والأجندة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Clear structure and the agenda <span class=\"g\">الهيكل الواضح والأجندة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.10</span>\n  <span class=\"lead\">الأجندة بتتوزّع قبل الاجتماع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The structure sets all the topics that will be covered and the actions that will need to be taken. The structure, together with the time and the location of the meeting, is usually provided in an agenda. An agenda is a document that is circulated before the meeting.</p>\n  </div>\n  <div class=\"ar\">الهيكل بيحدد كل الموضوعات اللي هتتغطى والأفعال اللي لازم تتعمل. والهيكل، مع وقت ومكان الاجتماع، بيتقدّموا عادة في أجندة. والأجندة مستند بيتوزّع قبل الاجتماع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Structure sets</td><td class=\"mono\">the topics to cover</td></tr>\n    <tr><td class=\"mono\">Structure sets</td><td class=\"mono\">the actions that will be taken</td></tr>\n    <tr><td class=\"mono\">Agenda contains</td><td class=\"mono\">structure, time and location</td></tr>\n    <tr><td class=\"mono\">Agenda is</td><td class=\"mono\">circulated before the meeting</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The definition to memorise is one line: an agenda is a document circulated before the meeting that carries the structure, the time and the location.</p>\n  </div>\n  <div class=\"ar\">التعريف اللي تحفظه سطر واحد: الأجندة مستند بيتوزّع قبل الاجتماع وفيه الهيكل والوقت والمكان.</div>\n</div>"
    },
    {
     "id": "time",
     "title": "الاستخدام الفعّال للوقت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Effective use of time <span class=\"g\">الاستخدام الفعّال للوقت</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.11</span>\n  <span class=\"lead\">يبدأ ويخلص في وقته.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Effective meetings start and end at the agreed times. Time must be allocated to each item in the agenda. Overextended meetings demonstrate ineffective planning and the inability of the chair to manage the available time and resources.</p>\n  </div>\n  <div class=\"ar\">الاجتماعات الفعّالة بتبدأ وتنتهي في الأوقات المتفق عليها. ولازم وقت يتخصّص لكل بند في الأجندة. والاجتماعات اللي بتطول زيادة عن اللزوم بتبيّن تخطيط ضعيف وعدم قدرة الرئيس على إدارة الوقت والموارد المتاحة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Start and end</td><td class=\"mono\">at the agreed times</td></tr>\n    <tr><td class=\"mono\">Each item</td><td class=\"mono\">has allocated time</td></tr>\n    <tr><td class=\"mono\">Overextended meeting proves</td><td class=\"mono\">ineffective planning</td></tr>\n    <tr><td class=\"mono\">And</td><td class=\"mono\">the chair cannot manage time and resources</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "participate",
     "title": "المشاركة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Participatory <span class=\"g\">المشاركة</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.12</span>\n  <span class=\"lead\">مش ساكت ومش مسيطر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Participants play a key part in ensuring the success of a meeting. It is an opportunity to motivate the audience and allow them to contribute ideas. Good participation includes an ability to follow the unwritten rules of etiquette: do not remain silent throughout the entire meeting, and do not dominate the discussion without letting other people speak.</p>\n  </div>\n  <div class=\"ar\">المشاركين بيلعبوا دور أساسي في نجاح الاجتماع. وهي فرصة لتحفيز الجمهور وخلّيهم يساهموا بأفكار. والمشاركة الجيدة بتشمل القدرة على اتباع قواعد الإتيكيت غير المكتوبة: ماتفضلش ساكت الاجتماع كله، وماتسيطرش على النقاش من غير ما تسيب حد تاني يتكلم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Good participation</td><td class=\"mono\">contribute ideas</td></tr>\n    <tr><td class=\"mono\">Unwritten rules</td><td class=\"mono\">meeting etiquette</td></tr>\n    <tr><td class=\"mono\">Do not</td><td class=\"mono\">stay silent the whole meeting</td></tr>\n    <tr><td class=\"mono\">Do not</td><td class=\"mono\">dominate without letting others speak</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two failure modes are opposite and both are listed: silence and domination. The exam uses both as examples of poor participation.</p>\n  </div>\n  <div class=\"ar\">طريقتين الفشل متعاكستين والاتنين مذكورين: السكوت والسيطرة. والامتحان بيستخدم الاتنين كمثال على مشاركة سيئة.</div>\n</div>"
    },
    {
     "id": "chair",
     "title": "رئيس الاجتماع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Effectively chaired <span class=\"g\">رئيس الاجتماع</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.13</span>\n  <span class=\"lead\">قبل وأثناء الاجتماع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The role of the chair is to introduce the meeting and take participants through the stages set by the agenda within the time allowed. The success of a meeting depends on the skills of the chair in performing their role, both before and during the meeting.</p>\n  </div>\n  <div class=\"ar\">دور رئيس الاجتماع إنه يفتتح الاجتماع ويمشي المشاركين على المراحل اللي حددتها الأجندة في الوقت المسموح. ونجاح الاجتماع بيعتمد على مهارات الرئيس في دوره، قبل وأثناء الاجتماع.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Before the meeting the chair decides the purpose of the meeting, the topics that will be discussed and the decisions that will have to be made; prepares the agenda; sends the agenda to participants with a reminder of the time and place; and ensures a room is booked, arranged in the most suitable way, and that the needed multimedia equipment is checked.</p>\n  </div>\n  <div class=\"ar\">قبل الاجتماع الرئيس بيحدد هدف الاجتماع والموضوعات اللي هتتناقش والقرارات اللي لازم تتاخد؛ ويجهّز الأجندة؛ ويبعتها للمشاركين مع تذكير بالوقت والمكان؛ ويتأكد إن فيه قاعة محجوزة ومترتبة بالشكل المناسب وإن أجهزة الملتيميديا المطلوبة اتفحصت.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>During the meeting the chair invites people to speak, keeps order, ends and introduces each item of the agenda, makes sure the meeting achieves its purpose and does not overrun, maintains focus and discourages departures from the topic, and summarizes key points and helps clarify a point by asking questions such as \"Does this mean that ...?\" or \"How can we do that?\".</p>\n  </div>\n  <div class=\"ar\">وأثناء الاجتماع الرئيس بيدعي الناس تتكلم، ويحافظ على النظام، وينهي ويقدّم كل بند في الأجندة، ويتأكد إن الاجتماع بيحقق هدفه ومابيتعداش الوقت، ويحافظ على التركيز ويمنع الخروج عن الموضوع، ويلخّص النقاط الأساسية ويساعد في توضيح نقطة بأسئلة زي «هل ده معناه إن ...؟» أو «إزاي نعمل ده؟».</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>When</th><th>Task</th></tr>\n    <tr><td>Before: decide</td><td class=\"mono\">purpose, topics, decisions</td></tr>\n    <tr><td>Before: prepare</td><td class=\"mono\">the agenda</td></tr>\n    <tr><td>Before: send</td><td class=\"mono\">agenda with time and place reminder</td></tr>\n    <tr><td>Before: check</td><td class=\"mono\">room booking, arrangement, multimedia</td></tr>\n    <tr><td>During: invite</td><td class=\"mono\">people to speak, keep order</td></tr>\n    <tr><td>During: manage</td><td class=\"mono\">open and close each agenda item</td></tr>\n    <tr><td>During: guard</td><td class=\"mono\">purpose, time, focus</td></tr>\n    <tr><td>During: clarify</td><td class=\"mono\">summarize and ask questions</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "virtual",
     "title": "الاجتماعات التليفونية والافتراضية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Teleconferencing and virtual meetings <span class=\"g\">الاجتماعات التليفونية والافتراضية</span></h2>\n  <span class=\"en2\">Communication Skills · Lecture 3 · 3.14</span>\n  <span class=\"lead\">نفس الاجتماع، قناة مختلفة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Teleconferencing is a meeting via the telephone. It allows many participants to take part in a telephone conversation and it is easy to organize, for participants who are not able to attend in person. But they cannot see each other and cannot pick up on non-verbal reactions to what is being said, there are confusing interruptions and it is very difficult to select the most appropriate time to speak, and it is also difficult to share visuals through this medium.</p>\n  </div>\n  <div class=\"ar\">الاجتماع التليفوني هو اجتماع عن طريق التليفون. بيسمح لمشاركين كتير يشاركوا في محادثة تليفونية وسهل تنظيمه، للمشاركين اللي مش قادرين يحضروا شخصيًا. لكنهم مابيشوفوش بعض ومابيقدروش يلتقطوا ردود الفعل غير اللفظية، وفيه مقاطعات مربكة وصعب جدًا تختار الوقت المناسب للكلام، وصعب كمان تشارك مرئيات من خلال الوسيط ده.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Virtual meetings take place in real time in an online room accessed through a computer or a mobile device, and they depend on web conferencing software such as Zoom, Microsoft Teams or Google Meet. Meetings can be recorded and viewed later. The main challenges are reliability, technical problems, and the lack of visual cues if working in a large group. It is not an effective way to build relationships between people in a large group.</p>\n  </div>\n  <div class=\"ar\">الاجتماعات الافتراضية بتحصل في وقت حقيقي في أوضة أونلاين بتتفتح من كمبيوتر أو موبايل، وبتعتمد على برامج مؤتمرات الويب زي Skype أو Google Hangouts. والاجتماعات ينفع تتسجّل وتتشاف بعدين. وأهم التحديات هي الاعتمادية، والمشاكل التقنية، وقلة الإشارات البصرية لو الشغل في مجموعة كبيرة. وهو مش طريقة فعّالة لبناء علاقات بين الناس في مجموعة كبيرة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Advantage</th><th>Challenge</th></tr>\n    <tr><td>Teleconferencing</td><td class=\"mono\">many participants, easy to organize</td><td class=\"mono\">no non-verbal cues, awkward timing, no visuals</td></tr>\n    <tr><td>Virtual meeting</td><td class=\"mono\">recorded and viewed later</td><td class=\"mono\">reliability, technical problems, weak cues in large groups</td></tr>\n    <tr><td>Virtual meeting</td><td class=\"mono\">not effective for relationships in large groups</td><td class=\"mono\">-</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Meetings are a common method for:",
     "qAr": "الاجتماعات طريقة شائعة لـ:",
     "opts": [
      "making decisions, sharing information, planning projects",
      "writing code",
      "hiring only",
      "training only"
     ],
     "optsAr": [
      "اتخاذ القرارات ومشاركة المعلومات وتخطيط المشاريع",
      "كتابة الكود",
      "التوظيف بس",
      "التدريب بس"
     ],
     "a": 0,
     "why": "The three purposes are listed first.",
     "whyAr": "التلات أغراض مذكورين أول حاجة.",
     "sec": "meetings"
    },
    {
     "type": "mc",
     "q": "Poor meeting preparation and lack of training:",
     "qAr": "سوء التحضير للاجتماع وقلة التدريب:",
     "opts": [
      "save time",
      "waste time",
      "improve decisions",
      "are required"
     ],
     "optsAr": [
      "بيوفروا وقت",
      "بيضيّعوا وقت",
      "بيحسّنوا القرارات",
      "مطلوبين"
     ],
     "a": 1,
     "why": "The lecture calls it poor communication that wastes time.",
     "whyAr": "المحاضرة بتسميه اتصال ضعيف بيضيّع الوقت.",
     "sec": "meetings"
    },
    {
     "type": "mc",
     "q": "Which is NOT a category of meetings in the lecture?",
     "qAr": "أنهي واحد مش من أنواع الاجتماعات؟",
     "opts": [
      "team meetings",
      "decision-making meetings",
      "information meetings",
      "budget meetings"
     ],
     "optsAr": [
      "اجتماعات الفريق",
      "اجتماعات اتخاذ القرار",
      "اجتماعات المعلومات",
      "اجتماعات الميزانية"
     ],
     "a": 3,
     "why": "The four are team, decision-making, information, brainstorming.",
     "whyAr": "الأربعة: فريق، قرار، معلومات، عصف ذهني.",
     "sec": "categories"
    },
    {
     "type": "mc",
     "q": "Team meetings are described as:",
     "qAr": "اجتماعات الفريق موصوفة إنها:",
     "opts": [
      "long and formal",
      "short, regular and mostly informal",
      "annual and formal",
      "written only"
     ],
     "optsAr": [
      "طويلة ورسمية",
      "قصيرة ومنتظمة وأغلبها غير رسمي",
      "سنوية ورسمية",
      "مكتوبة بس"
     ],
     "a": 1,
     "why": "The slide says short, regular, mostly informal.",
     "whyAr": "السلايد بتقول قصيرة ومنتظمة وأغلبها غير رسمي.",
     "sec": "team"
    },
    {
     "type": "mc",
     "q": "The objective of a team meeting is to:",
     "qAr": "هدف اجتماع الفريق إنه:",
     "opts": [
      "vote on budgets",
      "report progress, identify challenges, align objectives and resources",
      "share financial data",
      "explore new opportunities only"
     ],
     "optsAr": [
      "التصويت على الميزانيات",
      "يعرض التقدم ويحدد التحديات ويوحّد الأهداف والموارد",
      "يشارك بيانات مالية",
      "يستكشف فرص جديدة بس"
     ],
     "a": 1,
     "why": "Those three are the team meeting objective.",
     "whyAr": "التلاتة دول هدف اجتماع الفريق.",
     "sec": "team"
    },
    {
     "type": "mc",
     "q": "Decision-making meetings may include which processes?",
     "qAr": "اجتماعات القرار ممكن تشمل أنهي عمليات؟",
     "opts": [
      "brainstorming, sharing information, evaluating options, voting",
      "only voting",
      "only presentations",
      "only agenda writing"
     ],
     "optsAr": [
      "عصف ذهني، ومشاركة معلومات، وتقييم خيارات، وتصويت",
      "التصويت بس",
      "العروض بس",
      "كتابة الأجندة بس"
     ],
     "a": 0,
     "why": "All four are listed.",
     "whyAr": "الأربعة مذكورين.",
     "sec": "decision"
    },
    {
     "type": "mc",
     "q": "Information meetings use:",
     "qAr": "اجتماعات المعلومات بتستخدم:",
     "opts": [
      "oral presentations with visuals and Q&A",
      "voting only",
      "silent reading",
      "private e-mails"
     ],
     "optsAr": [
      "عروض شفهية بمرئيات وأسئلة وأجوبة",
      "تصويت بس",
      "قراءة صامتة",
      "إيميلات خاصة"
     ],
     "a": 0,
     "why": "Presentation, visuals, then Q&A.",
     "whyAr": "عرض ومرئيات وبعدها أسئلة.",
     "sec": "info"
    },
    {
     "type": "mc",
     "q": "Brainstorming meetings aim to:",
     "qAr": "اجتماعات العصف الذهني هدفها:",
     "opts": [
      "reach a decision",
      "generate many ideas from different perspectives",
      "vote on one option",
      "share financial data"
     ],
     "optsAr": [
      "الوصول لقرار",
      "توليد أفكار كتير من منظورات مختلفة",
      "التصويت على خيار واحد",
      "مشاركة بيانات مالية"
     ],
     "a": 1,
     "why": "Many ideas, and no decision.",
     "whyAr": "أفكار كتير، ومن غير قرار.",
     "sec": "brainstorm"
    },
    {
     "type": "mc",
     "q": "In a brainstorming meeting, participants:",
     "qAr": "في اجتماع العصف الذهني، المشاركين:",
     "opts": [
      "aim to reach a decision",
      "do not aim to reach a decision",
      "must vote",
      "must present"
     ],
     "optsAr": [
      "بيستهدفوا قرار",
      "مابيستهدفوش قرار",
      "لازم يصوّتوا",
      "لازم يعرضوا"
     ],
     "a": 1,
     "why": "Ideas are collected, discussed, evaluated, but no decision.",
     "whyAr": "الأفكار بتتجمع وتتناقش وتتقيّم، لكن مفيش قرار.",
     "sec": "brainstorm"
    },
    {
     "type": "mc",
     "q": "How many characteristics of successful meetings does the lecture give?",
     "qAr": "المحاضرة بتدي كام خاصية للاجتماع الناجح؟",
     "opts": [
      "four",
      "five",
      "six",
      "eight"
     ],
     "optsAr": [
      "أربعة",
      "خمسة",
      "ستة",
      "تمانية"
     ],
     "a": 2,
     "why": "Preparation, objective, structure, time, participation, chair.",
     "whyAr": "تحضير، وهدف، وهيكل، ووقت، ومشاركة، ورئيس.",
     "sec": "characteristics"
    },
    {
     "type": "mc",
     "q": "Participants should be informed in advance of:",
     "qAr": "المشاركين لازم يكونوا عارفين قبلها:",
     "opts": [
      "the objective, the agenda and the date",
      "the minutes only",
      "the budget only",
      "nothing"
     ],
     "optsAr": [
      "الهدف والأجندة والتاريخ",
      "المحضر بس",
      "الميزانية بس",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "All three are named.",
     "whyAr": "التلاتة مذكورين.",
     "sec": "prep"
    },
    {
     "type": "mc",
     "q": "Participants should be ready to:",
     "qAr": "المشاركين لازم يكونوا مستعدين:",
     "opts": [
      "stay silent",
      "take an active role without being dominating or disruptive",
      "leave early",
      "write the agenda"
     ],
     "optsAr": [
      "يفضلوا ساكتين",
      "ياخدوا دور نشط من غير سيطرة أو تعطيل",
      "يمشوا بدري",
      "يكتبوا الأجندة"
     ],
     "a": 1,
     "why": "Active but not dominating or disruptive.",
     "whyAr": "نشط لكن مش مسيطر ولا معطّل.",
     "sec": "prep"
    },
    {
     "type": "mc",
     "q": "Lack of purpose in a meeting leads to:",
     "qAr": "غياب الهدف في الاجتماع بيؤدي لـ:",
     "opts": [
      "irrelevant contributions and loss of direction",
      "better decisions",
      "shorter meetings",
      "clearer actions"
     ],
     "optsAr": [
      "مداخلات مالها لازمة وفقدان الاتجاه",
      "قرارات أحسن",
      "اجتماعات أقصر",
      "أفعال أوضح"
     ],
     "a": 0,
     "why": "And it wastes time and energy.",
     "whyAr": "وكمان بيضيّع الوقت والطاقة.",
     "sec": "objective"
    },
    {
     "type": "mc",
     "q": "After an effective meeting, participants should know:",
     "qAr": "بعد اجتماع فعّال، المشاركين لازم يعرفوا:",
     "opts": [
      "only the goal",
      "the goal, the next steps, and who is responsible",
      "only who attended",
      "only the date of the next meeting"
     ],
     "optsAr": [
      "الهدف بس",
      "الهدف والخطوات الجاية ومين مسؤول",
      "مين حضر بس",
      "تاريخ الاجتماع الجاي بس"
     ],
     "a": 1,
     "why": "Three things are required.",
     "whyAr": "تلات حاجات مطلوبة.",
     "sec": "objective"
    },
    {
     "type": "mc",
     "q": "An agenda is:",
     "qAr": "الأجندة هي:",
     "opts": [
      "a document circulated before the meeting",
      "a summary written after the meeting",
      "the minutes",
      "a list of attendees"
     ],
     "optsAr": [
      "مستند بيتوزّع قبل الاجتماع",
      "ملخص بيتكتب بعد الاجتماع",
      "المحضر",
      "قائمة الحضور"
     ],
     "a": 0,
     "why": "It is circulated before the meeting.",
     "whyAr": "بتتوزّع قبل الاجتماع.",
     "sec": "structure"
    },
    {
     "type": "mc",
     "q": "The agenda usually provides:",
     "qAr": "الأجندة عادة بتوفّر:",
     "opts": [
      "the structure, the time and the location",
      "the budget",
      "the salaries",
      "the annual plan"
     ],
     "optsAr": [
      "الهيكل والوقت والمكان",
      "الميزانية",
      "المرتبات",
      "الخطة السنوية"
     ],
     "a": 0,
     "why": "Structure plus time and location.",
     "whyAr": "الهيكل مع الوقت والمكان.",
     "sec": "structure"
    },
    {
     "type": "mc",
     "q": "Overextended meetings demonstrate:",
     "qAr": "الاجتماعات اللي بتطول زيادة بتوضّح:",
     "opts": [
      "ineffective planning and inability of the chair to manage time",
      "good preparation",
      "strong participation",
      "clear objectives"
     ],
     "optsAr": [
      "تخطيط ضعيف وعدم قدرة الرئيس على إدارة الوقت",
      "تحضير جيد",
      "مشاركة قوية",
      "أهداف واضحة"
     ],
     "a": 0,
     "why": "The slide states it as a sign of poor planning.",
     "whyAr": "السلايد بتقولها كعلامة على تخطيط ضعيف.",
     "sec": "time"
    },
    {
     "type": "mc",
     "q": "Effective meetings start and end:",
     "qAr": "الاجتماعات الفعّالة بتبدأ وتنتهي:",
     "opts": [
      "whenever the chair decides",
      "at the agreed times",
      "an hour late",
      "when everyone speaks"
     ],
     "optsAr": [
      "لما الرئيس يقرر",
      "في الأوقات المتفق عليها",
      "متأخرة ساعة",
      "لما الكل يتكلم"
     ],
     "a": 1,
     "why": "At the agreed times.",
     "whyAr": "في الأوقات المتفق عليها.",
     "sec": "time"
    },
    {
     "type": "mc",
     "q": "Good participation includes:",
     "qAr": "المشاركة الجيدة بتشمل:",
     "opts": [
      "staying silent",
      "dominating the discussion",
      "following the unwritten rules of etiquette",
      "leaving the meeting"
     ],
     "optsAr": [
      "السكوت",
      "السيطرة على النقاش",
      "اتباع قواعد الإتيكيت غير المكتوبة",
      "الخروج من الاجتماع"
     ],
     "a": 2,
     "why": "Etiquette covers both silence and domination.",
     "whyAr": "الإتيكيت بيغطي السكوت والسيطرة.",
     "sec": "participate"
    },
    {
     "type": "mc",
     "q": "Which two behaviours are named as poor participation?",
     "qAr": "أنهي سلوكين مذكورين كمشاركة سيئة؟",
     "opts": [
      "silence and domination",
      "asking and answering",
      "listening and noting",
      "voting and speaking"
     ],
     "optsAr": [
      "السكوت والسيطرة",
      "السؤال والجواب",
      "الاستماع والتدوين",
      "التصويت والكلام"
     ],
     "a": 0,
     "why": "Both are listed as failures.",
     "whyAr": "الاتنين مذكورين كأخطاء.",
     "sec": "participate"
    },
    {
     "type": "mc",
     "q": "Before the meeting, the chair:",
     "qAr": "قبل الاجتماع، الرئيس:",
     "opts": [
      "decides the purpose, prepares the agenda, sends it, checks the room and equipment",
      "only introduces the meeting",
      "only votes",
      "does nothing"
     ],
     "optsAr": [
      "يحدد الهدف ويجهّز الأجندة ويبعتها ويتأكد من القاعة والأجهزة",
      "بيعرض الاجتماع بس",
      "بيصوّت بس",
      "مايعملش حاجة"
     ],
     "a": 0,
     "why": "Four before-meeting tasks.",
     "whyAr": "أربع مهام قبل الاجتماع.",
     "sec": "chair"
    },
    {
     "type": "mc",
     "q": "During the meeting, the chair should:",
     "qAr": "أثناء الاجتماع، الرئيس لازم:",
     "opts": [
      "invite people to speak, keep order, manage each agenda item, guard purpose and time",
      "speak for the whole meeting",
      "stay silent",
      "leave the room"
     ],
     "optsAr": [
      "يدعي الناس تتكلم ويحافظ على النظام ويدير كل بند ويحافظ على الهدف والوقت",
      "يتكلم الاجتماع كله",
      "يفضل ساكت",
      "يخرج من الأوضة"
     ],
     "a": 0,
     "why": "Those are the during-meeting tasks.",
     "whyAr": "دي مهام أثناء الاجتماع.",
     "sec": "chair"
    },
    {
     "type": "mc",
     "q": "Teleconferencing makes which of these difficult?",
     "qAr": "الاجتماع التليفوني بيصعّب أنهي حاجة؟",
     "opts": [
      "seeing non-verbal reactions and sharing visuals",
      "hearing the speaker",
      "organizing the call",
      "joining from distance"
     ],
     "optsAr": [
      "رؤية ردود الفعل غير اللفظية ومشاركة المرئيات",
      "سماع المتكلم",
      "تنظيم المكالمة",
      "المشاركة من بعيد"
     ],
     "a": 0,
     "why": "No visual cues and hard to share visuals.",
     "whyAr": "مفيش إشارات بصرية وصعب مشاركة المرئيات.",
     "sec": "virtual"
    },
    {
     "type": "mc",
     "q": "One advantage of virtual meetings is:",
     "qAr": "ميزة للاجتماعات الافتراضية إنها:",
     "opts": [
      "they can be recorded and viewed later",
      "they need no software",
      "they build relationships in large groups",
      "they remove technical problems"
     ],
     "optsAr": [
      "ينفع تتسجّل وتتشاف بعدين",
      "مابتطلبش برامج",
      "بتبني علاقات في مجموعات كبيرة",
      "بتشيل المشاكل التقنية"
     ],
     "a": 0,
     "why": "Recording is the advantage given.",
     "whyAr": "التسجيل هو الميزة المذكورة.",
     "sec": "virtual"
    },
    {
     "type": "mc",
     "q": "Virtual meetings are described as not effective for:",
     "qAr": "الاجتماعات الافتراضية موصوفة إنها مش فعّالة في:",
     "opts": [
      "sharing documents",
      "building relationships between people in a large group",
      "recording the meeting",
      "saving travel time"
     ],
     "optsAr": [
      "مشاركة المستندات",
      "بناء علاقات بين الناس في مجموعة كبيرة",
      "تسجيل الاجتماع",
      "توفير وقت السفر"
     ],
     "a": 1,
     "why": "The slide says exactly that.",
     "whyAr": "السلايد بتقولها بالنص.",
     "sec": "virtual"
    }
   ]
  },
  {
   "n": 4,
   "id": "l4",
   "title": "أخلاقيات الحاسوب",
   "en": "Computer Ethics",
   "kicker": "Human Rights and Computer Ethics · Lecture 4",
   "h1": "أخلاقيات الحاسوب: التعريف والوصايا العشر ومبادئ ACM",
   "sub": "تعريف أخلاقيات الحاسوب وقضاياه، والمثالين، وليه المجال بيكبر، وأهمية الأخلاقيات وجرائم الإنترنت، والوصايا العشر، والفلسفة، والأربعينات، ومبادئ ACM الثمانية.",
   "sections": [
    {
     "id": "definition",
     "title": "أخلاقيات الحاسوب إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What computer ethics is <span class=\"g\">أخلاقيات الحاسوب إيه</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.1</span>\n  <span class=\"lead\">تعريف واحد وفرعين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ethics is a set of moral principles that govern the behavior of a group or individual. Therefore, computer ethics is a set of moral principles that regulate the use of computers. Some common issues of computer ethics include intellectual property rights such as copyrighted electronic content, privacy concerns, and how computers affect society.</p>\n  </div>\n  <div class=\"ar\">الأخلاق هي مجموعة مبادئ معنوية بتحكم سلوك جماعة أو فرد. وعشان كده أخلاقيات الحاسوب هي مجموعة مبادئ معنوية بتنظّم استخدام الحاسوب. ومن أشهر قضايا أخلاقيات الحاسوب: حقوق الملكية الفكرية زي المحتوى الإلكتروني المحمي بحقوق نشر، والقلق على الخصوصية، وأثر الحاسوب على المجتمع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Term</th><th>Definition</th></tr>\n    <tr><td>Ethics</td><td class=\"mono\">moral principles that govern behavior of a group or individual</td></tr>\n    <tr><td>Computer ethics</td><td class=\"mono\">moral principles that regulate the use of computers</td></tr>\n    <tr><td>Issue 1</td><td class=\"mono\">intellectual property rights (copyrighted electronic content)</td></tr>\n    <tr><td>Issue 2</td><td class=\"mono\">privacy concerns</td></tr>\n    <tr><td>Issue 3</td><td class=\"mono\">how computers affect society</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The definition is a swap of one phrase: ethics governs behavior, computer ethics regulates the use of computers. The exam uses exactly that wording.</p>\n  </div>\n  <div class=\"ar\">التعريف بيبدّل عبارة واحدة: الأخلاق بتحكم السلوك، وأخلاقيات الحاسوب بتنظّم استخدام الحاسوب. والامتحان بيستخدم نفس الصياغة دي.</div>\n</div>"
    },
    {
     "id": "examples",
     "title": "المثالين",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The two examples <span class=\"g\">المثالين</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.2</span>\n  <span class=\"lead\">سهل تعمله، لكنه غلط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>While it is easy to duplicate copyrighted electronic or digital content, computer ethics would suggest that it is wrong to do so without the author&#39;s approval. And while it may be possible to access someone&#39;s personal information on a computer system, computer ethics would advise that such an action is unethical.</p>\n  </div>\n  <div class=\"ar\">رغم إن تكرار المحتوى الإلكتروني أو الرقمي المحمي بحقوق نشر سهل، أخلاقيات الحاسوب بتقول إنه غلط تعمله من غير موافقة المؤلف. ورغم إن الوصول لمعلومات شخص تاني على نظام حاسوب ممكن، أخلاقيات الحاسوب بتقول إن الفعل ده غير أخلاقي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Situation</th><th>What is possible</th><th>What ethics says</th></tr>\n    <tr><td>Copying copyrighted content</td><td class=\"mono\">easy to do</td><td class=\"mono\">wrong without the author&#39;s approval</td></tr>\n    <tr><td>Accessing personal information</td><td class=\"mono\">technically possible</td><td class=\"mono\">unethical</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Both examples have the same shape: possibility is not permission. The lecture never argues that the action is technically impossible; it argues that being able to do it does not make it right.</p>\n  </div>\n  <div class=\"ar\">المثالين ليهم نفس الشكل: الإمكانية مش إذن. المحاضرة مابتقولش إن الفعل مستحيل تقنيًا، بتقول إن قدرتك عليه مابتخليهوش صح.</div>\n</div>"
    },
    {
     "id": "impact",
     "title": "ليه المجال بيكبر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Why the field keeps growing <span class=\"g\">ليه المجال بيكبر</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.3</span>\n  <span class=\"lead\">المعايير بتتولد مع التكنولوجيا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>As technology advances, computers continue to have a greater impact on society. Therefore, computer ethics promotes the discussion of how much influence computers should have in areas such as artificial intelligence and human communication. As the world of computers evolves, computer ethics continues to create ethical standards that address new issues raised by new technologies.</p>\n  </div>\n  <div class=\"ar\">مع تقدم التكنولوجيا، الحاسوب بيفضل يبقى له تأثير أكبر على المجتمع. وعشان كده أخلاقيات الحاسوب بتشجّع النقاش عن قدر تأثير الحاسوب في مجالات زي الذكاء الاصطناعي والاتصال الإنساني. ومع تطور عالم الحاسوب، أخلاقيات الحاسوب بتفضل تعمل معايير أخلاقية تعالج القضايا الجديدة اللي بتطرحها التكنولوجيات الجديدة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Driver</td><td class=\"mono\">technology advances</td></tr>\n    <tr><td class=\"mono\">Effect 1</td><td class=\"mono\">computers have a greater impact on society</td></tr>\n    <tr><td class=\"mono\">Effect 2</td><td class=\"mono\">discussion of influence in AI and human communication</td></tr>\n    <tr><td class=\"mono\">Effect 3</td><td class=\"mono\">new ethical standards for new issues</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two areas named are artificial intelligence and human communication. They are the ones the exam asks for.</p>\n  </div>\n  <div class=\"ar\">المجالين المذكورين هما الذكاء الاصطناعي والاتصال الإنساني. وهما اللي الامتحان بيسأل عنهم.</div>\n</div>"
    },
    {
     "id": "why",
     "title": "ليه أخلاقيات الحاسوب مهمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Why computer ethics is important <span class=\"g\">ليه أخلاقيات الحاسوب مهمة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.4</span>\n  <span class=\"lead\">الناس هي اللي بتبني البرمجيات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Understanding the importance of computer ethics and software piracy protection is very important. There is a growing interest in the study and application of the ethical aspects of computing and their implications to society. Software development depends on the people who build it. The quality of the products depends, in some cases, on the developers&#39; and managers&#39; attitudes towards the software process, and some critical decisions only depend on people&#39;s ethical behavior.</p>\n  </div>\n  <div class=\"ar\">فهم أهمية أخلاقيات الحاسوب وحماية البرمجيات من القرصنة مهم جدًا. وفيه اهتمام متزايد بدراسة وتطبيق الجوانب الأخلاقية للحوسبة وتأثيرها على المجتمع. وتطوير البرمجيات بيعتمد على الناس اللي بتبنيها. وجودة المنتجات بتعتمد، في بعض الحالات، على مواقف المطورين والمديرين تجاه عملية تطوير البرمجيات، وبعض القرارات الحرجة بتعتمد بس على السلوك الأخلاقي للناس.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computer ethics is increasingly important because of the rising number of cyber crime issues. This includes software piracy, unauthorized access, pornography, spamming, target marketing and hacking.</p>\n  </div>\n  <div class=\"ar\">وأخلاقيات الحاسوب بتزيد أهميتها بسبب تزايد قضايا جرائم الإنترنت. وده يشمل قرصنة البرمجيات، والوصول غير المصرح، والمواد الإباحية، والسبام، والتسويق الموجّه، والاختراق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Dependency</td><td class=\"mono\">software development depends on the people who build it</td></tr>\n    <tr><td class=\"mono\">Quality depends on</td><td class=\"mono\">developers&#39; and managers&#39; attitudes to the process</td></tr>\n    <tr><td class=\"mono\">Critical decisions depend on</td><td class=\"mono\">ethical behavior</td></tr>\n    <tr><td class=\"mono\">Rising threat</td><td class=\"mono\">cyber crime issues</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The six cyber crime issues are a list to memorise in order: software piracy, unauthorized access, pornography, spamming, target marketing, hacking.</p>\n  </div>\n  <div class=\"ar\">قضايا جرائم الإنترنت الستة قائمة تتحفظ بالترتيب: قرصنة البرمجيات، والوصول غير المصرح، والمواد الإباحية، والسبام، والتسويق الموجّه، والاختراق.</div>\n</div>"
    },
    {
     "id": "commandments",
     "title": "الوصايا العشر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>The Ten Commandments of Computer Ethics <span class=\"g\">الوصايا العشر لأخلاقيات الحاسوب</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.5</span>\n  <span class=\"lead\">عشرة بنود بالترتيب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The Ten Commandments of Computer Ethics are ten rules in a fixed order. You will not use a computer to harm other people. You will not interfere with other people&#39;s computer work. You will not snoop around in other people&#39;s computer files. You will not use a computer to steal. You will not use a computer to bear false witness. You will not copy or use proprietary software for which you have not paid. You will not use other people&#39;s computer resources without authorization or proper compensation. You will not appropriate other people&#39;s intellectual output. You will think about the social consequences of the program you are writing or the system you are designing. You will always use a computer in ways that ensure consideration and respect for your fellow humans.</p>\n  </div>\n  <div class=\"ar\">الوصايا العشر لأخلاقيات الحاسوب عشر قواعد بترتيب ثابت. ما تستخدمش حاسوب لإيذاء ناس تانية. ما تتدخلش في شغل الحاسوب بتاع ناس تانية. ما تتجسّسش على ملفات حاسوب ناس تانية. ما تستخدمش حاسوب عشان تسرق. ما تستخدمش حاسوب عشان تشهد زور. ما تنسخش ولا تستخدمش برمجيات مملوكة مدفعتهاش. ما تستخدمش موارد حاسوب ناس تانية من غير تصريح أو تعويض مناسب. ما تتبنّاش ناتج فكري لناس تانية. فكّر في التبعات الاجتماعية للبرنامج اللي بتكتبه أو النظام اللي بتصممه. واستخدم الحاسوب دايمًا بشكل يضمن الاحترام والتقدير لبني آدمين زيك.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Commandment</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">You will not use a computer to harm other people.</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">You will not interfere with other people&#39;s computer work.</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">You will not snoop around in other people&#39;s computer files.</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">You will not use a computer to steal.</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">You will not use a computer to bear false witness.</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">You will not copy or use proprietary software for which you have not paid.</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">You will not use other people&#39;s computer resources without authorization or proper compensation.</td></tr>\n    <tr><td class=\"mono\">8</td><td class=\"mono\">You will not appropriate other people&#39;s intellectual output.</td></tr>\n    <tr><td class=\"mono\">9</td><td class=\"mono\">You will think about the social consequences of the program you are writing or the system you are designing.</td></tr>\n    <tr><td class=\"mono\">10</td><td class=\"mono\">You will always use a computer in ways that ensure consideration and respect for your fellow humans.</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The order matters in the exam. The first is harm to people, the second is interference with work, the third is snooping in files, and the tenth is the general one about consideration and respect.</p>\n  </div>\n  <div class=\"ar\">الترتيب مهم في الامتحان. الأول إيذاء الناس، والتاني التدخل في الشغل، والتالت التجسّس على الملفات، والعاشر هو العام عن الاحترام والتقدير.</div>\n</div>"
    },
    {
     "id": "philosophy",
     "title": "أخلاقيات الحاسوب والفلسفة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Computer ethics and philosophy <span class=\"g\">أخلاقيات الحاسوب والفلسفة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.6</span>\n  <span class=\"lead\">المبادئ أوسع من الدين والقانون.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ethics are moral principles, a guide to decisions about right and wrong. The area of ethics involves standards. Although there are strong links to religion, because religion tries to tell us how to live our lives, our societies include people of different beliefs, so the definitions of what is ethical need to go beyond religious boundaries. Ethics involves concepts of justice as well: right and wrong and how we deal with each, so the field of ethics is also linked to legal systems. The field of ethics is a branch of philosophy, but with the advent of computers and the way they affect us all, the specialized area of computer ethics has developed, and is still developing just as computing itself is also developing.</p>\n  </div>\n  <div class=\"ar\">الأخلاق مبادئ معنوية، ودليل للقرارات عن الصح والغلط. ومجال الأخلاق بيتضمن معايير. ورغم إن فيه روابط قوية بالدين، لأن الدين بيحاول يقولنا نعيش حياتنا إزاي، مجتمعاتنا فيها ناس بعقائد مختلفة، فتعريفات اللي هو أخلاقي لازم تعدي حدود الدين. والأخلاق بتشمل مفاهيم العدالة كمان: الصح والغلط وإزاي بنتعامل مع كل واحد فيهم، فالمجال مرتبط كمان بالأنظمة القانونية. ومجال الأخلاق فرع من الفلسفة، لكن مع ظهور الحاسوب وتأثيره علينا كلنا، اتطوّر مجال متخصص هو أخلاقيات الحاسوب، ولسه بيتطور زي ما الحوسبة نفسها بتتطور.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Ethics</td><td class=\"mono\">a branch of philosophy</td></tr>\n    <tr><td class=\"mono\">Links to religion</td><td class=\"mono\">but definitions must go beyond religious boundaries</td></tr>\n    <tr><td class=\"mono\">Links to law</td><td class=\"mono\">concepts of justice, right and wrong</td></tr>\n    <tr><td class=\"mono\">Computer ethics</td><td class=\"mono\">a specialized area, still developing</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three links and one separation: ethics is linked to religion, to justice and to legal systems, but it is not defined by any one religion, because society contains people of different beliefs.</p>\n  </div>\n  <div class=\"ar\">تلات روابط وفصل واحد: الأخلاق مرتبطة بالدين وبالعدالة وبالأنظمة القانونية، لكنها مش معرّفة بدين واحد، لأن المجتمع فيه ناس بعقائد مختلفة.</div>\n</div>"
    },
    {
     "id": "history",
     "title": "السؤال بدأ إمتى",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Where the questions started <span class=\"g\">السؤال بدأ إمتى</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.7</span>\n  <span class=\"lead\">الأربعينات، والقنبلة، والملفات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Recalling that one of the major uses of the earliest computers was for military and government uses, and that computers were in large part developed by educators, it does not seem surprising that very early on, in the 1940s, people began questioning the rights and wrongs of using computers: was it ethical to use computers to create the atomic bomb or to store the government&#39;s files on its citizens?</p>\n  </div>\n  <div class=\"ar\">لو فاكر إن واحد من أهم استخدامات أوائل أجهزة الكمبيوتر كان عسكري وحكومي، وإن الكمبيوتر اتطوّر بدرجة كبيرة على إيد أساتذة، فمش مفاجئ إن من بدري جدًا، في الأربعينات، الناس بدأت تسأل عن صح وغلط استخدام الحاسوب: هل كان أخلاقي إن الحاسوب يستخدم في صنع القنبلة الذرية أو تخزين ملفات الحكومة عن مواطنيها؟</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Period</td><td class=\"mono\">the 1940s</td></tr>\n    <tr><td class=\"mono\">Uses</td><td class=\"mono\">military and government</td></tr>\n    <tr><td class=\"mono\">Developed by</td><td class=\"mono\">educators</td></tr>\n    <tr><td class=\"mono\">Two questions</td><td class=\"mono\">the atomic bomb; government files on citizens</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The two questions are the exam item: the atomic bomb and the government&#39;s files on its citizens.</p>\n  </div>\n  <div class=\"ar\">السؤالين هما بند الامتحان: القنبلة الذرية وملفات الحكومة عن مواطنيها.</div>\n</div>"
    },
    {
     "id": "acm",
     "title": "مبادئ الـ ACM",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>ACM principles <span class=\"g\">مبادئ الـ ACM</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.8</span>\n  <span class=\"lead\">تمانية مبادئ للمهنيين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The Association for Computing Machinery, the ACM, is an association for computing professionals. Although these people are specialists in this area, their guidelines for members can serve as a model for all computer users. Their members agree to contribute to society and human well-being, avoid harm to others, be honest and trustworthy, be fair and take action not to discriminate, honor property rights including copyright and patents, give proper credit for intellectual property, respect the privacy of others, and honor confidentiality.</p>\n  </div>\n  <div class=\"ar\">جمعية الـ ACM، الـ Association for Computing Machinery، جمعية لمحترفي الحوسبة. ورغم إن دول متخصصين في المجال، إرشادات العضوية بتاعتهم تنفع تبقى نموذج لكل مستخدمي الحاسوب. وأعضاؤها بيوافقوا إنهم يساهموا في المجتمع ورفاهية الإنسان، ويتجنبوا إيذاء الآخرين، ويكونوا صادقين وأمناء، ويكونوا منصفين ويتحركوا ضد التمييز، ويحترموا حقوق الملكية بما فيها حقوق النشر وبراءات الاختراع، ويدّيوا الفضل المناسب للملكية الفكرية، ويحترموا خصوصية الآخرين، ويحفظوا السرية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Principle</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">Contribute to society and human well-being</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">Avoid harm to others</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">Be honest and trustworthy</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">Be fair and take action not to discriminate</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">Honor property rights including copyright and patents</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">Give proper credit for intellectual property</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">Respect the privacy of others</td></tr>\n    <tr><td class=\"mono\">8</td><td class=\"mono\">Honor confidentiality</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Principle 1 says systems will minimize the negative effects of computer systems, be used in socially responsible ways, and make others aware of the potentially harmful effects. Principle 2 includes harm from loss of systems or data, and harm to the environment from computer systems.</p>\n  </div>\n  <div class=\"ar\">المبدأ الأول بيقول إن الأنظمة هتقلل الآثار السلبية لأنظمة الكمبيوتر، وتُستخدم بطرق مسؤولة اجتماعيًا، وتوعّي الآخرين بالآثار الضارة المحتملة. والمبدأ التاني بيشمل الضرر من فقدان الأنظمة أو البيانات، والضرر على البيئة من أنظمة الكمبيوتر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Principle 3 means not to make false claims about yourself or your systems, their limitations or problems. Principle 4 is about inequalities between haves and have-nots, powerful companies and the government. Principle 5 says that even when there is no legal or licensed limitation, it is not ethical to duplicate or copy. Principle 6 says that even if there is no copyright, it is unethical to take personal credit for someone else&#39;s work. Principle 7 means protect your data, allow only authorized access and correct errors. Principle 8 means information is private and, unless specifically stated otherwise, is not to be shared.</p>\n  </div>\n  <div class=\"ar\">المبدأ التالت معناه ماتقولش ادعاءات غلط عن نفسك أو أنظمتك أو حدودها أو مشاكلها. والرابع عن الفوارق بين اللي عندهم واللي ماعندهمش، والشركات القوية والحكومة. والخامس بيقول حتى لو مفيش قيد قانوني أو ترخيصي، فمش أخلاقي تكرر أو تنسخ. والسادس بيقول حتى لو مفيش حقوق نشر، فغير أخلاقي تاخد فضل شغل حد تاني لنفسك. والسابع معناه احمي بياناتك، واسمح بالوصول المصرح بس، وصحّح الأخطاء. والثامن معناه إن المعلومة خاصة، ولو ماتقالش غير كده صراحةً، ماتتشاركش.</div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 4 · 4.9</span>\n  <span class=\"lead\">اللي بيتكرر في الفصل دا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The chapter gives four things to keep: the definition of computer ethics and its three common issues, the two examples where possibility is not permission, the ten commandments in their order, and the eight ACM principles. Around them sit the reasons the field keeps growing, the links to religion, justice and law, and the two questions from the 1940s about the atomic bomb and government files.</p>\n  </div>\n  <div class=\"ar\">الفصل بيدي أربع حاجات تتحفظ: تعريف أخلاقيات الحاسوب وقضاياه التلاتة الشائعة، والمثالين اللي بيوضّحوا إن الإمكانية مش إذن، والوصايا العشر بترتيبها، وتمانية مبادئ للـ ACM. وحوالينهم أسباب إن المجال بيكبر، والروابط بالدين والعدالة والقانون، والسؤالين من الأربعينات عن القنبلة الذرية وملفات الحكومة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>What to remember</th></tr>\n    <tr><td class=\"mono\">Definition</td><td class=\"mono\">moral principles that regulate the use of computers</td></tr>\n    <tr><td class=\"mono\">Three issues</td><td class=\"mono\">intellectual property, privacy, effect on society</td></tr>\n    <tr><td class=\"mono\">Ten</td><td class=\"mono\">the commandments, in order</td></tr>\n    <tr><td class=\"mono\">Eight</td><td class=\"mono\">the ACM principles</td></tr>\n    <tr><td class=\"mono\">Two 1940s questions</td><td class=\"mono\">the atomic bomb; government files on citizens</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Ethics is:",
     "qAr": "الأخلاق هي:",
     "opts": [
      "a set of laws enforced by courts",
      "a set of moral principles that govern the behavior of a group or individual",
      "a set of technical rules",
      "a religious ritual"
     ],
     "optsAr": [
      "قوانين بتطبقها المحاكم",
      "مجموعة مبادئ معنوية بتحكم سلوك جماعة أو فرد",
      "قواعد تقنية",
      "طقس ديني"
     ],
     "a": 1,
     "why": "That is the definition in the chapter.",
     "whyAr": "ده التعريف اللي في الفصل.",
     "sec": "definition"
    },
    {
     "type": "mc",
     "q": "Computer ethics is:",
     "qAr": "أخلاقيات الحاسوب هي:",
     "opts": [
      "a set of moral principles that regulate the use of computers",
      "a law for software companies",
      "a way to encrypt data",
      "a hardware standard"
     ],
     "optsAr": [
      "مجموعة مبادئ معنوية بتنظّم استخدام الحاسوب",
      "قانون لشركات البرمجيات",
      "طريقة لتشفير البيانات",
      "معيار للهاردوير"
     ],
     "a": 0,
     "why": "It regulates the use of computers.",
     "whyAr": "هي بتنظّم استخدام الحاسوب.",
     "sec": "definition"
    },
    {
     "type": "mc",
     "q": "Which is a common issue of computer ethics?",
     "qAr": "أنهي واحدة من قضايا أخلاقيات الحاسوب الشائعة؟",
     "opts": [
      "hardware cost",
      "intellectual property rights",
      "network speed",
      "screen size"
     ],
     "optsAr": [
      "تكلفة الهاردوير",
      "حقوق الملكية الفكرية",
      "سرعة الشبكة",
      "حجم الشاشة"
     ],
     "a": 1,
     "why": "The three issues are IP, privacy, effect on society.",
     "whyAr": "التلاتة: ملكية فكرية، وخصوصية، وأثر على المجتمع.",
     "sec": "definition"
    },
    {
     "type": "mc",
     "q": "Duplicating copyrighted electronic content without the author's approval is:",
     "qAr": "تكرار محتوى إلكتروني محمي بحقوق نشر من غير موافقة المؤلف:",
     "opts": [
      "acceptable",
      "wrong according to computer ethics",
      "required",
      "a legal right"
     ],
     "optsAr": [
      "مقبول",
      "غلط حسب أخلاقيات الحاسوب",
      "مطلوب",
      "حق قانوني"
     ],
     "a": 1,
     "why": "The chapter says it is wrong.",
     "whyAr": "الفصل بيقول إنه غلط.",
     "sec": "examples"
    },
    {
     "type": "mc",
     "q": "Accessing someone's personal information on a computer system is:",
     "qAr": "الوصول لمعلومات شخص شخصية على نظام حاسوب:",
     "opts": [
      "ethical if no files are deleted",
      "unethical",
      "allowed for administrators",
      "required for backups"
     ],
     "optsAr": [
      "أخلاقي لو مفيش ملفات اتمسحت",
      "غير أخلاقي",
      "مسموح للمسؤولين",
      "مطلوب للنسخ الاحتياطي"
     ],
     "a": 1,
     "why": "Computer ethics advises it is unethical.",
     "whyAr": "أخلاقيات الحاسوب بتقول إنه غير أخلاقي.",
     "sec": "examples"
    },
    {
     "type": "mc",
     "q": "The two examples in the chapter show that:",
     "qAr": "المثالين في الفصل بيوضّحوا إن:",
     "opts": [
      "possibility is not permission",
      "technology is always wrong",
      "laws are unnecessary",
      "copying is always legal"
     ],
     "optsAr": [
      "الإمكانية مش إذن",
      "التكنولوجيا دايمًا غلط",
      "القوانين مالهاش لازمة",
      "النسخ دايمًا قانوني"
     ],
     "a": 0,
     "why": "Being able to do it does not make it right.",
     "whyAr": "قدرتك على الفعل مابتخليهوش صح.",
     "sec": "examples"
    },
    {
     "type": "mc",
     "q": "Computer ethics promotes discussion of computers' influence in:",
     "qAr": "أخلاقيات الحاسوب بتشجّع النقاش عن تأثير الحاسوب في:",
     "opts": [
      "agriculture and mining",
      "artificial intelligence and human communication",
      "civil engineering",
      "astrophysics"
     ],
     "optsAr": [
      "الزراعة والتعدين",
      "الذكاء الاصطناعي والاتصال الإنساني",
      "الهندسة المدنية",
      "الفيزياء الفلكية"
     ],
     "a": 1,
     "why": "Those two areas are named.",
     "whyAr": "المجالين دول مذكورين.",
     "sec": "impact"
    },
    {
     "type": "mc",
     "q": "Why do ethical standards keep changing?",
     "qAr": "ليه المعايير الأخلاقية بتفضل تتغير؟",
     "opts": [
      "because laws change every year",
      "because computer ethics creates standards for new issues raised by new technologies",
      "because hardware gets cheaper",
      "because universities require it"
     ],
     "optsAr": [
      "لأن القوانين بتتغير كل سنة",
      "لأن أخلاقيات الحاسوب بتعمل معايير لقضايا جديدة بترفعها تكنولوجيات جديدة",
      "لأن الهاردوير بيرخص",
      "لأن الجامعات بتطلب كده"
     ],
     "a": 1,
     "why": "New technology raises new issues.",
     "whyAr": "التكنولوجيا الجديدة بترفع قضايا جديدة.",
     "sec": "impact"
    },
    {
     "type": "mc",
     "q": "Software quality depends in some cases on:",
     "qAr": "جودة البرمجيات بتعتمد في بعض الحالات على:",
     "opts": [
      "the developers' and managers' attitudes towards the process",
      "the office location",
      "the marketing budget",
      "the compiler speed"
     ],
     "optsAr": [
      "مواقف المطورين والمديرين تجاه العملية",
      "مكان المكتب",
      "ميزانية التسويق",
      "سرعة المترجم"
     ],
     "a": 0,
     "why": "Attitudes and ethical behavior.",
     "whyAr": "المواقف والسلوك الأخلاقي.",
     "sec": "why"
    },
    {
     "type": "mc",
     "q": "Computer ethics is increasingly important because of:",
     "qAr": "أخلاقيات الحاسوب بتزيد أهميتها بسبب:",
     "opts": [
      "fewer computers",
      "the rising number of cyber crime issues",
      "open source software",
      "cheaper hardware"
     ],
     "optsAr": [
      "أجهزة أقل",
      "تزايد قضايا جرائم الإنترنت",
      "البرمجيات مفتوحة المصدر",
      "هاردوير أرخص"
     ],
     "a": 1,
     "why": "Rising cyber crime.",
     "whyAr": "تزايد جرائم الإنترنت.",
     "sec": "why"
    },
    {
     "type": "mc",
     "q": "Which is NOT one of the cyber crime issues listed?",
     "qAr": "أنهي واحد مش من قضايا جرائم الإنترنت المذكورة؟",
     "opts": [
      "software piracy",
      "spamming",
      "target marketing",
      "open-source development"
     ],
     "optsAr": [
      "قرصنة البرمجيات",
      "السبام",
      "التسويق الموجّه",
      "تطوير المصادر المفتوحة"
     ],
     "a": 3,
     "why": "The list is piracy, unauthorized access, pornography, spamming, target marketing, hacking.",
     "whyAr": "القائمة: قرصنة، وصول غير مصرح، إباحية، سبام، تسويق موجّه، اختراق.",
     "sec": "why"
    },
    {
     "type": "mc",
     "q": "The FIRST commandment of computer ethics is:",
     "qAr": "الوصية الأولى في أخلاقيات الحاسوب هي:",
     "opts": [
      "You will not use a computer to steal.",
      "You will not use a computer to harm other people.",
      "You will not snoop around in other people's files.",
      "You will not bear false witness."
     ],
     "optsAr": [
      "ما تستخدمش حاسوب عشان تسرق",
      "ما تستخدمش حاسوب لإيذاء ناس تانية",
      "ما تتجسّسش على ملفات الناس",
      "ما تشهدش زور"
     ],
     "a": 1,
     "why": "Harm to people is number one.",
     "whyAr": "إيذاء الناس هو رقم واحد.",
     "sec": "commandments"
    },
    {
     "type": "mc",
     "q": "Interfering with other people's computer work is:",
     "qAr": "التدخل في شغل الحاسوب بتاع ناس تانية:",
     "opts": [
      "commandment 2",
      "commandment 5",
      "commandment 9",
      "not in the list"
     ],
     "optsAr": [
      "الوصية ٢",
      "الوصية ٥",
      "الوصية ٩",
      "مش في القائمة"
     ],
     "a": 0,
     "why": "It is the second commandment.",
     "whyAr": "هي الوصية التانية.",
     "sec": "commandments"
    },
    {
     "type": "mc",
     "q": "Which commandment covers snooping in other people's computer files?",
     "qAr": "أنهي وصية بتغطي التجسّس على ملفات الناس؟",
     "opts": [
      "1",
      "3",
      "7",
      "10"
     ],
     "optsAr": [
      "١",
      "٣",
      "٧",
      "١٠"
     ],
     "a": 1,
     "why": "The third commandment.",
     "whyAr": "الوصية التالتة.",
     "sec": "commandments"
    },
    {
     "type": "mc",
     "q": "The tenth commandment is about:",
     "qAr": "الوصية العاشرة عن:",
     "opts": [
      "paying for software",
      "consideration and respect for fellow humans",
      "not stealing",
      "social consequences"
     ],
     "optsAr": [
      "الدفع مقابل البرمجيات",
      "الاحترام والتقدير لبني آدمين زيك",
      "عدم السرقة",
      "التبعات الاجتماعية"
     ],
     "a": 1,
     "why": "It is the general one about respect.",
     "whyAr": "هي الوصية العامة عن الاحترام.",
     "sec": "commandments"
    },
    {
     "type": "mc",
     "q": "The ninth commandment asks you to think about:",
     "qAr": "الوصية التاسعة بتطلب منك تفكر في:",
     "opts": [
      "the social consequences of the program you write",
      "the cost of the hardware",
      "your salary",
      "the marketing plan"
     ],
     "optsAr": [
      "التبعات الاجتماعية للبرنامج اللي بتكتبه",
      "تكلفة الهاردوير",
      "مرتبك",
      "خطة التسويق"
     ],
     "a": 0,
     "why": "Social consequences of the program or system.",
     "whyAr": "التبعات الاجتماعية للبرنامج أو النظام.",
     "sec": "commandments"
    },
    {
     "type": "mc",
     "q": "Ethics is a branch of:",
     "qAr": "الأخلاق فرع من:",
     "opts": [
      "mathematics",
      "philosophy",
      "engineering",
      "law only"
     ],
     "optsAr": [
      "الرياضيات",
      "الفلسفة",
      "الهندسة",
      "القانون بس"
     ],
     "a": 1,
     "why": "Ethics is a branch of philosophy.",
     "whyAr": "الأخلاق فرع من الفلسفة.",
     "sec": "philosophy"
    },
    {
     "type": "mc",
     "q": "Why must ethical definitions go beyond religious boundaries?",
     "qAr": "ليه تعريفات الأخلاق لازم تعدي حدود الدين؟",
     "opts": [
      "because religion has no rules",
      "because societies include people of different beliefs",
      "because ethics is illegal",
      "because laws forbid religion"
     ],
     "optsAr": [
      "لأن الدين مالهوش قواعد",
      "لأن المجتمعات فيها ناس بعقائد مختلفة",
      "لأن الأخلاق غير قانونية",
      "لأن القوانين بتمنع الدين"
     ],
     "a": 1,
     "why": "Different beliefs in one society.",
     "whyAr": "عقائد مختلفة في مجتمع واحد.",
     "sec": "philosophy"
    },
    {
     "type": "mc",
     "q": "Ethics is linked to legal systems because it involves:",
     "qAr": "الأخلاق مرتبطة بالأنظمة القانونية لأنها بتشمل:",
     "opts": [
      "concepts of justice",
      "tax rules",
      "traffic rules",
      "company policy"
     ],
     "optsAr": [
      "مفاهيم العدالة",
      "قواعد الضرايب",
      "قواعد المرور",
      "سياسة الشركة"
     ],
     "a": 0,
     "why": "Justice, right and wrong.",
     "whyAr": "العدالة والصح والغلط.",
     "sec": "philosophy"
    },
    {
     "type": "mc",
     "q": "People began questioning the ethics of computers in:",
     "qAr": "الناس بدأت تسأل عن أخلاقيات الحاسوب في:",
     "opts": [
      "the 1940s",
      "the 1980s",
      "the 2000s",
      "the 1890s"
     ],
     "optsAr": [
      "الأربعينات",
      "التمانينات",
      "الألفينات",
      "التسعينات"
     ],
     "a": 0,
     "why": "Very early on, in the 1940s.",
     "whyAr": "من بدري جدًا، في الأربعينات.",
     "sec": "history"
    },
    {
     "type": "mc",
     "q": "The two 1940s questions were about:",
     "qAr": "السؤالين في الأربعينات كانوا عن:",
     "opts": [
      "the atomic bomb and government files on citizens",
      "the internet and e-mail",
      "video games and violence",
      "social media and privacy"
     ],
     "optsAr": [
      "القنبلة الذرية وملفات الحكومة عن المواطنين",
      "الإنترنت والإيميل",
      "ألعاب الفيديو والعنف",
      "السوشيال ميديا والخصوصية"
     ],
     "a": 0,
     "why": "Both are named in the chapter.",
     "whyAr": "الاتنين مذكورين في الفصل.",
     "sec": "history"
    },
    {
     "type": "mc",
     "q": "The ACM is:",
     "qAr": "الـ ACM هي:",
     "opts": [
      "a government agency",
      "an association for computing professionals",
      "a software company",
      "a university"
     ],
     "optsAr": [
      "جهة حكومية",
      "جمعية لمحترفي الحوسبة",
      "شركة برمجيات",
      "جامعة"
     ],
     "a": 1,
     "why": "Association for Computing Machinery.",
     "whyAr": "Association for Computing Machinery.",
     "sec": "acm"
    },
    {
     "type": "mc",
     "q": "ACM principle 5 says:",
     "qAr": "مبدأ ACM الخامس بيقول:",
     "opts": [
      "honor property rights including copyright and patents",
      "avoid harm to others",
      "be honest",
      "respect privacy"
     ],
     "optsAr": [
      "احترام حقوق الملكية بما فيها حقوق النشر وبراءات الاختراع",
      "تجنّب إيذاء الآخرين",
      "كن صادقًا",
      "احترم الخصوصية"
     ],
     "a": 0,
     "why": "Even without a legal limitation, copying is not ethical.",
     "whyAr": "حتى من غير قيد قانوني، النسخ مش أخلاقي.",
     "sec": "acm"
    },
    {
     "type": "mc",
     "q": "ACM principle 6 is about:",
     "qAr": "مبدأ ACM السادس عن:",
     "opts": [
      "giving proper credit for intellectual property",
      "avoiding harm",
      "honoring confidentiality",
      "contributing to society"
     ],
     "optsAr": [
      "إعطاء الفضل المناسب للملكية الفكرية",
      "تجنّب الضرر",
      "حفظ السرية",
      "المساهمة في المجتمع"
     ],
     "a": 0,
     "why": "Even without copyright, taking credit is unethical.",
     "whyAr": "حتى من غير حقوق نشر، أخذ الفضل غير أخلاقي.",
     "sec": "acm"
    },
    {
     "type": "mc",
     "q": "ACM principle 8 means:",
     "qAr": "مبدأ ACM الثامن معناه:",
     "opts": [
      "information is private and not to be shared unless stated otherwise",
      "all data should be public",
      "share everything with the team",
      "keep no records"
     ],
     "optsAr": [
      "المعلومة خاصة وماتتشاركش إلا لو اتقال غير كده",
      "كل البيانات لازم تكون عامة",
      "شارك كل حاجة مع الفريق",
      "ماتحفظش سجلات"
     ],
     "a": 0,
     "why": "Honor confidentiality.",
     "whyAr": "حفظ السرية.",
     "sec": "acm"
    }
   ]
  },
  {
   "n": 5,
   "id": "l5",
   "title": "أهمية أخلاقيات الحاسوب",
   "en": "Importance of Computer Ethics",
   "kicker": "Human Rights and Computer Ethics · Lecture 5",
   "h1": "أهمية أخلاقيات الحاسوب: الأهداف والإرشادات والمخالفات",
   "sub": "ليه أخلاقيات الحاسوب مهمة، والأسباب العملية، والأهداف التلاتة، وإرشادات المستخدم، والأنشطة اللي بتخالفها، وطرق التحسين، والفرق بين الأخلاق العامة والشخصية، والسلوك الأخلاقي، وأخلاقيات المجتمع والشغل، ومانر ١٩٧٦.",
   "sections": [
    {
     "id": "whyimportant",
     "title": "ليه أخلاقيات الحاسوب مهمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Why computer ethics matters <span class=\"g\">ليه أخلاقيات الحاسوب مهمة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.1</span>\n  <span class=\"lead\">جرائم الإنترنت هي السبب.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computer ethics are increasingly important because of the rising number of cyber crime issues, including software piracy, unauthorized access, pornography, spamming, target marketing and hacking.</p>\n  </div>\n  <div class=\"ar\">أخلاقيات الحاسوب بتزيد أهميتها بسبب تزايد قضايا جرائم الإنترنت، وبتشمل قرصنة البرمجيات، والوصول غير المصرح، والمواد الإباحية، والسبام، والتسويق الموجّه، والاختراق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Cyber crime issue</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">software piracy</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">unauthorized access</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">pornography</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">spamming</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">target marketing</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">hacking</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This is the same list chapter 1 gave. Chapter 2 turns it into the reason the subject exists: every one of the six is a behaviour, and behaviour is what ethics regulates.</p>\n  </div>\n  <div class=\"ar\">دي نفس القائمة اللي جت في الفصل الأول. والفصل التاني بيحوّلها لسبب وجود المادة: كل واحدة من الستة سلوك، والسلوك هو اللي الأخلاق بتنظّمه.</div>\n</div>"
    },
    {
     "id": "need",
     "title": "ليه لازم نهتم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Why we need to concern ourselves <span class=\"g\">ليه لازم نهتم</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.2</span>\n  <span class=\"lead\">خمس أسباب عملية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>We need to concern ourselves with computer ethics to protect personal and commercial information such as login and password information, credit card and account information, and government and commercial databases, and to control unwanted internet mail and ads, which is spam. It also controls plagiarism, student identity fraud, and the use of copyrighted material.</p>\n  </div>\n  <div class=\"ar\">لازم نهتم بأخلاقيات الحاسوب عشان نحمي المعلومات الشخصية والتجارية زي بيانات الدخول وكلمات السر، ومعلومات الكروت والحسابات، وقواعد بيانات الحكومة والشركات، ونcontrol البريد والإنترنت غير المرغوب فيه والإعلانات، وهو السبام. وبتcontrol كمان الانتحال، وتزوير هوية الطلاب، واستخدام المواد المحمية بحقوق نشر.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The rest of the list: to make ICT available and accessible to all peoples, including the disabled and the deprived, with accessibility kept in mind during curriculum design in educational contexts so the capabilities of the technology are maximized; to suppress dishonest business practices and protect and encourage fair competition; and to promote moral and social values in society.</p>\n  </div>\n  <div class=\"ar\">وباقي القائمة: إن تكنولوجيا المعلومات والاتصالات تبقى متاحة ومتاحة للوصول لكل الناس، بما فيهم ذوو الإعاقة والمحرومين، مع مراعاة الوصول أثناء تصميم المناهج في السياق التعليمي عشان قدرات التكنولوجيا تبقى أقصى ما يمكن؛ وكبح الممارسات التجارية غير النزيهة وحماية وتشجيع المنافسة العادلة؛ وتعزيز القيم المعنوية والاجتماعية في المجتمع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Reason</th><th>Detail</th></tr>\n    <tr><td>Protect</td><td class=\"mono\">login and password, credit card, accounts, databases</td></tr>\n    <tr><td>Control</td><td class=\"mono\">spam, unwanted mail and ads</td></tr>\n    <tr><td>Control</td><td class=\"mono\">plagiarism, student identity fraud, copyrighted material</td></tr>\n    <tr><td>Make accessible</td><td class=\"mono\">ICT for all, including the disabled and the deprived</td></tr>\n    <tr><td>Suppress</td><td class=\"mono\">dishonest business practices, protect fair competition</td></tr>\n    <tr><td>Promote</td><td class=\"mono\">moral and social values</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "objectives",
     "title": "أهداف أخلاقيات الحاسوب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Objectives of computer ethics <span class=\"g\">أهداف أخلاقيات الحاسوب</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.3</span>\n  <span class=\"lead\">تلات أهداف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computer ethics was created with three objectives: to ensure the privacy and safety of computer users, to help people use the computer in the right ways, and to guarantee that work done by someone is not declared by other people.</p>\n  </div>\n  <div class=\"ar\">أخلاقيات الحاسوب اتعملت بتلات أهداف: إنها تضمن خصوصية وأمان مستخدمي الحاسوب، وتساعد الناس يستخدموا الحاسوب بالطرق الصحيحة، وتضمن إن الشغل اللي عمله حد ماتعلنوش ناس تانية باسمهم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Objective</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">ensure the privacy and safety of computer users</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">help people use the computer in the right ways</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">guarantee that work done by someone is not declared by other people</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "guidelines",
     "title": "إرشادات لمستخدم الحاسوب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Guidelines for a computer user <span class=\"g\">إرشادات لمستخدم الحاسوب</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.4</span>\n  <span class=\"lead\">أربع قواعد عملية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The chapter gives four guidelines that any computer user can follow. Avoid using the computer to harm other people, such as creating a bomb or destroying other people&#39;s work. Do not use a computer for stealing activities such as breaking into a bank or company. Make sure a copy of software has been paid for before it is used, because software is an intellectual product. And do not use other people&#39;s computer resources without authorization, because that can be declared as hacking.</p>\n  </div>\n  <div class=\"ar\">الفصل بيدي أربع إرشادات أي مستخدم حاسوب ينفع يتبعها. ابعد عن استخدام الحاسوب لإيذاء ناس تانية، زي عمل قنبلة أو تدمير شغل ناس تانية. ماتستخدمش الحاسوب في أنشطة سرقة زي اقتحام بنك أو شركة. تأكد إن نسخة البرنامج مدفوعة قبل ما تستخدمها، لأن البرنامج منتج فكري. وماتستخدمش موارد حاسوب ناس تانية من غير تصريح، لأن ده ممكن يتوصف إنه اختراق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Guideline</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">do not harm: a bomb, destroying other people&#39;s work</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">do not steal: breaking into a bank or company</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">pay for software: it is an intellectual product</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">do not use resources without authorization: that is hacking</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "violations",
     "title": "أنشطة بتخالف الأخلاقيات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Activities that break computer ethics <span class=\"g\">أنشطة بتخالف أخلاقيات الحاسوب</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.5</span>\n  <span class=\"lead\">خمسة أنشطة بأسمائها.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Stealing funds via computers: the one who does it must be very intelligent to manipulate the computer system and access it. Unauthorized computer entry: the perpetrator steals a company&#39;s trade secrets and data and sells it to competitors, which involves both property and privacy. Hacking: any computer-related activity which is not sanctioned or approved by the owner of a system or network. Plagiarism: duplicating copyrighted content without the author&#39;s approval and taking any source without credit to the original author. Phishing scam: attempts by scammers to trick people into giving out personal information such as bank account numbers, passwords and credit card numbers.</p>\n  </div>\n  <div class=\"ar\">سرقة الأموال بالحاسوب: اللي بيعملها لازم يكون ذكي جدًا عشان يتلاعب في نظام الحاسوب ويوصل له. الدخول غير المصرح للحاسوب: الجاني بيسرق أسرار تجارية وبيانات شركة ويبيعها للمنافسين، وده بيشمل الملكية والخصوصية. الاختراق: أي نشاط متعلق بالحاسوب غير مصرح أو غير موافق عليه من صاحب النظام أو الشبكة. الانتحال: تكرار محتوى محمي بحقوق نشر من غير موافقة المؤلف وأخذ أي مصدر من غير ذكر المؤلف الأصلي. التصيّد: محاولات المحتالين يخدعوا الناس عشان يدّيوا معلومات شخصية زي أرقام الحسابات البنكية وكلمات السر وأرقام الكروت.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Activity</th><th>What it is</th></tr>\n    <tr><td>Stealing funds</td><td class=\"mono\">manipulating the system to take money</td></tr>\n    <tr><td>Unauthorized entry</td><td class=\"mono\">stealing trade secrets and selling them: property and privacy</td></tr>\n    <tr><td>Hacking</td><td class=\"mono\">any activity not sanctioned by the system owner</td></tr>\n    <tr><td>Plagiarism</td><td class=\"mono\">copying without approval, using a source without credit</td></tr>\n    <tr><td>Phishing</td><td class=\"mono\">tricking people out of passwords, accounts, card numbers</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Three of the five are named in the cyber crime list of section 1. The two additions here are stealing funds and unauthorized entry, and each one has its own definition to learn.</p>\n  </div>\n  <div class=\"ar\">تلاتة من الخمسة موجودين في قائمة جرائم الإنترنت في القسم الأول. والزيادتين هنا هما سرقة الأموال والدخول غير المصرح، وكل واحد ليه تعريفه اللي يتحفظ.</div>\n</div>"
    },
    {
     "id": "improve",
     "title": "طرق تحسين الأخلاقيات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Ways to improve ethics <span class=\"g\">طرق تحسين الأخلاقيات</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.6</span>\n  <span class=\"lead\">أربع حاجات ماتنشرهماش.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The chapter gives four ways to reduce unethical acts when using computers: avoid or do not show on the internet any form of pornography and nudism; avoid or do not show any information which has the tendency to distract societies, especially information related to insulting races and religions; avoid or do not show any form of exploitation of under-age children; and do not publish any information correlated to unethical activities such as pirating, hacking and cracking.</p>\n  </div>\n  <div class=\"ar\">الفصل بيدي أربع طرق لتقليل الأفعال غير الأخلاقية عند استخدام الحاسوب: ابعد أو ماتعرضش على الإنترنت أي شكل من المواد الإباحية والعري؛ وابعد أو ماتعرضش أي معلومات عندها ميل تشتّت المجتمعات، خصوصًا المتعلقة بإهانة الأعراق والأديان؛ وابعد أو ماتعرضش أي شكل من استغلال الأطفال القُصّر؛ وماتنشرش أي معلومات مرتبطة بأنشطة غير أخلاقية زي القرصنة والاختراق والكراك.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Do not publish</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">no pornography or nudism</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">no material insulting races or religions</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">no exploitation of under-age children</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">no publishing pirating, hacking, cracking</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "ethicsvmorals",
     "title": "الأخلاق العامة والشخصية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Ethics against morals <span class=\"g\">الأخلاق العامة والأخلاق الشخصية</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.7</span>\n  <span class=\"lead\">مصدر خارجي ولا مبدأ شخصي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ethics and morals both relate to right and wrong conduct, and they are sometimes used interchangeably, but they are different. Ethics refer to rules provided by an external source, for example codes of conduct in workplaces or principles in religions. Morals refer to an individual&#39;s own principles regarding right and wrong.</p>\n  </div>\n  <div class=\"ar\">الأخلاق العامة ethics والأخلاق الشخصية morals الاتنين متعلقين بالسلوك الصح والغلط، وساعات بيتستخدموا بالتبادل، لكنهم مختلفين. الـ ethics قواعد من مصدر خارجي، زي مدونات السلوك في أماكن الشغل أو مبادئ الأديان. والـ morals مبادئ الفرد نفسه عن الصح والغلط.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Term</th><th>Source</th><th>Examples</th></tr>\n    <tr><td>Ethics</td><td class=\"mono\">rules from an external source</td><td class=\"mono\">workplace codes, religious principles</td></tr>\n    <tr><td>Morals</td><td class=\"mono\">an individual&#39;s own principles</td><td class=\"mono\">generosity, honesty, integrity, kindness</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The examples follow the same split: societal ethical behaviour includes respect for another&#39;s property, refraining from violence against another, and treating others with civility. Morals are listed as generosity, honesty, integrity and kindness, and the chapter defines each one: generosity is the willingness to give resources, help or time; honesty is being truthful and sincere; integrity is sticking to your moral and ethical principles and values; kindness is being considerate and treating others well.</p>\n  </div>\n  <div class=\"ar\">والأمثلة ماشية على نفس التقسيم: السلوك الأخلاقي المجتمعي بيشمل احترام ملكية الآخر، والامتناع عن العنف ضده، والتعامل معاه بلطف. والـ morals متذكرين ككرم وصدق واستقامة ولطف، والفصل بيعرّف كل واحد: الكرم هو الرغبة في إعطاء موارد أو مساعدة أو وقت؛ والصدق هو إنك تكون صادق ومخلص؛ والاستقامة هي التزامك بمبادئك وقيمك؛ واللطف هو إنك تكون مراعي وتتعامل مع الناس كويس.</div>\n</div>"
    },
    {
     "id": "behaviour",
     "title": "السلوك الأخلاقي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Ethical conduct <span class=\"g\">السلوك الأخلاقي</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.8</span>\n  <span class=\"lead\">قيم يقيسها المجتمع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ethical conduct means acting in ways consistent with what society and individuals typically think are good values. Ethical behaviour tends to be good for business and involves demonstrating respect for key moral principles that include honesty, fairness, equality, dignity, diversity and individual rights.</p>\n  </div>\n  <div class=\"ar\">السلوك الأخلاقي معناه إنك تتصرف بطرق متوافقة مع اللي المجتمع والأفراد عادة بيعتبروه قيم جيدة. والسلوك الأخلاقي غالبًا بيكون مفيد للشغل، وبيشمل إظهار احترام لمبادئ معنوية أساسية منها الصدق والإنصاف والمساواة والكرامة والتنوع وحقوق الفرد.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Principle</th><th>What it means</th></tr>\n    <tr><td>honesty</td><td class=\"mono\">truthful</td></tr>\n    <tr><td>fairness</td><td class=\"mono\">equal treatment</td></tr>\n    <tr><td>equality</td><td class=\"mono\">no discrimination</td></tr>\n    <tr><td>dignity</td><td class=\"mono\">respect for the person</td></tr>\n    <tr><td>diversity</td><td class=\"mono\">difference is accepted</td></tr>\n    <tr><td>individual rights</td><td class=\"mono\">the person decides for themselves</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "society",
     "title": "الأخلاق في المجتمع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Ethics in society <span class=\"g\">الأخلاق في المجتمع</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.9</span>\n  <span class=\"lead\">من أول الحضارة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ethics is important to every society because it plays a critical role in shaping individual behaviour within a society. Since the dawn of human civilization, men have sought to keep human conduct in check to preserve the peace of society. Ethical principles serve as a guide to moral daily living and help us judge whether our behaviour can be justified, and ethics refers to society&#39;s sense of the right way of living our daily lives by establishing rules, principles and values on which we can base our conduct. Values inform our thoughts, words and actions, and they help us grow and develop and create the future we want to experience.</p>\n  </div>\n  <div class=\"ar\">الأخلاق مهمة لكل مجتمع لأنها بتلعب دور حاسم في تشكيل سلوك الأفراد جواه. ومن أول الحضارة البشرية والناس بتحاول تكبح السلوك الإنساني عشان تحافظ على سلام المجتمع. والمبادئ الأخلاقية دليل للحياة اليومية وب تساعدنا نحكم إذا كان سلوكنا مبرر ولا لأ، والأخلاق بتشير لإحساس المجتمع بالطريقة الصح لعيش حياتنا اليومية، عن طريق وضع قواعد ومبادئ وقيم نبني عليها سلوكنا. والقيم بتوجّه أفكارنا وكلامنا وأفعالنا، وبتساعدنا نكبر ونتطور ونصنع المستقبل اللي عايزينه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Shapes</td><td class=\"mono\">individual behaviour in a society</td></tr>\n    <tr><td class=\"mono\">Guides</td><td class=\"mono\">moral daily living, justifies behaviour</td></tr>\n    <tr><td class=\"mono\">Establishes</td><td class=\"mono\">rules, principles and values</td></tr>\n    <tr><td class=\"mono\">Values inform</td><td class=\"mono\">thoughts, words and actions</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "workplace",
     "title": "أخلاقيات مكان الشغل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Workplace ethics <span class=\"g\">أخلاقيات مكان الشغل</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.10</span>\n  <span class=\"lead\">حماية الأصول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A strong ethical culture within a business is important in safeguarding its assets. Employees who abide by workplace ethics would be able to protect and respect the business&#39;s assets. The example given is that they would avoid making personal long-distance calls using the business&#39;s lines.</p>\n  </div>\n  <div class=\"ar\">الثقافة الأخلاقية القوية جوه الشركة مهمة لحماية أصولها. والموظفين اللي بيلتزموا بأخلاقيات مكان الشغل بيقدروا يحموا ويحترموا أصول الشركة. والمثال المذكور إنهم بيبعدوا عن عمل مكالمات شخصية بعيدة المدى على خطوط الشركة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Ethical culture</td><td class=\"mono\">safeguards the business assets</td></tr>\n    <tr><td class=\"mono\">Employees who abide</td><td class=\"mono\">protect and respect the assets</td></tr>\n    <tr><td class=\"mono\">Example of violation</td><td class=\"mono\">personal long-distance calls on business lines</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "maner",
     "title": "مين عمل المصطلح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Who invented computer ethics <span class=\"g\">مين اللي عمل أخلاقيات الحاسوب</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.11</span>\n  <span class=\"lead\">سنة ١٩٧٦.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In 1976, the medical teacher and researcher Walter Maner noticed that ethical decisions are much harder to make when computers are added. He noticed a need for a different branch of ethics when it came to dealing with computers, and the term computer ethics was thus invented. On the professional side, professions have adopted ethical codes and codes of conduct: physicians, lawyers, engineers and other professionals have moral responsibilities, and they know to whom they are responsible.</p>\n  </div>\n  <div class=\"ar\">في ١٩٧٦، المدرس والباحث في الطب والتر مانر لاحظ إن القرارات الأخلاقية بتبقى أصعب بكتير لما الحاسوب يدخل فيها. ولاحظ الحاجة لفرع مختلف من الأخلاق لما نتعامل مع الحاسوب، ومن هنا اتولّد مصطلح أخلاقيات الحاسوب. وعلى الجانب المهني، المهن تبنت مدونات أخلاق ومدونات سلوك: الأطباء والمحاميين والمهندسين وغيرهم عندهم مسؤوليات معنوية، وبيعرفوا هم مسؤولين قدام مين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Who</td><td class=\"mono\">Walter Maner, medical teacher and researcher</td></tr>\n    <tr><td>When</td><td class=\"mono\">1976</td></tr>\n    <tr><td>Why</td><td class=\"mono\">ethical decisions become harder when computers are involved</td></tr>\n    <tr><td>Result</td><td class=\"mono\">the term computer ethics</td></tr>\n    <tr><td>Professions</td><td class=\"mono\">codes of conduct and known responsibilities</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 5 · 5.12</span>\n  <span class=\"lead\">اللي بيتكرر من الفصل التاني.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Chapter 2 answers one question: why computer ethics matters. The answers are the six cyber crime issues, the five practical reasons, the three objectives, the four guidelines, the five activities that break the ethics, and the four ways to improve. Around them sit the split between ethics and morals, the definition of ethical conduct, and the 1976 origin of the term with Walter Maner.</p>\n  </div>\n  <div class=\"ar\">الفصل التاني بيجاوب على سؤال واحد: ليه أخلاقيات الحاسوب مهمة. والإجابات هي الستة جرائم إنترنت، والخمس أسباب العملية، والتلات أهداف، والأربع إرشادات، والخمس أنشطة اللي بتخالف الأخلاقيات، والأربع طرق للتحسين. وحوالينهم الفرق بين الأخلاق العامة والشخصية، وتعريف السلوك الأخلاقي، وأصل المصطلح سنة ١٩٧٦ مع والتر مانر.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Number</th><th>What it counts</th></tr>\n    <tr><td>6</td><td class=\"mono\">cyber crime issues</td></tr>\n    <tr><td>5</td><td class=\"mono\">reasons to care</td></tr>\n    <tr><td>3</td><td class=\"mono\">objectives</td></tr>\n    <tr><td>4</td><td class=\"mono\">guidelines</td></tr>\n    <tr><td>5</td><td class=\"mono\">violations</td></tr>\n    <tr><td>4</td><td class=\"mono\">ways to improve</td></tr>\n    <tr><td>1976</td><td class=\"mono\">Walter Maner, the term</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Computer ethics is increasingly important because of:",
     "qAr": "أخلاقيات الحاسوب بتزيد أهميتها بسبب:",
     "opts": [
      "fewer users",
      "the rising number of cyber crime issues",
      "cheaper software",
      "faster networks"
     ],
     "optsAr": [
      "مستخدمين أقل",
      "تزايد قضايا جرائم الإنترنت",
      "برمجيات أرخص",
      "شبكات أسرع"
     ],
     "a": 1,
     "why": "Rising cyber crime is the reason given.",
     "whyAr": "تزايد جرائم الإنترنت هو السبب المذكور.",
     "sec": "whyimportant"
    },
    {
     "type": "mc",
     "q": "Which is NOT in the cyber crime list?",
     "qAr": "أنهي واحد مش في قائمة جرائم الإنترنت؟",
     "opts": [
      "software piracy",
      "target marketing",
      "hardware repair",
      "hacking"
     ],
     "optsAr": [
      "قرصنة البرمجيات",
      "التسويق الموجّه",
      "تصليح الهاردوير",
      "الاختراق"
     ],
     "a": 2,
     "why": "The list is piracy, unauthorized access, pornography, spamming, target marketing, hacking.",
     "whyAr": "القائمة: قرصنة، وصول غير مصرح، إباحية، سبام، تسويق موجّه، اختراق.",
     "sec": "whyimportant"
    },
    {
     "type": "mc",
     "q": "One practical reason to care about computer ethics is to protect:",
     "qAr": "سبب عملي للاهتمام بأخلاقيات الحاسوب هو حماية:",
     "opts": [
      "login and password information",
      "the screen brightness",
      "the printer",
      "the keyboard"
     ],
     "optsAr": [
      "بيانات الدخول وكلمات السر",
      "سطوع الشاشة",
      "الطابعة",
      "الكيبورد"
     ],
     "a": 0,
     "why": "Personal and commercial information.",
     "whyAr": "المعلومات الشخصية والتجارية.",
     "sec": "need"
    },
    {
     "type": "mc",
     "q": "Computer ethics controls plagiarism and:",
     "qAr": "أخلاقيات الحاسوب بتcontrol الانتحال و:",
     "opts": [
      "student identity fraud",
      "exam schedules",
      "course fees",
      "class sizes"
     ],
     "optsAr": [
      "تزوير هوية الطلاب",
      "جداول الامتحانات",
      "مصاريف الكورس",
      "أعداد الطلبة"
     ],
     "a": 0,
     "why": "Plagiarism and student identity fraud are paired.",
     "whyAr": "الانتحال وتزوير هوية الطلاب مذكورين مع بعض.",
     "sec": "need"
    },
    {
     "type": "mc",
     "q": "Accessibility in computer ethics means:",
     "qAr": "الوصول في أخلاقيات الحاسوب معناه:",
     "opts": [
      "fast internet",
      "ICT available to all, including the disabled and the deprived",
      "free software",
      "bigger screens"
     ],
     "optsAr": [
      "إنترنت سريع",
      "تكنولوجيا المعلومات متاحة للكل بما فيهم ذوو الإعاقة والمحرومين",
      "برمجيات مجانية",
      "شاشات أكبر"
     ],
     "a": 1,
     "why": "Accessibility for all, kept in mind in curriculum design.",
     "whyAr": "الوصول للكل، ومراعى في تصميم المناهج.",
     "sec": "need"
    },
    {
     "type": "mc",
     "q": "One objective of computer ethics is to guarantee that:",
     "qAr": "من أهداف أخلاقيات الحاسوب ضمان إن:",
     "opts": [
      "work done by someone is not declared by other people",
      "all software is free",
      "computers are fast",
      "networks are private"
     ],
     "optsAr": [
      "الشغل اللي عمله حد ماتعلنوش ناس تانية باسمهم",
      "كل البرمجيات مجانية",
      "الأجهزة سريعة",
      "الشبكات خاصة"
     ],
     "a": 0,
     "why": "That is the third objective.",
     "whyAr": "ده الهدف التالت.",
     "sec": "objectives"
    },
    {
     "type": "mc",
     "q": "Which is a guideline for a computer user?",
     "qAr": "أنهي واحد إرشاد لمستخدم الحاسوب؟",
     "opts": [
      "use a computer to harm people",
      "make sure software is paid for before use",
      "use resources without authorization",
      "break into a bank"
     ],
     "optsAr": [
      "استخدم الحاسوب لإيذاء الناس",
      "تأكد إن البرنامج مدفوع قبل الاستخدام",
      "استخدم الموارد من غير تصريح",
      "اقتحم بنك"
     ],
     "a": 1,
     "why": "Software is an intellectual product, so pay for it.",
     "whyAr": "البرنامج منتج فكري، فادفع مقابله.",
     "sec": "guidelines"
    },
    {
     "type": "mc",
     "q": "Using other people's computer resources without authorization can be declared as:",
     "qAr": "استخدام موارد ناس تانية من غير تصريح ممكن يتوصف إنه:",
     "opts": [
      "backup",
      "hacking",
      "sharing",
      "testing"
     ],
     "optsAr": [
      "نسخ احتياطي",
      "اختراق",
      "مشاركة",
      "اختبار"
     ],
     "a": 1,
     "why": "The guideline says it can be declared as hacking.",
     "whyAr": "الإرشاد بيقول ممكن يتوصف إنه اختراق.",
     "sec": "guidelines"
    },
    {
     "type": "mc",
     "q": "Unauthorized computer entry involves:",
     "qAr": "الدخول غير المصرح للحاسوب بيشمل:",
     "opts": [
      "only property",
      "both property and privacy",
      "only privacy",
      "neither"
     ],
     "optsAr": [
      "الملكية بس",
      "الملكية والخصوصية مع بعض",
      "الخصوصية بس",
      "ولا واحد"
     ],
     "a": 1,
     "why": "Trade secrets sold to competitors involve both.",
     "whyAr": "بيع الأسرار التجارية للمنافسين بيشمل الاتنين.",
     "sec": "violations"
    },
    {
     "type": "mc",
     "q": "Hacking is defined as:",
     "qAr": "الاختراق معرّف إنه:",
     "opts": [
      "any activity not sanctioned or approved by the system owner",
      "any program written in C#",
      "copying a file",
      "sending an e-mail"
     ],
     "optsAr": [
      "أي نشاط غير مصرح أو غير موافق عليه من صاحب النظام",
      "أي برنامج مكتوب بـ C#",
      "نسخ ملف",
      "إرسال إيميل"
     ],
     "a": 0,
     "why": "The definition is about approval by the owner.",
     "whyAr": "التعريف عن موافقة صاحب النظام.",
     "sec": "violations"
    },
    {
     "type": "mc",
     "q": "Phishing is:",
     "qAr": "التصيّد هو:",
     "opts": [
      "tricking people into giving personal information",
      "copying software",
      "destroying files",
      "installing hardware"
     ],
     "optsAr": [
      "خدع الناس عشان يدّيوا معلومات شخصية",
      "نسخ برمجيات",
      "تدمير ملفات",
      "تركيب هاردوير"
     ],
     "a": 0,
     "why": "Passwords, account and card numbers.",
     "whyAr": "كلمات سر وأرقام حسابات وكروت.",
     "sec": "violations"
    },
    {
     "type": "mc",
     "q": "Plagiarism means:",
     "qAr": "الانتحال معناه:",
     "opts": [
      "citing the author",
      "duplicating copyrighted content without approval and using a source without credit",
      "writing your own notes",
      "reading a book"
     ],
     "optsAr": [
      "ذكر المؤلف",
      "تكرار محتوى محمي من غير موافقة واستخدام مصدر من غير ذكر صاحبه",
      "كتابة ملاحظاتك",
      "قراءة كتاب"
     ],
     "a": 1,
     "why": "Both parts: no approval, no credit.",
     "whyAr": "الجزئين: مفيش موافقة، ومفيش ذكر للمصدر.",
     "sec": "violations"
    },
    {
     "type": "mc",
     "q": "Which is one of the ways to improve ethics among computer users?",
     "qAr": "أنهي واحدة من طرق تحسين الأخلاقيات؟",
     "opts": [
      "publish hacking tools",
      "avoid publishing anything related to pirating, hacking and cracking",
      "share personal data",
      "ignore insults to religions"
     ],
     "optsAr": [
      "انشر أدوات الاختراق",
      "ابعد عن نشر أي حاجة مرتبطة بالقرصنة والاختراق والكراك",
      "شارك البيانات الشخصية",
      "تجاهل الإهانة للأديان"
     ],
     "a": 1,
     "why": "The fourth way says not to publish such material.",
     "whyAr": "الطريقة الرابعة بتقول ماتنشرش المواد دي.",
     "sec": "improve"
    },
    {
     "type": "mc",
     "q": "Ethics differ from morals because ethics are:",
     "qAr": "الأخلاق العامة تختلف عن الشخصية لأن العامة:",
     "opts": [
      "personal beliefs",
      "rules from an external source",
      "only religious",
      "only legal"
     ],
     "optsAr": [
      "معتقدات شخصية",
      "قواعد من مصدر خارجي",
      "دينية بس",
      "قانونية بس"
     ],
     "a": 1,
     "why": "Workplace codes and religious principles are external.",
     "whyAr": "مدونات الشغل والمبادئ الدينية خارجية.",
     "sec": "ethicsvmorals"
    },
    {
     "type": "mc",
     "q": "Morals are:",
     "qAr": "الأخلاق الشخصية هي:",
     "opts": [
      "codes of conduct in workplaces",
      "an individual's own principles about right and wrong",
      "government laws",
      "company policies"
     ],
     "optsAr": [
      "مدونات سلوك في الشغل",
      "مبادئ الفرد نفسه عن الصح والغلط",
      "قوانين الحكومة",
      "سياسات الشركة"
     ],
     "a": 1,
     "why": "Morals are personal.",
     "whyAr": "الـ morals شخصية.",
     "sec": "ethicsvmorals"
    },
    {
     "type": "mc",
     "q": "Integrity as an example of morals means:",
     "qAr": "الاستقامة كمثال على الأخلاق الشخصية معناها:",
     "opts": [
      "giving resources to others",
      "sticking to your moral and ethical principles and values",
      "being polite",
      "being truthful"
     ],
     "optsAr": [
      "إعطاء موارد للناس",
      "التزامك بمبادئك وقيمك الأخلاقية",
      "اللطف",
      "الصدق"
     ],
     "a": 1,
     "why": "Integrity is sticking to your principles.",
     "whyAr": "الاستقامة هي التزامك بمبادئك.",
     "sec": "ethicsvmorals"
    },
    {
     "type": "mc",
     "q": "Generosity as a moral example means:",
     "qAr": "الكرم كمثال معنوي معناه:",
     "opts": [
      "willingness to give resources, help or time",
      "telling the truth",
      "following rules",
      "respecting property"
     ],
     "optsAr": [
      "الرغبة في إعطاء موارد أو مساعدة أو وقت",
      "قول الحق",
      "اتباع القواعد",
      "احترام الملكية"
     ],
     "a": 0,
     "why": "That is the definition given.",
     "whyAr": "ده التعريف المذكور.",
     "sec": "ethicsvmorals"
    },
    {
     "type": "mc",
     "q": "Ethical conduct is acting in ways consistent with:",
     "qAr": "السلوك الأخلاقي هو التصرف بطرق متوافقة مع:",
     "opts": [
      "what society and individuals typically think are good values",
      "company profit",
      "personal taste",
      "the law only"
     ],
     "optsAr": [
      "اللي المجتمع والأفراد عادة بيعتبروه قيم جيدة",
      "ربح الشركة",
      "الذوق الشخصي",
      "القانون بس"
     ],
     "a": 0,
     "why": "Society and individuals define good values.",
     "whyAr": "المجتمع والأفراد بيحددوا القيم الجيدة.",
     "sec": "behaviour"
    },
    {
     "type": "mc",
     "q": "Which is a key moral principle in ethical behaviour?",
     "qAr": "أنهي واحد من المبادئ المعنوية الأساسية في السلوك الأخلاقي؟",
     "opts": [
      "diversity",
      "speed",
      "profit",
      "silence"
     ],
     "optsAr": [
      "التنوع",
      "السرعة",
      "الربح",
      "السكوت"
     ],
     "a": 0,
     "why": "Honesty, fairness, equality, dignity, diversity, individual rights.",
     "whyAr": "صدق، وإنصاف، ومساواة، وكرامة، وتنوع، وحقوق فرد.",
     "sec": "behaviour"
    },
    {
     "type": "mc",
     "q": "Ethics is important to every society because it:",
     "qAr": "الأخلاق مهمة لكل مجتمع لأنها:",
     "opts": [
      "shapes individual behaviour within the society",
      "raises taxes",
      "builds roads",
      "trains teachers"
     ],
     "optsAr": [
      "بتشكّل سلوك الأفراد جوه المجتمع",
      "بترفع الضرايب",
      "بتبني طرق",
      "بتدرّب مدرسين"
     ],
     "a": 0,
     "why": "It shapes behaviour and preserves peace.",
     "whyAr": "بتشكّل السلوك وبت preserv السلام.",
     "sec": "society"
    },
    {
     "type": "mc",
     "q": "A strong ethical culture in a business is important because it:",
     "qAr": "الثقافة الأخلاقية القوية في الشركة مهمة لأنها:",
     "opts": [
      "safeguards the assets",
      "increases prices",
      "reduces salaries",
      "removes competition"
     ],
     "optsAr": [
      "بتحمي الأصول",
      "بترفع الأسعار",
      "بتقلل المرتبات",
      "بتشيل المنافسة"
     ],
     "a": 0,
     "why": "Employees protect and respect the assets.",
     "whyAr": "الموظفين بيحموا ويحترموا الأصول.",
     "sec": "workplace"
    },
    {
     "type": "mc",
     "q": "Which is an example of violating workplace ethics?",
     "qAr": "أنهي واحد مثال على مخالفة أخلاقيات الشغل؟",
     "opts": [
      "personal long-distance calls on business lines",
      "reporting a bug",
      "backing up files",
      "asking for leave"
     ],
     "optsAr": [
      "مكالمات شخصية بعيدة المدى على خطوط الشركة",
      "الإبلاغ عن خطأ",
      "النسخ الاحتياطي",
      "طلب أجازة"
     ],
     "a": 0,
     "why": "The chapter's own example.",
     "whyAr": "مثال الفصل نفسه.",
     "sec": "workplace"
    },
    {
     "type": "mc",
     "q": "The term computer ethics was invented by:",
     "qAr": "مصطلح أخلاقيات الحاسوب عمله:",
     "opts": [
      "Walter Maner in 1976",
      "Charles Babbage in 1830",
      "Howard Aiken in 1944",
      "Herman Hollerith in 1896"
     ],
     "optsAr": [
      "والتر مانر في ١٩٧٦",
      "تشارلز باباج في ١٨٣٠",
      "هوارد أيكن في ١٩٤٤",
      "هيرمان هوليريث في ١٨٩٦"
     ],
     "a": 0,
     "why": "Maner noticed computers make ethical decisions harder.",
     "whyAr": "مانر لاحظ إن الحاسوب بيصعّب القرارات الأخلاقية.",
     "sec": "maner"
    },
    {
     "type": "mc",
     "q": "Professionals such as physicians, lawyers and engineers:",
     "qAr": "المهن زي الأطباء والمحاميين والمهندسين:",
     "opts": [
      "have no ethical codes",
      "have adopted ethical codes and know to whom they are responsible",
      "are exempt from responsibility",
      "only follow the law"
     ],
     "optsAr": [
      "مالهمش مدونات أخلاق",
      "تبنّوا مدونات أخلاق وبيعرفوا مسؤولين قدام مين",
      "معفيين من المسؤولية",
      "بيتبعوا القانون بس"
     ],
     "a": 1,
     "why": "Computer professionals joined them.",
     "whyAr": "محترفي الحاسوب انضموا ليهم.",
     "sec": "maner"
    }
   ]
  },
  {
   "n": 6,
   "id": "l6",
   "title": "سياسات أخلاقيات الحاسوب",
   "en": "Computer Ethics Policy",
   "kicker": "Human Rights and Computer Ethics · Lecture 6",
   "h1": "سياسات أخلاقيات الحاسوب: الخصوصية والقرصنة والأمانة والمهنة",
   "sub": "الخصوصية، والقرصنة وحقوق النشر، والأمانة الأكاديمية وpeer teaching، وأخلاقيات المهنة والثقة، ومراجعة الأربع سياسات.",
   "sections": [
    {
     "id": "overview",
     "title": "أربع سياسات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Four policies <span class=\"g\">أربع سياسات</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 6 · 6.1</span>\n  <span class=\"lead\">الخصوصية والقرصنة والأمانة الأكاديمية والمهنة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Chapter 3 is a policy chapter, and it names four areas: privacy, piracy, academic integrity and professional ethics. Each one is written as a rule with its reason, and each one ends in a consequence for the person who breaks it.</p>\n  </div>\n  <div class=\"ar\">الفصل التالت فصل سياسات، وبيسمّي أربع مجالات: الخصوصية، والقرصنة، والأمانة الأكاديمية، وأخلاقيات المهنة. وكل واحدة مكتوبة كقاعدة مع سببها، وكل واحدة بتنتهي بنتيجة على اللي يخالفها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Section</th><th>Policy</th></tr>\n    <tr><td class=\"mono\">I</td><td class=\"mono\">Privacy</td></tr>\n    <tr><td class=\"mono\">II</td><td class=\"mono\">Piracy</td></tr>\n    <tr><td class=\"mono\">III</td><td class=\"mono\">Academic integrity</td></tr>\n    <tr><td class=\"mono\">IV</td><td class=\"mono\">Professional ethics</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The order is the exam order, and the Roman numerals are how the chapter labels them.</p>\n  </div>\n  <div class=\"ar\">الترتيب هو ترتيب الامتحان، والأرقام الرومانية هي اللي الفصل بيستخدمها.</div>\n</div>"
    },
    {
     "id": "privacy",
     "title": "الخصوصية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Privacy <span class=\"g\">الخصوصية</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 6 · 6.2</span>\n  <span class=\"lead\">الملفات ملك شخصي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The rights to privacy and control of one&#39;s personal property are guaranteed by the Constitution of the United States. Another person&#39;s computer files and the medium on which they are stored are their personal property and must be treated as such. To access and use another person&#39;s disks or files without consent infringes upon the owner&#39;s legal rights. Even with the owner&#39;s permission, such use may be unethical.</p>\n  </div>\n  <div class=\"ar\">حقوق الخصوصية والتحكم في الملكية الشخصية مضمونة بالدستور الأمريكي. وملفات الحاسوب بتاعة أي شخص والوسيط اللي بتتخزن عليه ملكية شخصية له ولازم تتعامل على الأساس ده. والوصول لاسطوانات أو ملفات شخص تاني واستخدامها من غير موافقته بينتهك حقوقه القانونية. وحتى بموافقته، الاستخدام ده ممكن يكون غير أخلاقي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Guaranteed by</td><td class=\"mono\">the Constitution of the United States</td></tr>\n    <tr><td class=\"mono\">Files and media</td><td class=\"mono\">personal property of their owner</td></tr>\n    <tr><td class=\"mono\">Without consent</td><td class=\"mono\">infringes the owner&#39;s legal rights</td></tr>\n    <tr><td class=\"mono\">With permission</td><td class=\"mono\">may still be unethical</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The last line is the one that gets tested: permission makes it legal, not necessarily ethical.</p>\n  </div>\n  <div class=\"ar\">آخر سطر هو اللي بيتسأل: الموافقة بتخليه قانوني، مش بالضرورة أخلاقي.</div>\n</div>"
    },
    {
     "id": "piracy",
     "title": "القرصنة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Piracy <span class=\"g\">القرصنة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 6 · 6.3</span>\n  <span class=\"lead\">النسخ سرقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>If a program or software package bears a copyright symbol or a statement of copyright, use of the program is restricted to the license agreement which accompanies the software. Copyright protection may exist even in the absence of a copyright statement or mark. Most commercial software cannot legally be copied and sold or given to another person, regardless of the purpose to which it will be put. To do so is theft, commonly called piracy, and it involves you in civil, criminal and moral liability.</p>\n  </div>\n  <div class=\"ar\">لو البرنامج أو حزمة البرمجيات عليها رمز حقوق نشر أو بيان بحقوق النشر، استخدام البرنامج بيتقيد باتفاقية الترخيص اللي بتيجي معاه. وحماية حقوق النشر ممكن توجد حتى في غياب بيان أو علامة حقوق النشر. وأغلب البرمجيات التجارية مابينفعش تتنسخ وتتباع أو تتدّى لشخص تاني قانونيًا، مهما كان الغرض من استخدامها. وعمل كده سرقة، وبيتسمى قرصنة، وبيحمّلك مسؤولية مدنية وجنائية وأخلاقية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The chapter adds a university case: Tiffin University is licensed for all software in the undergraduate and graduate computer labs, as well as in Pfeiffer Library, so it is illegal and unethical to copy any software licensed by the university. Moreover, some disks are copy-protected and are ruined by any attempts to copy them, and in such cases the violator will be charged with replacement costs.</p>\n  </div>\n  <div class=\"ar\">والفصل بيضيف حالة جامعية: جامعة تيفين مرخّصة لكل البرمجيات في معامل البكالوريوس والدراسات العليا وفي مكتبة فيفر، فنسخ أي برنامج مرخّص للجامعة غير قانوني وغير أخلاقي. وكمان فيه اسطوانات محمية من النسخ وبتتلف بأي محاولة نسخ، وفي الحالة دي المخالف بيتحمّل تكاليف الاستبدال.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Copyright mark</td><td class=\"mono\">use is restricted to the license agreement</td></tr>\n    <tr><td>No mark</td><td class=\"mono\">protection may still exist</td></tr>\n    <tr><td>Commercial software</td><td class=\"mono\">cannot be copied, sold or given away</td></tr>\n    <tr><td>What it is</td><td class=\"mono\">theft, called piracy</td></tr>\n    <tr><td>Liability</td><td class=\"mono\">civil, criminal and moral</td></tr>\n    <tr><td>Copy-protected disks</td><td class=\"mono\">ruined by copying, replacement charged</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "academic",
     "title": "الأمانة الأكاديمية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Academic integrity <span class=\"g\">الأمانة الأكاديمية</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 6 · 6.4</span>\n  <span class=\"lead\">مساعدة ولا غش.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Professors assign word processing, spreadsheet and database entry, programming, and other types of graded work, and they also assign ungraded work to be completed with computing resources. Students genuinely helping each other with their ungraded homework is an ancient and very effective method of learning called peer teaching, and the policy is not intended to discourage peer teaching. However, when given a graded assignment to complete, the work must be one&#39;s own. Using someone else&#39;s work or assistance on a graded assignment is known as academic dishonesty, and it is unethical to give or receive help, since a grade is a determination of your knowledge and proficiency, not someone else&#39;s.</p>\n  </div>\n  <div class=\"ar\">الأساتذة بيكلّفوا بشغل معالجة نصوص وجداول بيانات وإدخال قواعد بيانات وبرمجة وأنواع تانية من الشغل اللي بيتقيّم، وبيكلّفوا كمان بشغل مش بيتقيّم بيتعمل بموارد الحاسوب. ومساعدة الطلبة لبعض في الواجب غير المقيّم طريقة تعلّم قديمة وفعّالة جدًا اسمها peer teaching، والسياسة مش مقصود منها تثبيطها. لكن لما يكون فيه تكليف بيتقيّم، الشغل لازم يكون شغل صاحبه. واستخدام شغل أو مساعدة حد تاني في تكليف مقيّم اسمه غش أكاديمي، وغير أخلاقي تدّي أو تاخد مساعدة، لأن الدرجة بتحدد معرفتك وكفاءتك، مش معرفة حد تاني.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Penalties for academic dishonesty are determined by the class instructor, and it is the policy of the university to report the Academic Dean in all cases of academic dishonesty for further consideration. If uncertain about the ethical nature of an action, speak with the instructor.</p>\n  </div>\n  <div class=\"ar\">عقوبات الغش الأكاديمي بيحددها مدرس المادة، وسياسة الجامعة إن كل حالات الغش الأكاديمي بتتبلّغ للعميد الأكاديمي لمزيد من الدراسة. ولو مش متأكد من الطبيعة الأخلاقية لفعل، اتكلم مع المدرس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Ungraded work</td><td class=\"mono\">peer teaching is allowed and encouraged</td></tr>\n    <tr><td>Graded work</td><td class=\"mono\">must be one&#39;s own</td></tr>\n    <tr><td>Giving or receiving help on graded work</td><td class=\"mono\">academic dishonesty</td></tr>\n    <tr><td>Why</td><td class=\"mono\">the grade measures your knowledge, not someone else&#39;s</td></tr>\n    <tr><td>Penalties</td><td class=\"mono\">set by the instructor</td></tr>\n    <tr><td>Reported to</td><td class=\"mono\">the Academic Dean</td></tr>\n    <tr><td>If unsure</td><td class=\"mono\">ask the instructor</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "professional",
     "title": "أخلاقيات المهنة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Professional ethics <span class=\"g\">أخلاقيات المهنة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 6 · 6.5</span>\n  <span class=\"lead\">الثقة أساس العلاقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computer professionals regularly have access to information of a highly personal nature, including health and financial information, proprietary and trade secret data, and classified information related to defense matters. This is much the same as in other traditional professions in which trust is fundamental to the practitioner-client relationship, such as health care, legal counsel, the clergy, accounting, engineering and teaching.</p>\n  </div>\n  <div class=\"ar\">محترفي الحاسوب بيوصلوا بشكل منتظم لمعلومات شخصية جدًا، منها معلومات صحية ومالية، وبيانات مملوكة وأسرار تجارية، ومعلومات مصنّفة متعلقة بأمور الدفاع. وده شبه أوي المهن التقليدية التانية اللي الثقة فيها أساس العلاقة بين المهني والعميل، زي الرعاية الصحية، والاستشارة القانونية، ورجال الدين، والمحاسبة، والهندسة، والتدريس.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Students planning careers in the computing industry must develop a sensitivity for the ethical responsibilities faced by computing professionals. These include an understanding of, and respect for, the right to privacy, the intellectual property rights of oneself and others, and the public&#39;s right to know of threats to health and welfare.</p>\n  </div>\n  <div class=\"ar\">الطلبة اللي بيخطّطوا لمهنة في صناعة الحاسوب لازم ينمّوا حساسية بالمسؤوليات الأخلاقية اللي بيواجهها محترفو الحاسوب. ودي بتشمل فهم واحترام حق الخصوصية، وحقوق الملكية الفكرية لنفسك وللآخرين، وحق الجمهور في معرفة التهديدات على الصحة والرفاهية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Access to</td><td class=\"mono\">health, financial, proprietary, trade secret, classified data</td></tr>\n    <tr><td>Like</td><td class=\"mono\">health care, legal counsel, clergy, accounting, engineering, teaching</td></tr>\n    <tr><td>Because</td><td class=\"mono\">trust is fundamental to the practitioner-client relationship</td></tr>\n    <tr><td>Students must develop</td><td class=\"mono\">sensitivity to ethical responsibilities</td></tr>\n    <tr><td>Which are</td><td class=\"mono\">privacy, intellectual property, the public&#39;s right to know</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 6 · 6.6</span>\n  <span class=\"lead\">أربع سياسات في جدول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Four policies, four rules: privacy protects files and media as personal property, and permission makes use legal but not necessarily ethical. Piracy is theft with civil, criminal and moral liability, and copyright may exist without a mark. Academic integrity allows peer teaching on ungraded work and forbids help on graded work, with penalties from the instructor and a report to the Academic Dean. Professional ethics rests on trust, because computing professionals reach highly personal data.</p>\n  </div>\n  <div class=\"ar\">أربع سياسات وأربع قواعد: الخصوصية بتحمي الملفات والوسايل كملكية شخصية، والموافقة بتخلّي الاستخدام قانوني لكن مش بالضرورة أخلاقي. والقرصنة سرقة بمسؤولية مدنية وجنائية وأخلاقية، وحقوق النشر ممكن توجد من غير علامة. والأمانة الأكاديمية بتسمح بالمساعدة في الشغل غير المقيّم وتمنعها في المقيّم، والعقوبات من المدرس وبلاغ للعميد الأكاديمي. وأخلاقيات المهنة قايمة على الثقة، لأن محترفي الحاسوب بيوصلوا لبيانات شخصية جدًا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Policy</th><th>One-line rule</th></tr>\n    <tr><td>Privacy</td><td class=\"mono\">files are property; consent is not enough</td></tr>\n    <tr><td>Piracy</td><td class=\"mono\">copying commercial software is theft</td></tr>\n    <tr><td>Academic</td><td class=\"mono\">no help on graded work</td></tr>\n    <tr><td>Professional</td><td class=\"mono\">trust, privacy, intellectual property, right to know</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Chapter 3 names how many policy areas?",
     "qAr": "الفصل التالت بيسمّي كام مجال سياسة؟",
     "opts": [
      "two",
      "three",
      "four",
      "six"
     ],
     "optsAr": [
      "اتنين",
      "تلاتة",
      "أربعة",
      "ستة"
     ],
     "a": 2,
     "why": "Privacy, piracy, academic integrity, professional ethics.",
     "whyAr": "خصوصية، وقرصنة، وأمانة أكاديمية، وأخلاقيات مهنة.",
     "sec": "overview"
    },
    {
     "type": "mc",
     "q": "The rights to privacy and control of personal property are guaranteed by:",
     "qAr": "حقوق الخصوصية والتحكم في الملكية الشخصية مضمونة بـ:",
     "opts": [
      "the Constitution of the United States",
      "a university policy",
      "a software license",
      "the ACM code"
     ],
     "optsAr": [
      "دستور الولايات المتحدة",
      "سياسة جامعة",
      "ترخيص برنامج",
      "مدونة ACM"
     ],
     "a": 0,
     "why": "The chapter names the US Constitution.",
     "whyAr": "الفصل بيذكر الدستور الأمريكي.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Another person's computer files and the medium they are stored on are:",
     "qAr": "ملفات شخص تاني والوسيط اللي بتتخزن عليه:",
     "opts": [
      "public property",
      "their personal property",
      "the administrator's property",
      "the company's property"
     ],
     "optsAr": [
      "ملكية عامة",
      "ملكيتهم الشخصية",
      "ملكية المسؤول",
      "ملكية الشركة"
     ],
     "a": 1,
     "why": "They must be treated as personal property.",
     "whyAr": "لازم تتعامل كملكية شخصية.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Accessing another person's files without consent:",
     "qAr": "الوصول لملفات شخص تاني من غير موافقة:",
     "opts": [
      "is fine",
      "infringes the owner's legal rights",
      "is required for backups",
      "is allowed for students"
     ],
     "optsAr": [
      "عادي",
      "بينتهك حقوق صاحبها القانونية",
      "مطلوب للنسخ الاحتياطي",
      "مسموح للطلبة"
     ],
     "a": 1,
     "why": "It infringes legal rights.",
     "whyAr": "بينتهك الحقوق القانونية.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Even with the owner's permission, using their files:",
     "qAr": "حتى بموافقة صاحبها، استخدام ملفاته:",
     "opts": [
      "is always ethical",
      "may be unethical",
      "is illegal",
      "is required"
     ],
     "optsAr": [
      "أخلاقي دايمًا",
      "ممكن يكون غير أخلاقي",
      "غير قانوني",
      "مطلوب"
     ],
     "a": 1,
     "why": "Permission is not the same as ethics.",
     "whyAr": "الموافقة مش نفس الأخلاق.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "When software bears a copyright statement, use is restricted to:",
     "qAr": "لما البرنامج عليه بيان حقوق نشر، الاستخدام بيتقيد بـ:",
     "opts": [
      "the license agreement",
      "the buyer's choice",
      "the university rules",
      "nothing"
     ],
     "optsAr": [
      "اتفاقية الترخيص",
      "اختيار المشتري",
      "قواعد الجامعة",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "The license agreement that accompanies it.",
     "whyAr": "اتفاقية الترخيص اللي بتيجي معاه.",
     "sec": "piracy"
    },
    {
     "type": "mc",
     "q": "Copyright protection:",
     "qAr": "حماية حقوق النشر:",
     "opts": [
      "requires a visible mark",
      "may exist even without a statement or mark",
      "applies only to music",
      "expires in one year"
     ],
     "optsAr": [
      "بتطلب علامة ظاهرة",
      "ممكن توجد حتى من غير بيان أو علامة",
      "بتخص الموسيقى بس",
      "بتنتهي في سنة"
     ],
     "a": 1,
     "why": "Protection may exist without a mark.",
     "whyAr": "الحماية ممكن توجد من غير علامة.",
     "sec": "piracy"
    },
    {
     "type": "mc",
     "q": "Copying commercial software and giving it to another person is:",
     "qAr": "نسخ برمجية تجارية وإعطاؤها لشخص تاني:",
     "opts": [
      "allowed for personal use",
      "theft, called piracy",
      "peer teaching",
      "fair competition"
     ],
     "optsAr": [
      "مسموح للاستخدام الشخصي",
      "سرقة اسمها القرصنة",
      "تعليم الأقران",
      "منافسة عادلة"
     ],
     "a": 1,
     "why": "Regardless of the purpose.",
     "whyAr": "مهما كان الغرض.",
     "sec": "piracy"
    },
    {
     "type": "mc",
     "q": "Piracy involves which liabilities?",
     "qAr": "القرصنة بتحمّل أنهي مسؤوليات؟",
     "opts": [
      "civil only",
      "criminal only",
      "civil, criminal and moral",
      "none"
     ],
     "optsAr": [
      "مدنية بس",
      "جنائية بس",
      "مدنية وجنائية وأخلاقية",
      "ولا حاجة"
     ],
     "a": 2,
     "why": "All three are named.",
     "whyAr": "التلاتة مذكورين.",
     "sec": "piracy"
    },
    {
     "type": "mc",
     "q": "Copying software licensed by the university is:",
     "qAr": "نسخ برنامج مرخّص للجامعة:",
     "opts": [
      "legal and ethical",
      "illegal and unethical",
      "allowed in labs only",
      "allowed for graduates"
     ],
     "optsAr": [
      "قانوني وأخلاقي",
      "غير قانوني وغير أخلاقي",
      "مسموح في المعامل بس",
      "مسموح للخريجين"
     ],
     "a": 1,
     "why": "The university is licensed for it, not you.",
     "whyAr": "الجامعة هي المرخّصة له، مش إنت.",
     "sec": "piracy"
    },
    {
     "type": "mc",
     "q": "With copy-protected disks, the violator:",
     "qAr": "مع الاسطوانات المحمية من النسخ، المخالف:",
     "opts": [
      "gets a warning",
      "is charged with replacement costs",
      "is promoted",
      "pays nothing"
     ],
     "optsAr": [
      "بياخد تحذير",
      "بيتحمّل تكاليف الاستبدال",
      "بيترقى",
      "مايدفعش حاجة"
     ],
     "a": 1,
     "why": "The attempt ruins the disk, so replacement is charged.",
     "whyAr": "المحاولة بتتلف الاسطوانة، فبيتحمّل الاستبدال.",
     "sec": "piracy"
    },
    {
     "type": "mc",
     "q": "Peer teaching is:",
     "qAr": "تعليم الأقران هو:",
     "opts": [
      "academic dishonesty",
      "students genuinely helping each other with ungraded homework",
      "copying in an exam",
      "a penalty"
     ],
     "optsAr": [
      "غش أكاديمي",
      "طلبة بيساعدوا بعض بجد في واجب غير مقيّم",
      "نسخ في الامتحان",
      "عقوبة"
     ],
     "a": 1,
     "why": "It is an old and effective method of learning.",
     "whyAr": "طريقة تعلّم قديمة وفعّالة.",
     "sec": "academic"
    },
    {
     "type": "mc",
     "q": "Using someone else's work on a graded assignment is:",
     "qAr": "استخدام شغل حد تاني في تكليف مقيّم:",
     "opts": [
      "peer teaching",
      "academic dishonesty",
      "collaboration",
      "allowed"
     ],
     "optsAr": [
      "تعليم أقران",
      "غش أكاديمي",
      "تعاون",
      "مسموح"
     ],
     "a": 1,
     "why": "Graded work must be one's own.",
     "whyAr": "الشغل المقيّم لازم يكون شغل صاحبه.",
     "sec": "academic"
    },
    {
     "type": "mc",
     "q": "Why is help on graded work unethical?",
     "qAr": "ليه المساعدة في الشغل المقيّم غير أخلاقية؟",
     "opts": [
      "because the grade measures your knowledge, not someone else's",
      "because it is slow",
      "because it costs money",
      "because the instructor is busy"
     ],
     "optsAr": [
      "لأن الدرجة بتقيس معرفتك إنت مش معرفة حد تاني",
      "لأنها بطيئة",
      "لأنها بتكلف فلوس",
      "لأن المدرس مشغول"
     ],
     "a": 0,
     "why": "The grade is a determination of your proficiency.",
     "whyAr": "الدرجة بتحدد كفاءتك إنت.",
     "sec": "academic"
    },
    {
     "type": "mc",
     "q": "Penalties for academic dishonesty are determined by:",
     "qAr": "عقوبات الغش الأكاديمي بيحددها:",
     "opts": [
      "the class instructor",
      "the students",
      "the software license",
      "the library"
     ],
     "optsAr": [
      "مدرس المادة",
      "الطلبة",
      "ترخيص البرنامج",
      "المكتبة"
     ],
     "a": 0,
     "why": "Set by the instructor, reported to the Academic Dean.",
     "whyAr": "بيحددها المدرس، وبتتبلّغ للعميد الأكاديمي.",
     "sec": "academic"
    },
    {
     "type": "mc",
     "q": "Cases of academic dishonesty are reported to:",
     "qAr": "حالات الغش الأكاديمي بتتبلّغ لـ:",
     "opts": [
      "the Academic Dean",
      "the police",
      "the software vendor",
      "the students' union"
     ],
     "optsAr": [
      "العميد الأكاديمي",
      "الشرطة",
      "بائع البرمجيات",
      "اتحاد الطلبة"
     ],
     "a": 0,
     "why": "For further consideration.",
     "whyAr": "لمزيد من الدراسة.",
     "sec": "academic"
    },
    {
     "type": "mc",
     "q": "If you are uncertain about the ethical nature of an action, you should:",
     "qAr": "لو مش متأكد من الطبيعة الأخلاقية لفعل، لازم:",
     "opts": [
      "do it anyway",
      "speak with the instructor",
      "ask a friend",
      "wait a week"
     ],
     "optsAr": [
      "تعمله برضه",
      "تتكلم مع المدرس",
      "تسأل صاحبك",
      "تستنى أسبوع"
     ],
     "a": 1,
     "why": "The policy says to ask the instructor.",
     "whyAr": "السياسة بتقول اتكلم مع المدرس.",
     "sec": "academic"
    },
    {
     "type": "mc",
     "q": "Computer professionals have access to information that is:",
     "qAr": "محترفو الحاسوب بيوصلوا لمعلومات:",
     "opts": [
      "public only",
      "highly personal, including health and financial data",
      "only marketing data",
      "only source code"
     ],
     "optsAr": [
      "عامة بس",
      "شخصية جدًا، منها بيانات صحية ومالية",
      "بيانات تسويق بس",
      "كود مصدري بس"
     ],
     "a": 1,
     "why": "Health, financial, proprietary, classified.",
     "whyAr": "صحية، ومالية، ومملوكة، ومصنّفة.",
     "sec": "professional"
    },
    {
     "type": "mc",
     "q": "Professional ethics in computing is like which other professions?",
     "qAr": "أخلاقيات المهنة في الحاسوب شبه أنهي مهن؟",
     "opts": [
      "health care, legal counsel, the clergy, accounting, engineering, teaching",
      "sports and arts",
      "retail and sales",
      "transport only"
     ],
     "optsAr": [
      "الرعاية الصحية، والاستشارة القانونية، ورجال الدين، والمحاسبة، والهندسة، والتدريس",
      "الرياضة والفنون",
      "التجزئة والبيع",
      "النقل بس"
     ],
     "a": 0,
     "why": "Trust is fundamental in all of them.",
     "whyAr": "الثقة أساس في كلهم.",
     "sec": "professional"
    },
    {
     "type": "mc",
     "q": "Students planning a computing career must develop:",
     "qAr": "الطلبة اللي بيخطّطوا لمهنة حاسوب لازم ينمّوا:",
     "opts": [
      "sensitivity to ethical responsibilities",
      "a faster laptop",
      "a bigger network",
      "a personal brand"
     ],
     "optsAr": [
      "حساسية بالمسؤوليات الأخلاقية",
      "لابتوب أسرع",
      "شبكة أكبر",
      "براند شخصي"
     ],
     "a": 0,
     "why": "Understanding and respect for privacy and IP rights.",
     "whyAr": "فهم واحترام الخصوصية وحقوق الملكية الفكرية.",
     "sec": "professional"
    },
    {
     "type": "mc",
     "q": "Which is one of the ethical responsibilities named?",
     "qAr": "أنهي واحد من المسؤوليات الأخلاقية المذكورة؟",
     "opts": [
      "the public's right to know of threats to health and welfare",
      "the right to free hardware",
      "the right to copy software",
      "the right to skip exams"
     ],
     "optsAr": [
      "حق الجمهور في معرفة التهديدات على الصحة والرفاهية",
      "حق الهاردوير المجاني",
      "حق نسخ البرمجيات",
      "حق تخطي الامتحانات"
     ],
     "a": 0,
     "why": "It is the third responsibility listed.",
     "whyAr": "دي المسؤولية التالتة المذكورة.",
     "sec": "professional"
    }
   ]
  },
  {
   "n": 7,
   "id": "l7",
   "title": "الحاسوب والمجتمع",
   "en": "Computing and Society",
   "kicker": "Human Rights and Computer Ethics · Lecture 7",
   "h1": "الحاسوب والمجتمع: القيم وأقسام الوحدة الثلاثة",
   "sub": "التقاطع بين المجتمع والتكنولوجيا، والقيم ورا القرار، وأدوات التحليل الأخلاقي، والتكنولوجيا محمّلة بالقيم، وقضايا الوصول والتحكم، وجرائم الحاسوب، والأمن، والمراقبة، وحرية التعبير، والفجوة الرقمية، والخصوصية، والملكية الفكرية، والتأثير على حياة الإنسان.",
   "sections": [
    {
     "id": "intersection",
     "title": "الحاسوب والمجتمع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Computing and society <span class=\"g\">الحاسوب والمجتمع</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.1</span>\n  <span class=\"lead\">التأثير في الاتجاهين.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This module deals with what happens at the intersection of society and technology. We are all users of technology, and as such we should recognize that not only does technology impact society, but also society impacts technology. There must be an ethical dimension in both the development and implementation of technological solutions to problems, and in the use of technology in everyday life.</p>\n  </div>\n  <div class=\"ar\">الوحدة دي بتتكلم عن اللي بيحصل عند تقاطع المجتمع والتكنولوجيا. كلنا مستخدمين للتكنولوجيا، وعشان كده لازم ندرك إن التكنولوجيا مابتأثرش على المجتمع بس، المجتمع كمان بيأثر على التكنولوجيا. ولازم يكون فيه بُعد أخلاقي في تطوير وتنفيذ الحلول التكنولوجية للمشاكل، وفي استخدام التكنولوجيا في الحياة اليومية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>That two-dimensional focus broadens the discussion of computer ethics to cyber ethics, Internet ethics or information ethics. Cyber ethics as a designation is broader because it encompasses computer technology that exists and yet might not be related to the Internet. These discussions are important not only for computer science and information technology majors, but for the wide spectrum of students and faculty at the university who are all computer users.</p>\n  </div>\n  <div class=\"ar\">التركيز الثنائي ده بيوسّع النقاش من أخلاقيات الحاسوب لأخلاقيات الإنترنت cyber ethics أو أخلاقيات المعلومات information ethics. والـ cyber ethics أوسع كمصطلح لأنه بيشمل تكنولوجيا حاسوب موجودة وممكن ماتكونش متعلقة بالإنترنت. والنقاشات دي مهمة مش لطلبة علوم الحاسب وتكنولوجيا المعلومات بس، لكن لطيف واسع من الطلبة وأعضاء هيئة التدريس اللي كلهم مستخدمين للحاسوب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Module focus</td><td class=\"mono\">the intersection of society and technology</td></tr>\n    <tr><td class=\"mono\">Direction 1</td><td class=\"mono\">technology impacts society</td></tr>\n    <tr><td class=\"mono\">Direction 2</td><td class=\"mono\">society impacts technology</td></tr>\n    <tr><td class=\"mono\">Broader names</td><td class=\"mono\">cyber ethics, Internet ethics, information ethics</td></tr>\n    <tr><td class=\"mono\">Why broader</td><td class=\"mono\">covers computer technology not related to the Internet</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "values",
     "title": "القيم ورا القرار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Values behind the decision <span class=\"g\">القيم ورا القرار</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.2</span>\n  <span class=\"lead\">أرسطو والتلمذة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>To be an ethical computer professional or computer user, one has to know the values that underlie one&#39;s decision-making process. While this is largely and ultimately an individual process and choice, the values one espouses become the foundation for the individual&#39;s interaction with society and technology. Aristotle believed that becoming an ethical person is akin to an apprenticeship under the tutelage of moral mentors.</p>\n  </div>\n  <div class=\"ar\">عشان تكون محترف أو مستخدم حاسوب أخلاقي، لازم تعرف القيم اللي تحت عملية اتخاذ قرارك. ورغم إن دي في الأساس عملية واختيار فردي، القيم اللي بتبنّيها بتبقى أساس تفاعل الفرد مع المجتمع والتكنولوجيا. وأرسطو كان شايف إن الواحد يبقى شخص أخلاقي شبه التلمذة تحت إشراف مرشدين معنويين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The role of the teacher and scholar in cyber ethics is to guide students towards this goal within the safe boundaries of the classroom, to develop undergraduate curricula around ethical issues that impact computer users, and to disseminate these ideas through the incorporation of one or more modules within the classroom. It is through this incorporation that we can evaluate the ethical values that should be espoused in the use of computer technologies, and the policies that should be developed along with these technologies to ensure their ethical implementation.</p>\n  </div>\n  <div class=\"ar\">ودور المدرس والباحث في أخلاقيات الإنترنت إنه يوجّه الطلبة للهدف ده جوه الحدود الآمنة للفصل، ويطوّر مناهج البكالوريوس حوالين القضايا الأخلاقية اللي بتأثر على مستخدمي الحاسوب، وينشر الأفكار دي بإدخال وحدة أو أكتر جوه الفصل. وبهذا الإدخال نقدر نقيّم القيم الأخلاقية اللي لازم تتبنّى في استخدام تكنولوجيا الحاسوب، والسياسات اللي لازم تتطور مع التكنولوجيا دي عشان تضمن تنفيذها الأخلاقي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Requirement</td><td class=\"mono\">know the values behind your decisions</td></tr>\n    <tr><td class=\"mono\">Nature</td><td class=\"mono\">an individual process and choice</td></tr>\n    <tr><td class=\"mono\">Aristotle</td><td class=\"mono\">becoming ethical is like an apprenticeship under moral mentors</td></tr>\n    <tr><td class=\"mono\">Teacher role</td><td class=\"mono\">guide inside the classroom, build curricula, add modules</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "framework",
     "title": "القيم والتلات أقسام",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Values and the three sections <span class=\"g\">القيم والتلات أقسام</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.3</span>\n  <span class=\"lead\">خمس قيم وتلات أقسام.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Justice, autonomy, freedom, democracy and privacy are all values that can be supported or threatened by computer technology. Considering that computer technologies are the fundamental infrastructure of the Information Age, ethical questions arise regarding access and control, privacy, property, identity and professional responsibility. The module breaks these issues into three broad sections: ethical process and conceptual frameworks, issues of access and control, and the impact on human life.</p>\n  </div>\n  <div class=\"ar\">العدالة والاستقلالية والحرية والديمقراطية والخصوصية كلها قيم ممكن التكنولوجيا تدعمها أو تهددها. وبما إن تكنولوجيا الحاسوب هي البنية الأساسية لعصر المعلومات، بتنشأ أسئلة أخلاقية عن الوصول والتحكم، والخصوصية، والملكية، والهوية، والمسؤولية المهنية. والوحدة بتقسّم القضايا دي لتلات أقسام: العملية الأخلاقية والأطر المفاهيمية، وقضايا الوصول والتحكم، والتأثير على حياة الإنسان.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Values</td><td class=\"mono\">justice, autonomy, freedom, democracy, privacy</td></tr>\n    <tr><td class=\"mono\">Questions about</td><td class=\"mono\">access and control, privacy, property, identity, professional responsibility</td></tr>\n    <tr><td class=\"mono\">Section 1</td><td class=\"mono\">ethical process and conceptual frameworks</td></tr>\n    <tr><td class=\"mono\">Section 2</td><td class=\"mono\">issues of access and control</td></tr>\n    <tr><td class=\"mono\">Section 3</td><td class=\"mono\">impact on human life</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The five values are the ones the exam asks for, in that order, and the three sections are the shape of the whole chapter.</p>\n  </div>\n  <div class=\"ar\">الخمس قيم هما اللي الامتحان بيسأل عنهم بالترتيب ده، والتلات أقسام هما شكل الفصل كله.</div>\n</div>"
    },
    {
     "id": "process",
     "title": "العملية الأخلاقية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The ethical process <span class=\"g\">العملية الأخلاقية</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.4</span>\n  <span class=\"lead\">أدوات التحليل الأخلاقي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The framework for ethical analysis used in oral and written work is in The Ethical Process by Marvin Brown, published by Prentice Hall. This workbook details how one presents ethical arguments: it goes over the proposal, observations, assumptions and value judgments, and it teaches, using worksheets, how to develop counterarguments and how to support your position using ethical theories. A good chapter on philosophical ethics is Chapter 2 in Ethics and Technology by Herman Tavani, published by Wiley, and Tavani also has a good treatment of logical argument and critical thinking skills.</p>\n  </div>\n  <div class=\"ar\">الإطار لتحليل الأخلاقي المستخدم في الشغل الشفهي والمكتوب موجود في كتاب The Ethical Process لمارفن براون، من Prentice Hall. الكراسة دي بتشرح إزاي تعرض حجج أخلاقية: بتعدي على المقترح، والملاحظات، والافتراضات، والأحكام القيمية، وبتعلّم بأوراق عمل إزاي تبني حجج مضادة وإزاي تدعم موقفك بنظريات أخلاقية. وفيه فصل كويس عن الفلسفة الأخلاقية وهو الفصل التاني في Ethics and Technology لهيرمان تافاني من Wiley، وتافاني عنده كمان معالجة كويسة للاستدلال المنطقي ومهارات التفكير النقدي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Both books evaluate Utilitarianism, Deontology, Virtue Ethics and Rights theories. James Moor has developed a theoretical approach called Just Consequentialism, which marries a consequentialist analysis with theories of justice. The analysis can be used with any given question that requires a position, and the worksheets in groups or in class give students a handle on ethical analysis skills.</p>\n  </div>\n  <div class=\"ar\">الكتابين بيقيّموا النفعية Utilitarianism، والواجب الأخلاقي Deontology، وأخلاقيات الفضيلة Virtue Ethics، ونظريات الحقوق Rights. وجيمس مور طوّر مدخل نظري اسمه Just Consequentialism بيجوّز تحليل النتائج مع نظريات العدالة. والتحليل ينفع مع أي سؤال بيطلب موقف، وأوراق العمل في مجموعات أو في الفصل بتدّي الطلبة مسكة على مهارات التحليل الأخلاقي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Source</th><th>What it gives</th></tr>\n    <tr><td>Brown</td><td class=\"mono\">The Ethical Process: proposal, observations, assumptions, value judgments</td></tr>\n    <tr><td>Brown</td><td class=\"mono\">worksheets for counterarguments and supporting a position</td></tr>\n    <tr><td>Tavani</td><td class=\"mono\">Ethics and Technology, chapter 2: philosophical ethics and critical thinking</td></tr>\n    <tr><td>Theories</td><td class=\"mono\">Utilitarianism, Deontology, Virtue Ethics, Rights</td></tr>\n    <tr><td>Moor</td><td class=\"mono\">Just Consequentialism: consequences plus justice</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "valueladen",
     "title": "التكنولوجيا محمّلة بالقيم؟",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Value laden or neutral <span class=\"g\">التكنولوجيا محمّلة بالقيم؟</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.5</span>\n  <span class=\"lead\">تلات أمثلة للتحليل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An issue of importance in this section is whether cybertechnology, or any technology, is value laden or value neutral. The questions to ask are: are values embedded in technological artifacts, and are biases evident in the design of technology, and where?</p>\n  </div>\n  <div class=\"ar\">قضية مهمة في القسم ده هي هل تكنولوجيا الإنترنت، أو أي تكنولوجيا، محمّلة بالقيم ولا محايدة. والأسئلة اللي تتسأل: هل فيه قيم مدمجة في الأدوات التكنولوجية؟ وهل فيه تحيّزات باينة في تصميم التكنولوجيا؟ وفين؟</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Example</th><th>What to examine</th></tr>\n    <tr><td>Example 1</td><td class=\"mono\">user interfaces: gender bias, insensitivity to colour blindness</td></tr>\n    <tr><td>Example 2</td><td class=\"mono\">computer game interfaces and content: gender bias</td></tr>\n    <tr><td>Example 3</td><td class=\"mono\">any technological artifact: the iPod, the cell phone</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The three examples are the ones the chapter names, and each one turns an abstract question into something you can look at on a screen.</p>\n  </div>\n  <div class=\"ar\">التلات أمثلة هما اللي الفصل بيسميهم، وكل واحد بيحوّل سؤال مجرد لحاجة تنفع تشوفها على الشاشة.</div>\n</div>"
    },
    {
     "id": "access",
     "title": "قضايا الوصول والتحكم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Issues of access and control <span class=\"g\">قضايا الوصول والتحكم</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.6</span>\n  <span class=\"lead\">سبع قضايا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In this section the relevant topics are equity of access, computer crime, democracy, content control and free speech, the Digital Divide, privacy and property. The chapter notes where each one fits: sociology, criminal justice, political science and history classes can raise them; in the sciences, data protection especially within the medical community and biometric indicators give a perspective on cutting edge ethical issues; and philosophy classes can tackle the problem of privacy as a social or individual good.</p>\n  </div>\n  <div class=\"ar\">في القسم ده الموضوعات المهمة هي عدالة الوصول، وجرائم الحاسوب، والديمقراطية، والتحكم في المحتوى وحرية التعبير، والفجوة الرقمية، والخصوصية، والملكية. والفصل بيذكر كل واحد ينفع فين: علم الاجتماع والعدالة الجنائية والعلوم السياسية والتاريخ ينفعوا يطرحوها؛ وفي العلوم، حماية البيانات خصوصًا في المجتمع الطبي والمؤشرات الحيوية بتدي منظور لقضايا أخلاقية متقدمة؛ والفلسفة تنفع تتعامل مع الخصوصية كخير اجتماعي أو فردي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Topic</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">equity of access</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">computer crime</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">democracy</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">content control and free speech</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">the Digital Divide</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">privacy</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">property</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "crime",
     "title": "جرائم الحاسوب في الوحدة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Computer crime in the module <span class=\"g\">جرائم الحاسوب في الوحدة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.7</span>\n  <span class=\"lead\">هاكرز وقراصنة ومفترسات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Under computer crime the chapter lists hackers and crackers, with the hacker code of ethics, peer group pressures and reputation, and internet crime rings. Under cyber crime it lists three groups. Trespass covers viruses and theft of data and information. Piracy covers software copying, where the discussion is proprietary software against open source and can also sit under intellectual property, then movies, CDs and DVDs, and identity theft. Predatory crimes cover stalking, child pornography and chat room predators.</p>\n  </div>\n  <div class=\"ar\">تحت جرائم الحاسوب الفصل بيذكر الهاكرز والكراكرز، مع مدونة أخلاق الهاكر، وضغط مجموعات الأقران والسمعة، وحلقات الجريمة على الإنترنت. وتحت جرائم الإنترنت بيذكر تلات مجموعات. التعدي trespass بيشمل الفيروسات وسرقة البيانات والمعلومات. والقرصنة piracy بتشمل نسخ البرمجيات، والنقاش فيها بين البرمجيات المملوكة والمفتوحة المصدر وينفع تندرج تحت الملكية الفكرية، وبعدها الأفلام والاسطوانات المدمجة والدي في دي، وسرقة الهوية. والجرائم الافتراسية predatory crimes بتشمل الملاحقة، والمواد الإباحية للأطفال، والمفترسين في غرف الدردشة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Group</th><th>Contents</th></tr>\n    <tr><td>Hackers and crackers</td><td class=\"mono\">code of ethics, peer pressure, crime rings</td></tr>\n    <tr><td>Trespass</td><td class=\"mono\">viruses, theft of data and information</td></tr>\n    <tr><td>Piracy</td><td class=\"mono\">software copying, movies, CDs, DVDs, identity theft</td></tr>\n    <tr><td>Predatory</td><td class=\"mono\">stalking, child pornography, chat room predators</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "security",
     "title": "الأمن في الفضاء الإلكتروني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Security in cyberspace <span class=\"g\">الأمن في الفضاء الإلكتروني</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.8</span>\n  <span class=\"lead\">حماية ومقابلها ثمن.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Security in cyberspace and the Internet and ethical values covers protecting computer systems from unauthorized access, viruses, worms and bots; protecting data that is stored in computer systems; and counter measures, with the questions do they work and what are we giving up. The counter measures named are firewalls, virus protection software and encryption tools.</p>\n  </div>\n  <div class=\"ar\">الأمن في الفضاء الإلكتروني وعلاقته بالقيم الأخلاقية بيشمل حماية أنظمة الحاسوب من الوصول غير المصرح والفيروسات والديدان والبوتات؛ وحماية البيانات المخزنة في أنظمة الحاسوب؛ والإجراءات المضادة، مع سؤالين: هل بتنفع؟ وإحنا بنتنازل عن إيه؟ والإجراءات المضادة المذكورة هي الجدران النارية firewalls، وبرامج الحماية من الفيروسات، وأدوات التشفير.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Protect systems from</td><td class=\"mono\">unauthorized access, viruses, worms, bots</td></tr>\n    <tr><td class=\"mono\">Protect data</td><td class=\"mono\">stored in computer systems</td></tr>\n    <tr><td class=\"mono\">Counter measures</td><td class=\"mono\">firewalls, antivirus software, encryption tools</td></tr>\n    <tr><td class=\"mono\">The two questions</td><td class=\"mono\">do they work, and what are we giving up</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "surveillance",
     "title": "المراقبة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Surveillance <span class=\"g\">المراقبة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.9</span>\n  <span class=\"lead\">الخصوصية ثمن الأمن.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Under surveillance the chapter lists biometric markers; cookies, including how much we know about the cookies stored on our systems, marketing strategies using cookies such as Amazon, and tracing our web usage through cookies; RFID tags in clothing; CCTV cameras used in the UK to monitor street activity; and chips implanted in pets, with the provocative question of whether we should put chips in our children in case of kidnapping.</p>\n  </div>\n  <div class=\"ar\">تحت المراقبة الفصل بيذكر المؤشرات الحيوية؛ والكوكيز، بما فيها كم نعرف عن الكوكيز المخزنة على أنظمتنا، واستراتيجيات التسويق بالكوكيز زي أمازون، وتتبع استخدامنا للويب بالكوكيز؛ وعلامات RFID في الهدوم؛ وكاميرات المراقبة CCTV المستخدمة في بريطانيا لمراقبة الشارع؛ وشرائح مزروعة في الحيوانات الأليفة، مع سؤال استفزازي: هل لازم نزرع شرائح في أطفالنا في حالة الخطف؟</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The important question is what we are giving up in the name of security: privacy. A study of the Fourth Amendment and the Patriot Act is enlightening, and older technology that raises this question is the Clipper Chip. Newer technologies raise what James Moor calls an ethics gap, technology developed without consideration of the ethical implications of that technology: body scans, automobile black boxes and RFID tags in passports.</p>\n  </div>\n  <div class=\"ar\">السؤال المهم هو إحنا بنتنازل عن إيه باسم الأمن: الخصوصية. ودراسة التعديل الرابع وقانون باتريوت مفيدة، والتكنولوجيا الأقدم اللي بتطرح السؤال ده هي شريحة Clipper. والتكنولوجيات الأحدث بتطرح اللي جيمس مور بيسميه ethics gap، يعني تكنولوجيا اتطوّرت من غير مراعاة تبعاتها الأخلاقية: مسح الجسم، ومسجلات العربية السوداء، وعلامات RFID في جوازات السفر.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Surveillance tools</td><td class=\"mono\">biometrics, cookies, RFID in clothing, CCTV, pet chips</td></tr>\n    <tr><td>The question</td><td class=\"mono\">chips in children in case of kidnapping</td></tr>\n    <tr><td>What we give up</td><td class=\"mono\">privacy</td></tr>\n    <tr><td>Older case</td><td class=\"mono\">the Clipper Chip</td></tr>\n    <tr><td>Moor</td><td class=\"mono\">an ethics gap: technology without ethical consideration</td></tr>\n    <tr><td>Newer cases</td><td class=\"mono\">body scans, automobile black boxes, RFID in passports</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "speech",
     "title": "التحكم في المحتوى وحرية التعبير",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Content control and free speech <span class=\"g\">التحكم في المحتوى وحرية التعبير</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.10</span>\n  <span class=\"lead\">حق مطلق ولا مشروط؟</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The question is whether free speech is an absolute or a conditional right. The topics are spam, contrasted with junk mail, and asked how it is the same and how it is different; pornography, with the question of whether we should censor pornographic web sites, child pornography and CIPA, the Child Internet Protection Act, plus legal cases and attempts at making laws most of which have been overturned; hate web sites and hate speech, with the question of whether we should censor them; and filtering programs, what they are, how they work, what is filtered, who decides, and whether libraries should have filtering programs on their computers, with cases such as United States v. American Library Association in March 2003.</p>\n  </div>\n  <div class=\"ar\">السؤال هو هل حرية التعبير حق مطلق ولا مشروط. والموضوعات هي السبام، ومقارنته بالبريد الدعائي، والسؤال إزاي هو نفسه وإزاي مختلف؛ والمواد الإباحية، مع سؤال هل لازم نمنع المواقع الإباحية، ومواد الأطفال الإباحية وقانون CIPA لحماية الأطفال على الإنترنت، وكمان قضايا قانونية ومحاولات لسن قوانين أغلبها اتلغى؛ ومواقع الكراهية وخطاب الكراهية، مع سؤال هل نمنعها؛ وبرامج الفلترة، إيه هي، وإزاي بتشتغل، وبتفلتر إيه، ومين بيقرر، وهل لازم المكتبات تحط برامج فلترة على أجهزتها، مع قضايا زي قضية الولايات المتحدة ضد جمعية المكتبات الأمريكية في مارس ٢٠٠٣.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Topic</th><th>What the module asks</th></tr>\n    <tr><td>Question</td><td class=\"mono\">is free speech absolute or conditional</td></tr>\n    <tr><td>Spam</td><td class=\"mono\">compared with junk mail</td></tr>\n    <tr><td>Pornography</td><td class=\"mono\">censorship, child pornography, CIPA</td></tr>\n    <tr><td>Hate speech</td><td class=\"mono\">should hate sites be censored</td></tr>\n    <tr><td>Filtering</td><td class=\"mono\">what, how, who decides, libraries, ALA case 2003</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "divide",
     "title": "الفجوة الرقمية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>The digital divide <span class=\"g\">الفجوة الرقمية</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.11</span>\n  <span class=\"lead\">محلي وعالمي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The Digital Divide is studied locally, within the United States, where the question is what it is based on, economics or literacy, and globally, across countries, with the role of the Internet in developing countries, issues of cultural differences, issues of infrastructure, racial inequities and gender inequities. The chapter points to work on the role of gender bias in the workplace and on the role of gender in computer game interfaces, asking how men are portrayed and how women are portrayed. Disability inequities come next: equity of access on computer hardware, and equity of access on web sites, asking whether web sites are disability accessible and pointing to the World Wide Web Consortium web site.</p>\n  </div>\n  <div class=\"ar\">الفجوة الرقمية بتتدرس محليًا جوه الولايات المتحدة، والسؤال على إيه: اقتصاد ولا تعليم، وعالميًا بين الدول، مع دور الإنترنت في الدول النامية، وقضايا الفروق الثقافية، وقضايا البنية التحتية، والفوارق العرقية والفوارق بين الجنسين. والفصل بيشير لشغل عن دور التحيّز بين الجنسين في مكان الشغل وعن دور الجنس في واجهات ألعاب الكمبيوتر، بسؤال: الرجالة بتتصور إزاي والستات بتتصور إزاي. وبعدها فوارق الإعاقة: عدالة الوصول في هاردوير الحاسوب، وعدالة الوصول في المواقع، بسؤال هل المواقع متاحة لذوي الإعاقة، وإشارة لموقع W3C.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Level</th><th>What it covers</th></tr>\n    <tr><td>Local</td><td class=\"mono\">within the US: economics or literacy</td></tr>\n    <tr><td>Global</td><td class=\"mono\">across countries: culture, infrastructure, race, gender</td></tr>\n    <tr><td>Gender</td><td class=\"mono\">workplace bias, game interfaces: how men and women are portrayed</td></tr>\n    <tr><td>Disability</td><td class=\"mono\">hardware access, web site accessibility, W3C</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "privacy2",
     "title": "الخصوصية بالتفصيل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Privacy in depth <span class=\"g\">الخصوصية بالتفصيل</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.12</span>\n  <span class=\"lead\">خير اجتماعي وفردي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Privacy is studied as a social good, with the question of whether it is only a social good for a democracy, and as an individual good. Privacy is not in the US Constitution, so the module asks where privacy protection comes from: the Third and Fourth Amendments, the Warren and Brandeis article A Right to Privacy published in the Harvard Law Review in 1890, and the concept of a zone of privacy.</p>\n  </div>\n  <div class=\"ar\">الخصوصية بتتدرس كخير اجتماعي، مع سؤال هل هي خير اجتماعي للديمقراطية بس، وكخير فردي. والخصوصية مش موجودة في الدستور الأمريكي، فالوحدة بتسأل حماية الخصوصية بتيجي منين: التعديلين التالت والرابع، ومقال وارن وبرانديز A Right to Privacy المنشور في Harvard Law Review سنة ١٨٩٠، ومفهوم منطقة الخصوصية zone of privacy.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Gathering personal information raises the difference between confidential and non-confidential personal information and whether the latter should be protected in cyberspace. Data mining is finding patterns based on transaction information, and the questions are whether buyers should be informed of this secondary use and whether they should be allowed to opt out. Data merging is merging records of multiple databases to create a more complete source of information. Matching records raises whether we are innocent until proven guilty or guilty until proven innocent, with fingerprints matched to lists of suspected terrorists, pictures of people entering the Super Bowl matched to pictures of terrorists, and the potential for false identification and the recourse for those accused.</p>\n  </div>\n  <div class=\"ar\">جمع المعلومات الشخصية بيطرح الفرق بين المعلومات الشخصية السرية وغير السرية وهل التانية لازم تت protect في الفضاء الإلكتروني. والتنقيب في البيانات data mining هو إيجاد أنماط بناءً على معلومات المعاملات، والأسئلة هل لازم المشترين يعرفوا الاستخدام الثانوي ده وهل لازم يكون لهم حق الانسحاب. ودمج البيانات data merging هو دمج سجلات من قواعد بيانات متعددة لعمل مصدر معلومات أكمل. ومطابقة السجلات بتطرح هل إحنا أبرياء لحد ما تثبت الإدانة ولا العكس، مع مطابقة بصمات لقوائم مشتبه فيهم إرهابيين، ومطابقة صور داخلين السوبر بول بصور إرهابيين، واحتمال التعريف الغلط والسبيل المتاح للمتهمين.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Privacy policies raise the expectation of privacy at work and at university, framed around e-mail monitoring. US legislation listed is the Privacy Act of 1974, the Electronic Communications Privacy Act of 1986, the Video Privacy Protection Act of 1988, the Health Insurance, Portability and Accountability Act of 1996, the Children&#39;s Online Privacy Protection Act of 2000, and the Real ID Act of 2005, and the module contrasts this with the privacy legislation of the European Union. Privacy enhancing tools are PGP, Pretty Good Privacy, PET, privacy enhancing tools, and encryption.</p>\n  </div>\n  <div class=\"ar\">سياسات الخصوصية بتطرح توقع الخصوصية في الشغل وفي الجامعة، وحوالين مراقبة الإيميل. والتشريعات الأمريكية المذكورة هي قانون الخصوصية ١٩٧٤، وقانون الخصوصية في الاتصالات الإلكترونية ١٩٨٦، وقانون حماية خصوصية الفيديو ١٩٨٨، وقانون التأمين الصحي والمساءلة ١٩٩٦، وقانون حماية خصوصية الأطفال على الإنترنت ٢٠٠٠، وقانون الهوية الحقيقية ٢٠٠٥، والوحدة بتقارن ده بتشريعات الخصوصية في الاتحاد الأوروبي. وأدوات تعزيز الخصوصية هي PGP و PET والتشفير.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Privacy as</td><td class=\"mono\">a social good and an individual good</td></tr>\n    <tr><td>Not in the Constitution</td><td class=\"mono\">Third and Fourth Amendments, Warren and Brandeis 1890, zone of privacy</td></tr>\n    <tr><td>Data mining</td><td class=\"mono\">patterns from transactions: inform the buyer, allow opt out</td></tr>\n    <tr><td>Data merging</td><td class=\"mono\">combining databases into a fuller profile</td></tr>\n    <tr><td>Matching</td><td class=\"mono\">innocent until proven guilty, or the reverse</td></tr>\n    <tr><td>US laws</td><td class=\"mono\">1974, 1986, 1988, 1996, 2000, 2005</td></tr>\n    <tr><td>Tools</td><td class=\"mono\">PGP, PET, encryption</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "property",
     "title": "الملكية الفكرية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Intellectual property <span class=\"g\">الملكية الفكرية</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.13</span>\n  <span class=\"lead\">تلات أشكال حماية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Intellectual property is protected by copyright, patent and trade secrets, and the module suggests using a soft drink bottle to illustrate each of these protection devices, emphasising the differences among the three forms of protection and the motivation for these laws. New models for digital intellectual property are the Creative Commons license by Larry Lessig, which involves intellectual property on the web and what you can and cannot borrow in building a web site, and Digital Rights Management and fair use, where DRM uses technological measures to prevent the distribution of intellectual property and the question is what the implication is for fair use.</p>\n  </div>\n  <div class=\"ar\">الملكية الفكرية محمية بحقوق النشر، وبراءات الاختراع، والأسرار التجارية، والوحدة بتقترح استخدام زجاجة مشروب غازي لتوضيح كل وسيلة حماية، مع التركيز على الفروق بين التلات أشكال والدافع وراء القوانين دي. والنماذج الجديدة للملكية الفكرية الرقمية هي رخصة Creative Commons لاري ليسيج، وبتخص الملكية الفكرية على الويب وإيه اللي ينفع تستلفه وإيه اللي لأ في بناء موقع، وإدارة الحقوق الرقمية DRM والاستخدام العادل fair use، حيث DRM بتستخدم إجراءات تكنولوجية لمنع توزيع الملكية الفكرية والسؤال إيه تأثير ده على الاستخدام العادل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Open source software is studied through the Free Software Foundation web site, which gives articles by Richard Stallman and the founding of GNU free software, and through Eric Raymond&#39;s The Cathedral and the Bazaar, Homesteading the Noosphere and The Magic Cauldron. P2P networks and file sharing matter especially to college students: the Verizon case is an example of an Internet service provider that refused to give up the names of its members to the recording industry and challenged the provision of the Digital Millennium Copyright Act that the RIAA tried to use against it, and the Apple model of distribution of music over iTunes and other distribution models are also examined.</p>\n  </div>\n  <div class=\"ar\">والبرمجيات مفتوحة المصدر بتتدرس من موقع مؤسسة البرمجيات الحرة، اللي فيه مقالات لريتشارد ستالمان وتأسيس GNU، ومن كتب إريك ريموند The Cathedral and the Bazaar و Homesteading the Noosphere و The Magic Cauldron. وشبكات P2P ومشاركة الملفات مهمة خصوصًا لطلبة الجامعة: قضية فيرايزون مثال على مزود خدمة إنترنت رفض يدّي أسماء مشتركيه لصناعة التسجيلات وطعن في بند من قانون الألفية الرقمية لحقوق النشر اللي اتحاد صناعة التسجيلات حاول يستخدمه ضده، وكمان نموذج أبل في توزيع الموسيقى عبر iTunes ونماذج توزيع تانية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>What it is</th></tr>\n    <tr><td>Copyright</td><td class=\"mono\">one of the three protections</td></tr>\n    <tr><td>Patent</td><td class=\"mono\">one of the three</td></tr>\n    <tr><td>Trade secrets</td><td class=\"mono\">one of the three</td></tr>\n    <tr><td>Creative Commons</td><td class=\"mono\">Larry Lessig: what you may borrow on the web</td></tr>\n    <tr><td>DRM</td><td class=\"mono\">technological measures, and fair use</td></tr>\n    <tr><td>Open source</td><td class=\"mono\">Stallman, GNU, Free Software Foundation, Raymond</td></tr>\n    <tr><td>P2P</td><td class=\"mono\">Verizon case, DMCA, iTunes</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "human",
     "title": "التأثير على حياة الإنسان",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Impact on human life <span class=\"g\">التأثير على حياة الإنسان</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.14</span>\n  <span class=\"lead\">القسم التالت من الوحدة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The third section covers identity, biometrics, professional responsibility and accountability, the workplace, virtual community, humans and machines, and shaping information technology for the future. The chapter notes these issues lend themselves to science, religious studies, sociology, philosophy and psychology classes, and that topics on what it means to be human and on online identity can generate a lively discussion. The first topic named is cyborgs and transhumans.</p>\n  </div>\n  <div class=\"ar\">القسم التالت بيغطي الهوية، والمقاييس الحيوية، والمسؤولية المهنية والمساءلة، ومكان الشغل، والمجتمع الافتراضي، والإنسان والآلة، وتشكيل تكنولوجيا المعلومات للمستقبل. والفصل بيذكر إن القضايا دي تناسب العلوم والدراسات الدينية وعلم الاجتماع والفلسفة وعلم النفس، وإن موضوعات معنى إنك تكون إنسان والهوية الأونلاين بتولّد نقاش حيوي. وأول موضوع مذكور هو السايبورغ وما بعد الإنسان transhumans.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Topics</td><td class=\"mono\">identity, biometrics, responsibility, workplace, virtual community</td></tr>\n    <tr><td class=\"mono\">Also</td><td class=\"mono\">humans and machines, shaping IT for the future</td></tr>\n    <tr><td class=\"mono\">Fits</td><td class=\"mono\">science, religious studies, sociology, philosophy, psychology</td></tr>\n    <tr><td class=\"mono\">First topic</td><td class=\"mono\">cyborgs and transhumans</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٥</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Computer Ethics · Lecture 7 · 7.15</span>\n  <span class=\"lead\">خريطة الفصل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The chapter is a map of the discussion: technology and society affect each other in both directions, and that broadens computer ethics to cyber ethics. Values sit behind decisions, the module splits into three sections, and each section carries named tools and named cases: Brown and Tavani and Moor for analysis, the access and control topics, computer crime groups, security counter measures, surveillance and the ethics gap, free speech and filtering, the digital divide, privacy in depth, and intellectual property from copyright to P2P.</p>\n  </div>\n  <div class=\"ar\">الفصل خريطة للنقاش: التكنولوجيا والمجتمع بيأثروا في بعض في الاتجاهين، وده بيوسّع أخلاقيات الحاسوب لأخلاقيات الإنترنت. والقيم ورا القرارات، والوحدة بتتقسم لتلات أقسام، وكل قسم فيه أدوات وقضايا بأسمائها: براون وتافاني ومور للتحليل، وموضوعات الوصول والتحكم، ومجموعات جرائم الحاسوب، وإجراءات الأمن المضادة، والمراقبة والفجوة الأخلاقية، وحرية التعبير والفلترة، والفجوة الرقمية، والخصوصية بالتفصيل، والملكية الفكرية من حقوق النشر لحد P2P.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Section</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">intersection and cyber ethics</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">values, Aristotle, the teacher</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">five values, three sections</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">Brown, Tavani, Moor</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">value laden or neutral</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">access and control topics</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">hackers, trespass, piracy, predatory</td></tr>\n    <tr><td class=\"mono\">8</td><td class=\"mono\">firewalls, antivirus, encryption</td></tr>\n    <tr><td class=\"mono\">9</td><td class=\"mono\">surveillance, ethics gap</td></tr>\n    <tr><td class=\"mono\">10</td><td class=\"mono\">free speech, CIPA, filtering</td></tr>\n    <tr><td class=\"mono\">11</td><td class=\"mono\">digital divide</td></tr>\n    <tr><td class=\"mono\">12</td><td class=\"mono\">privacy, data mining, US laws</td></tr>\n    <tr><td class=\"mono\">13</td><td class=\"mono\">copyright, patent, trade secret, DRM, P2P</td></tr>\n    <tr><td class=\"mono\">14</td><td class=\"mono\">impact on human life</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The module deals with:",
     "qAr": "الوحدة بتتكلم عن:",
     "opts": [
      "hardware repair",
      "the intersection of society and technology",
      "only programming",
      "only networks"
     ],
     "optsAr": [
      "تصليح الهاردوير",
      "تقاطع المجتمع والتكنولوجيا",
      "البرمجة بس",
      "الشبكات بس"
     ],
     "a": 1,
     "why": "Technology impacts society and society impacts technology.",
     "whyAr": "التكنولوجيا بتأثر على المجتمع والمجتمع بيأثر عليها.",
     "sec": "intersection"
    },
    {
     "type": "mc",
     "q": "Cyber ethics is broader than computer ethics because it includes:",
     "qAr": "أخلاقيات الإنترنت أوسع من أخلاقيات الحاسوب لأنها بتشمل:",
     "opts": [
      "only the Internet",
      "computer technology that exists and might not be related to the Internet",
      "only hardware",
      "only software"
     ],
     "optsAr": [
      "الإنترنت بس",
      "تكنولوجيا حاسوب موجودة وممكن ماتكونش متعلقة بالإنترنت",
      "الهاردوير بس",
      "البرمجيات بس"
     ],
     "a": 1,
     "why": "That is why the designation is broader.",
     "whyAr": "عشان كده المصطلح أوسع.",
     "sec": "intersection"
    },
    {
     "type": "mc",
     "q": "To be an ethical computer professional one must know:",
     "qAr": "عشان تكون محترف حاسوب أخلاقي لازم تعرف:",
     "opts": [
      "the values that underlie your decision-making",
      "the price of hardware",
      "the fastest language",
      "the market share"
     ],
     "optsAr": [
      "القيم اللي تحت اتخاذ قرارك",
      "سعر الهاردوير",
      "أسرع لغة",
      "حصة السوق"
     ],
     "a": 0,
     "why": "Values are the foundation of interaction with society.",
     "whyAr": "القيم أساس التفاعل مع المجتمع.",
     "sec": "values"
    },
    {
     "type": "mc",
     "q": "Aristotle compared becoming an ethical person to:",
     "qAr": "أرسطو شبّه إنك تبقى شخص أخلاقي بـ:",
     "opts": [
      "an apprenticeship under moral mentors",
      "a written exam",
      "a business deal",
      "a legal contract"
     ],
     "optsAr": [
      "تلمذة تحت إشراف مرشدين معنويين",
      "امتحان تحريري",
      "صفقة تجارية",
      "عقد قانوني"
     ],
     "a": 0,
     "why": "Apprenticeship under moral mentors.",
     "whyAr": "تلمذة تحت مرشدين معنويين.",
     "sec": "values"
    },
    {
     "type": "mc",
     "q": "Which values can be supported or threatened by computer technology?",
     "qAr": "أنهي قيم ممكن التكنولوجيا تدعمها أو تهددها؟",
     "opts": [
      "justice, autonomy, freedom, democracy, privacy",
      "speed, size, weight, colour, price",
      "only privacy",
      "only freedom"
     ],
     "optsAr": [
      "العدالة والاستقلالية والحرية والديمقراطية والخصوصية",
      "السرعة والحجم والوزن واللون والسعر",
      "الخصوصية بس",
      "الحرية بس"
     ],
     "a": 0,
     "why": "The five values are named in that order.",
     "whyAr": "الخمس قيم مذكورين بالترتيب ده.",
     "sec": "framework"
    },
    {
     "type": "mc",
     "q": "The module breaks the issues into how many sections?",
     "qAr": "الوحدة بتقسّم القضايا لكام قسم؟",
     "opts": [
      "two",
      "three",
      "four",
      "five"
     ],
     "optsAr": [
      "اتنين",
      "تلاتة",
      "أربعة",
      "خمسة"
     ],
     "a": 1,
     "why": "Process, access and control, impact on human life.",
     "whyAr": "العملية، والوصول والتحكم، والتأثير على حياة الإنسان.",
     "sec": "framework"
    },
    {
     "type": "mc",
     "q": "The Ethical Process was written by:",
     "qAr": "كتاب The Ethical Process لـ:",
     "opts": [
      "Marvin Brown",
      "Herman Tavani",
      "James Moor",
      "Larry Lessig"
     ],
     "optsAr": [
      "مارفن براون",
      "هيرمان تافاني",
      "جيمس مور",
      "لاري ليسيج"
     ],
     "a": 0,
     "why": "Published by Prentice Hall.",
     "whyAr": "من Prentice Hall.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "The Ethical Process covers the proposal, observations, assumptions and:",
     "qAr": "الـ Ethical Process بيغطي المقترح والملاحظات والافتراضات و:",
     "opts": [
      "value judgments",
      "profit margins",
      "network diagrams",
      "source code"
     ],
     "optsAr": [
      "الأحكام القيمية",
      "هوامش الربح",
      "مخططات الشبكة",
      "الكود المصدري"
     ],
     "a": 0,
     "why": "Then counterarguments and support.",
     "whyAr": "وبعدها الحجج المضادة والدعم.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "James Moor's approach is called:",
     "qAr": "مدخل جيمس مور اسمه:",
     "opts": [
      "Just Consequentialism",
      "Just Utilitarianism",
      "Virtue Ethics",
      "Deontology"
     ],
     "optsAr": [
      "Just Consequentialism",
      "Just Utilitarianism",
      "Virtue Ethics",
      "Deontology"
     ],
     "a": 0,
     "why": "It marries consequences with theories of justice.",
     "whyAr": "بيجوّز النتائج مع نظريات العدالة.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "Which theory is NOT in the list of theories evaluated?",
     "qAr": "أنهي نظرية مش في قائمة النظريات؟",
     "opts": [
      "Utilitarianism",
      "Deontology",
      "Virtue Ethics",
      "Behaviourism"
     ],
     "optsAr": [
      "النفعية",
      "الواجب الأخلاقي",
      "أخلاقيات الفضيلة",
      "السلوكية"
     ],
     "a": 3,
     "why": "The list is Utilitarianism, Deontology, Virtue Ethics, Rights.",
     "whyAr": "القائمة: نفعية، وواجب، وفضيلة، وحقوق.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "The value-laden question asks whether:",
     "qAr": "سؤال القيم بيسأل هل:",
     "opts": [
      "technology is fast",
      "values are embedded in technological artifacts",
      "software is free",
      "networks are secure"
     ],
     "optsAr": [
      "التكنولوجيا سريعة",
      "فيه قيم مدمجة في الأدوات التكنولوجية",
      "البرمجيات مجانية",
      "الشبكات آمنة"
     ],
     "a": 1,
     "why": "And whether biases are evident in design.",
     "whyAr": "وهل فيه تحيّزات باينة في التصميم.",
     "sec": "valueladen"
    },
    {
     "type": "mc",
     "q": "One example of bias in design is:",
     "qAr": "مثال على التحيّز في التصميم:",
     "opts": [
      "interfaces insensitive to colour blindness",
      "battery size",
      "screen brightness",
      "cable length"
     ],
     "optsAr": [
      "واجهات مش مراعية لعمى الألوان",
      "حجم البطارية",
      "سطوع الشاشة",
      "طول الكابل"
     ],
     "a": 0,
     "why": "The first example named.",
     "whyAr": "المثال الأول المذكور.",
     "sec": "valueladen"
    },
    {
     "type": "mc",
     "q": "Which is a topic under access and control?",
     "qAr": "أنهي واحد موضوع تحت الوصول والتحكم؟",
     "opts": [
      "the Digital Divide",
      "compiler design",
      "memory management",
      "file formats"
     ],
     "optsAr": [
      "الفجوة الرقمية",
      "تصميم المترجمات",
      "إدارة الذاكرة",
      "صيغ الملفات"
     ],
     "a": 0,
     "why": "Equity, crime, democracy, content, divide, privacy, property.",
     "whyAr": "عدالة، وجريمة، وديمقراطية، ومحتوى، وفجوة، وخصوصية، وملكية.",
     "sec": "access"
    },
    {
     "type": "mc",
     "q": "Under cyber crime, trespass covers:",
     "qAr": "تحت جرائم الإنترنت، التعدي بيشمل:",
     "opts": [
      "viruses and theft of data",
      "only piracy",
      "only stalking",
      "only spam"
     ],
     "optsAr": [
      "الفيروسات وسرقة البيانات",
      "القرصنة بس",
      "الملاحقة بس",
      "السبام بس"
     ],
     "a": 0,
     "why": "Trespass is viruses and theft of data.",
     "whyAr": "التعدي هو الفيروسات وسرقة البيانات.",
     "sec": "crime"
    },
    {
     "type": "mc",
     "q": "Predatory crimes include:",
     "qAr": "الجرائم الافتراسية بتشمل:",
     "opts": [
      "stalking, child pornography, chat room predators",
      "software copying",
      "identity theft",
      "viruses"
     ],
     "optsAr": [
      "الملاحقة، ومواد الأطفال الإباحية، ومفترسي غرف الدردشة",
      "نسخ البرمجيات",
      "سرقة الهوية",
      "الفيروسات"
     ],
     "a": 0,
     "why": "Those three are listed.",
     "whyAr": "التلاتة دول مذكورين.",
     "sec": "crime"
    },
    {
     "type": "mc",
     "q": "Counter measures named in the security section are:",
     "qAr": "الإجراءات المضادة في قسم الأمن هي:",
     "opts": [
      "firewalls, virus protection software, encryption tools",
      "passwords only",
      "backups only",
      "training only"
     ],
     "optsAr": [
      "الجدران النارية، وبرامج الحماية من الفيروسات، وأدوات التشفير",
      "كلمات السر بس",
      "النسخ الاحتياطي بس",
      "التدريب بس"
     ],
     "a": 0,
     "why": "All three are named.",
     "whyAr": "التلاتة مذكورين.",
     "sec": "security"
    },
    {
     "type": "mc",
     "q": "The key question about security counter measures is:",
     "qAr": "السؤال المهم عن إجراءات الأمن هو:",
     "opts": [
      "do they work, and what are we giving up",
      "how much do they cost only",
      "who sells them",
      "how fast are they"
     ],
     "optsAr": [
      "هل بتنفع، وإحنا بنتنازل عن إيه",
      "تكلفتها قد إيه بس",
      "مين بيبيعها",
      "سرعة أدائها"
     ],
     "a": 0,
     "why": "The price is privacy.",
     "whyAr": "الثمن هو الخصوصية.",
     "sec": "security"
    },
    {
     "type": "mc",
     "q": "What are we giving up in the name of security?",
     "qAr": "إحنا بنتنازل عن إيه باسم الأمن؟",
     "opts": [
      "privacy",
      "speed",
      "storage",
      "battery"
     ],
     "optsAr": [
      "الخصوصية",
      "السرعة",
      "التخزين",
      "البطارية"
     ],
     "a": 0,
     "why": "Privacy is the answer the module gives.",
     "whyAr": "الخصوصية هي الإجابة.",
     "sec": "surveillance"
    },
    {
     "type": "mc",
     "q": "James Moor's ethics gap means:",
     "qAr": "الفجوة الأخلاقية عند جيمس مور معناها:",
     "opts": [
      "technology developed without consideration of its ethical implications",
      "a gap in the budget",
      "a missing firewall",
      "a slow network"
     ],
     "optsAr": [
      "تكنولوجيا اتطوّرت من غير مراعاة تبعاتها الأخلاقية",
      "فجوة في الميزانية",
      "جدار ناري ناقص",
      "شبكة بطيئة"
     ],
     "a": 0,
     "why": "Technology without ethical consideration.",
     "whyAr": "تكنولوجيا من غير مراعاة أخلاقية.",
     "sec": "surveillance"
    },
    {
     "type": "mc",
     "q": "Surveillance tools listed include:",
     "qAr": "أدوات المراقبة المذكورة تشمل:",
     "opts": [
      "cookies, RFID tags, CCTV, biometrics",
      "keyboards, mice, monitors",
      "printers, scanners",
      "routers only"
     ],
     "optsAr": [
      "الكوكيز، وعلامات RFID، وكاميرات المراقبة، والمقاييس الحيوية",
      "كيبوردات وماوسات وشاشات",
      "طابعات وسكانر",
      "راوترات بس"
     ],
     "a": 0,
     "why": "All are named in the surveillance list.",
     "whyAr": "كلهم مذكورين في قائمة المراقبة.",
     "sec": "surveillance"
    },
    {
     "type": "mc",
     "q": "The free speech question is whether it is:",
     "qAr": "سؤال حرية التعبير هو هل هي:",
     "opts": [
      "absolute or conditional",
      "legal or illegal only",
      "cheap or expensive",
      "local or global"
     ],
     "optsAr": [
      "مطلقة ولا مشروطة",
      "قانونية ولا غير قانونية بس",
      "رخيصة ولا غالية",
      "محلية ولا عالمية"
     ],
     "a": 0,
     "why": "Absolute or a conditional right.",
     "whyAr": "مطلقة ولا مشروطة.",
     "sec": "speech"
    },
    {
     "type": "mc",
     "q": "CIPA stands for:",
     "qAr": "‏CIPA اختصار لـ:",
     "opts": [
      "Child Internet Protection Act",
      "Computer Internet Privacy Act",
      "Content Inspection Policy Act",
      "Cyber Information Protection Act"
     ],
     "optsAr": [
      "Child Internet Protection Act",
      "Computer Internet Privacy Act",
      "Content Inspection Policy Act",
      "Cyber Information Protection Act"
     ],
     "a": 0,
     "why": "The child Internet protection act.",
     "whyAr": "قانون حماية الأطفال على الإنترنت.",
     "sec": "speech"
    },
    {
     "type": "mc",
     "q": "The digital divide is studied:",
     "qAr": "الفجوة الرقمية بتتدرس:",
     "opts": [
      "locally within the US and globally across countries",
      "only in the US",
      "only in Africa",
      "only in universities"
     ],
     "optsAr": [
      "محليًا جوه أمريكا وعالميًا بين الدول",
      "في أمريكا بس",
      "في أفريقيا بس",
      "في الجامعات بس"
     ],
     "a": 0,
     "why": "Both levels are named.",
     "whyAr": "المستويين مذكورين.",
     "sec": "divide"
    },
    {
     "type": "mc",
     "q": "Disability inequities include:",
     "qAr": "فوارق الإعاقة بتشمل:",
     "opts": [
      "equity of access on hardware and on web sites",
      "screen size only",
      "battery life",
      "colour choice"
     ],
     "optsAr": [
      "عدالة الوصول في الهاردوير والمواقع",
      "حجم الشاشة بس",
      "عمر البطارية",
      "اختيار اللون"
     ],
     "a": 0,
     "why": "Hardware and web site accessibility.",
     "whyAr": "الهاردوير وإتاحة المواقع.",
     "sec": "divide"
    },
    {
     "type": "mc",
     "q": "Privacy protection in the US comes from:",
     "qAr": "حماية الخصوصية في أمريكا بتيجي من:",
     "opts": [
      "the Third and Fourth Amendments and Warren and Brandeis 1890",
      "the First Amendment only",
      "the Patriot Act only",
      "company policy"
     ],
     "optsAr": [
      "التعديلين التالت والرابع ومقال وارن وبرانديز ١٨٩٠",
      "التعديل الأول بس",
      "قانون باتريوت بس",
      "سياسة الشركة"
     ],
     "a": 0,
     "why": "Privacy is not in the Constitution itself.",
     "whyAr": "الخصوصية مش في الدستور نفسه.",
     "sec": "privacy2"
    },
    {
     "type": "mc",
     "q": "Data mining means:",
     "qAr": "التنقيب في البيانات معناه:",
     "opts": [
      "finding patterns based on transaction information",
      "deleting old data",
      "encrypting a database",
      "buying a server"
     ],
     "optsAr": [
      "إيجاد أنماط بناءً على معلومات المعاملات",
      "مسح البيانات القديمة",
      "تشفير قاعدة بيانات",
      "شراء سيرفر"
     ],
     "a": 0,
     "why": "Patterns from transactions, with the opt-out question.",
     "whyAr": "أنماط من المعاملات، مع سؤال الانسحاب.",
     "sec": "privacy2"
    },
    {
     "type": "mc",
     "q": "Data merging means:",
     "qAr": "دمج البيانات معناه:",
     "opts": [
      "merging records of multiple databases into a more complete source",
      "compressing files",
      "sharing a password",
      "copying a disk"
     ],
     "optsAr": [
      "دمج سجلات من قواعد بيانات متعددة لمصدر أكمل",
      "ضغط الملفات",
      "مشاركة كلمة سر",
      "نسخ اسطوانة"
     ],
     "a": 0,
     "why": "A fuller profile from several databases.",
     "whyAr": "ملف أكمل من كذا قاعدة بيانات.",
     "sec": "privacy2"
    },
    {
     "type": "mc",
     "q": "The three forms of intellectual property protection are:",
     "qAr": "أشكال حماية الملكية الفكرية التلاتة هي:",
     "opts": [
      "copyright, patent, trade secrets",
      "password, firewall, encryption",
      "contract, licence, invoice",
      "logo, brand, slogan"
     ],
     "optsAr": [
      "حقوق النشر، وبراءات الاختراع، والأسرار التجارية",
      "كلمة سر، وجدار ناري، وتشفير",
      "عقد، وترخيص، وفاتورة",
      "شعار، وبراند، وسلوغان"
     ],
     "a": 0,
     "why": "All three are named together.",
     "whyAr": "التلاتة مذكورين مع بعض.",
     "sec": "property"
    },
    {
     "type": "mc",
     "q": "Creative Commons was created by:",
     "qAr": "‏Creative Commons عملها:",
     "opts": [
      "Larry Lessig",
      "Richard Stallman",
      "Eric Raymond",
      "James Moor"
     ],
     "optsAr": [
      "لاري ليسيج",
      "ريتشارد ستالمان",
      "إريك ريموند",
      "جيمس مور"
     ],
     "a": 0,
     "why": "Lessig is named for Creative Commons.",
     "whyAr": "ليسيج مذكور مع Creative Commons.",
     "sec": "property"
    },
    {
     "type": "mc",
     "q": "The Verizon case involved:",
     "qAr": "قضية فيرايزون كانت عن:",
     "opts": [
      "an ISP refusing to give member names to the recording industry",
      "a hardware failure",
      "a patent dispute over a chip",
      "a website design"
     ],
     "optsAr": [
      "مزود خدمة رفض يدّي أسماء مشتركيه لصناعة التسجيلات",
      "عطل هاردوير",
      "نزاع براءة اختراع على شريحة",
      "تصميم موقع"
     ],
     "a": 0,
     "why": "It challenged a DMCA provision.",
     "whyAr": "طعنت في بند من قانون الألفية الرقمية.",
     "sec": "property"
    },
    {
     "type": "mc",
     "q": "The third section of the module covers:",
     "qAr": "القسم التالت من الوحدة بيغطي:",
     "opts": [
      "identity, biometrics, professional responsibility, virtual community",
      "only crime",
      "only privacy",
      "only property"
     ],
     "optsAr": [
      "الهوية، والمقاييس الحيوية، والمسؤولية المهنية، والمجتمع الافتراضي",
      "الجريمة بس",
      "الخصوصية بس",
      "الملكية بس"
     ],
     "a": 0,
     "why": "Impact on human life.",
     "whyAr": "التأثير على حياة الإنسان.",
     "sec": "human"
    }
   ]
  },
  {
   "n": 8,
   "id": "l8",
   "title": "جرائم الحاسوب",
   "en": "Computer Crime",
   "kicker": "Human Rights and Computer Ethics · Lecture 8",
   "h1": "جرائم الحاسوب: التعريف والفئات والأنواع",
   "sub": "تعريف جريمة الحاسوب، والفئات الأربع، والتصيّد والنصب، والبرمجيات الخبيثة، والفيروسات، والقنابل المنطقية، والسرقة، والسوشيال ميديا، وغسيل الأموال، والاحتيال، والتنصّت، والقرصنة، والتلاعب في البيانات، والاختراق، والملاحقة، وسرقة الهوية، وبرامج الفدية، والحماية.",
   "sections": [
    {
     "id": "what",
     "title": "جريمة الحاسوب إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What computer crime is <span class=\"g\">جريمة الحاسوب إيه</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.1</span>\n  <span class=\"lead\">الحاسوب هدف ولا أداة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Computer-oriented crime is the crime that involves a computer and a network. The computer may have been used in the commission of a crime, or it may be the target. Computer crime may also be referred to as cybercrime, and cybercrime may threaten a person or a nation&#39;s security and financial health.</p>\n  </div>\n  <div class=\"ar\">جريمة الحاسوب هي الجريمة اللي بتشمل حاسوب وشبكة. والحاسوب ممكن يكون اتستخدم في ارتكاب الجريمة، أو يكون هو الهدف. وجريمة الحاسوب ممكن تتسمى كمان cybercrime، والـ cybercrime ممكن تهدد أمن شخص أو دولة وصحتها المالية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>It is a crime in which a computer is the object of the crime, such as hacking, phishing and spamming, or is used as a tool to commit an offence, such as child pornography and hate crimes. Cybercriminals may use computer technology to access personal information, business trade secrets, or use the internet for exploitative or malicious purposes. Criminals can also use computers for communication and document or data storage, and criminals who perform these illegal activities are often referred to as hackers.</p>\n  </div>\n  <div class=\"ar\">هي جريمة الحاسوب فيها يكون موضوع الجريمة، زي الاختراق والتصيّد والسبام، أو يكون أداة لارتكاب جريمة، زي مواد الأطفال الإباحية وجرائم الكراهية. ومجرمي الإنترنت ممكن يستخدموا التكنولوجيا للوصول لمعلومات شخصية أو أسرار تجارية، أو يستخدموا الإنترنت لأغراض استغلالية أو خبيثة. والمجرمين ممكن يستخدموا الحواسيب للتواصل وتخزين المستندات والبيانات، والمجرمين اللي بيعملوا الأنشطة غير القانونية دي بيتسموا هاكرز.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Role</th><th>Examples</th></tr>\n    <tr><td>Object</td><td class=\"mono\">hacking, phishing, spamming</td></tr>\n    <tr><td>Tool</td><td class=\"mono\">child pornography, hate crimes</td></tr>\n    <tr><td>Also used for</td><td class=\"mono\">communication, document and data storage</td></tr>\n    <tr><td>Another name</td><td class=\"mono\">cybercrime</td></tr>\n    <tr><td>Who</td><td class=\"mono\">hackers</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "categories",
     "title": "الأربع فئات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The four categories <span class=\"g\">الأربع فئات</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.2</span>\n  <span class=\"lead\">أربع فئات بتغطي كل الأنواع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>There are four major categories of computer crime: internal computer crimes such as trojan horses, logic bombs, trap doors, worms and viruses; telecommunications crimes such as hacking; computer manipulation crimes that result in embezzlement and fraud; and traditional thefts of hardware and software.</p>\n  </div>\n  <div class=\"ar\">فيه أربع فئات رئيسية لجرائم الحاسوب: جرائم داخلية زي أحصنة طروادة، والقنابل المنطقية، والأبواب الخلفية، والديدان، والفيروسات؛ وجرائم الاتصالات زي الاختراق؛ وجرائم التلاعب بالحاسوب اللي بتنتج اختلاس واحتيال؛ والسرقات التقليدية للهاردوير والبرمجيات.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Category</th><th>Examples</th></tr>\n    <tr><td>Internal</td><td class=\"mono\">trojan horses, logic bombs, trap doors, worms, viruses</td></tr>\n    <tr><td>Telecommunications</td><td class=\"mono\">hacking</td></tr>\n    <tr><td>Computer manipulation</td><td class=\"mono\">embezzlement and fraud</td></tr>\n    <tr><td>Traditional theft</td><td class=\"mono\">hardware and software</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Every type in the rest of the lecture belongs under one of these four, so the four names are the frame for the chapter.</p>\n  </div>\n  <div class=\"ar\">كل نوع في باقي المحاضرة بيرجع لواحدة من الأربعة، فالأربع أسماء هي إطار الفصل.</div>\n</div>"
    },
    {
     "id": "phishing",
     "title": "التصيّد والنصب الأونلاين",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Phishing and online scams <span class=\"g\">التصيّد والنصب الأونلاين</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.3</span>\n  <span class=\"lead\">من برّه الخدمة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Phishing scams are attempts by scammers to trick you into giving out your personal information such as bank account numbers, passwords and credit card numbers. These scammers will contact you out of the blue, via e-mail, text message, phone call or even through social media, pretending to be a legitimate business such as your bank, telephone company or internet provider. They may ask you to update your details so they can refresh their systems, or ask you to fill out a survey with a prize at the end, and that is where the scammer gets access to your e-mail address, phone number and more. Another way is telling you that unauthorised or suspicious activity has been happening on your account and asking for your information so they can sort it out, when in fact they are going to steal from you. Phishing attacks work the same as fraudulent phone calls that people are being educated on.</p>\n  </div>\n  <div class=\"ar\">التصيّد محاولات محتالين يخدعوك تدّي معلومات شخصية زي أرقام الحسابات البنكية وكلمات السر وأرقام الكروت. وبيتواصلوا معاك من غير سابق إنذار، بإيميل أو رسالة أو مكالمة أو حتى سوشيال ميديا، ومنتحلين شخصية شركة شرعية زي بنكك أو شركة التليفون أو مزود الإنترنت. وممكن يطلبوا تحديث بياناتك عشان يحدّثوا أنظمتهم، أو يملا استبيان وجايزة في الآخر، وهنا بيوصلوا لإيميلك ورقمك وأكتر. وطريقة تانية إنهم يقولوا فيه نشاط مشبوه على حسابك ويطلبوا معلوماتك عشان يحلّوها، وفي الحقيقة هم هيسرقوك. والتصيّد بيشتغل زي المكالمات الاحتيالية اللي الناس بتتوعّى منها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Online scams are basically scams that happen online, whether that is tricking you into giving out personal details by an ad popping up telling you that you have won something and asking for your card details to pay for shipping. You never receive anything, and you start noticing weird transactions coming from your bank account.</p>\n  </div>\n  <div class=\"ar\">النصب الأونلاين هو نصب بيحصل على الإنترنت، سواء بخدعك تدّي بيانات شخصية بإعلان بيظهر ويقولك إنك كسبت حاجة ويطلب بيانات كارتك لدفع الشحن. ومابتوصلكش حاجة، وتبدأ تلاحظ معاملات غريبة على حسابك البنكي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Contact</td><td class=\"mono\">e-mail, text, phone call, social media</td></tr>\n    <tr><td>Pretends to be</td><td class=\"mono\">your bank, telephone company, internet provider</td></tr>\n    <tr><td>Tricks</td><td class=\"mono\">update details, a survey with a prize, suspicious activity</td></tr>\n    <tr><td>Online scam</td><td class=\"mono\">a pop-up prize asking for card details for shipping</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "malware",
     "title": "البرمجيات الخبيثة وقصف الإيميل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Malware and e-mail bombing <span class=\"g\">البرمجيات الخبيثة وقصف الإيميل</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.4</span>\n  <span class=\"lead\">برنامج هدفه الضرر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Malware is the contraction of malicious software on your system. It is a piece of software written with the intent of causing harm to data and devices. Malware is the overarching name for different types of viruses such as a trojan and spyware. Malware is often done through a range of viruses that get into your computer to cause havoc by damaging your computer, tablet or phone so the culprits can steal credit card details and other personal information.</p>\n  </div>\n  <div class=\"ar\">الـ malware اختصار malicious software على نظامك، وهو برنامج مكتوب بنية إحداث ضرر في البيانات والأجهزة. والـ malware اسم شامل لأنواع مختلفة من الفيروسات زي حصان طروادة والبرامج التجسسية. وبيتعمل غالبًا بمجموعة فيروسات بتدخل جهازك وتعيث فيه خرابًا وتضر الكمبيوتر أو التابلت أو الموبايل عشان الفاعل يسرق بيانات كروت وأي معلومات شخصية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>An email bomb is more a form of internet abuse. Email bombing is an overload of emails directed to one email address, which causes the person&#39;s mail server to become sluggish or even crash. They may not necessarily be stealing anything from you, but having a sluggish server can be a real pain and hard work to fix.</p>\n  </div>\n  <div class=\"ar\">قصف الإيميل أقرب لشكل من إساءة استخدام الإنترنت. وهو تحميل زائد من الإيميلات على عنوان واحد، وده بيخلّي سيرفر البريد بطيء أو حتى يقع. وممكن مايكونوش بيسرقوا منك حاجة، لكن سيرفر بطيء وجع حقيقي وتصليحه شغل كبير.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Malware</td><td class=\"mono\">malicious software, harms data and devices</td></tr>\n    <tr><td>Umbrella for</td><td class=\"mono\">trojans, spyware, other viruses</td></tr>\n    <tr><td>Goal</td><td class=\"mono\">steal card details and personal information</td></tr>\n    <tr><td>Email bombing</td><td class=\"mono\">overload one address until the server is sluggish or crashes</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "virus",
     "title": "انتشار الفيروس",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Virus dissemination <span class=\"g\">انتشار الفيروس</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.5</span>\n  <span class=\"lead\">بينتشر لوحده.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Virus dissemination is a particularly sneaky form of cyber crime. It not only gets a piece of malware, a virus of some sort, onto one part of the victim&#39;s system, but it spreads across other pieces of software. Without a full and proper quarantine process and a safe environment to test in, a sandbox, the next time you open a piece of software that was not diagnosed as infected, the process starts all over again.</p>\n  </div>\n  <div class=\"ar\">انتشار الفيروس شكل خبيث جدًا من جرائم الإنترنت. وهو مش بس بيحط برمجية خبيثة على جزء من نظام الضحية، لكنه بينتشر لأجزاء تانية من البرمجيات. ومن غير عملية حجر صحي كاملة وصحيحة وبيئة آمنة للاختبار، وهي الـ sandbox، كل مرة تفتح فيها برنامج اتشخّصش إنه مصاب، العملية تبدأ من الأول.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>It does</td><td class=\"mono\">infects one part, then spreads to other software</td></tr>\n    <tr><td>Prevention</td><td class=\"mono\">full quarantine process</td></tr>\n    <tr><td>Testing</td><td class=\"mono\">a sandbox, a safe environment</td></tr>\n    <tr><td>If missed</td><td class=\"mono\">the next open starts the cycle again</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "logicbomb",
     "title": "القنابل المنطقية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Logic bombs <span class=\"g\">القنابل المنطقية</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.6</span>\n  <span class=\"lead\">بتستنى إشارة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Logic bombs act in the same way as a virus, but are small programs or sections of a program which are triggered by an event. This event can be a certain date or time, a certain percentage of disk space filled, the removal of a file and so on. A program could then delete critical sections of code, rendering your software as useless. The people who implement logic bombs are most commonly insiders who already had access to the system.</p>\n  </div>\n  <div class=\"ar\">القنابل المنطقية بتشتغل زي الفيروس، لكنها برامج صغيرة أو أجزاء من برنامج بتتفعّل بحدث. والحدث ممكن يكون تاريخ أو وقت معين، أو نسبة معينة من مساحة القرص اتلأت، أو حذف ملف، وهكذا. والبرنامج ساعتها ممكن يمسح أجزاء مهمة من الكود ويخلّي البرنامج بلا فايدة. واللي بيحطوا القنابل المنطقية غالبًا ناس من جوّه عندهم وصول للنظام أصلًا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Like</td><td class=\"mono\">a virus, but triggered</td></tr>\n    <tr><td>Trigger</td><td class=\"mono\">a date, disk percentage, file removal</td></tr>\n    <tr><td>Effect</td><td class=\"mono\">deletes critical code, software becomes useless</td></tr>\n    <tr><td>Who</td><td class=\"mono\">insiders with existing access</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "theft",
     "title": "السرقة على الإنترنت",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Internet theft <span class=\"g\">السرقة على الإنترنت</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.7</span>\n  <span class=\"lead\">اسم شامل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Internet theft is the broad term for any type of theft that happens over the internet. This can be done through many ways such as fake ads, fake emails, viruses and snooping. The aim of internet theft is to steal your personal information and use it to then steal money out of your bank account or make purchases using your details.</p>\n  </div>\n  <div class=\"ar\">سرقة الإنترنت اسم شامل لأي نوع سرقة بتحصل على الإنترنت. وبتتعمل بطرق كتير زي إعلانات مزيفة، وإيميلات مزيفة، وفيروسات، وتجسّس. وهدفها سرقة معلوماتك الشخصية واستخدامها لسرقة فلوس من حسابك البنكي أو الشراء ببياناتك.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Ways</td><td class=\"mono\">fake ads, fake emails, viruses, snooping</td></tr>\n    <tr><td>Aim</td><td class=\"mono\">steal personal information</td></tr>\n    <tr><td>Then</td><td class=\"mono\">take money or buy with your details</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "social",
     "title": "اختراق السوشيال ميديا والسبام",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Social media hacking and spamming <span class=\"g\">اختراق السوشيال ميديا والسبام</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.8</span>\n  <span class=\"lead\">مزحة، لكنها اعتداء.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Social media hacking is often done as a joke, like the attack by the people who hacked Burger King&#39;s Twitter account, and many celebrities who are hacked end up following people they would not usually follow or posting random statuses. Even though for the average person seeing a celebrity or brand post weird stuff can be amusing, it is an invasion of privacy. A hacker can also spread unwarranted content that can be distressing to people who view it, and it can cause your account to be reported and shut down.</p>\n  </div>\n  <div class=\"ar\">اختراق السوشيال ميديا بيتعمل غالبًا كمزحة، زي الهجوم على حساب تويتر برجر كينج، ومشاهير كتير بيتخترقوا فيلاقوا نفسهم بيتابعوا ناس مش عادتهم أو بينشروا حالات عشوائية. ورغم إن ده ممكن يضحّك الشخص العادي، فهو اعتداء على الخصوصية. والهاكر ممكن كمان ينشر محتوى مرفوض بيضايق اللي بيشوفوه، وممكن يخلي حسابك يتبلّغ ويتقفل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Social media spamming comes when a person makes a fake account and becomes friends with, or followed by, the average person. This gives the fake account the freedom to spam inboxes with bulk messaging, which can be done for spreading malware. Spamming can also spread malicious links created with the intent to harm, mislead or damage a user or their device, and clicking on the malicious link, which may be advertising a new iPhone or weight loss treatment, means you could be downloading malware which can lead to the theft of personal information. Another dark side is the ability for malicious accounts to spam your output by constantly replying with negative messaging, a form of trolling, and although you can report such behaviour or block the account, it is easy for people to set up new bot accounts in minutes and begin the attack again.</p>\n  </div>\n  <div class=\"ar\">سبام السوشيال ميديا بيحصل لما حد يعمل حساب مزيف ويبقى صديق أو متابع لناس عادية. وده بيدّي الحساب المزيف حرية يغرق الرسائل بالبريد الجماعي، وده ممكن يكون لنشر برمجيات خبيثة. والسبام ممكن كمان ينشر روابط خبيثة هدفها الضرر أو التضليل أو الإضرار بالمستخدم أو جهازه، والضغط على الرابط، اللي ممكن يكون معلن عن آيفون جديد أو علاج تخسيس، معناه إنك بتنزّل برمجية خبيثة ممكن تؤدي لسرقة معلومات شخصية. ووجه مظلم تاني إن الحسابات الخبيثة تغرق منشوراتك بردود سلبية مستمرة، وده شكل من التنمّر الإلكتروني trolling، ورغم إنك تقدر تبلّغ أو تحظر، بيسهل على الناس عمل حسابات بوت جديدة في دقايق ويبدأوا الهجوم تاني.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Form</th><th>What it does</th></tr>\n    <tr><td>Hacking</td><td class=\"mono\">a joke that is still an invasion of privacy</td></tr>\n    <tr><td>Fake account</td><td class=\"mono\">bulk messaging in inboxes, spreading malware</td></tr>\n    <tr><td>Malicious links</td><td class=\"mono\">fake iPhone or weight loss offers</td></tr>\n    <tr><td>Trolling</td><td class=\"mono\">constant negative replies; new bot accounts in minutes</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "laundering",
     "title": "غسيل الأموال الإلكتروني",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Electronic money laundering <span class=\"g\">غسيل الأموال الإلكتروني</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.9</span>\n  <span class=\"lead\">التحويل البنكي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Money generated in large volumes illegally must be laundered before it can be spent or invested. One way to launder money is to do it electronically through messages between banks, which is known as a wire transfer. It had previously seemed impossible to monitor or screen wire transfers as they occur, because of the tremendous volume of transactions going through day to day, but banks are clamping down on the issue and filing away any suspicious activity.</p>\n  </div>\n  <div class=\"ar\">الفلوس اللي بتتولّد بكميات كبيرة بشكل غير قانوني لازم تتغسّل قبل ما تتصرف أو تتستثمر. وطريقة من طرق الغسيل إنه يتم إلكترونيًا عن طريق رسايل بين البنوك، وده اسمه تحويل بنكي wire transfer. وكان قبل كده شبه مستحيل مراقبة أو فرز التحويلات وقت حدوثها بسبب الحجم الهائل من المعاملات اليومية، لكن البنوك بتشدّد في الموضوع وبتسجّل أي نشاط مشبوه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Why</td><td class=\"mono\">illegal money must be laundered before spending</td></tr>\n    <tr><td>How</td><td class=\"mono\">electronically, through messages between banks</td></tr>\n    <tr><td>Name</td><td class=\"mono\">a wire transfer</td></tr>\n    <tr><td>Why it was hard</td><td class=\"mono\">the tremendous daily volume</td></tr>\n    <tr><td>Now</td><td class=\"mono\">banks clamp down and file suspicious activity</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "fraud",
     "title": "الاحتيال في البيع والاستثمار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Sales and investment fraud <span class=\"g\">الاحتيال في البيع والاستثمار</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.10</span>\n  <span class=\"lead\">تصيّد بس أعمق.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>By sourcing the contact details and available account information for savings or investment account holders, fraudsters can adopt the persona of an investment broker. They then contact customers to entice them with easy and profitable opportunities, but they seem a lot more trustworthy because they talk about accounts you already own and real results. The chapter describes it as a more thorough phishing scam.</p>\n  </div>\n  <div class=\"ar\">بالحصول على بيانات التواصل ومعلومات الحسابات المتاحة لأصحاب حسابات التوفير أو الاستثمار، المحتالين بيقدروا ينتحلوا شخصية وسيط استثمار. وبعدها بيتواصلوا مع العملاء ويغروهم بفرص سهلة ومربحة، لكنهم بيبانوا أكتر ثقة لأنهم بيتكلموا عن حساباتك إنت ونتايج حقيقية. والفصل بيوصفه كتصيّد أعمق.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Needs</td><td class=\"mono\">contact details and account information of holders</td></tr>\n    <tr><td>Adopts</td><td class=\"mono\">the persona of an investment broker</td></tr>\n    <tr><td>Offers</td><td class=\"mono\">easy and profitable opportunities</td></tr>\n    <tr><td>Why convincing</td><td class=\"mono\">it talks about accounts you own and real results</td></tr>\n    <tr><td>Described as</td><td class=\"mono\">a more thorough phishing scam</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "eavesdrop",
     "title": "التنصّت والمراقبة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Eavesdropping and surveillance <span class=\"g\">التنصّت والمراقبة</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.11</span>\n  <span class=\"lead\">من غير موافقة = جريمة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Eavesdropping without the consent of the parties is a crime, and it can be done online or over the phone. The most common way to eavesdrop is to wiretap, which is the practice of connecting a listening device, usually to a telephone line, that allows the criminal to monitor conversation secretly. As new technologies are introduced, computers can now be hacked for eavesdropping and surveillance.</p>\n  </div>\n  <div class=\"ar\">التنصّت من غير موافقة الأطراف جريمة، وينفع يحصل أونلاين أو على التليفون. وأشهر طريقة للتنصّت هي الـ wiretap، وهي توصيل جهاز تنصّت، عادةً على خط تليفون، بيسمح للمجرم يراقب المحادثة في السر. ومع التكنولوجيات الجديدة، الحواسيب بقت بتتخترق للتنصّت والمراقبة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Without consent</td><td class=\"mono\">a crime</td></tr>\n    <tr><td>Online or</td><td class=\"mono\">over the phone</td></tr>\n    <tr><td>Most common</td><td class=\"mono\">wiretap: a listening device on a telephone line</td></tr>\n    <tr><td>Now</td><td class=\"mono\">computers hacked for eavesdropping</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "piracy2",
     "title": "قرصنة البرمجيات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Software piracy <span class=\"g\">قرصنة البرمجيات</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.12</span>\n  <span class=\"lead\">مجاني، لكنه مخاطرة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Nowadays, thanks to the internet, you can find almost any movie, song or software for free online. Software piracy is the unauthorised use and distribution of computer software. Even though using pirated material may seem good because it is free, it comes with a range of risks, which include trojans, viruses, worms and other forms of malware. But it is also stealing, as no proceeds go to the producers of the content.</p>\n  </div>\n  <div class=\"ar\">النهاردة، بفضل الإنترنت، بتلاقي أي فيلم أو أغنية أو برنامج مجانًا تقريبًا. وقرصنة البرمجيات هي الاستخدام والتوزيع غير المصرح به لبرمجيات الحاسوب. ورغم إن استخدام المواد المقرصنة ممكن يبان حلو لأنه مجاني، فهو بيجي بمخاطر، منها أحصنة طروادة والفيروسات والديدان وأشكال تانية من البرمجيات الخبيثة. وكمان هو سرقة، لأن مفيش عائد بيوصل لمنتجي المحتوى.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Definition</td><td class=\"mono\">unauthorised use and distribution of software</td></tr>\n    <tr><td>Risks</td><td class=\"mono\">trojans, viruses, worms, other malware</td></tr>\n    <tr><td>Also</td><td class=\"mono\">stealing: no proceeds reach the producers</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "diddling",
     "title": "التلاعب في البيانات والشرائح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Data diddling and salami slicing <span class=\"g\">التلاعب في البيانات والشرائح</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.13</span>\n  <span class=\"lead\">تعديل صغير وأثر كبير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Data diddling is the action of skewing data entries in the user&#39;s system. The results can be huge: they might include adjusting financial figures up or down marginally, or it could be more complex and make an entire system unusable. A salami slicing attack is a technique used by cyber criminals to steal money or resources a tiny bit at a time, so there initially is not a noticeable difference to the bank account. The criminal does this to a number of different sources, which accumulates to a considerable amount stolen over time, and salami slicing attackers generally use this technique to steal money.</p>\n  </div>\n  <div class=\"ar\">التلاعب في البيانات data diddling هو تعديل إدخالات البيانات في نظام المستخدم. والنتايج ممكن تكون ضخمة: تعديل أرقام مالية لفوق أو لتحت بشكل طفيف، أو تكون أعقد وتخلّي النظام كله بلا فايدة. وهجوم الشرائح salami slicing تقنية بيستخدمها مجرمو الإنترنت لسرقة فلوس أو موارد حتة صغيرة كل مرة، فمفيش فرق ملحوظ في الحساب البنكي في الأول. والمجرم بيعملها على مصادر كتير، فبتتراكم لمبلغ كبير مع الوقت، والمهاجمين بيستخدموها غالبًا لسرقة الفلوس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Data diddling</td><td class=\"mono\">skewing data entries, small change or a whole system down</td></tr>\n    <tr><td>Salami slicing</td><td class=\"mono\">steal a tiny bit at a time</td></tr>\n    <tr><td>Why it works</td><td class=\"mono\">no noticeable difference at first</td></tr>\n    <tr><td>Result</td><td class=\"mono\">a considerable amount accumulated</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "hacking",
     "title": "الاختراق",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٤</span>\n  <h2>Hacking <span class=\"g\">الاختراق</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.14</span>\n  <span class=\"lead\">شهرة ولا فلوس ولا سلطة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In simple terms, a hacker is an intruder who accesses your computer system without your permission. Hackers do this for a number of reasons, whether that is for greed, fame or power, as it shows people they are clever enough to get into something they should not have. Some will be able to break into systems and steal personal banking information and corporation financial data. Hackers tend to be computer programmers and have an advanced understanding of computers.</p>\n  </div>\n  <div class=\"ar\">ببساطة، الهاكر هو متسلل بيوصل لنظامك من غير إذنك. والهاكرز بيعملوا ده لأسباب كتير: طمع، أو شهرة، أو سلطة، لأنها بتورّي الناس إنهم أذكى من إنهم يدخلوا حاجة ماكانش لازم يدخلوها. وبعضهم يقدر يقتحم أنظمة ويسرق معلومات بنكية شخصية وبيانات مالية لشركات. والهاكرز غالبًا مبرمجين وعندهم فهم متقدم للحواسيب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Who</td><td class=\"mono\">an intruder without permission</td></tr>\n    <tr><td>Why</td><td class=\"mono\">greed, fame or power</td></tr>\n    <tr><td>Can steal</td><td class=\"mono\">personal banking information, corporation financial data</td></tr>\n    <tr><td>Profile</td><td class=\"mono\">programmers with advanced understanding</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "harassment",
     "title": "الملاحقة والتنمّر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٥</span>\n  <h2>Cyber stalking and bullying <span class=\"g\">الملاحقة والتنمّر</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.15</span>\n  <span class=\"lead\">رسايل كتير ومقصودة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>There are many cases of cyber stalking across the world and it is especially common with teenagers and young adults. Usually the victim and the stalker know each other. The victim is usually subjected to online harassment in the form of a barrage of online messages and emails, and the aim of online stalking is to make the victim miserable or exert control as a perverse way of being in contact with the victim, just like ordinary stalking.</p>\n  </div>\n  <div class=\"ar\">فيه حالات كتير من الملاحقة الإلكترونية في العالم، وهي شائعة خصوصًا بين المراهقين والشباب. وغالبًا الضحية والملاحق بيعرفوا بعض. والضحية بتتعرض لمضايقة أونلاين في شكل سيل من الرسايل والإيميلات، وهدف الملاحقة إنها تخلّي الضحية تعيسة أو تفرض سيطرة كطريقة منحرفة للتواصل، زي الملاحقة العادية.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Cyber bullying is similar to cyber stalking, but the barrage of messages can be harmful, abusive and wholly offensive. It can also be done by posting images and videos online that offend the victims, excluding people online, creating fake accounts to post harmful or distressing content, and again sending abusive messages. Overall it is bullying, but online, usually through social media channels.</p>\n  </div>\n  <div class=\"ar\">التنمّر الإلكتروني شبه الملاحقة، لكن سيل الرسايل ممكن يكون مؤذي ومسيء ومهين تمامًا. وممكن كمان يتم بنشر صور وفيديوهات على الإنترنت بتضايق الضحايا، أو استبعاد ناس أونلاين، أو عمل حسابات مزيفة تنشر محتوى مؤذي، وكمان إرسال رسايل مسيئة. وفي الآخر هو تنمّر، لكن أونلاين، وغالبًا عبر السوشيال ميديا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Form</th><th>Detail</th></tr>\n    <tr><td>Stalking</td><td class=\"mono\">barrage of messages, aim: misery or control</td></tr>\n    <tr><td>Usually</td><td class=\"mono\">victim and stalker know each other</td></tr>\n    <tr><td>Bullying</td><td class=\"mono\">harmful, abusive, wholly offensive</td></tr>\n    <tr><td>Also</td><td class=\"mono\">offending images and videos, exclusion, fake accounts</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "identity",
     "title": "سرقة الهوية وإيذاء الأطفال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٦</span>\n  <h2>Identity theft and child abuse <span class=\"g\">سرقة الهوية وإيذاء الأطفال</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.16</span>\n  <span class=\"lead\">هدف مالي وجريمة ثقيلة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Identity theft is one of the most common types of cyber crime. The main reason identity theft occurs is with the view of creating fraud for financial gains. Criminals usually steal identity information of others such as credit card information, addresses, e-mail addresses and more, and with this information they can pretend to be someone else and create new bank accounts.</p>\n  </div>\n  <div class=\"ar\">سرقة الهوية واحدة من أشهر أنواع جرائم الإنترنت. والسبب الأساسي إنها بتحصل بهدف عمل احتيال لمكاسب مالية. والمجرمين بيستولوا على معلومات هوية تانية زي بيانات الكروت والعناوين والإيميلات، وبهذه المعلومات يقدروا ينتحلوا شخصية حد ويعملوا حسابات بنكية جديدة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Child soliciting and abuse online is a type of cyber crime where criminals solicit children via chat rooms for the purpose of pornography. It can also come in the form of material that shows or describes sexual abuse towards children. A child is regarded as someone who is under the age of 16. This type of cyber crime is heavily monitored by the police, and it can be a threat to companies as well as individuals because the perpetrators may be looking to adopt another persona online.</p>\n  </div>\n  <div class=\"ar\">استدراج الأطفال وإيذاؤهم أونلاين نوع من جرائم الإنترنت بيستدرج فيه المجرمين أطفال عبر غرف الدردشة لغرض المواد الإباحية. وممكن كمان يكون في شكل مواد بتعرض أو توصف إيذاء جنسي للأطفال. والطفل هنا هو أي حد تحت ١٦ سنة. والنوع ده مراقب بشدة من الشرطة، وممكن يكون تهديد للشركات والأفراد لأن الجناة ممكن يدوّروا ينتحلوا شخصية تانية أونلاين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Identity theft</td><td class=\"mono\">steal card, address, e-mail data, open new accounts</td></tr>\n    <tr><td>Why</td><td class=\"mono\">fraud for financial gain</td></tr>\n    <tr><td>Child soliciting</td><td class=\"mono\">chat rooms, for pornography</td></tr>\n    <tr><td>Child age</td><td class=\"mono\">under 16</td></tr>\n    <tr><td>Also a threat to</td><td class=\"mono\">companies, through another persona</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "ransomware",
     "title": "برامج الفدية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٧</span>\n  <h2>Ransomware <span class=\"g\">برامج الفدية</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.17</span>\n  <span class=\"lead\">تشفير ومطالبة بفلوس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Ransomware affects many companies and has recently affected the NHS and other big corporations all over the world. Ransomware enters your computer network and encrypts files, meaning you do not have any access to them. The attacker will send you a notification demanding a large sum of money for you to then get your data back. The criminals aim to get enough people to pay the ransom fee to make a quick buck. Once the data has been encrypted, it is virtually impossible to get back.</p>\n  </div>\n  <div class=\"ar\">برامج الفدية بتضرب شركات كتير وضربت مؤخرًا الـ NHS وشركات كبيرة في العالم. وهي بتدخل شبكة الحاسوب وبتشفّر الملفات، يعني مابيبقاش عندك وصول ليها. والمهاجم بيبعتلك إشعار يطالب فيه بمبلغ كبير عشان ترجع بياناتك. وهدف المجرمين إن عدد كافي يدفع الفدية عشان يكسبوا بسرعة. وبعد ما البيانات تتشفّر، استرجاعها شبه مستحيل.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Targets</td><td class=\"mono\">many companies, the NHS, big corporations</td></tr>\n    <tr><td>Does</td><td class=\"mono\">encrypts files, so you have no access</td></tr>\n    <tr><td>Then</td><td class=\"mono\">demands a large sum for the data</td></tr>\n    <tr><td>After encryption</td><td class=\"mono\">virtually impossible to get back</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "protect",
     "title": "تحمي نفسك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٨</span>\n  <h2>Protecting yourself <span class=\"g\">تحمي نفسك</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.18</span>\n  <span class=\"lead\">الخمسة الأشهر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Cyber criminals are out there and will do anything to make money and steal useful information. As we are becoming more digital, we are opening ourselves up to more and more types of cyber crime. There are many ways to protect yourself from cyber attacks, and protecting yourself makes you less vulnerable and prevents your personal information being stolen, your data being encrypted and so on. Ransomware is the key threat at the moment: businesses of all sizes have had data encrypted and been asked for a ransom, and once the data has been encrypted it is virtually impossible to get back.</p>\n  </div>\n  <div class=\"ar\">مجرمو الإنترنت موجودين وهيعملوا أي حاجة عشان يكسبوا فلوس ويسرقوا معلومات مفيدة. وكل ما بقينا أكتر رقميين، بنفتح نفسنا لأنواع أكتر من جرائم الإنترنت. وفيه طرق كتير تحمي بيها نفسك من الهجمات، والحماية بتقلل تعرضك وتمنع سرقة معلوماتك وتشفير بياناتك. وبرامج الفدية هي التهديد الأساسي دلوقتي: شركات بكل الأحجام بياناتها اتشفّرت وطُلب منها فدية، وبعد التشفير استرجاعها شبه مستحيل.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The top five popular cyber crimes to protect your computer and data against are phishing scams, identity theft scams, online harassment, cyberstalking and invasion of privacy. Phishing is the practice of a cybercriminal or hacker attempting to obtain sensitive or personal information from a computer user.</p>\n  </div>\n  <div class=\"ar\">الخمسة الأشهر اللي تحمي جهازك وبياناتك منهم: التصيّد، وسرقة الهوية، والمضايقة الأونلاين، والملاحقة الإلكترونية، وانتهاك الخصوصية. والتصيّد هو محاولة مجرم أو هاكر الحصول على معلومات حساسة أو شخصية من مستخدم الحاسوب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Top cyber crime</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">phishing scams</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">identity theft scams</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">online harassment</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">cyberstalking</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">invasion of privacy</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٩</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Computer Crime · Lecture 8 · 8.19</span>\n  <span class=\"lead\">الأربع فئات والأنواع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Chapter 5 gives one definition, four categories and a long list of types. The definition: a crime that involves a computer and a network, where the computer is the object or the tool. The categories: internal, telecommunications, computer manipulation, and traditional theft. The types run from phishing and malware to logic bombs, laundering, fraud, eavesdropping, piracy, data diddling, salami slicing, hacking, stalking, bullying, identity theft, child abuse and ransomware, and the chapter closes with the top five to protect against.</p>\n  </div>\n  <div class=\"ar\">الفصل الخامس بيدي تعريف واحد، وأربع فئات، وقائمة طويلة من الأنواع. التعريف: جريمة بتشمل حاسوب وشبكة، والحاسوب فيها هدف أو أداة. والفئات: داخلية، واتصالات، وتلاعب بالحاسوب، وسرقة تقليدية. والأنواع من التصيّد والبرمجيات الخبيثة للقنابل المنطقية وغسيل الأموال والاحتيال والتنصّت والقرصنة والتلاعب في البيانات والشرائح والاختراق والملاحقة والتنمّر وسرقة الهوية وإيذاء الأطفال وبرامج الفدية، والفصل بيقفل بالخمسة اللي تحمي نفسك منهم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Definition</td><td class=\"mono\">a computer and a network, as object or tool</td></tr>\n    <tr><td class=\"mono\">Four categories</td><td class=\"mono\">internal, telecom, manipulation, theft</td></tr>\n    <tr><td class=\"mono\">Triggered</td><td class=\"mono\">logic bombs: date, disk space, file removal</td></tr>\n    <tr><td class=\"mono\">Tiny at a time</td><td class=\"mono\">salami slicing</td></tr>\n    <tr><td class=\"mono\">Key threat now</td><td class=\"mono\">ransomware</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Computer-oriented crime is a crime that involves:",
     "qAr": "جريمة الحاسوب هي جريمة بتشمل:",
     "opts": [
      "a computer and a network",
      "only a phone",
      "only paper files",
      "only a printer"
     ],
     "optsAr": [
      "حاسوب وشبكة",
      "تليفون بس",
      "ملفات ورقية بس",
      "طابعة بس"
     ],
     "a": 0,
     "why": "The computer may be the tool or the target.",
     "whyAr": "الحاسوب ممكن يكون الأداة أو الهدف.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "In computer crime the computer may be:",
     "qAr": "في جريمة الحاسوب ممكن الحاسوب يكون:",
     "opts": [
      "only the target",
      "only the tool",
      "the target or the tool",
      "never involved"
     ],
     "optsAr": [
      "الهدف بس",
      "الأداة بس",
      "الهدف أو الأداة",
      "مش متورط أبدًا"
     ],
     "a": 2,
     "why": "Used in the commission, or the target.",
     "whyAr": "مستخدم في الجريمة، أو هو الهدف.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which is a crime where the computer is the object?",
     "qAr": "أنهي جريمة الحاسوب فيها هو موضوع الجريمة؟",
     "opts": [
      "child pornography",
      "hate crimes",
      "hacking",
      "money laundering"
     ],
     "optsAr": [
      "مواد الأطفال الإباحية",
      "جرائم الكراهية",
      "الاختراق",
      "غسيل الأموال"
     ],
     "a": 2,
     "why": "Hacking, phishing and spamming are objects of the crime.",
     "whyAr": "الاختراق والتصيّد والسبام موضوعات الجريمة.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which is a crime where the computer is a tool?",
     "qAr": "أنهي جريمة الحاسوب فيها أداة؟",
     "opts": [
      "phishing",
      "spamming",
      "child pornography",
      "hacking"
     ],
     "optsAr": [
      "التصيّد",
      "السبام",
      "مواد الأطفال الإباحية",
      "الاختراق"
     ],
     "a": 2,
     "why": "Child pornography and hate crimes use it as a tool.",
     "whyAr": "مواد الأطفال الإباحية وجرائم الكراهية بيستخدموه كأداة.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "How many major categories of computer crime are there?",
     "qAr": "كام فئة رئيسية لجرائم الحاسوب؟",
     "opts": [
      "two",
      "three",
      "four",
      "five"
     ],
     "optsAr": [
      "اتنين",
      "تلاتة",
      "أربعة",
      "خمسة"
     ],
     "a": 2,
     "why": "Internal, telecommunications, manipulation, theft.",
     "whyAr": "داخلية، واتصالات، وتلاعب، وسرقة.",
     "sec": "categories"
    },
    {
     "type": "mc",
     "q": "Which belongs to internal computer crimes?",
     "qAr": "أنهي واحد من الجرائم الداخلية؟",
     "opts": [
      "hacking",
      "logic bombs",
      "embezzlement",
      "hardware theft"
     ],
     "optsAr": [
      "الاختراق",
      "القنابل المنطقية",
      "الاختلاس",
      "سرقة الهاردوير"
     ],
     "a": 1,
     "why": "Internal: trojans, logic bombs, trap doors, worms, viruses.",
     "whyAr": "الداخلية: طروادة، وقنابل منطقية، وأبواب خلفية، وديدان، وفيروسات.",
     "sec": "categories"
    },
    {
     "type": "mc",
     "q": "Hacking belongs to which category?",
     "qAr": "الاختراق بيرجع لأنهي فئة؟",
     "opts": [
      "internal",
      "telecommunications",
      "manipulation",
      "traditional theft"
     ],
     "optsAr": [
      "داخلية",
      "الاتصالات",
      "التلاعب",
      "السرقة التقليدية"
     ],
     "a": 1,
     "why": "Telecommunications crimes such as hacking.",
     "whyAr": "جرائم الاتصالات زي الاختراق.",
     "sec": "categories"
    },
    {
     "type": "mc",
     "q": "Computer manipulation crimes result in:",
     "qAr": "جرائم التلاعب بالحاسوب بتنتج:",
     "opts": [
      "embezzlement and fraud",
      "hardware theft",
      "viruses",
      "spam"
     ],
     "optsAr": [
      "اختلاس واحتيال",
      "سرقة هاردوير",
      "فيروسات",
      "سبام"
     ],
     "a": 0,
     "why": "Manipulation leads to embezzlement and fraud.",
     "whyAr": "التلاعب بيؤدي لاختلاس واحتيال.",
     "sec": "categories"
    },
    {
     "type": "mc",
     "q": "Phishing scammers contact you:",
     "qAr": "محتالي التصيّد بيتواصلوا معاك:",
     "opts": [
      "only by post",
      "out of the blue by e-mail, text, phone or social media",
      "only in person",
      "never"
     ],
     "optsAr": [
      "بالبريد العادي بس",
      "من غير سابق إنذار بإيميل أو رسالة أو تليفون أو سوشيال ميديا",
      "شخصيًا بس",
      "أبدًا"
     ],
     "a": 1,
     "why": "They pretend to be a legitimate business.",
     "whyAr": "وبينتحلوا شخصية شركة شرعية.",
     "sec": "phishing"
    },
    {
     "type": "mc",
     "q": "A common phishing trick is telling you that:",
     "qAr": "خدعة تصيّد شائعة إنهم يقولوا لك:",
     "opts": [
      "you won a car",
      "suspicious activity has happened on your account",
      "your phone is old",
      "your friend called"
     ],
     "optsAr": [
      "كسبت عربية",
      "فيه نشاط مشبوه على حسابك",
      "تليفونك قديم",
      "صاحبك اتصل"
     ],
     "a": 1,
     "why": "Then they ask for your information to sort it out.",
     "whyAr": "وبعدها يطلبوا معلوماتك عشان يحلّوها.",
     "sec": "phishing"
    },
    {
     "type": "mc",
     "q": "Malware is:",
     "qAr": "البرمجيات الخبيثة هي:",
     "opts": [
      "a hardware fault",
      "malicious software written to harm data and devices",
      "a network cable",
      "a backup"
     ],
     "optsAr": [
      "عطل هاردوير",
      "برمجية خبيثة مكتوبة لإحداث ضرر في البيانات والأجهزة",
      "كابل شبكة",
      "نسخة احتياطية"
     ],
     "a": 1,
     "why": "A contraction of malicious software.",
     "whyAr": "اختصار malicious software.",
     "sec": "malware"
    },
    {
     "type": "mc",
     "q": "Malware is the umbrella name for:",
     "qAr": "البرمجيات الخبيثة اسم شامل لـ:",
     "opts": [
      "trojans and spyware",
      "only ransomware",
      "only spam",
      "only phishing"
     ],
     "optsAr": [
      "أحصنة طروادة والبرامج التجسسية",
      "برامج الفدية بس",
      "السبام بس",
      "التصيّد بس"
     ],
     "a": 0,
     "why": "Different types of viruses such as a trojan and spyware.",
     "whyAr": "أنواع مختلفة من الفيروسات زي طروادة والتجسس.",
     "sec": "malware"
    },
    {
     "type": "mc",
     "q": "An email bomb causes:",
     "qAr": "قصف الإيميل بيسبب:",
     "opts": [
      "data loss",
      "a sluggish or crashed mail server",
      "a virus",
      "identity theft"
     ],
     "optsAr": [
      "فقدان بيانات",
      "سيرفر بريد بطيء أو واقع",
      "فيروس",
      "سرقة هوية"
     ],
     "a": 1,
     "why": "An overload of emails to one address.",
     "whyAr": "تحميل زائد من الإيميلات على عنوان واحد.",
     "sec": "malware"
    },
    {
     "type": "mc",
     "q": "Virus dissemination is sneaky because it:",
     "qAr": "انتشار الفيروس خبيث لأنه:",
     "opts": [
      "infects one part and spreads to other software",
      "only deletes one file",
      "only affects printers",
      "stops at one folder"
     ],
     "optsAr": [
      "بيصيب جزء وينتشر لبرمجيات تانية",
      "بيمسح ملف واحد بس",
      "بيأثر على الطابعات بس",
      "بيقف عند فولدر واحد"
     ],
     "a": 0,
     "why": "It spreads across other pieces of software.",
     "whyAr": "بينتشر لأجزاء تانية من البرمجيات.",
     "sec": "virus"
    },
    {
     "type": "mc",
     "q": "A safe environment to test software in is called:",
     "qAr": "البيئة الآمنة لاختبار البرمجيات اسمها:",
     "opts": [
      "a sandbox",
      "a firewall",
      "a wiretap",
      "a trap door"
     ],
     "optsAr": [
      "sandbox",
      "جدار ناري",
      "wiretap",
      "باب خلفي"
     ],
     "a": 0,
     "why": "Quarantine and a sandbox are the defence.",
     "whyAr": "الحجر الصحي والـ sandbox هما الدفاع.",
     "sec": "virus"
    },
    {
     "type": "mc",
     "q": "Logic bombs are triggered by:",
     "qAr": "القنابل المنطقية بتتفعّل بـ:",
     "opts": [
      "a user click only",
      "an event such as a date, disk percentage or file removal",
      "a password",
      "a network cable"
     ],
     "optsAr": [
      "ضغطة مستخدم بس",
      "حدث زي تاريخ أو نسبة قرص أو حذف ملف",
      "كلمة سر",
      "كابل شبكة"
     ],
     "a": 1,
     "why": "A small program triggered by an event.",
     "whyAr": "برنامج صغير بيتفعّل بحدث.",
     "sec": "logicbomb"
    },
    {
     "type": "mc",
     "q": "Logic bombs are most commonly installed by:",
     "qAr": "القنابل المنطقية غالبًا بيحطها:",
     "opts": [
      "outsiders",
      "insiders who already had access",
      "antivirus programs",
      "banks"
     ],
     "optsAr": [
      "ناس من برّه",
      "ناس من جوّه عندهم وصول أصلًا",
      "برامج مكافحة الفيروسات",
      "البنوك"
     ],
     "a": 1,
     "why": "Insiders with access.",
     "whyAr": "ناس من جوّه عندهم وصول.",
     "sec": "logicbomb"
    },
    {
     "type": "mc",
     "q": "Internet theft aims to:",
     "qAr": "سرقة الإنترنت هدفها:",
     "opts": [
      "steal personal information and then money",
      "slow the network",
      "install hardware",
      "sell advertising"
     ],
     "optsAr": [
      "سرقة معلومات شخصية وبعدها فلوس",
      "تبطئة الشبكة",
      "تركيب هاردوير",
      "بيع إعلانات"
     ],
     "a": 0,
     "why": "Then take money or buy with your details.",
     "whyAr": "وبعدها تسرق فلوس أو تشتري ببياناتك.",
     "sec": "theft"
    },
    {
     "type": "mc",
     "q": "Social media spamming often starts with:",
     "qAr": "سبام السوشيال ميديا بيبدأ غالبًا بـ:",
     "opts": [
      "a fake account that becomes your friend or follower",
      "a phone call",
      "a printed letter",
      "a bank transfer"
     ],
     "optsAr": [
      "حساب مزيف يبقى صاحبك أو متابعك",
      "مكالمة تليفون",
      "خطاب مطبوع",
      "تحويل بنكي"
     ],
     "a": 0,
     "why": "Then it can spam inboxes with bulk messaging.",
     "whyAr": "وبعدها بيغرق الرسائل بالبريد الجماعي.",
     "sec": "social"
    },
    {
     "type": "mc",
     "q": "Money laundering electronically uses:",
     "qAr": "غسيل الأموال الإلكتروني بيستخدم:",
     "opts": [
      "wire transfers between banks",
      "cash only",
      "cheques only",
      "gold"
     ],
     "optsAr": [
      "تحويلات بنكية بين البنوك",
      "كاش بس",
      "شيكات بس",
      "دهب"
     ],
     "a": 0,
     "why": "Messages between banks, a wire transfer.",
     "whyAr": "رسايل بين البنوك، تحويل بنكي.",
     "sec": "laundering"
    },
    {
     "type": "mc",
     "q": "Investment fraud is described as:",
     "qAr": "احتيال الاستثمار موصوف إنه:",
     "opts": [
      "a simple virus",
      "a more thorough phishing scam",
      "a hardware fault",
      "a firewall test"
     ],
     "optsAr": [
      "فيروس بسيط",
      "تصيّد أعمق",
      "عطل هاردوير",
      "اختبار جدار ناري"
     ],
     "a": 1,
     "why": "It talks about accounts you own and real results.",
     "whyAr": "بيتكلم عن حساباتك إنت ونتايج حقيقية.",
     "sec": "fraud"
    },
    {
     "type": "mc",
     "q": "The most common way to eavesdrop is:",
     "qAr": "أشهر طريقة للتنصّت هي:",
     "opts": [
      "wiretapping",
      "phishing",
      "spamming",
      "ransomware"
     ],
     "optsAr": [
      "الـ wiretap",
      "التصيّد",
      "السبام",
      "برامج الفدية"
     ],
     "a": 0,
     "why": "A listening device on a telephone line.",
     "whyAr": "جهاز تنصّت على خط تليفون.",
     "sec": "eavesdrop"
    },
    {
     "type": "mc",
     "q": "Software piracy is:",
     "qAr": "قرصنة البرمجيات هي:",
     "opts": [
      "unauthorised use and distribution of software",
      "a legal backup",
      "a licence",
      "an update"
     ],
     "optsAr": [
      "استخدام وتوزيع غير مصرح به للبرمجيات",
      "نسخة احتياطية قانونية",
      "ترخيص",
      "تحديث"
     ],
     "a": 0,
     "why": "It is also stealing: no proceeds reach the producers.",
     "whyAr": "وهي كمان سرقة: مفيش عائد بيوصل للمنتجين.",
     "sec": "piracy2"
    },
    {
     "type": "mc",
     "q": "Data diddling means:",
     "qAr": "التلاعب في البيانات معناه:",
     "opts": [
      "skewing data entries in the user's system",
      "deleting a database",
      "encrypting files",
      "copying files"
     ],
     "optsAr": [
      "تعديل إدخالات البيانات في نظام المستخدم",
      "مسح قاعدة بيانات",
      "تشفير ملفات",
      "نسخ ملفات"
     ],
     "a": 0,
     "why": "Small change or a whole system made unusable.",
     "whyAr": "تغيير صغير أو نظام كله بلا فايدة.",
     "sec": "diddling"
    },
    {
     "type": "mc",
     "q": "A salami slicing attack steals:",
     "qAr": "هجوم الشرائح بيسرق:",
     "opts": [
      "everything at once",
      "a tiny bit at a time from many sources",
      "only hardware",
      "only passwords"
     ],
     "optsAr": [
      "كل حاجة مرة واحدة",
      "حتة صغيرة كل مرة من مصادر كتير",
      "هاردوير بس",
      "كلمات سر بس"
     ],
     "a": 1,
     "why": "It accumulates to a considerable amount.",
     "whyAr": "بيتراكم لمبلغ كبير.",
     "sec": "diddling"
    },
    {
     "type": "mc",
     "q": "Hackers act for:",
     "qAr": "الهاكرز بيعملوا كده لأجل:",
     "opts": [
      "greed, fame or power",
      "charity",
      "homework",
      "backups"
     ],
     "optsAr": [
      "الطمع أو الشهرة أو السلطة",
      "الإحسان",
      "الواجب",
      "النسخ الاحتياطي"
     ],
     "a": 0,
     "why": "Three motives are named.",
     "whyAr": "تلات دوافع مذكورة.",
     "sec": "hacking"
    },
    {
     "type": "mc",
     "q": "The aim of online stalking is to:",
     "qAr": "هدف الملاحقة الإلكترونية إنها:",
     "opts": [
      "help the victim",
      "make the victim miserable or exert control",
      "sell products",
      "test the network"
     ],
     "optsAr": [
      "تساعد الضحية",
      "تخلّي الضحية تعيسة أو تفرض سيطرة",
      "تبيع منتجات",
      "تختبر الشبكة"
     ],
     "a": 1,
     "why": "A perverse way of being in contact.",
     "whyAr": "طريقة منحرفة للتواصل.",
     "sec": "harassment"
    },
    {
     "type": "mc",
     "q": "Cyber bullying differs from stalking because the messages can be:",
     "qAr": "التنمّر الإلكتروني بيختلف عن الملاحقة لأن الرسايل ممكن تكون:",
     "opts": [
      "fewer",
      "harmful, abusive and wholly offensive",
      "polite",
      "encrypted"
     ],
     "optsAr": [
      "أقل",
      "مؤذية ومسيئة ومهينة تمامًا",
      "مؤدبة",
      "مشفرة"
     ],
     "a": 1,
     "why": "It also includes offending images and videos.",
     "whyAr": "وبيشمل صور وفيديوهات مؤذية.",
     "sec": "harassment"
    },
    {
     "type": "mc",
     "q": "Identity theft is done mainly to:",
     "qAr": "سرقة الهوية بتتعمل أساسًا عشان:",
     "opts": [
      "create fraud for financial gain",
      "test security",
      "help friends",
      "sell hardware"
     ],
     "optsAr": [
      "عمل احتيال لمكاسب مالية",
      "اختبار الأمن",
      "مساعدة الأصدقاء",
      "بيع هاردوير"
     ],
     "a": 0,
     "why": "New bank accounts in someone else's name.",
     "whyAr": "حسابات بنكية جديدة باسم حد تاني.",
     "sec": "identity"
    },
    {
     "type": "mc",
     "q": "In child soliciting and abuse, a child is anyone under:",
     "qAr": "في استدراج وإيذاء الأطفال، الطفل هو أي حد تحت:",
     "opts": [
      "13",
      "16",
      "18",
      "21"
     ],
     "optsAr": [
      "١٣",
      "١٦",
      "١٨",
      "٢١"
     ],
     "a": 1,
     "why": "Under the age of 16.",
     "whyAr": "تحت ١٦ سنة.",
     "sec": "identity"
    },
    {
     "type": "mc",
     "q": "Ransomware:",
     "qAr": "برامج الفدية:",
     "opts": [
      "deletes the disk",
      "encrypts files and demands money",
      "slows the network",
      "copies files"
     ],
     "optsAr": [
      "بتمسح القرص",
      "بتشفّر الملفات وتطالب بفلوس",
      "بتبطّئ الشبكة",
      "بتنسخ الملفات"
     ],
     "a": 1,
     "why": "Once encrypted, the data is virtually impossible to get back.",
     "whyAr": "بعد التشفير، استرجاع البيانات شبه مستحيل.",
     "sec": "ransomware"
    },
    {
     "type": "mc",
     "q": "Which is listed as the key threat at the moment?",
     "qAr": "أنهي واحد مذكور كالتهديد الأساسي دلوقتي؟",
     "opts": [
      "ransomware",
      "email bombing",
      "data diddling",
      "wiretapping"
     ],
     "optsAr": [
      "برامج الفدية",
      "قصف الإيميل",
      "التلاعب في البيانات",
      "التنصّت"
     ],
     "a": 0,
     "why": "Businesses of all sizes have had data encrypted.",
     "whyAr": "شركات بكل الأحجام بياناتها اتشفّرت.",
     "sec": "protect"
    },
    {
     "type": "mc",
     "q": "The top five cyber crimes to protect against include:",
     "qAr": "الخمسة الأشهر اللي تحمي نفسك منهم تشمل:",
     "opts": [
      "phishing, identity theft, online harassment, cyberstalking, invasion of privacy",
      "firewall, antivirus, backup, password, VPN",
      "spam, ads, pop-ups, cookies, bots",
      "virus, worm, trojan, spyware, rootkit"
     ],
     "optsAr": [
      "التصيّد، وسرقة الهوية، والمضايقة الأونلاين، والملاحقة، وانتهاك الخصوصية",
      "جدار ناري، ومكافح فيروسات، ونسخ احتياطي، وكلمة سر، وVPN",
      "سبام، وإعلانات، ونوافذ منبثقة، وكوكيز، وبوتات",
      "فيروس، وديدان، وطروادة، وتجسس، وروتكيت"
     ],
     "a": 0,
     "why": "The five are named in the chapter.",
     "whyAr": "الخمسة مذكورين في الفصل.",
     "sec": "protect"
    }
   ]
  },
  {
   "n": 9,
   "id": "l9",
   "title": "تحليل الجريمة والتنقيب في النصوص",
   "en": "Crime Analysis",
   "kicker": "Human Rights and Computer Ethics · Lecture 9",
   "h1": "تحليل الجريمة: التعريف والمراحل والتنقيب في النصوص",
   "sub": "تعريف الجريمة وأنواعها، وتعريف تحليل الجريمة وأهميته ومراحله الخمس، والتنقيب في النصوص، وأنواع البيانات، ومراحل التنقيب الست، والتصنيف والتجميع واستخراج المعلومات والتلخيص والتصور.",
   "sections": [
    {
     "id": "crime",
     "title": "الجريمة إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What crime is <span class=\"g\">الجريمة إيه</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.1</span>\n  <span class=\"lead\">تعريف قانوني وجدول أنواع.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Crime is defined as an act or the commission of an act that is forbidden, or the omission of a duty that is commanded by a public law, and that makes the offender liable to punishment by that law. The crime domain includes several types of crimes that can change over time, and the chapter presents the types ordered by their increasing degree of harm to the general public.</p>\n  </div>\n  <div class=\"ar\">الجريمة معرّفة إنها فعل أو ارتكاب فعل محظور، أو إغفال لواجب بيأمر به قانون عام، وده بيخلّي الجاني عرضة للعقاب بالقانون ده. ومجال الجريمة بيشمل أنواع كتير ممكن تتغير مع الوقت، والفصل بيعرض الأنواع مرتبة بزيادة درجة الضرر على الجمهور.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Local examples</th></tr>\n    <tr><td>Traffic violations</td><td class=\"mono\">DUI, fatal or injury accident, road rage</td></tr>\n    <tr><td>Sex crime</td><td class=\"mono\">sexual offence, sexual assault, child molesting</td></tr>\n    <tr><td>Theft</td><td class=\"mono\">robbery, burglary, larceny, motor vehicle theft</td></tr>\n    <tr><td>Fraud</td><td class=\"mono\">forgery and counterfeiting, fraud, embezzlement, identity deception</td></tr>\n    <tr><td>Arson</td><td class=\"mono\">arson on buildings and apartments</td></tr>\n    <tr><td>Gang and drug offences</td><td class=\"mono\">narcotic offences, sales or possession</td></tr>\n    <tr><td>Violent crime</td><td class=\"mono\">criminal homicide, armed robbery, aggravated assault</td></tr>\n    <tr><td>Cyber crime</td><td class=\"mono\">internet fraud, hacking, viruses, hate crimes, cyber-terrorism</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The table has two columns of examples, one at the level of local law enforcement and one at the level of national security. For theft the national level is theft of national secrets or weapon information, for fraud it is transnational money laundering, identity fraud and transitional financial fraud, for drug offences it is transnational drug trafficking, and for violent crime it is terrorism, including bioterrorism, bombing and hijacking.</p>\n  </div>\n  <div class=\"ar\">الجدول فيه عمودين أمثلة: واحد على مستوى إنفاذ القانون المحلي وواحد على مستوى الأمن القومي. فالسرقة على المستوى القومي سرقة أسرار وطنية أو معلومات أسلحة، والاحتيال غسيل أموال عابر للحدود واحتيال هوية واحتيال مالي، والمخدرات تهريب عابر للحدود، والعنف إرهاب بما فيه إرهاب بيولوجي وقصف واختطاف طائرات.</div>\n</div>"
    },
    {
     "id": "analysis",
     "title": "تحليل الجريمة إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>What crime analysis is <span class=\"g\">تحليل الجريمة إيه</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.2</span>\n  <span class=\"lead\">الهدف: معلومة من بيانات كتير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Crime analysis is an important field in law enforcement agencies. It can be employed in police departments in different forms, including generating crime statistics reports and helping crime investigators analyse various police reports and other vital information. Osborne and Wernicke illustrated the main target of most crime analysis, which is to discover significant information from large amounts of data and distribute this information to crime analysts and investigators to assist their efforts to discover complex crimes and decrease criminal activity.</p>\n  </div>\n  <div class=\"ar\">تحليل الجريمة مجال مهم في أجهزة إنفاذ القانون. وينفع يستخدم في أقسام الشرطة بأشكال مختلفة، منها عمل تقارير إحصائية عن الجريمة، ومساعدة محققي الجرائم في تحليل تقارير الشرطة وغيرها من المعلومات المهمة. وأوزبورن ووارنيكة وضّحوا إن الهدف الأساسي لأغلب تحليل الجريمة هو اكتشاف معلومات مهمة من كميات كبيرة من البيانات وتوزيعها على المحللين والمحققين عشان تساعدهم يكتشفوا الجرائم المعقدة ويقللوا النشاط الإجرامي.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Gottlieb, Arenberg and others defined crime analysis as a set of systematic, analytical processes directed at providing timely and pertinent information relative to crime patterns and trend correlations, to assist operational and administrative personnel in planning the deployment of resources for the prevention and suppression of criminal activities, aiding the investigative process, and increasing apprehensions and the clearance of cases.</p>\n  </div>\n  <div class=\"ar\">وجوتليب وأرنبرج وغيرهم عرّفوا تحليل الجريمة إنه مجموعة عمليات تحليلية منظمة موجهة لتوفير معلومات في وقتها وذات صلة بأنماط الجريمة وارتباطات الاتجاهات، عشان تساعد الأفراد التشغيليين والإداريين في تخطيط توزيع الموارد لمنع وكبح الأنشطة الإجرامية، ومساعدة عملية التحقيق، وزيادة القبض على المتهمين وحل القضايا.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Source</th><th>What it says</th></tr>\n    <tr><td>Osborne and Wernicke</td><td class=\"mono\">discover significant information from large amounts of data</td></tr>\n    <tr><td>Gottlieb and others</td><td class=\"mono\">systematic analytical processes, timely and pertinent information</td></tr>\n    <tr><td>Serves</td><td class=\"mono\">operational and administrative personnel</td></tr>\n    <tr><td>Aims</td><td class=\"mono\">prevention, suppression, investigation, apprehensions, clearance</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "importance",
     "title": "ليه تحليل الجريمة مهم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Why crime analysis matters <span class=\"g\">ليه تحليل الجريمة مهم</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.3</span>\n  <span class=\"lead\">أربع نقاط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Crime analysis provides law enforcement strategies with useful information, for example general and specific crime trends. It helps in detecting and preventing crime beforehand. It employs the untapped information that is available to law enforcement agencies. And it helps in solving the local and global crime problems within and between law enforcement agencies.</p>\n  </div>\n  <div class=\"ar\">تحليل الجريمة بيوفّر لاستراتيجيات إنفاذ القانون معلومات مفيدة، زي اتجاهات الجريمة العامة والمحددة. ويساعد في اكتشاف الجريمة ومنعها قبل حدوثها. وبيستخدم المعلومات غير المستغلة المتاحة لأجهزة إنفاذ القانون. ويساعد في حل مشاكل الجريمة المحلية والعالمية جوه الأجهزة وفيما بينها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Importance</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">useful information, general and specific crime trends</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">detecting and preventing crime beforehand</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">employs untapped information available to agencies</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">solves local and global crime problems</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "process",
     "title": "الخمس مراحل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The five phases <span class=\"g\">الخمس مراحل</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.4</span>\n  <span class=\"lead\">من الجمع للتغذية الراجعة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The crime analysis process is a responsibility of law enforcement, whereby crime data are collected, analysed and disseminated. The information extracted from analysing the collected data makes individual officers more informationally aware and consequently more effective. It helps supervisors develop daily operational and tactical plans, and senior staff use it for strategic planning on crime trends, crime prevention, agency resource allocation and other associated areas.</p>\n  </div>\n  <div class=\"ar\">عملية تحليل الجريمة مسؤولية إنفاذ القانون، وبيتم فيها جمع بيانات الجريمة وتحليلها ونشرها. والمعلومات المستخرجة من تحليل البيانات بتخلّي الضباط أكتر وعيًا بالمعلومات وبالتالي أكتر فاعلية. وبتساعد المشرفين يطوّروا خطط تشغيلية وتكتيكية يومية، وكبار الموظفين بيستخدموها للتخطيط الاستراتيجي في اتجاهات الجريمة، والوقاية، وتوزيع موارد الجهاز وغيرها.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The process consists of five phases: data collection, data collation, analysis, dissemination of results, and feedback from the users of the information. Each phase has an important role to ensure the accuracy, validity and reliability of the analytical products and results of crime analysis.</p>\n  </div>\n  <div class=\"ar\">العملية بتتكون من خمس مراحل: جمع البيانات، وتجميع البيانات، والتحليل، ونشر النتائج، والتغذية الراجعة من مستخدمي المعلومات. وكل مرحلة ليها دور مهم في ضمان دقة وصلاحية واعتمادية المنتجات والنتائج التحليلية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Phase</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">data collection</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">data collation</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">analysis</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">dissemination of results</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">feedback from the users</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The five phases are a cycle, and the fifth feeds the first: feedback improves the next collection.</p>\n  </div>\n  <div class=\"ar\">الخمس مراحل دايرة، والخامسة بتغذي الأولى: التغذية الراجعة بتحسّن الجمع اللي بعده.</div>\n</div>"
    },
    {
     "id": "textmining",
     "title": "التنقيب في النصوص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Text mining <span class=\"g\">التنقيب في النصوص</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.5</span>\n  <span class=\"lead\">تمانين في المية نص.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Text mining became an exciting research area. A large amount of information is stored in several places in unstructured form, and about 80% of the world&#39;s data are unstructured text. This unstructured data includes a huge amount of hidden information that cannot be used for processing by computer applications, so text mining technique is vital in order to discover this important information. Text mining is defined as an automatic extracting of useful and unknown information from various unstructured text documents without duplication.</p>\n  </div>\n  <div class=\"ar\">التنقيب في النصوص بقى مجال بحث مثير. وكم كبير من المعلومات مخزّن في أماكن كتير في صورة غير منظمة، وحوالي ٨٠٪ من بيانات العالم نص غير منظم. والبيانات غير المنظمة دي فيها كم هائل من المعلومات المخفية اللي مابينفعش تستخدمها تطبيقات الحاسوب في المعالجة، فتقنية التنقيب في النصوص ضرورية لاكتشاف المعلومات المهمة دي. والتنقيب في النصوص معرّف إنه استخراج تلقائي لمعلومات مفيدة وغير معروفة من مستندات نصية غير منظمة من غير تكرار.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Text mining is the same as data mining in that both techniques aim to mine a huge amount of data to discover useful information, except that data mining handles only structured data, whereas text mining can handle both semi-structured and unstructured data, where it includes a preprocessing step to structure the unstructured or the semi-structured data.</p>\n  </div>\n  <div class=\"ar\">التنقيب في النصوص زي التنقيب في البيانات في إن الاتنين هدفهم تنقيب كم هائل من البيانات لاكتشاف معلومات مفيدة، إلا إن التنقيب في البيانات بيتعامل مع بيانات منظمة بس، بينما التنقيب في النصوص بيتعامل مع المنظمة وغير المنظمة، وفيه خطوة معالجة أولية لتحويل غير المنظم أو شبه المنظم لبيانات منظمة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>80%</td><td class=\"mono\">of the world&#39;s data are unstructured text</td></tr>\n    <tr><td>Text mining</td><td class=\"mono\">automatic extraction of useful unknown information</td></tr>\n    <tr><td>Data mining</td><td class=\"mono\">structured data only</td></tr>\n    <tr><td>Text mining data</td><td class=\"mono\">semi-structured and unstructured, with preprocessing</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "datatypes",
     "title": "أنواع البيانات التلاتة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>The three data types <span class=\"g\">أنواع البيانات التلاتة</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.6</span>\n  <span class=\"lead\">منظم وشبه منظم وغير منظم.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Unstructured data is stored in an unstructured form and has no recognizable structure, so it cannot be stored in rows and columns in database tables. This kind of data has difficult navigation within its content, such as a text document archived in a file folder. Structured data has a predefined schema, such as a relational database that defines the schema of the data by determining its type, structure and relationships. Semi-structured data cannot be built in a relational database because it does not have a clear schema, but it has properties that make it easier to analyse and, with some processing, can be formulated with an obvious schema and stored in a relational database, such as XML documents.</p>\n  </div>\n  <div class=\"ar\">البيانات غير المنظمة بتتخزن في صورة غير منظمة وملهاش بنية معروفة، فمابينفعش تتخزن في صفوف وأعمدة في جداول قاعدة بيانات، والتنقل جواها صعب، زي مستند نصي محفوظ في فولدر. والبيانات المنظمة ليها مخطط معرّف مقدمًا، زي قاعدة بيانات علائقية بتحدد نوع البيانات وبنيته وعلاقاته. والبيانات شبه المنظمة مابينفعش تتبني في قاعدة علائقية لأن ملهاش مخطط واضح، لكن ليها خصائص بتسهّل تحليلها وبتتجهز بمعالجة معينة لمخطط واضح وتتخزن في قاعدة علائقية، زي مستندات XML.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>Property</th><th>Example</th></tr>\n    <tr><td>Unstructured</td><td class=\"mono\">no recognizable structure, not rows and columns</td><td class=\"mono\">a text document in a folder</td></tr>\n    <tr><td>Structured</td><td class=\"mono\">a predefined schema</td><td class=\"mono\">a relational database</td></tr>\n    <tr><td>Semi-structured</td><td class=\"mono\">no clear schema, but analysable</td><td class=\"mono\">XML documents</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "tmprocess",
     "title": "مراحل التنقيب في النصوص",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>The text mining process <span class=\"g\">مراحل التنقيب في النصوص</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.7</span>\n  <span class=\"lead\">ست مراحل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Document gathering collects documents from different sources and handles them to be related to the context. Text preprocessing prepares the documents from the previous phase to make them an integrated structure for mining, and it is divided into sub-steps: tokenization, stopword removal and stemming. Text transformation converts the document into a bag of words or vector space document for further analysis. Feature selection selects the important features and removes the irrelevant ones, which creates a smaller dataset, less computation and a minimum search space. Text mining techniques are applied once the text became structured, so any data mining technique can be used, such as information extraction, classification, clustering, visualization and summarization. Evaluation analyses the text for discovering the knowledge and includes evaluation and interpretation of the result.</p>\n  </div>\n  <div class=\"ar\">جمع المستندات بيجمع مستندات من مصادر مختلفة ويتعامل معاها عشان تبقى مرتبطة بالسياق. والمعالجة الأولية للنص بتجهّز المستندات من المرحلة اللي قبلها عشان تبقى بنية متكاملة للتنقيب، وبتتقسم لخطوات: التقطيع tokenization، وإزالة كلمات الإيقاف، والتجذيع stemming. وتحويل النص بيحوّل المستند لحقيبة كلمات أو مستند فضاء متجهات لمزيد من التحليل. واختيار الخصائص بيختار المهم ويشيل غير المناسب، وده بيعمل مجموعة بيانات أصغر وحساب أقل ومساحة بحث أقل. وتقنيات التنقيب بتتطبق لما النص يبقى منظم، فأي تقنية تنقيب في البيانات تنفع، زي استخراج المعلومات والتصنيف والتجميع والتصور والتلخيص. والتقييم بيحلل النص لاكتشاف المعرفة وبيشمل تقييم وتفسير النتيجة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Phase</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">document gathering</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">text preprocessing: tokenization, stopwords, stemming</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">text transformation: bag of words, vector space</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">feature selection: smaller dataset, less computation</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">text mining techniques on structured text</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">evaluation and interpretation</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "classification",
     "title": "التصنيف",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Classification <span class=\"g\">التصنيف</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.8</span>\n  <span class=\"lead\">فئات معرّفة مقدمًا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Text classification is the process of grouping documents into predefined classes or categories based on their content, and it can be considered as automatic assignment of natural language texts to predefined categories. The algorithms include DT, KNN, SVM, BW and NN. Text classification is considered the most important task in document processing, so it is the most used technique in text mining.</p>\n  </div>\n  <div class=\"ar\">تصنيف النصوص هو عملية تجميع المستندات في فئات أو أصناف معرّفة مقدمًا بناءً على محتواها، وينفع يتعتبر إسناد تلقائي للنصوص الطبيعية لأصناف معرّفة. والخوارزميات بتشمل DT و KNN و SVM و BW و NN. وتصنيف النصوص بيتعتبر أهم مهمة في معالجة المستندات، فهو أكتر تقنية مستخدمة في التنقيب في النصوص.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Its applications are text filtering, which monitors a flow of incoming documents and selects the ones the system regards according to the user&#39;s interest, and automatically finds relevant categories for a new document to be inserted into a web catalogue; automated authorship attribution, which identifies the author of a text from a predefined set of candidate authors or infers the author&#39;s characteristics from the documents; automatic survey coding, which assigns a code label from a predefined set to an answer given to an open ended question; and automatic document distribution, which distributes documents by classifying them according to sender and message type.</p>\n  </div>\n  <div class=\"ar\">وتطبيقاته: فلترة النصوص، وبتتابع تدفق المستندات الداخلة وتختار اللي النظام بيعتبره حسب اهتمام المستخدم وتلاقي أصناف مناسبة لمستند جديد يتضاف لكتالوج ويب؛ ونسبة المؤلف تلقائيًا، وبتحدد مؤلف نص من مجموعة مرشحين معرّفين أو تستنتج خصائص المؤلف من مستنداته؛ وترميز الاستبيانات تلقائيًا، وبتدّي كود من مجموعة معرّفة لإجابة على سؤال مفتوح؛ وتوزيع المستندات تلقائيًا، وبيوزّع المستندات بتصنيفها حسب المرسل ونوع الرسالة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Purpose</td><td class=\"mono\">group documents into predefined classes</td></tr>\n    <tr><td>Algorithms</td><td class=\"mono\">DT, KNN, SVM, BW, NN</td></tr>\n    <tr><td>Applications</td><td class=\"mono\">filtering, authorship attribution, survey coding, distribution</td></tr>\n    <tr><td>Status</td><td class=\"mono\">the most used technique</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "clustering",
     "title": "التجميع",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Clustering <span class=\"g\">التجميع</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.9</span>\n  <span class=\"lead\">مجموعات بالتشابه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Clustering is a process of dividing data into groups of similar objects. Each group is called a cluster and consists of objects that have high similarity in comparison to objects in other clusters, and the division is achieved by measuring the similarity between objects and grouping similar objects together. Document clustering algorithms fall into two major categories: partitioning clustering, which assigns documents into a fixed number of non-empty clusters and where k-means is the most popular algorithm, and hierarchical clustering, which tries to create a hierarchical decomposition of the given collection of documents.</p>\n  </div>\n  <div class=\"ar\">التجميع عملية تقسيم البيانات لمجموعات من العناصر المتشابهة. وكل مجموعة اسمها cluster وبتتكون من عناصر عالية التشابه مقارنة بالعناصر في المجموعات التانية، والتقسيم بيتم بقياس التشابه بين العناصر وتجميع المتشابه مع بعض. وخوارزميات تجميع المستندات بتتقسم لفئتين: التجميع بالتقسيم، وبيعيّن المستندات لعدد ثابت من المجموعات غير الفارغة وأشهر خوارزمياته k-means، والتجميع الهرمي، وبيحاول يعمل تفكيك هرمي لمجموعة المستندات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The major directions are finding similar documents, where clustering finds semantically similar documents in contrast to other search approaches that only find documents sharing many of the same words; duplicate content detection, which can be used for plagiarism detection, grouping related news and reordering search results rankings; recommendation systems, which recommend articles based on the articles the user has already read, and clustering improves the quality a lot; and search optimization, where clustering improves the efficiency of search engines by comparing the user query to the clusters rather than directly to the documents.</p>\n  </div>\n  <div class=\"ar\">والاتجاهات الأساسية: إيجاد مستندات متشابهة، والتجميع بيلاقي تشابه دلالي بعكس طرق البحث التانية اللي بتلاقي مستندات بتشترك في كلمات بس؛ وكشف المحتوى المكرر، وينفع للكشف عن الانتحال وتجميع الأخبار المترابطة وإعادة ترتيب نتائج البحث؛ وأنظمة التوصية، وبتوصي المستخدم بمقالات بناءً على اللي قراه والتجميع بيحسّن الجودة كتير؛ وتحسين البحث، والتجميع بيحسّن كفاءة محركات البحث بمقارنة استعلام المستخدم بالمجموعات بدل مقارنته بالمستندات مباشرة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type or use</th><th>What it does</th><th>Method</th></tr>\n    <tr><td>Partitioning</td><td class=\"mono\">a fixed number of non-empty clusters</td><td class=\"mono\">k-means</td></tr>\n    <tr><td>Hierarchical</td><td class=\"mono\">a hierarchical decomposition</td><td class=\"mono\">agglomerative, division</td></tr>\n    <tr><td>Finding similar documents</td><td class=\"mono\">semantic similarity</td><td class=\"mono\">-</td></tr>\n    <tr><td>Duplicate detection</td><td class=\"mono\">plagiarism, related news</td><td class=\"mono\">-</td></tr>\n    <tr><td>Recommendation</td><td class=\"mono\">articles you have read</td><td class=\"mono\">-</td></tr>\n    <tr><td>Search optimization</td><td class=\"mono\">query against clusters</td><td class=\"mono\">-</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "extraction",
     "title": "استخراج المعلومات",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Information extraction <span class=\"g\">استخراج المعلومات</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.10</span>\n  <span class=\"lead\">معلومة من مصادر كتير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Information extraction attempts to analyse the text document to identify and remove the relevant information, and get information from a variety of sources and group it to create a single view. The general purpose of information extraction is to explore the hidden, unknown and useful information from a huge amount of text data. Presenting this extracted information allows efficient query, easy administration and further automatic processing of the data. It is useful in enterprise applications, digital libraries, e-mail and person profile extraction.</p>\n  </div>\n  <div class=\"ar\">استخراج المعلومات بيحاول يحلل المستند النصي لتحديد وإزالة المعلومات ذات الصلة، ويجيب معلومات من مصادر متنوعة ويجمعها لعمل رؤية واحدة. والغرض العام إنه يستكشف المعلومات المخفية وغير المعروفة والمفيدة من كم هائل من البيانات النصية. وعرض المعلومات المستخرجة بيسمح باستعلام فعّال وإدارة سهلة ومعالجة تلقائية إضافية للبيانات. وهو مفيد في تطبيقات الشركات، والمكتبات الرقمية، والإيميل، واستخراج ملفات الأشخاص.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Purpose</td><td class=\"mono\">identify and remove relevant information</td></tr>\n    <tr><td>From</td><td class=\"mono\">a variety of sources into a single view</td></tr>\n    <tr><td>Applications</td><td class=\"mono\">enterprise applications, digital libraries, e-mail, person profiles</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "summarization",
     "title": "التلخيص والتصور",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Summarization and visualization <span class=\"g\">التلخيص والتصور</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.11</span>\n  <span class=\"lead\">نص أقصر بنفس المعنى.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Summarization is an automatic compressing of a source text into a shorter version that is no longer than half of the original text, while maintaining its information context and overall meaning. Summarization algorithms are classified into extractive summarization, which selects the important parts from the source document and then formulates them in a shorter form, and abstractive summarization, which understands the main notions. Visualization is listed in the techniques table with the same stated purpose as summarization, and its applications are analysing news texts, institutional documents, scientific publications, company filings, patent claims, web content and historical archives.</p>\n  </div>\n  <div class=\"ar\">التلخيص هو ضغط تلقائي للنص الأصلي لنسخة أقصر مابتبقاش أكتر من نص النص الأصلي، مع الحفاظ على سياق المعلومة والمعنى العام. وخوارزميات التلخيص بتتقسم لتلخيص استخلاصي، وبيختار الأجزاء المهمة من المستند ويعيد صياغتها في شكل أقصر، وتلخيص تجريدي، وبيعتمد على فهم المفاهيم الأساسية. والتصور visualization مذكور في جدول التقنيات بنفس الغرض المكتوب للتلخيص، وتطبيقاته تحليل النصوص الإخبارية، والمستندات المؤسسية، والمنشورات العلمية، وإفصاحات الشركات، وادعاءات البراءات، ومحتوى الويب، والأرشيفات التاريخية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Type</th><th>How it works</th></tr>\n    <tr><td>Extractive</td><td class=\"mono\">select the important parts and shorten them</td></tr>\n    <tr><td>Abstractive</td><td class=\"mono\">understand the main notions and rewrite</td></tr>\n    <tr><td>Limit</td><td class=\"mono\">no longer than half of the original text</td></tr>\n    <tr><td>Visualization</td><td class=\"mono\">news, filings, patents, web content, archives</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Crime Analysis · Lecture 9 · 9.12</span>\n  <span class=\"lead\">خريطة الفصل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Lecture 9 has two halves. Crime analysis: the legal definition of crime, the table of types by increasing harm, the definitions of Osborne and Wernicke and of Gottlieb, four points of importance, and the five phases from collection to feedback. Text mining: 80% of the world&#39;s data is unstructured, the three data types, six phases, and five techniques with classification and clustering the two the chapter explains in detail.</p>\n  </div>\n  <div class=\"ar\">الفصل السادس نصين. تحليل الجريمة: التعريف القانوني للجريمة، وجدول الأنواع بزيادة الضرر، وتعريف أوزبورن ووارنيكة وجوتليب، وأربع نقاط أهمية، والخمس مراحل من الجمع للتغذية الراجعة. والتنقيب في النصوص: ٨٠٪ من بيانات العالم غير منظمة، وأنواع البيانات التلاتة، وست مراحل، وخمس تقنيات أهمهم التصنيف والتجميع اللي الفصل شرحهم بالتفصيل.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Crime analysis</td><td class=\"mono\">definition, importance, five phases</td></tr>\n    <tr><td class=\"mono\">Text mining</td><td class=\"mono\">80% unstructured, three data types</td></tr>\n    <tr><td class=\"mono\">Process</td><td class=\"mono\">six phases, preprocessing first</td></tr>\n    <tr><td class=\"mono\">Techniques</td><td class=\"mono\">classification, clustering, extraction, summarization, visualization</td></tr>\n    <tr><td class=\"mono\">Most used</td><td class=\"mono\">classification</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Crime is defined as an act forbidden by:",
     "qAr": "الجريمة معرّفة إنها فعل محظور بـ:",
     "opts": [
      "a public law",
      "company policy",
      "a family rule",
      "a school rule"
     ],
     "optsAr": [
      "قانون عام",
      "سياسة شركة",
      "قاعدة عائلية",
      "قاعدة مدرسة"
     ],
     "a": 0,
     "why": "Omission of a duty commanded by public law also counts.",
     "whyAr": "وإغفال واجب يأمر به القانون العام كذلك.",
     "sec": "crime"
    },
    {
     "type": "mc",
     "q": "The types of crime in the table are ordered by:",
     "qAr": "أنواع الجريمة في الجدول مرتبة بـ:",
     "opts": [
      "alphabet",
      "increasing degree of harm to the general public",
      "date",
      "cost"
     ],
     "optsAr": [
      "الأبجدية",
      "زيادة درجة الضرر على الجمهور",
      "التاريخ",
      "التكلفة"
     ],
     "a": 1,
     "why": "Increasing harm is the ordering.",
     "whyAr": "الترتيب بزيادة الضرر.",
     "sec": "crime"
    },
    {
     "type": "mc",
     "q": "Theft at national security level includes:",
     "qAr": "السرقة على مستوى الأمن القومي تشمل:",
     "opts": [
      "robbery",
      "theft of national secrets or weapon information",
      "burglary",
      "larceny"
     ],
     "optsAr": [
      "السطو",
      "سرقة أسرار وطنية أو معلومات أسلحة",
      "الاقتحام",
      "السرقة البسيطة"
     ],
     "a": 1,
     "why": "The national column for theft.",
     "whyAr": "العمود القومي للسرقة.",
     "sec": "crime"
    },
    {
     "type": "mc",
     "q": "Fraud at national security level includes:",
     "qAr": "الاحتيال على المستوى القومي يشمل:",
     "opts": [
      "forgery",
      "transnational money laundering and identity fraud",
      "road rage",
      "arson"
     ],
     "optsAr": [
      "التزوير",
      "غسيل أموال عابر للحدود واحتيال هوية",
      "التهور في القيادة",
      "الحريق العمد"
     ],
     "a": 1,
     "why": "Money laundering, identity fraud, financial fraud.",
     "whyAr": "غسيل أموال، واحتيال هوية، واحتيال مالي.",
     "sec": "crime"
    },
    {
     "type": "mc",
     "q": "Crime analysis aims mainly to:",
     "qAr": "تحليل الجريمة هدفه الأساسي:",
     "opts": [
      "arrest everyone",
      "discover significant information from large amounts of data",
      "write laws",
      "design cars"
     ],
     "optsAr": [
      "القبض على الكل",
      "اكتشاف معلومات مهمة من كميات كبيرة من البيانات",
      "كتابة القوانين",
      "تصميم عربيات"
     ],
     "a": 1,
     "why": "Osborne and Wernicke's main target.",
     "whyAr": "الهدف الأساسي عند أوزبورن ووارنيكة.",
     "sec": "analysis"
    },
    {
     "type": "mc",
     "q": "Gottlieb's definition describes crime analysis as:",
     "qAr": "تعريف جوتليب بيوصف تحليل الجريمة إنه:",
     "opts": [
      "a single report",
      "a set of systematic analytical processes",
      "a software tool",
      "a police rank"
     ],
     "optsAr": [
      "تقرير واحد",
      "مجموعة عمليات تحليلية منظمة",
      "أداة برمجية",
      "رتبة شرطة"
     ],
     "a": 1,
     "why": "Timely and pertinent information on crime patterns.",
     "whyAr": "معلومات في وقتها عن أنماط الجريمة.",
     "sec": "analysis"
    },
    {
     "type": "mc",
     "q": "Crime analysis helps in:",
     "qAr": "تحليل الجريمة بيساعد في:",
     "opts": [
      "detecting and preventing crime beforehand",
      "increasing traffic",
      "reducing taxes",
      "hiring staff"
     ],
     "optsAr": [
      "اكتشاف الجريمة ومنعها قبل حدوثها",
      "زيادة المرور",
      "تقليل الضرايب",
      "توظيف موظفين"
     ],
     "a": 0,
     "why": "One of the four points of importance.",
     "whyAr": "واحدة من أربع نقاط أهمية.",
     "sec": "importance"
    },
    {
     "type": "mc",
     "q": "How many phases does the crime analysis process have?",
     "qAr": "عملية تحليل الجريمة فيها كام مرحلة؟",
     "opts": [
      "three",
      "four",
      "five",
      "six"
     ],
     "optsAr": [
      "تلاتة",
      "أربعة",
      "خمسة",
      "ستة"
     ],
     "a": 2,
     "why": "Collection, collation, analysis, dissemination, feedback.",
     "whyAr": "جمع، وتجميع، وتحليل، ونشر، وتغذية راجعة.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "The last phase of crime analysis is:",
     "qAr": "آخر مرحلة في تحليل الجريمة هي:",
     "opts": [
      "data collection",
      "feedback from the users",
      "dissemination",
      "collation"
     ],
     "optsAr": [
      "جمع البيانات",
      "التغذية الراجعة من المستخدمين",
      "النشر",
      "التجميع"
     ],
     "a": 1,
     "why": "Feedback closes the cycle.",
     "whyAr": "التغذية الراجعة بتقفل الدورة.",
     "sec": "process"
    },
    {
     "type": "mc",
     "q": "About what percentage of the world's data is unstructured text?",
     "qAr": "حوالي كام في المية من بيانات العالم نص غير منظم؟",
     "opts": [
      "20%",
      "50%",
      "80%",
      "95%"
     ],
     "optsAr": [
      "٢٠٪",
      "٥٠٪",
      "٨٠٪",
      "٩٥٪"
     ],
     "a": 2,
     "why": "80% is the figure given.",
     "whyAr": "٨٠٪ هو الرقم المذكور.",
     "sec": "textmining"
    },
    {
     "type": "mc",
     "q": "Text mining is defined as:",
     "qAr": "التنقيب في النصوص معرّف إنه:",
     "opts": [
      "automatic extraction of useful unknown information from unstructured documents",
      "manual reading of documents",
      "encrypting documents",
      "printing documents"
     ],
     "optsAr": [
      "استخراج تلقائي لمعلومات مفيدة وغير معروفة من مستندات غير منظمة",
      "قراءة يدوية للمستندات",
      "تشفير المستندات",
      "طباعة المستندات"
     ],
     "a": 0,
     "why": "Without duplication.",
     "whyAr": "من غير تكرار.",
     "sec": "textmining"
    },
    {
     "type": "mc",
     "q": "Data mining differs from text mining because data mining handles:",
     "qAr": "التنقيب في البيانات يختلف عن النصوص لأنه بيتعامل مع:",
     "opts": [
      "unstructured data",
      "structured data only",
      "images only",
      "audio only"
     ],
     "optsAr": [
      "بيانات غير منظمة",
      "بيانات منظمة بس",
      "صور بس",
      "صوت بس"
     ],
     "a": 1,
     "why": "Text mining adds semi-structured and unstructured.",
     "whyAr": "التنقيب في النصوص بيضيف شبه المنظم وغير المنظم.",
     "sec": "textmining"
    },
    {
     "type": "mc",
     "q": "Which data type has a predefined schema?",
     "qAr": "أنهي نوع بيانات ليه مخطط معرّف مقدمًا؟",
     "opts": [
      "unstructured",
      "structured",
      "semi-structured",
      "none"
     ],
     "optsAr": [
      "غير منظم",
      "منظم",
      "شبه منظم",
      "ولا واحد"
     ],
     "a": 1,
     "why": "A relational database.",
     "whyAr": "قاعدة بيانات علائقية.",
     "sec": "datatypes"
    },
    {
     "type": "mc",
     "q": "XML documents are an example of:",
     "qAr": "مستندات XML مثال على:",
     "opts": [
      "unstructured data",
      "structured data",
      "semi-structured data",
      "binary data"
     ],
     "optsAr": [
      "بيانات غير منظمة",
      "بيانات منظمة",
      "بيانات شبه منظمة",
      "بيانات ثنائية"
     ],
     "a": 2,
     "why": "No clear schema but analysable.",
     "whyAr": "مفيش مخطط واضح لكنها قابلة للتحليل.",
     "sec": "datatypes"
    },
    {
     "type": "mc",
     "q": "Which is a sub-step of text preprocessing?",
     "qAr": "أنهي واحد خطوة فرعية في المعالجة الأولية للنص؟",
     "opts": [
      "tokenization",
      "encryption",
      "printing",
      "backup"
     ],
     "optsAr": [
      "التقطيع tokenization",
      "التشفير",
      "الطباعة",
      "النسخ الاحتياطي"
     ],
     "a": 0,
     "why": "Tokenization, stopword removal, stemming.",
     "whyAr": "تقطيع، وإزالة كلمات الإيقاف، وتجذيع.",
     "sec": "tmprocess"
    },
    {
     "type": "mc",
     "q": "Text transformation converts the document into:",
     "qAr": "تحويل النص بيحوّل المستند لـ:",
     "opts": [
      "a bag of words or vector space document",
      "a PDF",
      "an image",
      "a database table"
     ],
     "optsAr": [
      "حقيبة كلمات أو مستند فضاء متجهات",
      "PDF",
      "صورة",
      "جدول قاعدة بيانات"
     ],
     "a": 0,
     "why": "For further analysis.",
     "whyAr": "لمزيد من التحليل.",
     "sec": "tmprocess"
    },
    {
     "type": "mc",
     "q": "Feature selection helps by:",
     "qAr": "اختيار الخصائص بيساعد بـ:",
     "opts": [
      "creating a smaller dataset and less computation",
      "encrypting the text",
      "printing faster",
      "deleting files"
     ],
     "optsAr": [
      "عمل مجموعة بيانات أصغر وحساب أقل",
      "تشفير النص",
      "طباعة أسرع",
      "مسح ملفات"
     ],
     "a": 0,
     "why": "Minimum search space as well.",
     "whyAr": "وأقل مساحة بحث كذلك.",
     "sec": "tmprocess"
    },
    {
     "type": "mc",
     "q": "Text classification groups documents into:",
     "qAr": "تصنيف النصوص بيجمّع المستندات في:",
     "opts": [
      "predefined classes",
      "random groups",
      "one class",
      "no classes"
     ],
     "optsAr": [
      "أصناف معرّفة مقدمًا",
      "مجموعات عشوائية",
      "صنف واحد",
      "بدون أصناف"
     ],
     "a": 0,
     "why": "Automatic assignment to predefined categories.",
     "whyAr": "إسناد تلقائي لأصناف معرّفة.",
     "sec": "classification"
    },
    {
     "type": "mc",
     "q": "Which is a text classification algorithm?",
     "qAr": "أنهي واحد خوارزمية تصنيف نصوص؟",
     "opts": [
      "SVM",
      "k-means",
      "agglomerative",
      "wiretap"
     ],
     "optsAr": [
      "SVM",
      "k-means",
      "agglomerative",
      "wiretap"
     ],
     "a": 0,
     "why": "DT, KNN, SVM, BW, NN.",
     "whyAr": "DT و KNN و SVM و BW و NN.",
     "sec": "classification"
    },
    {
     "type": "mc",
     "q": "Automated authorship attribution identifies:",
     "qAr": "نسبة المؤلف التلقائية بتحدد:",
     "opts": [
      "the author of a text from a set of candidates",
      "the printer",
      "the file size",
      "the network"
     ],
     "optsAr": [
      "مؤلف النص من مجموعة مرشحين",
      "الطابعة",
      "حجم الملف",
      "الشبكة"
     ],
     "a": 0,
     "why": "Or infers the author's characteristics.",
     "whyAr": "أو تستنتج خصائص المؤلف.",
     "sec": "classification"
    },
    {
     "type": "mc",
     "q": "k-means is the most popular algorithm in:",
     "qAr": "‏k-means أشهر خوارزمية في:",
     "opts": [
      "partitioning clustering",
      "hierarchical clustering",
      "classification",
      "summarization"
     ],
     "optsAr": [
      "التجميع بالتقسيم",
      "التجميع الهرمي",
      "التصنيف",
      "التلخيص"
     ],
     "a": 0,
     "why": "It assigns documents to a fixed number of non-empty clusters.",
     "whyAr": "بتعيّن المستندات لعدد ثابت من المجموعات غير الفارغة.",
     "sec": "clustering"
    },
    {
     "type": "mc",
     "q": "Clustering finds similar documents based on:",
     "qAr": "التجميع بيلاقي مستندات متشابهة بناءً على:",
     "opts": [
      "semantic similarity",
      "file size",
      "creation date",
      "word count only"
     ],
     "optsAr": [
      "التشابه الدلالي",
      "حجم الملف",
      "تاريخ الإنشاء",
      "عدد الكلمات بس"
     ],
     "a": 0,
     "why": "Not just shared words.",
     "whyAr": "مش مجرد كلمات مشتركة.",
     "sec": "clustering"
    },
    {
     "type": "mc",
     "q": "Clustering helps search engines by:",
     "qAr": "التجميع بيساعد محركات البحث بـ:",
     "opts": [
      "comparing the query to clusters first",
      "deleting documents",
      "encrypting queries",
      "printing results"
     ],
     "optsAr": [
      "مقارنة الاستعلام بالمجموعات الأول",
      "مسح مستندات",
      "تشفير الاستعلامات",
      "طباعة النتائج"
     ],
     "a": 0,
     "why": "Rather than comparing directly to documents.",
     "whyAr": "بدل المقارنة بالمستندات مباشرة.",
     "sec": "clustering"
    },
    {
     "type": "mc",
     "q": "Information extraction creates:",
     "qAr": "استخراج المعلومات بيعمل:",
     "opts": [
      "a single view from a variety of sources",
      "a new database engine",
      "an image",
      "a password"
     ],
     "optsAr": [
      "رؤية واحدة من مصادر متنوعة",
      "محرك قاعدة بيانات جديد",
      "صورة",
      "كلمة سر"
     ],
     "a": 0,
     "why": "Grouping information from several sources.",
     "whyAr": "تجميع معلومات من مصادر متعددة.",
     "sec": "extraction"
    },
    {
     "type": "mc",
     "q": "A summary must be no longer than:",
     "qAr": "الملخص لازم مايزيدش عن:",
     "opts": [
      "the original text",
      "half of the original text",
      "a quarter of the original text",
      "one page"
     ],
     "optsAr": [
      "النص الأصلي",
      "نص النص الأصلي",
      "ربع النص الأصلي",
      "صفحة واحدة"
     ],
     "a": 1,
     "why": "No longer than half, keeping the meaning.",
     "whyAr": "مش أكتر من النص، مع الحفاظ على المعنى.",
     "sec": "summarization"
    },
    {
     "type": "mc",
     "q": "Extractive summarization:",
     "qAr": "التلخيص الاستخلاصي:",
     "opts": [
      "selects important parts and formulates them shorter",
      "writes new sentences from scratch",
      "translates the text",
      "encrypts the text"
     ],
     "optsAr": [
      "بيختار الأجزاء المهمة ويعيد صياغتها أقصر",
      "بيكتب جمل جديدة من الصفر",
      "بيترجم النص",
      "بيشفّر النص"
     ],
     "a": 0,
     "why": "Abstractive is the other type.",
     "whyAr": "التجريدي هو النوع التاني.",
     "sec": "summarization"
    }
   ]
  },
  {
   "n": 10,
   "id": "l10",
   "title": "التشفير",
   "en": "Cryptography",
   "kicker": "Human Rights and Computer Ethics · Lecture 10",
   "h1": "التشفير: الإبدال والنقل والمفاتيح",
   "sub": "التشفير وفك التشفير، وشفرة الإبدال وقيصر، واللفة واسطوانة الشفرة، وأمن التشفير والمفتاح، وكسر شفرة قيصر، والخريطة العشوائية، وتحليل التكرار، وشفرة النقل، وكلمة المفتاح، والمفتاح المتماثل المشترك.",
   "sections": [
    {
     "id": "crypto",
     "title": "التشفير",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>Cryptography <span class=\"g\">التشفير</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.1</span>\n  <span class=\"lead\">خطوتين: تشفير وفك.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>When people need to secretly store or communicate messages, they turn to cryptography. Cryptography involves using techniques to obscure a message so outsiders cannot read the message. It is typically split into two steps: encryption, in which the message is obscured, and decryption, in which the original message is recovered from the obscured form.</p>\n  </div>\n  <div class=\"ar\">لما الناس تحتاج تخزّن أو تتواصل برسايل سرية، بيلجأوا للتشفير. والتشفير بيشمل استخدام تقنيات لإخفاء الرسالة عشان الغرباء مايقدروش يقرأوها. وبيتقسم عادةً لخطوتين: التشفير encryption، وبيتم فيه إخفاء الرسالة، وفك التشفير decryption، وبيتم فيه استرجاع الرسالة الأصلية من الشكل المخفي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Term</th><th>Meaning</th></tr>\n    <tr><td>Cryptography</td><td class=\"mono\">techniques to obscure a message</td></tr>\n    <tr><td>Encryption</td><td class=\"mono\">the message is obscured</td></tr>\n    <tr><td>Decryption</td><td class=\"mono\">the original is recovered</td></tr>\n    <tr><td>Purpose</td><td class=\"mono\">outsiders cannot read it</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "substitution",
     "title": "شفرة الإبدال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Substitution ciphers <span class=\"g\">شفرة الإبدال</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.2</span>\n  <span class=\"lead\">كل حرف بيتبدل بحرف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A substitution cipher replaces each letter in the message with a different letter, following some established mapping. A simple example is the Caesar cipher, sometimes called a shift cipher: each letter is replaced with a letter some fixed number of positions later in the alphabet. With a shift of 3, the letter A is replaced with D, three positions later, and the entire mapping is ABCDEFGHIJKLMNOPQRSTUVWXYZ mapping to DEFGHIJKLMNOPQRSTUVWXYZABC.</p>\n  </div>\n  <div class=\"ar\">شفرة الإبدال substitution cipher بتستبدل كل حرف في الرسالة بحرف تاني، حسب خريطة محددة. ومثال بسيط هو شفرة قيصر، وبتتسمى كمان شفرة الإزاحة: كل حرف بيتستبدل بحرف بعده عدد ثابت من المواضع في الأبجدية. بإزاحة ٣، الحرف A بيتستبدل بـ D اللي بعده تلات مواضع، والخريطة كلها من A إلى Z بتبقى D إلى C.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example 1 uses a shift of 3 to encrypt the message \"We ride at noon\": W becomes Z, and so on, giving ZH ULGH DW QRRQ. Notice that the length of the words could give an important clue to the cipher shift used, and if a single letter appeared in the encrypted message we would assume it must be an encrypted A or I, since those are the only single letters that form valid English words. To obscure the message the letters are often rearranged into equal sized blocks, so ZH ULGH DW QRRQ can be written as ZHU LGH DWQ RRQ.</p>\n  </div>\n  <div class=\"ar\">المثال الأول بيستخدم إزاحة ٣ لتشفير جملة We ride at noon: الـ W بتبقى Z وهكذا، فالناتج ZH ULGH DW QRRQ. ولاحظ إن طول الكلمات ممكن يدّي دليل مهم على الإزاحة المستخدمة، ولو ظهر حرف واحد في الرسالة المشفرة هنفترض إنه A أو I مشفرين، لأنهم الحروف الوحيدة اللي بتكوّن كلمة إنجليزية صحيحة لوحدها. وعشان نخفي الرسالة، الحروف بتترتب في بلوكات متساوية، فـ ZH ULGH DW QRRQ تنفع تتكتب ZHU LGH DWQ RRQ.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example 2 decrypts GZD KNK YDX MFW JXA with a shift of 5. The mapping starts with A mapping to F, five characters later: ABCDEFGHIJKLMNOPQRSTUVWXYZ maps to FGHIJKLMNOPQRSTUVWXYZABCDE. Working backwards, the first letter G is mapped to by B, and the decrypted message is BUY FIF TYS HAR ESA, which without spaces is BUYFIFTYSHARESA. An extra character was added at the end to make the groups of three come out even.</p>\n  </div>\n  <div class=\"ar\">المثال التاني بيفك GZD KNK YDX MFW JXA بإزاحة ٥. والخريطة بتبدأ من A إلى F، أي بعدها خمس حروف: A إلى Z بتبقى F إلى E. وبالشغل بالعكس، أول حرف G اتحوّل من B، والرسالة المفكوكة BUY FIF TYS HAR ESA، ومن غير مسافات BUYFIFTYSHARESA. وحرف زيادة اتضاف في الآخر عشان مجموعات التلاتة تطلع متساوية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Example</th></tr>\n    <tr><td>Shift 3</td><td class=\"mono\">We ride at noon → ZH ULGH DW QRRQ</td></tr>\n    <tr><td>Blocks of 3</td><td class=\"mono\">ZHU LGH DWQ RRQ</td></tr>\n    <tr><td>Shift 5</td><td class=\"mono\">GZD KNK YDX MFW JXA → BUY FIF TYS HAR ESA</td></tr>\n    <tr><td>Single letter clue</td><td class=\"mono\">must be A or I</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "wrap",
     "title": "اللفة واسطوانة الشفرة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Wrap-around and the cipher disc <span class=\"g\">اللفة واسطوانة الشفرة</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.3</span>\n  <span class=\"lead\">من ١٤٠٠.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In both ciphers above the extra part of the alphabet wraps around to the beginning. Because of this, a handy version of the shift cipher is a cipher disc, such as the Alberti cipher disk from the 1400s, where the inner wheel could be turned to change the cipher shift. The same approach is used for secret decoder rings. Try it Now 1 asks you to decrypt BNW MVX WNH with a shift of 9, where A maps to J.</p>\n  </div>\n  <div class=\"ar\">في الشفرتين اللي فوق الجزء الزايد من الأبجدية بيلف على البداية. وعشان كده فيه نسخة عملية من شفرة الإزاحة وهي اسطوانة الشفرة، زي اسطوانة ألبرتي من القرن الخمستاشر، وكانت العجلة الداخلية بتتدوّر لتغيير الإزاحة. ونفس الفكرة مستخدمة في خواتم فك الشفرة. وتمرين Try it Now 1 بيطلب فك BNW MVX WNH بإزاحة ٩، حيث A بتبقى J.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Wrap-around</td><td class=\"mono\">the end of the alphabet returns to the beginning</td></tr>\n    <tr><td>Cipher disc</td><td class=\"mono\">Alberti disk, 1400s, inner wheel turns to change the shift</td></tr>\n    <tr><td>Also used in</td><td class=\"mono\">secret decoder rings</td></tr>\n    <tr><td>Try it Now 1</td><td class=\"mono\">BNW MVX WNH, shift 9, A maps to J</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "security",
     "title": "أمن التشفير",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Encryption security <span class=\"g\">أمن التشفير</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.4</span>\n  <span class=\"lead\">السر في المفتاح مش في الطريقة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The security of a cryptographic method is very important to the person relying on their message being kept secret. The security depends on two factors: the security of the method being used, and the security of the encryption key used. In the case of a shift cipher, the method is \"a shift cipher is used\" and the encryption key is the specific amount of shift used.</p>\n  </div>\n  <div class=\"ar\">أمن طريقة التشفير مهم جدًا للشخص اللي معتمد على إن رسالته تفضل سرية. والأمن بيعتمد على عاملين: أمن الطريقة المستخدمة، وأمن مفتاح التشفير المستخدم. وفي حالة شفرة الإزاحة، الطريقة هي «بيستخدم شفرة إزاحة» والمفتاح هو مقدار الإزاحة بالظبط.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Suppose an army is using a shift cipher and one of their officers is captured by the enemy: it is likely the method and encryption key could become compromised. It is relatively hard to change encryption methods, but relatively easy to change encryption keys. During World War II the Germans&#39; Enigma encryption machines were captured, but having details on the encryption method only slightly helped the Allies, since the encryption keys were still unknown and hard to discover. Ultimately, the security of a message cannot rely on the method being kept secret; it needs to rely on the key being kept secret. The security of any encryption method should depend only on the encryption key being difficult to discover, and it is not safe to rely on the encryption method, the algorithm, being kept secret.</p>\n  </div>\n  <div class=\"ar\">لو فرضنا إن جيش بيستخدم شفرة إزاحة واتقبض على واحد من ضباطه، فالأرجح إن الطريقة والمفتاح يقعوا في الإيد الغلط. وتغيير طرق التشفير صعب نسبيًا، لكن تغيير المفاتيح سهل نسبيًا. وفي الحرب العالمية التانية، ماكينات إنيجما الألمانية اتقبض عليها، لكن معرفة تفاصيل الطريقة ساعدت الحلفاء شوية بس، لأن المفاتيح كانت لسه مجهولة وصعب اكتشافها. وفي الآخر، أمن الرسالة ماينفعش يعتمد على سرية الطريقة، لازم يعتمد على سرية المفتاح. وأمن أي طريقة تشفير لازم يعتمد بس على صعوبة اكتشاف المفتاح، ومش آمن تعتمد على سرية الطريقة أو الخوارزمية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Factor 1</td><td class=\"mono\">the security of the method</td></tr>\n    <tr><td class=\"mono\">Factor 2</td><td class=\"mono\">the security of the key</td></tr>\n    <tr><td class=\"mono\">Shift cipher</td><td class=\"mono\">method = a shift cipher; key = the amount of shift</td></tr>\n    <tr><td class=\"mono\">Easy to change</td><td class=\"mono\">the key</td></tr>\n    <tr><td class=\"mono\">Hard to change</td><td class=\"mono\">the method</td></tr>\n    <tr><td class=\"mono\">Enigma</td><td class=\"mono\">machine captured, keys still unknown</td></tr>\n    <tr><td class=\"mono\">Rule</td><td class=\"mono\">security depends on the key alone</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "caesarbreak",
     "title": "كسر شفرة قيصر",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Breaking the Caesar cipher <span class=\"g\">كسر شفرة قيصر</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.5</span>\n  <span class=\"lead\">٢٥ احتمال بس.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example 3: suppose you intercept a message and you know the sender is using a Caesar cipher but do not know the shift. The message begins EQZP. Since there are only 25 possible shifts, we would only have to try 25 possibilities to see which one produces results that make sense. While that would be tedious, one person could easily do this by hand in a few minutes, and a modern computer could try all possibilities in under a second. In this case a shift of 12, with A mapping to M, decrypts EQZP to SEND. Because of this ease of trying all possible encryption keys, the Caesar cipher is not a very secure encryption method.</p>\n  </div>\n  <div class=\"ar\">المثال التالت: لو اعترضت رسالة وعرفت إن المرسل بيستخدم شفرة قيصر لكن مش عارف الإزاحة، والرسالة بتبدأ بـ EQZP. وبما إن فيه ٢٥ إزاحة محتملة بس، هنحتاج نجرّب ٢٥ احتمال عشان نشوف أنهي واحد بيدّي نتيجة ليها معنى. ورغم إن ده ممل، شخص واحد يقدر يعمله بإيده في دقايق، وكمبيوتر حديث يجرّب كل الاحتمالات في أقل من ثانية. وهنا إزاحة ١٢، حيث A بتبقى M، بتفك EQZP لـ SEND. وبسبب سهولة تجربة كل المفاتيح، شفرة قيصر مش طريقة تشفير آمنة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A brute force attack is a method for breaking encryption by trying all possible encryption keys. To make a brute force attack harder, we could make a more complex substitution cipher by using something other than a shift of the alphabet: by choosing a random mapping we get a more secure cipher, with the trade-off that the encryption key is harder to describe, since the key would now be the entire mapping rather than just the shift amount.</p>\n  </div>\n  <div class=\"ar\">الهجوم بالقوة الغاشمة brute force attack طريقة لكسر التشفير بتجربة كل المفاتيح المحتملة. وعشان نصعّب الهجوم ده، نقدر نعمل شفرة إبدال أعقد باستخدام حاجة غير إزاحة الأبجدية: باختيار خريطة عشوائية بناخد شفرة أأمن، لكن المقابل إن المفتاح أصعب في الوصف، لأن المفتاح بقى الخريطة كلها مش مقدار الإزاحة بس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>Ciphertext</td><td class=\"mono\">EQZP</td></tr>\n    <tr><td>Possible shifts</td><td class=\"mono\">25</td></tr>\n    <tr><td>Correct shift</td><td class=\"mono\">12, A maps to M</td></tr>\n    <tr><td>Plaintext</td><td class=\"mono\">SEND</td></tr>\n    <tr><td>Brute force</td><td class=\"mono\">try every possible key</td></tr>\n    <tr><td>Verdict</td><td class=\"mono\">Caesar is not secure</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "random",
     "title": "خريطة عشوائية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Random mapping <span class=\"g\">خريطة عشوائية</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.6</span>\n  <span class=\"lead\">ملايين المفاتيح.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example 4 uses a substitution mapping over letters and digits: ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 maps to 2BQF5WRTD8IJ6GHLCOSUVK3A0X9YZN1G4ME7. Using the mapping, the message \"March 12 0300\" encrypts to 62SQT ZN Y1YY. Try it Now 2 asks you to decrypt C2SVX2VP with the same mapping.</p>\n  </div>\n  <div class=\"ar\">المثال الرابع بيستخدم خريطة إبدال على الحروف والأرقام: A إلى Z و 0 إلى 9 بتبقى 2BQF5WRTD8IJ6GHLCOSUVK3A0X9YZN1G4ME7. وبالخريطة دي، الرسالة March 12 0300 بتتشفّر لـ 62SQT ZN Y1YY. وتمرين Try it Now 2 بيطلب فك C2SVX2VP بنفس الخريطة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>While there were only 25 possible shift cipher keys, 35 if we had included numbers, there are about 10 to the power 26 possible substitution ciphers, much more than a trillion trillions. It would be essentially impossible, even with supercomputers, to try every possible combination, and having a huge number of possible encryption keys is one important part of key security. Unfortunately this cipher is still not secure, because of a technique called frequency analysis, discovered by the Arab mathematician Al-Kindi in the 9th century.</p>\n  </div>\n  <div class=\"ar\">رغم إن مفاتيح شفرة الإزاحة كانت ٢٥ بس، أو ٣٥ لو ضمّينا الأرقام، فيه حوالي عشرة أس سبعة شفرة إبدال محتملة، أكتر بكتير من تريليون تريليون. ويكون شبه مستحيل، حتى بالكمبيوترات العظمى، تجربة كل التوليفات، ووجود عدد ضخم من المفاتيح جزء مهم من أمن المفتاح. لكن الشفرة دي لسه غير آمنة، بسبب تقنية اسمها تحليل التكرار، اكتشفها عالم الرياضيات العربي الكندي في القرن التاسع.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Mapping</td><td class=\"mono\">letters and digits to a random alphabet</td></tr>\n    <tr><td>March 12 0300</td><td class=\"mono\">62SQT ZN Y1YY</td></tr>\n    <tr><td>Shift keys</td><td class=\"mono\">25, or 35 with digits</td></tr>\n    <tr><td>Substitution keys</td><td class=\"mono\">about 10^26</td></tr>\n    <tr><td>Still broken by</td><td class=\"mono\">frequency analysis, Al-Kindi, 9th century</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "frequency",
     "title": "تحليل التكرار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Frequency analysis <span class=\"g\">تحليل التكرار</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.7</span>\n  <span class=\"lead\">الحروف ليها معدلات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>English and other languages have certain letters that show up more often in writing than others, and the letter E shows up the most frequently in English. Example 5 gives the frequency of characters in some encrypted text and asks what can be deduced. Because of the high frequency of the letter S in the encrypted text, it is very likely that the substitution maps E to S. Since W is the second most frequent character, it is likely that T or A maps to W. Because C, A, D and J show up rarely in the encrypted text, it is likely they are mapped to from J, Q, X and Z.</p>\n  </div>\n  <div class=\"ar\">الإنجليزية وغيرها من اللغات فيها حروف بتظهر أكتر من غيرها في الكتابة، وحرف E هو الأكتر تكرارًا في الإنجليزية. والمثال الخامس بيدي تكرار الحروف في نص مشفّر ويسأل إيه اللي ينفع نستنتجه. وبسبب التكرار العالي لحرف S في النص المشفّر، الأرجح إن الإبدال بيحوّل E إلى S. وبما إن W تاني أكتر حرف تكرارًا، فالأرجح إن T أو A بيتحوّل لـ W. وبما إن C و A و D و J بيظهروا قليلًا، فالأرجح إنهم بيتحوّلوا من J و Q و X و Z.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>In addition to individual letters, certain pairs of letters show up more frequently, such as the pair \"th\". By analysing how often different letters and letter pairs show up in an encrypted message, the substitution mapping used can be deduced.</p>\n  </div>\n  <div class=\"ar\">وبالإضافة للحروف المفردة، فيه أزواج حروف بتظهر أكتر، زي الزوج th. وبتحليل تكرار الحروف وأزواج الحروف في الرسالة المشفّرة، ينفع نستنتج خريطة الإبدال المستخدمة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>Most frequent in English</td><td class=\"mono\">E</td></tr>\n    <tr><td>Second</td><td class=\"mono\">T or A</td></tr>\n    <tr><td>Rare letters</td><td class=\"mono\">J, Q, X, Z</td></tr>\n    <tr><td>Pairs</td><td class=\"mono\">such as th</td></tr>\n    <tr><td>Deduces</td><td class=\"mono\">the whole substitution mapping</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "transposition",
     "title": "شفرة النقل",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Transposition ciphers <span class=\"g\">شفرة النقل</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.8</span>\n  <span class=\"lead\">ترتيب الحروف بيتغير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A transposition cipher is one in which the order of characters is changed to obscure the message. An early version was the Scytale, in which paper was wrapped around a stick and the message was written: once unwrapped the message would be unreadable until it was wrapped around a same-sized stick again. One modern transposition cipher is done by writing the message in rows, then forming the encrypted message from the text in the columns.</p>\n  </div>\n  <div class=\"ar\">شفرة النقل transposition cipher هي اللي بيتغير فيها ترتيب الحروف عشان تخفي الرسالة. ونسخة قديمة منها هي السكيتال، وكان الورق بيتلف على عصاية والرسالة بتتكتب، ولما يتفك الورق تبقى الرسالة غير مقروءة لحد ما تتلف تاني على عصاية بنفس الحجم. والنسخة الحديثة بتتعمل بكتابة الرسالة في صفوف، وبعدها تكوين الرسالة المشفّرة من أعمدة النص.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example 6 encrypts \"Meet at First and Pine at midnight\" using rows 8 characters long. The message is written in rows of 8 characters, and nonsense characters are added at the end to complete the last row: MEETATFI, RSTAND, NEATMIDN, IGHTPXNR. Recording the columns gives MRNI ESEG ETAH TATT ANMP TDIX FPDN IINR, and the spaces would be removed or repositioned to hide the size of table used, since that is the encryption key.</p>\n  </div>\n  <div class=\"ar\">المثال السادس بيشفّر Meet at First and Pine at midnight بصفوف طولها ٨ حروف. الرسالة بتتكتب في صفوف ٨ حروف، وبتتضاف حروف مالها معنى في الآخر عشان الصف الأخير يكتمل: MEETATFI و RSTAND و NEATMIDN و IGHTPXNR. وتسجيل الأعمدة بيدّي MRNI ESEG ETAH TATT ANMP TDIX FPDN IINR، والمسافات بتتشال أو بتتغير عشان تخفي حجم الجدول المستخدم، لأنه هو مفتاح التشفير.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example 7 decrypts CEE IAl MNL NOG LTR VMH NW with a table with rows of 5 characters. Since there are 20 characters and each row has 5, there will be 4 rows, and the first four letters CEEI go down the first column: CALLM, EINTH, EMORN, INGVW. Reading across gives CALL ME IN THE MORNING VW, where VW is likely nonsense characters used to fill out the message.</p>\n  </div>\n  <div class=\"ar\">المثال السابع بيفك CEE IAl MNL NOG LTR VMH NW بجدول صفوفه ٥ حروف. وبما إن فيه ٢٠ حرف وكل صف ٥، يبقى ٤ صفوف، وأول أربع حروف CEEI بتتنزل في العمود الأول: CALLM و EINTH و EMORN و INGVW. والقراءة بالعرض بتدّي CALL ME IN THE MORNING VW، والـ VW غالبًا حروف مالها معنى اتضافت لتكملة الرسالة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Example</th></tr>\n    <tr><td>Scytale</td><td class=\"mono\">paper on a stick</td></tr>\n    <tr><td>Rows of 8</td><td class=\"mono\">MEETATFI / RSTAND / NEATMIDN / IGHTPXNR</td></tr>\n    <tr><td>Encrypted</td><td class=\"mono\">MRNI ESEG ETAH TATT ANMP TDIX FPDN IINR</td></tr>\n    <tr><td>Rows of 5</td><td class=\"mono\">CALLM / EINTH / EMORN / INGVW</td></tr>\n    <tr><td>Plaintext</td><td class=\"mono\">CALL ME IN THE MORNING VW</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "keyword",
     "title": "النقل بكلمة مفتاح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Keyword transposition <span class=\"g\">النقل بكلمة مفتاح</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.9</span>\n  <span class=\"lead\">ترتيب الأعمدة من الكلمة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>More complex versions of the rows-and-column based transposition cipher can be created by specifying an order in which the columns should be recorded, and this adds complexity that makes a brute-force attack harder. To make the encryption key easier to remember, a word could be used: if the key word was MONEY it would specify that rows should have 5 characters each, and the order of the letters in the alphabet would dictate the order to read the columns. Since E, the 4th letter in the word, is the earliest letter in the alphabet from the word MONEY, the 4th column is used first, followed by the 1st column (M), the 3rd column (N), the 2nd column (O) and the 5th column (Y).</p>\n  </div>\n  <div class=\"ar\">فيه نسخ أعقد من شفرة النقل بالصفوف والأعمدة بتتحدد فيها ترتيب الأعمدة، وده بيضيف تعقيد بيصعّب الهجوم بالقوة الغاشمة. وعشان المفتاح يبقى أسهل في التذكر، ينفع تستخدم كلمة: لو الكلمة المفتاح MONEY، فهي بتحدد إن الصفوف ٥ حروف، وترتيب الحروف في الأبجدية بيحدد ترتيب قراءة الأعمدة. وبما إن E، رابع حرف في الكلمة، هو الأبكر في الأبجدية من كلمة MONEY، فالعمود الرابع بيتستخدم الأول، وبعده الأول (M)، والتالت (N)، والتاني (O)، والخامس (Y).</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Example 8 encrypts BUY SOME MILK AND EGGS with the key word MONEY. The message is written in rows of 5 characters: BUYSO, MEMIL, KANDE, GGSPK. Recording the columns in order 4 1 3 2 5 gives SIDP BMKG YMNS UEAG OLEK, and as before the spaces would be removed or repositioned to conceal evidence of the encryption key. Example 9 decrypts RHA VTN USR EDE AIE RIK ATS OQR with the key word PRIZED: the word tells us to use rows with 6 characters, D comes first in the alphabet so we start with the 6th column, then E so the 5th column, and the word gives the column order 453621. Reading across the rows gives AIRSTRIKEONHEADQUARTERSV.</p>\n  </div>\n  <div class=\"ar\">المثال التامن بيشفّر BUY SOME MILK AND EGGS بكلمة المفتاح MONEY. الرسالة بتتكتب في صفوف ٥ حروف: BUYSO و MEMIL و KANDE و GGSPK. وتسجيل الأعمدة بترتيب ٤ ١ ٣ ٢ ٥ بيدّي SIDP BMKG YMNS UEAG OLEK، وزي قبل كده المسافات بتتشال أو بتتغير عشان تخفي المفتاح. والمثال التاسع بيفك RHA VTN USR EDE AIE RIK ATS OQR بكلمة المفتاح PRIZED: الكلمة بتقول نستخدم صفوف ٦ حروف، والـ D أول حرف في الأبجدية فنبدأ بالعمود السادس، وبعده E فالعمود الخامس، والكلمة بتدّي ترتيب الأعمدة ٤٥٣٦٢١. والقراءة بالعرض بتدّي AIRSTRIKEONHEADQUARTERSV.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Example</th></tr>\n    <tr><td>MONEY</td><td class=\"mono\">5 columns, order 4 1 3 2 5</td></tr>\n    <tr><td>Encrypted</td><td class=\"mono\">SIDP BMKG YMNS UEAG OLEK</td></tr>\n    <tr><td>PRIZED</td><td class=\"mono\">6 columns, order 4 5 3 6 2 1</td></tr>\n    <tr><td>Decrypted</td><td class=\"mono\">AIRSTRIKEONHEADQUARTERSV</td></tr>\n    <tr><td>Try it Now 3</td><td class=\"mono\">Fortify the embassy with keyword HELP</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "freqtrans",
     "title": "النقل والتكرار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Transposition and frequency <span class=\"g\">النقل والتكرار</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.10</span>\n  <span class=\"lead\">الحروف زي ما هي.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Since the transposition cipher does not change the frequency of individual letters, it is still susceptible to frequency analysis, though the transposition does eliminate information from letter pairs.</p>\n  </div>\n  <div class=\"ar\">بما إن شفرة النقل مابتغيّرش تكرار الحروف المفردة، فهي لسه عرضة لتحليل التكرار، رغم إن النقل بيشيل معلومات أزواج الحروف.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Effect</th></tr>\n    <tr><td>Letter frequency</td><td class=\"mono\">unchanged</td></tr>\n    <tr><td>Still open to</td><td class=\"mono\">frequency analysis</td></tr>\n    <tr><td>But</td><td class=\"mono\">letter-pair information is eliminated</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "symmetric",
     "title": "المفتاح المشترك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Shared symmetric keys <span class=\"g\">المفتاح المشترك</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.11</span>\n  <span class=\"lead\">الاتنين لازم يتفقوا.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Both the substitution and transposition methods discussed so far are shared symmetric-key methods, meaning that both sender and receiver would have to have agreed upon the same secret encryption key before any messages could be sent. All of the methods so far have been susceptible to frequency analysis, since each letter is always mapped to the same encrypted character. More advanced methods get around this weakness: for example, the Enigma machines used in World War II had wheels that rotated, each wheel being a substitution cipher, but the rotation would cause the substitution used to shift after each character.</p>\n  </div>\n  <div class=\"ar\">طرق الإبدال والنقل اللي اتكلمنا عنها كلها طرق مفتاح متماثل مشترك، يعني المرسل والمستقبل لازم يتفقوا على نفس المفتاح السري قبل إرسال أي رسالة. وكل الطرق لحد دلوقتي كانت عرضة لتحليل التكرار، لأن كل حرف بيتحوّل دايمًا لنفس الحرف المشفّر. والطرق الأحدث بتتغلب على الضعف ده: ماكينات إنيجما في الحرب العالمية التانية كان فيها عجلات بتتدوّر، كل عجلة شفرة إبدال، لكن الدوران بيخلّي الإبدال يتغيّر بعد كل حرف.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Type</td><td class=\"mono\">shared symmetric key</td></tr>\n    <tr><td class=\"mono\">Means</td><td class=\"mono\">both sides agreed on the same secret key</td></tr>\n    <tr><td class=\"mono\">Weakness</td><td class=\"mono\">each letter always maps to the same character</td></tr>\n    <tr><td class=\"mono\">Fix</td><td class=\"mono\">rotating wheels, as in Enigma</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Cryptography · Lecture 10 · 10.12</span>\n  <span class=\"lead\">الشفرة والمفتاح.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Cryptography obscures a message in two steps, encryption and decryption. Substitution replaces letters, and the Caesar cipher is a shift, easy to break by brute force over 25 shifts. A random mapping gives about 10 to the 26 keys and is still broken by frequency analysis, which Al-Kindi described in the 9th century. Transposition changes the order of characters with rows and columns, optionally ordered by a key word such as MONEY or PRIZED, and it keeps letter frequencies so it is still open to frequency analysis. All of these are shared symmetric-key methods, where the security must rest on the key, not on the method.</p>\n  </div>\n  <div class=\"ar\">التشفير بيخفي الرسالة بخطوتين، تشفير وفك. والإبدال بيبدّل الحروف، وشفرة قيصر إزاحة، وسهل كسرها بالقوة الغاشمة على ٢٥ إزاحة. والخريطة العشوائية بتدّي حوالي عشرة أس سبعة مفتاح، ولسه بتتكسر بتحليل التكرار اللي وصفه الكندي في القرن التاسع. والنقل بيغيّر ترتيب الحروف بصفوف وأعمدة، وممكن ترتيبها بكلمة مفتاح زي MONEY أو PRIZED، وبيحافظ على تكرار الحروف فهو لسه عرضة لتحليل التكرار. وكل دي طرق مفتاح متماثل مشترك، وأمنها لازم يقوم على المفتاح مش على الطريقة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Two steps</td><td class=\"mono\">encryption, decryption</td></tr>\n    <tr><td class=\"mono\">Caesar</td><td class=\"mono\">shift, 25 keys, brute force</td></tr>\n    <tr><td class=\"mono\">Random mapping</td><td class=\"mono\">10^26 keys, broken by frequency analysis</td></tr>\n    <tr><td class=\"mono\">Al-Kindi</td><td class=\"mono\">frequency analysis, 9th century</td></tr>\n    <tr><td class=\"mono\">Transposition</td><td class=\"mono\">rows and columns, keyword order</td></tr>\n    <tr><td class=\"mono\">Rule</td><td class=\"mono\">security rests on the key</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Cryptography is split into:",
     "qAr": "التشفير بيتقسم لـ:",
     "opts": [
      "encryption and decryption",
      "hashing and salting",
      "signing and verifying",
      "backup and restore"
     ],
     "optsAr": [
      "التشفير وفك التشفير",
      "التجزئة والتمليح",
      "التوقيع والتحقق",
      "النسخ والاسترجاع"
     ],
     "a": 0,
     "why": "Obscure, then recover.",
     "whyAr": "إخفاء، وبعدها استرجاع.",
     "sec": "crypto"
    },
    {
     "type": "mc",
     "q": "A substitution cipher replaces:",
     "qAr": "شفرة الإبدال بتستبدل:",
     "opts": [
      "each letter with a different letter following a mapping",
      "the order of characters",
      "the whole word",
      "the spaces"
     ],
     "optsAr": [
      "كل حرف بحرف تاني حسب خريطة",
      "ترتيب الحروف",
      "الكلمة كلها",
      "المسافات"
     ],
     "a": 0,
     "why": "Following an established mapping.",
     "whyAr": "حسب خريطة محددة.",
     "sec": "substitution"
    },
    {
     "type": "mc",
     "q": "The Caesar cipher is also called:",
     "qAr": "شفرة قيصر بتتسمى كمان:",
     "opts": [
      "a shift cipher",
      "a transposition cipher",
      "a block cipher",
      "a hash"
     ],
     "optsAr": [
      "شفرة إزاحة",
      "شفرة نقل",
      "شفرة بلوكات",
      "دالة تجزئة"
     ],
     "a": 0,
     "why": "Each letter moves a fixed number of positions.",
     "whyAr": "كل حرف بيتحرك عدد ثابت من المواضع.",
     "sec": "substitution"
    },
    {
     "type": "mc",
     "q": "With a shift of 3, the letter A maps to:",
     "qAr": "بإزاحة ٣، الحرف A بيتحوّل لـ:",
     "opts": [
      "C",
      "D",
      "E",
      "B"
     ],
     "optsAr": [
      "C",
      "D",
      "E",
      "B"
     ],
     "a": 1,
     "why": "Three positions later is D.",
     "whyAr": "تلات مواضع بعده هو D.",
     "sec": "substitution"
    },
    {
     "type": "mc",
     "q": "With a shift of 3, 'We ride at noon' encrypts to:",
     "qAr": "بإزاحة ٣، We ride at noon بتتشفّر لـ:",
     "opts": [
      "ZH ULGH DW QRRQ",
      "YK VIHI EX RSSR",
      "XF TKGK CV PQQP",
      "ZHULGHDWQRRQ"
     ],
     "optsAr": [
      "ZH ULGH DW QRRQ",
      "YK VIHI EX RSSR",
      "XF TKGK CV PQQP",
      "ZHULGHDWQRRQ"
     ],
     "a": 0,
     "why": "W becomes Z, and so on.",
     "whyAr": "الـ W بتبقى Z وهكذا.",
     "sec": "substitution"
    },
    {
     "type": "mc",
     "q": "A single letter in an encrypted message must be an encrypted:",
     "qAr": "الحرف الواحد في الرسالة المشفّرة لازم يكون:",
     "opts": [
      "A or I",
      "E or O",
      "T or N",
      "S or R"
     ],
     "optsAr": [
      "A أو I",
      "E أو O",
      "T أو N",
      "S أو R"
     ],
     "a": 0,
     "why": "They are the only single-letter English words.",
     "whyAr": "هما الكلمات الإنجليزية الوحيدة من حرف واحد.",
     "sec": "substitution"
    },
    {
     "type": "mc",
     "q": "A cipher disc such as the Alberti disk lets you:",
     "qAr": "اسطوانة الشفرة زي اسطوانة ألبرتي بتخليك:",
     "opts": [
      "turn the inner wheel to change the shift",
      "change the alphabet",
      "print the message",
      "store the key"
     ],
     "optsAr": [
      "تدوّر العجلة الداخلية لتغيير الإزاحة",
      "تغيّر الأبجدية",
      "تطبع الرسالة",
      "تخزّن المفتاح"
     ],
     "a": 0,
     "why": "The Alberti disk is from the 1400s.",
     "whyAr": "اسطوانة ألبرتي من القرن الخمستاشر.",
     "sec": "wrap"
    },
    {
     "type": "mc",
     "q": "Encryption security depends on:",
     "qAr": "أمن التشفير بيعتمد على:",
     "opts": [
      "the method and the key",
      "the key only",
      "the method only",
      "the message length"
     ],
     "optsAr": [
      "الطريقة والمفتاح",
      "المفتاح بس",
      "الطريقة بس",
      "طول الرسالة"
     ],
     "a": 0,
     "why": "Two factors are named.",
     "whyAr": "عاملين مذكورين.",
     "sec": "security"
    },
    {
     "type": "mc",
     "q": "The security of a message should rely on:",
     "qAr": "أمن الرسالة لازم يعتمد على:",
     "opts": [
      "the key being kept secret",
      "the method being kept secret",
      "the alphabet",
      "the message length"
     ],
     "optsAr": [
      "سرية المفتاح",
      "سرية الطريقة",
      "الأبجدية",
      "طول الرسالة"
     ],
     "a": 0,
     "why": "Not on the algorithm being secret.",
     "whyAr": "مش على سرية الخوارزمية.",
     "sec": "security"
    },
    {
     "type": "mc",
     "q": "The Enigma machines were captured, but the Allies were helped only slightly because:",
     "qAr": "ماكينات إنيجما اتقبض عليها، لكن الحلفاء استفادوا شوية بس لأن:",
     "opts": [
      "the keys were still unknown",
      "the machine was broken",
      "the messages were empty",
      "the alphabet was different"
     ],
     "optsAr": [
      "المفاتيح كانت لسه مجهولة",
      "الماكينة كانت عطلانة",
      "الرسايل كانت فاضية",
      "الأبجدية كانت مختلفة"
     ],
     "a": 0,
     "why": "Keys were hard to discover.",
     "whyAr": "المفاتيح كانت صعب اكتشافها.",
     "sec": "security"
    },
    {
     "type": "mc",
     "q": "A brute force attack tries:",
     "qAr": "الهجوم بالقوة الغاشمة بيجرّب:",
     "opts": [
      "every possible key",
      "one guess",
      "the most common key",
      "no keys"
     ],
     "optsAr": [
      "كل مفتاح محتمل",
      "تخمين واحد",
      "أشهر مفتاح",
      "بدون مفاتيح"
     ],
     "a": 0,
     "why": "All possible encryption keys.",
     "whyAr": "كل مفاتيح التشفير المحتملة.",
     "sec": "caesarbreak"
    },
    {
     "type": "mc",
     "q": "How many possible shifts does a Caesar cipher over letters have?",
     "qAr": "شفرة قيصر على الحروف ليها كام إزاحة محتملة؟",
     "opts": [
      "24",
      "25",
      "26",
      "35"
     ],
     "optsAr": [
      "٢٤",
      "٢٥",
      "٢٦",
      "٣٥"
     ],
     "a": 1,
     "why": "25, or 35 including digits.",
     "whyAr": "٢٥، أو ٣٥ مع الأرقام.",
     "sec": "caesarbreak"
    },
    {
     "type": "mc",
     "q": "EQZP decrypted with a shift of 12 gives:",
     "qAr": "‏EQZP بإزاحة ١٢ بتدّي:",
     "opts": [
      "SEND",
      "READ",
      "TEST",
      "MAIL"
     ],
     "optsAr": [
      "SEND",
      "READ",
      "TEST",
      "MAIL"
     ],
     "a": 0,
     "why": "A maps to M in that shift.",
     "whyAr": "الـ A بتبقى M في الإزاحة دي.",
     "sec": "caesarbreak"
    },
    {
     "type": "mc",
     "q": "A random substitution mapping over letters and digits gives about:",
     "qAr": "الخريطة العشوائية على الحروف والأرقام بتدّي حوالي:",
     "opts": [
      "25 keys",
      "100 keys",
      "10^26 keys",
      "10^2 keys"
     ],
     "optsAr": [
      "٢٥ مفتاح",
      "١٠٠ مفتاح",
      "١٠ أس ٢٦ مفتاح",
      "١٠ أس ٢ مفتاح"
     ],
     "a": 2,
     "why": "Much more than a trillion trillions.",
     "whyAr": "أكتر بكتير من تريليون تريليون.",
     "sec": "random"
    },
    {
     "type": "mc",
     "q": "Frequency analysis was discovered by:",
     "qAr": "تحليل التكرار اكتشفه:",
     "opts": [
      "Al-Kindi in the 9th century",
      "Alberti in the 1400s",
      "Caesar",
      "Enigma"
     ],
     "optsAr": [
      "الكندي في القرن التاسع",
      "ألبرتي في القرن الخمستاشر",
      "قيصر",
      "إنيجما"
     ],
     "a": 0,
     "why": "An Arab mathematician.",
     "whyAr": "عالم رياضيات عربي.",
     "sec": "random"
    },
    {
     "type": "mc",
     "q": "In English the most frequent letter is:",
     "qAr": "في الإنجليزية أكتر حرف تكرارًا هو:",
     "opts": [
      "E",
      "T",
      "A",
      "S"
     ],
     "optsAr": [
      "E",
      "T",
      "A",
      "S"
     ],
     "a": 0,
     "why": "E shows up the most.",
     "whyAr": "الـ E بيظهر أكتر.",
     "sec": "frequency"
    },
    {
     "type": "mc",
     "q": "If S is the most frequent character in the ciphertext, it likely maps from:",
     "qAr": "لو S أكتر حرف تكرارًا في النص المشفّر، فالأرجح إنه بيتحوّل من:",
     "opts": [
      "E",
      "A",
      "T",
      "Z"
     ],
     "optsAr": [
      "E",
      "A",
      "T",
      "Z"
     ],
     "a": 0,
     "why": "Because E is the most frequent in English.",
     "whyAr": "لأن E الأكتر تكرارًا في الإنجليزية.",
     "sec": "frequency"
    },
    {
     "type": "mc",
     "q": "A transposition cipher changes:",
     "qAr": "شفرة النقل بتغيّر:",
     "opts": [
      "the order of characters",
      "each letter for another",
      "the alphabet",
      "the key"
     ],
     "optsAr": [
      "ترتيب الحروف",
      "كل حرف بآخر",
      "الأبجدية",
      "المفتاح"
     ],
     "a": 0,
     "why": "The order is changed to obscure the message.",
     "whyAr": "الترتيب بيتغير لإخفاء الرسالة.",
     "sec": "transposition"
    },
    {
     "type": "mc",
     "q": "The Scytale is an early:",
     "qAr": "السكيتال نسخة قديمة من:",
     "opts": [
      "transposition cipher",
      "substitution cipher",
      "hash function",
      "cipher disc"
     ],
     "optsAr": [
      "شفرة النقل",
      "شفرة الإبدال",
      "دالة تجزئة",
      "اسطوانة شفرة"
     ],
     "a": 0,
     "why": "Paper wrapped around a stick.",
     "whyAr": "ورق ملفوف على عصاية.",
     "sec": "transposition"
    },
    {
     "type": "mc",
     "q": "In a rows-and-columns transposition, the encryption key is:",
     "qAr": "في النقل بالصفوف والأعمدة، مفتاح التشفير هو:",
     "opts": [
      "the size of the table and the column order",
      "the alphabet",
      "the message length",
      "the number of letters"
     ],
     "optsAr": [
      "حجم الجدول وترتيب الأعمدة",
      "الأبجدية",
      "طول الرسالة",
      "عدد الحروف"
     ],
     "a": 0,
     "why": "Spaces are moved to hide the table size.",
     "whyAr": "المسافات بتتغير لإخفاء حجم الجدول.",
     "sec": "transposition"
    },
    {
     "type": "mc",
     "q": "With the key word MONEY, the column order used is:",
     "qAr": "بكلمة المفتاح MONEY، ترتيب الأعمدة هو:",
     "opts": [
      "4 1 3 2 5",
      "1 2 3 4 5",
      "5 4 3 2 1",
      "2 4 1 5 3"
     ],
     "optsAr": [
      "٤ ١ ٣ ٢ ٥",
      "١ ٢ ٣ ٤ ٥",
      "٥ ٤ ٣ ٢ ١",
      "٢ ٤ ١ ٥ ٣"
     ],
     "a": 0,
     "why": "Alphabetical order of the letters in the word.",
     "whyAr": "الترتيب الأبجدي لحروف الكلمة.",
     "sec": "keyword"
    },
    {
     "type": "mc",
     "q": "With the key word PRIZED, the message is written in rows of:",
     "qAr": "بكلمة المفتاح PRIZED، الرسالة بتتكتب في صفوف من:",
     "opts": [
      "5 characters",
      "6 characters",
      "7 characters",
      "8 characters"
     ],
     "optsAr": [
      "٥ حروف",
      "٦ حروف",
      "٧ حروف",
      "٨ حروف"
     ],
     "a": 1,
     "why": "The word has 6 letters.",
     "whyAr": "الكلمة فيها ٦ حروف.",
     "sec": "keyword"
    },
    {
     "type": "mc",
     "q": "A transposition cipher is still open to frequency analysis because:",
     "qAr": "شفرة النقل لسه عرضة لتحليل التكرار لأن:",
     "opts": [
      "it does not change the frequency of individual letters",
      "it changes every letter",
      "it uses a key word",
      "it removes spaces"
     ],
     "optsAr": [
      "مابتغيّرش تكرار الحروف المفردة",
      "بتغيّر كل حرف",
      "بتستخدم كلمة مفتاح",
      "بتشيل المسافات"
     ],
     "a": 0,
     "why": "But it eliminates letter-pair information.",
     "whyAr": "لكنها بتشيل معلومات أزواج الحروف.",
     "sec": "freqtrans"
    },
    {
     "type": "mc",
     "q": "Shared symmetric-key methods mean:",
     "qAr": "طرق المفتاح المتماثل المشترك معناها:",
     "opts": [
      "sender and receiver agreed on the same secret key",
      "the key is public",
      "no key is used",
      "the key changes daily"
     ],
     "optsAr": [
      "المرسل والمستقبل اتفقوا على نفس المفتاح السري",
      "المفتاح عام",
      "مفيش مفتاح",
      "المفتاح بيتغير يوميًا"
     ],
     "a": 0,
     "why": "Before any messages are sent.",
     "whyAr": "قبل إرسال أي رسالة.",
     "sec": "symmetric"
    },
    {
     "type": "mc",
     "q": "Enigma avoided simple frequency analysis because:",
     "qAr": "إنيجما تفادت تحليل التكرار البسيط لأن:",
     "opts": [
      "rotating wheels shifted the substitution after each character",
      "it used no key",
      "it used a longer alphabet",
      "it changed the language"
     ],
     "optsAr": [
      "العجلات الدوّارة كانت بتغيّر الإبدال بعد كل حرف",
      "ماكانش ليها مفتاح",
      "استخدمت أبجدية أطول",
      "غيّرت اللغة"
     ],
     "a": 0,
     "why": "Each wheel was a substitution cipher.",
     "whyAr": "كل عجلة كانت شفرة إبدال.",
     "sec": "symmetric"
    }
   ]
  },
  {
   "n": 11,
   "id": "l11",
   "title": "أخلاقيات الذكاء الاصطناعي",
   "en": "AI Ethics",
   "kicker": "AI Ethics · Lecture 11",
   "h1": "أخلاقيات الذكاء الاصطناعي: الأنواع والعناصر السبعة",
   "sub": "الذكاء الاصطناعي وتطبيقاته، وأنواع الأنظمة، وتعريف الأخلاقيات وأهميتها، والعناصر السبعة: الخصوصية والمساءلة والمسؤولية والسلامة والإنصاف والشفافية واحترام القيم.",
   "sections": [
    {
     "id": "what",
     "title": "الذكاء الاصطناعي إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What AI is <span class=\"g\">الذكاء الاصطناعي إيه</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.1</span>\n  <span class=\"lead\">تكنولوجيا بتحل زي الإنسان.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Artificial intelligence is a type of technology that can solve problems in a way that humans can. AI in action looks to mimic human intelligence, since it can recognize photographs, write poems and make data-driven forecasts.</p>\n  </div>\n  <div class=\"ar\">الذكاء الاصطناعي نوع من التكنولوجيا يقدر يحل مشاكل بالطريقة اللي بيحلها الإنسان. والذكاء الاصطناعي في العمل بيحاول يحاكي الذكاء البشري، لأنه يقدر يتعرف على الصور ويكتب شعر ويعمل توقعات مبنية على البيانات.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture lists eight applications: a Google helper, GPS best road, the Gmail junk filter, a social media advisor, robotic chat, deaf people talking applications, Google voice translation, and AI diagnosis.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتذكر تمانية تطبيقات: مساعد جوجل، وأفضل طريق في الـ GPS، وفلتر الجنك في جيميل، ومستشار السوشيال ميديا، والدردشة الروبوتية، وتطبيقات نطق الصم، وترجمة الصوت في جوجل، والتشخيص بالذكاء الاصطناعي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Application</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">Google helper</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">GPS best road</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">Gmail junk filter</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">social media advisor</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">robotic chat</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">deaf people talking applications</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">Google voice translation</td></tr>\n    <tr><td class=\"mono\">8</td><td class=\"mono\">AI diagnosis</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "types",
     "title": "أنواع الأنظمة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Types of AI systems <span class=\"g\">أنواع أنظمة الذكاء الاصطناعي</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.2</span>\n  <span class=\"lead\">خمس أعمدة وأربع قدرات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The slide compares five systems across four capabilities. The systems are expert systems, analytical AI, human-inspired AI, humanized AI, and human beings. The capabilities are cognitive intelligence, emotional intelligence, social intelligence, and artistic creativity.</p>\n  </div>\n  <div class=\"ar\">السلايد بتقارن خمس أنظمة على أربع قدرات. والأنظمة هي الأنظمة الخبيرة، والذكاء الاصطناعي التحليلي، والمستوحى من الإنسان، والمؤنسن، والبشر. والقدرات هي الذكاء المعرفي، والذكاء العاطفي، والذكاء الاجتماعي، والإبداع الفني.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>System</th><th>Example</th><th>Capabilities</th></tr>\n    <tr><td>Expert systems</td><td class=\"mono\">Diagnosis applications based on rules</td><td class=\"mono\">cognitive only</td></tr>\n    <tr><td>Analytical AI</td><td class=\"mono\">Intelligent maps</td><td class=\"mono\">cognitive</td></tr>\n    <tr><td>Human-inspired AI</td><td class=\"mono\">Business robots</td><td class=\"mono\">cognitive and emotional</td></tr>\n    <tr><td>Humanized AI</td><td class=\"mono\">House robots</td><td class=\"mono\">cognitive, emotional and social</td></tr>\n    <tr><td>Human beings</td><td class=\"mono\">Kids</td><td class=\"mono\">all four, including artistic creativity</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Read the table as a ladder: cognitive intelligence is the base and every system has it, emotional intelligence starts with human-inspired AI, social intelligence starts with humanized AI, and artistic creativity belongs only to human beings.</p>\n  </div>\n  <div class=\"ar\">اقرأ الجدول كسلّم: الذكاء المعرفي هو الأساس وكل الأنظمة عنده، والذكاء العاطفي يبدأ من المستوحى من الإنسان، والاجتماعي يبدأ من المؤنسن، والإبداع الفني للبشر بس.</div>\n</div>"
    },
    {
     "id": "ethics",
     "title": "أخلاقيات الذكاء الاصطناعي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>What AI ethics is <span class=\"g\">أخلاقيات الذكاء الاصطناعي إيه</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.3</span>\n  <span class=\"lead\">اعتبارات معنوية واجتماعية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI ethics refers to the moral and social considerations that surround the creation and application of artificial intelligence systems. AI ethics is important because it ensures that AI systems are developed and used in a responsible and ethical manner. It helps prevent potential harms, such as bias, discrimination, privacy violations, and loss of human control over AI systems.</p>\n  </div>\n  <div class=\"ar\">أخلاقيات الذكاء الاصطناعي بتشير للاعتبارات المعنوية والاجتماعية اللي بتحيط بإنشاء وتطبيق أنظمة الذكاء الاصطناعي. وهي مهمة لأنها بتضمن إن الأنظمة دي تتطوّر وتُستخدم بشكل مسؤول وأخلاقي. وبتساعد في منع أضرار محتملة زي التحيّز، والتمييز، وانتهاك الخصوصية، وفقدان السيطرة البشرية على أنظمة الذكاء الاصطناعي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Definition</td><td class=\"mono\">moral and social considerations around creating and applying AI</td></tr>\n    <tr><td class=\"mono\">Importance</td><td class=\"mono\">responsible and ethical development and use</td></tr>\n    <tr><td class=\"mono\">Harm 1</td><td class=\"mono\">bias</td></tr>\n    <tr><td class=\"mono\">Harm 2</td><td class=\"mono\">discrimination</td></tr>\n    <tr><td class=\"mono\">Harm 3</td><td class=\"mono\">privacy violations</td></tr>\n    <tr><td class=\"mono\">Harm 4</td><td class=\"mono\">loss of human control</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "elements",
     "title": "العناصر السبعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>The seven elements <span class=\"g\">العناصر السبعة</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.4</span>\n  <span class=\"lead\">سبعة مبادئ.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI ethics has seven elements: privacy, accountability, responsibility, safety, fairness, transparency, and respect for human values.</p>\n  </div>\n  <div class=\"ar\">أخلاقيات الذكاء الاصطناعي ليها سبعة عناصر: الخصوصية، والمساءلة، والمسؤولية، والسلامة، والإنصاف، والشفافية، واحترام القيم الإنسانية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Element</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">Privacy</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">Accountability</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">Responsibility</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">Safety</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">Fairness</td></tr>\n    <tr><td class=\"mono\">6</td><td class=\"mono\">Transparency</td></tr>\n    <tr><td class=\"mono\">7</td><td class=\"mono\">Respect for human values</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The exam asks these seven in order, and the next seven sections explain each one.</p>\n  </div>\n  <div class=\"ar\">الامتحان بيسأل عن السبعة بالترتيب، والسبع أقسام اللي بعدها بتشرح كل واحد.</div>\n</div>"
    },
    {
     "id": "privacy",
     "title": "الخصوصية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Privacy <span class=\"g\">الخصوصية</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.5</span>\n  <span class=\"lead\">الاستغلال وتقليل البيانات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Privacy is essential in AI to ensure that AI systems are not used to manipulate individuals or discriminate against them based on their personal data. For example, facial recognition technology should be used responsibly and with the consent of individuals.</p>\n  </div>\n  <div class=\"ar\">الخصوصية أساسية في الذكاء الاصطناعي عشان نتأكد إن الأنظمة مابتستخدمش للتلاعب بالأفراد أو التمييز ضدهم بناءً على بياناتهم الشخصية. مثلًا، تكنولوجيا التعرف على الوجوه لازم تُستخدم بمسؤولية وبموافقة الأفراد.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Data exploitation: consumer products ranging from smart home appliances to connected automobiles and mobile apps are routinely designed to collect data. Consumers frequently experience an information imbalance in terms of the types and amounts of data generated, handled and shared by their devices, networks and platforms. As we incorporate an increasing number of smart and networked gadgets into our homes, workplaces, public spaces and even our bodies, educating the public about data exploitation becomes a more critical ethical issue.</p>\n  </div>\n  <div class=\"ar\">استغلال البيانات: منتجات المستهلك من الأجهزة المنزلية الذكية للعربيات المتصلة وتطبيقات الموبايل بتتصمم بشكل روتيني لجمع البيانات. والمستهلكين كتير بيتعرضوا لاختلال في المعلومات في أنواع وكميات البيانات اللي بتتولد وتتعالج وتتشارك من أجهزتهم وشبكاتهم ومنصاتهم. وكل ما ندخّل أجهزة ذكية ومتصلة أكتر في بيوتنا وأماكن شغلنا والأماكن العامة وحتى أجسامنا، تعليم الجمهور عن استغلال البيانات بيبقى قضية أخلاقية أهم.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Data minimisation: in terms of privacy and data protection, data minimisation entails only using the data necessary for a specified purpose. This principle has three dimensions: sufficiency, where data should be sufficient for the purpose; relevance, where data should have a justifiable link to the purpose; and necessity.</p>\n  </div>\n  <div class=\"ar\">تقليل البيانات: في الخصوصية وحماية البيانات، تقليل البيانات معناه استخدام البيانات الضرورية لغرض محدد بس. والمبدأ ده ليه تلات أبعاد: الكفاية، والبيانات لازم تكون كافية للغرض؛ والصلة، ولازم يكون ليها ارتباط مبرر بالغرض؛ والضرورة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Privacy</td><td class=\"mono\">no manipulation or discrimination through personal data</td></tr>\n    <tr><td>Example</td><td class=\"mono\">facial recognition with consent</td></tr>\n    <tr><td>Data exploitation</td><td class=\"mono\">products designed to collect data, information imbalance</td></tr>\n    <tr><td>Data minimisation</td><td class=\"mono\">only the data necessary for a specified purpose</td></tr>\n    <tr><td>Three dimensions</td><td class=\"mono\">sufficiency, relevance, necessity</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "accountability",
     "title": "المساءلة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Accountability <span class=\"g\">المساءلة</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.6</span>\n  <span class=\"lead\">قنوات مساءلة وقواعد.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>As AI systems become more independent, it is critical to build channels for accountability. Clear norms and laws should be in place to make AI developers and users responsible for AI systems&#39; actions and decisions. Organizations and persons in charge of developing and deploying AI systems must be held accountable for any harm produced by those systems. This includes accepting responsibility for correcting biases, errors and unexpected effects.</p>\n  </div>\n  <div class=\"ar\">مع ما أنظمة الذكاء الاصطناعي بتبقى أكتر استقلالًا، بقى حاسم إننا نبني قنوات للمساءلة. ولازم تكون فيه قواعد وقوانين واضحة تخلّي مطوّري ومستخدمي الذكاء الاصطناعي مسؤولين عن أفعال وقرارات الأنظمة. والمنظمات والأشخاص المسؤولين عن تطوير ونشر الأنظمة لازم يتساءلوا عن أي ضرر تنتجه الأنظمة دي، وده يشمل تحمّل مسؤولية تصحيح التحيّزات والأخطاء والآثار غير المتوقعة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Why</td><td class=\"mono\">AI systems become more independent</td></tr>\n    <tr><td>Needs</td><td class=\"mono\">clear norms and laws</td></tr>\n    <tr><td>Who is responsible</td><td class=\"mono\">developers and users</td></tr>\n    <tr><td>Also</td><td class=\"mono\">organizations deploying AI, for any harm</td></tr>\n    <tr><td>Includes</td><td class=\"mono\">correcting biases, errors, unexpected effects</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "responsibility",
     "title": "المسؤولية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Responsibility <span class=\"g\">المسؤولية</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.7</span>\n  <span class=\"lead\">القرار للإنسان.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Humans are responsible for decisions affected by artificial intelligence. Human decisions should be well-informed and not pushed into vital realms that affect persons. Humans must continuously make judgments that involve taking human lives, when using AI for criminal purposes.</p>\n  </div>\n  <div class=\"ar\">البشر مسؤولين عن القرارات اللي بيتأثر فيها الذكاء الاصطناعي. والقرارات البشرية لازم تكون مبنية على معرفة كافية وماتتدفعش لمجالات حيوية بتأثر على الأشخاص. والبشر لازم يستمروا في إصدار الأحكام اللي بتشمل أخذ أرواح بشرية، عند استخدام الذكاء الاصطناعي لأغراض جنائية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Who decides</td><td class=\"mono\">humans</td></tr>\n    <tr><td>Decisions must be</td><td class=\"mono\">well-informed</td></tr>\n    <tr><td>Not pushed into</td><td class=\"mono\">vital realms that affect persons</td></tr>\n    <tr><td>Still human</td><td class=\"mono\">judgments involving human lives</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "safety",
     "title": "السلامة والأمن",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>Safety and security <span class=\"g\">السلامة والأمن</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.8</span>\n  <span class=\"lead\">منع الضرر في كل مرحلة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This ethical principle focuses on preventing harm, which is defined as negative effects on human well-being, including psychological, social and environmental components of health. The safety hazards associated with an AI project are determined by a variety of factors, including the algorithms and machine learning techniques used in the planned applications, the source of the data, how the objectives are defined, and the issue domain being addressed.</p>\n  </div>\n  <div class=\"ar\">المبدأ الأخلاقي ده بيركز على منع الضرر، وهو معرّف إنه آثار سلبية على رفاهية الإنسان، بما فيها المكونات النفسية والاجتماعية والبيئية للصحة. ومخاطر السلامة المرتبطة بمشروع ذكاء اصطناعي بتتحدد بعوامل متنوعة: الخوارزميات وتقنيات التعلم الآلي المستخدمة، ومصدر البيانات، وإزاي الأهداف معرّفة، ومجال المشكلة.</div>\n</div>\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Regardless of these characteristics, it is regarded as best practice to include safety considerations such as accuracy, reliability, security and robustness at every stage of the AI project&#39;s life cycle. This should include rigorous testing, validation, verification and continuous system safety monitoring, and self-assessments for AI safety should be performed.</p>\n  </div>\n  <div class=\"ar\">وبغض النظر عن الخصائص دي، بيعتبر من أفضل الممارسات إننا نضمّن اعتبارات السلامة زي الدقة والاعتمادية والأمن والمتانة في كل مرحلة من دورة حياة المشروع. وده لازم يشمل اختبار صارم، والتحقق، والتأكيد، ومراقبة مستمرة لسلامة النظام، ولازم تتعمل تقييمات ذاتية لسلامة الذكاء الاصطناعي.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Harm</td><td class=\"mono\">negative effects on human well-being</td></tr>\n    <tr><td>Components</td><td class=\"mono\">psychological, social, environmental</td></tr>\n    <tr><td>Hazards depend on</td><td class=\"mono\">algorithms, data source, objectives, domain</td></tr>\n    <tr><td>Best practice</td><td class=\"mono\">accuracy, reliability, security, robustness at every stage</td></tr>\n    <tr><td>Plus</td><td class=\"mono\">testing, validation, verification, monitoring, self-assessment</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "fairness",
     "title": "الإنصاف",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Fairness <span class=\"g\">الإنصاف</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.9</span>\n  <span class=\"lead\">من غير تحيّز.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI systems should be built to treat everyone equally and without bias. This entails ensuring that the algorithms and data used to train AI models do not prejudice or favour one group of people over another.</p>\n  </div>\n  <div class=\"ar\">أنظمة الذكاء الاصطناعي لازم تتبني بحيث تعامل الكل بالتساوي ومن غير تحيّز. وده يعني ضمان إن الخوارزميات والبيانات المستخدمة في تدريب النماذج مابتحيّزش ولا تفضّل مجموعة على التانية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Rule</td><td class=\"mono\">treat everyone equally</td></tr>\n    <tr><td>Means</td><td class=\"mono\">no bias in algorithms</td></tr>\n    <tr><td>And</td><td class=\"mono\">no bias in the training data</td></tr>\n    <tr><td>Neither</td><td class=\"mono\">prejudice nor favour a group</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "transparency",
     "title": "الشفافية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Transparency <span class=\"g\">الشفافية</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.10</span>\n  <span class=\"lead\">يفهم ويعرف ليه.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Artificial intelligence systems should be clear and explainable. Users should be able to comprehend how the system operates and the reasons behind its decisions. Transparency covers how AI is used, its code, how it manages data, the evidence supporting its usage, any constraints, applicable regulations, and who is responsible for AI systems, AI investments and any implications.</p>\n  </div>\n  <div class=\"ar\">أنظمة الذكاء الاصطناعي لازم تكون واضحة وقابلة للتفسير. والمستخدمين لازم يقدروا يفهموا النظام بيشتغل إزاي وأسباب قراراته. والشفافية بتغطي إزاي الذكاء الاصطناعي بيتستخدم، والكود بتاعه، وإزاي بيدير البيانات، والأدلة اللي بتدعم استخدامه، وأي قيود، واللوائح المطبقة، ومين المسؤول عن أنظمة الذكاء الاصطناعي والاستثمارات فيه وأي تبعات.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Clear</td><td class=\"mono\">users comprehend how it works</td></tr>\n    <tr><td>Explainable</td><td class=\"mono\">reasons behind decisions</td></tr>\n    <tr><td>Covers 1</td><td class=\"mono\">how AI is used, its code, data management</td></tr>\n    <tr><td>Covers 2</td><td class=\"mono\">evidence, constraints, regulations</td></tr>\n    <tr><td>Covers 3</td><td class=\"mono\">who is responsible, investments, implications</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "values",
     "title": "احترام القيم الإنسانية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>Respect for human values <span class=\"g\">احترام القيم الإنسانية</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.11</span>\n  <span class=\"lead\">القانون والحقوق والديمقراطية.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The seventh element is respect for the rule of law, human rights, and democratic values including fairness and privacy.</p>\n  </div>\n  <div class=\"ar\">العنصر السابع هو احترام سيادة القانون، وحقوق الإنسان، والقيم الديمقراطية بما فيها الإنصاف والخصوصية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Rule of law</td><td class=\"mono\">the law comes first</td></tr>\n    <tr><td>Human rights</td><td class=\"mono\">protected</td></tr>\n    <tr><td>Democratic values</td><td class=\"mono\">fairness and privacy</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">AI Ethics · Lecture 11 · 11.12</span>\n  <span class=\"lead\">السبعة في جدول.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>AI ethics is the moral and social considerations around creating and applying AI, and it matters because it prevents bias, discrimination, privacy violations and loss of human control. The seven elements are privacy, accountability, responsibility, safety, fairness, transparency and respect for human values. Privacy adds data exploitation and data minimisation with its three dimensions; accountability puts responsibility on developers, users and organizations; responsibility keeps decisions human; safety names accuracy, reliability, security and robustness; fairness is equal treatment without bias; transparency is a clear and explainable system; and the seventh is the rule of law, human rights and democratic values.</p>\n  </div>\n  <div class=\"ar\">أخلاقيات الذكاء الاصطناعي هي الاعتبارات المعنوية والاجتماعية حوالين إنشاء وتطبيق الذكاء الاصطناعي، وبتهم لأنها بتمنع التحيّز والتمييز وانتهاك الخصوصية وفقدان السيطرة البشرية. والعناصر السبعة هي الخصوصية، والمساءلة، والمسؤولية، والسلامة، والإنصاف، والشفافية، واحترام القيم الإنسانية. والخصوصية بتضيف استغلال البيانات وتقليلها بأبعاده التلاتة؛ والمساءلة بتحمّل المطورين والمستخدمين والمنظمات؛ والمسؤولية بتخلّي القرار للإنسان؛ والسلامة بتذكر الدقة والاعتمادية والأمن والمتانة؛ والإنصاف معاملة متساوية من غير تحيّز؛ والشفافية نظام واضح وقابل للتفسير؛ والسابع سيادة القانون وحقوق الإنسان والقيم الديمقراطية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Definition</td><td class=\"mono\">moral and social considerations of AI</td></tr>\n    <tr><td class=\"mono\">Prevents</td><td class=\"mono\">bias, discrimination, privacy loss, loss of control</td></tr>\n    <tr><td class=\"mono\">Seven elements</td><td class=\"mono\">privacy, accountability, responsibility, safety, fairness, transparency, values</td></tr>\n    <tr><td class=\"mono\">Data minimisation</td><td class=\"mono\">sufficiency, relevance, necessity</td></tr>\n    <tr><td class=\"mono\">Safety best practice</td><td class=\"mono\">accuracy, reliability, security, robustness</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "Artificial intelligence is a technology that can:",
     "qAr": "الذكاء الاصطناعي تكنولوجيا تقدر:",
     "opts": [
      "solve problems in a way that humans can",
      "only store data",
      "only print",
      "only count"
     ],
     "optsAr": [
      "تحل مشاكل بالطريقة اللي بيحلها الإنسان",
      "تخزن بيانات بس",
      "تطبع بس",
      "تعد بس"
     ],
     "a": 0,
     "why": "It mimics human intelligence.",
     "whyAr": "بيحاكي الذكاء البشري.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "Which is an AI application in the lecture?",
     "qAr": "أنهي واحد تطبيق ذكاء اصطناعي في المحاضرة؟",
     "opts": [
      "Gmail junk filter",
      "a printer driver",
      "a keyboard",
      "a power supply"
     ],
     "optsAr": [
      "فلتر الجنك في جيميل",
      "درايفر طابعة",
      "كيبورد",
      "مصدر طاقة"
     ],
     "a": 0,
     "why": "One of the eight applications.",
     "whyAr": "واحد من التمانية تطبيقات.",
     "sec": "what"
    },
    {
     "type": "mc",
     "q": "AI can do all of these EXCEPT the lecture's list of capabilities of human beings:",
     "qAr": "الذكاء الاصطناعي بيعمل كل دول ما عدا اللي المحاضرة بتحصره للبشر:",
     "opts": [
      "recognize photographs",
      "write poems",
      "make data-driven forecasts",
      "artistic creativity as humans have"
     ],
     "optsAr": [
      "التعرف على الصور",
      "كتابة الشعر",
      "توقعات مبنية على البيانات",
      "الإبداع الفني زي البشر"
     ],
     "a": 3,
     "why": "Artistic creativity is in the human beings column only.",
     "whyAr": "الإبداع الفني في عمود البشر بس.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "Expert systems are an example of AI that is based on:",
     "qAr": "الأنظمة الخبيرة مثال على ذكاء اصطناعي مبني على:",
     "opts": [
      "rules",
      "emotions",
      "social skills",
      "art"
     ],
     "optsAr": [
      "قواعد",
      "مشاعر",
      "مهارات اجتماعية",
      "فن"
     ],
     "a": 0,
     "why": "Diagnosis applications based on rules.",
     "whyAr": "تطبيقات تشخيص مبنية على قواعد.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "Humanized AI has which capabilities?",
     "qAr": "الذكاء الاصطناعي المؤنسن عنده أنهي قدرات؟",
     "opts": [
      "cognitive only",
      "cognitive and emotional",
      "cognitive, emotional and social",
      "all four"
     ],
     "optsAr": [
      "معرفي بس",
      "معرفي وعاطفي",
      "معرفي وعاطفي واجتماعي",
      "الأربعة كلهم"
     ],
     "a": 2,
     "why": "Social intelligence starts with humanized AI.",
     "whyAr": "الذكاء الاجتماعي يبدأ من المؤنسن.",
     "sec": "types"
    },
    {
     "type": "mc",
     "q": "AI ethics refers to:",
     "qAr": "أخلاقيات الذكاء الاصطناعي بتشير لـ:",
     "opts": [
      "the speed of AI",
      "the moral and social considerations around creating and applying AI",
      "the cost of AI",
      "the hardware of AI"
     ],
     "optsAr": [
      "سرعة الذكاء الاصطناعي",
      "الاعتبارات المعنوية والاجتماعية حوالين إنشاء وتطبيق الذكاء الاصطناعي",
      "تكلفة الذكاء الاصطناعي",
      "هاردوير الذكاء الاصطناعي"
     ],
     "a": 1,
     "why": "Moral and social considerations.",
     "whyAr": "اعتبارات معنوية واجتماعية.",
     "sec": "ethics"
    },
    {
     "type": "mc",
     "q": "AI ethics helps prevent all of these EXCEPT:",
     "qAr": "أخلاقيات الذكاء الاصطناعي بتمنع كل دول ما عدا:",
     "opts": [
      "bias",
      "discrimination",
      "privacy violations",
      "faster processing"
     ],
     "optsAr": [
      "التحيّز",
      "التمييز",
      "انتهاك الخصوصية",
      "معالجة أسرع"
     ],
     "a": 3,
     "why": "Speed is not a harm in the list.",
     "whyAr": "السرعة مش ضرر في القائمة.",
     "sec": "ethics"
    },
    {
     "type": "mc",
     "q": "How many elements does AI ethics have?",
     "qAr": "أخلاقيات الذكاء الاصطناعي ليها كام عنصر؟",
     "opts": [
      "five",
      "six",
      "seven",
      "eight"
     ],
     "optsAr": [
      "خمسة",
      "ستة",
      "سبعة",
      "تمانية"
     ],
     "a": 2,
     "why": "Seven elements are listed.",
     "whyAr": "سبعة عناصر مذكورين.",
     "sec": "elements"
    },
    {
     "type": "mc",
     "q": "Which is the FIRST element of AI ethics?",
     "qAr": "أنهي أول عنصر في أخلاقيات الذكاء الاصطناعي؟",
     "opts": [
      "privacy",
      "fairness",
      "transparency",
      "safety"
     ],
     "optsAr": [
      "الخصوصية",
      "الإنصاف",
      "الشفافية",
      "السلامة"
     ],
     "a": 0,
     "why": "Privacy comes first.",
     "whyAr": "الخصوصية الأول.",
     "sec": "elements"
    },
    {
     "type": "mc",
     "q": "Privacy in AI ensures systems are not used to:",
     "qAr": "الخصوصية في الذكاء الاصطناعي بتضمن إن الأنظمة مابتستخدمش لـ:",
     "opts": [
      "manipulate or discriminate using personal data",
      "process images",
      "translate speech",
      "filter spam"
     ],
     "optsAr": [
      "التلاعب أو التمييز بالبيانات الشخصية",
      "معالجة الصور",
      "ترجمة الكلام",
      "فلترة السبام"
     ],
     "a": 0,
     "why": "Based on personal data.",
     "whyAr": "بناءً على البيانات الشخصية.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Facial recognition should be used:",
     "qAr": "التعرف على الوجوه لازم يُستخدم:",
     "opts": [
      "freely",
      "responsibly and with consent",
      "only at night",
      "only in banks"
     ],
     "optsAr": [
      "بحرية",
      "بمسؤولية وبموافقة الأفراد",
      "بالليل بس",
      "في البنوك بس"
     ],
     "a": 1,
     "why": "Consent is the condition given.",
     "whyAr": "الموافقة هي الشرط المذكور.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Data exploitation refers to:",
     "qAr": "استغلال البيانات بيشير لـ:",
     "opts": [
      "products designed to collect data",
      "deleting data",
      "encrypting data",
      "backing up data"
     ],
     "optsAr": [
      "منتجات مصممة لجمع البيانات",
      "مسح البيانات",
      "تشفير البيانات",
      "النسخ الاحتياطي"
     ],
     "a": 0,
     "why": "From smart appliances to connected cars and apps.",
     "whyAr": "من الأجهزة الذكية للعربيات المتصلة والتطبيقات.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Data minimisation means:",
     "qAr": "تقليل البيانات معناه:",
     "opts": [
      "using only the data necessary for a specified purpose",
      "deleting all data",
      "collecting as much as possible",
      "sharing data widely"
     ],
     "optsAr": [
      "استخدام البيانات الضرورية لغرض محدد بس",
      "مسح كل البيانات",
      "جمع أكبر قدر ممكن",
      "مشاركة البيانات على نطاق واسع"
     ],
     "a": 0,
     "why": "Only what is necessary.",
     "whyAr": "الضروري بس.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "The three dimensions of data minimisation are:",
     "qAr": "الأبعاد التلاتة لتقليل البيانات هي:",
     "opts": [
      "sufficiency, relevance, necessity",
      "speed, size, cost",
      "privacy, safety, fairness",
      "collection, storage, deletion"
     ],
     "optsAr": [
      "الكفاية، والصلة، والضرورة",
      "السرعة، والحجم، والتكلفة",
      "الخصوصية، والسلامة، والإنصاف",
      "الجمع، والتخزين، والمسح"
     ],
     "a": 0,
     "why": "All three are named.",
     "whyAr": "التلاتة مذكورين.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Accountability is needed because AI systems:",
     "qAr": "المساءلة محتاجة لأن أنظمة الذكاء الاصطناعي:",
     "opts": [
      "become more independent",
      "are cheap",
      "are slow",
      "use no data"
     ],
     "optsAr": [
      "بتبقى أكتر استقلالًا",
      "رخيصة",
      "بطيئة",
      "مابتستخدمش بيانات"
     ],
     "a": 0,
     "why": "Channels for accountability must be built.",
     "whyAr": "لازم تتبني قنوات للمساءلة.",
     "sec": "accountability"
    },
    {
     "type": "mc",
     "q": "Who must be held accountable for harm produced by AI systems?",
     "qAr": "مين لازم يتساءل عن الضرر اللي تنتجه أنظمة الذكاء الاصطناعي؟",
     "opts": [
      "organizations and persons developing and deploying them",
      "nobody",
      "the users only",
      "the government only"
     ],
     "optsAr": [
      "المنظمات والأشخاص اللي بيطوروا وينشروا الأنظمة",
      "ولا حد",
      "المستخدمين بس",
      "الحكومة بس"
     ],
     "a": 0,
     "why": "Including correcting biases and errors.",
     "whyAr": "بما فيه تصحيح التحيّزات والأخطاء.",
     "sec": "accountability"
    },
    {
     "type": "mc",
     "q": "Responsibility in AI ethics means:",
     "qAr": "المسؤولية في أخلاقيات الذكاء الاصطناعي معناها:",
     "opts": [
      "humans are responsible for decisions affected by AI",
      "AI decides alone",
      "nobody decides",
      "the data decides"
     ],
     "optsAr": [
      "البشر مسؤولين عن القرارات اللي بيتأثر فيها الذكاء الاصطناعي",
      "الذكاء الاصطناعي بيقرر لوحده",
      "مفيش حد بيقرر",
      "البيانات هي اللي بتقرر"
     ],
     "a": 0,
     "why": "Human decisions must be well-informed.",
     "whyAr": "القرارات البشرية لازم تكون مبنية على معرفة.",
     "sec": "responsibility"
    },
    {
     "type": "mc",
     "q": "In safety, harm is defined as:",
     "qAr": "في السلامة، الضرر معرّف إنه:",
     "opts": [
      "negative effects on human well-being",
      "a slow system",
      "a high price",
      "a big dataset"
     ],
     "optsAr": [
      "آثار سلبية على رفاهية الإنسان",
      "نظام بطيء",
      "سعر عالي",
      "بيانات كبيرة"
     ],
     "a": 0,
     "why": "Psychological, social and environmental components.",
     "whyAr": "مكونات نفسية واجتماعية وبيئية.",
     "sec": "safety"
    },
    {
     "type": "mc",
     "q": "Best practice in AI safety includes which four qualities?",
     "qAr": "أفضل الممارسات في سلامة الذكاء الاصطناعي بتشمل أنهي أربع صفات؟",
     "opts": [
      "accuracy, reliability, security, robustness",
      "speed, price, size, colour",
      "privacy, fairness, bias, consent",
      "testing, training, buying, selling"
     ],
     "optsAr": [
      "الدقة، والاعتمادية، والأمن، والمتانة",
      "السرعة، والسعر، والحجم، واللون",
      "الخصوصية، والإنصاف، والتحيّز، والموافقة",
      "الاختبار، والتدريب، والشراء، والبيع"
     ],
     "a": 0,
     "why": "At every stage of the life cycle.",
     "whyAr": "في كل مرحلة من دورة الحياة.",
     "sec": "safety"
    },
    {
     "type": "mc",
     "q": "Fairness means the algorithms and training data do not:",
     "qAr": "الإنصاف معناه إن الخوارزميات وبيانات التدريب مابتـ:",
     "opts": [
      "prejudice or favour one group over another",
      "run fast",
      "use electricity",
      "store files"
     ],
     "optsAr": [
      "تحيّزش ولا تفضّل مجموعة على التانية",
      "تشتغل بسرعة",
      "تستخدم كهربا",
      "تخزن ملفات"
     ],
     "a": 0,
     "why": "Equal treatment without bias.",
     "whyAr": "معاملة متساوية من غير تحيّز.",
     "sec": "fairness"
    },
    {
     "type": "mc",
     "q": "Transparency requires that users can:",
     "qAr": "الشفافية بتطلب إن المستخدمين يقدروا:",
     "opts": [
      "comprehend how the system operates and why it decided",
      "change the code",
      "delete the data",
      "sell the system"
     ],
     "optsAr": [
      "يفهموا النظام بيشتغل إزاي وليه قرر كده",
      "يغيّروا الكود",
      "يمسحوا البيانات",
      "يبيعوا النظام"
     ],
     "a": 0,
     "why": "Clear and explainable.",
     "whyAr": "واضح وقابل للتفسير.",
     "sec": "transparency"
    },
    {
     "type": "mc",
     "q": "The seventh element of AI ethics is:",
     "qAr": "العنصر السابع في أخلاقيات الذكاء الاصطناعي هو:",
     "opts": [
      "respect for human values",
      "speed",
      "cost",
      "storage"
     ],
     "optsAr": [
      "احترام القيم الإنسانية",
      "السرعة",
      "التكلفة",
      "التخزين"
     ],
     "a": 0,
     "why": "Rule of law, human rights, democratic values.",
     "whyAr": "سيادة القانون، وحقوق الإنسان، والقيم الديمقراطية.",
     "sec": "values"
    }
   ]
  },
  {
   "n": 12,
   "id": "l12",
   "title": "أخلاقيات الطائرات بدون طيار",
   "en": "Ethics for Drones",
   "kicker": "Ethics for Drones · Lecture 12",
   "h1": "أخلاقيات الطائرات بدون طيار: الاستخدام والقرار الأخلاقي",
   "sub": "تعريف الدرون، والاستخدام الأخلاقي (اللوائح والخصوصية والسلامة والضوضاء)، والعيوب، وعملية القرار الأخلاقي من القضايا لأصحاب المصلحة للحلول والحل المختار، وتطبيق مدونة ACM.",
   "sections": [
    {
     "id": "drone",
     "title": "الدرون إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>What a drone is <span class=\"g\">الدرون إيه</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.1</span>\n  <span class=\"lead\">روبوت طاير.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A drone is a flying robot that can be remotely controlled or fly autonomously using software-controlled flight plans in its embedded systems, which work in conjunction with onboard sensors and a Global Positioning System. Unmanned aerial vehicles, UAVs, were most often associated with the military.</p>\n  </div>\n  <div class=\"ar\">الدرون روبوت طاير ينفع يتحكم فيه عن بعد أو يطير بشكل مستقل باستخدام خطط طيران محكومة بالبرمجيات في أنظمته المدمجة، وبتشتغل مع حساسات على المتن و نظام تحديد المواقع GPS. والمركبات الجوية بدون طيار UAVs كانت أكتر ارتباطًا بالجيش.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Drone</td><td class=\"mono\">a flying robot</td></tr>\n    <tr><td>Control</td><td class=\"mono\">remote or autonomous</td></tr>\n    <tr><td>Autonomy via</td><td class=\"mono\">software-controlled flight plans in embedded systems</td></tr>\n    <tr><td>With</td><td class=\"mono\">onboard sensors and GPS</td></tr>\n    <tr><td>UAV</td><td class=\"mono\">most often associated with the military</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "uses",
     "title": "الاستخدام الأخلاقي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>Ethical use <span class=\"g\">الاستخدام الأخلاقي</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.2</span>\n  <span class=\"lead\">أربع نقاط.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The ethical use of drones comes down to four points: regulations, privacy, safety and noise.</p>\n  </div>\n  <div class=\"ar\">الاستخدام الأخلاقي للدرون بيرجع لأربع نقاط: اللوائح، والخصوصية، والسلامة، والضوضاء.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Point</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">regulations</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">privacy</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">safety</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">noise</td></tr>\n    </table></div>\n</div>\n\n\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture takes each one in turn, and the exam asks which of the four a given rule belongs to.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتاخد كل واحدة بالترتيب، والامتحان بيسأل القاعدة دي تبع أنهي واحدة من الأربعة.</div>\n</div>"
    },
    {
     "id": "regulations",
     "title": "اللوائح",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>Regulations <span class=\"g\">اللوائح</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.3</span>\n  <span class=\"lead\">أربع متطلبات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Drone regulations include operational requirements, which means avoiding manned aircraft and registering each drone; pilot certification, which means becoming certified to fly drones; drone certification, which ensures compliance with safety regulations; and airspace authorization, which means obtaining the appropriate permissions to fly in certain zones.</p>\n  </div>\n  <div class=\"ar\">لوائح الدرون بتشمل المتطلبات التشغيلية، يعني تجنّب الطيارات المأهولة وتسجيل كل درون؛ وشهادة الطيار، يعني إنك تتعتمد للطيران بالدرون؛ وشهادة الدرون، وبتضمن الالتزام بلوائح السلامة؛ وتصريح المجال الجوي، يعني الحصول على التصاريح المناسبة للطيران في مناطق معينة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Requirement</th><th>What it means</th></tr>\n    <tr><td>Operational requirements</td><td class=\"mono\">avoid manned aircraft, register each drone</td></tr>\n    <tr><td>Pilot certification</td><td class=\"mono\">become certified to fly</td></tr>\n    <tr><td>Drone certification</td><td class=\"mono\">compliance with safety regulations</td></tr>\n    <tr><td>Airspace authorization</td><td class=\"mono\">permission to fly in certain zones</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "privacy",
     "title": "الخصوصية",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Privacy <span class=\"g\">الخصوصية</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.4</span>\n  <span class=\"lead\">كاميرا طايرة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Drones pose a significant danger to privacy as they can be loaded with surveillance technologies, allowing anyone to spy on others. Before flying drones, users should respect others&#39; privacy and be aware of applicable local, state and federal privacy regulations. Drones should be secured to prevent illegal access or interference, protecting data and privacy.</p>\n  </div>\n  <div class=\"ar\">الدرون بيمثل خطر كبير على الخصوصية لأنه ينفع يتحمّل بتقنيات مراقبة، وده بيسمح لأي حد يتجسّس على التانيين. وقبل الطيران، المستخدمين لازم يحترموا خصوصية الآخرين ويكونوا عارفين لوائح الخصوصية المحلية والولائية والفدرالية. والدرون لازم يتأمّن عشان يمنع الوصول غير القانوني أو التدخل، لحماية البيانات والخصوصية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Danger</td><td class=\"mono\">can carry surveillance technology</td></tr>\n    <tr><td>Effect</td><td class=\"mono\">anyone can spy on others</td></tr>\n    <tr><td>Before flying</td><td class=\"mono\">respect privacy and know the regulations</td></tr>\n    <tr><td>Secure the drone</td><td class=\"mono\">prevent illegal access or interference</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "safety",
     "title": "السلامة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>Safety <span class=\"g\">السلامة</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.5</span>\n  <span class=\"lead\">٤٠٠ قدم وفي النظر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The safety requirements are: setting safety requirements, enforcing action against errant users, registering the drone with the civil aviation authority, flying at or below 400 feet, keeping the drone within sight, avoiding restricted airspace, not flying near other aircraft or over groups of people, obtaining a Remote Pilot Certificate for commercial use, and following specific guidelines for drones weighing under 55 pounds.</p>\n  </div>\n  <div class=\"ar\">متطلبات السلامة: وضع متطلبات سلامة، وتنفيذ إجراءات ضد المستخدمين المخالفين، وتسجيل الدرون في هيئة الطيران المدني، والطيران على ارتفاع ٤٠٠ قدم أو أقل، وإبقاء الدرون في مجال النظر، وتجنّب المجال الجوي المحظور، وعدم الطيران قرب طيارات تانية أو فوق مجموعات من الناس، والحصول على شهادة طيار عن بعد للاستخدام التجاري، واتباع إرشادات خاصة للدرون اللي وزنها أقل من ٥٥ رطل.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Rule</th><th>Detail</th></tr>\n    <tr><td>Altitude</td><td class=\"mono\">at or below 400 feet</td></tr>\n    <tr><td>Visibility</td><td class=\"mono\">keep it within sight</td></tr>\n    <tr><td>Airspace</td><td class=\"mono\">avoid restricted airspace</td></tr>\n    <tr><td>Other aircraft</td><td class=\"mono\">do not fly near them</td></tr>\n    <tr><td>People</td><td class=\"mono\">do not fly over groups of people</td></tr>\n    <tr><td>Commercial use</td><td class=\"mono\">Remote Pilot Certificate</td></tr>\n    <tr><td>Weight</td><td class=\"mono\">under 55 pounds: specific guidelines</td></tr>\n    <tr><td>Registration</td><td class=\"mono\">with the civil aviation authority</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "noise",
     "title": "الضوضاء",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Noise <span class=\"g\">الضوضاء</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.6</span>\n  <span class=\"lead\">تمانين ديسيبل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Drones produce noise because their propellers spin at a high rate. On average a drone produces around 80 decibels of sound, bigger drones can be louder, and the noise is similar to a high-pitched buzzing, like that made by a swarm of bees.</p>\n  </div>\n  <div class=\"ar\">الدرون بيولّد ضوضاء لأن مراوحه بتلف بمعدل عالي. وفي المتوسط الدرون بيعمل حوالي ٨٠ ديسيبل، والدرونات الأكبر ممكن تكون أعلى، والضوضاء شبه طنين عالي النبرة، زي صوت سرب نحل.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>Average</td><td class=\"mono\">around 80 decibels</td></tr>\n    <tr><td>Bigger drones</td><td class=\"mono\">can be louder</td></tr>\n    <tr><td>Sounds like</td><td class=\"mono\">a high-pitched buzzing, like a swarm of bees</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "disadvantages",
     "title": "العيوب",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٧</span>\n  <h2>Disadvantages <span class=\"g\">العيوب</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.7</span>\n  <span class=\"lead\">حوادث وأرواح.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The disadvantages listed are accidents using drones, accidents with airplanes, and the fact that drones kill children and civilians.</p>\n  </div>\n  <div class=\"ar\">العيوب المذكورة هي الحوادث بالدرونات، والحوادث مع الطيارات، وإن الدرونات بتقتل أطفال ومدنيين.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>#</th><th>Disadvantage</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">accidents using drones</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">accidents with airplanes</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">kills children and civilians</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "decision",
     "title": "عملية القرار الأخلاقي",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٨</span>\n  <h2>The ethical decision-making process <span class=\"g\">عملية القرار الأخلاقي</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.8</span>\n  <span class=\"lead\">سبع خطوات.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture walks the legal and ethical implications of drone warfare through a decision-making process. Step 1 is the ethical issues: moral constraints and the ethics in the Just War Doctrine are at risk of being lost when the physical aspect of war is taken out, and no risk on the battlefield may impair the decisions of some.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتمشي على التبعات القانونية والأخلاقية لحرب الدرونات بعملية قرار. الخطوة الأولى هي القضايا الأخلاقية: القيود المعنوية وأخلاقيات عقيدة الحرب العادلة في خطر إنها تضيع لما الجانب الجسدي من الحرب يتشال، وغياب الخطر في ساحة المعركة ممكن يخلّي قرارات بعض الناس مش سليمة.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>What it is</th></tr>\n    <tr><td>Step 1</td><td class=\"mono\">ethical issues</td></tr>\n    <tr><td>Concern 1</td><td class=\"mono\">Just War Doctrine ethics at risk</td></tr>\n    <tr><td>Concern 2</td><td class=\"mono\">no physical risk may impair decisions</td></tr>\n    <tr><td>Steps 2-7</td><td class=\"mono\">stakeholders, solutions, chosen solution, greater good, my choice, philosophical system</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "stakeholders",
     "title": "أصحاب المصلحة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٩</span>\n  <h2>Stakeholders <span class=\"g\">أصحاب المصلحة</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.9</span>\n  <span class=\"lead\">كل الناس على الأرض.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Step 2 is the stakeholders: every person on earth is a stakeholder, because enemies and allies will eventually have this technology and capability, and all stakeholders would like to see that war stays fair and not unethical.</p>\n  </div>\n  <div class=\"ar\">الخطوة التانية أصحاب المصلحة: كل شخص على الأرض صاحب مصلحة، لأن الأعداء والحلفاء في النهاية هيكون عندهم التكنولوجيا والقدرة دي، وكل أصحاب المصلحة عايزين يشوفوا الحرب فاضلة ومش غير أخلاقية.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Who</td><td class=\"mono\">every person on earth</td></tr>\n    <tr><td>Why</td><td class=\"mono\">enemies and allies will have the technology</td></tr>\n    <tr><td>They want</td><td class=\"mono\">war to stay fair and not unethical</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "solutions",
     "title": "تلات حلول",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٠</span>\n  <h2>Three solutions <span class=\"g\">تلات حلول</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.10</span>\n  <span class=\"lead\">أفضل وأسوأ حالة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Step 3 is finding solutions, and the lecture gives three with a best case and a worst case each. Ending cyber warfare: best case, wars stay the same; worst case, no more advancements. Disregard ethics: best case, everyone makes good decisions; worst case, complete chaos. Adapt to changes: best case, a set of ethics are agreed upon as a standard; worst case, not everyone follows rules or standards.</p>\n  </div>\n  <div class=\"ar\">الخطوة التالتة إيجاد حلول، والمحاضرة بتدي تلاتة لكل واحد أفضل وأسوأ حالة. إنهاء الحرب الإلكترونية: أفضل حالة إن الحروب تفضل زي ما هي، وأسوأ حالة إن مفيش تقدم. تجاهل الأخلاق: أفضل حالة إن الكل ياخد قرارات كويسة، وأسوأ حالة فوضى كاملة. التكيّف مع التغييرات: أفضل حالة إن مجموعة أخلاقيات تتفق عليها كمعيار، وأسوأ حالة إن مش الكل يتبع القواعد.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Solution</th><th>Best case</th><th>Worst case</th></tr>\n    <tr><td>End cyber warfare</td><td class=\"mono\">wars stay the same</td><td class=\"mono\">no more advancements</td></tr>\n    <tr><td>Disregard ethics</td><td class=\"mono\">everyone makes good decisions</td><td class=\"mono\">complete chaos</td></tr>\n    <tr><td>Adapt to changes</td><td class=\"mono\">ethics agreed as a standard</td><td class=\"mono\">not everyone follows</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "chosen",
     "title": "الحل المختار",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١١</span>\n  <h2>The chosen solution <span class=\"g\">الحل المختار</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.11</span>\n  <span class=\"lead\">نتكيّف، والنفع الأكبر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The chosen solution is to adapt to the way war is fought: rethink the Just War Doctrine to include advancements in technology, follow a uniform set of ethics that most can agree on, treat everyone fairly, and accept the fact that there will be outliers and extremists. The lecture calls this the most natural solution, because humans change and adapt to their surroundings and must do the same when technology changes their environment. Steps 5 and 6 are the greater good and my choice: it provides a solution that pleases the majority, and it would be the author&#39;s choice based on the necessity for ethical balance. Step 7 is the philosophical system: it follows a Utilitarianism style system providing the best solution for the greatest number of people.</p>\n  </div>\n  <div class=\"ar\">الحل المختار هو التكيّف مع طريقة الحرب: إعادة التفكير في عقيدة الحرب العادلة عشان تشمل تقدم التكنولوجيا، واتباع مجموعة أخلاقيات موحدة أغلب الناس تتفق عليها، ومعاملة الكل بعدل، وقبول حقيقة إن فيه شواذ ومتطرفين. والمحاضرة بتسميه الحل الأكثر طبيعية، لأن البشر بيتغيروا ويتكيفوا مع محيطهم ولازم يعملوا كده لما التكنولوجيا تغيّر بيئتهم. والخطوتين الخامسة والسادسة هما النفع الأكبر واختياري: حل يرضي الأغلبية، ويكون اختيار صاحب المحاضرة لضرورة التوازن الأخلاقي. والخطوة السابعة هي النظام الفلسفي: نظام على نمط النفعية بيوفّر أفضل حل لأكبر عدد من الناس.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td>Chosen</td><td class=\"mono\">adapt to the way war is fought</td></tr>\n    <tr><td>Rethink</td><td class=\"mono\">the Just War Doctrine to include technology</td></tr>\n    <tr><td>Follow</td><td class=\"mono\">a uniform set of ethics most agree on</td></tr>\n    <tr><td>Accept</td><td class=\"mono\">outliers and extremists</td></tr>\n    <tr><td>Step 5</td><td class=\"mono\">the greater good</td></tr>\n    <tr><td>Step 6</td><td class=\"mono\">my choice</td></tr>\n    <tr><td>Step 7</td><td class=\"mono\">Utilitarianism</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "acm",
     "title": "تطبيق مدونة ACM",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٢</span>\n  <h2>The ACM code applied <span class=\"g\">تطبيق مدونة ACM</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.12</span>\n  <span class=\"lead\">أربع نقاط من المدونة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The lecture maps the solution onto the ACM code. Moral imperatives: avoid harm to others, which takes out the risk of having allies on the frontline. Professional responsibilities: know and respect existing laws, which allows a calmer environment for the end user and makes wrong decisions based on stress or time less likely. Organizational leadership imperatives: build systems that enhance quality of working life, and drones make working life easier and safer while accomplishing the mission. Compliance with the code: uphold and promote the principles of the code, and do not tolerate lack of ethics in war.</p>\n  </div>\n  <div class=\"ar\">المحاضرة بتربط الحل بمدونة الـ ACM. الواجبات المعنوية: تجنّب إيذاء الآخرين، وده بيشيل خطر وجود حلفاء في خط المواجهة. والمسؤوليات المهنية: اعرف واحترم القوانين القائمة، وده بيسمح ببيئة أهدأ للمستخدم النهائي ويقلل القرارات الغلط بسبب الضغط أو الوقت. ومتطلبات القيادة التنظيمية: ابنِ أنظمة تحسّن جودة الحياة العملية، والدرونات بتخلّي الشغل أسهل وأأمن مع إنجاز المهمة. والالتزام بالمدونة: ادعم وانشر مبادئ المدونة، وماتتسامحش مع غياب الأخلاق في الحرب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>ACM section</th><th>How it applies</th></tr>\n    <tr><td>Moral imperatives</td><td class=\"mono\">avoid harm to others: no allies at risk</td></tr>\n    <tr><td>Professional responsibilities</td><td class=\"mono\">know and respect existing laws: calmer decisions</td></tr>\n    <tr><td>Organizational leadership</td><td class=\"mono\">build systems that enhance quality of working life</td></tr>\n    <tr><td>Compliance with the code</td><td class=\"mono\">uphold the principles, no tolerance for unethical war</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "مراجعة",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">١٣</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Ethics for Drones · Lecture 12 · 12.13</span>\n  <span class=\"lead\">الدرون والحل.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>A drone is a flying robot, remote or autonomous, and its ethical use rests on regulations, privacy, safety and noise. The numbers to keep are 400 feet, 55 pounds and 80 decibels. The decision process moves from ethical issues through stakeholders, three solutions with best and worst cases, the chosen solution of adapting and rethinking the Just War Doctrine, the greater good, my choice, and a utilitarian philosophical system, then applies the ACM code in four parts.</p>\n  </div>\n  <div class=\"ar\">الدرون روبوت طاير، عن بعد أو مستقل، واستخدامه الأخلاقي قايم على اللوائح والخصوصية والسلامة والضوضاء. والأرقام اللي تتحفظ هي ٤٠٠ قدم، و٥٥ رطل، و٨٠ ديسيبل. وعملية القرار بتمشي من القضايا الأخلاقية لأصحاب المصلحة، وتلات حلول بأفضل وأسوأ حالة، والحل المختار بالتكيّف وإعادة التفكير في عقيدة الحرب العادلة، والنفع الأكبر، واختياري، ونظام فلسفي نفعي، وبعدها تطبيق مدونة ACM في أربع نقاط.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Item</th><th>Detail</th></tr>\n    <tr><td class=\"mono\">Definition</td><td class=\"mono\">a flying robot, remote or autonomous</td></tr>\n    <tr><td class=\"mono\">Four points</td><td class=\"mono\">regulations, privacy, safety, noise</td></tr>\n    <tr><td class=\"mono\">Numbers</td><td class=\"mono\">400 feet, 55 pounds, 80 decibels</td></tr>\n    <tr><td class=\"mono\">Chosen solution</td><td class=\"mono\">adapt, rethink Just War Doctrine</td></tr>\n    <tr><td class=\"mono\">Philosophy</td><td class=\"mono\">Utilitarianism</td></tr>\n    <tr><td class=\"mono\">Code</td><td class=\"mono\">ACM in four parts</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "A drone is:",
     "qAr": "الدرون هو:",
     "opts": [
      "a flying robot",
      "a ground vehicle",
      "a software program",
      "a satellite"
     ],
     "optsAr": [
      "روبوت طاير",
      "مركبة أرضية",
      "برنامج",
      "قمر صناعي"
     ],
     "a": 0,
     "why": "Remote or autonomous flight.",
     "whyAr": "طيران عن بعد أو مستقل.",
     "sec": "drone"
    },
    {
     "type": "mc",
     "q": "A drone can fly autonomously using:",
     "qAr": "الدرون يطير بشكل مستقل باستخدام:",
     "opts": [
      "software-controlled flight plans with sensors and GPS",
      "a pilot inside",
      "a rope",
      "a cable"
     ],
     "optsAr": [
      "خطط طيران محكومة بالبرمجيات مع حساسات وGPS",
      "طيار جواه",
      "حبل",
      "كابل"
     ],
     "a": 0,
     "why": "Embedded systems, sensors, GPS.",
     "whyAr": "أنظمة مدمجة وحساسات وGPS.",
     "sec": "drone"
    },
    {
     "type": "mc",
     "q": "UAVs were most often associated with:",
     "qAr": "المركبات الجوية بدون طيار كانت أكتر ارتباطًا بـ:",
     "opts": [
      "the military",
      "schools",
      "hospitals",
      "farms only"
     ],
     "optsAr": [
      "الجيش",
      "المدارس",
      "المستشفيات",
      "المزارع بس"
     ],
     "a": 0,
     "why": "The military association is stated.",
     "whyAr": "الارتباط العسكري مذكور.",
     "sec": "drone"
    },
    {
     "type": "mc",
     "q": "The ethical use of drones rests on how many points?",
     "qAr": "الاستخدام الأخلاقي للدرون قايم على كام نقطة؟",
     "opts": [
      "two",
      "three",
      "four",
      "five"
     ],
     "optsAr": [
      "اتنين",
      "تلاتة",
      "أربعة",
      "خمسة"
     ],
     "a": 2,
     "why": "Regulations, privacy, safety, noise.",
     "whyAr": "لوائح، وخصوصية، وسلامة، وضوضاء.",
     "sec": "uses"
    },
    {
     "type": "mc",
     "q": "Which is an operational requirement for drones?",
     "qAr": "أنهي واحد متطلب تشغيلي للدرون؟",
     "opts": [
      "avoid manned aircraft and register each drone",
      "fly above 1000 feet",
      "fly over crowds",
      "ignore airspace"
     ],
     "optsAr": [
      "تجنّب الطيارات المأهولة وتسجيل كل درون",
      "الطيران فوق ١٠٠٠ قدم",
      "الطيران فوق الزحام",
      "تجاهل المجال الجوي"
     ],
     "a": 0,
     "why": "Both are listed together.",
     "whyAr": "الاتنين مذكورين مع بعض.",
     "sec": "regulations"
    },
    {
     "type": "mc",
     "q": "Pilot certification means:",
     "qAr": "شهادة الطيار معناها:",
     "opts": [
      "becoming certified to fly drones",
      "buying a drone",
      "registering the drone",
      "insuring the drone"
     ],
     "optsAr": [
      "إنك تتعتمد للطيران بالدرون",
      "شراء درون",
      "تسجيل الدرون",
      "تأمين الدرون"
     ],
     "a": 0,
     "why": "Certification to fly.",
     "whyAr": "اعتماد للطيران.",
     "sec": "regulations"
    },
    {
     "type": "mc",
     "q": "Airspace authorization means:",
     "qAr": "تصريح المجال الجوي معناه:",
     "opts": [
      "obtaining permissions to fly in certain zones",
      "buying airspace",
      "closing airspace",
      "ignoring zones"
     ],
     "optsAr": [
      "الحصول على تصاريح للطيران في مناطق معينة",
      "شراء المجال الجوي",
      "غلق المجال الجوي",
      "تجاهل المناطق"
     ],
     "a": 0,
     "why": "Permission for certain zones.",
     "whyAr": "تصريح لمناطق معينة.",
     "sec": "regulations"
    },
    {
     "type": "mc",
     "q": "Drones pose a danger to privacy because:",
     "qAr": "الدرون بيمثل خطر على الخصوصية لأنه:",
     "opts": [
      "they can carry surveillance technology",
      "they are loud",
      "they are cheap",
      "they fly high"
     ],
     "optsAr": [
      "ينفع يتحمّل بتقنيات مراقبة",
      "صوته عالي",
      "رخيص",
      "بيطير عالي"
     ],
     "a": 0,
     "why": "Anyone can spy on others.",
     "whyAr": "أي حد يقدر يتجسّس.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Before flying, users should:",
     "qAr": "قبل الطيران، المستخدمين لازم:",
     "opts": [
      "respect others' privacy and know the regulations",
      "turn off the camera",
      "fly at night",
      "ignore the law"
     ],
     "optsAr": [
      "يحترموا خصوصية الآخرين ويعرفوا اللوائح",
      "يقفلوا الكاميرا",
      "يطيروا بالليل",
      "يتجاهلوا القانون"
     ],
     "a": 0,
     "why": "Local, state and federal privacy regulations.",
     "whyAr": "لوائح خصوصية محلية وولائية وفدرالية.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "Drones should be secured to:",
     "qAr": "الدرون لازم يتأمّن عشان:",
     "opts": [
      "prevent illegal access or interference",
      "fly faster",
      "save battery",
      "make less noise"
     ],
     "optsAr": [
      "يمنع الوصول غير القانوني أو التدخل",
      "يطير أسرع",
      "يوفّر البطارية",
      "يعمل ضوضاء أقل"
     ],
     "a": 0,
     "why": "Protecting data and privacy.",
     "whyAr": "لحماية البيانات والخصوصية.",
     "sec": "privacy"
    },
    {
     "type": "mc",
     "q": "The maximum altitude for a drone is:",
     "qAr": "أقصى ارتفاع للدرون هو:",
     "opts": [
      "400 feet",
      "1000 feet",
      "100 feet",
      "5000 feet"
     ],
     "optsAr": [
      "٤٠٠ قدم",
      "١٠٠٠ قدم",
      "١٠٠ قدم",
      "٥٠٠٠ قدم"
     ],
     "a": 0,
     "why": "At or below 400 feet.",
     "whyAr": "٤٠٠ قدم أو أقل.",
     "sec": "safety"
    },
    {
     "type": "mc",
     "q": "For commercial use a drone operator needs:",
     "qAr": "للاستخدام التجاري مشغّل الدرون محتاج:",
     "opts": [
      "a Remote Pilot Certificate",
      "a driving licence",
      "a passport",
      "a student card"
     ],
     "optsAr": [
      "شهادة طيار عن بعد",
      "رخصة قيادة",
      "جواز سفر",
      "كارنيه طالب"
     ],
     "a": 0,
     "why": "Remote Pilot Certificate.",
     "whyAr": "Remote Pilot Certificate.",
     "sec": "safety"
    },
    {
     "type": "mc",
     "q": "Specific guidelines apply to drones weighing under:",
     "qAr": "إرشادات خاصة بتطبق على الدرون اللي وزنه أقل من:",
     "opts": [
      "55 pounds",
      "5 pounds",
      "500 pounds",
      "1000 pounds"
     ],
     "optsAr": [
      "٥٥ رطل",
      "٥ رطل",
      "٥٠٠ رطل",
      "١٠٠٠ رطل"
     ],
     "a": 0,
     "why": "Under 55 pounds.",
     "whyAr": "أقل من ٥٥ رطل.",
     "sec": "safety"
    },
    {
     "type": "mc",
     "q": "On average a drone produces about:",
     "qAr": "في المتوسط الدرون بيعمل حوالي:",
     "opts": [
      "80 decibels",
      "20 decibels",
      "200 decibels",
      "8 decibels"
     ],
     "optsAr": [
      "٨٠ ديسيبل",
      "٢٠ ديسيبل",
      "٢٠٠ ديسيبل",
      "٨ ديسيبل"
     ],
     "a": 0,
     "why": "Around 80 decibels.",
     "whyAr": "حوالي ٨٠ ديسيبل.",
     "sec": "noise"
    },
    {
     "type": "mc",
     "q": "Drone noise sounds like:",
     "qAr": "ضوضاء الدرون شبه:",
     "opts": [
      "a high-pitched buzzing like a swarm of bees",
      "a car engine",
      "a bell",
      "silence"
     ],
     "optsAr": [
      "طنين عالي النبرة زي سرب نحل",
      "محرك عربية",
      "جرس",
      "سكوت"
     ],
     "a": 0,
     "why": "Propellers spinning at a high rate.",
     "whyAr": "مراوح بتلف بمعدل عالي.",
     "sec": "noise"
    },
    {
     "type": "mc",
     "q": "Which is a disadvantage of drones?",
     "qAr": "أنهي واحد عيب للدرون؟",
     "opts": [
      "accidents with airplanes",
      "too quiet",
      "too slow",
      "too cheap"
     ],
     "optsAr": [
      "حوادث مع الطيارات",
      "هادية جدًا",
      "بطيئة جدًا",
      "رخيصة جدًا"
     ],
     "a": 0,
     "why": "Also kills children and civilians.",
     "whyAr": "وكمان بيقتل أطفال ومدنيين.",
     "sec": "disadvantages"
    },
    {
     "type": "mc",
     "q": "The first ethical issue of drone warfare is that:",
     "qAr": "أول قضية أخلاقية في حرب الدرونات إن:",
     "opts": [
      "Just War Doctrine ethics are at risk when the physical aspect is removed",
      "drones are expensive",
      "drones are slow",
      "drones are noisy"
     ],
     "optsAr": [
      "أخلاقيات عقيدة الحرب العادلة في خطر لما الجانب الجسدي يتشال",
      "الدرونات غالية",
      "الدرونات بطيئة",
      "الدرونات صاخبة"
     ],
     "a": 0,
     "why": "And no risk may impair decisions.",
     "whyAr": "وغياب الخطر ممكن يخلّي القرارات مش سليمة.",
     "sec": "decision"
    },
    {
     "type": "mc",
     "q": "Who is a stakeholder in drone warfare?",
     "qAr": "مين صاحب مصلحة في حرب الدرونات؟",
     "opts": [
      "every person on earth",
      "only soldiers",
      "only the enemy",
      "only the manufacturers"
     ],
     "optsAr": [
      "كل شخص على الأرض",
      "العسكريين بس",
      "العدو بس",
      "المصنعين بس"
     ],
     "a": 0,
     "why": "Enemies and allies will have the technology.",
     "whyAr": "الأعداء والحلفاء هيكون عندهم التكنولوجيا.",
     "sec": "stakeholders"
    },
    {
     "type": "mc",
     "q": "In the three solutions, the worst case of disregarding ethics is:",
     "qAr": "في التلات حلول، أسوأ حالة لتجاهل الأخلاق هي:",
     "opts": [
      "complete chaos",
      "no more advancements",
      "not everyone follows",
      "wars stay the same"
     ],
     "optsAr": [
      "فوضى كاملة",
      "مفيش تقدم",
      "مش الكل يتبع",
      "الحروب تفضل زي ما هي"
     ],
     "a": 0,
     "why": "Chaos is the worst case there.",
     "whyAr": "الفوضى هي أسوأ حالة هناك.",
     "sec": "solutions"
    },
    {
     "type": "mc",
     "q": "The chosen solution is to:",
     "qAr": "الحل المختار هو:",
     "opts": [
      "adapt to the way war is fought",
      "end cyber warfare",
      "disregard ethics",
      "ban drones"
     ],
     "optsAr": [
      "التكيّف مع طريقة الحرب",
      "إنهاء الحرب الإلكترونية",
      "تجاهل الأخلاق",
      "منع الدرونات"
     ],
     "a": 0,
     "why": "Rethink the Just War Doctrine.",
     "whyAr": "إعادة التفكير في عقيدة الحرب العادلة.",
     "sec": "chosen"
    },
    {
     "type": "mc",
     "q": "The philosophical system behind the chosen solution is:",
     "qAr": "النظام الفلسفي ورا الحل المختار هو:",
     "opts": [
      "Utilitarianism",
      "Deontology",
      "Virtue ethics",
      "Rights theory"
     ],
     "optsAr": [
      "النفعية",
      "الواجب الأخلاقي",
      "أخلاقيات الفضيلة",
      "نظريات الحقوق"
     ],
     "a": 0,
     "why": "The best for the greatest number.",
     "whyAr": "الأفضل لأكبر عدد.",
     "sec": "chosen"
    },
    {
     "type": "mc",
     "q": "Which ACM section covers avoiding harm to others?",
     "qAr": "أنهي قسم في ACM بيغطي تجنّب إيذاء الآخرين؟",
     "opts": [
      "moral imperatives",
      "professional responsibilities",
      "organizational leadership",
      "compliance"
     ],
     "optsAr": [
      "الواجبات المعنوية",
      "المسؤوليات المهنية",
      "القيادة التنظيمية",
      "الالتزام"
     ],
     "a": 0,
     "why": "Moral imperatives start with avoid harm.",
     "whyAr": "الواجبات المعنوية بتبدأ بتجنّب الضرر.",
     "sec": "acm"
    },
    {
     "type": "mc",
     "q": "Under organizational leadership, the ACM code asks you to:",
     "qAr": "تحت القيادة التنظيمية، مدونة ACM بتطلب منك:",
     "opts": [
      "build systems that enhance quality of working life",
      "avoid all technology",
      "ignore the law",
      "maximise profit"
     ],
     "optsAr": [
      "تبني أنظمة تحسّن جودة الحياة العملية",
      "تتجنب كل تكنولوجيا",
      "تتجاهل القانون",
      "تعظّم الربح"
     ],
     "a": 0,
     "why": "Drones make working life easier and safer.",
     "whyAr": "الدرونات بتخلّي الشغل أسهل وأأمن.",
     "sec": "acm"
    }
   ]
  },
  {
   "n": 13,
   "id": "l13",
   "title": "بنك الأسئلة والمراجعة",
   "en": "Exam Bank and Revision",
   "kicker": "Communication Skills · Exam Bank",
   "h1": "بنك الأسئلة: الشفهي والأرقام والأفخاخ",
   "sub": "البنك مبني على إيه، وأسئلة الشفهي الأولى، والأسئلة اللي بعدها، وجدول الأرقام والقوائم اللي تتحفظ، والأفخاخ الستة، وترتيب المراجعة.",
   "sections": [
    {
     "id": "how",
     "title": "البنك مبني على إيه",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠١</span>\n  <h2>How this bank is built <span class=\"g\">البنك ده مبني على إيه</span></h2>\n  <span class=\"en2\">Exam Bank · Lecture 13 · 13.1</span>\n  <span class=\"lead\">الورقتين اللي في الملف.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>This lecture is a revision bank built from two sources in the course file: the solved exercise, which is a set of 100 multiple choice questions with the answers printed after each one, and the oral exam questions and answers, which lists the examiner&#39;s questions with short answers and points each one back to its lecture and section. Nothing here is new content: every item restates a fact that is already in one of the twelve lectures, and each section below names the lectures it revises.</p>\n  </div>\n  <div class=\"ar\">المحاضرة دي بنك مراجعة مبني على مصدرين في ملف المادة: ملف التمارين المحلولة، وهو ١٠٠ سؤال اختيار من متعدد والإجابة مطبوعة بعد كل سؤال، وملف أسئلة وأجوبة الامتحان الشفهي، وبيعرض أسئلة الممتحن بإجابات قصيرة وبيشير لكل سؤال لمحاضرته وقسمه. ومفيش هنا محتوى جديد: كل بند بيعيد حقيقة موجودة بالفعل في واحدة من المحاضرات الاتناشر، وكل قسم تحت بيسمّي المحاضرات اللي بيراجعها.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Source</th><th>What it is</th></tr>\n    <tr><td>Solved exercise</td><td class=\"mono\">100 multiple choice questions with answers</td></tr>\n    <tr><td>Oral exam Q&A</td><td class=\"mono\">examiner questions, short answers, section references</td></tr>\n    <tr><td>This lecture</td><td class=\"mono\">revision only, no new content</td></tr>\n    <tr><td>Revises</td><td class=\"mono\">L4 to L12</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "oralcomm",
     "title": "الشفهي في مهارات الاتصال",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٢</span>\n  <h2>The oral exam in Communication Skills <span class=\"g\">الشفهي في مهارات الاتصال</span></h2>\n  <span class=\"en2\">Exam Bank · Lecture 13 · 13.2</span>\n  <span class=\"lead\">أول خمسة أسئلة بتتكرر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The oral bank opens with the same five questions every time: define communication, explain the communication cycle, state the types of communication, list the benefits of effective communication, and list the barriers to effective communication. Their answers are the first sections of L1 and L2, in the same order, and the bank itself points each question back to its section number.</p>\n  </div>\n  <div class=\"ar\">بنك الشفهي بيفتح بنفس خمس أسئلة كل مرة: عرّف الاتصال، واشرح دورة الاتصال، واذكر أنواع الاتصال، واذكر فوايد الاتصال الفعّال، واذكر عوائق الاتصال الفعّال. وإجاباتهم هي أوائل أقسام L1 و L2 بنفس الترتيب، والبنك نفسه بيشير لكل سؤال لرقم قسمه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question</th><th>Answer in one line</th><th>Where</th></tr>\n    <tr><td>Define communication</td><td class=\"mono\">written and spoken interaction; the art of creating and sharing ideas</td><td class=\"mono\">L1 §2</td></tr>\n    <tr><td>Explain the cycle</td><td class=\"mono\">sender, message, encoding, channel, decoding, receiver, feedback, context, noise</td><td class=\"mono\">L1 §6, L2</td></tr>\n    <tr><td>Types</td><td class=\"mono\">two-way; one to many</td><td class=\"mono\">L1 §3</td></tr>\n    <tr><td>Benefits</td><td class=\"mono\">relationships, quicker problems, better decisions, steady workflow, ideas accepted</td><td class=\"mono\">L1 §4</td></tr>\n    <tr><td>Barriers</td><td class=\"mono\">expression, culture and language, expectations, experiences, technology</td><td class=\"mono\">L2 §6</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "oralmore",
     "title": "الأسئلة اللي بعدها",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٣</span>\n  <h2>The next oral questions <span class=\"g\">الأسئلة اللي بعدها</span></h2>\n  <span class=\"en2\">Exam Bank · Lecture 13 · 13.3</span>\n  <span class=\"lead\">قناة وفك وجمهور.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>After the opening five the bank moves to the cycle in detail: why a message can arrive and still not be understood, how you choose the channel, and the difference between encoding and decoding. It then crosses into the ethics half with define computer ethics, list the Ten Commandments, explain the ACM principles, and list the four major categories of computer crime.</p>\n  </div>\n  <div class=\"ar\">بعد الخمسة الأوائل البنك بينتقل للدورة بالتفصيل: ليه الرسالة ممكن توصل وماتتفهمش، وإزاي تختار القناة، والفرق بين encoding و decoding. وبعدها بيعدي للنص التاني بأخلاقيات الحاسوب: عرّف أخلاقيات الحاسوب، واذكر الوصايا العشر، واشرح مبادئ ACM، واذكر الفئات الأربع لجرائم الحاسوب.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Question</th><th>Answer in one line</th><th>Where</th></tr>\n    <tr><td>Why a message is not understood</td><td class=\"mono\">noise limits understanding and assimilation</td><td class=\"mono\">L2 §6</td></tr>\n    <tr><td>Choosing a channel</td><td class=\"mono\">depends on the type of message; each has advantages and disadvantages</td><td class=\"mono\">L2 §1</td></tr>\n    <tr><td>Encoding against decoding</td><td class=\"mono\">sender turns the idea into a format; receiver turns it back</td><td class=\"mono\">L1 §9, L2 §2</td></tr>\n    <tr><td>Computer ethics</td><td class=\"mono\">moral principles that regulate the use of computers</td><td class=\"mono\">L4 §1</td></tr>\n    <tr><td>Ten Commandments</td><td class=\"mono\">ten rules in a fixed order</td><td class=\"mono\">L4 §5</td></tr>\n    <tr><td>ACM principles</td><td class=\"mono\">eight principles for computing professionals</td><td class=\"mono\">L4 §8</td></tr>\n    <tr><td>Four crime categories</td><td class=\"mono\">internal, telecommunications, manipulation, traditional theft</td><td class=\"mono\">L8 §2</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "numbers",
     "title": "الأرقام والقوائم",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٤</span>\n  <h2>Numbers and lists to keep <span class=\"g\">الأرقام والقوائم اللي تتحفظ</span></h2>\n  <span class=\"en2\">Exam Bank · Lecture 13 · 13.4</span>\n  <span class=\"lead\">كل رقم في المادة.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>The oral and written questions both reward exact numbers. Here they are in one table, with the lecture that owns each one.</p>\n  </div>\n  <div class=\"ar\">الأسئلة الشفهية والمكتوبة الاتنين بيكافئوا الأرقام الدقيقة. ودي في جدول واحد، مع المحاضرة اللي بتملك كل رقم.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Number</th><th>What it counts</th><th>Lecture</th></tr>\n    <tr><td>14</td><td class=\"mono\">course topics</td><td class=\"mono\">L1</td></tr>\n    <tr><td>5</td><td class=\"mono\">benefits of effective communication</td><td class=\"mono\">L1</td></tr>\n    <tr><td>4</td><td class=\"mono\">steps of the course</td><td class=\"mono\">L1</td></tr>\n    <tr><td>9 external, 5 internal</td><td class=\"mono\">stakeholders</td><td class=\"mono\">L1</td></tr>\n    <tr><td>4</td><td class=\"mono\">categories of meetings</td><td class=\"mono\">L3</td></tr>\n    <tr><td>6</td><td class=\"mono\">characteristics of successful meetings</td><td class=\"mono\">L3</td></tr>\n    <tr><td>10</td><td class=\"mono\">commandments of computer ethics</td><td class=\"mono\">L4</td></tr>\n    <tr><td>8</td><td class=\"mono\">ACM principles</td><td class=\"mono\">L4</td></tr>\n    <tr><td>1976</td><td class=\"mono\">Walter Maner coins the term</td><td class=\"mono\">L5</td></tr>\n    <tr><td>4</td><td class=\"mono\">policies: privacy, piracy, academic, professional</td><td class=\"mono\">L6</td></tr>\n    <tr><td>4</td><td class=\"mono\">major categories of computer crime</td><td class=\"mono\">L8</td></tr>\n    <tr><td>80%</td><td class=\"mono\">of the world data is unstructured text</td><td class=\"mono\">L9</td></tr>\n    <tr><td>5 / 6</td><td class=\"mono\">crime analysis phases / text mining phases</td><td class=\"mono\">L9</td></tr>\n    <tr><td>25 / 10^26</td><td class=\"mono\">Caesar keys / substitution keys</td><td class=\"mono\">L10</td></tr>\n    <tr><td>7</td><td class=\"mono\">elements of AI ethics</td><td class=\"mono\">L11</td></tr>\n    <tr><td>400 feet, 55 pounds, 80 dB</td><td class=\"mono\">drone limits</td><td class=\"mono\">L12</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "traps",
     "title": "الأفخاخ",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٥</span>\n  <h2>The traps <span class=\"g\">الأفخاخ</span></h2>\n  <span class=\"en2\">Exam Bank · Lecture 13 · 13.5</span>\n  <span class=\"lead\">ستة أخطاء بتتكرر.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Six mistakes repeat in the solved questions. Confusing ethics with morals: ethics comes from an external source, morals are personal. Confusing accountability with responsibility: accountability is channels and laws that hold developers and organizations answerable, responsibility keeps the decision human. Reading the Caesar cipher as secure: 25 keys is nothing. Saying a transposition cipher defeats frequency analysis: it does not change letter frequencies. Mixing the crime categories: hacking is telecommunications, logic bombs are internal. And treating a brainstorming meeting as a decision meeting: it deliberately does not aim at a decision.</p>\n  </div>\n  <div class=\"ar\">ستة أخطاء بتتكرر في الأسئلة المحلولة. الخلط بين ethics و morals: الأخلاق العامة من مصدر خارجي والشخصية فردية. والخلط بين accountability و responsibility: المساءلة قنوات وقوانين بتحاسب المطورين والمنظمات، والمسؤولية بتخلّي القرار للإنسان. واعتبار شفرة قيصر آمنة: ٢٥ مفتاح مفيش. والقول إن شفرة النقل بتغلب تحليل التكرار: هي مابتغيّرش تكرار الحروف. وخلط فئات الجريمة: الاختراق اتصالات، والقنابل المنطقية داخلية. واعتبار اجتماع العصف الذهني اجتماع قرار: هو مقصود إنه مابيوصلش لقرار.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Trap</th><th>The correction</th><th>Lecture</th></tr>\n    <tr><td>ethics vs morals</td><td class=\"mono\">external rules vs personal principles</td><td class=\"mono\">L5 §7</td></tr>\n    <tr><td>accountability vs responsibility</td><td class=\"mono\">channels and laws vs the human decision</td><td class=\"mono\">L11 §6-7</td></tr>\n    <tr><td>Caesar is secure</td><td class=\"mono\">25 keys, broken in a second</td><td class=\"mono\">L10 §5</td></tr>\n    <tr><td>transposition beats frequency</td><td class=\"mono\">letter frequencies unchanged</td><td class=\"mono\">L10 §10</td></tr>\n    <tr><td>hacking is internal</td><td class=\"mono\">it is a telecommunications crime</td><td class=\"mono\">L8 §2</td></tr>\n    <tr><td>brainstorming decides</td><td class=\"mono\">it aims at ideas, not a decision</td><td class=\"mono\">L3 §6</td></tr>\n    </table></div>\n</div>"
    },
    {
     "id": "recap",
     "title": "إزاي تستخدم البنك",
     "quick": false,
     "html": "<div class=\"sec-head\">\n  <span class=\"num\">٠٦</span>\n  <h2>Recap <span class=\"g\">مراجعة</span></h2>\n  <span class=\"en2\">Exam Bank · Lecture 13 · 13.6</span>\n  <span class=\"lead\">إزاي تستخدم البنك.</span>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"en-body\">\n    <p>Use the bank in this order: the five opening questions first, because they are asked every time; then the cycle questions; then the ethics questions with the Ten Commandments, the ACM principles and the four crime categories; then the numbers table, which is the cheapest mark in the paper; and finally the traps, which are the places where a prepared student still loses marks. Every row points back to the lecture and section that explains it.</p>\n  </div>\n  <div class=\"ar\">استخدم البنك بالترتيب ده: الخمسة أسئلة الأولى لأنها بتتسأل كل مرة؛ وبعدها أسئلة الدورة؛ وبعدها أسئلة الأخلاقيات مع الوصايا العشر ومبادئ ACM والفئات الأربع؛ وبعدها جدول الأرقام، وهو أرخص درجة في الورقة؛ وأخيرًا الأفخاخ، وهي الأماكن اللي الطالب المستعد بيخسر فيها درجات. وكل سطر بيشير للمحاضرة والقسم اللي بيشرحه.</div>\n</div>\n<div class=\"blk\" dir=\"ltr\">\n  <div class=\"ttwrap\"><table class=\"tt\">\n    <tr><th>Step</th><th>What to revise</th></tr>\n    <tr><td class=\"mono\">1</td><td class=\"mono\">the five opening questions</td></tr>\n    <tr><td class=\"mono\">2</td><td class=\"mono\">the cycle questions</td></tr>\n    <tr><td class=\"mono\">3</td><td class=\"mono\">ethics, commandments, ACM, crime categories</td></tr>\n    <tr><td class=\"mono\">4</td><td class=\"mono\">the numbers table</td></tr>\n    <tr><td class=\"mono\">5</td><td class=\"mono\">the traps</td></tr>\n    </table></div>\n</div>"
    }
   ],
   "quiz": [
    {
     "type": "mc",
     "q": "The solved exercise in the course file contains how many questions?",
     "qAr": "ملف التمارين المحلولة فيه كام سؤال؟",
     "opts": [
      "50",
      "100",
      "150",
      "200"
     ],
     "optsAr": [
      "٥٠",
      "١٠٠",
      "١٥٠",
      "٢٠٠"
     ],
     "a": 1,
     "why": "One hundred, with the answer printed after each.",
     "whyAr": "مية، والإجابة مطبوعة بعد كل سؤال.",
     "sec": "how"
    },
    {
     "type": "mc",
     "q": "The oral exam bank points each question back to:",
     "qAr": "بنك الشفهي بيشير بكل سؤال لـ:",
     "opts": [
      "a lecture and section",
      "a website",
      "a textbook page only",
      "nothing"
     ],
     "optsAr": [
      "محاضرة وقسم",
      "موقع",
      "صفحة كتاب بس",
      "ولا حاجة"
     ],
     "a": 0,
     "why": "Lecture and section references.",
     "whyAr": "إشارات لمحاضرة وقسم.",
     "sec": "how"
    },
    {
     "type": "mc",
     "q": "The first oral question is usually:",
     "qAr": "أول سؤال شفهي عادة:",
     "opts": [
      "define communication",
      "define cryptography",
      "list the crime categories",
      "explain the ACM code"
     ],
     "optsAr": [
      "عرّف الاتصال",
      "عرّف التشفير",
      "اذكر فئات الجريمة",
      "اشرح مدونة ACM"
     ],
     "a": 0,
     "why": "It opens the bank.",
     "whyAr": "بيفتح البنك.",
     "sec": "oralcomm"
    },
    {
     "type": "mc",
     "q": "The oral bank asks for the benefits of effective communication. How many are there?",
     "qAr": "البنك بيسأل عن فوايد الاتصال الفعّال. كام فايدة؟",
     "opts": [
      "three",
      "four",
      "five",
      "six"
     ],
     "optsAr": [
      "تلاتة",
      "أربعة",
      "خمسة",
      "ستة"
     ],
     "a": 2,
     "why": "Five benefits.",
     "whyAr": "خمس فوايد.",
     "sec": "oralcomm"
    },
    {
     "type": "mc",
     "q": "How many barriers to effective communication are listed?",
     "qAr": "كام عائق للاتصال الفعّال مذكور؟",
     "opts": [
      "three",
      "four",
      "five",
      "six"
     ],
     "optsAr": [
      "تلاتة",
      "أربعة",
      "خمسة",
      "ستة"
     ],
     "a": 2,
     "why": "Expression, culture, expectations, experiences, technology.",
     "whyAr": "التعبير، والثقافة، والتوقعات، والخبرات، والتكنولوجيا.",
     "sec": "oralcomm"
    },
    {
     "type": "mc",
     "q": "Why can a message arrive and still not be understood?",
     "qAr": "ليه الرسالة ممكن توصل وماتتفهمش؟",
     "opts": [
      "because noise limits understanding and assimilation",
      "because the receiver is deaf",
      "because the message is short",
      "because the channel is written"
     ],
     "optsAr": [
      "لأن الضجيج بيحدّ من الفهم والاستيعاب",
      "لأن المستقبل أصم",
      "لأن الرسالة قصيرة",
      "لأن القناة مكتوبة"
     ],
     "a": 0,
     "why": "Noise is the answer.",
     "whyAr": "الضجيج هو الإجابة.",
     "sec": "oralmore"
    },
    {
     "type": "mc",
     "q": "The channel you choose depends on:",
     "qAr": "القناة اللي تختارها بتعتمد على:",
     "opts": [
      "the type of message",
      "the weather",
      "your mood",
      "the room"
     ],
     "optsAr": [
      "نوع الرسالة",
      "الجو",
      "مزاجك",
      "الأوضة"
     ],
     "a": 0,
     "why": "Each channel has advantages and disadvantages.",
     "whyAr": "كل قناة ليها مميزات وعيوب.",
     "sec": "oralmore"
    },
    {
     "type": "mc",
     "q": "Encoding and decoding differ because:",
     "qAr": "الـ encoding والـ decoding بيختلفوا لأن:",
     "opts": [
      "the sender turns the idea into a format and the receiver turns it back",
      "both do the same thing",
      "decoding comes first",
      "encoding needs no audience"
     ],
     "optsAr": [
      "المُرسل بيحوّل الفكرة لصيغة والمستقبل بيرجّعها",
      "الاتنين بيعملوا نفس الحاجة",
      "الفك بيجي الأول",
      "الترميز مش محتاج جمهور"
     ],
     "a": 0,
     "why": "Two directions of one idea.",
     "whyAr": "اتجاهين لفكرة واحدة.",
     "sec": "oralmore"
    },
    {
     "type": "mc",
     "q": "Computer ethics is defined as:",
     "qAr": "أخلاقيات الحاسوب معرّفة إنها:",
     "opts": [
      "moral principles that regulate the use of computers",
      "laws for software companies",
      "technical rules",
      "a programming paradigm"
     ],
     "optsAr": [
      "مبادئ معنوية بتنظّم استخدام الحاسوب",
      "قوانين لشركات البرمجيات",
      "قواعد تقنية",
      "نمط برمجي"
     ],
     "a": 0,
     "why": "The definition from L4.",
     "whyAr": "التعريف من L4.",
     "sec": "oralmore"
    },
    {
     "type": "mc",
     "q": "Which number of course topics does L1 list?",
     "qAr": "كام موضوع في خطة المادة في L1؟",
     "opts": [
      "10",
      "12",
      "14",
      "16"
     ],
     "optsAr": [
      "١٠",
      "١٢",
      "١٤",
      "١٦"
     ],
     "a": 2,
     "why": "Fourteen topics.",
     "whyAr": "أربعتاشر موضوع.",
     "sec": "numbers"
    },
    {
     "type": "mc",
     "q": "How many external stakeholders are listed?",
     "qAr": "كام صاحب مصلحة خارجي مذكور؟",
     "opts": [
      "five",
      "seven",
      "nine",
      "eleven"
     ],
     "optsAr": [
      "خمسة",
      "سبعة",
      "تسعة",
      "أحداشر"
     ],
     "a": 2,
     "why": "Nine outside, five inside.",
     "whyAr": "تسعة بره وخمسة جوّه.",
     "sec": "numbers"
    },
    {
     "type": "mc",
     "q": "How many characteristics does a successful meeting have?",
     "qAr": "الاجتماع الناجح ليه كام خاصية؟",
     "opts": [
      "four",
      "five",
      "six",
      "seven"
     ],
     "optsAr": [
      "أربعة",
      "خمسة",
      "ستة",
      "سبعة"
     ],
     "a": 2,
     "why": "Six characteristics.",
     "whyAr": "ست خصائص.",
     "sec": "numbers"
    },
    {
     "type": "mc",
     "q": "How many phases does the crime analysis process have?",
     "qAr": "عملية تحليل الجريمة فيها كام مرحلة؟",
     "opts": [
      "four",
      "five",
      "six",
      "seven"
     ],
     "optsAr": [
      "أربعة",
      "خمسة",
      "ستة",
      "سبعة"
     ],
     "a": 1,
     "why": "Five phases; text mining has six.",
     "whyAr": "خمس مراحل، والتنقيب في النصوص ستة.",
     "sec": "numbers"
    },
    {
     "type": "mc",
     "q": "How many substitution keys are possible, against 25 shift keys?",
     "qAr": "كام مفتاح إبدال ممكن، مقابل ٢٥ مفتاح إزاحة؟",
     "opts": [
      "about 10^2",
      "about 10^4",
      "about 10^26",
      "about 10^20"
     ],
     "optsAr": [
      "حوالي ١٠ أس ٢",
      "حوالي ١٠ أس ٤",
      "حوالي ١٠ أس ٢٦",
      "حوالي ١٠ أس ٢٠"
     ],
     "a": 2,
     "why": "About 10^26, still broken by frequency analysis.",
     "whyAr": "حوالي ١٠ أس ٢٦، ولسه بتتكسر بتحليل التكرار.",
     "sec": "numbers"
    },
    {
     "type": "mc",
     "q": "Ethics differ from morals because ethics are:",
     "qAr": "الأخلاق العامة تختلف عن الشخصية لأن العامة:",
     "opts": [
      "personal beliefs",
      "rules from an external source",
      "only religious",
      "only legal"
     ],
     "optsAr": [
      "معتقدات شخصية",
      "قواعد من مصدر خارجي",
      "دينية بس",
      "قانونية بس"
     ],
     "a": 1,
     "why": "The most repeated trap.",
     "whyAr": "أشهر فخ.",
     "sec": "traps"
    },
    {
     "type": "mc",
     "q": "Accountability differs from responsibility because accountability is:",
     "qAr": "المساءلة تختلف عن المسؤولية لأن المساءلة:",
     "opts": [
      "channels and laws that make developers and organizations answerable",
      "the human making the decision",
      "a technical setting",
      "a kind of software"
     ],
     "optsAr": [
      "قنوات وقوانين بتحاسب المطورين والمنظمات",
      "الإنسان اللي بياخد القرار",
      "إعداد تقني",
      "نوع برمجيات"
     ],
     "a": 0,
     "why": "Responsibility keeps the decision human.",
     "whyAr": "المسؤولية بتخلّي القرار للإنسان.",
     "sec": "traps"
    },
    {
     "type": "mc",
     "q": "A transposition cipher is still open to frequency analysis because:",
     "qAr": "شفرة النقل لسه عرضة لتحليل التكرار لأن:",
     "opts": [
      "it keeps letter frequencies unchanged",
      "it changes every letter",
      "it uses numbers",
      "it has no key"
     ],
     "optsAr": [
      "بتسيب تكرار الحروف زي ما هو",
      "بتغيّر كل حرف",
      "بتستخدم أرقام",
      "مالهاش مفتاح"
     ],
     "a": 0,
     "why": "It only removes letter-pair information.",
     "whyAr": "بتشيل معلومات أزواج الحروف بس.",
     "sec": "traps"
    },
    {
     "type": "mc",
     "q": "Hacking belongs to which crime category?",
     "qAr": "الاختراق بيرجع لأنهي فئة جريمة؟",
     "opts": [
      "internal",
      "telecommunications",
      "manipulation",
      "traditional theft"
     ],
     "optsAr": [
      "داخلية",
      "الاتصالات",
      "التلاعب",
      "السرقة التقليدية"
     ],
     "a": 1,
     "why": "Logic bombs are internal.",
     "whyAr": "القنابل المنطقية داخلية.",
     "sec": "traps"
    },
    {
     "type": "mc",
     "q": "A brainstorming meeting:",
     "qAr": "اجتماع العصف الذهني:",
     "opts": [
      "aims at a decision",
      "does not aim at a decision",
      "votes on options",
      "shares financial data"
     ],
     "optsAr": [
      "بيهدف لقرار",
      "مابيهدفش لقرار",
      "بيصوّت على خيارات",
      "بيشارك بيانات مالية"
     ],
     "a": 1,
     "why": "Ideas are collected and evaluated, no decision.",
     "whyAr": "الأفكار بتتجمع وتتقيّم، بدون قرار.",
     "sec": "traps"
    },
    {
     "type": "mc",
     "q": "Which is the cheapest mark in the paper according to this lecture?",
     "qAr": "أنهي أرخص درجة في الورقة حسب المحاضرة؟",
     "opts": [
      "the numbers table",
      "the essay question",
      "the code trace",
      "the drawing"
     ],
     "optsAr": [
      "جدول الأرقام",
      "سؤال المقال",
      "تتبّع الكود",
      "الرسم"
     ],
     "a": 0,
     "why": "Exact numbers are easy to secure.",
     "whyAr": "الأرقام الدقيقة سهلة التحصيل.",
     "sec": "recap"
    }
   ]
  }
 ]
};
  var i = -1;
  (window.STUDY.subjects || []).forEach(function (s, k) { if (s.id === 'comm') i = k; });
  if (i >= 0) window.STUDY.subjects[i] = SUBJ;
  else window.STUDY.subjects.push(SUBJ);
})();
