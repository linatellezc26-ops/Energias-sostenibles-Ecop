import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, MapPin } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ZoneData {
  id: number;
  x: number;
  y: number;
  isCorrect: boolean;
  name: string;
  description: string;
}

const SimuladorExploracion = () => {
  const [selectedZones, setSelectedZones] = useState<number[]>([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);

  const zones: ZoneData[] = [
    {
      id: 1,
      x: 20,
      y: 30,
      isCorrect: true,
      name: "Cuenca del Valle Medio del Magdalena",
      description:
        "Zona con formaciones geológicas del Cretácico, alta probabilidad de hidrocarburos",
    },
    {
      id: 2,
      x: 45,
      y: 25,
      isCorrect: false,
      name: "Zona Volcánica Activa",
      description: "Actividad volcánica reciente, no apta para exploración",
    },
    {
      id: 3,
      x: 70,
      y: 40,
      isCorrect: true,
      name: "Cuenca de los Llanos Orientales",
      description:
        "Rocas sedimentarias del Paleógeno, excelente potencial petrolero",
    },
    {
      id: 4,
      x: 30,
      y: 60,
      isCorrect: false,
      name: "Zona de Falla Activa",
      description: "Actividad tectónica reciente, riesgo geológico alto",
    },
    {
      id: 5,
      x: 60,
      y: 70,
      isCorrect: true,
      name: "Cuenca del Putumayo",
      description:
        "Estructuras anticlinales favorables, presencia de trampas geológicas",
    },
    {
      id: 6,
      x: 50,
      y: 50,
      isCorrect: false,
      name: "Zona Protegida Ambiental",
      description: "Área de conservación, exploración no permitida",
    },
  ];

  const handleZoneClick = (zone: ZoneData) => {
    if (!gameStarted || gameCompleted) return;

    if (selectedZones.includes(zone.id)) {
      setSelectedZones(selectedZones.filter((id) => id !== zone.id));
    } else {
      setSelectedZones([...selectedZones, zone.id]);
    }
  };

  const handleSubmit = () => {
    const correctZones = zones.filter((z) => z.isCorrect).map((z) => z.id);
    const selectedCorrect = selectedZones.filter((id) =>
      correctZones.includes(id)
    );
    const selectedIncorrect = selectedZones.filter(
      (id) => !correctZones.includes(id)
    );

    if (
      selectedCorrect.length === correctZones.length &&
      selectedIncorrect.length === 0
    ) {
      setGameCompleted(true);
      toast({
        title: "¡Excelente trabajo!",
        description:
          "Has identificado correctamente todas las zonas potenciales para exploración.",
      });
    } else {
      toast({
        title: "Intenta de nuevo",
        description: `Identificaste ${selectedCorrect.length}/${correctZones.length} zonas correctas. Revisa los criterios geológicos.`,
        variant: "destructive",
      });
    }
  };

  const handleReset = () => {
    setSelectedZones([]);
    setGameCompleted(false);
    setGameStarted(false);
  };

  return (
    <section id="simulador" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Simulador de Exploración
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Aprende a identificar zonas geológicas con potencial para la
            exploración de hidrocarburos
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="lg:col-span-2">
            <Card className="p-6 border-2 border-border">
              <div className="relative w-full h-[500px] bg-gradient-to-b from-blue-100 to-green-100 rounded-lg overflow-hidden border-2 border-border">
                {/* Mapa de Colombia estilizado */}
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M 20 10 Q 30 15 40 20 L 60 25 Q 70 30 75 40 L 80 60 Q 75 75 60 80 L 40 85 Q 25 80 20 70 L 15 50 Q 15 30 20 10 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                {/* Zonas interactivas */}
                {zones.map((zone) => {
                  const isSelected = selectedZones.includes(zone.id);
                  const showResult = gameCompleted;

                  return (
                    <motion.div
                      key={zone.id}
                      className={`absolute cursor-pointer transition-all ${
                        !gameStarted ? "pointer-events-none" : ""
                      }`}
                      style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                      whileHover={{ scale: 1.2 }}
                      onClick={() => handleZoneClick(zone)}
                    >
                      <div className="relative">
                        <MapPin
                          className={`w-8 h-8 ${
                            showResult
                              ? zone.isCorrect && isSelected
                                ? "text-primary"
                                : !zone.isCorrect && isSelected
                                ? "text-destructive"
                                : "text-muted-foreground"
                              : isSelected
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                          fill={isSelected ? "currentColor" : "none"}
                        />
                        {showResult && isSelected && (
                          <div className="absolute -top-2 -right-2">
                            {zone.isCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                            ) : (
                              <XCircle className="w-4 h-4 text-destructive" />
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 flex gap-4 justify-center">
                {!gameStarted ? (
                  <Button
                    onClick={() => setGameStarted(true)}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Iniciar Exploración
                  </Button>
                ) : gameCompleted ? (
                  <Button onClick={handleReset} variant="outline">
                    Reiniciar Simulador
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={selectedZones.length === 0}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Verificar Selección
                  </Button>
                )}
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-6 bg-card border-2 border-border">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Instrucciones
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold">1.</span>
                  <p>Haz clic en "Iniciar Exploración" para comenzar</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold">2.</span>
                  <p>
                    Selecciona las zonas que consideres aptas para exploración
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold">3.</span>
                  <p>Considera factores geológicos, ambientales y técnicos</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold">4.</span>
                  <p>Verifica tu selección y aprende de los resultados</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-2 border-border">
              <h3 className="text-xl font-bold mb-4 text-foreground">
                Criterios Clave
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Presencia de rocas sedimentarias</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Estructuras geológicas favorables (anticlinales)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Ausencia de actividad volcánica reciente</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span>Evitar zonas de protección ambiental</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span>Evitar fallas geológicas activas</span>
                </li>
              </ul>
            </Card>

            {gameCompleted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="p-6 bg-primary/10 border-2 border-primary">
                  <h3 className="text-xl font-bold mb-2 text-foreground">
                    ¡Felicitaciones! 🎉
                  </h3>
                  <p className="text-muted-foreground">
                    Has completado exitosamente el simulador de exploración.
                    Ahora comprendes los factores clave para identificar zonas
                    con potencial petrolero.
                  </p>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimuladorExploracion;
