import * as React from "react"

const Progress = ({ value = 0, className, ...props }) => {
  return (
    <div role="progressbar" aria-valuenow={value} className={className} {...props}>
      <div style={{ width: `${value}%` }} className="h-2 rounded-full bg-primary" />
    </div>
  )
}

export { Progress }
