export default function Topic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 3 → Topic 3</p>
        <h1 className="text-3xl font-bold">التجهيز التقني وتنظيم الملفات</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">
          الاحترافية مش بس في الصورة الحلوة، الاحترافية في إنك تكون "منظم". مفيش كابوس أسوأ من إنك تخلص جلسة وتكتشف إن ملفاتك ضاعت أو مش عارف تلاقي أحسن لقطة وسط الزحمة.
        </p>

        <div className="flex flex-col gap-4">
          {/* المرحلة 1 */}
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">1. قاعدة الـ "Checklist" التقنية</h2>
            <p>قبل ما تتحرك من بيتك، لازم تتأكد من 3 حاجات: البطاريات مشحونة (ومعاك واحدة إضافية)، الكروت ممسوحة وفاضية، والعدسات نظيفة. ضياع 5 دقائق في الموقع عشان بتدور على شاحن بيقلل من هيبتك قدام العميل.</p>
          </div>

          {/* المرحلة 2 */}
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">2. الـ Test Shot والـ Focus</h2>
            <p>أول صورة بتاخدها مش للعميل، دي ليك إنت. جرب الإضاءة، اتأكد إن "الفوكس" حاد (Sharp) على عين الموديل أو تفاصيل المنتج. لو بتصور بفتحة عدسة واسعة، راجع الفوكس من شاشة الكاميرا واعمل Zoom لتتأكد.</p>
          </div>

          {/* المرحلة 3 */}
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">3. نظام تسمية الملفات</h2>
            <p>أول ما ترجع، انقل الصور فوراً. سمّي الفولدر بطريقة (التاريخ_اسم العميل_نوع الجلسة). ده هيخليك تلاقي أي صورة حتى لو بعد سنة ببحث بسيط.</p>
          </div>

          {/* المرحلة 4 */}
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">4. التصفية (Culling)</h2>
            <p>ما توريش العميل كل الصور. اختار أحسن 20% بس. العميل بيتشتت لو شاف صور كتير شبه بعض أو فيها غلطات بسيطة. "الأقل هو الأكثر" في عالم الاحتراف.</p>
          </div>
        </div>
      </section>

      {/* النشاط التطبيقي */}
      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي: نظامك الخاص</h2>
        <p>عشان نطبق اللي اتعلمناه، جهز نظامك التقني كالآتي:</p>
        <ol className="list-decimal list-inside mt-4 flex flex-col gap-2">
          <li>اعمل Checklist لـ 5 أدوات أساسية لازم تكون في شنطتك (غير الكاميرا).</li>
          <li>اكتب صيغة لتسمية الفولدرات هتعتمدها في شغلك من النهاردة.</li>
          <li>اختار برنامج واحد هتعمل عليه "Culling" (تصفية) للصور وقول ليه اخترته.</li>
        </ol>
      </section>

      {/* فيديو إضافي */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 نصيحة تقنية سريعة</h2>
        <a href="https://www.youtube.com/shorts/EXAMPLE_URL" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد نصيحة تنظيم الملفات على YouTube
        </a>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-3/topic-2" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
       <a href="/courses/practical/lesson-3/topic-4" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">
  الموضوع التالي ←
</a>
      </div>

    </main>
  );
}
