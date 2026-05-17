export default function Topic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 3 → Topic 2</p>
        <h1 className="text-3xl font-bold">تقسيم وقت الجلسة إلى مراحل</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">كثير من المصورين الكويسين جداً فنياً كانوا بيضيعوا ساعات في جلسة ما كانتش محتاجة أكتر من ساعة. السبب؟ ما عندهمش توقيت للجلسة.</p>

        <div className="flex flex-col gap-4">
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">0-10 دقائق: الاستقبال</h2>
            <p>استقبل العميل، اتفق معه على التفاصيل، ريّحه نفسياً. ذكّره بالاتفاق: "زي ما اتفقنا، النهاردة هنصور المنتج الفلاني، 3 ساعات، تسليم بعد أسبوع، صح؟"</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">10-20 دقيقة: التجهيز</h2>
            <p>رتب الإضاءة والمعدات حسب ورقة الإنتاج. اعمل test shot وأريه للعميل. ما تشغّلش العميل في التجهيزات، خلّيه قاعد مرتاح.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">20-50 دقيقة: التصوير الفعلي</h2>
            <p>ابدأ بأهم المشاهد في ورقة الإنتاج. كل شوية أري العميل شوية صور. بلّغه قد إيه خلصنا: "خلصنا 7 من 15، شغالين كويس".</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">50-55 دقيقة: المراجعة السريعة</h2>
            <p>راجع كل الصور على شاشة الكاميرا. تأكد من التركيز والإضاءة. اسأل العميل سؤال واحد بس: "عندك أي ملاحظة على أي صورة؟"</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-[#5B2D8E]">55-60 دقيقة: الإغلاق</h2>
            <p>شكر العميل، أكد موعد التسليم، أكد إجراءات التعديل. بعد ما يمشي، ابعتله رسالة: "شكراً على ثقتك، أول 3 معاينات هتوصلك بعد بكرا."</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>اختر نوع جلسة بتحبها وخطط لها على 3 مراحل:</p>
        <ol className="list-decimal list-inside mt-4 flex flex-col gap-2">
          <li>اكتب 3 أسئلة هتسألها للعميل أول ما توصل (الاستقبال)</li>
          <li>اكتب خطوتين بس هتعملهم في التجهيز</li>
          <li>اكتب 3 جمل هتقولها للعميل في نهاية الجلسة (الإغلاق)</li>
        </ol>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/shorts/GukrzZ2kAE8" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-3/topic-1" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-3/topic-3" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}