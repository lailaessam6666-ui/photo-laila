export default function CoursePage({ params }) {
  return (
    <main className="min-h-screen px-8 py-16 max-w-3xl mx-auto">
      <h1>Course: {params.course}</h1>
    </main>
  );
}