import { useMemo, useState } from 'react'
import { format, startOfWeek, subDays, addDays } from 'date-fns'
import { cn } from '@/lib/utils'
import type { HabitLogResponse } from './HabitLog.types'

interface HabitHeatmapProps {
  logs: HabitLogResponse[]
  weeks?: number
}

interface DayCell {
  date: Date
  dateKey: string
  completed: boolean | null // null = no log at all
  streak: number
}

const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

function intensityClass(cell: DayCell): string {
  if (cell.completed === null) return 'bg-surface-hover border border-border/60'
  if (cell.completed === false) return 'bg-danger/25 border border-danger/30'
  if (cell.streak >= 14) return 'bg-gold border border-gold'
  if (cell.streak >= 7) return 'bg-gold/75 border border-gold/80'
  if (cell.streak >= 3) return 'bg-gold/50 border border-gold/60'
  return 'bg-gold/25 border border-gold/40'
}

export function HabitHeatmap({ logs, weeks = 53 }: HabitHeatmapProps) {
  const [hovered, setHovered] = useState<DayCell | null>(null)

  const logsByDate = useMemo(() => {
    const map = new Map<string, boolean>()
    for (const log of logs) {
      map.set(log.logDate, log.completed)
    }
    return map
  }, [logs])

  const columns = useMemo(() => {
    const totalDays = weeks * 7
    const today = new Date()
    const gridStart = startOfWeek(subDays(today, totalDays - 1), { weekStartsOn: 0 })

    const allDays: DayCell[] = []
    let runningStreak = 0

    for (let i = 0; i < totalDays + 7; i++) {
      const date = addDays(gridStart, i)
      if (date > today) break
      const dateKey = format(date, 'yyyy-MM-dd')
      const completed = logsByDate.has(dateKey) ? logsByDate.get(dateKey)! : null

      if (completed === true) {
        runningStreak += 1
      } else {
        runningStreak = 0
      }

      allDays.push({ date, dateKey, completed, streak: runningStreak })
    }

    const cols: DayCell[][] = []
    for (let i = 0; i < allDays.length; i += 7) {
      cols.push(allDays.slice(i, i + 7))
    }
    return cols
  }, [logsByDate, weeks])

  const monthLabels = useMemo(() => {
    const labels: { index: number; label: string }[] = []
    let lastMonth = -1
    columns.forEach((col, i) => {
      const firstDay = col[0]
      if (!firstDay) return
      const month = firstDay.date.getMonth()
      if (month !== lastMonth) {
        labels.push({ index: i, label: format(firstDay.date, 'MMM') })
        lastMonth = month
      }
    })
    return labels
  }, [columns])

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="inline-flex flex-col gap-2" style={{ minWidth: columns.length * 14 + 32 }}>
        {/* Month labels */}
        <div className="relative h-4 pl-6">
          {monthLabels.map((m) => (
            <span
              key={m.index}
              className="absolute text-[10px] text-text-secondary"
              style={{ left: m.index * 14 }}
            >
              {m.label}
            </span>
          ))}
        </div>

        <div className="flex gap-1">
          {/* Weekday labels */}
          <div className="flex flex-col gap-1 pr-1">
            {WEEKDAY_LABELS.map((label, i) => (
              <span key={i} className="flex h-3 items-center text-[9px] leading-none text-text-secondary">
                {label}
              </span>
            ))}
          </div>

          {/* Grid */}
          <div className="flex gap-1">
            {columns.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-1">
                {col.map((cell) => (
                  <button
                    key={cell.dateKey}
                    type="button"
                    onMouseEnter={() => setHovered(cell)}
                    onMouseLeave={() => setHovered((h) => (h?.dateKey === cell.dateKey ? null : h))}
                    className={cn('h-3 w-3 rounded-[3px] transition-transform hover:scale-125', intensityClass(cell))}
                    aria-label={`${format(cell.date, 'MMM d, yyyy')}: ${
                      cell.completed === null ? 'no entry' : cell.completed ? 'completed' : 'not completed'
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend + hover detail */}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 pl-6 text-xs text-text-secondary">
          <span>
            {hovered ? (
              <>
                <span className="text-text">{format(hovered.date, 'EEE, MMM d, yyyy')}</span>
                {' — '}
                {hovered.completed === null
                  ? 'no entry'
                  : hovered.completed
                    ? `completed${hovered.streak > 1 ? ` (streak of ${hovered.streak})` : ''}`
                    : 'not completed'}
              </>
            ) : (
              'Hover a day for details'
            )}
          </span>
          <span className="flex items-center gap-1">
            Less
            <span className="h-3 w-3 rounded-[3px] bg-surface-hover border border-border/60" />
            <span className="h-3 w-3 rounded-[3px] bg-gold/25 border border-gold/40" />
            <span className="h-3 w-3 rounded-[3px] bg-gold/50 border border-gold/60" />
            <span className="h-3 w-3 rounded-[3px] bg-gold/75 border border-gold/80" />
            <span className="h-3 w-3 rounded-[3px] bg-gold border border-gold" />
            More
          </span>
        </div>
      </div>
    </div>
  )
}
