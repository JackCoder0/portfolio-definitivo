import { FloatingMenu } from '@/components/portfolio/FloatingMenu'
import { Navigation } from '@/components/portfolio/Navigation'
import { AboutMeSection } from '@/components/sections/AboutMeSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { EducationSection } from '@/components/sections/EducationSection'
import { HomeSection } from '@/components/sections/HomeSection'
import { ProjectsSection } from '@/components/sections/ProjectSection'
import { SkillsSection } from '@/components/sections/SkillsSection'

const Index = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navigation />
      <FloatingMenu />

      <main>
        <section id="hero">
          <HomeSection />
        </section>

        <section id="about">
          <AboutMeSection />
        </section>

        <section id="facts">
          <AboutMeSection />
        </section>

        <section id="career">
          <EducationSection />
        </section>

        <section id="timeline">
          <EducationSection />
        </section>

        <section id="skills">
          <SkillsSection />
        </section>

        <section id="projects">
          <ProjectsSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>
      {/*
      <FloatingMenu />

      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="facts">
          <Facts />
        </section>

        <section id="career">
          <Career />
        </section>

        <section id="timeline">
          <Timeline />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main> */}

      {/* Footer */}
      <footer className="bg-card border-border/50 border-t py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">© 2025 Jackson Silva.</p>
        </div>
      </footer>
    </div>
  )
}

export default Index
