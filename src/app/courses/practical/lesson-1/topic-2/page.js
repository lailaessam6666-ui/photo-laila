export default function Topic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Practical → Lesson 1 → Topic 2</p>
        <h1 className="text-3xl font-bold">أنواع العملاء وكيفية التعامل معهم</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">ليس كل العملاء متشابهين. تعرفك على نوع العميل من أول مكالمة يوفر عليك مجهوداً وتوتراً كبيرين.</p>

        <div className="flex flex-col gap-8">
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-[#5B2D8E]">النوع الأول: العميل المتردد</h2>
            <p className="mb-3"><strong>كيف تتعرف عليه؟</strong> يقول "مش عارف... يمكن... مش متأكد"، يغير رأيه كل جلسة، يطلب تعديلات كثيرة.</p>
            <p><strong>كيف تتعاملين معه؟</strong> طمئنيه كثيراً، ضعي حدوداً واضحة في العقد، أظهري له أعمالك السابقة.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-[#5B2D8E]">النوع الثاني: العميل الواثق</h2>
            <p className="mb-3"><strong>كيف تتعرف عليه؟</strong> يعرف بالضبط ما يريد، عنده خبرة في التصوير أو التسويق.</p>
            <p><strong>كيف تتعاملين معه؟</strong> احترم رؤيته، كن مستعداً فنياً، لا تخف من النقاش.</p>
          </div>
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-[#5B2D8E]">النوع الثالث: العميل غير الواضح</h2>
            <p className="mb-3"><strong>كيف تتعرف عليه؟</strong> يقول "عايز حاجة حلوة... مش عارف أوصف..."</p>
            <p><strong>كيف تتعاملين معه؟</strong> اسأل أسئلة أعمق، قدم له خيارات محدودة، استخدم لوحة المزاج.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3FF] rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold mb-4">📝 النشاط التطبيقي</h2>
        <p>اقرأ السيناريو التالي، حدد نوع العميل، واكتب في سطرين كيف ستتصرفين: "عميلة تريد تصوير كعكة زفاف. كل يوم تغير رأيها بين الخلفية البيضاء والخشبية والذهبية. تقول: أنا خايفة متعجبنيش الصور."</p>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">🎬 فيديو إضافي</h2>
        <a href="https://www.youtube.com/watch?v=NDaABjcXZdY" target="_blank" className="block bg-[#5B2D8E] text-white text-center py-4 rounded-xl hover:bg-[#7C3AED] transition">
          🎬 شاهد الفيديو على YouTube
        </a>
      </section>

      <div className="flex justify-between mt-8">
        <a href="/courses/practical/lesson-1/topic-1" className="border px-6 py-3 rounded-lg hover:bg-[#F5F3FF]">← رجوع</a>
        <a href="/courses/practical/lesson-1/topic-3" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-lg hover:bg-[#7C3AED]">الموضوع التالي ←</a>
      </div>

    </main>
  );
}
