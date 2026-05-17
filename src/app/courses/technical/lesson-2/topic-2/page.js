"use client";

export default function TechLesson2Topic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 02 / TOPIC 02</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">العدسات الثابتة vs عدسات الزووم 🔭</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          في عالم العدسات، عندنا مدرستين: مدرسة "الزووم" اللي بتديكي مرونة، ومدرسة "البرايم" اللي بتديكي جودة وعزل جبار.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* عدسات Prime */}
          <div className="bg-white border-2 border-[#1A1A40] rounded-3xl p-8 shadow-md hover:shadow-lg transition-all">
            <div className="text-center mb-4">
              <span className="bg-[#1A1A40] text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Prime Lens</span>
            </div>
            <h2 className="font-bold text-[#1A1A40] mb-4 text-2xl text-center">العدسات الثابتة (Prime)</h2>
            <ul className="space-y-3 text-sm list-none">
              <li>✅ **فتحة عدسة واسعة جداً:** زي f/1.4 أو f/1.8 (عزل جبار).</li>
              <li>✅ **جودة بصرية أعلى:** صورها بتكون "أنعم" وأوضح.</li>
              <li>❌ **مفيش زووم:** لو عاوزة تقربي، لازم تمشي برجلك!</li>
            </ul>
          </div>

          {/* عدسات Zoom */}
          <div className="bg-white border-2 border-blue-600 rounded-3xl p-8 shadow-md hover:shadow-lg transition-all">
            <div className="text-center mb-4">
              <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Zoom Lens</span>
            </div>
            <h2 className="font-bold text-blue-600 mb-4 text-2xl text-center">عدسات الزووم (Zoom)</h2>
            <ul className="space-y-3 text-sm list-none">
              <li>✅ **مرونة عالية:** كذا بعد بؤري في عدسة واحدة (18-55mm مثلاً).</li>
              <li>✅ **سريعة في الشغل:** مش محتاجة تغيري العدسة كل شوية.</li>
              <li>❌ **فتحة عدسة أضيق:** غالباً بتبدأ من f/3.5 أو f/4.</li>
            </ul>
          </div>
        </div>

        {/* نصيحة ذهبية */}
        <div className="bg-gray-900 text-white p-8 rounded-3xl relative">
          <h3 className="text-xl font-bold mb-4 text-blue-400">💡 إزاي تختاري؟</h3>
          <p className="opacity-90 leading-relaxed">
            لو بتصوري **بورتريه** وعاوزة عزل خيالي، روحي للـ **Prime**. <br/>
            لو بتصوري **مناسبة أو فرح (Event)** ومحتاجة تتحركي وتلقطي لحظات بعيدة وقريبة بسرعة، الـ **Zoom** هي صديقتك.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-2/topic-1" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← السابق
        </a>

        <a 
          href="/courses/technical/lesson-2/topic-3" 
          className="bg-[#1A1A40] text-white px-10 py-4 rounded-2xl hover:bg-[#2D2D5F] transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: عدسات الماكرو والـ Fish-eye ←
        </a>
      </div>

    </main>
  );
}