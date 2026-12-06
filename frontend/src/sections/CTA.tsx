
// import { motion } from 'framer-motion'
// import { ArrowRight, WandSparkles } from 'lucide-react'
// import { Link } from 'react-router-dom'

// // import { ShimmerButton } from '@/components/ui/shimmer-button'

// const CTA = () => {
//     return (
//         <section className="relative isolate overflow-hidden px-4 py-24 md:py-32">

//             {/* Ambient Background Glow */}
//             <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-text)]/[0.045] blur-[130px]" />

//             <div className="mx-auto max-w-[900px]">

//                 {/* CTA Panel */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 35, scale: 0.98 }}
//                     whileInView={{ opacity: 1, y: 0, scale: 1 }}
//                     viewport={{ once: true, amount: 0.3 }}
//                     transition={{ duration: 0.8, ease: 'easeOut' }}
//                     className="group relative"
//                 >

//                     {/* Animated Border Glow */}
//                     <div className="pointer-events-none absolute -inset-px rounded-[25px] bg-gradient-to-br from-[var(--color-text)]/40 via-transparent to-[var(--color-text-muted)]/20 opacity-50 blur-sm transition-opacity duration-700 group-hover:opacity-100" />

//                     <div className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 text-center shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:px-12 md:py-20">

//                         {/* Decorative Background Effects */}
//                         <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-text)]/[0.045] blur-[90px] transition-all duration-700 group-hover:bg-[var(--color-text)]/[0.09]" />

//                         <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[var(--color-text-muted)]/[0.035] blur-[100px]" />

//                         {/* Subtle Top Light */}
//                         <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--color-text)]/50 to-transparent" />

//                         <div className="relative z-10">

//                             {/* Icon */}
//                             <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text)] shadow-[0_10px_35px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(255,255,255,0.12)]">
//                                 <WandSparkles size={29} strokeWidth={1.7} />
//                             </div>

//                             {/* Heading */}
//                             <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] [font-family:var(--font-heading)] sm:text-4xl md:text-5xl">
//                                 Your thoughts deserve
//                                 <span className="block text-[var(--color-text-muted)]">
//                                     better organization.
//                                 </span>
//                             </h2>

//                             {/* Description */}
//                             <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[var(--color-text-muted)] md:text-lg">
//                                 Stop worrying about taking notes. Start capturing
//                                 your thoughts, organizing your conversations, and
//                                 getting more done with Meeco.
//                             </p>

//                             {/* CTA Button */}
//                             <div className="mt-10 flex justify-center">
//                                 <Link
//                                     to="/register"
//                                     className="no-underline"
//                                 >
//                                     <ShimmerButton
//                                         shimmerColor="var(--color-text)"
//                                         background="var(--color-text)"
//                                         shimmerDuration="3s"
//                                         borderRadius="12px"
//                                         className="gap-3 px-7 py-4 text-sm font-semibold !text-black shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition-transform duration-300 hover:scale-105"
//                                     >
//                                         <span className="text-black">
//                                             Get Started with Meeco
//                                         </span>

//                                         <ArrowRight
//                                             size={18}
//                                             className="text-black"
//                                         />
//                                     </ShimmerButton>
//                                 </Link>
//                             </div>

//                             {/* Supporting Text */}
//                             <p className="mt-6 text-xs tracking-wide text-[var(--color-text-muted)]">
//                                 Your voice. Your ideas. One organized workspace.
//                             </p>

//                         </div>
//                     </div>
//                 </motion.div>

//             </div>
//         </section>
//     )
// }

// export default CTA
