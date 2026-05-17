export default function LightTopic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر */}
      <div className="mb-8 text-right">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 2 → Topic 3</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">أساسيات الإضاءة الصناعية (Artificial Lighting) 🔦</h1>
      </div>

      {/* المحتوى التعليمي */}
      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-6 text-lg">
          مش دايماً هنعتمد على الشمس؛ أحياناً بنحتاج نصور بالليل أو في مكان مقفول. هنا بيجي دور الإضاءة الصناعية، وميزتها إننا بنقدر نتحكم في مكانها وقوتها ولونها تماماً.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="border-2 border-dashed border-[#5B2D8E] rounded-2xl p-6 hover:bg-[#F5F3FF] transition shadow-sm">
            <h2 className="font-bold mb-3 text-[#1A1A40] text-xl">1. الإضاءة المباشرة (Direct) 💡</h2>
            <p className="text-sm leading-relaxed">
              لما تسلطي الكشاف أو الفلاش على الهدف فوراً. دي بتطلع تفاصيل حادة وظلال قوية، ومناسبة جداً لو عاوزة تبرزي "ملمس" (Texture) حاجة معينة.
            </p>
          </div>

          <div className="border-2 border-dashed border-[#5B2D8E] rounded-2xl p-6 hover:bg-[#F5F3FF] transition shadow-sm">
            <h2 className="font-bold mb-3 text-[#1A1A40] text-xl">2. الإضاءة المرتدة (Bounce) 🏳️</h2>
            <p className="text-sm leading-relaxed">
              بدل ما توجهي النور للهدف، وجهيه للسقف أو حيطة بيضا جنبك. النور هيرتد "ناعم" ومتوزع كأنه ضوء شباك طبيعي، ودي أحسن طريقة لتصوير الأشخاص.
            </p>
          </div>
        </div>

        {/* صندوق نصيحة تقنية */}
        <div className="bg-gray-900 text-green-400 p-8 rounded-3xl font-mono text-sm relative overflow-hidden shadow-xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-[#5B2D8E]"></div>
          <p className="mb-2">// نصيحة احترافية لتجنب تداخل الألوان:</p>
          <p className="opacity-90">
            تجنبي خلط "لمبة صفراء" مع "ضوء نهار أزرق" في كادر واحد. ده بيخلي الألوان تطلع مشوهة وصعبة جداً في التعديل (Color Correction). وحدي لون الإضاءة في المكان كله.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-2/topic-2" 
          className="text-gray-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        {/* الزرار ينقل للموضوع الرابع (مود الإضاءة) */}
        <a 
          href="/courses/creative/lesson-2/topic-4" 
          className="bg-[#5B2D8E] text-white px-8 py-3 rounded-lg hover:bg-[#4A2475] transition shadow-md font-medium"
        >
          الموضوع التالي: مود الإضاءة ←
        </a>
      </div>

    </main>
  );
}