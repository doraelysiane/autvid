"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Play, Share2, CheckCircle2, Loader2, Sparkles } from "lucide-react";

// Mock des étapes de traitement
const steps = [
  { id: "transcription", label: "Transcription audio" },
  { id: "subtitles", label: "Génération des sous-titres" },
  { id: "effects", label: "Ajout des effets sonores et visuels" },
  { id: "render", label: "Rendu vidéo final" },
];

export default function ProjectPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Simulation du traitement en temps réel (Supabase Realtime)
  useEffect(() => {
    if (isFinished) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        setIsFinished(true);
        clearInterval(interval);
        return prev;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isFinished]);

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Projet #1284</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            Niveau Complet • Format 9:16
          </p>
        </div>
        
        {isFinished && (
          <div className="flex gap-3">
            <Button variant="outline">
              <Share2 className="mr-2 w-4 h-4" />
              Partager
            </Button>
            <Button>
              <Download className="mr-2 w-4 h-4" />
              Télécharger
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lecteur Vidéo (ou placeholder de chargement) */}
        <div className="lg:col-span-2 rounded-2xl bg-black border border-border overflow-hidden aspect-[9/16] max-h-[70vh] mx-auto lg:mx-0 w-full lg:w-auto relative flex items-center justify-center shadow-2xl">
          {isFinished ? (
            <div className="w-full h-full relative group">
              {/* Fake video thumbnail */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-2xl uppercase italic drop-shadow-md">
                  LE SECRET DU SUCCÈS 🚀
                </h3>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" 
                alt="Video Thumbnail" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button className="w-16 h-16 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 ml-1 fill-current" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 p-8 text-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              >
                <Sparkles className="w-12 h-12 text-primary opacity-50" />
              </motion.div>
              <div>
                <h3 className="text-xl font-bold mb-2">Montage en cours...</h3>
                <p className="text-muted-foreground max-w-sm">
                  L'IA analyse votre vidéo et applique les effets. Vous pouvez quitter cette page, le montage continue en arrière-plan.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Panneau de statut (Realtime) */}
        <div className="rounded-2xl border border-border bg-card p-6 h-fit">
          <h3 className="font-semibold text-lg mb-6">Statut du traitement</h3>
          
          <div className="flex flex-col gap-6">
            {steps.map((step, index) => {
              const isActive = index === currentStep && !isFinished;
              const isPast = index < currentStep || isFinished;
              
              return (
                <div key={step.id} className="flex gap-4 relative">
                  {/* Ligne de connexion */}
                  {index < steps.length - 1 && (
                    <div className={`absolute top-8 left-3.5 w-0.5 h-full -translate-x-1/2 ${isPast ? 'bg-primary' : 'bg-border'}`} />
                  )}
                  
                  {/* Icône de statut */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors ${
                    isPast ? 'bg-primary text-primary-foreground' : 
                    isActive ? 'border-2 border-primary bg-background text-primary' : 
                    'border-2 border-muted bg-background text-muted-foreground'
                  }`}>
                    {isPast ? <CheckCircle2 className="w-4 h-4" /> : 
                     isActive ? <Loader2 className="w-4 h-4 animate-spin" /> : 
                     <span className="text-xs font-medium">{index + 1}</span>}
                  </div>
                  
                  {/* Texte */}
                  <div className={`pt-0.5 ${isActive ? 'text-foreground font-medium' : isPast ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step.label}
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="text-xs text-primary mt-1"
                      >
                        En cours...
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          {isFinished && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium flex gap-2 items-center"
            >
              <CheckCircle2 className="w-4 h-4" />
              Vidéo prête à être publiée !
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
