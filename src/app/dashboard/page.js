export default function Dashboard() {
  const courses = [
    {
      title: "Practical",
      lessons: [
        { title: "Client Communication Skills", done: true },
        { title: "How to Translate Client Vision into a Shot", done: false },
        { title: "Managing the Photography Session", done: false },
      ],
    },
    {
      title: "Creative",
      lessons: [
        { title: "Composition and Framing", done: false },
        { title: "Using Light and Shadow", done: false },
        { title: "Building a Visual Story", done: false },
      ],
    },
    {
      title: "Technical",
      lessons: [
        { title: "Camera Settings", done: false },
        { title: "Types of Lenses and Their Uses", done: false },
        { title: "Photo Editing Basics", done: false },
      ],
    },
  ];

  const totalLessons = 9;
  const doneLessons = courses.flatMap(c => c.lessons).filter(l => l.done).length;
  const progress = Math.round((doneLessons / totalLessons) * 100);

  return (
    <main className="min-h-screen px-8 py-16 max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold mb-2">Welcome back! 👋</h1>
      <p className="text-gray-500 mb-8">تابع تقدمك في رحلة التصوير</p>

      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Overall Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div className="bg-black h-3 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Courses */}
      <div className="flex flex-col gap-8">
        {courses.map((course) => (
          <div key={course.title} className="border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">{course.title}</h2>
            <div className="flex flex-col gap-2">
              {course.lessons.map((lesson, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span>{lesson.done ? "✅" : "⭕"}</span>
                  <span className={lesson.done ? "line-through text-gray-400" : ""}>{lesson.title}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}