import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Building2,
  DollarSign,
  Award,
  Briefcase,
} from "lucide-react";

const ImpactoEconomico = () => {
  const stats = [
    {
      icon: DollarSign,
      value: "$72.8 Billones",
      label: "Ingresos Anuales",
      description: "Contribución directa a la economía nacional",
      color: "from-primary to-primary/70",
      detail: "COP $72,800,000,000,000",
    },
    {
      icon: TrendingUp,
      value: "20%",
      label: "del PIB Nacional",
      description: "Participación en el producto interno bruto",
      color: "from-secondary to-secondary/70",
      detail: "Aproximadamente $240 billones de COP",
    },
    {
      icon: Users,
      value: "100,000+",
      label: "Empleos Directos",
      description: "Puestos de trabajo generados",
      color: "from-primary to-primary/70",
      detail: "Salario promedio: $4,500,000 COP/mes",
    },
    {
      icon: Building2,
      value: "$21.6 Billones",
      label: "Regalías",
      description: "Transferidas a regiones y municipios",
      color: "from-secondary to-secondary/70",
      detail: "COP $21,600,000,000,000",
    },
    {
      icon: Award,
      value: "$8.4 Billones",
      label: "Inversión Social",
      description: "En programas comunitarios y educativos",
      color: "from-primary to-primary/70",
      detail: "COP $8,400,000,000,000",
    },
    {
      icon: Briefcase,
      value: "300,000+",
      label: "Empleos Indirectos",
      description: "Cadena de valor y proveedores",
      color: "from-secondary to-secondary/70",
      detail: "Generación de empleo en toda la cadena",
    },
  ];

  const impactAreas = [
    {
      title: "Desarrollo Regional",
      items: [
        "Construcción de infraestructura vial y educativa",
        "Mejoramiento de servicios públicos en zonas de influencia",
        "Apoyo a proyectos productivos locales",
        "Fortalecimiento institucional municipal",
      ],
    },
    {
      title: "Educación y Formación",
      items: [
        "Becas universitarias para estudiantes de bajos recursos",
        "Programas de formación técnica especializada",
        "Modernización de instituciones educativas",
        "Acceso a tecnología y conectividad digital",
      ],
    },
    {
      title: "Generación de Empleo",
      items: [
        "Contratación prioritaria de mano de obra local",
        "Capacitación continua para el desarrollo profesional",
        "Promoción del emprendimiento en comunidades",
        "Apoyo a proveedores y empresas nacionales",
      ],
    },
  ];

  return (
    <section id="impacto" className="py-20 bg-light-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Impacto Económico y Social
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            El sector de hidrocarburos es un pilar fundamental de la economía
            colombiana, generando desarrollo y oportunidades en todo el país.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 border-border hover:border-primary group cursor-pointer">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-foreground mb-2">
                  {stat.label}
                </div>
                <p className="text-muted-foreground text-sm mb-2">
                  {stat.description}
                </p>
                {stat.detail && (
                  <p className="text-xs text-primary font-medium pt-2 mt-2 border-t border-border/50">
                    {stat.detail}
                  </p>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Impact Areas */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {impactAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Card className="p-6 h-full bg-card border-2 border-border">
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  {area.title}
                </h3>
                <ul className="space-y-3">
                  {area.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start text-muted-foreground"
                    >
                      <span className="text-primary mr-2 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Juntos Construimos el Futuro de Colombia
          </h3>
          <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
            Cada proyecto que desarrollamos está diseñado para generar valor
            compartido, beneficiando a las comunidades y contribuyendo al
            desarrollo sostenible del país.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactoEconomico;
