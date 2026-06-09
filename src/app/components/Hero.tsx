import profileImage from '../../imports/baru.jpeg';

export function Hero() {
  return (
    <section id="home" className="min-h-screen bg-[#F5F5F0] dark:bg-gray-900 pt-24 pb-16 px-6 transition-colors">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="order-2 md:order-1">
          <div className="inline-block px-4 py-1 bg-[#C8E0CC] rounded-full text-sm mb-4">
            Hello, Saya
          </div>
          <h1 className="text-5xl md:text-6xl mb-6 dark:text-white transition-colors">
            Devi Hidayah
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed transition-colors">
            Saya adalah mahasiswa D3 Teknologi Multimedia Broadcasting yang
            antusias dalam dunia kreatif. Dengan pengalaman dalam desain grafis,
            fotografi, dan Adobe Illustrator, saya berkomitmen untuk menghasilkan
            karya visual yang berkualitas dengan storytelling yang kuat.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-[#7FAA84] text-white rounded-full hover:bg-[#6B9370] transition-colors"
            >
              Lihat Karya
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 border-2 border-[#7FAA84] rounded-full hover:bg-[#7FAA84] hover:text-white transition-all"
            >
              Hubungi Saya
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative">
            <div className="w-80 h-96 md:w-96 md:h-[30rem] rounded-3xl overflow-hidden bg-gray-200">
              <img
                src={profileImage}
                alt="Devi Hidayah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
