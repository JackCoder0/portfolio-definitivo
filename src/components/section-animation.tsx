interface SectionAnimationProps {
  children: React.ReactNode
}

export function SectionAnimation({ children }: SectionAnimationProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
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

      {children}
    </div>
  )
}
