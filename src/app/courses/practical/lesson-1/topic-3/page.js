export default function Topic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 1 → Topic 3</p>
        <h1 className="text-3xl font-bold">العقد والاتفاقية</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">العقد ليس للمحامين فقط. هو أداة حماية لك وللعميل. حتى لو كانت جلسة بسيطة، اكتب اتفاقية من صفحة واحدة.</p>

        <div className="flex flex-col gap-6">
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">البند الأول: تفاصيل الجلسة</h3>
            <p>تاريخ التصوير وموقعه، الوقت المتوقع، عدد الصور النهائية، هل الصور ملونة أم بالأبيض والأسود.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">البند الثاني: التسليم</h3>
            <p>موعد التسليم النهائي، هل تسلمين الصور الخام (RAW)؟، طريقة التسليم (Google Drive, واتساب).</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">البند الثالث: عدد التعديلات المجانية</h3>
            <p>اكتبي بوضوح: تعديلان مجانيان فقط. أي تعديل إضافي بأجر. هذا البند يحميك من عميل يطلب تعديلات لمدة شهرين.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">البند الرابع: حقوق الاستخدام</h3>
            <p>أنت من التقطت الصورة، إذاً حقوق النشر الفكرية ملكك دائماً. تمنحين العميل حقوق استخدام معينة فقط.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">البند الخامس: الإلغاء واسترجاع الأموال</h3>
            <p>إذا ألغى العميل قبل 48 ساعة → يسترد 50% من المقدم. إذا ألغى قبل 24 ساعة → لا يسترد شيئاً.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>حمّل قالب عقد جاهز من الإنترنت واملأه لسيناريو وهمي: محل عطور اسمه "ريحة"، الجلسة يوم 20 مايو الساعة 10 صباحاً، 15 صورة، تسليم بعد 5 أيام، المبلغ 1500 جنيه.</p>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/watch?v=dlensn3AStc" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-1/topic-2" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-1/topic-4" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}