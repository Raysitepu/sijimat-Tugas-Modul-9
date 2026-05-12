'use server'
// app/dashboard/actions.js
// Server Action untuk hapus data imam

import { createClient } from '@supabase/supabase-js'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export async function deleteImam(id) {
  const role = cookies().get('session_role')?.value
  if (role !== 'admin') {
    throw new Error('Akses ditolak. Hanya admin yang dapat menghapus data imam.')
  }

  const { error } = await supabase.from('imam').delete().eq('id', id)

  if (error) {
    console.error('Delete error:', error)
    throw new Error('Gagal menghapus data')
  }

  // Refresh data dashboard setelah delete
  revalidatePath('/dashboard')
}
