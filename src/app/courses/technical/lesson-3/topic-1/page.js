"use client";

export default function TechLesson3Topic1() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني - بنستخدم اللون البنفسجي لتمييز درس التعديل */}
      <div className="mb-10 text-right">
        <p className="text-sm text-purple-500 font-mono mb-1">TECHNICAL / LESSON 03 / TOPIC 01</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">تصحيح الألوان (Color Correction) 🎨</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600 font-medium">
          تصحيح الألوان هو أول خطوة في "الإيديت". الهدف منه مش تجميل الصورة، لكن جعل الألوان تبدو طبيعية كما تراها العين البشرية، ومعالجة أخطاء الكاميرا في قراءة الضوء.
        </p>

        {/* المفاهيم الأساسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white border-2 border-purple-100 p-8 rounded-3xl shadow-sm">
            <h2 className="font-bold text-purple-700 mb-3 text-2xl">توازن اللون الأبيض (White Balance)</h2>
            <p className="text-sm leading-relaxed">
              هو المسؤول عن "حرارة" الصورة. لو الصورة مايلة للأزرق بتكون "باردة" (Cold)، ولو مايلة للبرتقالي بتكون "دافئة" (Warm). بنعدله عشان الأبيض يظهر "أبيض" فعلاً.
            </p>
          </div>

          <div className="bg-white border-2 border-purple-100 p-8 rounded-3xl shadow-sm">
            <h2 className="font-bold text-purple-700 mb-3 text-2xl">التشبع (Saturation)</h2>
            <p className="text-sm leading-relaxed">
              بيتحكم في قوة وبروز الألوان. زيادة التشبع بتخلي الألوان "فقعة"، وتقليله لحد الصفر بيحول الصورة لـ "أبيض وأسود".
            </p>
          </div>
        </div>

        {/* نصيحة تقنية */}
        <div className="bg-purple-900 text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-purple-400"></div>
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
            <span>💡</span> قاعدة الـ RAW vs JPEG:
          </h3>
          <p className="opacity-90 leading-relaxed text-sm">
            لو صورتي بصيغة **RAW**، هتقدري تتحكمي في الألوان والـ White Balance في التعديل بحرية كاملة من غير ما تفقد جودة الصورة. أما الـ **JPEG** فخيارات تعديل الألوان فيها محدودة جداً لأن البيانات بتكون "اتضغطت".
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-3" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← الفهرس
        </a>

        <a 
          href="/courses/technical/lesson-3/topic-2" 
          className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: الضوء والظلال ←
        </a>
      </div>

    </main>
  );
}