const papers = [
  {
    number: '01',
    category: 'Computational Phonetics',
    title:
      'Cross-Lingual Bayesian Model of VOT Perception',
    description:
      'A Bayesian perception model using language-specific VOT production data to predict differences in phonetic category boundaries across English, Spanish, and Spanish-English bilingual speakers.',
    tags: ['Bayesian Modeling', 'Phonetics', 'Python'],
    status: 'Independent research · 2025',
    href: '/papers/vot-perception.pdf',
  },

  {
    number: '02',
    category: 'Syntax / Language Acquisition',
    title:
      'Parameter Activation and Interference in Parametric Learning',
    description:
      'An alternative computational account of parameter activation in language acquisition, with simulations examining how parameter interference affects convergence in a learner model.',
    tags: ['Syntax', 'Computational Modeling', 'Simulation'],
    status: 'Independent research · 2026',
    href: '/papers/parameter-activation.pdf',
  },
]

function Writing() {
  return (
    <section
      id="writing"
      className="bg-[#FAFAF8] px-6 py-24"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-5">
          <span className="text-sm font-medium text-[#6D5ACF]">
            03
          </span>

          <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#686868]">
            / Research & Writing
          </span>
        </div>

        {/* Intro */}
        <div className="max-w-2xl mb-12 mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Research I care about.
          </h2>

          <p className="mt-5 text-lg text-[#686868] leading-relaxed">
            A few pieces of computational linguistics research I've
            developed independently and am continuing to build on.
          </p>
        </div>

        {/* Papers */}
        <div className="space-y-4">
          {papers.map((paper) => (
            <a
              key={paper.number}
              href={paper.href}
              className="
                group block
                border-t border-[#D8D5D0]
                py-8
                transition-all duration-200
                hover:px-4
                hover:bg-[#F2F0FA]
              "
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">

                {/* Number */}
                <span className="font-display text-sm font-medium text-[#6D5ACF] md:w-10 shrink-0">
                  {paper.number}
                </span>

                {/* Main content */}
                <div className="flex-1">

                  <p className="text-xs uppercase tracking-[0.15em] text-[#6D5ACF]">
                    {paper.category}
                  </p>

                  <h3 className="font-display text-2xl font-bold mt-2">
                    {paper.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-[#686868] leading-relaxed mx-auto">
                    {paper.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="
                          px-3 py-1
                          rounded-full
                          bg-[#E9E5FF]
                          text-[#5D4CB8]
                          text-xs
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Status */}
                  <p className="mt-5 text-sm text-[#8A8785]">
                    {paper.status}
                  </p>
                </div>

                {/* Link */}
                <div className="text-[#6D5ACF] font-medium md:pt-1">
                  <span className="inline-flex items-center gap-2">
                    Read paper
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>

              </div>
            </a>
          ))}
        </div>

        {/* Bottom border */}
        <div className="border-t border-[#D8D5D0]" />

        {/* Small note */}
        <p className="mt-6 text-sm text-[#8A8785]">
          Both papers originated as coursework and are currently being considered for further development and submission.
        </p>

      </div>
    </section>
  )
}

export default Writing