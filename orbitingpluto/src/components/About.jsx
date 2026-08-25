// components/About.jsx

function About() {
  return (
    <section
      id="about"
      className="bg-[#FAFAF8] px-6 py-28"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-sm font-medium text-[#6D5ACF]">
            01
          </span>

          <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#686868]">
            / About
          </span>
        </div>

        <div className="grid md:grid-cols-[1.3fr_0.7fr] gap-16 items-start">

          {/* Main text */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#171717] leading-tight">
              Curious about how
              <span className="text-[#6D5ACF]"> things work.</span>
            </h2>

            <div className="mt-8 space-y-5 text-lg leading-relaxed text-[#686868]">
              <p>
                I'm a Computer Science and Linguistics student at Michigan
                State University interested in the ways technology can help
                us understand language, people, and the world around us.
              </p>

              <p>
                My work tends to live somewhere between software engineering,
                machine learning, computational linguistics, and research.
                I especially enjoy projects that let me move between
                technical and human questions.
              </p>

              <p>
                Outside of coursework and research, I like experimenting with
                design, language, history, and whatever else catches my
                attention.
              </p>
            </div>
          </div>

          {/* Pluto card */}
          <div className="relative">
            <div className="rounded-2xl bg-[#F2F0FA] border border-[#E0DCF3] p-8">

              <div className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
                /
              </div>

              <h3 className="font-display text-3xl font-bold text-[#171717] mt-3">
                pluto
              </h3>

              <p className="mt-4 text-[#686868] leading-relaxed">
                A name for the creative side of my work — the experiments,
                ideas, and projects that don't always fit neatly into a
                resume.
              </p>

              <div className="mt-6 flex gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6D5ACF]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#6D8FC7]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#D99A5B]" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About