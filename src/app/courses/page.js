export default function Courses() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-5xl mx-auto">

      <h1 className="text-4xl font-bold text-center mb-12">Courses</h1>

      <div className="flex flex-col md:flex-row gap-8">

        {/* Practical */}
        <a href="/courses/practical" className="flex-1 border rounded-xl p-8 text-center hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-3">📋 Practical</h2>
          <p className="text-gray-500 mb-4">Managing sessions and client communication</p>
          <p className="text-sm text-gray-400">3 lessons</p>
        </a>

        {/* Creative */}
        <a href="/courses/creative" className="flex-1 border rounded-xl p-8 text-center hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-3">🎨 Creative</h2>
          <p className="text-gray-500 mb-4"> Building visual stories from the moment</p>
          <p className="text-sm text-gray-400">3 lessons</p>
        </a>

        {/* Technical */}
        <a href="/courses/technical" className="flex-1 border rounded-xl p-8 text-center hover:shadow-lg transition">
          <h2 className="text-2xl font-bold mb-3">⚙️ Technical</h2>
          <p className="text-gray-500 mb-4">Camera Settings & Photo Editing</p>
          <p className="text-sm text-gray-400">3 lessons</p>
        </a>

      </div>
    </main>
  );
}