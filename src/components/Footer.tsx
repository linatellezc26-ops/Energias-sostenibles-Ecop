import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                E
              </div>
              <span className="text-xl font-bold">Ecopetrol</span>
            </div>
            <p className="text-background/80 mb-4">
              Energía para el desarrollo sostenible de Colombia.
            </p>
            <div className="flex space-x-2">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map(
                (Icon, index) => (
                  <Button
                    key={index}
                    size="icon"
                    variant="ghost"
                    className="text-background hover:text-primary hover:bg-background/10"
                  >
                    <Icon className="h-5 w-5" />
                  </Button>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-background/80">
              <li>
                <a
                  href="#ciclo"
                  className="hover:text-primary transition-colors"
                >
                  Ciclo de Hidrocarburos
                </a>
              </li>
              <li>
                <a
                  href="#recorrido"
                  className="hover:text-primary transition-colors"
                >
                  Recorrido 3D
                </a>
              </li>
              <li>
                <a
                  href="#impacto"
                  className="hover:text-primary transition-colors"
                >
                  Impacto Económico
                </a>
              </li>
              <li>
                <a
                  href="#responsabilidad"
                  className="hover:text-primary transition-colors"
                >
                  Responsabilidad
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-4">Recursos</h3>
            <ul className="space-y-2 text-background/80">
              <li>
                <a
                  href="#multimedia"
                  className="hover:text-primary transition-colors"
                >
                  Centro Multimedia
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Reportes de Sostenibilidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Noticias y Comunicados
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contacto</h3>
            <ul className="space-y-3 text-background/80">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>Carrera 13 No. 36-24, Bogotá, Colombia</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-primary" />
                <span>+57 (1) 234 5000</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-primary" />
                <span>contacto@ecopetrol.com.co</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 text-center text-background/60 text-sm">
          <p>© 2024 Ecopetrol S.A. Todos los derechos reservados.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-primary transition-colors">
              Política de Privacidad
            </a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">
              Términos de Uso
            </a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">
              Mapa del Sitio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
