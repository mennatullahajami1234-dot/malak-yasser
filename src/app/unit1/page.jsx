export default function Unit1() {
  const lessons = [
    { 
      id: 1, 
      title: "المبادئ والقيم الاجتماعية", 
      desc: "استكشاف قيم المساواة، التكافل، وحرية الاعتقاد والتعبير.",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=400",
      path: "/unit1/lesson1" 
    },
    { 
      id: 2, 
      title: "فئات المجتمع الإسلامي", 
      desc: "التعرف على انصهار العرب والموالي وأهل الذمة في نسيج واحد.",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=400",
      path: "/unit1/lesson2" 
    },
    { 
      id: 3, 
      title: "مكانة المرأة في الإسلام", 
      desc: "دور المرأة العلمي والسياسي ونماذج نسائية غيرت التاريخ.",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400",
      path: "/unit1/lesson3" 
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFEFF] py-12 px-6 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* رأس الصفحة - حجم متزن واحترافي */}
        <header className="mb-16 relative">
          <div className="inline-block px-5 py-2 bg-blue-50 text-blue-600 rounded-2xl text-lg font-bold mb-6 shadow-sm">
            الوحدة الأولى
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            المظاهر <span className="text-blue-600 italic">الاجتماعية</span> <br />
            للحضارة الإسلامية
          </h1>
          <p className="text-xl text-slate-500 font-medium mt-6 max-w-2xl leading-relaxed">
            رحلة لاستكشاف كيف بنى المسلمون مجتمعاً قائماً على العدل والتراحم والمساواة بين جميع الفئات.
          </p>
        </header>

        {/* قائمة الدروس - بطاقات احترافية متناسقة */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => (
            <div 
              key={lesson.id} 
              className="group bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden hover:border-blue-200 transition-all duration-300"
            >
              {/* صورة الدرس */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={lesson.image} 
                  alt={lesson.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-4 right-6">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm font-bold rounded-lg shadow-md">
                    الدرس {lesson.id}
                  </span>
                </div>
              </div>

              {/* محتوى البطاقة */}
              <div className="p-8">
                <h2 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                  {lesson.title}
                </h2>
                <p className="text-base text-slate-500 font-medium leading-relaxed mb-6">
                  {lesson.desc}
                </p>
                <a 
                  href={lesson.path} 
                  className="inline-flex items-center gap-2 text-lg font-bold text-blue-600 hover:gap-4 transition-all"
                >
                  ابدأ الدرس <span>←</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* قسم التحفيز - ألوان متناسقة وحجم مريح */}
        <section className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-right">
              <h2 className="text-3xl font-black mb-4">هل أنت مستعد للتحدي؟</h2>
              <p className="text-lg font-medium text-slate-400 max-w-lg">
                بمجرد انتهائك من دروس الوحدة، يمكنك دخول الاختبار الشامل لتقييم مهاراتك.
              </p>
            </div>
            <a 
              href="/exam" 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xl font-bold transition-all shadow-lg active:scale-95 flex items-center gap-3"
            >
              دخول الاختبار 📝
            </a>
          </div>
          {/* زخرفة خلفية هادئة */}
          <div className="absolute top-0 left-0 w-full h-full bg-blue-500/5 -rotate-12 translate-y-12"></div>
        </section>

      </div>
    </div>
  );
}