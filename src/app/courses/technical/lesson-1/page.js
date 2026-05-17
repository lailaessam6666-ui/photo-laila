"use client";
import Link from 'next/link';

export default function TechLesson1Index() {
  // هنا ممكن نستخدم الـ localStorage مستقبلاً عشان نحدد الدروس المخلصة
  
  const topics = [
    { id: 1, title: "فتحة العدسة (Aperture)", path: "/courses/technical/lesson-1/topic-1", icon: "📸" },
    { id: 2, title: "سرعة الغالق (Shutter Speed)", path: "/courses/technical/lesson-1/topic-2", icon: "⏱️" },
    { id: 3, title: "حساسية الضوء (ISO)", path: "/courses/technical/lesson-1/topic-3", icon: "💡" },
    { id: 4, title: "موازنة التعريض (Exposure Triangle)", path: "/courses/technical/lesson-1/topic-4", icon: "🔺" },
  ];

  return (
    <main className="min-h-screen bg-[#F0F2F5] pb-20" dir="rtl">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm mb-12">
        <Link href="/courses" className="text-[#1A1A40] font-bold">← العودة للمحاور</Link>
        <div className="font-extrabold text-2xl text-[#1A1A40] tracking-tighter">TECHNICAL <span className="text-blue-600">HUB</span></div>
      </nav>

      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-10">
          <h1 className="text-4xl font-black text-[#1A1A40] mb-2 text-right">Lesson 1: Camera Settings</h1>
          <p className="text-gray-500 text-lg text-right">إتقان مثلث التعريض وكيفية التحكم في الضوء يدوياً</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {topics.map((topic) => (
            <Link href={topic.path} key={topic.id}>
              <div className="group bg-white border-2 border-transparent hover:border-[#1A1A40] rounded-2xl p-6 transition-all shadow-sm hover:shadow-md cursor-pointer flex justify-between items-center">
                <div className="flex items-center gap-6">
                   <span className="text-3xl grayscale group-hover:grayscale-0 transition">{topic.icon}</span>
                   <div className="text-right">
                      <p className="text-xs text-gray-400 font-mono">TOPIC 0{topic.id}</p>
                      <h2 className="text-xl font-bold text-[#1A1A40]">{topic.title}</h2>
                   </div>
                </div>
                <span className="text-gray-300 group-hover:text-[#1A1A40] transition-transform group-hover:translate-x-[-5px]">
                  ←
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* ملحوظة للمستخدم */}
        <div className="mt-12 p-6 bg-blue-100 rounded-2xl border-2 border-blue-200 text-blue-900 text-sm leading-relaxed text-right italic">
          "في نهاية هذا الدرس، ستتمكنين من التصوير بالوضع اليدوي (Manual Mode) تماماً كالمحترفين."
        </div>
      </div>
    </main>
  );
}