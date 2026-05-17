export default function StorytellingTopic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8 text-right">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 3 → Topic 3</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">التفاعل والربط (The Interaction) 🔗</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-6 text-lg">
          بعد ما اخترنا بطل القصة، لازم نعرف إزاي نربطه باللي حواليه. التفاعل بين العناصر هو اللي بيخلي العين تتحرك جوه الصورة وتحس بالعمق.
        </p>

        <div className="space-y-6 mb-10">
          {/* نقطة الربط بالإضاءة */}
          <div className="bg-white border-l-4 border-[#5B2D8E] p-6 shadow-sm rounded-r-xl">
            <h2 className="font-bold text-[#5B2D8E] mb-2 text-xl">1. الضوء كـ "مرشد"</h2>
            <p className="text-sm leading-relaxed">
              استخدمي النور عشان تشاوري على البطل. لما يكون البطل في منطقة منورة واللي حواليه ضلمة، إنتي كدة بتجبري المشاهد يركز على بداية القصة.
            </p>
          </div>

          {/* نقطة الربط بالتكوين */}
          <div className="bg-white border-l-4 border-pink-500 p-6 shadow-sm rounded-r-xl">
            <h2 className="font-bold text-pink-600 mb-2 text-xl">2. الخطوط الرائدة (Leading Lines)</h2>
            <p className="text-sm leading-relaxed">
              استخدمي عناصر في المكان (زي سور، طريق، أو حتى حافة ترابيزة) عشان توصل العين للبطل بتاعك. الخطوط دي هي "المسار" اللي المشاهد بيمشي وراه.
            </p>
          </div>

          {/* نقطة التباين */}
          <div className="bg-white border-l-4 border-green-500 p-6 shadow-sm rounded-r-xl">
            <h2 className="font-bold text-green-600 mb-2 text-xl">3. التباين (Contrast)</h2>
            <p className="text-sm leading-relaxed">
              التباين مش بس ألوان؛ التباين ممكن يكون في المعنى. (مثلاً: وردة ملونة وسط رصيف رمادي قديم). الاختلاف ده هو اللي بيخلق "الصراع" الدرامي في القصة.
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-2xl">
          <h3 className="font-bold text-yellow-800 mb-2">📸 تمرين صغير:</h3>
          <p className="text-sm text-yellow-900">
            حاولي تصوري صورة يكون فيها بطلين بينهم علاقة. (مثلاً: طفل بيبص من الشباك، أو قطة مستنية قدام باب مقفول). حاولي تخلي "المساحة" اللي بينهم تحكي جزء من الحكاية.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-3/topic-2" 
          className="text-gray-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        <a 
          href="/courses/creative/lesson-3/topic-4" 
          className="bg-[#5B2D8E] text-white px-8 py-3 rounded-lg hover:bg-[#4A2475] transition shadow-md font-medium"
        >
          الموضوع الأخير: التعديل الفني ←
        </a>
      </div>

    </main>
  );
}