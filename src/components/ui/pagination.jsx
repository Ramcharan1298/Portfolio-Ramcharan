import * as React from "react"
import { cn } from "@/lib/utils"

const Pagination = ({ page = 1, total = 1, onChange }) => {
  const prev = () => onChange && onChange(Math.max(1, page - 1))
  const next = () => onChange && onChange(Math.min(total, page + 1))

  return (
    <div className="inline-flex items-center gap-2">
      <button onClick={prev} disabled={page <= 1} className={cn("px-3 py-1 rounded-md bg-muted")}>Prev</button>
      <span className="px-2">{page} / {total}</span>
      <button onClick={next} disabled={page >= total} className={cn("px-3 py-1 rounded-md bg-muted")}>Next</button>
    </div>
  )
}

export { Pagination }
