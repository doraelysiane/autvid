import { Button } from "@/components/ui/button";
import { Play, Home, Folder, Settings, LogOut, Plus } from "lucide-react";
import Link from "next/link";
import { logout } from "../(auth)/login/actions";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card/50 backdrop-blur-xl flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Play className="w-4 h-4 text-primary-foreground fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight">Autvid</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
          <Button variant="secondary" className="w-full justify-start" asChild>
            <Link href="/dashboard">
              <Home className="mr-2 w-4 h-4" />
              Vue d'ensemble
            </Link>
          </Button>
          <Button variant="ghost" className="w-full justify-start" asChild>
            <Link href="/dashboard/projects">
              <Folder className="mr-2 w-4 h-4" />
              Mes projets
            </Link>
          </Button>
          <Button variant="ghost" className="w-full justify-start" asChild>
            <Link href="/dashboard/settings">
              <Settings className="mr-2 w-4 h-4" />
              Paramètres
            </Link>
          </Button>
        </nav>

        <div className="p-4 border-t border-border">
          <form action={logout}>
            <Button type="submit" variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
              <LogOut className="mr-2 w-4 h-4" />
              Déconnexion
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-16 flex items-center justify-end px-8 border-b border-border bg-card/50 backdrop-blur-xl shrink-0 z-10">
          <Button asChild>
            <Link href="/dashboard/new">
              <Plus className="mr-2 w-4 h-4" />
              Nouveau projet
            </Link>
          </Button>
        </header>
        <div className="flex-1 overflow-y-auto p-8 relative z-0">
          {children}
        </div>
      </main>
    </div>
  );
}
