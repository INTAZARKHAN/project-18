export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-10">
      {/* Left Side Text */}
      <div className="flex-1 space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Hi, I’m <span className="text-blue-600">Intazar Khan</span>
        </h1>
        <p className="text-lg text-gray-600">
          Building professional web solutions with Next.js, TypeScript and Tailwind CSS.
          Recommended structure for multinational companies and global projects.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>

      {/* Right Side Image */}
      <div className="flex-1">
        <img
          src="/khan.jpg"
          alt="Intazar khan"
          className="rounded-2xl shadow-lg w-full max-w-sm mx-auto"
        />
      </div>
    </section>
  );
}
