/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Shield, 
  Database, 
  Box, 
  Cpu, 
  Globe, 
  Zap, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft,
  Play,
  CheckCircle2,
  XCircle,
  Menu,
  X
} from 'lucide-react';
import { QUIZ_QUESTIONS } from './constants';

// --- Components ---

const Header = () => (
  <header className="border-b border-sdf-accent/30 bg-sdf-navy/90 backdrop-blur-md p-4 sticky top-0 z-50 flex justify-between items-center">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-sdf-accent flex items-center justify-center rounded-sm rotate-45">
        <Box className="text-sdf-navy -rotate-45" size={24} />
      </div>
      <div>
        <h1 className="font-display text-xl tracking-wider text-sdf-accent">SDF-1 DOCKER PROJECT</h1>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-sdf-accent/60">Earth Defense Force • DevOps Training Division</p>
      </div>
    </div>
    <div className="hidden md:flex items-center gap-6 font-mono text-xs">
      <div className="flex flex-col items-end">
        <span className="text-sdf-accent/40">SYSTEM STATUS</span>
        <span className="text-sdf-accent">OPERATIONAL</span>
      </div>
      <div className="w-px h-8 bg-sdf-accent/20" />
      <div className="flex flex-col items-end">
        <span className="text-sdf-accent/40">LOCATION</span>
        <span className="text-sdf-accent">MACROSS ISLAND</span>
      </div>
    </div>
  </header>
);

const SectionTitle = ({ title, subtitle, icon: Icon }: { title: string, subtitle: string, icon: any }) => (
  <div className="mb-8 border-l-4 border-sdf-accent pl-4">
    <div className="flex items-center gap-2 text-sdf-accent mb-1">
      <Icon size={18} />
      <span className="font-mono text-xs uppercase tracking-widest">{subtitle}</span>
    </div>
    <h2 className="font-display text-2xl md:text-3xl text-white uppercase tracking-tight">{title}</h2>
  </div>
);

const CommandCenter = () => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="py-12 px-4 max-w-5xl mx-auto"
  >
    <SectionTitle title="Centro de Mando" subtitle="Introducción al Sistema" icon={Terminal} />
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-6">
        <p className="text-lg text-sdf-white/80 leading-relaxed">
          ¡Bienvenido, recluta! Estás en la <span className="text-sdf-accent font-bold">Escuela de Informática y Telecomunicaciones</span>. Tu misión es crítica: asegurar que el software del SDF-1 funcione sin fallos en cualquier entorno.
        </p>
        <div className="cockpit-panel p-6 space-y-4">
          <h3 className="text-sdf-accent font-display text-sm uppercase">Objetivos de la Misión</h3>
          <ul className="space-y-3 font-mono text-sm">
            <li className="flex gap-3">
              <Zap size={16} className="text-sdf-yellow shrink-0" />
              <span>Comprender la arquitectura de contenedores vs. máquinas virtuales.</span>
            </li>
            <li className="flex gap-3">
              <Zap size={16} className="text-sdf-yellow shrink-0" />
              <span>Dominar el concepto de imágenes Docker y Registries.</span>
            </li>
            <li className="flex gap-3">
              <Zap size={16} className="text-sdf-yellow shrink-0" />
              <span>Aprender por qué Docker es el estándar en la cultura DevOps.</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative aspect-square cockpit-panel flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 bg-sdf-accent/5 group-hover:bg-sdf-accent/10 transition-colors" />
        <div className="scanline" />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-64 h-64 border-2 border-dashed border-sdf-accent/30 rounded-full flex items-center justify-center"
        >
          <div className="w-48 h-48 border border-sdf-accent/50 rounded-full flex items-center justify-center">
            <Box size={80} className="text-sdf-accent animate-pulse" />
          </div>
        </motion.div>
        <div className="absolute bottom-4 left-4 font-mono text-[10px] text-sdf-accent/60">
          SDF-1 CORE ANALYTICS: ACTIVE
        </div>
      </div>
    </div>
  </motion.section>
);

const HistoricalArchives = () => (
  <motion.section 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="py-20 bg-sdf-blue/30 border-y border-sdf-accent/10"
  >
    <div className="max-w-5xl mx-auto px-4">
      <SectionTitle title="Archivos Históricos" subtitle="La Era Pre-Contenedor" icon={Database} />
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Inconsistencia",
            desc: "El clásico 'en mi máquina funciona'. Los entornos de desarrollo y producción eran mundos distintos.",
            icon: AlertTriangle,
            color: "text-sdf-red"
          },
          {
            title: "Conflicto de Dependencias",
            desc: "Instalar una librería rompía otra. El 'Dependency Hell' era una amenaza constante para la estabilidad.",
            icon: Shield,
            color: "text-sdf-yellow"
          },
          {
            title: "Desperdicio de Recursos",
            desc: "Las Máquinas Virtuales (VM) consumen gigabytes de RAM solo para el Sistema Operativo invitado.",
            icon: Cpu,
            color: "text-sdf-accent"
          }
        ].map((item, i) => (
          <div key={i} className="cockpit-panel p-6 border-t-4 border-t-sdf-accent/20 hover:border-t-sdf-accent transition-all duration-300">
            <item.icon className={`${item.color} mb-4`} size={32} />
            <h3 className="font-display text-lg mb-2 uppercase">{item.title}</h3>
            <p className="text-sm text-sdf-white/60 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.section>
);

const EngineeringHangar = () => {
  const [view, setView] = useState<'vm' | 'docker'>('docker');

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <SectionTitle title="Hangar de Ingeniería" subtitle="¿Qué es un Contenedor?" icon={Cpu} />
      
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <p className="text-lg text-sdf-white/80">
            Un contenedor es una unidad de software ejecutable, ligera y estandarizada. A diferencia de las VMs, los contenedores <span className="text-sdf-accent italic">comparten el kernel del host</span>.
          </p>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <button 
                onClick={() => setView('vm')}
                className={`flex-1 py-3 font-display text-xs uppercase tracking-widest border transition-all ${view === 'vm' ? 'bg-sdf-accent text-sdf-navy border-sdf-accent' : 'border-sdf-accent/30 text-sdf-accent hover:bg-sdf-accent/10'}`}
              >
                Máquina Virtual
              </button>
              <button 
                onClick={() => setView('docker')}
                className={`flex-1 py-3 font-display text-xs uppercase tracking-widest border transition-all ${view === 'docker' ? 'bg-sdf-accent text-sdf-navy border-sdf-accent' : 'border-sdf-accent/30 text-sdf-accent hover:bg-sdf-accent/10'}`}
              >
                Contenedor Docker
              </button>
            </div>
            
            <div className="cockpit-panel p-6 min-h-[200px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {view === 'vm' ? (
                  <motion.div 
                    key="vm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-3"
                  >
                    <h4 className="text-sdf-yellow font-display text-sm uppercase">Arquitectura VM</h4>
                    <p className="text-sm text-sdf-white/70">Requiere un Hypervisor y un Sistema Operativo completo (Guest OS) por cada aplicación. Pesado y lento de arrancar.</p>
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      <div className="h-12 bg-sdf-red/20 border border-sdf-red/40 flex items-center justify-center text-[10px] font-mono">APP</div>
                      <div className="h-12 bg-sdf-red/20 border border-sdf-red/40 flex items-center justify-center text-[10px] font-mono">GUEST OS</div>
                      <div className="h-12 bg-sdf-red/20 border border-sdf-red/40 flex items-center justify-center text-[10px] font-mono">HYPERVISOR</div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="docker"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    <h4 className="text-sdf-accent font-display text-sm uppercase">Arquitectura Docker</h4>
                    <p className="text-sm text-sdf-white/70">Utiliza el Docker Engine para compartir el Kernel del Host. Extremadamente ligero, arranca en milisegundos.</p>
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      <div className="h-12 bg-sdf-accent/20 border border-sdf-accent/40 flex items-center justify-center text-[10px] font-mono">APP</div>
                      <div className="h-12 bg-sdf-accent/20 border border-sdf-accent/40 flex items-center justify-center text-[10px] font-mono">DOCKER</div>
                      <div className="h-12 bg-sdf-accent/20 border border-sdf-accent/40 flex items-center justify-center text-[10px] font-mono">HOST OS</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="cockpit-panel p-6 border-l-4 border-l-sdf-accent">
            <h3 className="font-display text-sm text-sdf-accent mb-4 uppercase">Características Clave</h3>
            <div className="space-y-4">
              {[
                { label: "Aislamiento", desc: "Procesos separados y seguros." },
                { label: "Portabilidad", desc: "Funciona igual en cualquier nube o PC." },
                { label: "Encapsulamiento", desc: "Todo lo necesario en un solo paquete." }
              ].map((feat, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-sdf-accent mt-1.5" />
                  <div>
                    <span className="block font-bold text-white text-sm">{feat.label}</span>
                    <span className="text-xs text-sdf-white/50">{feat.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ImageLab = () => (
  <section className="py-20 bg-sdf-blue/20">
    <div className="max-w-5xl mx-auto px-4">
      <SectionTitle title="Laboratorio de Imágenes" subtitle="Plantillas y Registries" icon={Database} />
      <div className="grid md:grid-cols-2 gap-8">
        <div className="cockpit-panel p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 font-mono text-[10px] text-sdf-accent/20">MODULE: IMAGE_GEN</div>
          <h3 className="font-display text-xl text-sdf-accent mb-4 uppercase">Docker Image</h3>
          <p className="text-sdf-white/70 mb-6 leading-relaxed">
            Imagina una <span className="text-white font-bold">plantilla inmutable</span>. Es un archivo de solo lectura que contiene el código, las librerías y las configuraciones. No se puede cambiar una vez creada; si necesitas cambios, creas una nueva versión.
          </p>
          <div className="bg-black/40 p-4 rounded font-mono text-xs text-sdf-accent border border-sdf-accent/10">
            <div className="flex gap-2 mb-1"><span className="text-sdf-yellow">FROM</span> node:18-alpine</div>
            <div className="flex gap-2 mb-1"><span className="text-sdf-yellow">WORKDIR</span> /app</div>
            <div className="flex gap-2 mb-1"><span className="text-sdf-yellow">COPY</span> . .</div>
            <div className="flex gap-2"><span className="text-sdf-yellow">CMD</span> ["npm", "start"]</div>
          </div>
        </div>
        
        <div className="cockpit-panel p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 font-mono text-[10px] text-sdf-accent/20">MODULE: REGISTRY_LINK</div>
          <h3 className="font-display text-xl text-sdf-yellow mb-4 uppercase">Docker Registry</h3>
          <p className="text-sdf-white/70 mb-6 leading-relaxed">
            Es el <span className="text-white font-bold">almacén central</span> de imágenes. Permite versionar y compartir tus contenedores con todo el equipo de defensa.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 border border-sdf-accent/20 rounded bg-sdf-navy/50 flex flex-col items-center gap-2">
              <Globe size={24} className="text-sdf-accent" />
              <span className="text-[10px] font-mono uppercase">Docker Hub</span>
            </div>
            <div className="p-3 border border-sdf-accent/20 rounded bg-sdf-navy/50 flex flex-col items-center gap-2">
              <Zap size={24} className="text-sdf-accent" />
              <span className="text-[10px] font-mono uppercase">AWS ECR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FieldDeployment = () => (
  <section className="py-20 px-4 max-w-5xl mx-auto">
    <SectionTitle title="Despliegue en el Campo" subtitle="Casos de Éxito Reales" icon={Globe} />
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {[
        { name: "Netflix", use: "Microservicios a escala global" },
        { name: "PayPal", use: "Seguridad y rapidez en transacciones" },
        { name: "Google", use: "Orquestación masiva de servicios" },
        { name: "Spotify", use: "Despliegue continuo de audio" },
        { name: "Uber", use: "Gestión de tráfico en tiempo real" },
        { name: "Airbnb", use: "Consistencia entre entornos" }
      ].map((company, i) => (
        <div key={i} className="cockpit-panel p-4 flex flex-col items-center text-center group hover:bg-sdf-accent/5 transition-colors">
          <span className="font-display text-sdf-accent group-hover:scale-110 transition-transform">{company.name}</span>
          <span className="text-[10px] font-mono text-sdf-white/40 mt-1 uppercase">{company.use}</span>
        </div>
      ))}
    </div>
  </section>
);

const CombatSimulator = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    if (optionIndex === QUIZ_QUESTIONS[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const restart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  return (
    <section className="py-20 bg-sdf-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(244,63,94,0.05)_0%,transparent_70%)]" />
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <SectionTitle title="Simulador de Combate" subtitle="Evaluación de Reclutas" icon={Zap} />
        
        <div className="cockpit-panel p-8 border-sdf-red/30 shadow-[0_0_30px_rgba(244,63,94,0.1)]">
          {!showResults ? (
            <div className="space-y-8">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-sdf-accent">PREGUNTA {currentQuestion + 1} / {QUIZ_QUESTIONS.length}</span>
                <span className="text-sdf-yellow">SCORE: {score}</span>
              </div>
              
              <h3 className="text-xl font-medium text-white leading-snug">
                {QUIZ_QUESTIONS[currentQuestion].text}
              </h3>
              
              <div className="space-y-3">
                {QUIZ_QUESTIONS[currentQuestion].options.map((option, i) => (
                  <button
                    key={i}
                    disabled={isAnswered}
                    onClick={() => handleAnswer(i)}
                    className={`w-full p-4 text-left border rounded transition-all flex justify-between items-center ${
                      isAnswered 
                        ? i === QUIZ_QUESTIONS[currentQuestion].correctAnswer
                          ? 'bg-sdf-accent/20 border-sdf-accent text-sdf-accent'
                          : i === selectedOption
                            ? 'bg-sdf-red/20 border-sdf-red text-sdf-red'
                            : 'border-white/10 text-white/40'
                        : 'border-white/20 hover:border-sdf-accent hover:bg-sdf-accent/5 text-white/80'
                    }`}
                  >
                    <span>{option}</span>
                    {isAnswered && i === QUIZ_QUESTIONS[currentQuestion].correctAnswer && <CheckCircle2 size={18} />}
                    {isAnswered && i === selectedOption && i !== QUIZ_QUESTIONS[currentQuestion].correctAnswer && <XCircle size={18} />}
                  </button>
                ))}
              </div>
              
              {isAnswered && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={nextQuestion}
                  className="w-full py-4 bg-sdf-accent text-sdf-navy font-display text-sm uppercase tracking-widest hover:bg-sdf-accent/90 transition-colors flex items-center justify-center gap-2"
                >
                  {currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'Finalizar Simulación' : 'Siguiente Objetivo'}
                  <ChevronRight size={18} />
                </motion.button>
              )}
            </div>
          ) : (
            <div className="text-center space-y-6 py-8">
              <div className="inline-block p-4 rounded-full bg-sdf-accent/10 mb-4">
                <Zap size={48} className="text-sdf-accent" />
              </div>
              <h3 className="text-3xl font-display uppercase tracking-wider">Simulación Completada</h3>
              <div className="text-5xl font-display text-sdf-accent">{Math.round((score / QUIZ_QUESTIONS.length) * 100)}%</div>
              <p className="text-sdf-white/60 max-w-sm mx-auto">
                {score === QUIZ_QUESTIONS.length 
                  ? "¡Excelente trabajo, recluta! Estás listo para el despliegue real en el SDF-1."
                  : "Buen intento. Revisa los archivos históricos y vuelve a intentarlo para mejorar tu rango."}
              </p>
              <button
                onClick={restart}
                className="px-8 py-3 border border-sdf-accent text-sdf-accent font-display text-sm uppercase tracking-widest hover:bg-sdf-accent/10 transition-colors"
              >
                Reiniciar Simulación
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 border-t border-sdf-accent/10 bg-sdf-navy/50">
    <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-3 opacity-50">
        <Box size={24} className="text-sdf-accent" />
        <span className="font-display text-sm tracking-widest">SDF-1 DOCKER PROJECT</span>
      </div>
      <div className="text-center md:text-right space-y-1">
        <p className="text-[10px] font-mono text-sdf-accent/40 uppercase tracking-widest">© 2026 Earth Defense Force • EIT Division</p>
        <p className="text-[10px] font-mono text-sdf-accent/40 uppercase tracking-widest">ISY1101 – Herramientas DevOps</p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen flex flex-col selection:bg-sdf-accent selection:text-sdf-navy">
      <div className="fixed inset-0 pointer-events-none z-[100] border-[20px] border-sdf-navy/20" />
      <div className="fixed inset-0 pointer-events-none z-[100] bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.2)_100%)]" />
      
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden border-b border-sdf-accent/20">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://picsum.photos/seed/robotech/1920/1080?blur=2" 
              alt="SDF-1 Background" 
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-sdf-navy/0 via-sdf-navy/50 to-sdf-navy" />
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-3 py-1 bg-sdf-accent/10 border border-sdf-accent/30 text-sdf-accent font-mono text-[10px] uppercase tracking-[0.3em] mb-6">
                System Initialized • Protocol ISY1101
              </div>
              <h1 className="text-5xl md:text-7xl font-display text-white mb-6 tracking-tighter leading-none">
                INTRODUCCIÓN A LOS <span className="text-sdf-accent">CONTENEDORES</span>
              </h1>
              <p className="text-lg md:text-xl text-sdf-white/60 font-mono mb-10 max-w-2xl mx-auto leading-relaxed">
                Aprende a empaquetar, distribuir y ejecutar aplicaciones con la eficiencia de la tecnología Robotech.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => document.getElementById('command-center')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-sdf-accent text-sdf-navy font-display text-sm uppercase tracking-widest hover:bg-sdf-accent/90 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  Iniciar Entrenamiento <Play size={16} fill="currentColor" />
                </button>
                <button 
                  onClick={() => document.getElementById('combat-simulator')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 border border-sdf-accent text-sdf-accent font-display text-sm uppercase tracking-widest hover:bg-sdf-accent/10 transition-all flex items-center gap-2"
                >
                  Simulador de Combate <Zap size={16} />
                </button>
              </div>
            </motion.div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
            <ChevronLeft className="-rotate-90 text-sdf-accent" size={32} />
          </div>
        </section>

        <div id="command-center">
          <CommandCenter />
        </div>
        
        <HistoricalArchives />
        
        <EngineeringHangar />
        
        <ImageLab />
        
        <FieldDeployment />
        
        <div id="combat-simulator">
          <CombatSimulator />
        </div>
      </main>

      <Footer />
      
      {/* Global HUD Elements */}
      <div className="fixed bottom-4 left-4 z-[60] font-mono text-[8px] text-sdf-accent/30 pointer-events-none hidden lg:block">
        <div>LAT: 35.6895° N</div>
        <div>LONG: 139.6917° E</div>
        <div>ALT: 45000 FT</div>
      </div>
      
      <div className="fixed bottom-4 right-4 z-[60] font-mono text-[8px] text-sdf-accent/30 pointer-events-none hidden lg:block text-right">
        <div>CORE_TEMP: 42°C</div>
        <div>MEMORY_USAGE: 24%</div>
        <div>DOCKER_ENGINE: v24.0.7</div>
      </div>
    </div>
  );
}
