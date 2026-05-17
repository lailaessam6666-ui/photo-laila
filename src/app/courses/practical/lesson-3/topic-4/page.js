export default function Topic4() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 3 → Topic 4</p>
        <h1 className="text-3xl font-bold">إدارة العميل وحقوقك المهنية</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">
          ممكن تكون أشطر مصور في العالم، بس لو مش عارف تدير علاقتك بالعميل، هتلاقي نفسك بتخسر فلوس ومجهود. "الكلمة عقد" جملة حلوة، بس في الشغل "العقد هو العقد".
        </p>

        <div className="flex flex-col gap-4">
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">1. حدد توقعات العميل (Expectation Management)</h2>
            <p>قبل ما تبدأ، لازم العميل يعرف هياخد إيه بالظبط. "هسلمك 10 صور متعدلين" أحسن بكتير من "هسلمك صور حلوة". الوضوح بيمنع المشاكل بعد الجلسة.</p>
          </div>

          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">2. سياسة التعديلات (Revisions)</h2>
            <p>أكبر استنزاف لوقتك هو العميل اللي بيطلب تعديلات مالهاش نهاية. حدد في اتفاقك: "لك تعديلين مجاناً على الصور، وأي تعديل إضافي بمبلغ كذا".</p>
          </div>

          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">3. حقوق الاستخدام (Usage Rights)</h2>
            <p>فهم العميل إن الصور لاستخدامه الشخصي أو التجاري المتفق عليه، مش من حقه يبيعها لحد تاني أو ينسبها لنفسه بدون ذكر اسمك.</p>
          </div>

          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">4. العربون (Deposit)</h2>
            <p>ماتحجزش يوم من وقتك وتجهز معداتك من غير عربون. العربون بيضمن جدية العميل وبيحميك لو الجلسة اتلغت في آخر لحظة.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 نشاط: صمم مسودة اتفاقك</h2>
        <p>تخيل إن عندك عميل بكرا لتصوير منتجات، اكتب 3 بنود أساسية هتبعتها له في رسالة "واتساب" رسمية قبل ما تبدأ:</p>
        <ul className="list-disc list-inside mt-4 flex flex-col gap-2">
          <li>بند بخصوص عدد الصور ووقت التسليم.</li>
          <li>بند بخصوص العربون وطريقة الدفع.</li>
          <li>بند بخصوص التعديلات المسموح بها.</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 مهارات التواصل</h2>
        <a href="https://www.youtube.com/shorts/EXAMPLE_URL_COMMUNICATION" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو التعليمي
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-3/topic-3" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">إنهاء الدرس ←</a>
      </div>

    </main>
  );
}