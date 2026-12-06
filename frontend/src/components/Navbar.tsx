
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

const navigation = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'features', label: 'Features', href: '/#features' },
  { id: 'how-it-works', label: 'How it works', href: '/#how-it-works' },
  { id: 'benefits', label: 'Benefits', href: '/#benefits' },
]

const Navbar = () => {
  const location = useLocation()

  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Track the active section while scrolling
  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  // Scroll to the selected section when the URL changes
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1)

      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
        })
      })
    } else if (location.pathname === '/') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }, [location.pathname, location.hash])

  const activeItem =
    navigation.find((item) => item.id === activeSection) ||
    navigation[0]

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsOpen(false)
          }
        }}
        className="flex items-center overflow-hidden rounded-full border border-[var(--text-secondary)]/30 bg-[var(--background)] px-4 py-2 shadow-[0_6px_20px_rgba(45,45,43,0.10)] transition-all duration-300"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          onClick={() => {
            setIsOpen(false)
            setActiveSection('home')
          }}
          className="shrink-0 font-[var(--font-heading)] text-xl font-extrabold tracking-tight text-[var(--primary)]"
        >
          meeco.
        </Link>

        <span className="mx-3 h-6 w-px shrink-0 bg-[var(--text-secondary)]/30" />

        {/* Collapsed Navigation */}
        <div
          className={`flex shrink-0 items-center gap-2 overflow-hidden whitespace-nowrap text-sm font-medium text-[var(--text-primary)] transition-all duration-200 ${
            isOpen ? 'max-w-0 opacity-0' : 'max-w-40 opacity-100'
          }`}
        >
          {activeItem.label}
          <ChevronDown size={15} className="shrink-0" />
        </div>

        {/* Expanded Navigation */}
        <div
          className={`flex items-center gap-1 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
            isOpen
              ? 'ml-1 max-w-[600px] opacity-100'
              : 'ml-0 max-w-0 opacity-0'
          }`}
        >
          {navigation.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              onClick={() => setIsOpen(false)}
              aria-current={
                activeSection === item.id ? 'page' : undefined
              }
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-[var(--primary)] text-[var(--text-light)]'
                  : 'text-[var(--text-primary)] hover:bg-[rgba(45,45,43,0.10)]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
