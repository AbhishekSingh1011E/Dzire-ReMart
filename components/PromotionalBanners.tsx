export default function PromotionalBanners() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Banner 1 - Samsung Yellow */}
          <div className="bg-yellow-brand rounded-lg p-6 flex items-center justify-between overflow-hidden relative">
            <div className="z-10">
              <h3 className="text-xl font-bold text-gray-800 mb-1">Samsung</h3>
              <h4 className="text-lg font-semibold text-gray-800 mb-1">Odyssey G7</h4>
              <p className="text-2xl font-bold text-gray-800">$28AG702</p>
              <p className="text-sm text-gray-600 mt-2">iconic gaming tool</p>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/2">
              <div className="relative h-full flex items-center justify-center">
                <div className="w-32 h-32 bg-gray-800 rounded-lg transform rotate-12"></div>
              </div>
            </div>
          </div>

          {/* Banner 2 - Razer Headset */}
          <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-between overflow-hidden relative">
            <div className="z-10">
              <h3 className="text-xl font-bold text-red-600 mb-1">$110.00</h3>
              <h4 className="text-lg font-semibold text-gray-800 mb-1">Razer Kraken Multi</h4>
              <p className="text-sm text-gray-800">Platform Mercury</p>
              <p className="text-xs text-gray-600 mt-2">iconic gaming headset</p>
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <div className="w-32 h-32 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Banner 3 - Samsung Cyan */}
          <div className="bg-cyan-brand rounded-lg p-6 flex items-center justify-between overflow-hidden relative">
            <div className="z-10">
              <h3 className="text-xl font-bold text-gray-800 mb-1">Samsung</h3>
              <h4 className="text-lg font-semibold text-gray-800 mb-1">Odyssey G7</h4>
              <p className="text-2xl font-bold text-gray-800">$28AG702</p>
              <p className="text-sm text-gray-800 mt-2">$321.00</p>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/2">
              <div className="relative h-full flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1586210579191-33b45e38fa8c?w=200"
                  alt="Gaming setup"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

