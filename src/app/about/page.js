export default function About() {
  return (
    <main className="min-h-screen px-8 py-16 max-w-3xl mx-auto">

      {/* Profile Section */}
      <section className="flex flex-col items-center text-center gap-4 mb-12">
        <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden">
          <img src="/images/profile.jpg" alt="profile" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-bold"> ليلى عصام عبدالمطلب </h1>
        <p className="text-gray-500">الفرقة الثالثة | القسم تكنولوجيا التعليم  | الكلية التربية النوعية | جامعة عين شمس </p>
        <p className="text-gray-400">إشراف: د/ أمل حسان    _ د/ محمد عادل </p>
      </section>

      {/* Vision & Mission */}
<section className="mb-12 text-center">  <div className="mb-6">
    <h2 className="text-2xl font-bold mb-2">الرؤية</h2>
    <p className="text-gray-600">إن كل طالب تصوير يقدر يتعلم باحترافية من خلال خطوات عملية وإبداعية وتقنية متكاملة</p>
  </div>
  <div>
    <h2 className="text-2xl font-bold mb-2">الرسالة</h2>
    <p className="text-gray-600">تقديم تعليم تصوير فوتوغرافي بأسلوب مبسط ومتدرج، يجمع بين الجانب العملي والإبداعي والتقني</p>
  </div>
</section>

      {/* Works */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Portfolio </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="aspect-square bg-gray-200 rounded-xl overflow-hidden">
            <img src="/images/work1.jpg" alt="work" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-square bg-gray-200 rounded-xl overflow-hidden">
            <img src="/images/work2.jpg" alt="work" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-square bg-gray-200 rounded-xl overflow-hidden">
            <img src="/images/work3.jpg" alt="work" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

    </main>
  );
}