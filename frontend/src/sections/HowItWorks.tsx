
const steps = [
  {
    number: '01',
    title: 'Record your voice',
    description:
      'Speak your thoughts, meetings, or conversations directly into Meeco.',
  },
  {
    number: '02',
    title: 'Get your transcript',
    description:
      'Meeco turns your spoken words into clear, readable text.',
  },
  {
    number: '03',
    title: 'Organize with AI',
    description:
      'Get useful summaries and action items from your conversations.',
  },
]

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="bg-[var(--background)] px-5 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1100px]">

        {/* Section Heading */}
        <div className="mb-16 max-w-2xl">
          <span className="mb-5 block font-[var(--font-body)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            How it works
          </span>

          <h2 className="font-[var(--font-heading)] text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            From voice to clarity,
            <span className="block text-[var(--text-secondary)]">
              in three simple steps.
            </span>
          </h2>

          <p className="mt-6 max-w-xl font-[var(--font-body)] text-base leading-8 text-[var(--text-secondary)]">
            Capture your thoughts, get your transcripts, and let Meeco
            organize what matters.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((step) => (
            <article
              key={step.number}
              className="border-t border-[var(--text-secondary)]/30 pt-6"
            >
              <span className="font-[var(--font-heading)] text-sm font-semibold text-[var(--text-secondary)]">
                {step.number}
              </span>

              <h3 className="mt-8 font-[var(--font-heading)] text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {step.title}
              </h3>

              <p className="mt-3 max-w-sm font-[var(--font-body)] text-sm leading-7 text-[var(--text-secondary)]">
                {step.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
