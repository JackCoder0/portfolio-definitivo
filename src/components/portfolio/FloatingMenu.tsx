import {
  Code,
  FileText,
  GraduationCap,
  Home,
  Mail,
  User,
  Wrench,
} from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

export function FloatingMenu() {
  const [activeSection, setActiveSection] = useState('hero')

  const menuItems = [
    { id: 'hero', label: 'Início', icon: Home },
    { id: 'about', label: 'Sobre mim', icon: User },
    { id: 'career', label: 'Carreira', icon: GraduationCap },
    { id: 'skills', label: 'Habilidades', icon: Code },
    { id: 'projects', label: 'Projetos', icon: Wrench },
    { id: 'timeline', label: 'Currículo', icon: FileText },
    { id: 'contact', label: 'Contato', icon: Mail },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = menuItems.map((item) => document.getElementById(item.id))
      const scrollPosition = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(menuItems[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <TooltipProvider>
      {/* Desktop - Left floating menu */}
      <div className="fixed top-1/2 left-6 z-40 hidden -translate-y-1/2 lg:block">
        <div className="bg-background/90 border-border/50 rounded-2xl border p-3 shadow-xl backdrop-blur-lg">
          <div className="flex flex-col space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id

              return (
                <Tooltip key={item.id}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => scrollToSection(item.id)}
                      className={`h-12 w-12 rounded-xl p-0 transition-all duration-300 hover:scale-110 ${isActive ? 'bg-tech-blue/20 text-tech-blue border-tech-blue/30 border' : 'text-muted-foreground hover:text-tech-blue hover:bg-tech-blue/10'}`}
                    >
                      <Icon className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="ml-2">
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile - Bottom floating bar */}
      <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <div className="bg-background/90 border-border/50 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-lg">
          <div className="flex space-x-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id

              return (
                <Tooltip key={item.id}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => scrollToSection(item.id)}
                      className={`h-10 w-10 rounded-xl p-0 transition-all duration-300 hover:scale-110 ${isActive ? 'bg-tech-blue/20 text-tech-blue border-tech-blue/30 border' : 'text-muted-foreground hover:text-tech-blue hover:bg-tech-blue/10'}`}
                    >
                      <Icon className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="mb-2">
                    <p className="text-xs">{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
