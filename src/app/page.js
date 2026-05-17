export default function Home() {
  return (
    <main className="min-h-screen">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4">
        <h1 className="text-5xl font-bold mb-4">Lens</h1>
        <p className="text-xl text-gray-500 mb-8">تعلّم التصوير خطوة بخطوة، من الفكرة للصورة</p>
        <div className="flex gap-4">
          <a href="/about" className="bg-[#5B2D8E] text-white px-6 py-3 rounded-full hover:bg-[#A78BFA] transition">اعرف أكتر</a>
          <a href="/register" className="border border-[#5B2D8E] text-[#5B2D8E] px-6 py-3 rounded-full hover:bg-[#A78BFA] hover:text-white hover:border-[#A78BFA] transition">سجل دلوقتي</a>
        </div>
      </section>

      {/* المحاور الـ3 */}
      <section className="flex flex-col md:flex-row justify-center gap-8 px-8 py-12">
        <div className="border rounded-xl p-6 flex-1 text-center">
          <h2 className="text-xl font-bold mb-2">📋 Practical</h2>
          <p className="text-gray-500">Managing sessions and client communication</p>
        </div>
        <div className="border rounded-xl p-6 flex-1 text-center">
          <h2 className="text-xl font-bold mb-2">🎨 Creative</h2>
          <p className="text-gray-500">Building visual stories from the moment</p>
        </div>
        <div className="border rounded-xl p-6 flex-1 text-center">
          <h2 className="text-xl font-bold mb-2">⚙️ Technical</h2>
          <p className="text-gray-500">Camera Settings & Photo Editing</p>
        </div>
      </section>

    </main>
  );
}
