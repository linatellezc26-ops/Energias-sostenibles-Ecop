import { useState } from "react";
import { motion, Reorder } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, CheckCircle2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Stage {
  id: string;
  title: string;
  description: string;
  order: number;
}

const RompecabezasRefineria = () => {
  const correctStages: Stage[] = [
    {
      id: "1",
      title: "1. Destilación Atmosférica",
      description:
        "Separación del crudo en fracciones según punto de ebullición",
      order: 1,
    },
    {
      id: "2",
      title: "2. Destilación al Vacío",
      description: "Procesamiento de residuos pesados a baja presión",
      order: 2,
    },
    {
      id: "3",
      title: "3. Cracking Catalítico",
      description: "Ruptura de moléculas pesadas en productos más ligeros",
      order: 3,
    },
    {
      id: "4",
      title: "4. Hidrodesulfuración",
      description: "Eliminación de azufre para cumplir estándares ambientales",
      order: 4,
    },
    {
      id: "5",
      title: "5. Reformación Catalítica",
      description: "Mejora del octanaje de la gasolina",
      order: 5,
    },
    {
      id: "6",
      title: "6. Mezcla y Almacenamiento",
      description:
        "Combinación de productos para obtener especificaciones finales",
      order: 6,
    },
  ];

  const [stages, setStages] = useState<Stage[]>(
    [...correctStages].sort(() => Math.random() - 0.5)
  );
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const checkOrder = () => {
    const isOrderCorrect = stages.every(
      (stage, index) => stage.order === index + 1
    );

    if (isOrderCorrect) {
      setIsCorrect(true);
      toast({
        title: "¡Excelente trabajo!",
        description:
          "Has ordenado correctamente todas las etapas del proceso de refinación.",
      });
    } else {
      toast({
        title: "Orden incorrecto",
        description:
          "Revisa el orden de las etapas. Puedes activar las pistas si necesitas ayuda.",
        variant: "destructive",
      });
    }
  };

  const resetPuzzle = () => {
    setStages([...correctStages].sort(() => Math.random() - 0.5));
    setIsCorrect(false);
    setShowHint(false);
  };

  return (
    <section id="rompecabezas" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Rompecabezas de Refinería
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ordena las etapas del proceso de refinación para comprender la
            transformación del crudo
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="lg:col-span-2">
            <Card className="p-6 border-2 border-border">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    Etapas del Proceso
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowHint(!showHint)}
                    >
                      {showHint ? "Ocultar" : "Mostrar"} Pistas
                    </Button>
                    <Button variant="outline" size="sm" onClick={resetPuzzle}>
                      Reiniciar
                    </Button>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Arrastra las tarjetas para ordenar las etapas correctamente
                </p>
              </div>

              <Reorder.Group
                axis="y"
                values={stages}
                onReorder={setStages}
                className="space-y-3"
              >
                {stages.map((stage, index) => (
                  <Reorder.Item key={stage.id} value={stage}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card
                        className={`p-4 cursor-move border-2 transition-all ${
                          isCorrect && stage.order === index + 1
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <GripVertical className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-1" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-bold text-foreground">
                                {showHint
                                  ? stage.title
                                  : stage.title.replace(/^\d+\.\s/, "")}
                              </h4>
                              {isCorrect && stage.order === index + 1 && (
                                <CheckCircle2 className="w-5 h-5 text-primary" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {stage.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  </Reorder.Item>
                ))}
              </Reorder.Group>

              <div className="mt-6 flex justify-center">
                <Button
                  onClick={checkOrder}
                  disabled={isCorrect}
                  className="bg-primary hover:bg-primary/90"
                >
                  {isCorrect ? "¡Completado!" : "Verificar Orden"}
                </Button>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-6 bg-card border-2 border-border">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Información
              </h3>
              <div className="space-y-4 text-muted-foreground text-sm">
                <p>
                  El proceso de refinación transforma el petróleo crudo en
                  productos útiles como gasolina, diésel, jet fuel y otros
                  derivados.
                </p>
                <p>
                  Cada etapa es crucial y debe realizarse en un orden específico
                  para maximizar la eficiencia y la calidad de los productos
                  finales.
                </p>
              </div>
            </Card>

            <Card className="p-6 bg-card border-2 border-border">
              <h3 className="text-xl font-bold mb-4 text-foreground">
                Productos Finales
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <div>
                    <span className="font-semibold text-foreground">
                      Gasolina:
                    </span>{" "}
                    Combustible para vehículos ligeros
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <div>
                    <span className="font-semibold text-foreground">
                      Diésel:
                    </span>{" "}
                    Combustible para vehículos pesados
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <div>
                    <span className="font-semibold text-foreground">
                      Jet Fuel:
                    </span>{" "}
                    Combustible para aviación
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <div>
                    <span className="font-semibold text-foreground">
                      Asfalto:
                    </span>{" "}
                    Material para construcción de carreteras
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <div>
                    <span className="font-semibold text-foreground">
                      Petroquímicos:
                    </span>{" "}
                    Materia prima para plásticos
                  </div>
                </li>
              </ul>
            </Card>

            {isCorrect && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="p-6 bg-primary/10 border-2 border-primary">
                  <h3 className="text-xl font-bold mb-2 text-foreground">
                    ¡Perfecto! 🎉
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Has comprendido el flujo completo del proceso de refinación.
                    Estas etapas son fundamentales para convertir el crudo en
                    los productos que utilizamos a diario.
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

export default RompecabezasRefineria;
