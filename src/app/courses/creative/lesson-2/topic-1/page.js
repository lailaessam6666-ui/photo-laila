export default function LightTopic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 2 → Topic 1</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">سحر الضوء الطبيعي ☀️</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6 text-lg">
          الضوء هو "الفرشاة" اللي بيرسم بيها المصور. في الدرس ده هنتعلم إزاي نستخدم ضوء ربنا (الشمس) عشان نطلع صور شكلها احترافي من غير معدات غالية.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border rounded-xl p-6 shadow-sm">
            <h2 className="font-bold mb-3 text-[#5B2D8E]">الساعة الذهبية (Golden Hour)</h2>
            <p className="text-sm italic text-gray-500">الوقت اللي قبل الغروب بساعة أو بعد الشروق بساعة.</p>
            <p className="mt-2 text-sm text-gray-600">بيكون الضوء فيه ناعم، لونه ذهبي، ومبيعملش ظلال قوية وشكلها وحش ع الوش.</p>
          </div>

          <div className="bg-white border rounded-xl p-6 shadow-sm">
            <h2 className="font-bold mb-3 text-[#5B2D8E]">الضوء الجانبي (Side Lighting)</h2>
            <p className="text-sm text-gray-600">لما تخلي الشباك على جنبك اليمين أو الشمال، ده بيدي عمق للصورة وبيبرز تفاصيل الملامح أو المنتج.</p>
          </div>
        </div>
      </section>

      {/* نصيحة للمصور الذكي */}
      <div className="bg-[#F5F3FF] border-r-4 border-[#5B2D8E] p-6 mb-12 rounded-l-lg">
        <h2 className="font-bold text-[#5B2D8E] mb-2 flex items-center gap-2">
          💡 سر المهنة:
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          لو الشمس قوية جداً وعاملة ظلال سودة، صوري في "الضليلة" (Shadow) أو استني سحابة تغطي الشمس. السحاب بيشتغل كـ "سوفت بوكس" طبيعي بينعم الضوء جداً.
        </p>
      </div>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-2" 
          className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition text-gray-600"
        >
          ← العودة للفهرس
        </a>
        
        {/* الزرار هنا أصبح فعالاً وينقلك للموضوع الثاني */}
        <a 
          href="/courses/creative/lesson-2/topic-2" 
          className="bg-[#5B2D8E] text-white px-8 py-3 rounded-lg hover:bg-[#4A2475] transition shadow-md font-medium"
        >
          الموضوع التالي: الظلال ←
        </a>
      </div>

    </main>
  );
}