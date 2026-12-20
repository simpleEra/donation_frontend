'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface PhotoGalleryDialogProps {
  photos: string[] | null
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
}

/** Full-screen photo viewer with previous/next controls and keyboard arrows. */
export function PhotoGalleryDialog({ photos, open, onOpenChange, title = 'Donation Photos' }: PhotoGalleryDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* Keyed by the photo set so each opening starts at the first photo */}
      {open && <GalleryContent key={photos?.join('|') ?? ''} photos={photos} title={title} onClose={() => onOpenChange(false)} />}
    </Dialog>
  )
}

function GalleryContent({ photos, title, onClose }: { photos: string[] | null; title: string; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const count = photos?.length ?? 0

  const prev = () => setIndex((i) => (i - 1 + count) % count)
  const next = () => setIndex((i) => (i + 1) % count)

  return (
      <DialogContent
        showCloseButton={false}
        className="overflow-hidden border-none bg-black/95 p-0 sm:max-w-4xl"
        onKeyDown={(e) => {
          if (count < 2) return
          if (e.key === 'ArrowLeft') prev()
          if (e.key === 'ArrowRight') next()
        }}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div className="relative flex min-h-[320px] items-center justify-center sm:min-h-[500px]">
          {photos && count > 0 && (
            <>
              <img
                src={photos[index]}
                alt={`${title} ${index + 1}`}
                className="max-h-[80vh] max-w-full object-contain"
              />
              {count > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white"
                    onClick={prev}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="size-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white"
                    onClick={next}
                    aria-label="Next photo"
                  >
                    <ChevronRight className="size-5" />
                  </Button>
                </>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-3 top-3 rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white"
                onClick={onClose}
                aria-label="Close"
              >
                <X className="size-5" />
              </Button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur">
                {index + 1} / {count}
              </div>
            </>
          )}
        </div>
      </DialogContent>
  )
}
