"use client";

export default function TechLesson2Topic4() {
  
  const finishLesson2 = () => {
    // 1. تخزين إتمام الدرس الثاني في ذاكرة المتصفح
    localStorage.setItem('tech_lesson2_completed', 'true');
    
    // 2. توجيه المستخدم لصفحة الفهرس الرئيسية للمحور التقني
    window.location.href = '/courses/technical';
  };

  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 02 / TOPIC 04</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">الخلاصة: كيف تختار عدستك؟ 🎯</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          دلوقتي بعد ما عرفنا أنواع العدسات، القرار بقا أسهل. الاختيار دايماً بيعتمد على الهدف من الصورة اللي بتصوريها.
        </p>

        {/* جدول الملخص السريع */}
        <div className="overflow-hidden border-2 border-[#1A1A40] rounded-2xl mb-12 shadow-sm">
          <table className="w-full text-right border-collapse">
            <thead className="bg-[#1A1A40] text-white">
              <tr>
                <th className="p-4 border-b border-blue-800">المهمة</th>
                <th className="p-4 border-b border-blue-800">العدسة المثالية</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr className="border-b">
                <td className="p-4 font-bold italic">بورتريه وأشخاص</td>
                <td className="p-4 text-blue-700">Prime Lens (50mm / 85mm)</td>
              </tr>
              <tr className="border-b bg-slate-50">
                <td className="p-4 font-bold italic">مناظر طبيعية وعمارة</td>
                <td className="p-4 text-blue-700">Wide Angle (16mm - 24mm)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-bold italic">رياضة وحياة برية</td>
                <td className="p-4 text-blue-700">Telephoto Zoom (70-200mm)</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 font-bold italic">تغطية أحداث سريعة</td>
                <td className="p-4 text-blue-700">Standard Zoom (24-70mm)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* كارت التميز */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-900 text-white p-10 rounded-[2.5rem] shadow-2xl text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <h2 className="text-3xl font-black mb-4">🏆 أحسنتِ يا مبدعة!</h2>
          <p className="text-lg opacity-90 leading-relaxed mb-0">
            لقد أنهيتِ بنجاح الدرس الثاني الخاص بالعدسات. <br/>
            بمجرد الضغط على الزر أدناه، سيتم فتح **الدرس الثالث: أساسيات تعديل الصور**.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-2/topic-3" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        {/* زرار إنهاء الدرس الثاني الفعال */}
        <button 
          onClick={finishLesson2}
          className="bg-[#1A1A40] text-white px-12 py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-[0_10px_20px_rgba(26,26,64,0.3)] font-bold text-lg flex items-center gap-3 group"
        >
          <span>إتمام الدرس الثاني</span>
          <span className="group-hover:translate-x-[-5px] transition-transform">✅</span>
        </button>
      </div>

    </main>
  );
}