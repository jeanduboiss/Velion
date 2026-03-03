import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { prisma } from '@/lib/prisma/client'
import { logAudit } from '@/lib/audit'

const BUCKET = 'avatars'

export async function DELETE() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'No autenticado' }, { status: 401 })

  const admin = createAdminClient()

  // List and remove any files for this user
  const { data: files } = await admin.storage.from(BUCKET).list('', {
    search: user.id,
  })

  if (files && files.length > 0) {
    await admin.storage.from(BUCKET).remove(files.map((f) => f.name))
  }

  await prisma.profile.update({
    where: { id: user.id },
    data: { avatar_url: null },
  })

  await logAudit({
    userId: user.id,
    action: 'update',
    entityType: 'profile',
    entityId: user.id,
    metadata: { fields: ['avatar_url'], action: 'removed' },
  })

  return NextResponse.json({ success: true })
}
