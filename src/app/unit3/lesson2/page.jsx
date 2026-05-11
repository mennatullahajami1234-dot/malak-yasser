export default function EconomyLesson2() {
  const crafts = [
    {
      title: "صناعة المنسوجات",
      desc: "برع المسلمون في غزل ونسج الحرير والقطن والصوف، وصدروا أرقى الأقمشة والملابس المطرزة لمختلف بقاع الأرض.",
      icon: "🧶",
      // صورة نسيج حريري وأقمشة فاخرة
      image: "https://images.unsplash.com/photo-1558239023-424683073f91?auto=format&fit=crop&q=80&w=800",
      color: "border-amber-600 bg-amber-50",
      textColor: "text-amber-700"
    },
    {
      title: "الزجاج والخشب",
      desc: "استخدموا الرمال البيضاء لصناعة الزجاج الفاخر، وأبدعوا في الحفر على الخشب لصناعة المنابر والأثاث المزخرف.",
      icon: "🏺",
      // صورة تعبر عن صناعة الزجاج اليدوي
      image: "https://images.unsplash.com/photo-1615485240314-1e0f6c24388e?auto=format&fit=crop&q=80&w=800",
      color: "border-orange-600 bg-orange-50",
      textColor: "text-orange-700"
    },
    {
      title: "طوائف الحرف",
      desc: "نظام يجمع أصحاب المهنة الواحدة (كالنجارين أو النساجين) لتنظيم الصناعة وحماية حقوق العمال.",
      icon: "🛠️",
      // صورة تعبر عن ورشة عمل وحرفيين
      image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800",
      color: "border-yellow-600 bg-yellow-50",
      textColor: "text-yellow-700"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20 px-6 text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-12 flex items-center gap-4 text-xl font-bold text-slate-400">
          <a href="/units" className="hover:text-amber-600 transition-colors">الوحدات</a>
          <span>/</span>
          <a href="/unit3" className="hover:text-amber-600 transition-colors">الوحدة الثالثة</a>
          <span>/</span>
          <span className="text-amber-600 font-black">الدرس الثاني</span>
        </nav>

        {/* Header - الصناعة وطوائف الحرف */}
        <header className="mb-20">
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 leading-tight italic">
            الصناعة <span className="text-amber-600">وطوائف الحرف</span>
          </h1>
          <div className="h-3 w-40 bg-amber-600 rounded-full mb-10"></div>
        </header>

        {/* Educational Objectives - الأهداف التعليمية */}
        <section className="bg-slate-900 rounded-[3rem] p-12 mb-20 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-8 flex items-center gap-4 italic text-amber-400">
              <span className="text-5xl">🎯</span> الأهداف التعليمية
            </h2>
            <ul className="space-y-6 text-2xl font-bold leading-relaxed opacity-90">
              <li className="flex items-start gap-4">
                <span className="text-amber-500 text-3xl">●</span>
                استنتاج أهم الصناعات التي ميزت الحضارة الإسلامية وجودتها العالمية.
              </li>
              <li className="flex items-start gap-4">
                <span className="text-amber-500 text-3xl">●</span>
                توضيح دور (شيخ الطائفة) في تنظيم المجتمع الصناعي وحل النزاعات.
              </li>
            </ul>
          </div>
          {/* زخرفة خلفية فنية */}
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-amber-500/20 blur-[80px] rounded-full"></div>
        </section>

        {/* Main Content - الصناعات */}
        <main className="space-y-16">
          <h2 className="text-5xl font-black text-slate-800 mb-12 text-center italic">براعة الإتقان الصناعي</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {crafts.map((item, index) => (
              <div 
                key={index} 
                className={`rounded-[3rem] border-t-12 shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-4 bg-white ${item.color}`}
              >
                {/* الجزء العلوي: الصورة المفعلة */}
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    crossOrigin="anonymous"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent"></div>
                </div>

                {/* المحتوى النصي */}
                <div className="p-8">
                  <div className="text-5xl mb-6">{item.icon}</div>
                  <h3 className={`text-3xl font-black mb-6 ${item.textColor}`}>
                    {item.title}
                  </h3>
                  <p className="text-xl font-bold text-slate-700 leading-[1.8]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Highlight Section - شيخ الطائفة */}
          <div className="mt-20 p-12 bg-amber-600 rounded-[4rem] shadow-xl flex flex-col md:flex-row items-center gap-12 group text-white">
            <div className="flex-1 text-right">
              <h3 className="text-4xl font-black mb-8 italic flex items-center gap-4">
                <span className="text-white">👤</span> من هو شيخ الطائفة؟
              </h3>
              <p className="text-2xl leading-loose font-medium opacity-95">
                هو المسؤول الأول عن الطائفة الحرفية، يقوم بالإشراف على جودة الصناعة، وحل النزاعات بين الحرفيين، وضمان أمانة العمل، ليكون حلقة الوصل بين الصناع والدولة.
              </p>
            </div>
            <div className="w-full md:w-1/3 h-64 bg-white/20 backdrop-blur-md rounded-[3rem] flex items-center justify-center text-8xl shadow-inner border border-white/30">
              👷‍♂️
            </div>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 border-t-2 border-slate-100 pt-16 font-black">
          <a href="/unit3/lesson1" className="text-2xl text-slate-400 hover:text-slate-900 transition-colors">
            ← الدرس السابق: الزراعة
          </a>
          <a 
            href="/unit3/lesson3" 
            className="px-12 py-5 bg-orange-600 text-white rounded-4xl text-2xl shadow-xl shadow-orange-200 hover:bg-orange-700 transition-all active:scale-95"
          >
            الدرس التالي: التجارة
          </a>
        </footer>
      </div>
    </div>
  );
}