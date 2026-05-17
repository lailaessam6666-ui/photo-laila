export default function LessonPage({ params }) {
  return (
    <main className="min-h-screen px-8 py-16 max-w-3xl mx-auto">
      <h1>Lesson: {params.lesson}</h1>
    </main>
  );
}