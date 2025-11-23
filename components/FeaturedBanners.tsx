export default function FeaturedBanners() {
  return (
    <div className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Banner 1 - Samsung Odyssey G7 (Yellow) */}
          <div className="bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-xl p-6 relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-sm text-gray-700 mb-1">iconic gaming tech</p>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Samsung<br />
                Odyssey G7<br />
                G26AG702
              </h3>
            </div>
            <div className="absolute bottom-4 right-4 text-7xl opacity-50">🖥️</div>
          </div>

          {/* Banner 2 - Razer Kraken (Gray) */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              $110.00
            </div>
            <div className="relative z-10 mt-12">
              <p className="text-sm text-gray-600 mb-1">iconic gaming headset</p>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Razer Kraken Multi<br />
                Platform Mercury
              </h3>
            </div>
            <div className="absolute bottom-4 right-4 text-7xl opacity-50">🎧</div>
          </div>

          {/* Banner 3 - Samsung Odyssey G7 (Cyan) */}
          <div className="bg-gradient-to-br from-cyan-300 to-cyan-400 rounded-xl p-6 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Samsung<br />
                Odyssey G7<br />
                G26AG702
              </h3>
              <p className="text-3xl font-bold text-[#6C5DD3] mb-4">$321.00</p>
            </div>
            <div className="absolute bottom-4 right-4 w-32 h-32 bg-white/30 rounded-lg flex items-center justify-center">
              <span className="text-4xl">🎮</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

