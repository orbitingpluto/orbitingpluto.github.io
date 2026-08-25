// pages/Accessibility.jsx

const books = [

  {
    title: 'Futurism, Feminism, and the Right to "Genius"',
    authors: [ 
      { 
        name: 'Alison Dobbins',
        affiliation: "Michigan State University"
      }
    ],
    subject: 'Contemporary Drama / Theatre studies',
    cover: 'https://openbooks.lib.msu.edu/app/uploads/sites/117/2024/06/Futurism-Feminism-Genius_cover-1-683x1024.jpg',
    work: [
      'PDF remediation',
      'Screen reader testing',
      'HTML/CSS',
    ],
  },

  {
    title: 'Basic Tibetan',
    authors: [
      {
        name: 'Jampa Khedup',
        affiliation: 'University of Wisconsin - Madison',
      },
      {
        name: 'Sonam Tsering',
        affiliation: 'Columbia University',
      },
      {
        name: 'Rajiv Ranjan',
        affiliation: 'Michigan State University'
      },
      {
        name: 'Erlin Barnard',
        affiliation: 'University of Wisconsin - Madison',
      },
    ],
    subject: 'Tibetan / Language & Linguistics',
    cover: 'https://openbooks.lib.msu.edu/app/uploads/sites/128/2025/08/Basic-Tibetan_Cover-683x1024.jpg',
    work: [
      'HTML remediation',
      'Structural accessibility',
      'Table remediation',
    ],
  },

  {
    title: 'Advanced Indonesian',
    authors: [
      {
        name: "Augustini",
        affiliation: "University of Michigan"
      },
      {
        name: "Juliana Wijaya",
        affiliation: "University of California - Los Angeles"
      },
      {
        name: 'Rajiv Ranjan',
        affiliation: 'Michigan State University'
      }
    ],
    subject: 'Indonesian / Language & Linguistics',
    cover: 'https://openbooks.lib.msu.edu/app/uploads/sites/82/2024/10/Advanced-Indonesian_Cover-683x1024.jpg',
    work: [
      'PDF remediation',
      'Screen reader testing',
      'HTML/CSS',
    ],
  },

  {
    title: 'Trail Building Law and Policy',
    authors: [
      {
        name: "Bob Wilson",
        affiliation: "Michigan State University"
      },
      {
        name: "Anna Lee",
        affiliation: "Public Sector Consultants"
      }
    ],
    subject: 'Trails / Society and Social Sciences',
    cover: 'https://openbooks.lib.msu.edu/app/uploads/sites/114/2024/05/Trail-Building-Law_cover_20240528-683x1024.jpg',
    work: [
      'PDF remediation',
      'Screen reader testing',
      'HTML/CSS',
    ],
  },

  {
    title: 'Advanced Vietnamese',
    authors: [
      { 
        name: 'Tung Hoang',
        affiliation: 'Michigan State University'
      }
    ],
    subject: 'Vietnamese / Language & Linguistics',
    cover: 'https://openbooks.lib.msu.edu/app/uploads/sites/102/2023/11/Advanced-Vietnamese_20231031-683x1024.jpg',
    work: [
      'PDF remediation',
      'Screen reader testing',
      'HTML/CSS',
    ],
  },
]

function Accessibility() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#171717]">

      {/* ================= HERO ================= */}
      <header className="px-6 pt-32 pb-24">
        <div className="max-w-5xl mx-auto">

          <a
            href="/"
            className="text-sm text-[#6D5ACF] hover:underline"
          >
            ← Back to portfolio
          </a>

          <div className="mt-12 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
              Accessibility / OER
            </p>

            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mt-4">
              Making educational
              <span className="text-[#6D5ACF]">
                {" "}information accessible.
              </span>
            </h1>

            <p className="max-w-3xl mx-auto text-xl text-[#686868] leading-relaxed mt-8">
              I work with open educational resources to transform textbooks
              into accessible, screen-reader-friendly digital materials.
            </p>
          </div>

          {/* Tools */}
          <div className="mx-auto text-center max-w-3xl pt-12">
            <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
              Tools
            </p>

            <h2 className="font-display text-3xl font-bold mt-4">
              What I work with
            </h2>

            <div className="flex flex-wrap gap-2 mt-6 mx-auto text-center">
              {[
                "HTML",
                "CSS",
                "Pressbooks",
                "TablePress",
                "H5P",
                "WCAG",
                "NVDA Screen reader",
              ].map((tool) => (
                <span
                  key={tool}
                  className="
                    px-4 py-2
                    rounded-full
                    bg-[#FAFAF8]
                    border border-[#D8D5D0]
                    text-sm text-[#686868] mx-auto
                  "
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>


        </div>
      </header>


      {/* ================= THE WORK ================= */}
<section className="px-6 py-24 bg-[#F2F0FA]">
  <div className="max-w-5xl mx-auto">

    <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
      01 / The work
    </p>

    <div className="grid md:grid-cols-2 gap-12 mt-5">

      {/* Main description */}
      <div>
        <h2 className="font-display text-4xl font-bold leading-tight">
          I solve technical problems authors shouldn't have to think about.
        </h2>

        <div className="mt-6 space-y-4 text-lg text-[#686868] leading-relaxed">
          <p>
            Authors know their subjects. They shouldn't also have to know
            how to fight with HTML, CSS, or the limitations of a publishing
            platform to make their books accessible.
          </p>

          <p>
            Much of my work is finding those small, easily overlooked
            problems and building practical solutions that make them
            disappear. From reusable CSS patterns to fixes for tables,
            PDFs, multilingual text, and screen-reader behavior.
          </p>

          <p>
            I focus on solutions that are both accessible and sustainable,
            so authors and editors can keep using them long after I've
            finished the book.
          </p>
        </div>
      </div>


      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4">

        <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
          <p className="font-display text-5xl font-bold text-[#6D5ACF]">
            50%
          </p>

          <p className="mt-3 text-sm text-[#686868] leading-relaxed">
            reduction in remediation time through improved workflows
          </p>
        </div>

        <div className="bg-[#FAFAF8] rounded-2xl p-7 border border-[#D8D5D0]">
          <p className="font-display text-5xl font-bold text-[#6D5ACF]">
            90%
          </p>

          <p className="mt-3 text-sm text-[#686868] leading-relaxed">
            reduction in manual effort through an AI-assisted transcription
            workflow
          </p>
        </div>


      </div>

    </div>

  </div>
</section>


      {/* ================= PROBLEMS I'VE SOLVED ================= */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            02 / Problems I've solved
          </p>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mt-4">
            <h2 className="font-display text-4xl font-bold">
              When the built-in solution isn't enough.
            </h2>

            <p className="text-[#686868] md:max-w-sm md:text-right">
              A few examples of the technical problems I've worked through
              while remediating OER.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-12">

            {/* Blank spaces */}
            <article className="bg-[#F2F0FA] rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#6D5ACF]">
                  01
                </span>

              </div>

              <h3 className="font-display text-2xl font-bold mt-8">
                Accessible fill-in-the-blank exercises
              </h3>

              <p className="mt-4 text-[#686868] leading-relaxed">
                Created a reusable HTML/CSS pattern that preserves consistent visual
                blanks while giving screen readers meaningful text.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  HTML
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  CSS
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  Screen readers
                </span>
              </div>
            </article>


            {/* TablePress */}
            <article className="bg-[#F2F0FA] rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#6D5ACF]">
                  02
                </span>

              </div>

              <h3 className="font-display text-2xl font-bold mt-8">
                Improving TablePress
              </h3>

              <p className="mt-4 text-[#686868] leading-relaxed">
                Used targeted CSS to hide unnecessary controls and remediate
                contrast issues without changing the underlying table functionality.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  CSS
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  TablePress
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  WCAG
                </span>
              </div>
            </article>


            {/* PDF */}
            <article className="bg-[#F2F0FA] rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#6D5ACF]">
                  03
                </span>

              </div>

              <h3 className="font-display text-2xl font-bold mt-8">
                Fixing PDF export behavior
              </h3>

              <p className="mt-4 text-[#686868] leading-relaxed">
                Developed PDF-specific CSS to control widths, margins, and
                page breaks without changing the web version.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  CSS
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  Pressbooks
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  PDF
                </span>
              </div>
            </article>


            {/* Farsi */}
            <article className="bg-[#F2F0FA] rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#6D5ACF]">
                  04
                </span>

              </div>

              <h3 className="font-display text-2xl font-bold mt-8">
                Debugging multilingual rendering
              </h3>

              <p className="mt-4 text-[#686868] leading-relaxed">
                Traced inconsistent Farsi rendering to inherited font-weight
                behavior and adjusted the HTML structure to resolve it.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  HTML
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  CSS
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#E9E5FF] text-[#5D4CB8] text-xs">
                  Multilingual
                </span>
              </div>
            </article>

          </div>
        </div>
      </section>


      {/* ================= SPEAKING ================= */}
<section className="px-6 py-6 bg-[#F2F0FA]">
  <div className="max-w-5xl mx-auto grid gap-16">

    {/* Speaking */}
    <div>
      <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
        03 / Sharing the work
      </p>

      <div className="mt-7 space-y-10 max-w-3xl mx-auto text-center">

        {/* Presentation 1 */}
        <article className="border-l-2 border-[#BDB5EA] pl-5">
          <p className="text-xs uppercase tracking-[0.12em] text-[#6D5ACF]">
            November 2025 · MSU Libraries
          </p>

          <h3 className="font-display text-lg font-bold mt-2">
            Celebrate the Uncommon Will of MSU Libraries
          </h3>

          <p className="text-sm text-[#686868] leading-relaxed mt-2">
            Selected as one of two student presenters for an alumni and
            friends event, speaking about my experience as a student
            employee and the role the Libraries has played in my
            professional development.
          </p>
        </article>


        {/* Presentation 2 */}
        <article className="border-l-2 border-[#BDB5EA] pl-5">
          <p className="text-xs uppercase tracking-[0.12em] text-[#6D5ACF]">
            June 2024 · Educational Technology Summit
          </p>

          <h3 className="font-display text-lg font-bold mt-2">
            Expanding Access to Learning with the MSU OER Initiative
          </h3>

          <p className="text-sm text-[#686868] leading-relaxed mt-2">
            Co-presented on the MSU OER Initiative and demonstrated custom
            CSS solutions that help authors create visually accessible
            digital textbooks while focusing on their subject expertise.
          </p>
        </article>

      </div>
    </div>

  </div>
</section>


      {/* ================= TEXTBOOKS ================= */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">

          <p className="text-sm uppercase tracking-[0.2em] text-[#6D5ACF]">
            04 / Textbooks
          </p>

          <h2 className="font-display text-4xl font-bold mt-4">
            Selected OERs
          </h2>

          <p className="max-w-2xl mt-5 text-lg text-[#686868] mx-auto text-center">
            A selection of open educational resources I've reviewed,
            remediated, or helped prepare for accessible publication, 
            working alongside authors and educators across a range of academic institutions.
          </p>

          <div className="mt-12 space-y-4 text-left">

            {books.map((book) => (

              <article
                key={book.title}
                className="
                  bg-[#FAFAF8]
                  border border-[#D8D5D0]
                  rounded-2xl
                  p-6 md:p-8
                  hover:border-[#BDB5EA]
                  transition-colors
                "
              >

                <div className="flex flex-col md:flex-row gap-8">

                  {/* Cover */}
                  <div className="shrink-0 flex justify-center md:justify-start">
                    <img
                      src={book.cover}
                      alt={`Cover of ${book.title}`}
                      className="
                        w-32 h-44
                        md:w-36 md:h-52
                        object-contain
                        rounded-lg
                        shadow-sm
                      "
                    />
                  </div>


                  {/* Details */}
                  <div className="flex-1">

                    <p className="text-xs uppercase tracking-[0.15em] text-[#6D5ACF]">
                      {book.subject}
                    </p>

                    <h3 className="font-display text-2xl font-bold mt-2">
                      {book.title}
                    </h3>

                    {/* Authors */}
                    <div className="mt-5 space-y-1.5">
                      {book.authors.map((author) => (
                        <div key={author.name}>
                          <span className="text-[#171717]">
                            {author.name}
                          </span>

                          <span className="text-[#A5A1A0] mx-2">
                            ·
                          </span>

                          <span className="text-sm text-[#686868]">
                            {author.affiliation}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Contribution */}
                    <div className="mt-6 pt-5 border-t border-[#E5E2DE]">

                      <p className="text-sm text-[#686868] leading-relaxed">
                        <span className="text-[#171717] font-medium">
                          My work:
                        </span>{" "}
                        {book.work.join(" · ")}
                      </p>

                    </div>

                  </div>
                </div>

              </article>

            ))}

          </div>
        </div>
      </section>


      {/* ================= FOOTER ================= */}
      <section className="px-6 py-16 border-t border-[#D8D5D0]">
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

export default Accessibility