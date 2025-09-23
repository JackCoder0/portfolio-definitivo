import { BookOpen, Coffee, Download, Gamepad2, Mail, Music } from 'lucide-react'

import Avatar2D from '@/assets/avatar2d.svg'

import { SectionAnimation } from '../section-animation'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

// TODO: Deixar a empresa e o highlight dinamicos

export function HomeSection() {
  const highlights = [
    {
      icon: Music,
      text: 'Playlists para aquele gás no trabalho',
      color: 'tech-purple',
    },
    {
      icon: Coffee,
      text: 'Cafés que não podem faltar no meu dia',
      color: 'tech-blue',
    },
    {
      icon: BookOpen,
      text: 'Cursos para turbinar minhas skills',
      color: 'tech-green',
    },
    {
      icon: Gamepad2,
      text: 'Jogos de história que me marcaram',
      color: 'tech-cyan',
    },
  ]

  return (
    <SectionAnimation>
      <div className="mx-auto px-6 pt-24 pb-12 md:pt-32 md:pb-20 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left side - Main content */}
          <div className="animate-slide-in-left space-y-8 text-center lg:text-left">
            {/* Avatar */}
            <div className="flex justify-center lg:justify-start">
              <div className="neon-glow animate-pulse-glow h-45 w-45 overflow-hidden rounded-full">
                <img
                  src={Avatar2D}
                  alt="Jackson Silva"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Name and title */}
            <div className="space-y-4">
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="gradient-text">JACKSON SILVA</span>
              </h1>

              <div className="space-y-2">
                <p className="text-muted-foreground text-lg font-medium sm:text-xl lg:text-2xl">
                  Desenvolvedor Web e Desenvolvedor Front-End
                </p>
                <p className="text-tech-cyan flex items-center justify-center gap-2 text-base lg:justify-start lg:text-lg">
                  <span className="bg-tech-green h-2 w-2 animate-pulse rounded-full"></span>
                  Atualmente trabalhando na XP Inc.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Button
                size="lg"
                className="neon-glow from-tech-blue to-tech-purple hover:from-tech-purple hover:to-tech-green bg-gradient-to-r font-semibold text-white"
              >
                <Mail className="mr-2 h-5 w-5" />
                Enviar mensagem
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="hover-glow border-tech-cyan text-tech-cyan hover:bg-tech-cyan/10"
              >
                <Download className="mr-2 h-5 w-5" />
                Baixar CV
              </Button>
            </div>
          </div>

          {/* Right side - Interactive highlights */}
          <div className="animate-slide-in-right space-y-6">
            <h3 className="gradient-text mb-8 text-center text-2xl font-bold">
              Destaques Pessoais
            </h3>
            <div className="grid gap-4">
              {highlights.map((highlight, index) => (
                <Card
                  key={index}
                  className={`glass-card hover-scale group animate-fade-in-up cursor-pointer p-6`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`rounded-xl p-3 bg-${highlight.color}/10 text-${highlight.color} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <highlight.icon className="h-6 w-6" />
                    </div>
                    <p className="text-foreground group-hover:text-tech-blue font-medium transition-colors duration-300">
                      {highlight.text}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionAnimation>
  )
}
