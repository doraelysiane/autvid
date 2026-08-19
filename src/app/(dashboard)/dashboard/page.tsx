"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Plus, Video, Clock, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Bonjour, Créateur 👋</h1>
        <p className="text-muted-foreground">Voici l'état de vos derniers projets de montage.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Vidéos générées" value="12" icon={<Video className="w-4 h-4" />} />
        <StatCard title="Temps gagné" value="~24h" icon={<Clock className="w-4 h-4" />} />
        <StatCard title="Crédits restants" value="45 min" icon={<CheckCircle2 className="w-4 h-4" />} />
      </div>

      <div className="flex flex-col gap-4 mt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Projets récents</h2>
          <Button variant="ghost" asChild>
            <Link href="/dashboard/projects">Voir tout</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Empty state for now since we don't have DB connected */}
          <div className="col-span-full py-12 flex flex-col items-center justify-center border border-dashed border-border rounded-2xl bg-card/30">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Video className="w-6 h-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-1">Aucun projet</h3>
            <p className="text-sm text-muted-foreground mb-6 text-center max-w-md">
              Vous n'avez pas encore créé de projet. Lancez votre premier montage automatique dès maintenant.
            </p>
            <Button asChild>
              <Link href="/dashboard/new">
                <Plus className="mr-2 w-4 h-4" />
                Créer un projet
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-2">
      <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
        {icon}
        {title}
      </div>
      <div className="text-3xl font-bold">{value}</div>
    </div>
  );
}
