import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle, Award, RotateCcw } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const QuizInteractivo = () => {
  const questions: Question[] = [
    {
      id: 1,
      question: "¿Cuál es la primera etapa del ciclo de hidrocarburos?",
      options: ["Producción", "Exploración", "Refinación", "Transporte"],
      correctAnswer: 1,
      explanation:
        "La exploración es la primera etapa, donde se identifican las zonas geológicas con potencial de hidrocarburos mediante estudios sísmicos y análisis geológicos.",
    },
    {
      id: 2,
      question:
        "¿Qué proceso separa el petróleo crudo en diferentes fracciones?",
      options: [
        "Cracking catalítico",
        "Destilación fraccionada",
        "Hidrodesulfuración",
        "Reformación",
      ],
      correctAnswer: 1,
      explanation:
        "La destilación fraccionada es el proceso que separa el petróleo crudo en diferentes fracciones según sus puntos de ebullición, como gasolina, diésel y otros productos.",
    },
    {
      id: 3,
      question:
        "¿Cuál es uno de los principales aportes del sector petrolero a Colombia?",
      options: [
        "Solo generación de empleo",
        "Regalías e inversión social",
        "Importación de tecnología",
        "Construcción de carreteras",
      ],
      correctAnswer: 1,
      explanation:
        "El sector petrolero contribuye significativamente a la economía colombiana a través de regalías que financian proyectos de desarrollo social, infraestructura y educación en las regiones productoras.",
    },
    {
      id: 4,
      question:
        "¿Qué tecnología ayuda a reducir el impacto ambiental en la extracción?",
      options: [
        "Perforación tradicional",
        "Tecnología de perforación direccional",
        "Extracción superficial",
        "Minería a cielo abierto",
      ],
      correctAnswer: 1,
      explanation:
        "La tecnología de perforación direccional permite acceder a reservas de hidrocarburos desde una sola plataforma, reduciendo la huella ambiental y el impacto en los ecosistemas.",
    },
    {
      id: 5,
      question: "¿Qué mide el indicador API en el petróleo?",
      options: ["Temperatura", "Densidad", "Viscosidad", "Punto de ebullición"],
      correctAnswer: 1,
      explanation:
        "El grado API (American Petroleum Institute) mide la densidad del petróleo. Un mayor grado API indica un petróleo más ligero y generalmente de mayor valor comercial.",
    },
    {
      id: 6,
      question: "¿Qué es la descarbonización en el sector petrolero?",
      options: [
        "Eliminar el carbono del petróleo",
        "Reducir emisiones de CO₂",
        "Cambiar el tipo de crudo",
        "Aumentar la producción",
      ],
      correctAnswer: 1,
      explanation:
        "La descarbonización se refiere a las estrategias para reducir las emisiones de dióxido de carbono (CO₂) en las operaciones petroleras, incluyendo eficiencia energética, captura de carbono y uso de energías renovables.",
    },
    {
      id: 7,
      question: "¿Cuál es el propósito principal de la hidrodesulfuración?",
      options: [
        "Aumentar la densidad",
        "Eliminar azufre",
        "Mejorar el color",
        "Reducir costos",
      ],
      correctAnswer: 1,
      explanation:
        "La hidrodesulfuración es un proceso que elimina el azufre del petróleo y sus derivados para cumplir con estándares ambientales y reducir las emisiones de óxidos de azufre que causan lluvia ácida.",
    },
    {
      id: 8,
      question: "¿Qué significa RLS en el contexto petrolero?",
      options: [
        "Reservas Líquidas Seguras",
        "Responsabilidad Social",
        "Sistemas de Seguridad",
        "Producción Limitada",
      ],
      correctAnswer: 1,
      explanation:
        "RLS se refiere a Row Level Security, pero en contexto petrolero, la responsabilidad social es fundamental: las empresas implementan programas de inversión social para el desarrollo de las comunidades donde operan.",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(
    new Array(questions.length).fill(false)
  );

  const handleAnswerSelect = (answerIndex: number) => {
    if (!showResult) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    setShowResult(true);
    const newAnsweredQuestions = [...answeredQuestions];
    newAnsweredQuestions[currentQuestion] = true;
    setAnsweredQuestions(newAnsweredQuestions);

    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
    setAnsweredQuestions(new Array(questions.length).fill(false));
  };

  const progressPercentage =
    ((currentQuestion + (showResult ? 1 : 0)) / questions.length) * 100;
  const finalScore = (score / questions.length) * 100;

  if (quizCompleted) {
    return (
      <section id="quiz" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="p-8 border-2 border-primary bg-gradient-to-br from-primary/5 to-background">
              <div className="text-center space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <Award className="w-24 h-24 mx-auto text-primary" />
                </motion.div>

                <div>
                  <h2 className="text-4xl font-bold mb-4 text-foreground">
                    ¡Quiz Completado!
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Tu puntuación final
                  </p>
                </div>

                <div className="text-6xl font-bold text-primary">
                  {finalScore.toFixed(0)}%
                </div>

                <div className="text-lg text-muted-foreground">
                  Respondiste correctamente {score} de {questions.length}{" "}
                  preguntas
                </div>

                <div className="pt-6">
                  {finalScore >= 80 ? (
                    <div className="bg-primary/10 p-4 rounded-lg mb-6">
                      <p className="text-foreground font-semibold">
                        ¡Excelente trabajo! 🎉
                      </p>
                      <p className="text-muted-foreground text-sm mt-2">
                        Demuestras un gran conocimiento sobre el sector
                        petrolero y su impacto en Colombia.
                      </p>
                    </div>
                  ) : finalScore >= 60 ? (
                    <div className="bg-blue-500/10 p-4 rounded-lg mb-6">
                      <p className="text-foreground font-semibold">
                        ¡Buen trabajo! 👍
                      </p>
                      <p className="text-muted-foreground text-sm mt-2">
                        Tienes un buen entendimiento. Revisa los temas para
                        mejorar aún más.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-yellow-500/10 p-4 rounded-lg mb-6">
                      <p className="text-foreground font-semibold">
                        Sigue aprendiendo 📚
                      </p>
                      <p className="text-muted-foreground text-sm mt-2">
                        Explora más contenido de la plataforma para profundizar
                        tus conocimientos.
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={handleRestart}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reintentar Quiz
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  const currentQ = questions[currentQuestion];
  const isCorrect = selectedAnswer === currentQ.correctAnswer;

  return (
    <section id="quiz" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Quiz Interactivo
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Evalúa tus conocimientos sobre el ciclo del petróleo y el sector
            energético
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <Card className="p-6 border-2 border-border mb-6">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-muted-foreground">
                  Pregunta {currentQuestion + 1} de {questions.length}
                </span>
                <span className="text-sm font-semibold text-primary">
                  Puntuación: {score}/{currentQuestion + (showResult ? 1 : 0)}
                </span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>

            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-foreground">
                {currentQ.question}
              </h3>

              <RadioGroup
                value={selectedAnswer?.toString()}
                onValueChange={(value) => handleAnswerSelect(parseInt(value))}
                disabled={showResult}
              >
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrectOption = index === currentQ.correctAnswer;
                    const showCorrect = showResult && isCorrectOption;
                    const showIncorrect =
                      showResult && isSelected && !isCorrect;

                    return (
                      <div
                        key={index}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                          showCorrect
                            ? "border-primary bg-primary/10"
                            : showIncorrect
                            ? "border-destructive bg-destructive/10"
                            : isSelected
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <RadioGroupItem
                          value={index.toString()}
                          id={`option-${index}`}
                        />
                        <Label
                          htmlFor={`option-${index}`}
                          className="flex-1 cursor-pointer text-foreground"
                        >
                          {option}
                        </Label>
                        {showCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        )}
                        {showIncorrect && (
                          <XCircle className="w-5 h-5 text-destructive" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </RadioGroup>

              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card
                    className={`p-4 ${
                      isCorrect
                        ? "bg-primary/10 border-primary"
                        : "bg-destructive/10 border-destructive"
                    } border-2`}
                  >
                    <p className="text-sm text-foreground mb-2 font-semibold">
                      {isCorrect ? "¡Correcto! ✓" : "Incorrecto ✗"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {currentQ.explanation}
                    </p>
                  </Card>
                </motion.div>
              )}

              <div className="flex justify-end gap-4">
                {!showResult ? (
                  <Button
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Enviar Respuesta
                  </Button>
                ) : (
                  <Button
                    onClick={handleNextQuestion}
                    className="bg-primary hover:bg-primary/90"
                  >
                    {currentQuestion < questions.length - 1
                      ? "Siguiente Pregunta"
                      : "Ver Resultados"}
                  </Button>
                )}
              </div>
            </motion.div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default QuizInteractivo;
