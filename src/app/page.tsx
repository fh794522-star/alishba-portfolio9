"use client";

export default function Home() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden 
      bg-linear-to-br from-yellow-400 via-purple-700 to-orange-500">

      {/* ===== Glitter Background ===== */}
      <div className="pointer-events-none absolute inset-0 -z-10
        bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.25),transparent_40%),
            radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.2),transparent_40%)]
        animate-pulse" />

      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-black/20 border-b border-white/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <h1 className="text-2xl font-bold tracking-widest">
            AI<span className="text-yellow-300">ECOSYSTEM</span>
          </h1>

          <ul className="hidden md:flex gap-6 text-sm">
            <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300">About</a></li>
            <li><a href="#product" className="hover:text-yellow-300">Product</a></li>
            <li><a href="#agent" className="hover:text-yellow-300">Agent</a></li>
            <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
          </ul>

          <div className="flex gap-3">
            <button className="px-4 py-1 rounded-full border border-white/40 hover:bg-white/20">
              Login
            </button>
            <button className="px-4 py-1 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-300">
              Register
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Home ===== */}
      <section id="home" className="min-h-screen flex items-center justify-center text-center px-6">
        <div>
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6">
            AI PRODUCT <span className="text-yellow-300">ECOSYSTEM</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/90 text-lg">
            Smart AI tools designed to power the future of technology 🚀
          </p>
        </div>
      </section>

      {/* ===== About ===== */}
      <section id="about" className="py-24 bg-black/25">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h3 className="text-4xl font-bold mb-6">About Us</h3>
          <p className="max-w-3xl mx-auto text-white/90">
            We create futuristic AI solutions with high performance,
            stunning visuals, and next-level user experiences.
          </p>
        </div>
      </section>

      {/* ===== Products ===== */}
      <section id="product" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-14">Our Products</h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              ["Neural Vision", "AI powered image & object detection."],
              ["Cyber Shield", "Advanced security & threat detection."],
              ["Code Assistant", "Smart coding & debugging assistant."]
            ].map((item, i) => (
              <div key={i}
                className="bg-white/15 backdrop-blur-xl rounded-2xl p-6
                border border-white/30 hover:scale-105 transition">
                <h4 className="text-2xl font-semibold mb-3">{item[0]}</h4>
                <p className="text-white/90">{item[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI Agent ===== */}
      <section id="agent" className="py-24 bg-black/25">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-12">AI Agent</h3>

          <div className="mx-auto max-w-md bg-white/15 backdrop-blur-xl
            rounded-3xl p-8 border border-white/30 relative">

            {/* Agent Avatar */}
            <div className="w-32 h-32 mx-auto rounded-full bg-linear-to-br
              from-purple-500 to-orange-400 flex items-center justify-center text-4xl mb-6">
              🤖
            </div>

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-black/50
                flex items-center justify-center text-2xl cursor-pointer hover:scale-110 transition">
                ▶
              </div>
            </div>

            <h4 className="text-2xl font-semibold mt-6">AI AGENT</h4>
            <p className="text-white/90 mt-2">ID: AGENT-007-UZ</p>
            <p className="text-white/80 mt-4">
              Intelligent virtual agent built for automation & analytics.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="py-24">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h3 className="text-4xl font-bold mb-6">Contact Us</h3>
          <p className="text-white/90 mb-8">
            Ready to build something extraordinary? ✨
          </p>
          <button className="px-10 py-3 rounded-full bg-yellow-400 text-black
            font-semibold hover:bg-yellow-300 transition">
            Get In Touch
          </button>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="py-6 text-center text-sm bg-black/40">
        © 2026 AI Ecosystem — Designed with 💜💛🧡
      </footer>

    </main>
  );
}