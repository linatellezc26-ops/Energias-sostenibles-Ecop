import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import CicloHidrocarburos from "@/components/CicloHidrocarburos";
import SimuladorExploracion from "@/components/SimuladorExploracion";
import RecorridoVirtual3D from "@/components/RecorridoVirtual3D";
import RompecabezasRefineria from "@/components/RompecabezasRefineria";
import LaboratorioVirtual from "@/components/LaboratorioVirtual";
import ImpactoEconomico from "@/components/ImpactoEconomico";
import ResponsabilidadSocial from "@/components/ResponsabilidadSocial";
import QuizInteractivo from "@/components/QuizInteractivo";
import MultimediaGallery from "@/components/MultimediaGallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <CicloHidrocarburos />
      <SimuladorExploracion />
      <RecorridoVirtual3D />
      <RompecabezasRefineria />
      <LaboratorioVirtual />
      <ImpactoEconomico />
      <ResponsabilidadSocial />
      <QuizInteractivo />
      <MultimediaGallery />
      <Footer />
    </div>
  );
};

export default Index;
