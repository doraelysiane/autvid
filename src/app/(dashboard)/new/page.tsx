"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { UploadCloud, Video, Sparkles, Wand2, Music, Image as ImageIcon, Type, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function NewProjectPage() {
  const router = useRouter();
  const supabase = createClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Configuration state
  const [level, setLevel] = useState("simple");
  const [subtitleStyle, setSubtitleStyle] = useState("hormozi");
  const [format, setFormat] = useState("9:16");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    setIsSubmitting(true);

    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error("Not authenticated");

      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${userData.user.id}/${fileName}`;

      // 1. Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('raw_videos')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('raw_videos')
        .getPublicUrl(filePath);

      // 2. Create Project in DB
      const { data: projectData, error: dbError } = await supabase
        .from('projects')
        .insert({
          user_id: userData.user.id,
          title: file.name,
          video_url: publicUrlData.publicUrl,
          edit_level: level,
          subtitle_style: subtitleStyle,
          output_format: format,
          status: 'processing'
        })
        .select()
        .single();

      if (dbError) throw dbError;

      // 3. Create Job in DB to trigger worker
      const { error: jobError } = await supabase
        .from('jobs')
        .insert({
          project_id: projectData.id,
          status: 'pending'
        });

      if (jobError) throw jobError;

      // 4. Redirect to project page
      router.push(`/dashboard/project/${projectData.id}`);
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Une erreur est survenue lors de la création du projet.");
    } finally {
      setIsSubmitting(false);
    }
  };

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

      <div className="flex-1 bg-card border border-border rounded-3xl p-8 overflow-y-auto relative">
        {isSubmitting && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center rounded-3xl">
            <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
            <h3 className="text-xl font-bold">Upload en cours...</h3>
            <p className="text-muted-foreground">Veuillez patienter pendant l'envoi de votre vidéo.</p>
          </div>
        )}

        {step === 1 ? (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-full flex flex-col items-center justify-center border-2 border-dashed border-border rounded-2xl bg-background/50 hover:bg-muted/50 transition-colors cursor-pointer group"
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              accept="video/mp4,video/quicktime" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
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
            <div className="p-4 bg-muted/50 rounded-xl flex items-center justify-between border border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{file?.name}</p>
                  <p className="text-xs text-muted-foreground">{(file!.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setStep(1)}>Modifier</Button>
            </div>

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
                  selected={level === "simple"}
                  onClick={() => setLevel("simple")}
                />
                <LevelCard
                  title="Moyen"
                  description="Niveau Simple + Emojis et Effets sonores."
                  icon={<Music className="w-5 h-5" />}
                  selected={level === "moyen"}
                  onClick={() => setLevel("moyen")}
                />
                <LevelCard
                  title="Complet"
                  description="Niveau Moyen + B-roll et images."
                  icon={<ImageIcon className="w-5 h-5" />}
                  selected={level === "complet"}
                  onClick={() => setLevel("complet")}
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
                <StyleCard 
                  name="Hormozi" 
                  desc="Impact & Couleurs" 
                  selected={subtitleStyle === "hormozi"} 
                  onClick={() => setSubtitleStyle("hormozi")} 
                />
                <StyleCard 
                  name="MrBeast" 
                  desc="Dynamique & Fond" 
                  selected={subtitleStyle === "mrbeast"} 
                  onClick={() => setSubtitleStyle("mrbeast")} 
                />
                <StyleCard 
                  name="Cinématique" 
                  desc="Élégant & Minimaliste" 
                  selected={subtitleStyle === "cinematique"} 
                  onClick={() => setSubtitleStyle("cinematique")} 
                />
              </div>
            </section>

            {/* Format */}
            <section>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-primary" />
                3. Format de sortie
              </h3>
              <div className="flex gap-4">
                <FormatCard format="9:16" selected={format === "9:16"} onClick={() => setFormat("9:16")} />
                <FormatCard format="1:1" selected={format === "1:1"} onClick={() => setFormat("1:1")} />
                <FormatCard format="16:9" selected={format === "16:9"} onClick={() => setFormat("16:9")} />
              </div>
            </section>

            <div className="mt-auto pt-6 flex justify-between items-center border-t border-border">
              <Button variant="ghost" onClick={() => setStep(1)}>Retour</Button>
              <Button size="lg" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? "Création..." : "Générer ma vidéo"}
                {!isSubmitting && <Sparkles className="w-4 h-4 ml-2" />}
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

function LevelCard({ title, description, icon, selected, onClick }: { title: string; description: string; icon: React.ReactNode; selected: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${selected ? 'border-primary bg-primary/5' : 'border-border bg-background hover:border-primary/50'}`}>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
        {icon}
      </div>
      <h4 className="font-bold mb-1">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function StyleCard({ name, desc, selected, onClick }: { name: string; desc: string; selected: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} className={`p-4 rounded-xl border-2 cursor-pointer text-center flex flex-col items-center justify-center h-24 transition-all ${selected ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/50'}`}>
      <span className={`font-bold text-xl ${name === 'Hormozi' ? 'uppercase tracking-tighter text-white drop-shadow-lg' : name === 'MrBeast' ? 'bg-yellow-400 text-black px-2 py-0.5 rounded' : 'font-serif italic text-white'}`} style={name === 'Hormozi' ? { textShadow: "2px 2px 0 #000" } : {}}>
        {name}
      </span>
      <span className="text-xs text-muted-foreground mt-2">{desc}</span>
    </div>
  );
}

function FormatCard({ format, selected, onClick }: { format: string; selected: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} className={`w-24 h-32 rounded-xl border-2 flex items-center justify-center font-medium cursor-pointer transition-all ${selected ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/50'} ${format === '1:1' ? 'w-32' : format === '16:9' ? 'w-48' : ''}`}>
      {format}
    </div>
  );
}
