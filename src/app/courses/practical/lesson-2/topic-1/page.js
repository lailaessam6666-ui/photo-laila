export default function Topic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 2 → Topic 1</p>
        <h1 className="text-3xl font-bold">تحويل وصف العميل المجرد إلى عناصر تقنية</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">أكبر تحدٍ يواجه المصور هو عندما يقول العميل: "عايز الصورة تكون دافية وحنين وقوية وجريئة". مهمتك أنت تحويل هذه الكلمات إلى شيء ملموس.</p>

        <h2 className="text-xl font-bold mb-4">قاموس الترجمة (من المشاعر إلى التقنيات):</h2>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#5B2D8E] text-white">
                <th className="p-3 text-right">كلمة العميل</th>
                <th className="p-3 text-right">الألوان</th>
                <th className="p-3 text-right">الإضاءة</th>
                <th className="p-3 text-right">الزاوية</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-3">فاخرة</td>
                <td className="p-3">ذهبي، داكن</td>
                <td className="p-3">درامية</td>
                <td className="p-3">منخفضة</td>
              </tr>
              <tr className="border-b bg-[#F5F3FF]">
                <td className="p-3">بسيطة وعصرية</td>
                <td className="p-3">أبيض، محايد</td>
                <td className="p-3">ناعمة</td>
                <td className="p-3">أمامية</td>
              </tr>
              <tr className="border-b">
                <td className="p-3">حماسية وشبابية</td>
                <td className="p-3">زاهية، مشبعة</td>
                <td className="p-3">ساطعة</td>
                <td className="p-3">مائلة</td>
              </tr>
              <tr className="border-b bg-[#F5F3FF]">
                <td className="p-3">حنين وقديم</td>
                <td className="p-3">دافئة، بني</td>
                <td className="p-3">ناعمة</td>
                <td className="p-3">جانبية</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold mb-4">عملية الترجمة خطوة بخطوة:</h2>
        <div className="flex flex-col gap-4">
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">١. استخرج الكلمات المفتاحية</h3>
            <p>من وصف العميل، حدد الكلمات الأساسية مثل: راحة، دفء، عصرية، نظيفة.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">٢. اقترح حلولاً محددة</h3>
            <p>حوّل كل كلمة لقرار تقني: إضاءة، خلفية، زاوية، ألوان.</p>
          </div>
          <div className="border-r-4 border-[#7C3AED] pr-4">
            <h3 className="font-bold mb-2">٣. استخدم أداة التصور مع العميل</h3>
            <p>أرسل للعميل لوحة ألوان أو صور مرجعية من Pinterest واطلب موافقته قبل التصوير.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>خذ الجمل التالية من عملاء وهميين، ولكل جملة اكتب ترجمتها التقنية في ثلاثة أسطر:</p>
        <ol className="list-decimal list-inside mt-4 flex flex-col gap-3">
          <li>"عايز أصور الحذاء الرياضي بشكل يخلي الناس تحسه سريع وخفيف ومفعم بالطاقة."</li>
          <li>"صورة زبدة اللوز العضوية دي مفروض تدي إحساس إنها طبيعية 100% من قلب الطبيعة."</li>
          <li>"محل العطور الفاخرة بتاعي عايز صور تحسس الزبون إنه داخل قصر أوروبي قديم."</li>
        </ol>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/watch?v=h-asACnF40k" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-2" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-2/topic-2" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}
