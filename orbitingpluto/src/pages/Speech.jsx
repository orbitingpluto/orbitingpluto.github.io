function Speech() {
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
              Research / Machine Learning
            </p>

            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mt-4 max-w-4xl">
              Understanding
              <span className="text-[#6D5ACF]"> speech.</span>
            </h1>

            <p className="max-w-3xl text-xl text-[#686868] leading-relaxed mt-8">
              A computational pipeline for analyzing speech and exploring
              acoustic markers associated with cognitive decline.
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
              Undergraduate Research Assistant
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.15em] text-[#6D5ACF]">
              Focus
            </p>

            <p className="mt-2 font-display text-xl font-semibold">
              Speech processing & ML
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.15em] text-[#6D5ACF]">
              Tools
            </p>

            <p className="mt-2 font-display text-xl font-semibold">
              Python · Pandas · scikit-learn
            </p>
          </div>

        </div>
      </section>


      {/* Research */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            01 / The research
          </p>

          <div className="grid md:grid-cols-2 gap-12 mt-5">

            <h2 className="font-display text-4xl font-bold leading-tight">
              What can speech tell us about cognition?
            </h2>

            <div className="space-y-5 text-lg text-[#686868] leading-relaxed">
              <p>
                I work with large collections of recorded speech to extract
                acoustic and linguistic features that can be used to study
                differences associated with cognitive decline.
              </p>

              <p>
                The goal is not to reduce speech to a single number, but to
                understand which measurable characteristics may contain
                useful information.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Pipeline */}
      <section className="px-6 py-24 bg-[#F2F0FA]">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            02 / Pipeline
          </p>

          <h2 className="font-display text-4xl font-bold mt-4">
            From speech to features to models.
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mt-12">

            <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
              <span className="text-[#6D5ACF] font-display font-bold">
                01
              </span>

              <h3 className="font-display text-xl font-bold mt-5">
                Process
              </h3>

              <p className="text-[#686868] mt-3 leading-relaxed">
                Process speech recordings and extract acoustic and
                temporal features.
              </p>
            </div>

            <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
              <span className="text-[#6D5ACF] font-display font-bold">
                02
              </span>

              <h3 className="font-display text-xl font-bold mt-5">
                Analyze
              </h3>

              <p className="text-[#686868] mt-3 leading-relaxed">
                Organize and analyze features using Python, Pandas,
                NumPy, and statistical methods.
              </p>
            </div>

            <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
              <span className="text-[#6D5ACF] font-display font-bold">
                03
              </span>

              <h3 className="font-display text-xl font-bold mt-5">
                Model
              </h3>

              <p className="text-[#686868] mt-3 leading-relaxed">
                Apply machine-learning methods to evaluate which features
                contribute to prediction.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* What I contributed */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            03 / My contribution
          </p>

          <div className="grid md:grid-cols-2 gap-12 mt-5">

            <h2 className="font-display text-4xl font-bold leading-tight">
              Building the pieces that make the analysis possible.
            </h2>

            <div className="space-y-4 text-lg text-[#686868] leading-relaxed">
              <p>
                I designed and implemented portions of the speech-processing
                framework used to extract and organize features across a
                large dataset.
              </p>

              <p>
                I also worked with machine-learning models, feature
                importance, and evaluation methods to investigate which
                acoustic characteristics were most informative.
              </p>

              <p>
                The work has been run at scale on HPC infrastructure and
                presented at research conferences.
              </p>
            </div>

          </div>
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
              'Pandas',
              'NumPy',
              'scikit-learn',
              'Parselmouth',
              'Praat',
              'Jupyter',
              'HPC',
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

export default Speech