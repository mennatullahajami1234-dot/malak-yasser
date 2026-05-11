export default function AboutPage() {
  const siteFeatures = [
    {
      title: "الصفحة الرئيسية",
      desc: "اكتشف واجهة تطبيق ملك والرسالة التعليمية التي نقدمها.",
      icon: "🏠",
      image: "https://images.unsplash.com/photo-1454165833767-027ffea10c3b?auto=format&fit=crop&q=80&w=400",
      path: "/"
    },
    {
      title: "الوحدات الدراسية",
      desc: "رحلة معرفية عبر المظاهر الاجتماعية والسياسية والاقتصادية.",
      icon: "📚",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400",
      path: "/units"
    },
    {
      title: "الاختبار التفاعلي",
      desc: "قياس مستوى الفهم من خلال تحدي الـ 8 أسئلة الذكي.",
      icon: "📝",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400",
      path: "/exam"
    },
    {
      title: "دليل الموقع",
      desc: "خريطة بصرية شاملة تسهل وصولك لكل ركن في المنصة.",
      icon: "🗺️",
      image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=400",
      path: "/about"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFEFF] py-24 px-6 text-right relative overflow-hidden" dir="rtl">
      
      {/* عناصر ديكورية خلفية لإضافة تميز */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-50 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* العنوان الرئيسي - ضخم ومميز */}
        <div className="text-center mb-28">
          <h1 className="text-7xl md:text-9xl font-black text-slate-900 mb-8 italic tracking-tighter">
            دليل <span className="text-blue-600 drop-shadow-sm">مـلك</span>
          </h1>
          <div className="h-2 w-48 bg-blue-600 mx-auto rounded-full mb-8"></div>
          <p className="text-3xl text-slate-500 font-bold max-w-3xl mx-auto leading-relaxed">
            تعرف على هيكلية المنصة وكيف تمنحك تجربة تعليمية فريدة.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-stretch">
          
          {/* بطاقة "عن المنصة" المطورة مع صورة خلفية خفيفة */}
          <div className="relative group overflow-hidden bg-blue-600 rounded-[4rem] p-12 md:p-16 text-white shadow-2xl shadow-blue-200 flex flex-col justify-center">
            <div className="absolute inset-0 opacity-10 group-hover:scale-110 transition-transform duration-700 bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')]"></div>
            
            <h2 className="text-6xl font-black mb-10 relative z-10">عن المنصة</h2>
            <p className="text-3xl leading-[1.8] font-bold opacity-95 relative z-10">
              تطبيق ملك ليس مجرد موقع تعليمي، بل هو تجربة بصرية متكاملة. 
              <br /><br />
              قمنا بتصميم كل زاوية لتكون <span className="underline decoration-white/40">واضحة، مكبرة، وسهلة الاستخدام</span> لتناسب تطلعاتك نحو التفوق بذكاء.
            </p>
          </div>

          {/* شبكة الصور والمحتوى */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {siteFeatures.map((item, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden hover:-translate-y-4 transition-all duration-500"
              >
                {/* منطقة الصورة */}
                <div className="h-44 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <span className="absolute bottom-4 right-6 text-5xl">{item.icon}</span>
                </div>

                {/* منطقة النص */}
                <div className="p-8">
                  <h3 className="text-3xl font-black text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xl text-slate-500 font-bold leading-snug mb-6">
                    {item.desc}
                  </p>
                  <a 
                    href={item.path} 
                    className="flex items-center gap-2 text-blue-600 text-xl font-black hover:gap-4 transition-all"
                  >
                    اكتشف الآن <span>←</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* تذييل احترافي مع شعار مكبر */}
        <footer className="mt-32 text-center relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] -z-10">
            <span className="text-[20rem] font-black italic">MALAK</span>
          </div>
          <div className="inline-flex flex-col items-center gap-4">
            <div className="px-12 py-5 bg-white border border-slate-100 shadow-xl rounded-full text-3xl font-black text-slate-400 italic">
              تطبيق ملك التعليمي 2026
            </div>
            <p className="text-slate-300 font-bold tracking-[0.5em] uppercase">The Future of Learning</p>
          </div>
        </footer>

      </div>
    </div>
  );
}