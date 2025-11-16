import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Search, Droplets, Factory, Truck, Zap } from "lucide-react";
import cicloImage from "@/assets/ciclo-hidrocarburos.jpg";

const CicloHidrocarburos = () => {
  const stages = [
    {
      icon: Search,
      title: "Exploración",
      description:
        "Búsqueda de yacimientos mediante tecnología sísmica y geológica avanzada.",
      color: "from-primary to-primary/70",
    },
    {
      icon: Droplets,
      title: "Perforación",
      description:
        "Extracción controlada de hidrocarburos con estándares de seguridad internacional.",
      color: "from-secondary to-secondary/70",
    },
    {
      icon: Factory,
      title: "Producción",
      description:
        "Procesamiento y tratamiento del petróleo y gas natural extraído.",
      color: "from-primary to-primary/70",
    },
    {
      icon: Truck,
      title: "Transporte",
      description:
        "Distribución segura a través de oleoductos y gasoductos nacionales.",
      color: "from-secondary to-secondary/70",
    },
    {
      icon: Zap,
      title: "Refinación",
      description:
        "Transformación en productos energéticos para consumo nacional e internacional.",
      color: "from-primary to-primary/70",
    },
  ];

  return (
    <section id="ciclo" className="py-20 bg-light-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Ciclo de los Hidrocarburos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Un proceso integral que garantiza la transformación responsable de
            recursos naturales en energía para el desarrollo del país.
          </p>
        </motion.div>

        {/* Visual Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src={cicloImage}
            alt="Ciclo de hidrocarburos"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Interactive Stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {stages.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 border-border hover:border-primary">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${stage.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <stage.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {stage.title}
                </h3>
                <p className="text-muted-foreground">{stage.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-card border border-border rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
            Tecnología e Innovación en Cada Etapa
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-muted-foreground mb-4">
                En Ecopetrol implementamos las tecnologías más avanzadas para
                garantizar operaciones eficientes y seguras en todas las etapas
                del ciclo de hidrocarburos.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Monitoreo en tiempo real de todas las operaciones
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Sistemas automatizados de seguridad y control
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Tecnología de punta para minimizar impacto ambiental
                </li>
              </ul>
            </div>
            <div>
              <p className="text-muted-foreground mb-4">
                Cada proceso es supervisado por expertos y cumple con los más
                altos estándares internacionales de calidad y responsabilidad.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Certificaciones ISO en gestión ambiental
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Inversión constante en investigación y desarrollo
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Colaboración con centros de investigación internacionales
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CicloHidrocarburos;
