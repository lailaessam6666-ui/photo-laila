export default function TechTopic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-blue-500 font-mono mb-1">TECHNICAL / LESSON 01 / TOPIC 01</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">فتحة العدسة (Aperture) 📸</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600">
          تخيلي إن فتحة العدسة هي "بؤبؤ" العين؛ لما الدنيا بتضلم بتوسع عشان تدخل نور أكتر، ولما النور بيكون قوي بتضيق. بس في التصوير، هي بتتحكم في حاجة تانية سحرية وهي **"العزل"**.
        </p>

        {/* كروت المقارنة */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border-t-4 border-[#1A1A40] rounded-2xl p-8 shadow-lg hover:translate-y-[-5px] transition-transform">
            <div className="text-4xl mb-4">🔅</div>
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl text-center">فتحة واسعة (f/1.8)</h2>
            <ul className="text-sm space-y-2 list-none">
              <li>✅ تدخل كمية نور **كبيرة** جداً.</li>
              <li>✅ تعمل عزل قوي (خلفية ضبابية).</li>
              <li>🎯 مثالية لتصوير **الأشخاص (Portraits)**.</li>
            </ul>
          </div>

          <div className="bg-white border-t-4 border-blue-500 rounded-2xl p-8 shadow-lg hover:translate-y-[-5px] transition-transform text-right">
            <div className="text-4xl mb-4 text-center">🔆</div>
            <h2 className="font-bold text-[#1A1A40] mb-3 text-2xl text-center">فتحة ضيقة (f/16)</h2>
            <ul className="text-sm space-y-2 list-none">
              <li>✅ تدخل كمية نور **قليلة**.</li>
              <li>✅ تخلي كل الكادر واضح (من القريب للبعيد).</li>
              <li>🎯 مثالية لتصوير **المناظر الطبيعية (Landscapes)**.</li>
            </ul>
          </div>
        </div>

        {/* قاعدة الـ f-number */}
        <div className="bg-[#1A1A40] text-white p-8 rounded-3xl relative overflow-hidden shadow-2xl mb-10">
          <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">💡 القاعدة الذهبية (العلاقة العكسية):</h3>
          <p className="opacity-90 leading-relaxed text-lg">
            كل ما **قل الرقم** (مثلاً f/1.4) <span className="text-blue-400 font-bold">زادت الفتحة</span> وزاد العزل. <br/>
            كل ما **زاد الرقم** (مثلاً f/22) <span className="text-blue-400 font-bold">صغرت الفتحة</span> واختفى العزل.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-1" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← الفهرس
        </a>

        <a 
          href="/courses/technical/lesson-1/topic-2" 
          className="bg-[#1A1A40] text-white px-10 py-4 rounded-2xl hover:bg-[#2D2D5F] transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: سرعة الغالق ←
        </a>
      </div>

    </main>
  );
}