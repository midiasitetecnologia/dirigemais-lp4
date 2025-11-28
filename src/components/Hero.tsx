import { Clock, Award, Car, CircleAlert, Construction, TrafficCone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const FloatingParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 15 + 8,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 20,
    duration: Math.random() * 10 + 15,
  }));

  const glowCircles = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    size: Math.random() * 250 + 200,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 5,
  }));

  const trafficIcons = [
    { Icon: Car, left: 10, top: 20, delay: 0 },
    { Icon: CircleAlert, left: 80, top: 30, delay: 2 },
    { Icon: Construction, left: 20, top: 70, delay: 4 },
    { Icon: TrafficCone, left: 70, top: 60, delay: 1 },
    { Icon: Car, left: 50, top: 80, delay: 3 },
    { Icon: CircleAlert, left: 90, top: 70, delay: 5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-orange/40 floating-particle animate-pulse"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}
      {glowCircles.map((circle) => (
        <motion.div
          key={`glow-${circle.id}`}
          className="absolute rounded-full bg-white/10 backdrop-blur-sm"
          style={{
            width: `${circle.size}px`,
            height: `${circle.size}px`,
            left: `${circle.left}%`,
            top: `${circle.top}%`,
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: circle.delay,
          }}
        />
      ))}
      {trafficIcons.map((icon, index) => (
        <motion.div
          key={`icon-${index}`}
          className="absolute text-white/30"
          style={{
            left: `${icon.left}%`,
            top: `${icon.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: icon.delay,
          }}
        >
          <icon.Icon size={48} />
        </motion.div>
      ))}
    </div>
  );
};

const TypewriterText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return (
    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight min-h-[7rem] md:min-h-[9rem]">
      {displayedText}
      <span className="animate-pulse">|</span>
    </h1>
  );
};

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center text-white overflow-hidden" style={{ backgroundColor: 'hsl(200, 100%, 50%)' }}>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-90"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, hsl(200 100% 45% / 0.85), hsl(200 100% 55% / 0.85))' }} />
      <FloatingParticles />
      
      <div className="container relative z-10 px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <TypewriterText text="Reciclagem para Condutores Infratores" />
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-200"
          >
            Mantenha-se atualizado com as exigências legais e aprimore suas habilidades profissionais com nosso curso completo.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.5 }}
            className="flex flex-wrap gap-4 justify-center mb-8"
          >
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Clock className="w-5 h-5" />
              <span>16 horas</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Award className="w-5 h-5" />
              <span>Certificado Reconhecido</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 0.5 }}
            className="mb-8"
          >
            <p className="text-gray-300 line-through text-lg mb-2">De R$ 347,00</p>
            <p className="text-5xl md:text-6xl font-bold text-orange mb-4">Por R$ 247,00</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6"
          >
            <Button 
              size="lg" 
              className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              🔥 Apenas 15 vagas restantes!
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 4, duration: 0.5 }}
            className="mt-8"
          >
            <Button 
              size="lg" 
              className="bg-orange hover:bg-orange-dark text-white font-bold px-12 py-8 text-3xl rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              onClick={() => document.getElementById('inscricao')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Garantir Minha Vaga Agora
            </Button>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4.5, duration: 0.5 }}
            className="mt-6 text-sm text-gray-300 flex items-center justify-center gap-2"
          >
            ⏰ Promoção válida por tempo limitado
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
