"use client";

export default function TechLesson3Topic2() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-purple-500 font-mono mb-1">TECHNICAL / LESSON 03 / TOPIC 02</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">الإضاءة والظلال (Light & Shadows) 🌗</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600 font-medium">
          بعد ما ظبطنا الألوان، لازم نتحكم في "توزيع الضوء". الإيديت بيسمح لنا نرجع تفاصيل كانت ضايعة في المناطق الضلمة أو نهدي الإضاءة اللي كانت فاقعة زيادة.
        </p>

        {/* أدوات التحكم في الإضاءة */}
        <div className="space-y-6 mb-12">
          <div className="bg-white border-r-8 border-purple-600 p-6 shadow-md rounded-l-xl transition-transform hover:scale-[1.01]">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">1. التعريض (Exposure)</h2>
            <p className="text-sm">بيتحكم في إضاءة الصورة "ككل". رفعه بيفتح الصورة كلها، وتنزيله بيغمقها كلها.</p>
          </div>

          <div className="bg-white border-r-8 border-indigo-500 p-6 shadow-md rounded-l-xl transition-transform hover:scale-[1.01]">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">2. التباين (Contrast)</h2>
            <p className="text-sm">هو الفرق بين أفتح حتة وأغمق حتة. زيادة التباين بتخلي الأسود "أسود أكتر" والأبيض "أبيض أكتر"، وده بيدي قوة للصورة.</p>
          </div>

          <div className="bg-white border-r-8 border-blue-400 p-6 shadow-md rounded-l-xl transition-transform hover:scale-[1.01]">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">3. المناطق الساطعة والظلال (Highlights & Shadows)</h2>
            <p className="text-sm">أهم أدوات الإنقاذ! الـ **Highlights** بتتحكم في المناطق المنورة بس (زي السما)، والـ **Shadows** بتتحكم في المناطق الضلمة بس عشان تظهر تفاصيلها.</p>
          </div>
        </div>

        {/* نصيحة ذهبية */}
        <div className="bg-gradient-to-l from-purple-100 to-transparent p-8 rounded-r-[2rem] border-r-4 border-purple-600">
          <h3 className="text-xl font-bold text-purple-900 mb-3 italic">🧐 إيه هو الـ Clipping؟</h3>
          <p className="text-gray-700 leading-relaxed text-sm">
            خلي بالك وإنتِ بتعدلي الإضاءة إنك متوصلش لمرحلة الـ **Clipping**، وهي إنك تفتح الإضاءة زيادة لدرجة إن تفاصيل السما مثلاً تختفي وتبقى "بيضا سادة"، أو تغمق الظلال لدرجة إنها تبقى "سواد تام" ملوش ملامح. دايماً عينينا على الـ **Histogram**!
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-3/topic-1" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← السابق
        </a>

        <a 
          href="/courses/technical/lesson-3/topic-3" 
          className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition shadow-xl font-bold text-lg flex items-center gap-2"
        >
          التالي: القص وتعديل الكادر ←
        </a>
      </div>

    </main>
  );
}