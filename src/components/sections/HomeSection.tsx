import { BookOpen, Coffee, Download, Gamepad2, Mail, Music } from 'lucide-react'

import Avatar2D from '@/assets/avatar2d.svg'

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
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Bloco de saudação e título */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="border-tech-blue/30 animate-float absolute top-20 left-10 h-20 w-20 rotate-45 border-2"></div>
        <div
          className="border-tech-purple/30 animate-float absolute top-40 right-20 h-16 w-16 rotate-12 border-2"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="border-tech-green/30 animate-float absolute bottom-32 left-20 h-12 w-12 rotate-45 border-2"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="border-tech-cyan/30 animate-float absolute right-32 bottom-20 h-24 w-24 rotate-12 border-2"
          style={{ animationDelay: '0.5s' }}
        ></div>
      </div>

      <div className="relative z-10 mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left side - Main content */}
          <div className="animate-slide-in-left space-y-8 text-center lg:text-left">
            {/* Avatar */}
            <div className="flex justify-center lg:justify-start">
              <div className="neon-glow animate-pulse-glow h-32 w-32 overflow-hidden rounded-full">
                <img
                  src={Avatar2D}
                  alt="Jackson Silva"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Name and title */}
            <div className="space-y-4">
              <h1 className="text-5xl font-bold tracking-tight lg:text-7xl">
                <span className="gradient-text">JACKSON</span>
                <br />
                <span className="gradient-text-secondary">SILVA</span>
              </h1>

              <div className="space-y-2">
                <p className="text-muted-foreground text-xl font-medium lg:text-2xl">
                  Desenvolvedor Web e Desenvolvedor Front-End
                </p>
                <p className="text-tech-cyan flex items-center justify-center gap-2 text-lg lg:justify-start">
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

      {/* <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
        <TitleContainer iconName="Hand" text="Saudações!" />
        <div>
          <h1 className="m-4 text-3xl sm:text-4xl">JACKSON SILVA</h1>
          <div className="text-accent text-2xl sm:text-3xl">
            <p>Desenvolvedor Web</p>
            <p className="text-foreground">e</p>
            <p>Desenvolvedor Front-End</p>
          </div>
        </div>
      </div> */}

      {/* <div className="flex w-full flex-col items-center gap-4">
        <img
          // className="w-48 sm:w-64 md:w-[20rem] lg:w-[25rem]"
          className="w-96"
          src={Avatar2D}
          alt="Avatar estilizado de Jackson Silva"
        />
        <aside
          className="bg-tertiary font-fira mt-[-1rem] flex items-center gap-2 rounded-md p-2 text-center text-sm font-medium sm:text-base"
          aria-label="Status profissional atual"
        >
          <div className="bg-accent h-6 w-6 rounded-full" aria-hidden="true" />
          <div>
            <p>Atualmente trabalhando na</p>
            <p className="text-accent">Prefeitura de Santo André</p>
          </div>
        </aside>
      </div> */}

      {/* <div className="bg-tertiary flex w-full max-w-md flex-col gap-10 rounded-2xl px-4 py-8 sm:max-w-lg sm:px-6 sm:py-10 md:max-w-md lg:max-w-lg xl:max-w-xl">
         <ul className="flex flex-col gap-4">
          {destaqueLista.map(({ num, text }) => (
            <li key={text} className="flex items-center gap-4 font-medium">
              <span className="font-ibm text-accent text-3xl sm:text-4xl">
                {num}
              </span>
              <p className="font-fira text-left text-sm sm:text-base">{text}</p>
            </li>
          ))}
        </ul> 
      </div> */}
    </section>
  )
}
