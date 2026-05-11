export default function Unit3Lesson1() {
  const economicThemes = [
    {
      title: "تطور الزراعة والري",
      desc: "اهتمام المسلمون بحفر القنوات، بناء السدود، وإقامة المقاييس على الأنهار (مثل مقياس النيل بجزيرة الروضة).",
      icon: "🌾",
      color: "border-emerald-600 bg-emerald-50",
      textColor: "text-emerald-700"
    },
    {
      title: "ازدهار الصناعة",
      desc: "براعة المسلمين في صناعات متعددة، مثل المنسوجات الحريرية، الزجاج، والخزف، بفضل توافر المواد الخام.",
      icon: "🏭",
      color: "border-amber-600 bg-amber-50",
      textColor: "text-amber-700"
    },
    {
      title: "نشاط التجارة",
      desc: "حركة تجارية واسعة برياً وبحرياً، بفضل الموقع الجغرافي المتميز وتأمين الطرق وبناء الخانات (الفنادق).",
      icon: "🚢",
      color: "border-cyan-600 bg-cyan-50",
      textColor: "text-cyan-700"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20 px-6 text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-12 flex items-center gap-4 text-xl font-bold text-slate-400">
          <a href="/units" className="hover:text-emerald-600 transition-colors">الوحدات</a>
          <span>/</span>
          <a href="/unit3" className="hover:text-emerald-600 transition-colors">الوحدة الثالثة</a>
          <span>/</span>
          <span className="text-emerald-600 font-black">الدرس الأول</span>
        </nav>

        {/* Header - عنوان ضخم وواضح */}
        <header className="mb-20">
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 leading-tight italic">
            المظاهر <span className="text-emerald-600">الاقتصادية</span>
          </h1>
          <div className="h-3 w-40 bg-emerald-600 rounded-full mb-10"></div>
        </header>

        {/* Educational Objectives - الأهداف التعليمية */}
        <section className="bg-slate-900 rounded-[3rem] p-12 mb-20 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-8 flex items-center gap-4 italic text-emerald-400">
              <span className="text-5xl">🎯</span> الأهداف التعليمية
            </h2>
            <ul className="space-y-6 text-2xl font-bold leading-relaxed opacity-90">
              <li className="flex items-start gap-4">
                <span className="text-emerald-500 text-3xl">●</span>
                استنتاج العوامل التي أدت إلى ازدهار الحياة الاقتصادية في الحضارة الإسلامية.
              </li>
              <li className="flex items-start gap-4">
                <span className="text-emerald-500 text-3xl">●</span>
                توضيح جهود المسلمين في تطوير الزراعة والصناعة وبناء النظام المالي.
              </li>
            </ul>
          </div>
          {/* زخرفة خلفية هادئة */}
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-500/20 blur-[80px] rounded-full"></div>
        </section>

        {/* Lesson Content - شبكة القيم الاقتصادية */}
        <main className="space-y-12">
          <h2 className="text-5xl font-black text-slate-800 mb-12 text-center">أعمدة النظام الاقتصادي الإسلامي</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {economicThemes.map((item, index) => (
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
          <div className="mt-20 p-12 bg-white border-2 border-slate-100 rounded-[4rem] shadow-sm flex flex-col md:flex-row items-center gap-12 group">
            <div className="flex-1">
              <h3 className="text-4xl font-black text-slate-900 mb-8 italic flex items-center gap-4">
                <span className="text-emerald-600">🏛️</span> الميزة التنافسية للاقتصاد الإسلامي
              </h3>
              <p className="text-2xl text-slate-600 leading-loose font-medium">
                تميز النظام الاقتصادي الإسلامي بارتباطه الوثيق بالمبادئ الأخلاقية (كالأمانة، والعدل، ومنع الاحتكار)، 
                مما جعل النشاط الاقتصادي سبيلاً لتحقيق التنمية وخدمة المجتمع تحت رقابة دقيقة وضوابط فقهية عادلة.
              </p>
            </div>
            <div className="w-full md:w-1/3 h-64 bg-emerald-50 rounded-[3rem] flex items-center justify-center text-9xl group-hover:scale-105 transition-transform duration-500">
               💰
            </div>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 border-t-2 border-slate-100 pt-16 font-black">
          <a href="/units" className="text-2xl text-slate-400 hover:text-slate-900 transition-colors">
            ← العودة للوحدات
          </a>
          <a 
            href="/unit3/lesson2" 
            className="px-12 py-5 bg-emerald-600 text-white rounded-4xl text-2xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95 flex items-center gap-3"
          >
            الدرس التالي: بيت المال
          </a>
        </footer>
      </div>
    </div>
  );
}