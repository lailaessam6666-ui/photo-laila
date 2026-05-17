"use client"; 
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Lesson2Topics() {
  const [unlockedTopics, setUnlockedTopics] = useState(1);

  // تحديث المواضيع المفتوحة (اختياري لو عاوزة سيستم احترافي)
  // حالياً هنخلينا في البسيط ونعرض الـ 4 موضوعات
  
  return (
    <main className="min-h-screen bg-[#F8F7FF] pb-20" dir="rtl">
      
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm mb-12">
        <Link href="/courses/creative" className="text-[#5B2D8E] font-bold">← العودة للمحور الإبداعي</Link>
        <div className="font-bold text-2xl text-[#1A1A40]">Lens</div>
      </nav>

      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-[#1A1A40] mb-2">Lesson 2: Light and Shadow 💡</h1>
        <p className="text-gray-500">فهم لغة الضوء والظلال في التصوير</p>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col gap-4 px-4">
        
        {/* الموضوع الأول */}
        <Link href="/courses/creative/lesson-2/topic-1">
          <div className="bg-white border-2 border-[#5B2D8E] rounded-2xl p-6 cursor-pointer hover:bg-[#F5F3FF] transition shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-white bg-[#5B2D8E] p-2 rounded-lg">▶️</span>
              <div className="text-right">
                <p className="text-xs text-gray-400">Topic 1</p>
                <h2 className="text-xl font-bold text-[#1A1A40]">سحر الضوء الطبيعي</h2>
              </div>
            </div>
          </div>
        </Link>

        {/* الموضوع الثاني */}
        <Link href="/courses/creative/lesson-2/topic-2">
          <div className="bg-white border-2 border-[#5B2D8E] rounded-2xl p-6 cursor-pointer hover:bg-[#F5F3FF] transition shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-white bg-[#5B2D8E] p-2 rounded-lg">▶️</span>
              <div className="text-right">
                <p className="text-xs text-gray-400">Topic 2</p>
                <h2 className="text-xl font-bold text-[#1A1A40]">خلق الظلال الدرامية</h2>
              </div>
            </div>
          </div>
        </Link>

        {/* الموضوع الثالث */}
        <Link href="/courses/creative/lesson-2/topic-3">
          <div className="bg-white border-2 border-[#5B2D8E] rounded-2xl p-6 cursor-pointer hover:bg-[#F5F3FF] transition shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-white bg-[#5B2D8E] p-2 rounded-lg">▶️</span>
              <div className="text-right">
                <p className="text-xs text-gray-400">Topic 3</p>
                <h2 className="text-xl font-bold text-[#1A1A40]">أساسيات الإضاءة الصناعية</h2>
              </div>
            </div>
          </div>
        </Link>

        {/* الموضوع الرابع (اللي مكنش موجود) */}
        <Link href="/courses/creative/lesson-2/topic-4">
          <div className="bg-white border-2 border-[#5B2D8E] rounded-2xl p-6 cursor-pointer hover:bg-[#F5F3FF] transition shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-white bg-[#5B2D8E] p-2 rounded-lg">▶️</span>
              <div className="text-right">
                <p className="text-xs text-gray-400">Topic 4</p>
                <h2 className="text-xl font-bold text-[#1A1A40]">مود الإضاءة وتأثيره النفسي</h2>
              </div>
            </div>
          </div>
        </Link>

      </div>
    </main>
  );
}