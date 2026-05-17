export default function Topic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 2 → Topic 3</p>
        <h1 className="text-3xl font-bold">التمييز بين 5 أنماط تصوير شائعة</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">المصور المحترف لا يصور كل شيء بنفس الطريقة. يتعرف على الأسلوب البصري المناسب للمنتج أو الموقف.</p>

        <div className="flex flex-col gap-6">
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">١. الأسلوب الكلاسيكي (Classic)</h2>
            <p className="mb-2">متوازن، هادئ، خالد خارج الزمن. إضاءة متساوية، ألوان طبيعية، تكوين متوازن.</p>
            <p className="text-gray-500 text-sm">يستخدم في: صور الزفاف التقليدية، الشخصيات الرسمية، المنتجات الفاخرة.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">٢. الأسلوب الحيوي (Vibrant)</h2>
            <p className="mb-2">ألوان مشبعة، تباين عالٍ، حركة، زوايا مثيرة.</p>
            <p className="text-gray-500 text-sm">يستخدم في: المنتجات الرياضية، الحفلات، إعلانات المشروبات.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">٣. الأسلوب الداكن/المودي (Dark/Moody)</h2>
            <p className="mb-2">ألوان داكنة، إضاءة منخفضة، ظلال عميقة، إحساس بالغموض.</p>
            <p className="text-gray-500 text-sm">يستخدم في: العطور الرجالية، الساعات الرياضية، المناظر الطبيعية.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">٤. الأسلوب البسيط (Minimalist)</h2>
            <p className="mb-2">خلفية نظيفة، مساحة سالبة كبيرة، لا عناصر تشتيت.</p>
            <p className="text-gray-500 text-sm">يستخدم في: صور المنتجات للمتاجر الإلكترونية، الأجهزة الإلكترونية.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">٥. الأسلوب الدرامي (Dramatic/Cinematic)</h2>
            <p className="mb-2">تباين عالٍ جداً، ظلال عميقة، إضاءة Rembrandt، يشبه لقطة من فيلم.</p>
            <p className="text-gray-500 text-sm">يستخدم في: إعلانات السيارات الفاخرة، الهاي فاشون، البوسترات.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p className="mb-4">أي نمط تختار لكل منتج ولماذا؟</p>
        <ol className="list-decimal list-inside flex flex-col gap-2">
          <li>ساعة يدوية خشبية تُباع للمتقاعدين</li>
          <li>خاتم خطوبة من الألماس لمجلة نسائية</li>
          <li>حذاء رياضي للجري على انستجرام</li>
          <li>مصباح زيتي أنتيك للتراث</li>
          <li>شاحن موبايل لاسلكي لأمازون</li>
        </ol>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/watch?v=vC4dhYeLiJE" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-2/topic-2" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-2/topic-4" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}