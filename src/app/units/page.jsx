// مصفوفة البيانات الخاصة بالوحدات التعليمية
const UNIT_DATA = [
  {
    id: 1,
    title: "المظاهر الاجتماعية",
    description: "استكشاف المبادئ والقيم، فئات المجتمع، ومكانة المرأة في الحضارة الإسلامية.",
    accentColor: "blue", // لون الهوية الأساسي لتطبيق ملك
    path: "/unit1",
    icon: "👥",
    lessonsCount: 3
  },
  {
    id: 2,
    title: "المظاهر السياسية",
    description: "التعرف على تطور النظام السياسي من نظام القبيلة إلى نظام الدولة والدواوين.",
    accentColor: "indigo",
    path: "/unit2",
    icon: "🏛️",
    lessonsCount: 2
  },
  {
    id: 3,
    title: "المظاهر الاقتصادية",
    description: "دراسة تطور الزراعة، الصناعة، وأثر أخلاق التجار في ازدهار التجارة.",
    accentColor: "cyan",
    path: "/unit3",
    icon: "💰",
    lessonsCount: 3
  }
];

// مكون بطاقة الوحدة التعليمية
const UnitCard = ({ unit }) => {
  // تحديد الألوان ديناميكياً بناءً على accentColor
  const colorMap = {
    blue: "bg-blue-600 hover:bg-blue-700 shadow-blue-100 border-blue-100",
    indigo: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100 border-indigo-100",
    cyan: "bg-cyan-600 hover:bg-cyan-700 shadow-cyan-100 border-cyan-100",
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-3xl">
      {/* الجزء العلوي الملون */}
      <div className={`h-40 flex items-center justify-center text-7xl transition-transform duration-500 group-hover:scale-110 ${colorMap[unit.accentColor].split(' ')[0]}`}>
        <span className="drop-shadow-2xl">{unit.icon}</span>
      </div>
      
      {/* محتوى البطاقة */}
      <div className="p-8 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-black text-gray-800 leading-tight">
            {unit.title}
          </h2>
          <span className="text-xs font-bold px-3 py-1 bg-gray-100 text-gray-500 rounded-full">
            {unit.lessonsCount} دروس
          </span>
        </div>
        
        <p className="text-gray-500 leading-relaxed mb-8 flex-grow italic">
          {unit.description}
        </p>
        
        <a
          href={unit.path}
          className={`w-full py-4 rounded-2xl text-white font-black text-lg transition-all duration-300 transform active:scale-95 text-center shadow-lg ${colorMap[unit.accentColor]}`}
        >
          دخول الوحدة
        </a>
      </div>
    </div>
  );
};

export default function UnitsPage() {
  return (
    <div className="min-h-screen bg-[#fcfdfe] py-16 px-6 lg:px-12 text-right selection:bg-blue-100 selection:text-blue-900" dir="rtl">
      
      {/* Header Section */}
      <header className="max-w-6xl mx-auto text-center mb-20">
        <nav className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          تطبيق ملك التعليمي
        </nav>
        
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight">
          وحدات مادة <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-l from-blue-600 to-indigo-600">
            الحضارة الإسلامية
          </span>
        </h1>
        
        <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
          مرحباً بك في تطبيق <span className="font-bold text-blue-600">ملك</span>. 
          اختر رحلتك التعليمية اليوم واستكشف عظمة التاريخ الإسلامي بأسلوب عصري.
        </p>
      </header>

      {/* Units Grid */}
      <main className="max-w-7xl mx-auto grid gap-10 md:grid-cols-3">
        {UNIT_DATA.map((unit) => (
          <UnitCard key={unit.id} unit={unit} />
        ))}
      </main>

      {/* Statistics Footer */}
      <footer className="max-w-4xl mx-auto mt-32 relative">
        <div className="absolute inset-0 bg-blue-600 blur-[120px] opacity-10 rounded-full"></div>
        <div className="relative p-10 bg-white/80 backdrop-blur-md rounded-[2.5rem] border border-blue-50 flex flex-col md:flex-row justify-between items-center gap-10 shadow-xl shadow-blue-900/5">
          <div className="text-center md:text-right">
            <span className="block text-5xl font-black text-blue-900">03</span>
            <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">وحدات رئيسية</span>
          </div>
          
          <div className="h-16 w-px bg-gray-100 hidden md:block"></div>
          
          <div className="text-center">
            <div className="text-2xl font-black text-blue-600 mb-1 tracking-tighter">تطبيق مـلك</div>
            <div className="text-gray-400 text-sm">تجربة تعليمية ذكية</div>
          </div>
          
          <div className="h-16 w-px bg-gray-100 hidden md:block"></div>

          <div className="text-center md:text-left">
            <span className="block text-5xl font-black text-blue-900">08</span>
            <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">دروس تفاعلية</span>
          </div>
        </div>
      </footer>
    </div>
  );
}