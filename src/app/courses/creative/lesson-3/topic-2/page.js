export default function StorytellingTopic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8 text-right">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 3 → Topic 2</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">اختيار العناصر "الأبطال" (The Subject) 🎭</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-6 text-lg">
          زي أي فيلم سينما، صورتك محتاجة "بطل". مش لازم يكون شخص، ممكن يكون عنصر بسيط جداً بس هو اللي بيخطف العين وبيحكي الحكاية.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="border-2 border-[#5B2D8E] rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition">
            <h2 className="font-bold text-[#1A1A40] mb-3 text-xl">1. البطل الرئيسي (Primary Subject)</h2>
            <p className="text-sm leading-relaxed">
              هو العنصر اللي لو شلناه من الصورة، المعنى هيختفي تماماً. لازم يكون هو "مركز الجذب" في الكادر، سواء بحجمه، لونه، أو مكانه.
            </p>
          </div>

          <div className="border-2 border-[#5B2D8E] rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition">
            <h2 className="font-bold text-[#1A1A40] mb-3 text-xl">2. العناصر المساعدة (The Supporting Cast)</h2>
            <p className="text-sm leading-relaxed">
              دي "الأدلة" اللي حوالين البطل. زي نضارة قراءة جنب كتاب، أو وردة دبلانة جنب صورة قديمة. العناصر دي هي اللي بتبني "السياق" وتكمل القصة.
            </p>
          </div>
        </div>

        <div className="bg-[#1A1A40] text-white p-8 rounded-3xl relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-2 h-full bg-yellow-400"></div>
          <h3 className="text-xl font-bold mb-4">⚠️ قاعدة "أقل هو أكثر" (Less is More)</h3>
          <p className="opacity-90 leading-relaxed text-sm">
            أكبر غلطة بيقع فيها المبتدئين هي حشو الكادر بعناصر كتير بتشتت العين. المصور المحترف هو اللي بيعرف "يمسح" الحاجات اللي مالهاش لازمة عشان يسيب البطل يلمع لوحده. الفراغ في الصورة أحياناً بيدي مساحة للمشاهد إنه "يتنفس" ويفهم القصة أسرع.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/creative/lesson-3/topic-1" 
          className="text-gray-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          ← الموضوع السابق
        </a>

        <a 
          href="/courses/creative/lesson-3/topic-3" 
          className="bg-[#5B2D8E] text-white px-8 py-3 rounded-lg hover:bg-[#4A2475] transition shadow-md font-medium"
        >
          الموضوع التالي: التفاعل والربط ←
        </a>
      </div>

    </main>
  );
}