"use client"; // ضروري جداً عشان وظيفة الضغط (onClick) والتوجيه

export default function CreativeTopic4() {
  
  // وظيفة إنهاء الدرس وحفظ التقدم
  const finishLesson = () => {
    // حفظ حالة إتمام الدرس الأول في مخزن المتصفح
    localStorage.setItem('lesson1_completed', 'true');
    // التوجيه لصفحة قائمة دروس المحور الإبداعي
    window.location.href = '/courses/creative';
  };

  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر والعنوان */}
      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 1 → Topic 4</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">زوايا التصوير (Camera Angles)</h1>
      </div>

      {/* المحتوى التعليمي */}
      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">
          بعد ما وزعنا العناصر وعملنا برواز للصورة، فاضل نختار "إحنا واقفين فين؟". زاوية الكاميرا هي اللي بتحدد إحساس المشاهد تجاه بطل الصورة (قوي، ضعيف، أو قريب).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="border rounded-xl p-4 text-center hover:bg-[#F5F3FF] transition border-gray-100 shadow-sm">
            <h2 className="font-bold text-[#5B2D8E] mb-2 text-lg">الزاوية المنخفضة</h2>
            <p className="text-sm text-gray-600">بتخلي الهدف يبدو "ضخم" وقوي ومسيطر. بنصور من تحت لفوق.</p>
          </div>
          <div className="border rounded-xl p-4 text-center hover:bg-[#F5F3FF] transition border-gray-100 shadow-sm">
            <h2 className="font-bold text-[#5B2D8E] mb-2 text-lg">مستوى العين</h2>
            <p className="text-sm text-gray-600">أكتر زاوية مريحة وبتحسس المشاهد إنه "صديق" للهدف وفي مستواه.</p>
          </div>
          <div className="border rounded-xl p-4 text-center hover:bg-[#F5F3FF] transition border-gray-100 shadow-sm">
            <h2 className="font-bold text-[#5B2D8E] mb-2 text-lg">الزاوية المرتفعة</h2>
            <p className="text-sm text-gray-600">بتخلي الهدف يبدو أصغر، ودي ممتازة لتصوير التفاصيل الدقيقة أو الأكل.</p>
          </div>
        </div>

        {/* نصيحة احترافية */}
        <div className="bg-[#1A1A40] text-white rounded-2xl p-8 mb-12 shadow-lg">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            ✨ نصيحة لتغيير المنظور
          </h2>
          <p className="leading-relaxed opacity-90">
            دايماً جربي تصوري من زاوية غير اللي الناس متعودة تشوف بيها الحاجة. لو الكل واقف بيصور، إنتِ انزلي للأرض أو اطلعي على كرسي؛ ده اللي بيفرق المصور الهاوي عن المحترف ويخلي لقطاته فريدة.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-1/topic-3" 
          className="text-gray-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        {/* زر إنهاء الدرس اللي بيفتح الدرس التاني */}
        <button 
          onClick={finishLesson}
          className="bg-[#5B2D8E] text-white px-12 py-4 rounded-xl hover:bg-[#4A2475] transition shadow-md font-bold text-lg flex items-center gap-2"
        >
          إنهاء الدرس الأول ✅
        </button>
      </div>

    </main>
  );
}