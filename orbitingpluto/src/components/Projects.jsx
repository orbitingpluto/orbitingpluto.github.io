// components/Projects.jsx
const projects = [
  {
    number: '01',
    category: 'Research / Machine Learning',
    title: 'Understanding Speech',
    description:
      'A speech-processing and machine-learning pipeline exploring acoustic markers associated with cognitive decline.',
    tags: ['Python', 'scikit-learn', 'Speech Processing'],
    href: '/projects/speech',
  },

  {
    number: '02',
    category: 'Computational Linguistics',
    title: 'Language in the Wild',
    description:
      'Tools and experiments exploring how linguistic structure can be modeled, analyzed, and understood computationally.',
    tags: ['Python', 'NLP', 'Linguistics'],
    href: '/projects/linguistics',
  },

  {
    number: '03',
    category: 'Accessibility / OER',
    title: 'Making Information Accessible',
    description:
      'Transforming open educational resources into accessible, screen-reader-friendly digital textbooks through HTML, CSS, and accessibility-focused remediation.',
    tags: ['HTML', 'CSS', 'WCAG', 'OER'],
    href: '/projects/accessibility',
  },

  {
  number: '04',
  category: 'Creative / Experimental',
  title: 'Things I Built for Fun',
  description:
    'Data projects, experiments, and weird little ideas that started with a question.',
  tags: ['Data', 'JavaScript', 'Experiments'],
  href: '/projects/fun',
},
]

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#F2F0FA] px-6 py-28"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-5">
          <span className="text-sm font-medium text-[#6D5ACF]">
            02
          </span>

          <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#686868]">
            / Projects
          </span>
        </div>

        <div className="max-w-2xl mb-14 mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#171717]">
            Work at the intersection.
          </h2>

          <p className="mt-5 text-lg text-[#686868] leading-relaxed">
            A mix of research, engineering, linguistic experiments, and
            things I built simply because I wanted to see how they worked.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">

          {projects.map((project) => (

            <a
              key={project.number}
              href={project.href}
              className="group block bg-[#FAFAF8] border border-[#D8D5D0]
                         rounded-2xl p-8 transition-all duration-200
                         hover:-translate-y-1 hover:border-[#BDB5EA]
                         hover:shadow-lg hover:shadow-[#6D5ACF]/5"
            >

              {/* Number + category */}
              <div className="flex items-center justify-between gap-4">

                <span className="font-display text-sm font-medium text-[#6D5ACF]">
                  {project.number}
                </span>

                <span className="text-xs uppercase tracking-[0.15em] text-[#686868] text-right">
                  {project.category}
                </span>

              </div>

              {/* Title */}
              <h3 className="font-display text-2xl font-bold text-[#171717] mt-8">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-[#686868] leading-relaxed">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">

                {project.tags.map((tag) => (

                  <span
                    key={tag}
                    className="px-3 py-1 text-xs rounded-full bg-[#E9E5FF] text-[#5D4CB8]"
                  >
                    {tag}
                  </span>

                ))}

              </div>

              {/* Link text */}
              <div className="mt-8 text-[#6D5ACF] font-medium">
                <span className="inline-flex items-center gap-2">

                  {project.href === '/projects/accessibility'
                    ? 'Explore my accessibility work'
                    : 'View project'}

                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>

                </span>
              </div>

            </a>

          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects