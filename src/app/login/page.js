export default function Login() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="border rounded-xl p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-8">Welcome to Lens</h1>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm text-gray-500 mb-1 block">Full Name</label>
            <input type="text" placeholder="Your name" className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black" />
          </div>

          <div>
            <label className="text-sm text-gray-500 mb-1 block">Email</label>
            <input type="email" placeholder="your@gmail.com" className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black" />
          </div>

          <button className="w-full bg-black text-white py-3 rounded-lg mt-4 hover:opacity-80 transition">
            Register
          </button>
        </div>

      </div>
    </main>
  );
}
