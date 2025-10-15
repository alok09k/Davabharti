import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <main className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white">
      {/* Background glowing orbs */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-pink-500 opacity-30 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500 opacity-30 blur-3xl animate-pulse delay-300" />

      {/* Content */}
      <div className="z-10 flex flex-col items-center text-center space-y-6 px-6">
        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-500 animate-text">
            Dava Bharti
          </span>
          <br />
          Coming Soon 🚀
        </h1>
        <p className="text-lg sm:text-xl text-gray-200 max-w-lg">
          Your trusted destination for all medicines and healthcare needs.
        </p>

        <Link
          href="/"
          className="inline-block rounded-full bg-white px-6 py-3 text-lg font-semibold text-indigo-700 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-indigo-100 hover:shadow-2xl"
        >
          Back to Home
        </Link>
      </div>

      {/* Floating animated dots */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="absolute h-2 w-2 rounded-full bg-white opacity-30 animate-floating-dot"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </main>
  );
}
