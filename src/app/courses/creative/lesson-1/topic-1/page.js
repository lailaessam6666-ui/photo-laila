export default function CreativeTopic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 1 → Topic 1</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">فن التكوين: قاعدة الأثلاث</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">
          أهلاً بكِ في أول دروس المحور الإبداعي! هنا هنتعلم إزاي "نوزع" العناصر جوه الكادر عشان عين المشاهد تروح للمكان اللي إحنا عاوزينه بالظبط. أول وأهم قاعدة هي **قاعدة الأثلاث (Rule of Thirds)**.
        </p>

        <div className="flex flex-col gap-6">
          {/* شرح القاعدة */}
          <div className="border-r-4 border-[#5B2D8E] bg-gray-50 p-6 rounded-l-xl">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">ما هي قاعدة الأثلاث؟</h2>
            <p>تخيلِ إن الشاشة مقسمة لـ 9 مربعات متساوية بخطين طول وخطين عرض. السر مش في المربعات، السر في **نقاط التقاطع**.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-xl p-6">
              <h3 className="font-bold mb-2 text-[#5B2D8E]">نقاط القوة</h3>
              <p className="text-sm">العين البشرية بتروح تلقائياً لنقاط تقاطع الخطوط دي. حطّي "بطل" الصورة (المنتج أو عين الشخص) عند واحدة من النقط دي.</p>
            </div>
            <div className="border rounded-xl p-6">
              <h3 className="font-bold mb-2 text-[#5B2D8E]">خلق مساحة للعين</h3>
              <p className="text-sm">لو الشخص باصص لجهة اليمين، حطيه في جهة الشمال وخلي "مساحة للنظر" قدامه. ده بيدي راحة نفسية للصورة[cite: 1].</p>
            </div>
          </div>
        </div>
      </section>

      {/* نصيحة إبداعية */}
      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">💡 نصيحة المبدعين</h2>
        <p>القواعد معمولة عشان "تتكسر"، بس لازم نتعلمها الأول. ابدأي بتطبيق قاعدة الأثلاث في كل صورك، ولما تحسي إنك تمكنتي منها، جربي تحطي العنصر في النص بالظبط (التكوين المتماثل) وشوفي الفرق[cite: 1].</p>
      </section>

      {/* فيديو تعليمي */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 تطبيق عملي (فيديو)</h2>
        <a href="https://www.youtube.com/shorts/EXAMPLE_COMPOSITION" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition shadow-lg">
          🎬 شاهد: كيف تطبق قاعدة الأثلاث في ثوانٍ
        </a>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between mt-8 border-t pt-8">
        <a href="/courses/creative" className="border px-6 py-3 rounded-lg hover:bg-gray-50 transition">
          ← العودة للمنهج الإبداعي
        </a>
        <a href="/courses/creative/lesson-1/topic-2" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED] transition">
          الموضوع التالي: الخطوط الرائدة ←
        </a>
      </div>

    </main>
  );
}
