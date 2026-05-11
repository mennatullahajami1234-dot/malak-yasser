"use client";
import React, { useState } from 'react';

const MalakQuizEngine = ({ unit, onBack }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleAnswer = (selectedOption) => {
    const isCorrect = selectedOption === unit.questions[step].a;
    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    
    setTimeout(() => {
      if (step + 1 < 10) {
        setStep(s => s + 1);
        setFeedback(null);
      } else {
        setFinished(true);
      }
    }, 1500);
  };

  if (finished) {
    return (
      <div className="text-center animate-in zoom-in duration-500 py-6">
        <div className="text-7xl mb-6">🏆</div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">تهانينا يا ملك!</h2>
        <p className="text-lg text-slate-500 mb-8">لقد أكملتِ اختبار {unit.title}</p>
        <div className={`inline-block px-12 py-6 rounded-[3rem] text-white shadow-xl ${unit.color} text-6xl font-black mb-10`}>
          {score} <span className="text-2xl opacity-70">/ 10</span>
        </div>
        <div className="flex flex-col gap-4 items-center">
          <button onClick={onBack} className="px-10 py-4 bg-slate-900 text-white rounded-full text-xl font-bold hover:scale-105 transition-all">العودة للرئيسية</button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-xl hover:bg-red-50 hover:text-red-500 transition-all">✕</button>
        <div className="flex items-center gap-3">
           <div className="text-right">
              <p className="text-slate-400 font-bold text-xs">السؤال</p>
              <p className="text-slate-800 font-black text-lg">{step + 1} / 10</p>
           </div>
           <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full ${unit.color} transition-all duration-500`} style={{ width: `${((step + 1) / 10) * 100}%` }}></div>
           </div>
        </div>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-10 leading-snug">
        {unit.questions[step].q}
      </h2>

      <div className="h-16 flex items-center justify-center mb-6">
        {feedback === 'correct' && (
          <div className="bg-emerald-50 text-emerald-600 px-6 py-2 rounded-2xl text-xl font-bold animate-bounce">إجابة صحيحة ✅</div>
        )}
        {feedback === 'wrong' && (
          <div className="bg-red-50 text-red-500 px-6 py-2 rounded-2xl text-center animate-pulse">
            <span className="font-bold text-lg">إجابة خاطئة ❌</span>
            <p className="text-sm opacity-80 text-slate-500">الصح: {unit.questions[step].a}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {unit.questions[step].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(opt)}
            disabled={feedback !== null}
            className={`p-6 rounded-4xl text-right text-lg font-bold border-2 transition-all
              ${feedback === null ? 'bg-white border-slate-100 text-slate-700 hover:border-blue-300 hover:shadow-md' : 
                opt === unit.questions[step].a ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg scale-[1.02]' : 
                feedback === 'wrong' && opt !== unit.questions[step].a ? 'bg-white border-slate-50 text-slate-300' : 'bg-slate-50 border-slate-50 text-slate-300'}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default function ExamPage() {
  const [activeUnit, setActiveUnit] = useState(null);

  const units = [
    {
      id: 1, title: "عالم الزراعة", icon: "🌱", color: "bg-emerald-500",
      questions: [
        { q: "أين يوجد أشهر مقياس للنيل بناه المسلمون؟", options: ["جزيرة الروضة", "المنصورة", "أسوان", "الإسكندرية"], a: "جزيرة الروضة" },
        { q: "ما الفائدة من مقياس النيل؟", options: ["تقدير الضرائب", "توليد الكهرباء", "صيد السمك", "السباحة"], a: "تقدير الضرائب" },
        { q: "بنى المسلمون السدود لـ..", options: ["تخزين المياه", "منع السفن", "تجميل النهر", "بناء الجسور"], a: "تخزين المياه" },
        { q: "نقل المسلمون للأندلس محصول..", options: ["الأرز", "التفاح", "العنب", "القمح"], a: "الأرز" },
        { q: "تستخدم النواعير لـ..", options: ["رفع المياه", "طحن الحبوب", "صناعة الورق", "بناء السفن"], a: "رفع المياه" },
        { q: "اشتهرت بحدائقها الغناء..", options: ["قرطبة", "القاهرة", "بغداد", "مكة"], a: "قرطبة" },
        { q: "اعتمد تطوير الري على علم..", options: ["الهندسة", "الفلك", "الكيمياء", "الطب"], a: "الهندسة" },
        { q: "شق القنوات أدى لزيادة..", options: ["الأراضي الزراعية", "عدد السكان", "الأمطار", "البحار"], a: "الأراضي الزراعية" },
        { q: "الري في مصر اعتمد على..", options: ["النيل", "الآبار", "الأمطار", "البحار"], a: "النيل" },
        { q: "الدورة الزراعية تحافظ على..", options: ["جودة التربة", "كمية المياه", "سعر البذور", "نظافة الأرض"], a: "جودة التربة" }
      ]
    },
    {
      id: 2, title: "إتقان الصناعة", icon: "💎", color: "bg-orange-500",
      questions: [
        { q: "نظام يجمع أصحاب المهنة الواحدة..", options: ["طوائف الحرف", "الديوان", "الحسبة", "الجيش"], a: "طوائف الحرف" },
        { q: "المسؤول عن جودة الصناعة هو..", options: ["شيخ الطائفة", "الوزير", "القاضي", "الوالي"], a: "شيخ الطائفة" },
        { q: "صنعت الملابس الفاخرة من..", options: ["الحرير والكتان", "البلاستيك", "الخشب", "النايلون"], a: "الحرير والكتان" },
        { q: "الرمال البيضاء تستخدم لـ..", options: ["الزجاج", "الحديد", "الورق", "الملابس"], a: "الزجاج" },
        { q: "اشتهرت دمشق بصناعة..", options: ["السيوف", "السجاد", "السكر", "السفن"], a: "السيوف" },
        { q: "فن الحفر على الخشب هو..", options: ["الأرابيسك", "النحت", "الرسم", "الخزف"], a: "الأرابيسك" },
        { q: "صناعة الوراقة مرتبطة بـ..", options: ["الكتب والعلم", "البناء", "الزراعة", "الحدادة"], a: "الكتب والعلم" },
        { q: "الأساطيل هي صناعة..", options: ["السفن", "البيوت", "الأسلحة", "الملابس"], a: "السفن" },
        { q: "الفخار يصنع من..", options: ["الطين", "الرمل", "الحديد", "الخشب"], a: "الطين" },
        { q: "شيخ الطائفة وسيط بين..", options: ["الدولة والحرفيين", "التجار والشرطة", "الفلاح والملك", "المعلم والطالب"], a: "الدولة والحرفيين" }
      ]
    },
    {
      id: 3, title: "فنون التجارة", icon: "⛵", color: "bg-blue-600",
      questions: [
        { q: "انتشر الإسلام في آسيا بفضل..", options: ["أخلاق التجار", "الحروب", "السفر", "القوة"], a: "أخلاق التجار" },
        { q: "العملة الذهبية الإسلامية هي..", options: ["الدينار", "الدرهم", "الريال", "الليرة"], a: "الدينار" },
        { q: "يراقب الموازين في الأسواق..", options: ["المحتسب", "الشرطي", "الوزير", "التاجر"], a: "المحتسب" },
        { q: "الخانات كانت تستخدم لـ..", options: ["استراحة التجار", "التعليم", "العلاج", "السكن"], a: "استراحة التجار" },
        { q: "الموقع الجغرافي جعلنا وسيطاً بين..", options: ["الشرق والغرب", "الشمال والجنوب", "المدن", "القبائل"], a: "الشرق والغرب" },
        { q: "استوردنا التوابل من بلاد..", options: ["الهند", "أوروبا", "الأندلس", "روما"], a: "الهند" },
        { q: "التجارة بين المدن تسمى..", options: ["داخلية", "خارجية", "دولية", "عالمية"], a: "داخلية" },
        { q: "نشطت السفن في المحيط..", options: ["الهندي", "الهادي", "الأطلنطي", "المتجمد"], a: "الهندي" },
        { q: "تأمين الطرق أدى لـ..", options: ["ازدهار التجارة", "توقفها", "غلاء الأسعار", "قلة البضائع"], a: "ازدهار التجارة" },
        { q: "صفة التاجر المسلم هي..", options: ["الأمانة", "الطمع", "الغش", "الخداع"], a: "الأمانة" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] py-10 px-6 font-sans select-none text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        {!activeUnit ? (
          <div className="animate-in fade-in duration-1000">
            <header className="text-center mb-16">
               <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">Learning Platform</span>
               <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-4">
                  منصة <span className="text-blue-600 italic">ملك</span>
               </h1>
               <p className="text-lg text-slate-400 font-medium">مساحة الإبداع والتفوق</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {units.map((u) => (
                <button
                  key={u.id}
                  onClick={() => setActiveUnit(u)}
                  className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-50 transition-all hover:-translate-y-2 text-center"
                >
                  <div className={`w-20 h-20 ${u.color} rounded-4xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg group-hover:rotate-6 transition-transform`}>
                    {u.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">{u.title}</h2>
                  <div className="py-2 px-6 bg-slate-50 rounded-xl font-bold text-slate-500 text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors inline-block">دخول الاختبار</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-white rounded-[4rem] shadow-2xl shadow-slate-100 border border-slate-50 p-8 md:p-12 relative">
             <MalakQuizEngine unit={activeUnit} onBack={() => setActiveUnit(null)} />
          </div>
        )}
      </div>
    </div>
  );
}