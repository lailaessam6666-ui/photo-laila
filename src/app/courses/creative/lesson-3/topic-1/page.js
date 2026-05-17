export default function StorytellingTopic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8 text-right">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 3 → Topic 1</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">بناء القصة المرئية (Visual Storytelling) 📖</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-6 text-lg font-medium">
          الصورة مش مجرد لقطة حلوة، الصورة هي "حكاية" بنحكيها من غير ولا كلمة. في الدرس ده هنتعلم إزاي نخلي اللي يشوف صورتك يقف قدامها ويحاول يفهم الحكاية اللي وراها.
        </p>

        <div className="bg-white border-2 border-[#5B2D8E] rounded-2xl p-8 shadow-sm mb-10">
          <h2 className="font-bold mb-4 text-[#1A1A40] text-xl">أساسيات القصة في الصورة:</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <span className="bg-[#5B2D8E] text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1">1</span>
              <div>
                <h3 className="font-bold text-[#1A1A40]">الشعور (The Emotion)</h3>
                <p className="text-sm text-gray-600">قبل ما تدوسي على الزرار، اسألي نفسك: أنا عاوز الناس تحس بإيه؟ (هدوء، وحدة، حماس، أو غموض؟)</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start">
              <span className="bg-[#5B2D8E] text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1">2</span>
              <div>
                <h3 className="font-bold text-[#1A1A40]">السياق (The Context)</h3>
                <p className="text-sm text-gray-600">استخدمي "أدلة" في الكادر تعرفنا القصة (مثلاً: منديل ورق مبلول بيحكي عن حزن، أو جزمة جري عند الباب بتحكي عن انطلاق).</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#F5F3FF] p-6 rounded-xl italic border-r-4 border-[#5B2D8E]">
          "المصور الشاطر مش اللي بيصور اللي هو شايفه، ده اللي بيصور اللي هو "حاسس بيه" وبيخلينا نحسه معاه."
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-3" 
          className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition text-gray-600"
        >
          ← فهرس الدرس الثالث
        </a>
        
        <a 
          href="/courses/creative/lesson-3/topic-2" 
          className="bg-[#5B2D8E] text-white px-8 py-3 rounded-lg hover:bg-[#4A2475] transition shadow-md font-medium"
        >
          الموضوع التالي: اختيار الأبطال ←
        </a>
      </div>

    </main>
  );
}