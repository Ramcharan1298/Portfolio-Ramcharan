import * as React from "react"

// Minimal passthroughs to satisfy imports used across the codebase.
const TooltipProvider = ({ children }) => <>{children}</>

const Tooltip = ({ children }) => <>{children}</>

const TooltipTrigger = ({ children, asChild, ...props }) => {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, props)
  }
  return <span {...props}>{children}</span>
}

const TooltipContent = ({ children, ...props }) => <div {...props}>{children}</div>

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
