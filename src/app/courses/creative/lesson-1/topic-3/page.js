export default function CreativeTopic3() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto" dir="rtl">

      <div className="mb-8">
        <p className="text-sm text-gray-400 mb-1">Creative → Lesson 1 → Topic 3</p>
        <h1 className="text-3xl font-bold text-[#5B2D8E]">التأطير (Framing)</h1>
      </div>

      <section className="mb-12 leading-8 text-gray-700">
        <p className="mb-6">
          التأطير مش بس برواز خشب بنعلق فيه الصورة، ده تكنيك بنستخدم فيه عناصر موجودة فعلاً في المكان عشان "نبروز" بطل الصورة ونحجز عين المشاهد جواه.
        </p>

        <div className="flex flex-col gap-6">
          <div className="border rounded-xl p-6 bg-white shadow-sm">
            <h2 className="font-bold mb-3 text-[#5B2D8E]">أنواع الإطارات الطبيعية:</h2>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>إطارات معمارية:</strong> زي التصوير من خلال شباك، باب، أو قوس مبنى.</li>
              <li><strong>إطارات طبيعية:</strong> زي فروع الأشجار، أوراق الورد، أو حتى الصخور.</li>
              <li><strong>إطارات بشرية:</strong> زي إنك تصوري منتج من بين إيدين شخص أو من وراء كتفه.</li>
            </ul>
          </div>

          <div className="bg-[#F5F3FF] p-6 rounded-xl border-r-4 border-[#5B2D8E]">
            <h2 className="font-bold mb-2">ليه نستخدم التأطير؟</h2>
            <p className="text-sm">بيضيف عمق للصورة (Depth)، بيعطي سياق للمكان، وبيركز الانتباه بنسبة 100% على الهدف اللي إنتِ عاوزة تظهريه.</p>
          </div>
        </div>
      </section>

      {/* تمرين سريع */}
      <section className="border-2 border-dashed border-gray-300 rounded-xl p-6 mb-12 text-center">
        <h2 className="text-xl font-bold mb-2">📸 جربي دلوقتي</h2>
        <p className="text-gray-600">حطي موبايلك جوه "كوباية" فاضية أو ورا نبات ظل وصوري.. شوفي إزاي الأطراف بقت مغبشة (Blur) والهدف في النص بقى واضح جداً!</p>
      </section>

      {/* أزرار التنقل */}
      <div className="flex justify-between mt-8 border-t pt-8">
        <a href="/courses/creative/lesson-1/topic-2" className="border px-6 py-3 rounded-lg hover:bg-gray-50 transition">
          ← الموضوع السابق
        </a>
        <a href="/courses/creative/lesson-1/topic-4" className="...">
  الموضوع التالي ←
</a>
      </div>

    </main>
  );
}