export default function PoliticalEvolution() {
  const politicalStages = [
    {
      title: "عهد النبي ﷺ",
      desc: "وضع الرسول ﷺ أول نظام سياسي منظم، حيث كان القائد والحاكم، وأرسى قواعد الشورى والمساواة والعدل.",
      icon: "🕌",
      image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?q=80&w=600&auto=format&fit=crop",
      color: "border-blue-600 bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      title: "عهد الخلفاء الراشدين",
      desc: "استمر العمل بمبدأ الشورى في اختيار الحاكم، وبدأت الدولة في التوسع وتطوير الأنظمة الإدارية لمواكبة احتياجات المجتمع.",
      icon: "📜",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop",
      color: "border-indigo-600 bg-indigo-50",
      textColor: "text-indigo-700"
    },
    {
      title: "نظام الدولة الحديث",
      desc: "التحول من النظام القبلي القائم على العصبية إلى نظام الدولة القائم على القانون والمواطنة والمؤسسات.",
      icon: "🏛️",
      image: "https://images.unsplash.com/photo-1541810270-529068078330?q=80&w=600&auto=format&fit=crop",
      color: "border-cyan-600 bg-cyan-50",
      textColor: "text-cyan-700"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-8 flex items-center gap-3 text-lg font-bold text-slate-400">
          <a href="/units" className="hover:text-blue-600 transition-colors">الوحدات</a>
          <span>/</span>
          <a href="/unit2" className="hover:text-blue-600 transition-colors">الوحدة الثانية</a>
          <span>/</span>
          <span className="text-blue-600">الدرس الأول</span>
        </nav>

        {/* Header - تصميم متزن واحترافي */}
        <header className="mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight italic">
            تطور النظام <span className="text-blue-600">السياسي</span>
          </h1>
          <div className="h-2 w-32 bg-blue-600 rounded-full mb-8"></div>
        </header>

        {/* Educational Objectives - الأهداف التعليمية */}
        <section className="bg-slate-900 rounded-[2.5rem] p-10 mb-16 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-6 flex items-center gap-4 italic text-blue-400">
              <span className="text-4xl">🎯</span> الأهداف التعليمية
            </h2>
            <ul className="space-y-4 text-xl font-bold leading-relaxed opacity-90">
              <li className="flex items-start gap-3">
                <span className="text-blue-500">●</span>
                تتبع مراحل تحول الحكم من النظام القبلي إلى نظام الدولة المنظم.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500">●</span>
                استنتاج القواعد السياسية التي أرساها النبي ﷺ في قيادة الدولة.
              </li>
            </ul>
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full"></div>
        </section>

        {/* Lesson Content - مراحل التطور مع الصور */}
        <main className="space-y-12">
          <h2 className="text-4xl font-black text-slate-800 mb-10 text-center">رحلة تطور نظام الحكم</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {politicalStages.map((item, index) => (
              <div 
                key={index} 
                className={`rounded-[2.5rem] border-t-12 shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-3 ${item.color}`}
              >
                {/* صورة توضيحية لكل مرحلة */}
                <div className="h-44 w-full overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
                <div className="p-8 text-center">
                  <div className="text-5xl mb-6">{item.icon}</div>
                  <h3 className={`text-2xl font-black mb-4 ${item.textColor}`}>
                    {item.title}
                  </h3>
                  <p className="text-lg font-bold text-slate-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Explanation Section */}
          <div className="mt-16 p-10 bg-white border-2 border-slate-100 rounded-[3rem] shadow-sm">
            <h3 className="text-3xl font-black text-slate-900 mb-6 italic">التحول الجوهري</h3>
            <p className="text-xl text-slate-600 leading-loose font-medium">
              بفضل الحضارة الإسلامية، انتقل المجتمع العربي من <span className="text-blue-600 font-black">"النظام القبلي"</span> القائم على العصبية والارتباط بالقبيلة، إلى <span className="text-indigo-600 font-black">"نظام الدولة"</span> القائم على المؤسسات، الشورى، والمواطنة، مما جعلها نموذجاً سياسياً متطوراً سبق عصره.
            </p>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="mt-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t-2 border-slate-100 pt-12">
          <a href="/unit2" className="text-xl font-black text-slate-400 hover:text-slate-900 transition-colors">
            ← العودة للوحدة الثانية
          </a>
          <a 
            href="/unit2/lesson2" 
            className="px-10 py-4 bg-blue-600 text-white rounded-3xl text-xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
          >
            الدرس التالي: عناصر النظام 
          </a>
        </footer>
      </div>
    </div>
  );
}