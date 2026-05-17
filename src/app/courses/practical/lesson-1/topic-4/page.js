export default function Topic4() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 1 → Topic 4</p>
        <h1 className="text-3xl font-bold">سياسة استرجاع الأموال</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">قد يأتي يوم لا يكون العميل راضياً 100%. كيف تتصرف بدون أن تفقد العميل أو سمعتك؟</p>

        <h2 className="text-xl font-bold mb-4">لماذا يطلب العميل استرجاع الأموال؟</h2>
        <div className="flex flex-col gap-4 mb-8">
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <p>١. الصور لم تخرج كما توقع (المشكلة غالباً في التواصل قبل التصوير)</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <p>٢. حدث خطأ تقني من طرفك (بطارية نفدت، الصور خارجة فوكس)</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <p>٣. تغير رأي العميل بعد التسليم (وهذا ليس ذنبك)</p>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4">سياسة منصتك المقترحة:</h2>
        <div className="flex flex-col gap-4">
          <div className="border rounded-xl p-6">
            <h3 className="font-bold mb-2 text-[#5B2D8E]">الخيار الأول: إعادة التصوير مرة واحدة مجاناً</h3>
            <p>شرط: أن تطلب خلال 7 أيام من تسليم الصور، وتشمل تصحيح الأخطاء الفنية فقط.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h3 className="font-bold mb-2 text-[#5B2D8E]">الخيار الثاني: استرجاع جزئي (50%)</h3>
            <p>إذا كان سبب عدم الرضا خطأ من طرفك، أو إذا كنت لا تريد إعادة التصوير.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h3 className="font-bold mb-2 text-[#5B2D8E]">الخيار الثالث: استرجاع كامل</h3>
            <p>فقط في حالة إلغاء الجلسة قبل 48 ساعة.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>اكتب رسالة واتساب إلى عميل غير راضٍ: "سامح" صوّر له 10 ساعات، لكنه يقول الصور مش واضحة. هو دفع 2000 جنيه ولم يطلب إعادة تصوير. اكتب ردك بطريقة مهنية تحافظ فيها على سمعتك وتعرض حلولاً.</p>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/watch?v=je7iXfPjTDE" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-1/topic-3" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-2" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الدرس التالي ←</a>
      </div>

    </main>
  );
}
