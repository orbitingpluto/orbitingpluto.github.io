const projects = [
  {
    title: 'K-pop Lyrics Explorer',
    category: 'Data Visualization',
    description:
      'Is K-pop actually becoming more English? I scraped 13,887 songs, tagged every word by language, and built an interactive way to explore the answer.',
    image: '/images/kpop-lyrics.png',
    stats: [
      { value: '13,887', label: 'songs' },
      { value: '295', label: 'artists' },
      { value: '32%', label: 'avg. English share' },
    ],
    tags: ['Python', 'Pandas', 'Data Visualization', 'Web Scraping'],
    href: '/projects/kpop-lyrics',
  },

  {
    title: 'K-pop Lyrics Data',
    category: 'Data / Python',
    description:
      'The data pipeline behind the explorer, including lyric scraping, language identification, cleaning, and aggregation.',
    tags: ['Python', 'Pandas', 'Data Cleaning'],
    href: '#',
  },

  {
    title: 'Small Experiments',
    category: 'Creative Coding',
    description:
      'Little things I built while learning, experimenting, or getting distracted by an idea.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    href: '#',
  },
]

function FunProjects() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#171717]">

      {/* Header */}
      <header className="px-6 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">

          <a
            href="/"
            className="text-sm text-[#6D5ACF] hover:underline"
          >
            ← Back to portfolio
          </a>

          <div className="mt-12">
            <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
              Creative / Experimental
            </p>

            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mt-4">
              Things I built
              <span className="text-[#6D5ACF]"> for fun.</span>
            </h1>

            <p className="max-w-2xl text-xl text-[#686868] leading-relaxed mt-8">
              Small experiments, data projects, and weird little ideas
              that started with me wondering, “okay, but what if I actually
              looked?”
            </p>
          </div>

        </div>
      </header>


      {/* Projects */}
      <main className="px-6 pb-28">
        <div className="max-w-5xl mx-auto">

          {/* Featured project */}
          <article
            className="
              bg-[#FAFAF8]
              border border-[#D8D5D0]
              rounded-2xl
              overflow-hidden
              hover:border-[#BDB5EA]
              transition-colors
            "
          >

            {/* Screenshot */}
            <div className="bg-[#F2F0FA] p-5 md:p-8">
              <img
                src={projects[0].image}
                alt="K-pop Lyrics Explorer showing English word share across K-pop songs"
                className="
                  w-full
                  rounded-xl
                  shadow-sm
                  border border-[#E5E2DE]
                "
              />
            </div>

            {/* Content */}
            <div className="p-7 md:p-9">

              <div className="flex items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.15em] text-[#6D5ACF]">
                  {projects[0].category}
                </p>

                <span className="text-sm text-[#A5A1A0]">
                  01
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-bold mt-4">
                {projects[0].title}
                <span className="text-[#6D5ACF]"> ✦</span>
              </h2>

              <p className="max-w-3xl mt-4 text-lg text-[#686868] leading-relaxed">
                {projects[0].description}
              </p>


              {/* Stats */}
              <div className="flex flex-wrap gap-x-10 gap-y-5 mt-8">

                {projects[0].stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-[#6D5ACF]">
                      {stat.value}
                    </p>

                    <p className="text-sm text-[#686868] mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}

              </div>


              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-8">
                {projects[0].tags.map((tag) => (
                  <span
                    key={tag}
                    className="
                      px-3 py-1
                      text-xs
                      rounded-full
                      bg-[#E9E5FF]
                      text-[#5D4CB8]
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>


              {/* Link */}
              <a
                href={projects[0].href}
                className="
                  inline-flex
                  items-center
                  gap-2
                  mt-8
                  text-[#6D5ACF]
                  font-medium
                  hover:gap-3
                  transition-all
                "
              >
                Explore the data
                <span>→</span>
              </a>

            </div>
          </article>


          {/* Smaller projects */}
          <div className="grid md:grid-cols-2 gap-6 mt-6">

            {projects.slice(1).map((project, index) => (
              <a
                key={project.title}
                href={project.href}
                className="
                  group
                  block
                  bg-[#FAFAF8]
                  border border-[#D8D5D0]
                  rounded-2xl
                  p-7
                  hover:-translate-y-1
                  hover:border-[#BDB5EA]
                  hover:shadow-lg
                  hover:shadow-[#6D5ACF]/5
                  transition-all
                "
              >

                <div className="flex items-center justify-between gap-4">

                  <p className="text-xs uppercase tracking-[0.15em] text-[#6D5ACF]">
                    {project.category}
                  </p>

                  <span className="text-sm text-[#A5A1A0]">
                    0{index + 2}
                  </span>

                </div>


                <h2 className="font-display text-2xl font-bold mt-7">
                  {project.title}
                </h2>


                <p className="mt-4 text-[#686868] leading-relaxed">
                  {project.description}
                </p>


                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        px-3 py-1
                        text-xs
                        rounded-full
                        bg-[#E9E5FF]
                        text-[#5D4CB8]
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>


                <div className="mt-7 text-[#6D5ACF] font-medium">
                  <span className="inline-flex items-center gap-2">
                    View project
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>

              </a>
            ))}

          </div>

        </div>
      </main>


      {/* Footer / Back */}
      <section className="px-6 py-16 border-t border-[#E5E2DE]">
        <div className="max-w-5xl mx-auto">

          <a
            href="/"
            className="
              inline-flex
              items-center
              gap-2
              text-[#6D5ACF]
              font-medium
              hover:gap-3
              transition-all
            "
          >
            ← Back to portfolio
          </a>

        </div>
      </section>

    </div>
  )
}

export default FunProjects