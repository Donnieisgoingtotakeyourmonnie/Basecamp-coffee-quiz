"use client";

import { useState } from "react";

const questions = [
  {
    question: "Hoe ziet jouw ideale ochtend eruit?",
    options: [
      { emoji: "🏃", text: "Vroeg op, sporten of wandelen", personality: "night_owl" },
      { emoji: "☕", text: "Rustig wakker worden met een kopje koffie", personality: "zen_minimalist" },
      { emoji: "🌿", text: "Gezond ontbijt, smoothie, even mediteren", personality: "health_nut" },
      { emoji: "🍩", text: "Uitslapen en iets lekkers eten", personality: "sweet_enthusiast" },
    ],
  },
  {
    question: "Hoe ziet jouw ideale weekend eruit?",
    options: [
      { emoji: "📚", text: "Thuis lezen, series kijken, niemand zien", personality: "zen_minimalist" },
      { emoji: "🏋️", text: "Sporten, buiten zijn, actief bezig", personality: "health_nut" },
      { emoji: "🎉", text: "Vrienden, uitgaan, feestje", personality: "sweet_enthusiast" },
      { emoji: "🌙", text: "Tot laat opblijven, 's nachts het meest productief", personality: "night_owl" },
    ],
  },
  {
    question: "Wat staat er in jouw koelkast?",
    options: [
      { emoji: "🥬", text: "Groenten, proteïne, meal prep", personality: "health_nut" },
      { emoji: "🍫", text: "Chocolade, snoep, iets lekkers", personality: "sweet_enthusiast" },
      { emoji: "🍕", text: "Restjes van gisternacht", personality: "night_owl" },
      { emoji: "🍚", text: "Weinig — ik eet simpel en bewust", personality: "zen_minimalist" },
    ],
  },
  {
    question: "Hoe werk jij het liefst?",
    options: [
      { emoji: "🌙", text: "'s Nachts, als het stil is", personality: "night_owl" },
      { emoji: "🎧", text: "Met muziek, energie, koffie erbij", personality: "sweet_enthusiast" },
      { emoji: "🧘", text: "Rustig, geen afleiding, gefocust", personality: "zen_minimalist" },
      { emoji: "📋", text: "Gestructureerd, to-do lijstje, gezonde pauzes", personality: "health_nut" },
    ],
  },
  {
    question: "Wat beschrijft jou het best?",
    options: [
      { emoji: "🌿", text: "Ik let op wat ik eet en drink", personality: "health_nut" },
      { emoji: "🍬", text: "Ik verdien mezelf een traktatie", personality: "sweet_enthusiast" },
      { emoji: "🌑", text: "Ik leef op mijn eigen ritme", personality: "night_owl" },
      { emoji: "🧘", text: "Ik hou van eenvoud en rust", personality: "zen_minimalist" },
    ],
  },
];

const results: Record<string, { name: string; emoji: string; coffee: string; tagline: string; description: string; color: string }> = {
  sweet_enthusiast: {
    name: "Sweet Enthusiast",
    emoji: "🍬",
    coffee: "Caramel Latte",
    tagline: "Het leven is te kort voor bitter",
    description: "Jij weet hoe je van het leven geniet. Je kiest voor warmte, comfort en een vleugje zoet. Jouw perfecte koffie is er één om van te genieten, niet zomaar te drinken.",
    color: "#e8956c",
  },
  health_nut: {
    name: "Health Nut",
    emoji: "🌿",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in elke slok",
    description: "Jij maakt bewuste keuzes — in je voeding, je routine en je koffie. Clean, krachtig en vol smaak. Precies zoals jij.",
    color: "#7a9e7e",
  },
  night_owl: {
    name: "Night Owl",
    emoji: "🦉",
    coffee: "Red Eye",
    tagline: "Slapen is optioneel",
    description: "Terwijl anderen slapen, ben jij in je element. Je hebt koffie nodig die bijhoudt. Onze Red Eye — koffie mét een espresso shot — is jouw perfecte partner.",
    color: "#5c4a8a",
  },
  zen_minimalist: {
    name: "Zen Minimalist",
    emoji: "🧘",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simpel. Puur. Perfect.",
    description: "Jij houdt van kwaliteit boven kwantiteit. Geen franjes, geen tierelantijnen. Gewoon uitzonderlijk goede koffie, puur en eerlijk. Precies goed.",
    color: "#8b6f47",
  },
};

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [started, setStarted] = useState(false);

  const handleAnswer = (personality: string, index: number) => {
    setSelectedOption(index);
    setTimeout(() => {
      const newAnswers = [...answers, personality];
      if (currentQuestion < questions.length - 1) {
        setAnswers(newAnswers);
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setAnswers(newAnswers);
        setShowResult(true);
      }
    }, 400);
  };

  const getResult = () => {
    const counts: Record<string, number> = {};
    answers.forEach((a) => { counts[a] = (counts[a] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  };

  const restart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedOption(null);
    setShowResult(false);
    setStarted(false);
  };

  // Start screen
  if (!started) {
    return (
      <main style={{ background: "linear-gradient(160deg, #f5ebe0 0%, #e8d5b7 100%)" }} className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-[#fffdf9] rounded-3xl p-10 max-w-md w-full shadow-lg text-center">
          <div className="text-6xl mb-4">☕</div>
          <p className="text-[#c8956c] font-semibold text-sm tracking-widest uppercase mb-2">Basecamp Coffee</p>
          <h1 className="font-serif text-3xl font-bold text-[#3d2b1f] mb-4 leading-tight">
            Wat is jouw koffie-persoonlijkheid?
          </h1>
          <p className="text-[#8b6f47] mb-8 leading-relaxed">
            Beantwoord 5 korte vragen en ontdek welke koffie écht bij jou past.
          </p>
          <button
            onClick={() => setStarted(true)}
            className="w-full py-4 rounded-2xl font-semibold text-white transition-all hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #c8956c, #e8b89a)" }}
          >
            Start de quiz →
          </button>
        </div>
      </main>
    );
  }

  // Result screen
  if (showResult) {
    const resultKey = getResult();
    const result = results[resultKey];
    return (
      <main style={{ background: "linear-gradient(160deg, #f5ebe0 0%, #e8d5b7 100%)" }} className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-[#fffdf9] rounded-3xl p-10 max-w-md w-full shadow-lg text-center">
          <div className="text-6xl mb-4">{result.emoji}</div>
          <p className="text-[#c8956c] font-semibold text-sm tracking-widest uppercase mb-2">Jouw resultaat</p>
          <h1 className="font-serif text-3xl font-bold text-[#3d2b1f] mb-2">
            {result.name}
          </h1>
          <p className="text-[#8b6f47] italic mb-6">"{result.tagline}"</p>
          <div className="rounded-2xl p-6 mb-6" style={{ background: `${result.color}15`, border: `1.5px solid ${result.color}40` }}>
            <p className="text-sm text-[#8b6f47] mb-3">Jouw perfecte koffie</p>
            <p className="font-serif text-2xl font-bold text-[#3d2b1f]">☕ {result.coffee}</p>
          </div>
          <p className="text-[#6b4c3b] leading-relaxed mb-8 text-sm">
            {result.description}
          </p>
          <button
            onClick={restart}
            className="w-full py-4 rounded-2xl font-semibold text-[#8b6f47] border-2 border-[#e8d5b7] transition-all hover:border-[#c8956c] hover:text-[#c8956c]"
          >
            Doe de quiz opnieuw
          </button>
        </div>
      </main>
    );
  }

  // Quiz screen
  const q = questions[currentQuestion];
  return (
    <main style={{ background: "linear-gradient(160deg, #f5ebe0 0%, #e8d5b7 100%)" }} className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-[#fffdf9] rounded-3xl p-8 max-w-md w-full shadow-lg">
        {/* Progress */}
        <div className="flex justify-between items-center mb-2">
          <p className="text-[#b08060] text-xs font-medium tracking-widest uppercase">
            Vraag {currentQuestion + 1} van {questions.length}
          </p>
          <p className="text-[#b08060] text-xs">{Math.round(((currentQuestion) / questions.length) * 100)}%</p>
        </div>
        <div className="h-1 bg-[#f0e6d8] rounded-full mb-8">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${(currentQuestion / questions.length) * 100}%`, background: "linear-gradient(90deg, #c8956c, #e8b89a)" }}
          />
        </div>

        {/* Question */}
        <h2 className="font-serif text-xl font-semibold text-[#3d2b1f] mb-6 leading-relaxed">
          {q.question}
        </h2>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {q.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option.personality, index)}
              className="flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 hover:border-[#c8956c] hover:bg-[#fff8f4] active:scale-98"
              style={{
                borderColor: selectedOption === index ? "#c8956c" : "#e8d8c8",
                background: selectedOption === index ? "#fff3ec" : "white",
              }}
            >
              <span className="text-2xl">{option.emoji}</span>
              <span className="text-[#6b4c3b] font-medium text-sm leading-snug">{option.text}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
