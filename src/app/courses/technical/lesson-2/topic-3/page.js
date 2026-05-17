"use client";

export default function TechLesson2Topic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 02 / TOPIC 03</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">العدسات المتخصصة (Specialized Lenses) 🔬</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          مش كل العدسات معمولة عشان تصور أشخاص ومناظر طبيعية بس، فيه عدسات "بطلة" في مهام معينة بتخلي الصورة تطلع بشكل خيالي.
        </p>

        <div className="space-y-8 mb-12">
          {/* عدسة الماكرو */}
          <div className="bg-white border-2 border-green-200 rounded-3xl p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 bg-green-500 text-white px-4 py-1 rounded-br-2xl text-xs">Macro</div>
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl">1. عدسات الماكرو (Macro Lenses) 🐞</h2>
            <p className="text-sm leading-relaxed mb-4">
              دي عدسة مصممة عشان تصور الحاجات الصغيرة جداً بحجمها الحقيقي أو أكبر. بتقدر تقرب من الهدف لمسافة سنتمترات قليلة جداً من غير ما تفقد الفوكس.
            </p>
            <p className="text-xs font-bold text-green-700">🎯 استخدامها: الحشرات، المجوهرات، وتفاصيل الزهور.</p>
          </div>

          {/* عدسة الفيش آي */}
          <div className="bg-white border-2 border-purple-200 rounded-3xl p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 bg-purple-500 text-white px-4 py-1 rounded-br-2xl text-xs">Fish-eye</div>
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl">2. عدسة عين السمكة (Fish-eye) 🐟</h2>
            <p className="text-sm leading-relaxed mb-4">
              عدسة واسعة جداً لدرجة إنها بتعمل "انحناء" في أطراف الصورة، وبتطلع كادر دائري أو شبه كروي بيغطي مساحة ضخمة (١٨٠ درجة).
            </p>
            <p className="text-xs font-bold text-purple-700">🎯 استخدامها: الرياضات العنيفة (Skateboarding)، الهندسة المعمارية المبتكرة.</p>
          </div>
        </div>

        {/* نصيحة للمصور الذكي */}
        <div className="bg-blue-50 border-r-4 border-blue-600 p-6 rounded-l-2xl shadow-sm">
          <h3 className="font-bold text-blue-900 mb-2">🤔 هل أحتاج أشتريهم فوراً؟</h3>
          <p className="text-sm text-blue-800 leading-relaxed">
            العدسات دي سعرها غالي وغرضها محدد. الأفضل تبدأي بعدسة **Standard Zoom** (زي 18-55mm) أو عدسة **Prime** (زي 50mm)، ولما تحسي إنك اتخصصتي في نوع معين من التصوير، ابدأي فكري في العدسات المتخصصة.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-2/topic-2" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← السابق
        </a>

        <a 
          href="/courses/technical/lesson-2/topic-4" 
          className="bg-[#1A1A40] text-white px-10 py-4 rounded-2xl hover:bg-[#2D2D5F] transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: اللمسات الأخيرة وإنهاء الدرس ←
        </a>
      </div>

    </main>
  );
}