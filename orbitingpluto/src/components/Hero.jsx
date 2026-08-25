// components/Hero.jsx

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#FAFAF8] flex items-center justify-center px-6 pt-24"
    >
      {/* Decorative orbit */}
      <div className="absolute top-28 right-[10%] w-32 h-16 border border-[#6D5ACF]/20 rounded-[50%] rotate-[-25deg]" />

      <div className="absolute top-32 right-[18%] w-3 h-3 rounded-full bg-[#6D5ACF]/60" />

      <div className="absolute bottom-28 left-[10%] w-2 h-2 rounded-full bg-[#6D8FC7]/60" />

      <div className="absolute bottom-36 left-[14%] w-20 h-20 border border-[#6D8FC7]/10 rounded-full" />

      <div className="relative z-10 max-w-4xl w-full mx-auto text-center">

        {/* Identity */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="text-xs md:text-sm font-medium uppercase tracking-[0.25em] text-[#686868]">
            Mary
          </span>

          <span className="text-[#6D5ACF]">
            /
          </span>

          <span className="text-xs md:text-sm font-medium uppercase tracking-[0.25em] text-[#6D5ACF]">
            pluto
          </span>
        </div>

        {/* Intro */}
        <p className="text-3xl font-medium text-[#6D5ACF] mb-5">
          Hi, I'm Mary.
        </p>

        {/* Main heading */}
        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-[#171717] leading-[1.05]">
          I build things at the union of{' '}
          <span className="text-[#6D5ACF]">technology</span>{' '}
          and{' '}
          <span className="text-[#6D5ACF]">language</span>.
        </h1>

        {/* Description */}
        <div className="max-w-2xl mx-auto text-center">
            <p className="max-w-2xl mx-auto mt-8 text-lg md:text-xl leading-relaxed text-[#686868]">
            I'm a Computer Science and Linguistics student at Michigan State
            University interested in AI, computational linguistics, research,
            and building useful things.
            </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-3 mt-7">
          {[
            'Computer Science',
            'Linguistics',
            'AI',
            'Research',
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-sm rounded-full bg-[#E9E5FF] text-[#5D4CB8]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-[#6D5ACF] text-white rounded-full font-medium hover:bg-[#5D4CB8] transition-all duration-200"
          >
            View my work
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>

          <a
            href="#about"
            className="inline-flex items-center px-6 py-3 border border-[#D8D5D0] text-[#171717] rounded-full font-medium hover:bg-[#E9E5FF] hover:border-[#C9C2F5] transition-colors"
          >
            About me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero