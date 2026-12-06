
const benefits = [
  {
    number: '01',
    title: 'Save time',
    description:
      'Spend less time typing and organizing notes. Speak naturally and let Meeco handle the transcription.',
  },
  {
    number: '02',
    title: 'Stay organized',
    description:
      'Keep your recordings, transcripts, and important information together in one workspace.',
  },
  {
    number: '03',
    title: 'Never miss details',
    description:
      'Capture important information from meetings, conversations, and everyday thoughts.',
  },
  {
    number: '04',
    title: 'Work smarter with AI',
    description:
      'Turn lengthy conversations into useful summaries and actionable tasks with AI.',
  },
]

const Benefits = () => {
  return (
    <section
      id="benefits"
      className="bg-[var(--background-deep)] px-5 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* Section Heading */}
        <div className="mb-16 max-w-2xl">
          <span className="mb-5 block font-[var(--font-body)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Benefits
          </span>

          <h2 className="font-[var(--font-heading)] text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Less typing.
            <span className="block text-[var(--text-secondary)]">
              More doing.
            </span>
          </h2>

          <p className="mt-6 max-w-xl font-[var(--font-body)] text-base leading-8 text-[var(--text-secondary)]">
            Meeco helps you spend less time managing information
            and more time focusing on what matters.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="group border-t border-[var(--text-secondary)]/30 pt-6 transition-colors duration-300 hover:border-[var(--primary)]"
            >
              <span className="font-[var(--font-heading)] text-sm font-semibold text-[var(--text-secondary)]">
                {benefit.number}
              </span>

              <h3 className="mt-8 font-[var(--font-heading)] text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {benefit.title}
              </h3>

              <p className="mt-4 font-[var(--font-body)] text-sm leading-7 text-[var(--text-secondary)]">
                {benefit.description}
              </p>

              <div className="mt-7 h-px w-0 bg-[var(--primary)] transition-all duration-300 group-hover:w-12" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
