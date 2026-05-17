export default function CreativeTopic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 1 → Topic 2</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">الخطوط الرائدة (Leading Lines)</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">
          بعد ما عرفنا إزاي نوزع العناصر، جه الوقت نعرف إزاي "نقود" عين المشاهد جوه الصورة. **الخطوط الرائدة** هي أي خطوط طبيعية أو صناعية بتبدأ من مقدمة الصورة وبتوجه العين نحو بطل القصة.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-xl p-6 hover:border-[#5B2D8E] transition">
            <h2 className="font-bold mb-3 text-[#5B2D8E]">أين تجدين الخطوط؟</h2>
            <ul className="list-disc list-inside text-sm flex flex-col gap-2">
              <li>خطوط الرصيف أو الطرق.</li>
              <li>ظلال المباني أو الأشجار.</li>
              <li>حواف المنتجات أو الطاولات.</li>
            </ul>
          </div>

          <div className="border rounded-xl p-6 hover:border-[#5B2D8E] transition">
            <h2 className="font-bold mb-3 text-[#5B2D8E]">ليه بنستخدمها؟</h2>
            <p className="text-sm">بتعطي عمق (Depth) للصورة وبتحسس المشاهد إنه "جوه" المشهد مش مجرد بيتفرج عليه من بره.</p>
          </div>
        </div>
      </section>

      {/* تمرين عملي */}
      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📸 تمرين الملاحظة</h2>
        <p>بصي حواليكي دلوقتي في الأوضة، حاولي تلاقي "خط" (زي حافة مكتب أو حرف شباك) بيشاور على حاجة تانية. جربي تصوريها وخلي الخط يبدأ من ركن الصورة.</p>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between mt-8 border-t pt-8">
        <a href="/courses/creative/lesson-1/topic-1" className="border px-6 py-3 rounded-lg hover:bg-gray-50 transition">
          ← الموضوع السابق
        </a>
        <a href="/courses/creative/lesson-1/topic-3" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED] transition">
          الموضوع التالي: التأطير ←
        </a>
      </div>

    </main>
  );
}
