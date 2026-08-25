// components/Footer.jsx

function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#17151F] text-white px-6 py-24"
    >
      {/* Decorative orbit */}
      <div className="absolute -top-20 -right-10 w-72 h-36 border border-[#8B7BE5]/20 rounded-[50%] rotate-[-20deg]" />

      <div className="absolute top-14 right-32 w-2.5 h-2.5 rounded-full bg-[#8B7BE5]/70" />

      <div className="relative max-w-6xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-sm font-medium text-[#8B7BE5]">
            04
          </span>

          <span className="text-sm font-medium uppercase tracking-[0.2em] text-gray-400">
            / Contact
          </span>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
            <span className="text-white">Let's make something</span>
            <span className="text-[#8B7BE5]"> interesting.</span>
          </h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="mt-6 max-w-xl text-lg text-gray-400 leading-relaxed mx-auto text-center">
                Whether it's research, software, language, or an idea that
                doesn't fit neatly into any of those categories, I'd love to
                hear about it.
            </p>
          </div>

          <a
            href="mailto:your.email@example.com"
            className="group inline-flex items-center gap-2 mt-10 px-6 py-3 rounded-full bg-[#8B7BE5] text-white font-medium hover:bg-[#7969D0] transition-colors"
          >
            Get in touch
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Footer bottom */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

          <div>
            <div className="text-xl font-bold">
              Mary <span className="font-medium text-[#8B7BE5]">/ pluto</span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Computer Science × Linguistics
            </p>
          </div>

          <div className="flex gap-6 text-sm text-gray-400">
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>

            <a
              href="mailto:your.email@example.com"
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          </div>

          <p className="text-sm text-gray-600">
            © 2026 Mary [Last Name]
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer