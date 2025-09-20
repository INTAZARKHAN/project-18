export default function Services() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-blue-600">Services</h2>
      <ul className="grid md:grid-cols-3 gap-6">
        <li className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-lg">Web Development</h3>
          <p className="text-gray-600">Modern and scalable web apps using Next.js.</p>
        </li>
        <li className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-lg">UI/UX Design</h3>
          <p className="text-gray-600">User-friendly and attractive web designs.</p>
        </li>
        <li className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-lg">Consulting</h3>
          <p className="text-gray-600">Helping companies build multinational-ready platforms.</p>
        </li>
      </ul>
    </div>
  );
}
