"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function TechLesson2Index() {
  const [completedTopics, setCompletedTopics] = useState([]);

  // لو حابة مستقبلاً تظهري علامة صح على المواضيع اللي خلصت
  useEffect(() => {
    // ممكن نطورها لاحقاً
  }, []);

  const topics = [
    { id: 1, title: "البعد البؤري (Focal Length)", path: "/courses/technical/lesson-2/topic-1", icon: "📏" },
    { id: 2, title: "العدسات الثابتة vs الزووم", path: "/courses/technical/lesson-2/topic-2", icon: "🔭" },
    { id: 3, title: "العدسات المتخصصة (ماكرو وفير آي)", path: "/courses/technical/lesson-2/topic-3", icon: "🔬" },
    { id: 4, title: "الخلاصة: كيف تختار عدستك؟", path: "/courses/technical/lesson-2/topic-4", icon: "🎯" },
  ];

  return (
    <main className="min-h-screen bg-[#F0F2F5] pb-20" dir="rtl">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm mb-12">
        <Link href="/courses/technical" className="text-[#1A1A40] font-bold">← العودة للفهرس التقني</Link>
        <div className="font-extrabold text-2xl text-[#1A1A40] tracking-tighter">LESSON <span className="text-blue-600">02</span></div>
      </nav>

      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-10 text-right">
          <h1 className="text-4xl font-black text-[#1A1A40] mb-2">أنواع العدسات واستخداماتها</h1>
          <p className="text-gray-500 text-lg">كل ما تحتاجين معرفته عن "عيون" الكاميرا وكيفية اختيارها</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {topics.map((topic) => (
            <Link href={topic.path} key={topic.id}>
              <div className="group bg-white border-2 border-transparent hover:border-blue-600 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md cursor-pointer flex justify-between items-center">
                <div className="flex items-center gap-6">
                   <span className="text-3xl grayscale group-hover:grayscale-0 transition">{topic.icon}</span>
                   <div className="text-right">
                      <p className="text-xs text-gray-400 font-mono tracking-widest">TOPIC 0{topic.id}</p>
                      <h2 className="text-xl font-bold text-[#1A1A40] group-hover:text-blue-600 transition">{topic.title}</h2>
                   </div>
                </div>
                <span className="text-gray-300 group-hover:text-blue-600 transition-transform group-hover:translate-x-[-5px]">
                  ←
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* ملحوظة تشجيعية */}
        <div className="mt-12 p-8 bg-gradient-to-r from-[#1A1A40] to-blue-900 rounded-3xl text-white text-right shadow-xl">
          <p className="text-lg leading-relaxed italic opacity-90">
            "العدسة هي التي تحدد زاوية رؤيتك للعالم، فاختاري عدستك بعناية."
          </p>
        </div>
      </div>
    </main>
  );
}