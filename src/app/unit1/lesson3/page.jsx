export default function Lesson3() {
  const rights = [
    { title: "حق الميراث", icon: "💰" },
    { title: "إدارة الأموال", icon: "📈" },
    { title: "التعليم والعمل", icon: "🎓" },
    { title: "المشاركة السياسية", icon: "🗳️" }
  ];

  const figures = [
    {
      name: "مريم الأسطرلابي",
      title: "عالمة الفلك والذكاء",
      desc: "عالمة عبقرية برعت في العلوم الفلكية وصناعة آلات رصد النجوم، مما ساهم في تطور الملاحة.",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400",
      role: "العلوم والفلك"
    },
    {
      name: "شجر الدر",
      title: "الحنكة والسياسة",
      desc: "أظهرت ذكاءً تاريخياً بإخفاء خبر وفاة زوجها للحفاظ على تماسك الجيش ومعنويات الجنود في المعركة.",
      image: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&q=80&w=400",
      role: "الإدارة والسياسة"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation - حجم خط متوسط */}
        <nav className="mb-8 flex items-center gap-2 text-sm font-bold text-slate-400">
          <a href="/units" className="hover:text-purple-600">الوحدات</a>
          <span>/</span>
          <a href="/unit1" className="hover:text-purple-600">الوحدة الأولى</a>
          <span>/</span>
          <span className="text-purple-600">الدرس الثالث</span>
        </nav>

        {/* Header - حجم متوسط متزن */}
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            مكانة <span className="text-purple-600">المرأة</span> في الإسلام
          </h1>
          <div className="h-1.5 w-24 bg-purple-600 rounded-full mt-4"></div>
        </header>

        {/* Rights Section - بطاقات بحجم معقول */}
        <section className="mb-20">
          <h2 className="text-2xl font-black text-slate-800 mb-8 border-r-4 border-purple-600 pr-4">تغيير جذري في الحقوق</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {rights.map((right, index) => (
              <div key={index} className="bg-purple-50 p-6 rounded-2xl text-center hover:shadow-md transition-all">
                <div className="text-4xl mb-3">{right.icon}</div>
                <h3 className="text-lg font-bold text-purple-900">{right.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Figures Section - تصميم متناسق */}
        <section>
          <h2 className="text-2xl font-black text-slate-800 mb-10">نماذج نسائية بارزة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {figures.map((figure, index) => (
              <div key={index} className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden group hover:border-purple-200 transition-all">
                <div className="h-48 overflow-hidden">
                  <img src={figure.image} alt={figure.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full mb-3 inline-block">
                    {figure.role}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mb-1">{figure.name}</h3>
                  <p className="text-base text-slate-600 leading-relaxed font-medium">
                    {figure.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Navigation - أزرار بحجم طبيعي */}
        <footer className="mt-20 flex justify-center border-t border-slate-100 pt-10">
          <a 
            href="/exam" 
            className="px-10 py-4 bg-blue-600 text-white rounded-xl text-lg font-bold shadow-lg hover:bg-blue-700 transition-all active:scale-95"
          >
            اختبر معلوماتك 📝
          </a>
        </footer>
      </div>
    </div>
  );
}