import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import {
  Play,
  Download,
  FileText,
  Video,
  Image as ImageIcon,
  LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

// Definir tipos para los datos
interface VideoItem {
  title: string;
  duration: string;
  thumbnail: string;
  description: string;
  youtubeId: string;
}

// CORREGIR: Agregar downloadUrl a la interfaz
interface DocumentItem {
  title: string;
  type: string;
  size: string;
  icon: LucideIcon;
  downloadUrl: string; // Agregar esta línea
}

const MultimediaGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const videos: VideoItem[] = [
    {
      title: "Proceso de Exploración",
      duration: "3:08",
      thumbnail:
        "https://st.depositphotos.com/1429923/3054/v/950/depositphotos_30543685-stock-illustration-process-of-oil-production.jpg",
      description: "Portafolio de exploración",
      youtubeId: "y347O0RZiVQ",
    },
    {
      title: "Seguridad Operacional",
      duration: "4:35",
      thumbnail:
        "https://media.istockphoto.com/id/1448724943/es/vector/industria-petrolera-o-petrolera-con-personaje-de-hombre-en-uniforme-azul-de-pie-en-la.jpg?s=170667a&w=0&k=20&c=ccbEbmXHVStBeJyRtqV1xnpwSzfUlIzxjy_hSfLKRoE=",
      description: "Protocolos de seguridad en operaciones",
      youtubeId: "k6x_V3AaGto",
    },
    {
      title: "Programas Comunitarios",
      duration: "2:55",
      thumbnail:
        "https://www.shutterstock.com/image-vector/people-actively-participating-environmental-protection-600nw-2649751167.jpg",
      description: "Impacto social en comunidades locales",
      youtubeId: "QF6WbLuZh2s",
    },
    {
      title: "Sostenibilidad Ambiental",
      duration: "1:05",
      thumbnail:
        "https://media.istockphoto.com/id/1359659563/es/vector/planeta-tierra-con-hojas-en-c%C3%ADrculo-globo-verde-gobernanza-social-ambiental.jpg?s=612x612&w=0&k=20&c=72lcxmLweoYZFikuKLA8YiYCWcOpakI1jmSjxMtTBtw=",
      description: "Iniciativas de conservación y restauración",
      youtubeId: "bwWwHED0qOk",
    },
  ];

  // CORREGIR: Agregar downloadUrl a todos los documentos
  const documents: DocumentItem[] = [
    {
      title: "Reporte de Sostenibilidad 2024",
      type: "PDF",
      size: "5.2 MB",
      icon: FileText,
      downloadUrl:
        "https://files.ecopetrol.com.co/web/esp/aga2025/IIG-Ecopetrol-2024.pdf",
    },
    {
      title: "Informe de Gestión Ambiental",
      type: "PDF",
      size: "3.8 MB",
      icon: FileText,
      downloadUrl:
        "https://www.ecopetrol.com.co/wps/wcm/connect/ea5f733b-92f0-430a-9ebd-7781d755ffb5/1.+Informe+Integrado+de+Gesti%C3%B3n+del+a%C3%B1o+2024.pdf?MOD=AJPERES&CVID=plEvDCl", // Agregar URL
    },
    {
      title: "Guía de Seguridad Industrial",
      type: "Sitio web",
      size: " 0 MB",
      icon: FileText,
      downloadUrl:
        "https://www.ecopetrol.com.co/wps/portal/Home/sostecnibilidad/social/salud-ocupacional-seguridad-industrial/seguridad-industrial", // Agregar URL
    },
    {
      title: "Biodiversidad y servicios ecositemicos 2024",
      type: "Tablero",
      size: "0 MB",
      icon: FileText,
      downloadUrl:
        "https://app.powerbi.com/view?r=eyJrIjoiNWY2ZmI2MTktNmM4Yi00NDYzLWIwMWEtNWE1Mjk1M2Y3MTcxIiwidCI6IjI3MWRmNTg0LWFiNjQtNDM3Zi04NWI2LTgwZmY5YmVmNmM5ZiIsImMiOjZ9", // Agregar URL
    },
  ];

  const handleVideoPlay = (video: VideoItem) => {
    setSelectedVideo(video);
    toast.success(`Reproduciendo: ${video.title}`, {
      description: "El video se está cargando...",
    });
  };

  // CORREGIR: Modificar la función handleDownload para usar la URL
  const handleDownload = (doc: DocumentItem) => {
    // Crear un enlace temporal para descargar el PDF
    const link = document.createElement("a");
    link.href = doc.downloadUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Simular clic en el enlace
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success(`Descargando: ${doc.title}`, {
      description: "El archivo se abrirá en una nueva pestaña.",
    });
  };

  const closeVideoDialog = () => {
    setSelectedVideo(null);
  };

  return (
    <section id="multimedia" className="py-20 bg-light-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Centro Multimedia
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explora nuestro contenido educativo con videos, documentos y
            recursos para conocer más sobre nuestras operaciones y compromiso
            con Colombia.
          </p>
        </motion.div>

        {/* Videos Section */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <Video className="h-6 w-6 text-primary mr-3" />
            <h3 className="text-2xl font-bold text-foreground">
              Videos Educativos
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 border-border hover:border-primary">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                      <Button
                        size="lg"
                        className="rounded-full w-16 h-16 bg-primary hover:bg-primary/90 hover:scale-110 transition-transform"
                        onClick={() => handleVideoPlay(video)}
                      >
                        <Play className="h-8 w-8 text-white fill-white" />
                      </Button>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {video.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {video.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Documents Section */}
        <div>
          <div className="flex items-center mb-8">
            <FileText className="h-6 w-6 text-primary mr-3" />
            <h3 className="text-2xl font-bold text-foreground">
              Documentos y Recursos
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {documents.map((doc, index) => (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 border-border hover:border-primary group">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                        <doc.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {doc.title}
                        </h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                        </div>
                      </div>
                    </div>
                    {/* CORREGIR: Pasar el documento completo a handleDownload */}
                    <Button
                      size="icon"
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-white"
                      onClick={() => handleDownload(doc)}
                    >
                      <Download className="h-5 w-5" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image Gallery Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="flex items-center mb-8">
            <ImageIcon className="h-6 w-6 text-primary mr-3" />
            <h3 className="text-2xl font-bold text-foreground">
              Galería de Imágenes
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800",
              "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800",
              "https://www.viveelmeta.com/wp-content/uploads/2022/07/Ecopetrol-educacion-5036.jpg",
              "https://www.ecopetrol.com.co/wps/wcm/connect/cafab61c-da66-430c-b55e-59f83ca72f76/parafinas.jpeg?MOD=AJPERES&CACHEID=ROOTWORKSPACE-cafab61c-da66-430c-b55e-59f83ca72f76-nVJAFoJ",
            ].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer border-2 border-border hover:border-primary"
              >
                <img
                  src={img}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Video Dialog */}
        <Dialog open={!!selectedVideo} onOpenChange={closeVideoDialog}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>{selectedVideo?.title}</DialogTitle>
            </DialogHeader>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              {selectedVideo && (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">
                {selectedVideo?.description}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default MultimediaGallery;
