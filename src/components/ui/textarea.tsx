import * as React from 'react'
import { cn } from '@/lib/utils'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean
  /** Grow the textarea's height to fit its content instead of showing an internal scrollbar. */
  autoResize?: boolean
  /** Cap auto-resize growth (px). Content beyond this scrolls internally. */
  maxHeight?: number
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, autoResize = true, maxHeight = 360, onInput, ...props }, forwardedRef) => {
    const innerRef = React.useRef<HTMLTextAreaElement | null>(null)

    const resize = React.useCallback(
      (el: HTMLTextAreaElement) => {
        if (!autoResize) return
        el.style.height = 'auto'
        const next = Math.min(el.scrollHeight, maxHeight)
        el.style.height = `${next}px`
        el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden'
      },
      [autoResize, maxHeight]
    )

    React.useEffect(() => {
      if (innerRef.current) resize(innerRef.current)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
      <textarea
        ref={(node) => {
          innerRef.current = node
          if (typeof forwardedRef === 'function') forwardedRef(node)
          else if (forwardedRef) forwardedRef.current = node
        }}
        onInput={(e) => {
          resize(e.currentTarget)
          onInput?.(e)
        }}
        rows={3}
        className={cn(
          // base
          'flex w-full min-h-[92px] rounded-md border bg-surface/60 px-3.5 py-2.5 text-sm leading-relaxed text-text',
          'shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]',
          // placeholder + selection
          'placeholder:text-text-secondary/60',
          // smooth interaction states
          'transition-[border-color,box-shadow,background-color] duration-200',
          'hover:bg-surface',
          'focus-visible:outline-none focus-visible:bg-surface focus-visible:border-gold',
          'focus-visible:shadow-[inset_0_1px_2px_rgba(0,0,0,0.1),0_0_0_3px_var(--color-gold-muted)]',
          'disabled:cursor-not-allowed disabled:opacity-50',
          autoResize ? 'resize-none overflow-hidden' : 'resize-y',
          invalid
            ? 'border-danger focus-visible:border-danger focus-visible:shadow-[inset_0_1px_2px_rgba(0,0,0,0.1),0_0_0_3px_rgba(229,72,77,0.16)]'
            : 'border-border',
          className
        )}
        {...props}
      />
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea }
