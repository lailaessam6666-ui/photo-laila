"use client";

export default function TechLesson2Topic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 02 / TOPIC 01</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">البعد البؤري (Focal Length) 📏</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          قبل ما نختار العدسة، لازم نفهم يعني إيه "بعد بؤري". الرقم اللي بيكون مكتوب بالمليمتر (مثلاً 50mm) هو اللي بيحدد الصورة هتاخد كادر واسع ولا هتجيب حاجات بعيدة.
        </p>

        {/* تقسيم العدسات حسب البعد البؤري */}
        <div className="space-y-6 mb-12">
          <div className="bg-white border-r-8 border-blue-600 p-6 shadow-md rounded-l-xl transition-all hover:scale-[1.02]">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">1. العدسات الواسعة (Wide Angle)</h2>
            <p className="text-sm">زي **16mm** أو **24mm**. بتجيب كادر واسع جداً، مناسبة للمناظر الطبيعية أو التصوير في الأماكن الضيقة.</p>
          </div>

          <div className="bg-white border-r-8 border-[#1A1A40] p-6 shadow-md rounded-l-xl transition-all hover:scale-[1.02]">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">2. العدسات القياسية (Standard/Normal)</h2>
            <p className="text-sm">زي **35mm** أو **50mm**. رؤيتها قريبة جداً لرؤية عين الإنسان الحقيقية، ومحبوبة جداً في تصوير الشارع والبورتريه.</p>
          </div>

          <div className="bg-white border-r-8 border-gray-400 p-6 shadow-md rounded-l-xl transition-all hover:scale-[1.02]">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">3. عدسات الزووم البعيد (Telephoto)</h2>
            <p className="text-sm">زي **85mm** أو **200mm**. بتخلي الحاجات البعيدة تبان قريبة جداً وبتعمل عزل خرافي للخلفية.</p>
          </div>
        </div>

        <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-xl">
          <h3 className="text-xl font-bold mb-3 italic">💡 معلومة للمبرمجين:</h3>
          <p className="opacity-80 leading-relaxed text-sm">
            البعد البؤري مش بس بيغير المساحة، ده بيغير "أبعاد الوجه" كمان. العدسات الواسعة ممكن "تمط" الملامح، بينما عدسات التليفوتو بتخلي الوجه يبان طبيعي وأجمل في البورتريه.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← العودة للفهرس
        </a>

        <a 
          href="/courses/technical/lesson-2/topic-2" 
          className="bg-[#1A1A40] text-white px-10 py-4 rounded-2xl hover:bg-[#2D2D5F] transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: عدسات الـ Prime vs Zoom ←
        </a>
      </div>

    </main>
  );
}