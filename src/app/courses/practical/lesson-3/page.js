export default function Lesson3() {
  const topics = [
    { id: 1, title: "إعداد قائمة مراجعة المعدات", locked: false, href: "/courses/practical/lesson-3/topic-1" },
    { id: 2, title: "تقسيم وقت الجلسة إلى مراحل", locked: true, href: "#" },
    { id: 3, title: "التعامل مع المشاكل الشائعة أثناء التصوير", locked: true, href: "#" },
    { id: 4, title: "تنظيم الملفات بعد التصوير", locked: true, href: "#" },
  ];

  return (
    <main className="min-h-screen px-8 py-16 max-w-3xl mx-auto">
      <p className="text-sm text-gray-400 mb-2">Practical → Lesson 3</p>
      <h1 className="text-4xl font-bold mb-12">كيفية إدارة جلسة التصوير</h1>

      <div className="flex flex-col gap-4">
        {topics.map((topic) => (
          <a key={topic.id} href={topic.locked ? "#" : topic.href} className={`border rounded-xl p-6 flex items-center justify-between ${topic.locked ? "opacity-50 cursor-not-allowed" : "hover:shadow-lg transition"}`}>
            <div>
              <p className="text-sm text-gray-400 mb-1">Topic {topic.id}</p>
              <h2 className="text-lg font-bold">{topic.title}</h2>
            </div>
            <span>{topic.locked ? "🔒" : "▶️"}</span>
          </a>
        ))}
      </div>
    </main>
  );
}