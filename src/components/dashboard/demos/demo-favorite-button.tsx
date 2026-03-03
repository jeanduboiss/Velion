'use client'

import { useState, useTransition } from 'react'
import { Heart } from 'lucide-react'
import { toggleFavorite } from '@/lib/actions/demos'
import { cn } from '@/lib/utils'

interface DemoFavoriteButtonProps {
  demoId: string
  initialFavorited: boolean
}

export function DemoFavoriteButton({
  demoId,
  initialFavorited,
}: DemoFavoriteButtonProps) {
  const [favorited, setFavorited] = useState(initialFavorited)
  const [isPending, startTransition] = useTransition()

  function handleToggle() {
    // Optimistic update
    setFavorited((prev) => !prev)

    startTransition(async () => {
      try {
        const result = await toggleFavorite(demoId)
        setFavorited(result.favorited)
      } catch {
        // Revert on error
        setFavorited((prev) => !prev)
      }
    })
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending}
      className={cn(
        'flex h-9 w-9 items-center justify-center rounded-xl transition-all',
        'hover:bg-white/[0.08]',
        isPending && 'opacity-50 cursor-not-allowed',
        favorited
          ? 'accent-gradient-text'
          : 'text-white/30 hover:text-white/60'
      )}
      aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart
        className={cn('h-5 w-5 transition-all', favorited && 'fill-current')}
      />
    </button>
  )
}
