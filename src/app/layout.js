import "./globals.css";

export const metadata = {
  title: "Lens",
  description: "تعلّم التصوير خطوة بخطوة، من الفكرة للصورة",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>

        {/* Header */}
        <header className="flex items-center justify-between px-8 py-4 border-b">
          <a href="/" className="text-2xl font-bold">Lens</a>
          <nav className="flex gap-6">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/courses" className="hover:underline">Courses</a>
            <a href="/login" className="hover:underline">Login</a>
          </nav><a href="/dashboard" className="hover:underline">Dashboard</a>
        </header>

        {/* Page Content */}
        {children}

        {/* Footer */}
        <footer className="border-t px-8 py-6 text-center text-gray-400 text-sm">
          <p>📧 lailaessam6666@gmail.com</p>
          <p>📞 01121383728</p>
        </footer>

      </body>
    </html>
  );
}