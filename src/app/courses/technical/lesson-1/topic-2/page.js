"use client";

export default function TechTopic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 01 / TOPIC 02</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">سرعة الغالق (Shutter Speed) ⏱️</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          سرعة الغالق هي الوقت اللي "ستارة" الكاميرا بتفضل فيه مفتوحة عشان تسمح للضوء إنه يوصل للمستشعر. هي الأداة الأساسية عشان تصوري حركة سريعة جداً أو تعملي تأثير "الحركة الانسيابية".
        </p>

        {/* كروت المقارنة التقنية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border-2 border-dashed border-[#1A1A40] rounded-2xl p-8 shadow-sm hover:bg-slate-50 transition-colors">
            <div className="text-4xl mb-4">⚡</div>
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl text-center">سرعة عالية (1/1000)</h2>
            <p className="text-sm leading-relaxed">
              الفتحة بتقفل في جزء من الألف من الثانية. بتستخدم عشان **تجميد الحركة** (زي نقطة مية بتقع أو لاعب كورة بيشوط). بتقلل كمية النور اللي داخلة جداً.
            </p>
          </div>

          <div className="bg-white border-2 border-dashed border-[#1A1A40] rounded-2xl p-8 shadow-sm hover:bg-slate-50 transition-colors">
            <div className="text-4xl mb-4">🌀</div>
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl text-center">سرعة بطيئة (1/10)</h2>
            <p className="text-sm leading-relaxed">
              الفتحة بتفضل مفتوحة وقت أطول. بتعمل تأثير **الـ Motion Blur** (زي خيوط النور في العربيات بالليل). بتدخل كمية نور كبيرة جداً.
            </p>
          </div>
        </div>

        {/* تنبيه الثبات */}
        <div className="bg-amber-100 border-l-8 border-amber-500 p-8 rounded-xl shadow-inner mb-10">
          <h3 className="text-xl font-bold text-amber-900 mb-2 flex items-center gap-2">⚠️ تحذير الـ Camera Shake:</h3>
          <p className="text-amber-800 text-lg">
            لو هتستخدمي سرعة غالق بطيئة (أقل من 1/60 ثانية)، حركة إيدك الطبيعية هتخلي الصورة كلها تطلع "مهزوزة". في الحالة دي لازم تستخدمي **حامل ثلاثي (Tripod)** أو تسندي الكاميرا على حاجة ثابتة.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-1/topic-1" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        {/* تفعيل زرار الانتقال للموضوع الثالث */}
        <a 
          href="/courses/technical/lesson-1/topic-3" 
          className="bg-[#1A1A40] text-white px-10 py-4 rounded-2xl hover:bg-[#2D2D5F] transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: حساسية ISO ←
        </a>
      </div>

    </main>
  );
}