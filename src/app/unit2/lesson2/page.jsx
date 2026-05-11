export default function PoliticalSystemElements() {
  const elements = [
    {
      title: "الخلافة والوزارة",
      desc: "الخلافة هي رئاسة عامة للمسلمين، والوزارة تعني معاونة الخليفة في تصريف شؤون الحكم والإدارة.",
      icon: "👑",
      // صورة تعبر عن القيادة والتراث
      image: "https://images.unsplash.com/photo-1511733847602-c4cd7465cc90?auto=format&fit=crop&q=80&w=800",
      color: "border-blue-600 bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      title: "الدواوين والقضاء",
      desc: "الدواوين بمثابة الوزارات حالياً، والقضاء نظام وضعه عمر بن الخطاب رضي الله عنه للفصل بين الناس بالعدل.",
      icon: "⚖️",
      // صورة تعبر عن العدالة والمخطوطات
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800",
      color: "border-indigo-600 bg-indigo-50",
      textColor: "text-indigo-700"
    },
    {
      title: "الجيش والأسطول",
      desc: "تأسس الجيش لحماية الدولة، وأنشئ الأسطول في عهد عثمان بن عفان لحماية الحدود البحرية من البيزنطيين.",
      icon: "🛡️",
      // صورة تعبر عن القوة والدفاع (سفن وتراث)
      image: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&q=80&w=800",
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
          <span className="text-blue-600 font-black">الدرس الثاني</span>
        </nav>

        {/* Header */}
        <header className="mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight italic">
            عناصر النظام <span className="text-blue-600">السياسي والإداري</span>
          </h1>
          <div className="h-2 w-32 bg-blue-600 rounded-full mb-8"></div>
        </header>

        {/* الأهداف التعليمية */}
        <section className="bg-slate-900 rounded-[2.5rem] p-10 mb-16 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-6 flex items-center gap-4 italic text-blue-400">
              <span className="text-4xl">🎯</span> الأهداف التعليمية
            </h2>
            <ul className="space-y-4 text-xl font-bold leading-relaxed opacity-90">
              <li className="flex items-start gap-3">
                <span className="text-blue-500">●</span>
                تحديد الأركان الرئيسية التي قامت عليها إدارة الدولة الإسلامية.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500">●</span>
                توضيح دور الجيش والأسطول في حماية حدود الدولة ونشر الأمن.
              </li>
            </ul>
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full"></div>
        </section>

        {/* Main Content Grid */}
        <main className="space-y-12">
          <h2 className="text-4xl font-black text-slate-800 mb-10 text-center italic">أركان الدولة الإسلامية</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {elements.map((item, index) => (
              <div 
                key={index} 
                className={`rounded-[2.5rem] border-t-12 shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-3 ${item.color}`}
              >
                <div className="h-52 w-full overflow-hidden bg-slate-200 relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    // إضافة أصل الصورة لضمان التحميل
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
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

          {/* Highlight Section */}
          <div className="mt-16 p-10 bg-white border-2 border-slate-100 rounded-[3rem] shadow-sm">
            <h3 className="text-3xl font-black text-slate-900 mb-6 italic">الأسطول الإسلامي ⚓</h3>
            <p className="text-xl text-slate-600 leading-loose font-medium">
              يُعد إنشاء <span className="text-blue-600 font-black">الأسطول</span> في عهد الخليفة <span className="text-indigo-600 font-black">عثمان بن عفان</span> نقلة نوعية في تاريخ الدولة، حيث ساهم في صد هجمات البيزنطيين وتأمين سواحل الدولة الإسلامية في البحر المتوسط.
            </p>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="mt-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t-2 border-slate-100 pt-12">
          <a href="/unit2/lesson1" className="text-xl font-black text-slate-400 hover:text-slate-900 transition-colors">
            ← الدرس السابق: تطور النظام
          </a>
          <a 
            href="/unit2/quiz" 
            className="px-10 py-4 bg-blue-600 text-white rounded-3xl text-xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
          >
            اختبار الوحدة الثانية 📝
          </a>
        </footer>

      </div>
    </div>
  );
}