export default function Topic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      {/* العنوان */}
      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 1 → Topic 1</p>
        <h1 className="text-3xl font-bold">أهم 5 أسئلة قبل أي جلسة تصوير</h1>
      </div>

      {/* المحتوى */}
      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-4">أول خطوة في أي جلسة تصوير ناجحة هي <strong>فهم العميل</strong> قبل أن تلتقط صورة واحدة. كثرة المشاكل بعد التصوير سببها الوحيد: عدم وضوح التوقعات من البداية.</p>

        <h2 className="text-xl font-bold mt-8 mb-4">أهم 5 أسئلة:</h2>

        <div className="flex flex-col gap-6">
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">السؤال الأول: ما هو المنتج أو الموضوع الذي نصوره بالضبط؟</h3>
            <p>ليس مجرد "عطر" أو "حذاء". اسأل عن التفاصيل: كم عدد المنتجات؟ هل هناك أجزاء معينة تريد إبرازها؟ هل المنتج لامع أم غير لامع؟</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">السؤال الثاني: أين ستستخدم هذه الصور تحديداً؟</h3>
            <p>الاستخدام يحدد كل شيء: موقع إلكتروني، انستجرام، إعلان مطبوع، أو ملف تعريفي للشركة.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">السؤال الثالث: ما هو الشعور أو الرسالة التي تريد إيصالها؟</h3>
            <p>"فاخرة" → ذهبي وداكن. "بسيطة وعصرية" → أبيض ومساحة سالبة. "حماسية وشبابية" → ألوان زاهية وحركة.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">السؤال الرابع: هل لديك صور مرجعية تعجبك؟</h3>
            <p>اطلب منه 3-5 صور من Pinterest أو جوجل. هذا السؤال يوفر عليك 70% من التخمين.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">السؤال الخامس: ما هو الموعد النهائي للتسليم؟</h3>
            <p>تأكد إن عندك وقت كافٍ للتصوير والإيديت والتعديلات. لو الموعد مستعجل، احسب أجراً إضافياً.</p>
          </div>
        </div>
      </section>

      {/* النشاط التطبيقي */}
      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>اكتب قائمة الأسئلة الخمسة في نموذج جاهز. ثم تخيل أن لديك عميلة اسمها "منى" تريد تصوير مجوهراتها اليدوية لبيعها على انستجرام. اكتب التفاصيل التي ستسألها بناءً على الأسئلة الخمسة، ثم اكتب إجابات متوقعة من منى.</p>
      </section>

      {/* الفيديو */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <div className="rounded-xl overflow-hidden">
          <a 
  href="https://www.youtube.com/watch?v=VLsGOUPsOLw" 
  target="_blank"
  className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition"
>
  🎬 شاهد الفيديو على YouTube
</a>
        </div>
      </section>

      {/* التنقل */}
      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-1" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-1/topic-2" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}