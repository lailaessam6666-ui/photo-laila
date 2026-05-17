export default function LightTopic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 2 → Topic 2</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">خلق الظلال الدرامية (Dramatic Shadows)</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6 text-lg">
          الظلال هي اللي بتعرفنا شكل الأجسام وأبعادها. المصور المحترف مبيخافش من الظل، بالعكس، بيستخدمه عشان يحكي قصة.
        </p>

        <div className="flex flex-col gap-6">
          <div className="bg-white border rounded-xl p-6 shadow-sm border-r-4 border-[#5B2D8E]">
            <h2 className="font-bold mb-3 text-[#5B2D8E]">أنواع الظلال:</h2>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>الظلال الناعمة:</strong> بتيجي من ضوء متوزع، وبتكون مريحة للعين.</li>
              <li><strong>الظلال الحادة:</strong> بتيجي من ضوء قوي ومباشر، وبتستخدم للغموض والتباين العالي.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between mt-8 border-t pt-8">
        <a href="/courses/creative/lesson-2/topic-1" className="border px-6 py-3 rounded-lg hover:bg-gray-50 transition">
          ← الموضوع السابق
        </a>
        {/* تفعيل الزرار هنا */}
        <a 
          href="/courses/creative/lesson-2/topic-3" 
          className="bg-[#5B2D8E] text-white px-8 py-3 rounded-lg hover:bg-[#4A2475] transition shadow-md"
        >
          الموضوع التالي: الإضاءة الصناعية ←
        </a>
      </div>

    </main>
  );
}