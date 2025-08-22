import * as React from "react"
import { useForm as useReactForm, FormProvider } from "react-hook-form"

function useForm(options) {
  const methods = useReactForm(options)
  return methods
}

function Form({ children, onSubmit, ...props }) {
  // Expect a FormProvider to be used at a higher level when needed
  return (
    <form onSubmit={onSubmit} {...props}>
      {children}
    </form>
  )
}

export { useForm, Form, FormProvider }
