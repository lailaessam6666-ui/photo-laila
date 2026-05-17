export default function Topic4() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 2 → Topic 4</p>
        <h1 className="text-3xl font-bold">كتابة ورقة الإنتاج (Production Sheet)</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">ورقة الإنتاج هي "خريطة طريق الجلسة" التي تمنعك من الضياع في التفاصيل. بها كل قرار اتخذته مع العميل في مكان واحد.</p>

        <div className="flex flex-col gap-6">
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">القسم ١: المعلومات الأساسية</h2>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>تاريخ الجلسة وموقعها</li>
              <li>وقت البدء والمدة المتوقعة</li>
              <li>اسم العميل ونوع التصوير</li>
            </ul>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">القسم ٢: الاتفاقيات مع العميل</h2>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>الأسلوب المختار ولوحة الألوان</li>
              <li>الإضاءة المعتمدة ونسبة الإطار</li>
              <li>عدد الصور النهائية وموعد التسليم</li>
            </ul>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">القسم ٣: المعدات والإعدادات</h2>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>الكاميرا والعدسات المطلوبة</li>
              <li>الإعدادات المبدئية (ISO، الفتحة، الغالق)</li>
              <li>مصادر الإضاءة والمعدات الإضافية</li>
            </ul>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">القسم ٤: لائحة المشاهد (Shot List)</h2>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>مرتبة حسب الأولوية</li>
              <li>وصف كل مشهد والزاوية والإضاءة</li>
              <li>خانة للتأشير بعد التصوير ✓</li>
            </ul>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">القسم ٥: ما بعد الإنتاج</h2>
            <ul className="list-disc list-inside flex flex-col gap-2">
              <li>نسخ الملفات ونظام التسمية</li>
              <li>خطوات الإيديت المتفق عليها</li>
              <li>المراجعة النهائية قبل التسليم</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>السيناريو: تصوير حذاء رياضي لعلامة تجارية جديدة "RunFast". الهدف: صور على انستجرام تستهدف عدائي الماراثون. الأسلوب: حيوي، سريع، ديناميكي. المدة: ساعتان. الموقع: استاد رياضي. العميل يريد 10 صور. اكتب ورقة الإنتاج الخاصة بهذا السيناريو.</p>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/watch?v=OKRwesihcF4" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-2/topic-3" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-3" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الدرس التالي ←</a>
      </div>

    </main>
  );
}