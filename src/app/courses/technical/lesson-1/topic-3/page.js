"use client";

export default function TechTopic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 01 / TOPIC 03</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">حساسية الضوء (ISO) 💡</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          الـ ISO هو قدرة مستشعر الكاميرا على امتصاص الضوء المتاح. هو الحل السحري لما بنصور في مكان ضلمة ومش قادرين نفتح العدسة أكتر أو نبطأ الشاتر.
        </p>

        {/* كروت الـ ISO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border-2 border-[#1A1A40] rounded-2xl p-8 shadow-sm">
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl text-center">ISO منخفض (100 - 400)</h2>
            <p className="text-sm leading-relaxed">
              بيحتاج نور شمس قوي أو إضاءة استوديو. النتيجة بتكون صورة **صافية جداً** (Clean) وبأعلى جودة ممكنة من غير أي "نغوشة".
            </p>
          </div>

          <div className="bg-white border-2 border-[#1A1A40] rounded-2xl p-8 shadow-sm">
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl text-center">ISO مرتفع (3200+)</h2>
            <p className="text-sm leading-relaxed">
              بيخلي الكاميرا تشوف في الضلمة، بس بيظهر فيها "نقط" صغيرة بنسميها **Noise** (ضوضاء رقمية) بتقلل من حدة وتفاصيل الصورة.
            </p>
          </div>
        </div>

        {/* قاعدة الـ Noise */}
        <div className="bg-red-50 border-r-4 border-red-500 p-6 rounded-l-xl mb-10 shadow-sm">
          <h3 className="font-bold text-red-900 mb-2">⚠️ نصيحة المحترفين:</h3>
          <p className="text-red-800 text-lg">
            دائماً خلي الـ ISO هو **آخر حاجة** تفكري تغيريها. ابدأي بفتحة العدسة وسرعة الغالق، ولو لسه الصورة ضلمة، ارفعي الـ ISO بالتدريج عشان تحافظي على نظافة الصورة.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-1/topic-2" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        {/* زرار الانتقال لآخر موضوع في الدرس الأول */}
        <a 
          href="/courses/technical/lesson-1/topic-4" 
          className="bg-[#1A1A40] text-white px-10 py-4 rounded-2xl hover:bg-[#2D2D5F] transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: مثلث التعريض ←
        </a>
      </div>

    </main>
  );
}