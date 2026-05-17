"use client";

export default function TechLesson3Topic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-purple-500 font-mono mb-1">TECHNICAL / LESSON 03 / TOPIC 03</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">قص الصورة وتعديل الكادر (Cropping) ✂️</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600 font-medium">
          القص مش مجرد تصغير للصورة، هو إعادة بناء للمشهد. أحياناً "قص" جزء صغير من الأطراف بيحول الصورة من فوضوية لعمل فني مرتب.
        </p>

        {/* قواعد القص الذكي */}
        <div className="grid grid-cols-1 gap-6 mb-12">
          <div className="bg-white border-2 border-purple-50 p-8 rounded-3xl shadow-sm hover:border-purple-200 transition">
            <h2 className="font-bold text-purple-700 mb-3 text-2xl">1. تعديل الاستقامة (Straighten)</h2>
            <p className="text-sm leading-relaxed">
              أول خطوة دايماً هي التأكد إن خط الأفق (Horizon) مستوي. مفيش حاجة بتبوظ الصورة أكتر من بحر مايل أو مبنى بيقع! أغلب برامج الإيديت بتعمل ده بضغطة زرار واحدة.
            </p>
          </div>

          <div className="bg-white border-2 border-purple-50 p-8 rounded-3xl shadow-sm hover:border-purple-200 transition">
            <h2 className="font-bold text-purple-700 mb-3 text-2xl">2. تطبيق قاعدة الأثلاث (Rule of Thirds)</h2>
            <p className="text-sm leading-relaxed">
              لو ملقطتيش الكادر صح في الكاميرا، تقدري وقت القص تحركي الهدف (Subject) بتاعك بحيث يقع على نقاط التقاطع الذهبية، وده بيدي راحة بصرية كبيرة.
            </p>
          </div>

          <div className="bg-white border-2 border-purple-50 p-8 rounded-3xl shadow-sm hover:border-purple-200 transition">
            <h2 className="font-bold text-purple-700 mb-3 text-2xl">3. نسبة العرض للطول (Aspect Ratio)</h2>
            <p className="text-sm leading-relaxed">
              اختاري النسبة المناسبة للمنصة اللي هتنشر عليها:
              <br />• **4:5** لصور الإنستجرام (بتاخد مساحة شاشة أكبر).
              <br />• **9:16** للستوري والريلز.
              <br />• **1:1** للصور المربعة الكلاسيكية.
            </p>
          </div>
        </div>

        {/* تحذير للمحترفين */}
        <div className="bg-red-50 border-r-4 border-red-500 p-6 rounded-l-2xl shadow-sm">
          <h3 className="font-bold text-red-900 mb-2">⚠️ احذري الـ Resolution:</h3>
          <p className="text-sm text-red-800 leading-relaxed">
            كل ما تقصي جزء أكبر من الصورة، إنتِ بتفقدي بكسلات (Pixels). لو قصيتي بزيادة، الصورة هتبان "منغوشة" (Pixelated) ومش واضحة لما تطبعيها أو تعرضيها على شاشة كبيرة.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-3/topic-2" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← السابق
        </a>

        <a 
          href="/courses/technical/lesson-3/topic-4" 
          className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: تصدير الصورة بأعلى جودة ←
        </a>
      </div>

    </main>
  );
}