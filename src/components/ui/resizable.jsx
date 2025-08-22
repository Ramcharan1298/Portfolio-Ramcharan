import * as React from "react"
import { Rnd } from "react-rnd"

function Resizable({ children, className, ...props }) {
  return (
    <Rnd className={className} {...props}>
      {children}
    </Rnd>
  )
}

export { Resizable }
