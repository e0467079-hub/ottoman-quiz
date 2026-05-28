export default function OttomanQuizWebsite() {
  const questions = [
    {
      question: "Who were the Ottomans, and where did their empire begin?",
      options: [
        "A Greek people who began in Italy",
        "A Turkish people who began in Anatolia (Turkey)",
        "A Persian people who began in India",
        "A Roman people who began in Spain"
      ],
      answer: "A Turkish people who began in Anatolia (Turkey)"
    },
    {
      question: "What factors helped the Ottoman Empire grow quickly?",
      options: [
        "A weak military and farming",
        "A strong navy only",
        "A strong military and control of trade routes",
        "Cold weather and mountains"
      ],
      answer: "A strong military and control of trade routes"
    },
    {
      question: "Which city did the Ottomans conquer in 1453?",
      options: [
        "Rome",
        "Athens",
        "Cairo",
        "Constantinople"
      ],
      answer: "Constantinople"
    },
    {
      question: "How did the Ottoman Empire affect trade?",
      options: [
        "They stopped all trade",
        "They controlled trade routes between Europe and Asia",
        "They only traded in Africa",
        "They traded only with China"
      ],
      answer: "They controlled trade routes between Europe and Asia"
    },
    {
      question: "Who was Suleiman the Magnificent?",
      options: [
        "A famous explorer",
        "A powerful Ottoman ruler who expanded the empire",
        "An artist",
        "A scientist"
      ],
      answer: "A powerful Ottoman ruler who expanded the empire"
    },
    {
      question: "What were some Ottoman achievements?",
      options: [
        "Architecture, art, and strong government",
        "Only farming",
        "Building cars",
        "Space exploration"
      ],
      answer: "Architecture, art, and strong government"
    },
    {
      question: "What religion was important in the Ottoman Empire?",
      options: [
        "Buddhism",
        "Christianity",
        "Islam",
        "Hinduism"
      ],
      answer: "Islam"
    },
    {
      question: "What was the capital of the Ottoman Empire?",
      options: [
        "Baghdad",
        "Constantinople",
        "Damascus",
        "Jerusalem"
      ],
      answer: "Constantinople"
    },
    {
      question: "Why was the Ottoman army feared?",
      options: [
        "It was small",
        "It was well trained and very strong",
        "It used only horses",
        "It avoided battles"
      ],
      answer: "It was well trained and very strong"
    },
    {
      question: "What continent areas did the Ottoman Empire control?",
      options: [
        "Only Europe",
        "Only Asia",
        "Europe, Asia, and Africa",
        "North and South America"
      ],
      answer: "Europe, Asia, and Africa"
    },
    {
      question: "What was one famous Ottoman building?",
      options: [
        "The Eiffel Tower",
        "The Blue Mosque",
        "The Colosseum",
        "Big Ben"
      ],
      answer: "The Blue Mosque"
    },
    {
      question: "How long did the Ottoman Empire last?",
      options: [
        "About 50 years",
        "About 100 years",
        "About 300 years",
        "About 600 years"
      ],
      answer: "About 600 years"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [selected, setSelected] = React.useState(null);
  const [showResult, setShowResult] = React.useState(false);

  const handleAnswer = (option) => {
    if (selected) return;

    setSelected(option);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-50 text-stone-900 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#b45309_1px,_transparent_1px)] bg-[length:24px_24px]" />

      <div className="max-w-4xl mx-auto px-6 py-10 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-block border-4 border-amber-700 rounded-full px-8 py-4 bg-amber-50 shadow-2xl">
            <h1 className="text-5xl font-black tracking-wide text-amber-900">
              Ottoman Empire Quiz
            </h1>
            <p className="mt-3 text-lg italic text-amber-800">
              Inspired by Ottoman Art & Architecture
            </p>
          </div>
        </div>

        {!showResult ? (
          <div className="bg-white/80 backdrop-blur-md border-4 border-amber-700 rounded-[2rem] p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <div className="text-lg font-bold text-amber-900">
                Question {currentQuestion + 1} / {questions.length}
              </div>
              <div className="bg-amber-700 text-white px-4 py-2 rounded-full font-semibold">
                Score: {score}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold leading-snug text-stone-800">
                {questions[currentQuestion].question}
              </h2>
            </div>

            <div className="grid gap-4">
              {questions[currentQuestion].options.map((option, index) => {
                const isCorrect = option === questions[currentQuestion].answer;
                const isSelected = selected === option;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className={`
                      p-5 rounded-2xl text-left text-lg font-medium transition-all duration-300 border-2
                      ${selected
                        ? isCorrect
                          ? 'bg-green-200 border-green-600 scale-[1.02]'
                          : isSelected
                          ? 'bg-red-200 border-red-600'
                          : 'bg-stone-100 border-stone-300 opacity-70'
                        : 'bg-amber-50 hover:bg-amber-100 border-amber-400 hover:scale-[1.02]'}
                    `}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 text-center text-amber-900 italic text-sm">
              Decorative Ottoman-inspired learning experience
            </div>
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-md border-4 border-amber-700 rounded-[2rem] p-10 shadow-2xl text-center">
            <h2 className="text-5xl font-black text-amber-900 mb-6">
              Quiz Complete!
            </h2>

            <div className="text-7xl mb-6">🕌</div>

            <p className="text-3xl font-bold mb-4 text-stone-800">
              Your Score
            </p>

            <div className="text-6xl font-black text-amber-700 mb-8">
              {score} / {questions.length}
            </div>

            <p className="text-xl text-stone-700 mb-8">
              {score >= 10
                ? 'Excellent knowledge of the Ottoman Empire!'
                : score >= 7
                ? 'Great job! You know a lot about Ottoman history.'
                : 'Nice effort! Try again to improve your score.'}
            </p>

            <button
              onClick={restartQuiz}
              className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-4 rounded-full text-xl font-bold transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Restart Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
