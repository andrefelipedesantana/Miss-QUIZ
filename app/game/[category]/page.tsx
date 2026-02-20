"use client"

import { useParams } from "next/navigation"
import { useEffect, useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { silhuetaQuestions } from "@/data/silhueta"
import { vestidoQuestions } from "@/data/vestido"
import { respostaQuestions } from "@/data/respostas"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const dataMap = {
  vestido: vestidoQuestions,
  silhueta: silhuetaQuestions,
  respostas: respostaQuestions,
}

export default function GameScreen() {
  const params = useParams()
  const category = params.category as string

  // Memoriza as questões base para evitar re-renderizações infinitas
  const questions = useMemo(() => dataMap[category as keyof typeof dataMap] || [], [category])

  // --- Estados ---
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [isGameOver, setIsGameOver] = useState(false)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof questions>([])
  const [isMounted, setIsMounted] = useState(false)

  // --- Lógica de Embaralhar ---
  function shuffleArray(array: typeof questions) {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
  }

  // Previne erro de hidratação: só embaralha após o componente montar no cliente
  useEffect(() => {
    setShuffledQuestions(shuffleArray(questions))
    setIsMounted(true)
  }, [questions])

  // Se ainda não montou ou não há questões, evita renderizar conteúdo aleatório
  if (!isMounted || shuffledQuestions.length === 0) {
    return (
      <main className="min-h-screen bg-purple-950 flex items-center justify-center text-white">
        <div className="animate-pulse font-bold">Carregando Desafio...</div>
      </main>
    )
  }

  const currentQuestion = shuffledQuestions[currentIndex]

  // --- Handlers ---
  const resetGame = () => {
    setCurrentIndex(0)
    setScore(0)
    setIsGameOver(false)
    setIsAnswered(false)
    setShuffledQuestions(shuffleArray(questions))
    setSelectedOption(null)
  }

  function handleAnswer(option: string) {
    setSelectedOption(option)
    setIsAnswered(true)

    const isCorrect = option === currentQuestion.answer
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }

    setIsDialogOpen(true)
  }

  function handleNextQuestion() {
    const nextIndex = currentIndex + 1

    // Primeiro: Fecha o modal
    setIsDialogOpen(false)

    // Segundo: Espera a animação de fechar terminar antes de trocar a pergunta
    setTimeout(() => {
      if (nextIndex < shuffledQuestions.length) {
        setCurrentIndex(nextIndex)
        setSelectedOption(null)
        setIsAnswered(false)
      } else {
        setIsGameOver(true)
      }
    }, 300)
  }

  // --- View: Game Over ---
  if (isGameOver) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-purple-950 text-white p-6">
        <div className="w-full max-w-sm text-center space-y-6 animate-in fade-in zoom-in duration-300">
          <h1 className="text-3xl md:text-4xl font-bold text-purple-100">Fim do jogo!</h1>

          <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
            <p className="text-purple-300 text-sm uppercase tracking-widest mb-2">Sua pontuação</p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-6xl font-black text-white">{score}</span>
              <span className="text-xl text-purple-400">/ {shuffledQuestions.length}</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link href="/">
              <button className="w-full bg-purple-600 hover:bg-purple-500 py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 shadow-lg shadow-purple-900/50 mb-4">
                Voltar à página principal
              </button>
            </Link>

            <button
              onClick={resetGame}
              className="w-full bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 border border-white/10"
            >
              Jogar novamente
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[100dvh] bg-gradient-to-b from-purple-900 via-purple-800 to-purple-950 text-white flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md md:max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col">
        {/* Barra de Progresso */}
        <div className="w-full h-2 bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex + 1) / shuffledQuestions.length) * 100}%` }}
          />
        </div>

        {/* Header */}
        <div className="flex justify-between items-center px-6 pt-6 text-[10px] md:text-xs font-bold text-purple-300 tracking-tighter uppercase">
          <span className="bg-white/10 px-3 py-1 rounded-full">
            Pergunta {currentIndex + 1} de {shuffledQuestions.length}
          </span>
          <span className="bg-purple-500/20 text-purple-200 px-3 py-1 rounded-full">
            Score: {score}
          </span>
        </div>

        {/* Container da Imagem */}
        <CardHeader className="px-5 pt-4 pb-2">
          <div className="relative aspect-square sm:aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-inner">
            <Image
              src={currentQuestion.image}
              alt="Pergunta"
              fill
              className="object-contain p-3"
              priority
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </div>
        </CardHeader>

        {/* Botões de Opções */}
        <CardContent className="px-5 pb-6 pt-2">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {currentQuestion.options.map((option) => {
              const isCorrect = option === currentQuestion.answer
              const isSelected = option === selectedOption

              let buttonStyle = "bg-white/10 hover:bg-purple-600 border border-white/10"

              if (isAnswered) {
                if (isCorrect) buttonStyle = "bg-green-600 border-green-400"
                else if (isSelected) buttonStyle = "bg-red-600 border-red-400"
                else buttonStyle = "bg-white/5 opacity-50 border-transparent"
              }

              return (
                <button
                  key={option}
                  disabled={isAnswered}
                  onClick={() => handleAnswer(option)}
                  className={`
                    w-full transition-all duration-300 py-4 px-4 rounded-2xl
                    text-sm md:text-base font-semibold ${buttonStyle}
                    active:scale-95 disabled:cursor-default
                  `}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Feedback Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="
          w-[98vw] max-w-[98vw] 
          sm:max-w-2xl lg:max-w-3xl 
          max-h-[90vh] overflow-y-auto
          bg-purple-950 text-white border-white/10 
          p-3 md:p-6 
          rounded-[2rem]
        ">
          <DialogHeader>
            <DialogTitle className="text-2xl md:text-3xl font-bold text-center">
              {selectedOption === currentQuestion.answer ? "Correto 🎉" : "Incorreto ❌"}
            </DialogTitle>
            <DialogDescription className="text-purple-200 text-center text-base">
              {selectedOption === currentQuestion.answer
                ? "Você mandou muito bem!"
                : `A resposta correta era: ${currentQuestion.answer}`}
            </DialogDescription>
          </DialogHeader>

          {currentQuestion.resultado && (
            <div className="relative min-h-[300px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl mt-2">
              <Image
                src={currentQuestion.resultado}
                alt="Resultado"
                fill
                className="object-contain"
                priority
              />
            </div>
          )}

          <DialogFooter className="mt-4">
            <button
              onClick={handleNextQuestion}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-2xl transition-all text-lg active:scale-95 shadow-lg"
            >
              {currentIndex + 1 < shuffledQuestions.length ? "Próxima pergunta" : "Ver resultado final"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}