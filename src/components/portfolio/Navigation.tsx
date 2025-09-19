import { GlobeIcon, Menu, X } from 'lucide-react'
import { useEffect, useId, useState } from 'react'

import { Button } from '@/components/ui/button'

import { ModeToggle } from '../mode-toggle'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'

const navItems = [
  { id: 'hero', label: 'Início' },
  { id: 'about', label: 'Sobre' },
  { id: 'facts', label: 'Fatos' },
  { id: 'timeline', label: 'Experiência' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'projects', label: 'Projetos' },
  { id: 'contact', label: 'Contato' },
]

const languages = [
  { value: 'pt-BR', label: 'Br' },
  { value: 'en', label: 'En' },
]

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [lastScrollY, setLastScrollY] = useState(0)

  const id = useId()

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id))
      const currentScrollY = window.scrollY

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= currentScrollY + 100) {
          setActiveSection(navItems[i].id)
          break
        }
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <nav className="bg-background/80 border-border/50 fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-lg">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="from-tech-blue to-tech-purple flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r">
              <span className="text-sm font-bold text-white">JS</span>
            </div>
            <span className="gradient-text text-lg font-bold">
              Jackson Silva
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-1 lg:flex">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 transition-all duration-300 ${activeSection === item.id ? 'text-tech-blue bg-tech-blue/10' : 'text-muted-foreground hover:text-tech-blue hover:bg-tech-blue/5'}`}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Theme toggle and mobile menu */}

          <div className="flex items-center space-x-2">
            <ModeToggle />

            <Select defaultValue="pt-BR">
              <SelectTrigger
                id={`language-${id}`}
                className="[&>svg]:text-muted-foreground/80 hover:bg-accent hover:text-accent-foreground h-8 border-none px-2 shadow-none [&>svg]:shrink-0"
                aria-label="Select language"
              >
                <GlobeIcon size={16} aria-hidden="true" />
                <SelectValue className="hidden sm:inline-flex" />
              </SelectTrigger>
              <SelectContent className="[&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2">
                {languages.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    <span className="flex items-center gap-2">
                      <span className="truncate">{lang.label}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover:bg-tech-blue/10 hover:text-tech-blue h-9 w-9 lg:hidden"
            >
              {isMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="animate-fade-in-up space-y-2 py-4 lg:hidden">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className={`w-full justify-start px-4 py-3 transition-all duration-300 ${activeSection === item.id ? 'text-tech-blue bg-tech-blue/10' : 'text-muted-foreground hover:text-tech-blue hover:bg-tech-blue/5'}`}
              >
                {item.label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Progress indicator */}
      <div
        className="from-tech-blue via-tech-purple to-tech-green absolute bottom-0 left-0 h-0.5 bg-gradient-to-r transition-all duration-300"
        style={{
          width: `${((navItems.findIndex((item) => item.id === activeSection) + 1) / navItems.length) * 100}%`,
        }}
      />
    </nav>
  )
}
