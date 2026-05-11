export default function Unit3() {
  const lessons = [
    { 
      id: 1, 
      title: "الزراعة والري", 
      desc: "استكشاف إبداع المسلمين في بناء السدود، شق الترع، ونظام مقياس النيل العادل.",
      // صورة حقول زراعية ونظام ري مفعّلة
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      path: "/unit3/lesson1",
      accent: "border-emerald-500",
      tag: "تنمية"
    },
    { 
      id: 2, 
      title: "الصناعة وطوائف الحرف", 
      desc: "براعة المسلمين في الصناعات اليدوية ودور طوائف الحرف في تنظيم المهن وحماية الحرفيين.",
      // صورة حرف يدوية ومنسوجات مفعّلة
      image: "https://images.unsplash.com/photo-1617103023988-f66a1032305a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      path: "/unit3/lesson2",
      accent: "border-amber-500",
      tag: "إنتاج"
    },
    { 
      id: 3, 
      title: "التجارة والتبادل الثقافي", 
      desc: "كيف ساهمت أخلاق التجار المسلمين في نشر الإسلام والازدهار الاقتصادي حول العالم.",
      // صورة أسواق وقوافل تجارية مفعّلة
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      path: "/unit3/lesson3",
      accent: "border-blue-500",
      tag: "تبادل"
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFEFF] py-12 px-6 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm font-bold text-slate-400">
          <a href="/units" className="hover:text-indigo-600 transition-colors">الوحدات</a>
          <span>/</span>
          <span className="text-indigo-600 font-black tracking-wide text-base">منصة ملك</span>
        </nav>

        {/* رأس الصفحة */}
        <header className="mb-16 relative">
          <div className="inline-block px-5 py-2 bg-indigo-50 text-indigo-600 rounded-2xl text-lg font-bold mb-6 shadow-sm border border-indigo-100">
            الوحدة الثالثة
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            المظاهر <span className="text-indigo-600 italic">الاقتصادية</span> <br />
            في منصة <span className="text-blue-600">ملك</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium mt-6 max-w-2xl leading-relaxed">
            استكشف النظام الاقتصادي المتكامل الذي بنته الحضارة الإسلامية لتحقيق الاكتفاء والازدهار.
          </p>
        </header>

        {/* قائمة الدروس */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => (
            <div 
              key={lesson.id} 
              className="group bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden hover:border-indigo-200 transition-all duration-300 hover:-translate-y-2"
            >
              {/* حاوية الصورة مع دعم التفعيل */}
              <div className="h-48 overflow-hidden relative bg-slate-200">
                <img 
                  src={lesson.image} 
                  alt={lesson.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-4 right-6">
                  <span className="px-3 py-1 bg-indigo-600 text-white text-sm font-bold rounded-lg shadow-md">
                    الدرس {lesson.id}
                  </span>
                </div>
              </div>

              {/* محتوى البطاقة */}
              <div className={`p-8 border-r-8 ${lesson.accent}`}>
                <h2 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
                  {lesson.title}
                </h2>
                <p className="text-base text-slate-500 font-medium leading-relaxed mb-6">
                  {lesson.desc}
                </p>
                <a 
                  href={lesson.path} 
                  className="inline-flex items-center gap-2 text-lg font-bold text-indigo-600 hover:gap-4 transition-all"
                >
                  ابدأ الدرس <span>←</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* قسم التحفيز والاختبار */}
        <section className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-right">
              <h2 className="text-3xl font-black mb-4">هل أنت مستعد لتحدي ملك؟</h2>
              <p className="text-lg font-medium text-slate-400 max-w-lg">
                حان الوقت لتثبيت معلوماتك الاقتصادية من خلال الاختبار الشامل للوحدة الثالثة.
              </p>
            </div>
            <a 
              href="/exam-unit3" 
              className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xl font-bold transition-all shadow-xl active:scale-95 flex items-center gap-3 whitespace-nowrap"
            >
              دخول الاختبار 📝
            </a>
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full"></div>
        </section>

      </div>
    </div>
  );
}