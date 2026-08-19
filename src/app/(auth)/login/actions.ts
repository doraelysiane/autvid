'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirect('/login?error=Invalid email or password')
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error, data: signupData } = await supabase.auth.signUp(data)

  if (error) {
    redirect('/login?error=Erreur de création de compte')
  }

  // If email confirmation is required, the user won't have a session right away
  if (signupData.user && signupData.user.identities && signupData.user.identities.length === 0) {
    redirect('/login?error=Cet email est déjà utilisé')
  }

  redirect('/login?message=Compte créé ! Vérifiez votre boîte mail pour confirmer, ou désactivez la confirmation d\'email dans Supabase.')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
