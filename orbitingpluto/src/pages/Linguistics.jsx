function Linguistics() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#171717]">

      {/* Hero */}
      <header className="px-6 pt-32 pb-24">
        <div className="max-w-5xl mx-auto">

          <a
            href="/"
            className="text-sm text-[#6D5ACF] hover:underline"
          >
            ← Back to portfolio
          </a>

          <div className="mt-12">

            <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
              Computational Linguistics
            </p>

            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mt-4">
              Language
              <span className="text-[#6D5ACF]"> in the wild.</span>
            </h1>

            <p className="max-w-3xl text-xl text-[#686868] leading-relaxed mt-8">
              Building computational tools for a large-scale linguistic
              production experiment.
            </p>

          </div>
        </div>
      </header>


      {/* Overview */}
      <section className="px-6 py-20 bg-[#F2F0FA]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">

          <div>
            <p className="text-sm uppercase tracking-[0.15em] text-[#6D5ACF]">
              Role
            </p>

            <p className="mt-2 font-display text-xl font-semibold">
              Research Developer
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.15em] text-[#6D5ACF]">
              Focus
            </p>

            <p className="mt-2 font-display text-xl font-semibold">
              Linguistic experimentation
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.15em] text-[#6D5ACF]">
              Stack
            </p>

            <p className="mt-2 font-display text-xl font-semibold">
              Python · JavaScript · PHP
            </p>
          </div>

        </div>
      </section>


      {/* Project */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            01 / The experiment
          </p>

          <div className="grid md:grid-cols-2 gap-12 mt-5">

            <h2 className="font-display text-4xl font-bold leading-tight">
              Turning a linguistic question into a working experiment.
            </h2>

            <div className="space-y-5 text-lg text-[#686868] leading-relaxed">
              <p>
                Linguistic experiments need more than a set of stimuli.
                They need systems that can select, present, and record
                those stimuli reliably.
              </p>

              <p>
                I am building the technical infrastructure that connects
                those pieces, from stimulus selection through participant
                interaction and data storage.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Architecture */}
      <section className="px-6 py-24 bg-[#F2F0FA]">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            02 / System
          </p>

          <h2 className="font-display text-4xl font-bold mt-4">
            A pipeline built around the experiment.
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mt-12">

            <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
              <span className="text-[#6D5ACF] font-display font-bold">
                01
              </span>

              <h3 className="font-display text-xl font-bold mt-5">
                Select
              </h3>

              <p className="text-[#686868] mt-3 leading-relaxed">
                Dynamically select appropriate linguistic stimuli based
                on experimental conditions.
              </p>
            </div>

            <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
              <span className="text-[#6D5ACF] font-display font-bold">
                02
              </span>

              <h3 className="font-display text-xl font-bold mt-5">
                Present
              </h3>

              <p className="text-[#686868] mt-3 leading-relaxed">
                Present experimental materials through a controlled
                browser-based interface.
              </p>
            </div>

            <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
              <span className="text-[#6D5ACF] font-display font-bold">
                03
              </span>

              <h3 className="font-display text-xl font-bold mt-5">
                Record
              </h3>

              <p className="text-[#686868] mt-3 leading-relaxed">
                Store participant responses in a structured format for
                later analysis.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* Contribution */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            03 / My contribution
          </p>

          <h2 className="font-display text-4xl font-bold mt-4">
            Where linguistics meets software.
          </h2>

          <p className="max-w-3xl text-lg text-[#686868] leading-relaxed mt-6">
            I work between the linguistic and technical sides of the
            project, translating experimental requirements into software
            that can actually be used to collect data.
          </p>

        </div>
      </section>


      {/* Tools */}
      <section className="px-6 py-20 bg-[#F2F0FA]">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            Tools
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {[
              'Python',
              'JavaScript',
              'PHP',
              'HTML',
              'CSS',
              'Data Processing',
            ].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-full bg-[#FAFAF8] border border-[#D8D5D0] text-sm text-[#686868]"
              >
                {tool}
              </span>
            ))}
          </div>

        </div>
      </section>


      {/* Back */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <a
            href="/"
            className="text-[#6D5ACF] font-medium hover:underline"
          >
            ← Back to portfolio
          </a>
        </div>
      </section>

    </div>
  )
}

export default Linguistics