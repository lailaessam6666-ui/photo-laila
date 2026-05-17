"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Practical() {
  const [isLesson1Done, setIsLesson1Done] = useState(false);
  const [isLesson2Done, setIsLesson2Done] = useState(false);
  const [isLesson3Done, setIsLesson3Done] = useState(false);

  useEffect(() => {
    const checkProgress = () => {
      const lesson1 = localStorage.getItem('practical_lesson1_completed');
      const lesson2 = localStorage.getItem('practical_lesson2_completed');
      const lesson3 = localStorage.getItem('practical_lesson3_completed');

      if (lesson1 === 'true') setIsLesson1Done(true);
      if (lesson2 === 'true') setIsLesson2Done(true);
      if (lesson3 === 'true') setIsLesson3Done(true);
    };

    checkProgress();
    window.addEventListener('focus', checkProgress);
    return () => window.removeEventListener('focus', checkProgress);
  }, []);

  return (
    <main className="min-h-screen bg-[#F8F9FF] pb-20" dir="rtl">
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-[#1A1A40]">Practical 📋</h1>
        <p className="text-gray-500 mt-2 font-medium">Managing sessions and client communication</p>
      </div>

      <div className="max-w-3xl mx-auto px-6 space-y-6">

        {/* الدرس الأول - مفتوح دائماً */}
        <Link href="/courses/practical/lesson-1">
          <div className={`bg-white border-2 rounded-3xl p-8 shadow-sm transition hover:shadow-md cursor-pointer ${isLesson1Done ? 'border-green-500' : 'border-[#1A1A40]'}`}>
            <div className="flex justify-between items-center text-right">
              <div className="flex items-center gap-4">
                <span className="text-xl">{isLesson1Done ? "✅" : "▶️"}</span>
                <h2 className={`text-xl font-bold ${isLesson1Done ? 'text-green-700' : 'text-[#1A1A40]'}`}>Lesson 1: Client Communication Skills</h2>
              </div>
              <span className="text-gray-300 text-[10px] font-bold uppercase tracking-widest">{isLesson1Done ? 'Completed' : 'Start'}</span>
            </div>
          </div>
        </Link>

        {/* الدرس الثاني - يفتح بعد الأول */}
        {isLesson1Done ? (
          <Link href="/courses/practical/lesson-2">
            <div className={`bg-white border-2 rounded-3xl p-8 shadow-sm transition hover:shadow-md cursor-pointer ${isLesson2Done ? 'border-green-500' : 'border-blue-600'}`}>
              <div className="flex justify-between items-center text-right">
                <div className="flex items-center gap-4">
                  <span className="text-xl">{isLesson2Done ? "✅" : "🆕"}</span>
                  <h2 className={`text-xl font-bold ${isLesson2Done ? 'text-green-700' : 'text-[#1A1A40]'}`}>Lesson 2: How to Translate Client Vision into a Shot</h2>
                </div>
                <span className="text-blue-600 text-[10px] font-bold uppercase tracking-widest">{isLesson2Done ? 'Completed' : 'Unlocked'}</span>
              </div>
            </div>
          </Link>
        ) : (
          <div className="bg-gray-100 border-2 border-gray-200 rounded-3xl p-8 opacity-60 cursor-not-allowed flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-400">Lesson 2: How to Translate Client Vision into a Shot</h2>
            <span className="text-xl">🔒</span>
          </div>
        )}

        {/* الدرس الثالث - يفتح بعد الثاني */}
        {isLesson2Done ? (
          <Link href="/courses/practical/lesson-3">
            <div className="bg-white border-2 border-purple-600 rounded-3xl p-8 shadow-lg transition hover:shadow-xl cursor-pointer border-dashed animate-pulse">
              <div className="flex justify-between items-center text-right">
                <div className="flex items-center gap-4">
                  <span className="text-xl text-purple-600">✨</span>
                  <h2 className="text-xl font-bold text-[#1A1A40]">Lesson 3: Managing the Photography Session</h2>
                </div>
                <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Ready</span>
              </div>
            </div>
          </Link>
        ) : (
          <div className="bg-gray-100 border-2 border-gray-200 rounded-3xl p-8 opacity-60 cursor-not-allowed flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-400">Lesson 3: Managing the Photography Session</h2>
            <span className="text-xl">🔒</span>
          </div>
        )}

      </div>
    </main>
  );
}