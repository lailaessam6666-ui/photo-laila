"use client"; // ضروري جداً عشان استخدام الـ localStorage والـ window.location

export default function LightTopic4() {
  
  const finishAndGoToNextLesson = () => {
    // 1. تسجيل إن الدرس التاني خلص عشان الفهرس يفتح
    localStorage.setItem('lesson2_completed', 'true');

    // 2. التوجيه المباشر لأول موضوع في الدرس الثالث (بناء القصة)
    window.location.href = '/courses/creative/lesson-3/topic-1';
  };

  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 2 → Topic 4</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">مود الإضاءة وتأثيره النفسي 🎭</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6 text-lg">
          الصورة مش بس ضوء وظل، هي إحساس. دلوقتي إنتِ معاكي الأدوات اللي تخليكي "تتحكمي" في مشاعر اللي بيشوف صورتك.
        </p>

        <div className="bg-[#F5F3FF] border-2 border-[#5B2D8E] rounded-2xl p-8 mb-10 shadow-sm">
          <h2 className="font-bold text-[#5B2D8E] mb-4 text-xl">💡 ملخص سريع لما تعلمتيه:</h2>
          <ul className="list-disc list-inside space-y-3">
            <li>الفرق بين الـ **High Key** (المبهج) والـ **Low Key** (الدرامي).</li>
            <li>إزاي تستخدمي أي ضوء متاح حواليكي (طبيعي أو صناعي) باحترافية.</li>
            <li>أهمية الظل في خلق "تجسيم" وعمق للعناصر.</li>
          </ul>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-2/topic-3" 
          className="text-gray-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        {/* الزرار اللي هيعمل التوجيه السحري */}
        <button 
          onClick={finishAndGoToNextLesson}
          className="bg-[#5B2D8E] text-white px-10 py-4 rounded-xl hover:bg-[#4A2475] transition shadow-lg font-bold text-lg flex items-center gap-3 group"
        >
          <span>إنهاء الدرس الثاني</span>
          <span className="bg-white/20 px-2 py-1 rounded-lg text-sm group-hover:bg-white/30 transition">
            التالي: بناء القصة ←
          </span>
        </button>
      </div>

    </main>
  );
}