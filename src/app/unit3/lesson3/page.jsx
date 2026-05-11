export default function EconomyLesson3() {
  const tradeFeatures = [
    {
      title: "أخلاق التجار المسلمين",
      desc: "كان الصدق والأمانة والسماحة في البيع والشراء هي المفتاح الذي فتح قلوب الناس للإسلام في شرق آسيا وأفريقيا.",
      icon: "⚖️",
      // صورة تعبر عن الأمانة والتعامل الطيب في الأسواق
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
      color: "border-indigo-600 bg-indigo-50",
      textColor: "text-indigo-700"
    },
    {
      title: "التجارة الخارجية",
      desc: "ازدهرت بفضل السفن العملاقة التي جابت البحار، وربطت الدولة الإسلامية بالصين والهند وأوروبا.",
      icon: "🚢",
      // صورة سفينة تجارية كلاسيكية أو بحر
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800",
      color: "border-blue-600 bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      title: "الأسواق والمراكز",
      desc: "أنشأ المسلمون الخانات (الفنادق) والأسواق المنظمة على طول طرق التجارة البرية لتأمين التجار وبضائعهم.",
      icon: "🏘️",
      // صورة سوق شعبي قديم ومنظم
      image: "https://images.unsplash.com/photo-1565039010268-a3816f98589a?auto=format&fit=crop&q=80&w=800",
      color: "border-cyan-600 bg-cyan-50",
      textColor: "text-cyan-700"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20 px-6 text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-12 flex items-center gap-4 text-xl font-bold text-slate-400">
          <a href="/units" className="hover:text-indigo-600 transition-colors">الوحدات</a>
          <span>/</span>
          <a href="/unit3" className="hover:text-indigo-600 transition-colors">الوحدة الثالثة</a>
          <span>/</span>
          <span className="text-indigo-600 font-black">الدرس الثالث</span>
        </nav>

        {/* Header - التجارة والتبادل الثقافي */}
        <header className="mb-20">
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 leading-tight italic">
            التجارة <span className="text-indigo-600">والتواصل العالمي</span>
          </h1>
          <div className="h-3 w-40 bg-indigo-600 rounded-full mb-10"></div>
        </header>

        {/* Educational Objectives - الأهداف التعليمية */}
        <section className="bg-slate-900 rounded-[3rem] p-12 mb-20 text-white relative overflow-hidden shadow-2xl border-b-8 border-indigo-500">
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-8 flex items-center gap-4 italic text-indigo-400">
              <span className="text-5xl">🎯</span> الأهداف التعليمية
            </h2>
            <ul className="space-y-6 text-2xl font-bold leading-relaxed opacity-90">
              <li className="flex items-start gap-4">
                <span className="text-indigo-500 text-3xl">●</span>
                تحليل أسباب ازدهار التجارة في الدولة الإسلامية (الموقع الجغرافي والأمن).
              </li>
              <li className="flex items-start gap-4">
                <span className="text-indigo-500 text-3xl">●</span>
                تقدير دور التجار المسلمين في نشر قيم الإسلام من خلال سلوكهم الحضاري.
              </li>
            </ul>
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-500/20 blur-[80px] rounded-full"></div>
        </section>

        {/* Main Content - أقسام التجارة */}
        <main className="space-y-16">
          <h2 className="text-5xl font-black text-slate-800 mb-12 text-center italic">شرايين الاقتصاد الإسلامي</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {tradeFeatures.map((item, index) => (
              <div 
                key={index} 
                className={`rounded-[3rem] border-t-12 shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-4 bg-white ${item.color}`}
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    crossOrigin="anonymous"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent"></div>
                </div>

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

          {/* Highlight Section - أثر التجارة في نشر الإسلام */}
          <div className="mt-20 p-12 bg-indigo-900 rounded-[4rem] shadow-xl flex flex-col md:flex-row items-center gap-12 group text-white relative overflow-hidden">
            <div className="flex-1 text-right relative z-10">
              <h3 className="text-4xl font-black mb-8 italic flex items-center gap-4">
                <span className="text-indigo-400">🌍</span> كيف انتشر الإسلام بالتجارة؟
              </h3>
              <p className="text-2xl leading-loose font-medium opacity-95">
                لم يستخدم المسلمون القوة، بل كانت أخلاقهم في الأسواق هي "السفير" الأول. فقد لاحظ شعوب آسيا وأفريقيا صدق التاجر المسلم، مما دفعهم لدخول الإسلام طواعية وإعجاباً بهذا الدين.
              </p>
            </div>
            <div className="w-full md:w-1/3 h-64 bg-white/10 backdrop-blur-lg rounded-[3rem] flex items-center justify-center text-8xl shadow-inner border border-white/20 relative z-10">
              🕌
            </div>
            {/* لمعة خلفية */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full"></div>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 border-t-2 border-slate-100 pt-16 font-black">
          <a href="/unit3/lesson2" className="text-2xl text-slate-400 hover:text-slate-900 transition-colors">
            ← الدرس السابق: الصناعة
          </a>
          <button 
            className="px-12 py-5 bg-indigo-600 text-white rounded-4xl text-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 flex items-center gap-4"
          >
            نهاية الوحدة: دخول الاختبار 📝
          </button>
        </footer>
      </div>
    </div>
  );
}