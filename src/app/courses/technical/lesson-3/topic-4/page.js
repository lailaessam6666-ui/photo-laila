"use client";

export default function TechLesson3Topic4() {
  
  const finishTechnicalCourse = () => {
    // 1. تسجيل إتمام الدرس الثالث والاخير في المحور التقني
    localStorage.setItem('tech_lesson3_completed', 'true');
    // 2. التوجيه لصفحة الكورسات الرئيسية كما طلبتِ
    window.location.href = '/courses';
  };

  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      {/* الهيدر التقني */}
      <div className="mb-10 text-right">
        <p className="text-sm text-purple-500 font-mono mb-1">TECHNICAL / LESSON 03 / TOPIC 04</p>
        <h1 className="text-4xl font-black text-[#1A1A40]">تصدير الصور بأعلى جودة (Exporting) 📤</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700 text-right">
        <p className="mb-8 text-xl text-gray-600 font-medium">
          بعد ساعات من التعديل، لازم تخرجي الصورة صح. كل منصة وليها إعدادات بتخلي الصورة تحافظ على تفاصيلها وما تبقاش "Blurry".
        </p>

        {/* أهم إعدادات التصدير */}
        <div className="space-y-6 mb-12">
          <div className="bg-white border-2 border-purple-100 p-6 rounded-2xl shadow-sm">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">1. صيغة الملف (File Format)</h2>
            <p className="text-sm">الـ **JPEG** هي الأشهر للنشر على الويب والسوشيال ميديا. أما الـ **PNG** فبنستخدمها لو محتاجين خلفية شفافة أو جودة أعلى للرسومات.</p>
          </div>

          <div className="bg-white border-2 border-purple-100 p-6 rounded-2xl shadow-sm">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">2. مساحة الألوان (Color Space)</h2>
            <p className="text-sm">للسوشيال ميديا، دايماً اختاري **sRGB**. لو اخترتي Adobe RGB الألوان ممكن تظهر "باهتة" لما تترفع على الموبايلات.</p>
          </div>

          <div className="bg-white border-2 border-purple-100 p-6 rounded-2xl shadow-sm">
            <h2 className="font-bold text-[#1A1A40] mb-2 text-xl">3. حدة الصورة (Output Sharpening)</h2>
            <p className="text-sm">بما إن الشاشات بتختلف، إضافة "Sharpen" خفيف وقت التصدير بيخلي الصورة تبان حادة وواضحة جداً على شاشات الموبايل.</p>
          </div>
        </div>

        {/* كارت الاحتفال بنهاية المحور */}
        <div className="bg-gradient-to-br from-[#1A1A40] via-purple-900 to-indigo-900 text-white p-12 rounded-[3rem] shadow-2xl text-center relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
          <h2 className="text-3xl font-black mb-4">كده إنتِ برنسيسة في الـ Technical! 👑</h2>
          <p className="text-lg opacity-80 leading-relaxed">
            خلصنا مثلث التعريض، أنواع العدسات، وأساسيات الإيديت. <br />
            إنتِ دلوقتي جاهزة تنطلقي في المحاور الجاية بكل ثقة.
          </p>
        </div>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-8 border-t pt-8">
        <a 
          href="/courses/technical/lesson-3/topic-3" 
          className="text-gray-400 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition"
        >
          ← السابق
        </a>

        {/* زرار إنهاء المحتوي */}
        <button 
          onClick={finishTechnicalCourse}
          className="bg-purple-600 text-white px-12 py-5 rounded-2xl hover:bg-purple-700 transition-all shadow-[0_10px_30px_rgba(147,51,234,0.3)] font-bold text-xl flex items-center gap-3 group animate-bounce"
        >
          <span>إنهاء المحتوى</span>
          <span className="group-hover:translate-x-[-5px] transition-transform">🚀</span>
        </button>
      </div>

    </main>
  );
}