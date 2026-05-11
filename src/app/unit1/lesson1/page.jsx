export default function Lesson1() {
  const values = [
    {
      title: "المساواة والعدالة",
      desc: "المساواة بين جميع أفراد المجتمع أمام القانون وفي الحقوق والواجبات دون تمييز.",
      icon: "⚖️",
      color: "border-blue-600 bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      title: "التكافل الاجتماعي",
      desc: "تضامن وتعاون أفراد المجتمع لمواجهة المخاطر والتحديات المادية والمعنوية.",
      icon: "🤝",
      color: "border-indigo-600 bg-indigo-50",
      textColor: "text-indigo-700"
    },
    {
      title: "حرية الاعتقاد والتعبير",
      desc: "كفالة الحق الكامل للأفراد في ممارسة شعائرهم الدينية والتعبير عن آرائهم بكل حرية.",
      icon: "🕊️",
      color: "border-cyan-600 bg-cyan-50",
      textColor: "text-cyan-700"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20 px-6 text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-12 flex items-center gap-4 text-xl font-bold text-slate-400">
          <a href="/units" className="hover:text-blue-600 transition-colors">الوحدات</a>
          <span>/</span>
          <a href="/unit1" className="hover:text-blue-600 transition-colors">الوحدة الأولى</a>
          <span>/</span>
          <span className="text-blue-600">الدرس الأول</span>
        </nav>

        {/* Header - عنوان ضخم وواضح */}
        <header className="mb-20">
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 leading-tight italic">
            المبادئ والقيم <span className="text-blue-600">الاجتماعية</span>
          </h1>
          <div className="h-3 w-40 bg-blue-600 rounded-full mb-10"></div>
        </header>

        {/* Educational Objectives - الأهداف التعليمية */}
        <section className="bg-slate-900 rounded-[3rem] p-12 mb-20 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-8 flex items-center gap-4 italic text-blue-400">
              <span className="text-5xl">🎯</span> الأهداف التعليمية
            </h2>
            <ul className="space-y-6 text-2xl font-bold leading-relaxed opacity-90">
              <li className="flex items-start gap-4">
                <span className="text-blue-500">●</span>
                استنتاج المبادئ الأساسية التي قامت عليها الحياة الاجتماعية في الدولة الإسلامية.
              </li>
              <li className="flex items-start gap-4">
                <span className="text-blue-500">●</span>
                فهم مفهوم التكافل الاجتماعي وأثره على قوة وتماسك المجتمع.
              </li>
            </ul>
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full"></div>
        </section>

        {/* Lesson Content - شبكة القيم */}
        <main className="space-y-12">
          <h2 className="text-5xl font-black text-slate-800 mb-12 text-center">أهم مبادئ الحضارة الإسلامية</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((item, index) => (
              <div 
                key={index} 
                className={`p-10 rounded-[3rem] border-t-12 shadow-xl transition-all duration-500 hover:-translate-y-4 ${item.color}`}
              >
                <div className="text-7xl mb-8">{item.icon}</div>
                <h3 className={`text-3xl font-black mb-6 ${item.textColor}`}>
                  {item.title}
                </h3>
                <p className="text-2xl font-bold text-slate-700 leading-[1.8]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Detailed Explanation Section - شرح إضافي */}
          <div className="mt-20 p-12 bg-white border-2 border-slate-100 rounded-[4rem] shadow-sm">
            <h3 className="text-4xl font-black text-slate-900 mb-8 italic">لماذا تميزت هذه المبادئ؟</h3>
            <p className="text-2xl text-slate-600 leading-loose font-medium">
              اتسمت الحياة الاجتماعية في الحضارة الإسلامية بهذه المبادئ الأساسية لأنها جعلتها متميزة عن الحضارات القديمة، 
              حيث كفلت الحقوق للجميع وربطت بين أفراد المجتمع برباط التآخي والتعاون المادي والمعنوي.
            </p>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 border-t-2 border-slate-100 pt-16">
          <a href="/unit1" className="text-2xl font-black text-slate-400 hover:text-slate-900 transition-colors">
            ← العودة للوحدة
          </a>
          <a 
            href="/unit1/lesson2" 
            className="px-12 py-5 bg-blue-600 text-white rounded-4xl text-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
          >
            الدرس التالي: فئات المجتمع
          </a>
        </footer>
      </div>
    </div>
  );
}