export default function Lesson2() {
  const groups = [
    { 
      name: 'العرب', 
      desc: 'القبائل التي انطلقت من شبه الجزيرة العربية وحملت رسالة الإسلام ونشرتها في مختلف البقاع.',
      icon: '🕌',
      image: 'https://images.unsplash.com/photo-1511733847602-c4cd7465cc90?auto=format&fit=crop&q=80&w=400',
      color: 'border-blue-600'
    },
    { 
      name: 'الموالي', 
      desc: 'العناصر غير العربية (مثل الفرس والروم) الذين دخلوا الإسلام وساهموا بمهاراتهم في بناء الحضارة.',
      icon: '📜',
      image: 'https://images.unsplash.com/photo-1541810270-529068078330?auto=format&fit=crop&q=80&w=400',
      color: 'border-indigo-600'
    },
    { 
      name: 'أهل الذمة', 
      desc: 'المسيحيون واليهود الذين عاشوا في الدولة الإسلامية وكفل لهم الإسلام الحماية وحرية العبادة.',
      icon: '🤝',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=400',
      color: 'border-cyan-600'
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-6 text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm font-bold text-slate-400">
          <a href="/units" className="hover:text-blue-600">الوحدات</a>
          <span>/</span>
          <a href="/unit1" className="hover:text-blue-600">الوحدة الأولى</a>
          <span>/</span>
          <span className="text-blue-600 font-black tracking-wide">تطبيق ملك</span>
        </nav>

        {/* Header - حجم متوسط */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            فئات المجتمع في <span className="text-blue-600 italic font-black">ملك</span>
          </h1>
          <p className="text-lg text-slate-500 font-bold mt-4 max-w-2xl">
            تكون المجتمع الإسلامي من ثلاث فئات رئيسية انصهرت معاً لبناء حضارة إنسانية عظيمة.
          </p>
        </header>

        {/* Cards Grid - توزيع احترافي وحجم خط مريح */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {groups.map((group, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-3xl border-2 border-slate-50 shadow-lg shadow-slate-100 overflow-hidden group transition-all duration-300 hover:border-blue-200`}
            >
              <div className="h-44 overflow-hidden relative">
                <img 
                  src={group.image} 
                  alt={group.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-4xl">{group.icon}</span>
              </div>

              <div className={`p-6 border-r-8 ${group.color}`}>
                <h2 className="text-2xl font-black text-slate-900 mb-3">{group.name}</h2>
                <p className="text-base text-slate-600 font-bold leading-relaxed">
                  {group.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Box */}
        <section className="mt-16 p-8 bg-slate-900 rounded-[2.5rem] text-white">
          <h3 className="text-xl font-black mb-4 flex items-center gap-2">
            <span className="text-blue-400 font-black italic">ملك</span> معلومة إضافية:
          </h3>
          <p className="text-lg font-medium opacity-80 leading-relaxed">
            لم تكن هناك تفرقة بين هذه الفئات؛ فالمساواة والعدل كانا الركن الأساسي الذي قامت عليه الدولة، مما جعل الجميع يساهم في رقي المجتمع.
          </p>
        </section>

        {/* Footer Navigation */}
        <footer className="mt-16 flex justify-between items-center border-t border-slate-100 pt-8">
          <a href="/unit1/lesson1" className="text-lg font-bold text-slate-400 hover:text-slate-900">
            ← الدرس السابق
          </a>
          <a 
            href="/unit1/lesson3" 
            className="px-8 py-3 bg-blue-600 text-white rounded-xl text-lg font-bold shadow-md hover:bg-blue-700 transition-all active:scale-95"
          >
            مكانة المرأة
          </a>
        </footer>

      </div>
    </div>
  );
}