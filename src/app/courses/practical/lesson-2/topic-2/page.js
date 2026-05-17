export default function Topic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 2 → Topic 2</p>
        <h1 className="text-3xl font-bold">استخدام لوحة المزاج (Mood Board)</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">لوحة المزاج = أداة تواصل بصرية تريحك أنت والعميل قبل التصوير. بدلاً من أن تقول "هصور المنتج بشكل جميل"، لوحة المزاج تظهر للعميل بالضبط الألوان والزوايا والإضاءة والأجواء.</p>

        <h2 className="text-xl font-bold mb-4">فوائد لوحة المزاج:</h2>
        <div className="flex flex-col gap-3 mb-8">
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <p>توفر 70% من سوء الفهم بينك وبين العميل</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <p>العميل يشعر بالأمان والثقة لأنه وافق على الأجواء قبل التصوير</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <p>تسرّع عملية التصوير لأن القرارات الفنية اتخذت مسبقاً</p>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4">كيف تصنع لوحة مزاج احترافية في 10 دقائق:</h2>
        <div className="flex flex-col gap-4">
          <div className="border rounded-xl p-6">
            <h3 className="font-bold mb-2 text-[#5B2D8E]">الأدوات المجانية</h3>
            <p>Canva (أفضلهم: قوالب جاهزة للمود بورد) أو Pinterest (أنشئي لوحة سرية واجمعي فيها 10-15 صورة)</p>
          </div>
          <div className="border rounded-xl p-6">
            <h3 className="font-bold mb-2 text-[#5B2D8E]">مكونات لوحة المزاج الناجحة</h3>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>لوحة الألوان الأساسية</li>
              <li>نوع الإضاءة المطلوبة</li>
              <li>الزوايا المفضلة</li>
              <li>الخلفيات والدعائم</li>
              <li>الأجواء العامة</li>
              <li>أمثلة على صور مرجعية</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>اصنع لوحة مزاج لعلامة تجارية لمنتجات جلدية يدوية "Leather Soul" تريد صوراً للحقائب والأحزمة. الأجواء المطلوبة: قوة، رجولية، صناعة يدوية دقيقة، ألوان ترابية.</p>
        <ul className="list-disc list-inside mt-4 flex flex-col gap-2">
          <li>اكتب قائمة بالصور التي ستجمعينها</li>
          <li>حدد لوحة الألوان (3-5 ألوان بالاسم أو HEX)</li>
          <li>اشرح لماذا هذه اللوحة تناسب المطلوب</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/watch?v=36NNkM5-KpY" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-2/topic-1" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-2/topic-3" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}
