import Category from "@/components/ui/categoryCard"

const categories = [
  {
    id: "vestido",
    title: "Quem usou o vestido?",
    description: "Identifique qual miss usou cada look icônico",
    href: "/game/vestido",
    image: "https://pbs.twimg.com/media/FmWodI0XEAArPt-.png"
  },
  {
    id: "pe",
    title: "De quem é a silhueta?",
    description: "Reconheça as misses pela silhueta",
    href: "/game/silhueta",
    image: "/images/paulina_silhueta.jpg"
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-purple-950 text-white flex flex-col items-center justify-center px-4 py-10">

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif mb-4 text-center">
        Miss QUIZ
      </h1>

      <p className="text-base sm:text-lg text-purple-200 mb-10 sm:mb-14 text-center max-w-xl">
        Teste seu conhecimento sobre os maiores concursos de beleza do mundo
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 w-full max-w-6xl">
        <Category categories={categories} />
      </div>

      {/* --- Footer de Créditos --- */}
      <footer className="mt-6 pb-6 text-center animate-in fade-in duration-1000">
        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto mb-2" />
        
        <p className="text-purple-300/70 text-xs md:text-sm tracking-widest uppercase mb-2">
          Projeto Idealizado por
        </p>
        
        <h3 className="text-white font-serif text-xl md:text-2xl mb-4">
          André Felipe de Santana Conceição
        </h3>

        <a 
          href="https://www.instagram.com/ahoba_andrefelipe/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-purple-100 text-sm transition-all hover:scale-105 active:scale-95 shadow-lg"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="18" 
            height="18" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
          </svg>
          <span>Acompanhe no Instagram</span>
        </a>
      </footer>

    </main>
  )
}