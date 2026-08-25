// components/Skills.jsx

const skillGroups = [
  {
    title: 'Computation',
    items: [
      'Python',
      'C++',
      'JavaScript',
      'SQL',
    ],
  },
  {
    title: 'Language',
    items: [
      'Computational Linguistics',
      'Phonetics',
      'Speech Processing',
      'NLP',
    ],
  },
  {
    title: 'Research',
    items: [
      'Machine Learning',
      'Statistical Analysis',
      'Experimental Design',
      'Data Visualization',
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
      className="bg-[#FAFAF8] px-6 py-28"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-5">
          <span className="text-sm font-medium text-[#6D5ACF]">
            03
          </span>

          <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#686868]">
            / Skills
          </span>
        </div>

        <div className="max-w-2xl mb-14 mx-auto">
          <p className="mt-5 text-lg text-[#686868] leading-relaxed">
            I like working across disciplines, choosing the tools that make
            the problem easier to understand rather than forcing every
            problem into the same workflow.
          </p>
        </div>

        {/* Skills */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="border-t-2 border-[#6D5ACF] pt-6"
            >
              <h3 className="font-display text-xl font-bold text-[#171717]">
                {group.title}
              </h3>

              <ul className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-[#686868] flex items-start gap-3"
                  >
                    <span className="text-[#6D5ACF] mt-1.5">
                      •
                    </span>

                    <span>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills