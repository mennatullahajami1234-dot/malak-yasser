import React from 'react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#FAFBFF] overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
      
      {/* Hero Section - تصميم انسيابي حديث */}
      <section className="relative pt-32 pb-20 px-6 lg:px-12 overflow-hidden">
        {/* خلفية فنية (Abstract Background) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] right-[-10%] w-125 h-125 bg-blue-200/30 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[10%] left-[-5%] w-100 h-100 bg-indigo-100/40 blur-[100px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Badge شعار صغير */}
          <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 bg-white/80 backdrop-blur-md border border-blue-100 shadow-sm rounded-full transform transition hover:scale-105 cursor-default">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
            </span>
            <span className="text-sm font-bold text-blue-900">مستقبل التعليم الرقمي بين يديك</span>
          </div>

          {/* العنوان الرئيسي بمؤثرات بصرية */}
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
            تطبيق <span className="relative inline-block text-blue-600 italic">
              ملك
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-blue-200/60" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </span> التعليمي <br />
            <span className="text-slate-800 text-5xl md:text-7xl mt-4 block font-extrabold tracking-normal">لإتقان الحضارة الإسلامية</span>
          </h1>

          <p className="max-w-2xl text-xl text-slate-500 mb-12 leading-relaxed font-medium">
            رحلة معرفية فريدة تجمع بين أصالة التاريخ وتقنيات العصر. استكشف المظاهر الاجتماعية والسياسية والاقتصادية بذكاء وتفاعل لا حدود له.
          </p>

          {/* أزرار الإجراءات */}
          <div className="flex flex-col sm:flex-row gap-6 w-full max-w-lg justify-center items-center">
            <a 
              href="/units" 
              className="group relative px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl overflow-hidden transition-all hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-200 active:scale-95"
            >
              <span className="relative z-10">ابدأ رحلتك الآن</span>
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </a>
            
            <a 
              href="#features" 
              className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-bold text-lg hover:bg-slate-50 hover:border-blue-100 transition-all active:scale-95"
            >
              اكتشف المميزات
            </a>
          </div>
        </div>
      </section>

      {/* قسم المميزات - تصميم شبكي احترافي */}
      <section id="features" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-right">
            <h2 className="text-4xl font-black text-slate-900 mb-4">لماذا يختار الطلاب ملك؟</h2>
            <p className="text-slate-500 text-lg font-medium">بنينا المنصة لتكون أكثر من مجرد كتاب إلكتروني</p>
          </div>
          <div className="h-1 w-24 bg-blue-600 rounded-full hidden md:block"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-50 shadow-xl shadow-slate-100/50 hover:shadow-blue-900/5 transition-all duration-500 hover:-translate-y-2">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-inner">
              🛡️
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4 italic">مبادئ وقيم</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              نغوص في أعماق المجتمع الإسلامي لنشرح قيم المساواة، التكافل الاجتماعي، وحرية الاعتقاد بأسلوب يمس القلوب والعقول.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group p-10 bg-blue-600 rounded-[2.5rem] shadow-2xl shadow-blue-200 transition-all duration-500 hover:-translate-y-2">
            <div className="w-16 h-16 bg-white/20 text-white rounded-2xl flex items-center justify-center text-3xl mb-8 backdrop-blur-sm shadow-inner">
              ⚖️
            </div>
            <h3 className="text-2xl font-black text-white mb-4 italic">نظام سياسي ذكي</h3>
            <p className="text-blue-50 leading-relaxed font-medium">
              شرح تفاعلي لتطور نظام الحكم من الخلافة إلى الدواوين، مع تسليط الضوء على تطور القضاء والجيش والأسطول البحري.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-50 shadow-xl shadow-slate-100/50 hover:shadow-blue-900/5 transition-all duration-500 hover:-translate-y-2">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500 shadow-inner">
              🌱
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4 italic">نهضة اقتصادية</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              تعرف على عبقرية المسلمين في الزراعة (مقياس النيل) والصناعة، وكيف نشر التجار الإسلام بأخلاقهم في أقاصي الأرض.
            </p>
          </div>
        </div>
      </section>

      {/* قسم إحصائيات سريع */}
      <section className="pb-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-slate-900 rounded-[3rem] p-12 flex flex-col md:flex-row justify-around items-center gap-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-50%] left-[-10%] w-100 h-100 bg-blue-500 blur-[100px] rounded-full"></div>
            </div>
            
            <div className="relative">
                <span className="block text-5xl font-black text-white mb-2 italic tracking-tighter">03</span>
                <span className="text-blue-400 font-bold text-sm uppercase tracking-widest">وحدات دراسية</span>
            </div>
            <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
            <div className="relative">
                <span className="block text-5xl font-black text-white mb-2 italic tracking-tighter">08</span>
                <span className="text-blue-400 font-bold text-sm uppercase tracking-widest">دروس تفاعلية</span>
            </div>
            <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
            <div className="relative">
                <span className="block text-2xl font-black text-white italic">تطبيق ملك</span>
                <span className="text-slate-500 font-bold text-sm uppercase tracking-widest">اختيارك الأول للتفوق</span>
            </div>
        </div>
      </section>
    </main>
  );
}