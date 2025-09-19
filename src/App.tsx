import './index.css'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// import { Drill, Hammer } from 'lucide-react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Toaster as Sonner } from '@/components/ui/sonner'

// import { Header } from './components/nav-bar'
// import { Navbar } from './components/Navbar'
// import { AboutMeSection } from './components/sections/AboutMeSection'
// import { ContactSection } from './components/sections/ContactSection'
// import { DynamicIcon } from './components/DynamicIcon'
// import { EducationSection } from './components/sections/EducationSection'
// import { HomeSection } from './components/sections/HomeSection'
// import { ProjectsSection } from './components/sections/ProjectSection'
// import { SkillsSection } from './components/sections/SkillsSection'
import { ThemeProvider } from './components/theme-provider'
import { Toaster } from './components/ui/sonner'
import { TooltipProvider } from './components/ui/tooltip'
import Index from './pages/Index'
import NotFound from './pages/NotFound'

// TODO: Adicionar animações
// TODO: Adicionar Theme Toggle
// TODO: Adicionar API Spotify
// TODO: Adicionar API PSN
// TODO: Adicionar O que esta codando atualmente?
// TODO: Adicionar LeetCode
// TODO: Deixar responsivo
// TODO: Quando der reload ou algo parecido manter o navbar
// TODO: Quando der o scroll e chegar no id mudar o navbar

export function App() {
  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <TooltipProvider>
          <Toaster />
          <Sonner />

          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
