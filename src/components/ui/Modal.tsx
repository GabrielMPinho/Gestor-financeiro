import type { ReactNode } from 'react'
import { X } from '@lucide/react'
import { Button } from './Button'

type ModalProps = {
  children: ReactNode
  description?: string
  onClose: () => void
  open: boolean
  size?: 'md' | 'lg'
  title: string
}

export function Modal({ children, description, onClose, open, size = 'md', title }: ModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm sm:items-center">
      <button className="absolute inset-0 h-full w-full cursor-default" aria-label="Fechar modal" onClick={onClose} />
      <section
        role="dialog"
        aria-modal="true"
        className={`panel relative max-h-[92vh] w-full overflow-y-auto p-5 ${size === 'lg' ? 'max-w-3xl' : 'max-w-xl'}`}
      >
        <header className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">{title}</h2>
            {description ? <p className="mt-1 text-sm text-slate-400">{description}</p> : null}
          </div>
          <Button variant="ghost" size="sm" aria-label="Fechar modal" icon={<X className="h-4 w-4" />} onClick={onClose} />
        </header>
        {children}
      </section>
    </div>
  )
}
