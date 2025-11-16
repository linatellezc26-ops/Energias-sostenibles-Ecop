import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Leaf,
  Droplet,
  Recycle,
  Wind,
  Users,
  Heart,
  GraduationCap,
  Home,
} from "lucide-react";
import socialImage from "@/assets/responsabilidad-social.jpg";
import ambienteImage from "@/assets/medio-ambiente.jpg";

const ResponsabilidadSocial = () => {
  const environmentalActions = [
    {
      icon: Leaf,
      title: "Descarbonización",
      description:
        "Plan integral para reducir emisiones de CO2 en un 25% para 2030",
      metrics: "Meta: -25% CO2",
    },
    {
      icon: Droplet,
      title: "Gestión Hídrica",
      description:
        "Tecnologías avanzadas para tratamiento y reutilización de agua",
      metrics: "95% agua reutilizada",
    },
    {
      icon: Recycle,
      title: "Economía Circular",
      description:
        "Recuperación y reciclaje de materiales en todas las operaciones",
      metrics: "80% residuos reciclados",
    },
    {
      icon: Wind,
      title: "Energías Renovables",
      description: "Inversión en proyectos de energía solar y eólica",
      metrics: "$500M inversión",
    },
  ];

  const socialPrograms = [
    {
      icon: Users,
      title: "Diálogo Comunitario",
      description:
        "Espacios de participación y consulta con comunidades locales",
      impact: "150+ comunidades",
    },
    {
      icon: Heart,
      title: "Salud y Bienestar",
      description: "Programas de atención médica y prevención en salud",
      impact: "50,000 beneficiarios",
    },
    {
      icon: GraduationCap,
      title: "Educación",
      description:
        "Becas, infraestructura educativa y tecnología para estudiantes",
      impact: "20,000 estudiantes",
    },
    {
      icon: Home,
      title: "Vivienda",
      description: "Proyectos de mejoramiento de vivienda y servicios básicos",
      impact: "5,000 familias",
    },
  ];

  return (
    <section id="responsabilidad" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Responsabilidad Social y Ambiental
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nuestro compromiso con el desarrollo sostenible y el bienestar de
            las comunidades es fundamental en cada operación que realizamos.
          </p>
        </motion.div>

        <Tabs defaultValue="ambiental" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="ambiental" className="text-base">
              Ambiental
            </TabsTrigger>
            <TabsTrigger value="social" className="text-base">
              Social
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ambiental">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Environmental Image */}
              <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={ambienteImage}
                  alt="Gestión ambiental"
                  className="w-full h-96 object-cover"
                />
              </div>

              {/* Environmental Actions */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {environmentalActions.map((action, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 border-border hover:border-primary group">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                        <action.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {action.description}
                      </p>
                      <div className="text-primary font-semibold text-sm">
                        {action.metrics}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Additional Environmental Info */}
              <Card className="p-8 md:p-12 bg-card border-2 border-border">
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                  Compromiso con el Medio Ambiente
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">
                      Monitoreo Ambiental Continuo
                    </h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Estaciones de monitoreo de calidad del aire y agua
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Sistemas de alerta temprana y respuesta rápida
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Reportes trimestrales de indicadores ambientales
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Auditorías independientes anuales
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">
                      Conservación de Ecosistemas
                    </h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Reforestación de 10,000 hectáreas anuales
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Protección de especies nativas y corredores biológicos
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Restauración de ecosistemas degradados
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        Alianzas con organizaciones ambientales
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="social">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Social Image */}
              <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={socialImage}
                  alt="Responsabilidad social"
                  className="w-full h-96 object-cover"
                />
              </div>

              {/* Social Programs */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {socialPrograms.map((program, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 border-border hover:border-secondary group">
                      <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:scale-110 transition-all">
                        <program.icon className="h-7 w-7 text-secondary group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-secondary transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {program.description}
                      </p>
                      <div className="text-secondary font-semibold text-sm">
                        {program.impact}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Additional Social Info */}
              <Card className="p-8 md:p-12 bg-card border-2 border-border">
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                  Inversión Social y Comunitaria
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">
                      Desarrollo Comunitario
                    </h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Fortalecimiento de organizaciones comunitarias
                      </li>
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Proyectos productivos sostenibles
                      </li>
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Infraestructura social y comunitaria
                      </li>
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Preservación del patrimonio cultural
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">
                      Transparencia y Rendición de Cuentas
                    </h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Reportes anuales de sostenibilidad publicados
                      </li>
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Auditorías externas independientes
                      </li>
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Canales de comunicación abiertos con comunidades
                      </li>
                      <li className="flex items-start">
                        <span className="text-secondary mr-2">•</span>
                        Mecanismos de atención de quejas y reclamos
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default ResponsabilidadSocial;
