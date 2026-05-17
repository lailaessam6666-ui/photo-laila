export default function Topic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 3 → Topic 1</p>
        <h1 className="text-3xl font-bold">إعداد قائمة مراجعة المعدات</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">قبل أي جلسة، اعمل قائمة مراجعة. مش بتحفظ حاجة في دماغك، بتكتب كل حرف. مرة نسيت بطارية احتياطي في جلسة تصوير منتجات وكادت الجلسة تبوظ!</p>

        <div className="flex flex-col gap-6">
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-[#5B2D8E]">قائمة البورتريه (تصوير الناس)</h2>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>الكاميرا</li>
              <li>عدسة البورتريه 85mm أو 50mm بفتحة واسعة</li>
              <li>عدسة احتياطية واسعة 35mm</li>
              <li>بطاريتين على الأقل</li>
              <li>كارت ذاكرة احتياطي</li>
              <li>عاكس ضوء أبيض/ذهبي</li>
              <li>مناديل ورقية للعميل</li>
            </ul>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-[#5B2D8E]">قائمة المنتجات (تصوير الأشياء)</h2>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>كاميرا + حامل ثلاثي (إجباري)</li>
              <li>عدسة ماكرو 100mm للتفاصيل</li>
              <li>عدسة 50mm للقطات المتوسطة</li>
              <li>خلفيات مختلفة (بيضاء، سوداء، خشبية)</li>
              <li>Softbox كبير وصغير</li>
              <li>فوطة ناعمة لمسح المنتج</li>
              <li>لزق شفاف لتثبيت المنتج</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>ابني قائمتك الشخصية. خد ورقة وقسمها لقسمين:</p>
        <ul className="list-disc list-inside mt-4 flex flex-col gap-2">
          <li>القسم الأول: أشياء بتستخدمها 100% من المرات</li>
          <li>القسم الثاني: أشياء بتستخدمها حسب نوع الجلسة</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/shorts/oQRO7-uS61U" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-3" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-3/topic-2" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}