import { login, signup } from './actions'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import Link from 'next/link'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { error, message, mode } = await searchParams;
  const isLogin = mode === 'login';

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-2">
            <Play className="w-6 h-6 text-primary-foreground fill-current" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isLogin ? 'Connexion' : 'Créer un compte'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isLogin 
              ? 'Connectez-vous pour accéder à vos projets' 
              : 'Créez votre compte gratuit pour commencer à monter'}
          </p>
        </div>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="vous@exemple.com"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-medium">Mot de passe</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          
          {error && <p className="text-sm text-destructive">{error}</p>}
          {message && <p className="text-sm text-green-500">{message}</p>}
          
          <div className="flex flex-col gap-4 mt-4">
            <Button type="submit" formAction={isLogin ? login : signup} className="w-full">
              {isLogin ? 'Se connecter' : 'Créer mon compte'}
            </Button>
            
            <div className="text-center text-sm">
              {isLogin ? (
                <p className="text-muted-foreground">
                  Pas encore de compte ?{' '}
                  <Link href="/login?mode=signup" className="text-primary hover:underline">
                    S'inscrire
                  </Link>
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Déjà un compte ?{' '}
                  <Link href="/login?mode=login" className="text-primary hover:underline">
                    Se connecter
                  </Link>
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
