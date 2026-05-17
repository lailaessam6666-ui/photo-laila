"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CreativeLesson1() {
  const [completedTopics, setCompletedTopics] = useState({
    topic1: false,
    topic2: false,
    topic3: false,
  });

  useEffect(() => {
    const checkProgress = () => {
      setCompletedTopics({
        topic1: localStorage.getItem('creative_l1_t1_completed') === 'true',
        topic2: localStorage.getItem('creative_l1_t2_completed') === 'true',
        topic3: localStorage.getItem('creative_l1_t3_completed') === 'true',
      });
    };

    checkProgress();
    window.addEventListener('focus', checkProgress);
    return () => window.removeEventListener('focus', checkProgress);
  }, []);

  const topics = [
    { id: 1, title: "قاعدة الأثلاث (Rule of Thirds)", locked: false, path: "/courses/creative/lesson-1/topic-1" },
    { id: 2, title: "الخطوط القيادية (Leading Lines)", locked: !completedTopics.topic1, path: "/courses/creative/lesson-1/topic-2" },
    { id: 3, title: "التأطير الطبيعي (Framing)", locked: !completedTopics.topic2, path: "/courses/creative/lesson-1/topic-3" },
    { id: 4, title: "توازن الكتلة واللون", locked: !completedTopics.topic3, path: "/courses/creative/lesson-1/topic-4" },
  ];

  return (
    <main className="min-h-screen bg-[#F8F9FF] px-8 py-16" dir="rtl">
      <div className="max-w-3xl mx-auto">

        <div className="mb-12 text-right">
          <p className="text-sm text-[#5B2D8E] font-bold mb-2 tracking-[0.2em] uppercase">Creative Module</p>
          <h1 className="text-4xl font-black text-[#1A1A40] mb-4">فن التكوين البصري 🖼️</h1>
          <p className="text-gray-500 font-medium">تعلم كيف ترى العالم بعين فنان قبل أن تضغط على الزر.</p>
        </div>

        <div className="flex flex-col gap-5">
          {topics.map((topic) => (
            <div key={topic.id}>
              {topic.locked ? (
                <div className="border-2 border-dashed border-gray-200 rounded-3xl p-7 flex items-center justify-between opacity-50 bg-gray-50/50 cursor-not-allowed">
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-mono mb-1 tracking-widest">TOPIC 0{topic.id}</p>
                    <h2 className="text-xl font-bold text-gray-400">{topic.title}</h2>
                  </div>
                  <span className="text-2xl">🔒</span>
                </div>
              ) : (
                <Link href={topic.path}>
                  <div className="border-2 border-[#1A1A40] rounded-3xl p-7 flex items-center justify-between hover:shadow-xl hover:bg-white hover:border-[#5B2D8E] hover:translate-y-[-3px] transition-all cursor-pointer group bg-white">
                    <div className="text-right">
                      <p className="text-[10px] text-[#5B2D8E] font-black mb-1 uppercase tracking-widest">Topic 0{topic.id}</p>
                      <h2 className="text-2xl font-black text-[#1A1A40] group-hover:text-[#5B2D8E] transition-colors">
                        {topic.title}
                      </h2>
                    </div>
                    <div className="w-14 h-14 rounded-full border-2 border-[#1A1A40] flex items-center justify-center group-hover:bg-[#5B2D8E] group-hover:border-[#5B2D8E] transition-all">
                      <span className="text-xl">✨</span>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}