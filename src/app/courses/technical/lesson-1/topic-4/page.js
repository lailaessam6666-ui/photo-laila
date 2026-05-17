"use client";

export default function TechTopic4() {
  
  const finishLesson1 = () => {
    // 1. تسجيل إتمام الدرس الأول في الـ localStorage
    localStorage.setItem('tech_lesson1_completed', 'true');
    // 2. العودة لصفحة دروس المحور التقني (الفهرس)
    window.location.href = '/courses/technical';
  };

  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 01 / TOPIC 04</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">مثلث التعريض (The Exposure Triangle) 🔺</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          مثلث التعريض هو العلاقة بين (Aperture, Shutter Speed, ISO). لو غيرتِ واحد، لازم تعوضي التغيير ده في التانيين عشان تفضل إضاءة الصورة مظبوطة.
        </p>

        <div className="bg-[#1A1A40] text-white p-10 rounded-[3rem] shadow-2xl mb-12 relative overflow-hidden text-right">
          <h2 className="text-2xl font-bold mb-6 border-b border-blue-500 pb-2 inline-block">كيف نوازن المثلث؟</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <span className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
              <p className="text-lg opacity-90 font-medium">لو ضيقتِ فتحة العدسة، لازم تبطأي سرعة الغالق أو ترفعي الـ ISO.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
              <p className="text-lg opacity-90 font-medium">لو سرعتِ الغالق، لازم توسعي فتحة العدسة أو ترفعي الـ ISO.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a href="/courses/technical/lesson-1/topic-3" className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition">
          ← السابق
        </a>

        <button 
          onClick={finishLesson1}
          className="bg-blue-600 text-white px-10 py-4 rounded-2xl hover:bg-blue-700 transition shadow-xl font-bold text-lg flex items-center gap-2 group"
        >
          <span>إنهاء الدرس الأول</span>
          <span className="group-hover:scale-125 transition-transform">✅</span>
        </button>
      </div>

    </main>
  );
}