const cards = [
  ["إجمالي القضايا", "128", "نشطة ومغلقة"],
  ["الجلسات", "24", "هذا الشهر"],
  ["العملاء", "86", "ملفات منظمة"],
  ["الفواتير", "185,250 ر.س", "تحصيل الشهر"],
];

const modules = ["القضايا", "العملاء", "الجلسات", "العقود", "الوكالات", "المرفقات", "التقارير", "الإعدادات"];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="logo">⚖</div><div><h1>منصة قانوني</h1><p>Qanoni Legal Platform</p></div></div>
        <nav>{modules.map((m) => <a key={m}>{m}</a>)}</nav>
      </aside>
      <section className="content">
        <header className="topbar">
          <div><span className="badge">نسخة نشر مستقرة</span><h2>لوحة تحكم منصة قانوني</h2><p>إدارة القضايا والعملاء والجلسات والفواتير من واجهة واحدة.</p></div>
          <button>+ قضية جديدة</button>
        </header>
        <div className="grid cards">{cards.map(([t,v,d]) => <article className="card" key={t}><p>{t}</p><strong>{v}</strong><span>{d}</span></article>)}</div>
        <section className="panel"><h3>أداء المكتب</h3><div className="chart">{Array.from({length:18}).map((_,i)=><i key={i} style={{height:`${35+(i*7)%58}%`}} />)}</div></section>
        <section className="grid two"><article className="panel"><h3>القضايا حسب المرحلة</h3><ul><li>جديدة <b>18</b></li><li>قيد الدراسة <b>32</b></li><li>قيد التنفيذ <b>45</b></li><li>منتهية <b>11</b></li></ul></article><article className="panel"><h3>مركز المتابعة</h3><p>جلسة تجارية اليوم 10:00 ص</p><p>مذكرة دفاع عالية الأولوية</p><p>وكالة قاربت على الانتهاء</p></article></section>
      </section>
    </main>
  );
}
