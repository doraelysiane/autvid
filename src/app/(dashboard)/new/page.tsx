"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { UploadCloud, Video, Sparkles, Wand2, Music, Image as ImageIcon, Type } from "lucide-react";
import Link from "next/link";

export default function NewProjectPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Nouveau projet</h1>
        <p className="text-muted-foreground">Importez votre vidéo et configurez le montage automatique.</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-4 mb-8">
        <StepIndicator active={step >= 1} number={1} label="Upload" />
        <div className={`flex-1 h-px ${step >= 2 ? 'bg-primary' : 'bg-border'}`} />
        <StepIndicator active={step >= 2} number={2} label="Configuration" />
      </div>

      <div className="flex-1 bg-card border border-border rounded-3xl p-8 overflow-y-auto">
        {step === 1 ? (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-full flex flex-col items-center justify-center border-2 border-dashed border-border rounded-2xl bg-background/50 hover:bg-muted/50 transition-colors cursor-pointer group"
            onClick={() => setStep(2)}
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Cliquez pour uploader une vidéo</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-6">
              Glissez-déposez votre fichier ici ou cliquez pour parcourir. MP4 ou MOV uniquement.
            </p>
            <Button>Sélectionner un fichier</Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8"
          >
            {/* Niveau de montage */}
            <section>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                1. Niveau de montage
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <LevelCard
                  title="Simple"
                  description="Sous-titres animés et textes d'accroche."
                  icon={<Video className="w-5 h-5" />}
                  selected={true}
                />
                <LevelCard
                  title="Moyen"
                  description="Niveau Simple + Emojis et Effets sonores."
                  icon={<Music className="w-5 h-5" />}
                  selected={false}
                />
                <LevelCard
                  title="Complet"
                  description="Niveau Moyen + B-roll et images."
                  icon={<ImageIcon className="w-5 h-5" />}
                  selected={false}
                />
              </div>
            </section>

            {/* Style des sous-titres */}
            <section>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Type className="w-5 h-5 text-primary" />
                2. Style des sous-titres
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer text-center flex flex-col items-center justify-center h-24">
                  <span className="font-black text-2xl uppercase tracking-tighter text-white drop-shadow-lg" style={{ textShadow: "2px 2px 0 #000" }}>Hormozi</span>
                  <span className="text-xs text-muted-foreground mt-2">Impact & Couleurs</span>
                </div>
                <div className="p-4 rounded-xl border border-border bg-card hover:border-primary/50 cursor-pointer text-center flex flex-col items-center justify-center h-24">
                  <span className="font-semibold text-xl bg-yellow-400 text-black px-2 py-0.5 rounded">MrBeast</span>
                  <span className="text-xs text-muted-foreground mt-2">Dynamique & Fond</span>
                </div>
                <div className="p-4 rounded-xl border border-border bg-card hover:border-primary/50 cursor-pointer text-center flex flex-col items-center justify-center h-24">
                  <span className="font-serif italic text-xl text-white">Cinématique</span>
                  <span className="text-xs text-muted-foreground mt-2">Élégant & Minimaliste</span>
                </div>
              </div>
            </section>

            {/* Format */}
            <section>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-primary" />
                3. Format de sortie
              </h3>
              <div className="flex gap-4">
                <div className="w-24 h-32 rounded-xl border-2 border-primary bg-primary/5 flex items-center justify-center font-medium cursor-pointer">
                  9:16
                </div>
                <div className="w-32 h-32 rounded-xl border border-border bg-card flex items-center justify-center font-medium cursor-pointer hover:border-primary/50 transition-colors">
                  1:1
                </div>
                <div className="w-48 h-32 rounded-xl border border-border bg-card flex items-center justify-center font-medium cursor-pointer hover:border-primary/50 transition-colors">
                  16:9
                </div>
              </div>
            </section>

            <div className="mt-auto pt-6 flex justify-between items-center border-t border-border">
              <Button variant="ghost" onClick={() => setStep(1)}>Retour</Button>
              <Button size="lg" asChild>
                <Link href="/dashboard/project/temp-123">
                  Générer ma vidéo
                  <Sparkles className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function StepIndicator({ active, number, label }: { active: boolean; number: number; label: string }) {
  return (
    <div className={`flex items-center gap-3 ${active ? 'text-foreground' : 'text-muted-foreground'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${active ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
        {number}
      </div>
      <span className="font-medium">{label}</span>
    </div>
  );
}

function LevelCard({ title, description, icon, selected }: { title: string; description: string; icon: React.ReactNode; selected: boolean }) {
  return (
    <div className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${selected ? 'border-primary bg-primary/5' : 'border-border bg-background hover:border-primary/50'}`}>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
        {icon}
      </div>
      <h4 className="font-bold mb-1">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
