import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowDown, Play, X } from "lucide-react";
import heroImage from "@/assets/hero-ecopetrol.jpg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Hero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const scrollToNext = () => {
    const element = document.querySelector("#ciclo");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const openVideo = () => {
    setIsVideoOpen(true);
  };

  const closeVideo = () => {
    setIsVideoOpen(false);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Ecopetrol facilities"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            Energía para
            <span className="block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              el Desarrollo de Colombia
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Descubre cómo el petróleo y el gas impulsan la economía colombiana,
            generando desarrollo sostenible y bienestar para las comunidades.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all"
              onClick={scrollToNext}
            >
              Explorar Plataforma
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={openVideo}
            >
              <Play className="mr-2 h-5 w-5" />
              Ver Video Introductorio
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: "20%", label: "del PIB Nacional" },
            { value: "50+", label: "Años de Experiencia" },
            { value: "10M+", label: "Colombianos Beneficiados" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg"
            >
              <div className="text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="h-8 w-8 text-primary" />
        </motion.div>
      </motion.div>

      {/* Video Dialog */}
      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="max-w-4xl w-full p-0 bg-black border-0">
          <DialogHeader className="p-4 bg-black text-white flex flex-row items-center justify-between">
            <DialogTitle className="text-white">
              Ver Video Introductorio
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={closeVideo}
              className="text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>

          <div className="aspect-video bg-black">
            {/* Aquí puedes usar diferentes opciones para el video */}

            {/* Opción 1: Video de YouTube (recomendado) */}
            <iframe
              src="https://www.youtube.com/embed/J2MRexSJezg?si=rNGBLR6kFcW2LlG_"
              title="Video Introductorio Ecopetrol"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>

            {/* Opción 2: Video local (si tienes el archivo) */}
            {/* 
            <video 
              controls 
              autoPlay 
              className="w-full h-full"
              poster="/path/to/poster-image.jpg"
            >
              <source src="/path/to/video.mp4" type="video/mp4" />
              Tu navegador no soporta el elemento video.
            </video>
            */}

            {/* Opción 3: Placeholder con mensaje */}
            {/*
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center">
                <Play className="h-16 w-16 mx-auto mb-4" />
                <p className="text-xl font-semibold">Video Introductorio</p>
                <p className="text-gray-400 mt-2">
                  Contenido educativo sobre Ecopetrol y la industria energética
                </p>
              </div>
            </div>
            */}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Hero;
