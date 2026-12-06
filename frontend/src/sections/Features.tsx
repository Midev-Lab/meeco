
import {
  AudioLines,
  WandSparkles,
  ListChecks,
  FolderOpen,
  ArrowUpRight,
} from 'lucide-react'

const features = [
  {
    number: '01',
    name: 'Voice-to-Text',
    description:
      'Turn your spoken thoughts and conversations into clear, readable transcripts without the stress of manual typing.',
    Icon: AudioLines,
  },
  {
    number: '02',
    name: 'AI-Powered Summaries',
    description:
      'Get concise summaries of your recordings and understand the important points quickly.',
    Icon: WandSparkles,
  },
  {
    number: '03',
    name: 'Smart Action Items',
    description:
      'Identify important tasks, decisions, and next steps from your conversations.',
    Icon: ListChecks,
  },
  {
    number: '04',
    name: 'Saved Sessions',
    description:
      'Keep your recordings and transcripts organized in one place and revisit them whenever you need.',
    Icon: FolderOpen,
  },
]

const Features = () => {
  return (
    <section
      id="features"
      className="bg-[var(--surface)] px-5 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1100px]">

        {/* Section Heading */}
        <div className="mb-16 max-w-2xl">
          <span className="mb-5 block font-[var(--font-body)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Features
          </span>

          <h2 className="font-[var(--font-heading)] text-3xl leading-tight font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Everything worth keeping,
            <span className="block text-[var(--text-secondary)]">
              all in one place.
            </span>
          </h2>

          <p className="mt-6 max-w-xl font-[var(--font-body)] text-base leading-8 text-[var(--text-secondary)]">
            Meeco turns your voice conversations into transcripts,
            summaries, actionable tasks and organized sessions.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.Icon

            return (
              <article
                key={feature.number}
                className="group flex min-h-[250px] flex-col justify-between rounded-2xl border border-[var(--text-secondary)]/25 bg-[var(--background)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/40 sm:p-9"
              >
                {/* Card Top */}
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--text-light)] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <span className="font-[var(--font-heading)] text-sm font-semibold text-[var(--text-secondary)]/60">
                    {feature.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="mt-12 flex items-end justify-between gap-5">
                  <div className="max-w-md">
                    <h3 className="font-[var(--font-heading)] text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                      {feature.name}
                    </h3>

                    <p className="mt-3 font-[var(--font-body)] text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                      {feature.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="mb-1 shrink-0 text-[var(--text-secondary)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-10 flex items-center justify-center gap-3 text-center">
          <span className="font-[var(--font-body)] text-sm text-[var(--text-secondary)]">
            Your voice, your ideas, all in one place.
          </span>

          <ArrowUpRight
            size={16}
            className="text-[var(--text-secondary)]"
          />
        </div>

      </div>
    </section>
  )
}

export default Features
