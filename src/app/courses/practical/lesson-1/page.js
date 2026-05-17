"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function PracticalLesson1Index() {
  const [completedTopics, setCompletedTopics] = useState({
    topic1: false,
    topic2: false,
    topic3: false,
  });

  // فحص الحالة أول ما الصفحة تفتح عشان نفتح الأقفال
  useEffect(() => {
    const checkProgress = () => {
      setCompletedTopics({
        topic1: localStorage.getItem('prac_l1_t1_completed') === 'true',
        topic2: localStorage.getItem('prac_l1_t2_completed') === 'true',
        topic3: localStorage.getItem('prac_l1_t3_completed') === 'true',
      });
    };

    checkProgress();
    // إعادة الفحص عند التركيز على الصفحة (لو رجعتي من توبيك)
    window.addEventListener('focus', checkProgress);
    return () => window.removeEventListener('focus', checkProgress);
  }, []);

  const topics = [
    { 
      id: 1, 
      title: "أهم 5 أسئلة قبل أي جلسة تصوير", 
      locked: false, // أول توبيك مفتوح دايماً
      path: "/courses/practical/lesson-1/topic-1" 
    },
    { 
      id: 2, 
      title: "أنواع العملاء وكيفية التعامل معهم", 
      locked: !completedTopics.topic1, // مقفول لحد ما تخلصي 1
      path: "/courses/practical/lesson-1/topic-2" 
    },
    { 
      id: 3, 
      title: "العقد والاتفاقية", 
      locked: !completedTopics.topic2, // مقفول لحد ما تخلصي 2
      path: "/courses/practical/lesson-1/topic-3" 
    },
    { 
      id: 4, 
      title: "سياسة استرجاع الأموال", 
      locked: !completedTopics.topic3, // مقفول لحد ما تخلصي 3
      path: "/courses/practical/lesson-1/topic-4" 
    },
  ];

  return (
    <main className="min-h-screen bg-[#F9FAFB] px-8 py-16" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 text-right">
          <p className="text-sm text-green-600 font-bold mb-2">PRACTICAL MODULE</p>
          <h1 className="text-4xl font-black text-[#1A1A40]">Client Communication Skills 🤝</h1>
          <p className="text-gray-500 mt-2">مهارات التواصل مع العملاء وإدارة الحجز</p>
        </div>

        <div className="flex flex-col gap-4">
          {topics.map((topic) => (
            <div key={topic.id}>
              {topic.locked ? (
                // تصميم الموضوع وهو مقفول 🔒
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex items-center justify-between opacity-60 bg-gray-50 cursor-not-allowed">
                  <div className="text-right">
                    <p className="text-xs text-gray-400 font-mono mb-1">TOPIC 0{topic.id}</p>
                    <h2 className="text-lg font-bold text-gray-400">{topic.title}</h2>
                  </div>
                  <span className="text-2xl">🔒</span>
                </div>
              ) : (
                // تصميم الموضوع وهو مفتوح ومتاح للضغط ▶️
                <Link href={topic.path}>
                  <div className="border-2 border-[#1A1A40] rounded-2xl p-6 flex items-center justify-between hover:shadow-xl hover:bg-white hover:border-green-500 transition-all cursor-pointer group shadow-sm bg-white">
                    <div className="text-right">
                      <p className="text-xs text-green-600 font-bold mb-1">TOPIC 0{topic.id}</p>
                      <h2 className="text-lg font-bold text-[#1A1A40] group-hover:text-green-600 transition-colors">
                        {topic.title}
                      </h2>
                    </div>
                    <span className="text-2xl group-hover:translate-x-[-5px] transition-transform">▶️</span>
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