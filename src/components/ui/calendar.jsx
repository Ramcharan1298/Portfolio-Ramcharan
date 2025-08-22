import * as React from "react"
import * as CalendarPrimitive from "@radix-ui/react-calendar"
import { cn } from "@/lib/utils"

const Calendar = CalendarPrimitive.Root

const CalendarHeader = ({ className, ...props }) => (
  <div className={cn("flex items-center p-2", className)} {...props} />
)

const CalendarTitle = ({ className, ...props }) => (
  <div className={cn("text-sm font-medium", className)} {...props} />
)

const CalendarDay = React.forwardRef(({ className, ...props }, ref) => (
  <CalendarPrimitive.Day
    ref={ref}
    className={cn(
      "h-8 w-8 p-0 font-normal text-sm aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:font-medium",
      className
    )}
    {...props}
  />
))
CalendarDay.displayName = "CalendarDay"

export { Calendar, CalendarHeader, CalendarTitle, CalendarDay }
