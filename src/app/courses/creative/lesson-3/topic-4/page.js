"use client";

export default function StorytellingTopic4() {
  
  const finishAllCreative = () => {
    // 1. حفظ إتمام الدرس الثالث
    localStorage.setItem('lesson3_completed', 'true');
    
    // 2. التوجيه لصفحة الكورسات الرئيسية (اللي فيها العملي والإبداعي والتقني)
    // تأكدي من أن المسار "/courses" هو المسار الصحيح لهذه الصفحة عندك
    window.location.href = '/courses'; 
  };

  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8 text-right">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 3 → Topic 4</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">التعديل الفني وإبراز المود (Mood Editing) 🎨</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-6 text-lg">
          التعديل هو اللمسة السحرية اللي بتأكد على الشعور اللي عوزاه يوصل للمشاهد. بالألوان والتباين، بنقدر نحول صورة عادية لحكاية سينمائية.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl text-center">
            <h3 className="font-bold text-orange-900 mb-1">الألوان الدافئة 🍊</h3>
            <p className="text-[10px] text-orange-800">حنين، سعادة، وألفة.</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl text-center">
            <h3 className="font-bold text-blue-900 mb-1">الألوان الباردة ❄️</h3>
            <p className="text-[10px] text-blue-800">هدوء، غموض، أو وحدة.</p>
          </div>
          <div className="bg-gray-100 border border-gray-200 p-4 rounded-xl text-center">
            <h3 className="font-bold text-gray-900 mb-1">الأبيض والأسود 🏁</h3>
            <p className="text-[10px] text-gray-800">تركيز كامل على الدراما والقصة.</p>
          </div>
        </div>

        <div className="bg-[#1A1A40] text-white p-8 rounded-3xl shadow-lg border-b-8 border-[#5B2D8E]">
          <h2 className="text-2xl font-bold mb-4">🏆 مبروك! أنهيت المحور الإبداعي</h2>
          <p className="opacity-90 leading-relaxed">
            لقد تعلمت أساسيات التكوين، سحر الإضاءة، وفن بناء القصة. أنت الآن جاهز لتطبيق هذه المهارات في المحاور الأخرى.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-3/topic-3" 
          className="text-gray-500 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          ← السابق
        </a>

        {/* زر الإنهاء النهائي */}
        <button 
          onClick={finishAllCreative}
          className="bg-[#5B2D8E] text-white px-10 py-4 rounded-xl hover:bg-[#4A2475] transition shadow-lg font-bold text-lg flex items-center gap-2 group"
        >
          <span>إنهاء المسار الإبداعي</span>
          <span className="group-hover:translate-x-[-5px] transition-transform">🎓</span>
        </button>
      </div>

    </main>
  );
}
