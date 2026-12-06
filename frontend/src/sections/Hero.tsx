
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const waveformHeights = [
  12, 18, 23, 14, 18, 24, 32, 42, 56, 76, 96, 108,
  88, 66, 48, 30, 20, 18, 22, 17, 21, 26, 19, 23, 17,
]

const messages = [
  "What thoughts are worth keeping today?",
  "Let's turn your conversations into something useful.",
  "Have an idea? Speak it before it slips away.",
  "Your thoughts deserve more than a passing moment.",
  "Talk naturally. Meeco keeps what matters.",
  "One conversation can hold a thousand ideas.",
  "Less worrying about remembering. More time thinking.",
  "Capture your thoughts. Find them whenever you need.",
  "Your next great idea starts with a conversation.",
  "Think freely. Meeco will keep track.",
]

const getGreeting = () => {
  const hour = new Date().getHours()

  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

const Hero = () => {
  const [isListening, setIsListening] = useState(false)
  const [greeting, setGreeting] = useState(getGreeting)
  const [messageIndex, setMessageIndex] = useState(0)
  const [isErasing, setIsErasing] = useState(false)

  const currentMessage = `${greeting}. ${messages[messageIndex]}`

  // Update greeting when the time of day changes
  useEffect(() => {
    const greetingInterval = window.setInterval(() => {
      setGreeting(getGreeting())
    }, 60000)

    return () => window.clearInterval(greetingInterval)
  }, [])

  // Animate messages: write, pause, erase, and change
  useEffect(() => {
    const timeout = window.setTimeout(
      () => {
        if (!isErasing) {
          setIsErasing(true)
        } else {
          setMessageIndex((current) => (current + 1) % messages.length)
          setIsErasing(false)
        }
      },
      isErasing ? 1500 : 8500
    )

    return () => window.clearTimeout(timeout)
  }, [isErasing, messageIndex, greeting])

  return (
    <main id="home" className="min-h-screen w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)]">

      <section id="home" className="flex min-h-screen w-full flex-col items-center px-5 pb-10 pt-28 text-center">



        
{/* Left Decorative Curves */}
<div
  className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 md:block"
  aria-hidden="true"
>
  <svg viewBox="0 0 180 420" className="h-[420px] w-44 overflow-visible">
    <path
      d="M-50 10 C80 50 125 100 35 165 C-40 220 5 285 95 320 C145 340 130 380 65 420"
      fill="none"
      stroke="var(--text-secondary)"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.4"
    />
    <path
      d="M-35 0 C95 40 140 90 50 155 C-25 210 20 275 110 310 C160 330 145 370 80 410"
      fill="none"
      stroke="var(--primary)"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.2"
    />
  </svg>
</div>

{/* Right Decorative Zigzag Lines */}
<div
  className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 md:block"
  aria-hidden="true"
>
  <svg viewBox="0 0 180 420" className="h-[420px] w-44 overflow-visible">
    <path
      d="M230 5 L125 55 L175 105 L85 155 L145 205 L55 255 L120 305 L35 355 L95 415"
      fill="none"
      stroke="var(--text-secondary)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.4"
    />
    <path
      d="M215 -5 L110 45 L160 95 L70 145 L130 195 L40 245 L105 295 L20 345 L80 405"
      fill="none"
      stroke="var(--primary)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.2"
    />
  </svg>
</div>




        {/* Rotating Greeting */}
        <div className="flex h-16 w-full max-w-2xl shrink-0 items-center justify-center overflow-hidden">
          <p
            key={`${messageIndex}-${greeting}-${isErasing}`}
            aria-label={currentMessage}
            className={`font-[var(--font-heading)] text-base font-medium tracking-tight text-[var(--text-secondary)] sm:text-lg ${
              isErasing ? 'chalk-erase' : 'chalk-write'
            }`}
            aria-live="off"
          >
            {currentMessage.split('').map((character, index) => (
              <span
                key={index}
                className="inline-block"
                style={{
                  animationDelay: isErasing
                    ? `${(currentMessage.length - index - 1) * 18}ms`
                    : `${index * 25}ms`,
                }}
              >
                {character === ' ' ? '\u00A0' : character}
              </span>
            ))}
          </p>
        </div>

        {/* Main Hero Content */}
        <div className="flex w-full flex-1 flex-col items-center justify-center">

          {/* Waveform */}
          <div
            className={`mb-16 flex h-28 items-center justify-center gap-[7px] ${
              isListening ? 'waveform--active' : ''
            }`}
            aria-hidden="true"
          >
            {waveformHeights.map((height, index) => (
              <span
                key={index}
                className="waveform__bar block w-2 rounded-full bg-[var(--primary)]"
                style={{
                  height: `${height}px`,
                  animationDelay: `${index * 35}ms`,
                }}
              />
            ))}
          </div>

          {/* Hero Text */}
          <div className="flex w-full max-w-[760px] flex-col items-center">

            <p className="mb-2 font-[var(--font-body)] text-base text-[var(--text-secondary)]">
              keep track of your
            </p>

            <h1 className="font-[var(--font-heading)] text-[clamp(30px,4.1vw,53px)] leading-[1.08] font-medium tracking-[1.5px] text-[var(--text-primary)]">
              VOICE CONVERSATIONS
            </h1>

            <p className="my-6 max-w-[520px] font-[var(--font-body)] text-[15px] leading-[1.65] text-[var(--text-secondary)]">
              Speak. Meeco listens, writes it down, and pulls out what
              matters.
            </p>

            {/* Speak Button */}
            <button
              type="button"
              onClick={() => setIsListening((current) => !current)}
              aria-pressed={isListening}
              className={`min-h-[45px] min-w-[139px] rounded-full px-6 font-[var(--font-body)] text-sm font-semibold text-[var(--text-light)] transition-all duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-secondary)] ${
                isListening
                  ? 'bg-[var(--text-secondary)]'
                  : 'bg-[var(--primary)] hover:bg-[var(--secondary)]'
              }`}
            >
              {isListening ? 'Listening...' : 'Tap to speak'}
            </button>

            {/* Listening Status */}
            <div
              className="mt-3 font-[var(--font-body)] text-xs text-[var(--text-secondary)]"
              aria-live="polite"
            >
              {isListening ? 'Listening' : 'Idle'}
            </div>

          </div>
        </div>

        {/* Authentication Buttons */}
        <div className="flex shrink-0 items-center justify-center gap-3 pt-6">
          <Link
            to="/login"
            className="rounded-full border border-[var(--primary)] px-7 py-3 font-[var(--font-body)] text-sm font-semibold text-[var(--primary)] transition-colors duration-200 hover:bg-[rgba(45,45,43,0.08)]"
          >
            Sign in
          </Link>

          <Link
            to="/register"
            className="rounded-full bg-[var(--primary)] px-7 py-3 font-[var(--font-body)] text-sm font-semibold text-[var(--text-light)] transition-colors duration-200 hover:bg-[var(--secondary)]"
          >
            Sign up
          </Link>
        </div>

      </section>

      <style>{`
        /* Waveform Animation */
        .waveform--active .waveform__bar {
          animation: meeco-pulse 650ms ease-in-out infinite alternate;
        }

        @keyframes meeco-pulse {
          from {
            transform: scaleY(0.72);
          }
          to {
            transform: scaleY(1.08);
          }
        }

        /* Chalkboard Writing Animation */
        .chalk-write span {
          opacity: 0;
          animation: chalk-write 300ms ease-out forwards;
        }

        @keyframes chalk-write {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Chalkboard Erasing Animation */
        .chalk-erase span {
          animation: chalk-erase 250ms ease-in forwards;
        }

        @keyframes chalk-erase {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(8px);
          }
        }

        @media (max-width: 600px) {
          .waveform__bar {
            width: 6px;
          }

          .waveform--active {
            gap: 5px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .waveform__bar,
          .chalk-write span,
          .chalk-erase span {
            animation: none !important;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

    </main>
  )
}

export default Hero





























// import { useState } from 'react'

// const waveformHeights = [
//   12, 18, 23, 14, 18, 24, 32, 42, 56, 76, 96, 108,
//   88, 66, 48, 30, 20, 18, 22, 17, 21, 26, 19, 23, 17,
// ]

// const Hero = () => {
//   const [isListening, setIsListening] = useState(false)

//   return (
//     <main className="min-h-screen w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
//       <section className="flex min-h-screen w-full flex-col items-center justify-center px-5 py-10 text-center">

//         {/* Waveform */}
//         <div
//           className={`mb-16 flex h-28 items-center justify-center gap-[7px] ${
//             isListening ? 'waveform--active' : ''
//           }`}
//           aria-hidden="true"
//         >
//           {waveformHeights.map((height, index) => (
//             <span
//               key={index}
//               className="waveform__bar block w-2 rounded-full bg-[var(--primary)]"
//               style={{
//                 height: `${height}px`,
//                 animationDelay: `${index * 35}ms`,
//               }}
//             />
//           ))}
//         </div>

//         {/* Hero Content */}
//         <div className="flex w-full max-w-[760px] flex-col items-center">

//           <p className="mb-2 font-[var(--font-body)] text-base font-normal tracking-tight text-[var(--text-secondary)]">
//             keep track of your
//           </p>

//           <h1 className="font-[var(--font-heading)] text-[clamp(30px,4.1vw,53px)] leading-[1.08] font-medium tracking-[1.5px] text-[var(--text-primary)]">
//             VOICE CONVERSATIONS
//           </h1>

//           <p className="my-6 max-w-[520px] font-[var(--font-body)] text-[15px] leading-[1.65] font-normal text-[var(--text-secondary)]">
//             Speak. Meeco listens, writes it down, and pulls out what
//             matters.
//           </p>

//           {/* Speak Button */}
//           <button
//             type="button"
//             onClick={() => setIsListening((current) => !current)}
//             aria-pressed={isListening}
//             className={`min-h-[45px] min-w-[139px] rounded-full px-6 font-[var(--font-body)] text-sm font-semibold text-[var(--text-light)] transition-all duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-secondary)] ${
//               isListening
//                 ? 'bg-[var(--text-secondary)]'
//                 : 'bg-[var(--primary)] hover:bg-[var(--secondary)]'
//             }`}
//           >
//             {isListening ? 'Listening...' : 'Tap to speak'}
//           </button>

//           {/* Status */}
//           <div
//             className="mt-3 font-[var(--font-body)] text-xs leading-none text-[var(--text-secondary)]"
//             aria-live="polite"
//           >
//             {isListening ? 'Listening' : 'Idle'}
//           </div>

//         </div>
//       </section>

//       <style>{`
//         .waveform--active .waveform__bar {
//           animation: meeco-pulse 650ms ease-in-out infinite alternate;
//         }

//         @keyframes meeco-pulse {
//           from {
//             transform: scaleY(0.72);
//           }
//           to {
//             transform: scaleY(1.08);
//           }
//         }

//         @media (max-width: 600px) {
//           .waveform__bar {
//             width: 6px;
//           }

//           .waveform--active {
//             gap: 5px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .waveform__bar {
//             animation: none !important;
//           }
//         }
//       `}</style>
//     </main>
//   )
// }

// export default Hero
