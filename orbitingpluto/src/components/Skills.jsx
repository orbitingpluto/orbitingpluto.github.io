// components/Skills.jsx

const skillGroups = [
  {
    title: 'Computation',
    items: [
      'Python',
      'C++',
      'HTML5',
      'Tailwind',
      'JavaScript',
      'SQLite',
      'PHP'
    ],
  },
  {
    title: 'Tools',
    items: [
      'Git',
      'Jupyter',
      'Praat',
      'scikit-learn',
      'NumPy',
      'Pandas',
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#FAFAF8] px-6 py-8"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <h2 className="flex items-center gap-3 mb-5">
          <span className="text-sm font-medium text-[#6D5ACF]">
            03
          </span>

          <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#686868]">
            / Skills
          </span>
        </h2>

        <div className="max-w-2xl mb-14 mx-auto">
          <p className="mt-5 text-lg text-[#686868] leading-relaxed">
            I like working across disciplines, choosing the tools that make
            the problem easier to understand rather than forcing every
            problem into the same workflow.
          </p>
        </div>

        {/* Skills */}
        {/* Tags */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-left text-sm uppercase tracking-[0.2em]">Languages</h3>
          <div className="flex flex-wrap justify-left gap-3 my-7">
            {[
              'Python',
              'C++',
              'HTML5',
              'Tailwind',
              'JavaScript',
              'SQLite',
              'PHP',
              'R'
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-medium  bg-[#E9E5FF] text-[#5D4CB8]"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-left text-sm uppercase tracking-[0.2em]">Tools</h3>
          <div className="flex flex-wrap justify-left gap-3 my-7">
            {[
              'Git',
              'Jupyter',
              'Praat',
              'scikit-learn',
              'NumPy',
              'Pandas',
              'Regex',
              'Praatio'
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-medium  bg-[#E9E5FF] text-[#5D4CB8]"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <h3 className="text-left text-sm uppercase tracking-[0.2em]">Accessibility & Design</h3>
          <div className="flex flex-wrap justify-left gap-3 my-7">
            {[
              'WCAG',
              'NVDA',
              'Adobe Acrobat',
              'Adobe InDesign',
              'Adobe Photoshop',
              'Adobe After Effects'
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-medium  bg-[#E9E5FF] text-[#5D4CB8]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Skills