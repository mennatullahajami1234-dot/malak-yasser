export default function Unit2() {
  const lessons = [
    { 
      id: 1, 
      title: "تطور النظام السياسي", 
      desc: "استكشاف مراحل تحول الحكم من النظام القبلي إلى بناء الدولة المنظم في عهد النبي ﷺ والخلفاء.",
      // صورة تعبر عن التراث والشورى
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1000&auto=format&fit=crop",
      path: "/unit2/lesson1" 
    },
    { 
      id: 2, 
      title: "عناصر النظام السياسي والإداري", 
      desc: "التعرف على أركان الدولة الإسلامية: الخلافة، الوزارة، الدواوين، القضاء، والجيش والأسطول.",
      // صورة تعبر عن الإدارة والتدوين
      image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
      path: "/unit2/lesson2" 
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFEFF] py-12 px-6 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm font-bold text-slate-400">
          <a href="/units" className="hover:text-indigo-600 transition-colors">الوحدات</a>
          <span>/</span>
          <span className="text-indigo-600 font-black tracking-wide text-base">تطبيق ملك</span>
        </nav>

        {/* رأس الصفحة */}
        <header className="mb-16 relative">
          <div className="inline-block px-5 py-2 bg-indigo-50 text-indigo-600 rounded-2xl text-lg font-bold mb-6 shadow-sm border border-indigo-100">
            الوحدة الثانية
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            مظاهر الحياة <span className="text-indigo-600 italic">السياسية</span> <br />
            في منصة <span className="text-blue-600 font-black">ملك</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium mt-6 max-w-2xl leading-relaxed">
            رحلة لاستكشاف النظم الإدارية والسياسية الفريدة التي أسسها المسلمون لإدارة دولتهم بكفاءة وعدل.
          </p>
        </header>

        {/* قائمة الدروس */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {lessons.map((lesson) => (
            <div 
              key={lesson.id} 
              className="group bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden hover:border-indigo-200 transition-all duration-300 hover:-translate-y-2"
            >
              {/* صورة الدرس */}
              <div className="h-64 overflow-hidden relative bg-slate-100">
                <img 
                  src={lesson.image} 
                  alt={lesson.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 right-8">
                  <span className="px-4 py-1.5 bg-indigo-600 text-white text-sm font-black rounded-xl shadow-lg">
                    الدرس {lesson.id}
                  </span>
                </div>
              </div>

              {/* محتوى البطاقة */}
              <div className="p-8 border-r-10 border-indigo-500">
                <h2 className="text-2xl font-black text-slate-800 mb-4 group-hover:text-indigo-600 transition-colors">
                  {lesson.title}
                </h2>
                <p className="text-base text-slate-500 font-medium leading-relaxed mb-8">
                  {lesson.desc}
                </p>
                <a 
                  href={lesson.path} 
                  className="inline-flex items-center gap-3 text-lg font-black text-indigo-600 hover:gap-5 transition-all"
                >
                  ابدأ الدرس الآن <span>←</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* قسم التحفيز */}
        <section className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-right">
            <div>
              <h2 className="text-3xl font-black mb-4 flex items-center gap-2">
                جاهز للاختبار يا <span className="text-blue-400 italic">ملك؟</span>
              </h2>
              <p className="text-lg font-medium text-slate-400 max-w-lg">
                بمجرد انتهائك من مراجعة نظام الخلافة والدواوين، يمكنك البدء في تحدي الوحدة الثانية.
              </p>
            </div>
            <a 
              href="/exam-unit2" 
              className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xl font-bold transition-all shadow-xl active:scale-95 flex items-center gap-3"
            >
              دخول الاختبار 📝
            </a>
          </div>
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full"></div>
        </section>

        {/* Footer */}
        <footer className="mt-24 border-t border-slate-100 pt-10 text-center">
          <p className="text-slate-400 font-bold text-sm italic">
            جميع الحقوق محفوظة لمنصة ملك التعليمية © 2026
          </p>
        </footer>

      </div>
    </div>
  );
}