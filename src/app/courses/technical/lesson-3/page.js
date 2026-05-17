"use client";
import Link from 'next/link';

export default function TechLesson3Index() {
  const topics = [
    { id: 1, title: "مبادئ تعديل الألوان (Color Correction)", path: "/courses/technical/lesson-3/topic-1", icon: "🎨" },
    { id: 2, title: "التعامل مع الإضاءة والظلال (Light & Shadows)", path: "/courses/technical/lesson-3/topic-2", icon: "🌗" },
    { id: 3, title: "قص الصورة وتعديل الكادر (Cropping)", path: "/courses/technical/lesson-3/topic-3", icon: "✂️" },
    { id: 4, title: "تصدير الصور بأعلى جودة (Export Settings)", path: "/courses/technical/lesson-3/topic-4", icon: "📤" },
  ];

  return (
    <main className="min-h-screen bg-[#FDFBF7] pb-20" dir="rtl">
      {/* Navbar بسيط */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm mb-12 border-b-2 border-purple-100">
        <Link href="/courses/technical" className="text-purple-900 font-bold hover:text-purple-600 transition">← العودة للمحور التقني</Link>
        <div className="font-extrabold text-2xl text-[#1A1A40]">LESSON <span className="text-purple-600">03</span></div>
      </nav>

      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-10 text-right">
          <h1 className="text-4xl font-black text-[#1A1A40] mb-2">أساسيات تعديل الصور</h1>
          <p className="text-gray-500 text-lg font-medium">اللمسات السحرية التي تحول الصورة من عادية إلى احترافية</p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {topics.map((topic) => (
            <Link href={topic.path} key={topic.id}>
              <div className="group bg-white border-l-8 border-purple-500 rounded-2xl p-6 transition-all shadow-md hover:shadow-xl cursor-pointer flex justify-between items-center hover:translate-x-[-5px]">
                <div className="flex items-center gap-6">
                   <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center text-3xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
                     {topic.icon}
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] text-purple-400 font-black uppercase tracking-[0.2em] mb-1">Topic 0{topic.id}</p>
                      <h2 className="text-xl font-bold text-[#1A1A40]">{topic.title}</h2>
                   </div>
                </div>
                <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 group-hover:border-purple-500 group-hover:text-purple-500 transition-all">
                  ←
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* كارت "لماذا التعديل؟" */}
        <div className="mt-12 p-8 bg-[#1A1A40] rounded-[2rem] text-white text-right relative overflow-hidden shadow-2xl">
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/20 rounded-full blur-3xl"></div>
          <h3 className="text-xl font-bold mb-3 text-purple-400">💡 سر المحترفين:</h3>
          <p className="text-gray-300 leading-relaxed font-medium">
            "التعديل ليس تزييفاً للواقع، بل هو محاكاة لما رأته عينك ولم تستطع الكاميرا تسجيله بالكامل."
          </p>
        </div>
      </div>
    </main>
  );
}