/* FCIS Study 2 - the new curricula, same shape as the app he knows. */
const SUBJECTS = [
  {id:'programming', name:'البرمجة سي شارب', en:'C# Programming', color:'violet', lectures:[]},
  {id:'computing',   name:'مقدمة الحاسب',    en:'Introduction to Computing', color:'blue', lectures:[]},
  {id:'qadaya',      name:'القضايا المجتمعية', en:'Community Issues', color:'amber', lectures:[
    {n:1, title:'الزيادة السكانية والصحة الإنجابية', file:'lectures/qadaya/L01.html'},
    {n:2, title:'حقوق الإنسان', file:'lectures/qadaya/L02.html'},
    {n:3, title:'الشفافية ومكافحة الفساد', file:'lectures/qadaya/soc-L03-2f77b975%20(2).html'},
    {n:4, title:'سماحة الأديان وآداب الحوار', file:'lectures/qadaya/L04.html'},
    {n:5, title:'التربية الإعلامية الرقمية', file:'lectures/qadaya/soc-L05-3262615e.html'},
    {n:6, title:'مصر القديمة والمتحف المصري الكبير', file:'lectures/qadaya/soc-L06-004315e5.html'},
    {n:7, title:'حقوق وواجبات العاملين بالقطاعات الطبية والهندسية والتكنولوجية', file:'lectures/qadaya/soc-L07-c564b05c.html'}
  ]},
  {id:'electronics', name:'الإلكترونيكس',    en:'Electronics', color:'cyan', lectures:[
    {n:1, title:'مقدمة · الكميات والمكونات', file:'lectures/electronics/L01.html'},
    {n:2, title:'المفاهيم الأساسية', file:'lectures/electronics/L02.html'},
    {n:3, title:'القوانين الأساسية', file:'lectures/electronics/L03.html'},
    {n:4, title:'القوانين الأساسية · كيرشوف', file:'lectures/electronics/L04.html'},
    {n:5, title:'التحويلات · دلتا وواي', file:'lectures/electronics/L05.html'},
    {n:6, title:'تحليل العُقد', file:'lectures/electronics/L06.html'}
  ]},
  {id:'math', name:'الرياضيات', en:'Mathematics', color:'green', lectures:[]},
  {id:'comm', name:'مهارات الاتصال', en:'Communication Skills', color:'pink', lectures:[
    {n:1, title:'مقدمة في الاتصال', file:'lectures/comm/L01.html'},
    {n:2, title:'دورة الاتصال وعوائقها', file:'lectures/comm/L02.html'},
    {n:3, title:'الاجتماعات المباشرة', file:'lectures/comm/L03.html'},
    {n:4, title:'أخلاقيات الحاسوب', file:'lectures/comm/L04.html'},
    {n:5, title:'أهمية أخلاقيات الحاسوب', file:'lectures/comm/L05.html'},
    {n:6, title:'سياسات أخلاقيات الحاسوب', file:'lectures/comm/comm-L06-5d852205.html'},
    {n:7, title:'الحاسوب والمجتمع', file:'lectures/comm/comm-L07-70ad085f.html'},
    {n:8, title:'جرائم الحاسوب', file:'lectures/comm/comm-L08-e0c8b710.html'},
    {n:9, title:'تحليل الجريمة والتنقيب في النصوص', file:'lectures/comm/comm-L09-b7930cc7.html'},
    {n:10, title:'التشفير: الإبدال والنقل والمفاتيح', file:'lectures/comm/comm-L10-1d2d6916.html'},
    {n:11, title:'أخلاقيات الذكاء الاصطناعي', file:'lectures/comm/comm-L11-3eb39343.html'},
    {n:12, title:'أخلاقيات الطائرات بدون طيار', file:'lectures/comm/comm-L12-69b627ad.html'}
  ]}
];

const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const live = s => s.lectures.filter(l => !l.soon).length;

function setTheme(t){
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('fc2-theme', t); } catch(e){}
  const b = document.getElementById('theme');
  if (b) b.textContent = t === 'light' ? '☾' : '☀';
}

function home(){
  const rows = SUBJECTS.map(s => {
    const n = live(s), total = s.lectures.length;
    const line = n ? `${n} من ${total} محاضرات جاهزة` : 'قيد الإنشاء';
    return `<a class="card ${n ? 'live' : ''}" href="#/s/${s.id}">
      <div class="k">${esc(s.en)}</div>
      <h2>${esc(s.name)}</h2>
      <div class="d">${line}</div>
    </a>`;
  }).join('');
  app.innerHTML = `<div class="sub">المناهج الجديدة · كلية الحاسبات والمعلومات · جامعة المنصورة</div>
    <div class="cards">${rows}</div>`;
}

function subject(id){
  const s = SUBJECTS.find(x => x.id === id);
  if (!s) return home();
  if (!s.lectures.length){
    app.innerHTML = `<a class="back" href="#/">‹ رجوع</a>
      <h1 class="title">${esc(s.name)}</h1>
      <div class="sub">${esc(s.en)}</div>
      <div class="empty"><b>قيد الإنشاء</b><span>محاضرات المادة دي لسه بتتبني. هتظهر هنا أول ما تخلص، واحدة واحدة.</span></div>`;
    return;
  }
  const rows = s.lectures.map(l => l.soon
    ? `<div class="lec soon"><span class="n">${l.n}</span><span class="t"><b>${esc(l.title)}</b><span>قيد الإنشاء</span></span></div>`
    : `<a class="lec" href="${l.file}"><span class="n">${l.n}</span><span class="t"><b>${esc(l.title)}</b><span>شرح ولوح وصوت وأسئلة</span></span><span class="p">افتح</span></a>`
  ).join('');
  app.innerHTML = `<a class="back" href="#/">‹ رجوع</a>
    <h1 class="title">${esc(s.name)}</h1>
    <div class="sub">${esc(s.en)} · ${live(s)} من ${s.lectures.length} محاضرات جاهزة</div>
    ${rows}`;
}

function route(){
  const h = location.hash.replace(/^#/, '') || '/';
  const m = h.match(/^\/s\/([a-z0-9-]+)/i);
  if (m) subject(m[1]); else home();
  window.scrollTo(0, 0);
}

document.getElementById('theme').addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
});
window.addEventListener('hashchange', route);
setTheme((() => { try { return localStorage.getItem('fc2-theme') || 'dark'; } catch(e){ return 'dark'; } })());
route();
