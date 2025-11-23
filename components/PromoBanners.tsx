import Link from 'next/link';

export default function PromoBanners() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
      {/* Samsung Odyssey Banner */}
      <Link
        href="/product/6"
        className="bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-2xl p-8 hover:shadow-xl transition-shadow relative overflow-hidden group"
      >
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-gray-800 mb-1">Samsung</h3>
          <h4 className="text-xl font-semibold text-gray-700 mb-2">Odyssey G7</h4>
          <p className="text-sm text-gray-600 mb-4">S28AG702</p>
          <p className="text-xs text-gray-600">Iconic gaming tool</p>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-8xl opacity-20 group-hover:opacity-30 transition-opacity">
          🎮
        </div>
      </Link>

      {/* Razer Kraken Banner */}
      <Link
        href="/product/7"
        className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow relative overflow-hidden group"
      >
        <div className="relative z-10">
          <div className="bg-red-500 text-white text-lg font-bold px-3 py-1 rounded inline-block mb-4">
            $110.00
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Razer Kraken Multi</h3>
          <h4 className="text-lg font-semibold text-gray-700">Platform Mercury</h4>
          <p className="text-sm text-gray-600 mt-2">Iconic gaming headset</p>
        </div>
        <div className="absolute right-4 bottom-4 text-6xl opacity-20 group-hover:opacity-30 transition-opacity">
          🎧
        </div>
      </Link>

      {/* Samsung Odyssey 2 Banner */}
      <Link
        href="/product/6"
        className="bg-gradient-to-br from-cyan-200 to-cyan-300 rounded-2xl p-8 hover:shadow-xl transition-shadow relative overflow-hidden group"
      >
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-gray-800 mb-1">Samsung</h3>
          <h4 className="text-xl font-semibold text-gray-700 mb-2">Odyssey G7</h4>
          <p className="text-sm text-gray-600 mb-4">S28AG702</p>
          <div className="bg-secondary text-white text-xl font-bold px-4 py-2 rounded inline-block">
            $321.00
          </div>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-8xl opacity-20 group-hover:opacity-30 transition-opacity">
          💻
        </div>
      </Link>
    </div>
  );
}
