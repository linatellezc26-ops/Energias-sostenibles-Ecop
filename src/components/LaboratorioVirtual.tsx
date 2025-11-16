import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Beaker, Flame, Droplets, Gauge, ThermometerSun } from "lucide-react";

const LaboratorioVirtual = () => {
  const [temperature, setTemperature] = useState([50]);
  const [pressure, setPressure] = useState([50]);
  const [experimentRunning, setExperimentRunning] = useState(false);
  const [experimentResults, setExperimentResults] = useState<string | null>(
    null
  );

  const runExperiment = (type: "density" | "viscosity" | "distillation") => {
    setExperimentRunning(true);

    setTimeout(() => {
      let result = "";

      switch (type) {
        case "density": {
          // Agregar llaves {} alrededor del bloque case
          const density = 850 + temperature[0] * 2;
          result = `Densidad medida: ${density.toFixed(2)} kg/m³ a ${
            temperature[0]
          }°C. El petróleo crudo típico tiene una densidad entre 800-950 kg/m³.`;
          break;
        }
        case "viscosity": {
          // Agregar llaves {} alrededor del bloque case
          const viscosity = Math.max(1, 100 - temperature[0]);
          result = `Viscosidad medida: ${viscosity.toFixed(1)} cP a ${
            temperature[0]
          }°C. La viscosidad disminuye con la temperatura, facilitando el transporte.`;
          break;
        }
        case "distillation": {
          // Agregar llaves {} alrededor del bloque case
          const temp = temperature[0];
          let fraction = "";
          if (temp < 30) fraction = "Gas (C1-C4)";
          else if (temp < 50) fraction = "Gasolina ligera (C5-C7)";
          else if (temp < 70) fraction = "Gasolina pesada (C8-C12)";
          else if (temp < 85) fraction = "Queroseno / Jet Fuel (C12-C15)";
          else fraction = "Diésel y residuos (C16+)";
          result = `A ${temp}°C y ${pressure[0]} kPa se obtiene: ${fraction}. Este proceso separa el crudo en fracciones útiles.`;
          break;
        }
        default:
          // Es buena práctica incluir un caso default
          result = "Experimento no reconocido";
          break;
      }

      setExperimentResults(result);
      setExperimentRunning(false);
    }, 2000);
  };

  return (
    <section id="laboratorio" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Laboratorio Virtual
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experimenta con las propiedades fisicoquímicas del petróleo y el gas
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-6 border-2 border-border">
            <Tabs defaultValue="properties" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="properties">Propiedades</TabsTrigger>
                <TabsTrigger value="experiments">Experimentos</TabsTrigger>
                <TabsTrigger value="composition">Composición</TabsTrigger>
              </TabsList>

              <TabsContent value="properties" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6 bg-card">
                    <div className="flex items-center gap-3 mb-4">
                      <Droplets className="w-8 h-8 text-primary" />
                      <h3 className="text-xl font-bold text-foreground">
                        Densidad
                      </h3>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      La densidad del petróleo crudo varía según su composición
                      molecular y temperatura.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-foreground mb-2 block">
                          Temperatura: {temperature[0]}°C
                        </label>
                        <Slider
                          value={temperature}
                          onValueChange={setTemperature}
                          max={100}
                          step={1}
                          className="mb-4"
                        />
                      </div>
                      <Button
                        onClick={() => runExperiment("density")}
                        disabled={experimentRunning}
                        className="w-full bg-primary hover:bg-primary/90"
                      >
                        Medir Densidad
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-6 bg-card">
                    <div className="flex items-center gap-3 mb-4">
                      <Gauge className="w-8 h-8 text-primary" />
                      <h3 className="text-xl font-bold text-foreground">
                        Viscosidad
                      </h3>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      La viscosidad afecta directamente el flujo del petróleo en
                      tuberías y equipos.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-foreground mb-2 block">
                          Temperatura: {temperature[0]}°C
                        </label>
                        <Slider
                          value={temperature}
                          onValueChange={setTemperature}
                          max={100}
                          step={1}
                          className="mb-4"
                        />
                      </div>
                      <Button
                        onClick={() => runExperiment("viscosity")}
                        disabled={experimentRunning}
                        className="w-full bg-primary hover:bg-primary/90"
                      >
                        Medir Viscosidad
                      </Button>
                    </div>
                  </Card>
                </div>

                {experimentResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="p-6 bg-primary/10 border-2 border-primary">
                      <h4 className="font-bold text-foreground mb-2">
                        Resultados del Experimento
                      </h4>
                      <p className="text-muted-foreground">
                        {experimentResults}
                      </p>
                    </Card>
                  </motion.div>
                )}
              </TabsContent>

              <TabsContent value="experiments" className="space-y-6">
                <Card className="p-6 bg-card">
                  <div className="flex items-center gap-3 mb-4">
                    <Beaker className="w-8 h-8 text-primary" />
                    <h3 className="text-xl font-bold text-foreground">
                      Destilación Fraccionada
                    </h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Simula el proceso de separación del petróleo crudo en
                    diferentes fracciones según su punto de ebullición.
                  </p>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="text-sm font-semibold text-foreground mb-2 block">
                        <ThermometerSun className="inline w-4 h-4 mr-1" />
                        Temperatura: {temperature[0]}°C
                      </label>
                      <Slider
                        value={temperature}
                        onValueChange={setTemperature}
                        max={100}
                        step={1}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground mb-2 block">
                        <Gauge className="inline w-4 h-4 mr-1" />
                        Presión: {pressure[0]} kPa
                      </label>
                      <Slider
                        value={pressure}
                        onValueChange={setPressure}
                        max={100}
                        step={1}
                      />
                    </div>
                  </div>

                  <Button
                    onClick={() => runExperiment("distillation")}
                    disabled={experimentRunning}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    <Flame className="w-4 h-4 mr-2" />
                    Iniciar Destilación
                  </Button>
                </Card>

                {experimentResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="p-6 bg-primary/10 border-2 border-primary">
                      <h4 className="font-bold text-foreground mb-2">
                        Resultados del Experimento
                      </h4>
                      <p className="text-muted-foreground">
                        {experimentResults}
                      </p>
                    </Card>
                  </motion.div>
                )}
              </TabsContent>

              <TabsContent value="composition" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6 bg-card">
                    <h3 className="text-xl font-bold mb-4 text-foreground">
                      Composición del Petróleo Crudo
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold text-foreground">
                            Carbono (C)
                          </span>
                          <span className="text-sm text-muted-foreground">
                            84-87%
                          </span>
                        </div>
                        <div className="h-3 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: "86%" }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold text-foreground">
                            Hidrógeno (H)
                          </span>
                          <span className="text-sm text-muted-foreground">
                            11-14%
                          </span>
                        </div>
                        <div className="h-3 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500"
                            style={{ width: "12%" }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold text-foreground">
                            Azufre (S)
                          </span>
                          <span className="text-sm text-muted-foreground">
                            0.1-5%
                          </span>
                        </div>
                        <div className="h-3 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-500"
                            style={{ width: "3%" }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold text-foreground">
                            Otros (N, O, metales)
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {"<"}1%
                          </span>
                        </div>
                        <div className="h-3 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gray-500"
                            style={{ width: "1%" }}
                          />
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-card">
                    <h3 className="text-xl font-bold mb-4 text-foreground">
                      Tipos de Hidrocarburos
                    </h3>
                    <div className="space-y-4 text-sm">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          Alcanos (Parafinas)
                        </h4>
                        <p className="text-muted-foreground">
                          Cadenas lineales o ramificadas (CₙH₂ₙ₊₂). Son los más
                          abundantes y estables.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          Cicloalcanos (Naftenos)
                        </h4>
                        <p className="text-muted-foreground">
                          Estructuras cíclicas saturadas. Importantes para la
                          producción de lubricantes.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          Aromáticos
                        </h4>
                        <p className="text-muted-foreground">
                          Contienen anillos bencénicos. Utilizados en
                          petroquímica y combustibles de alto octanaje.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                <Card className="p-6 bg-card">
                  <h3 className="text-xl font-bold mb-4 text-foreground">
                    Usos y Aplicaciones
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">
                        Combustibles
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Gasolina</li>
                        <li>• Diésel</li>
                        <li>• Jet Fuel</li>
                        <li>• Gas LP</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">
                        Petroquímicos
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Plásticos</li>
                        <li>• Fertilizantes</li>
                        <li>• Solventes</li>
                        <li>• Polímeros</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">
                        Otros Productos
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Lubricantes</li>
                        <li>• Asfaltos</li>
                        <li>• Ceras</li>
                        <li>• Parafinas</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default LaboratorioVirtual;
