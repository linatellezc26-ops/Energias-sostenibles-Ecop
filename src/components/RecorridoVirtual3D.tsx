import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Html } from "@react-three/drei";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import * as THREE from "three";

interface HotspotProps {
  position: [number, number, number];
  title: string;
  description: string;
  onClick: () => void;
}

const Hotspot = ({ position, title, onClick }: HotspotProps) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef} position={position} onClick={onClick}>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshStandardMaterial
        color="#22c55e"
        emissive="#22c55e"
        emissiveIntensity={0.5}
      />
      <Html distanceFactor={10}>
        <div className="bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-foreground whitespace-nowrap border border-primary">
          {title}
        </div>
      </Html>
    </mesh>
  );
};

const OilRig = () => {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef}>
      {/* Base Platform */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[8, 0.5, 8]} />
        <meshStandardMaterial color="#666666" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Main Tower */}
      <mesh position={[0, 3, 0]}>
        <boxGeometry args={[1, 6, 1]} />
        <meshStandardMaterial color="#888888" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Drilling Equipment */}
      <mesh position={[0, 6.5, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 1, 16]} />
        <meshStandardMaterial color="#ef4444" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Storage Tanks */}
      <mesh position={[-3, 1, -3]}>
        <cylinderGeometry args={[1, 1, 2, 16]} />
        <meshStandardMaterial color="#22c55e" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[3, 1, -3]}>
        <cylinderGeometry args={[1, 1, 2, 16]} />
        <meshStandardMaterial color="#22c55e" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Pipeline */}
      <mesh position={[0, 0.5, 4]}>
        <cylinderGeometry args={[0.3, 0.3, 6, 16]} />
        <meshStandardMaterial color="#999999" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Control Room */}
      <mesh position={[-3, 0.8, 2]}>
        <boxGeometry args={[2, 1.5, 2]} />
        <meshStandardMaterial color="#555555" metalness={0.5} roughness={0.5} />
      </mesh>
    </group>
  );
};

const Scene = ({
  onHotspotClick,
}: {
  onHotspotClick: (index: number) => void;
}) => {
  const hotspots = [
    {
      position: [0, 6.5, 0] as [number, number, number],
      title: "Torre de Perforación",
      description:
        "Sistema de perforación de última generación con capacidad para alcanzar profundidades de hasta 5,000 metros.",
    },
    {
      position: [-3, 1, -3] as [number, number, number],
      title: "Tanques de Almacenamiento",
      description:
        "Instalaciones de almacenamiento temporal con sistemas de seguridad y monitoreo 24/7.",
    },
    {
      position: [0, 0.5, 4] as [number, number, number],
      title: "Sistema de Oleoductos",
      description:
        "Red de transporte que conecta los centros de producción con las refinerías.",
    },
    {
      position: [-3, 0.8, 2] as [number, number, number],
      title: "Centro de Control",
      description:
        "Sala de operaciones desde donde se monitorea y controla toda la instalación en tiempo real.",
    },
  ];

  return (
    <>
      <PerspectiveCamera makeDefault position={[12, 8, 12]} />
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, 10, -10]} intensity={0.5} />

      <OilRig />

      {hotspots.map((hotspot, index) => (
        <Hotspot
          key={index}
          position={hotspot.position}
          title={hotspot.title}
          description={hotspot.description}
          onClick={() => onHotspotClick(index)}
        />
      ))}

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#7c9885" />
      </mesh>
    </>
  );
};

const RecorridoVirtual3D = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<number | null>(null);

  const hotspotInfo = [
    {
      title: "Torre de Perforación",
      description:
        "Sistema de perforación de última generación con capacidad para alcanzar profundidades de hasta 5,000 metros. Equipada con tecnología de punta para monitoreo sísmico y control de presión.",
      specs: [
        "Capacidad: 5,000m",
        "Tecnología: Automatizada",
        "Seguridad: ISO 45001",
      ],
    },
    {
      title: "Tanques de Almacenamiento",
      description:
        "Instalaciones de almacenamiento temporal con sistemas de seguridad y monitoreo 24/7. Construidos con materiales de alta resistencia y sistemas anti-derrame.",
      specs: [
        "Capacidad: 10,000 barriles",
        "Material: Acero inoxidable",
        "Monitoreo: Continuo",
      ],
    },
    {
      title: "Sistema de Oleoductos",
      description:
        "Red de transporte que conecta los centros de producción con las refinerías. Sistema inteligente con detección automática de fugas y mantenimiento predictivo.",
      specs: [
        "Extensión: 2,500 km",
        "Material: Acero API 5L",
        "Inspección: Robotizada",
      ],
    },
    {
      title: "Centro de Control",
      description:
        "Sala de operaciones desde donde se monitorea y controla toda la instalación en tiempo real. Personal altamente capacitado y sistemas redundantes de seguridad.",
      specs: [
        "Operadores: 24/7",
        "Sistemas: Redundantes",
        "Respuesta: Inmediata",
      ],
    },
  ];

  return (
    <section id="recorrido" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Recorrido Virtual 3D
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explora nuestras instalaciones de forma interactiva. Haz clic en los
            puntos verdes para conocer más sobre cada componente de la
            infraestructura.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 3D Canvas */}
          <div className="lg:col-span-2">
            <Card className="p-4 h-[600px] border-2 border-border">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    Cargando visualización 3D...
                  </div>
                }
              >
                <Canvas shadows>
                  <Scene onHotspotClick={setSelectedHotspot} />
                </Canvas>
              </Suspense>
            </Card>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Arrastra para rotar • Rueda para hacer zoom • Clic derecho para
              desplazar
            </p>
          </div>

          {/* Info Panel */}
          <div className="space-y-4">
            <Card className="p-6 bg-card border-2 border-border">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                {selectedHotspot !== null
                  ? hotspotInfo[selectedHotspot].title
                  : "Instrucciones"}
              </h3>
              {selectedHotspot !== null ? (
                <>
                  <p className="text-muted-foreground mb-6">
                    {hotspotInfo[selectedHotspot].description}
                  </p>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">
                      Especificaciones:
                    </h4>
                    {hotspotInfo[selectedHotspot].specs.map((spec, index) => (
                      <div key={index} className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span className="text-muted-foreground">{spec}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    className="w-full mt-6 bg-primary hover:bg-primary/90"
                    onClick={() => setSelectedHotspot(null)}
                  >
                    Cerrar
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-muted-foreground mb-4">
                    Interactúa con el modelo 3D para explorar nuestras
                    instalaciones:
                  </p>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">1.</span>
                      Haz clic en los puntos verdes para ver información
                      detallada
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">2.</span>
                      Usa el mouse para rotar y explorar desde diferentes
                      ángulos
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">3.</span>
                      Haz zoom para ver los detalles de cerca
                    </li>
                  </ul>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecorridoVirtual3D;
