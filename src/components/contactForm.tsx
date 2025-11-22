"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "El nombre debe tener al menos 2 caracteres.",
  }),
  email: z.string().email({
    message: "Por favor ingresa un email válido.",
  }),
  subject: z.string().min(5, {
    message: "El asunto debe tener al menos 5 caracteres.",
  }),
  message: z.string().min(10, {
    message: "El mensaje debe tener al menos 10 caracteres.",
  }),
})

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simular envío (aquí puedes integrar con tu backend o servicio de email)
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      console.log(values)
      setSubmitStatus('success')
      form.reset()
    } catch (error) {
      console.error(error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre</FormLabel>
              <FormControl>
                <Input placeholder="Tu nombre completo" {...field} />
              </FormControl>
              <FormMessage className="text-gray-900 font-semibold text-sm" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="tu@email.com" {...field} />
              </FormControl>
              <FormMessage className="text-gray-900 font-semibold text-sm" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Asunto</FormLabel>
              <FormControl>
                <Input placeholder="¿Sobre qué quieres hablar?" {...field} />
              </FormControl>
              <FormMessage className="text-gray-900 font-semibold text-sm" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mensaje</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Escribe tu mensaje aquí..."
                  className="min-h-[180px]"
                  {...field}
                />
              </FormControl>
              <FormDescription className="text-gray-700 font-medium text-sm">
                Cuéntame sobre tu proyecto o idea
              </FormDescription>
              <FormMessage className="text-gray-900 font-semibold text-sm" />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
        </Button>

        {submitStatus === 'success' && (
          <div className="bg-green-100 border-2 border-gray-900 text-gray-900 p-4 rounded-md font-bold">
            ✓ ¡Mensaje enviado con éxito! Te responderé pronto.
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="bg-red-100 border-2 border-gray-900 text-gray-900 p-4 rounded-md font-bold">
            ✗ Hubo un error al enviar el mensaje. Por favor intenta de nuevo.
          </div>
        )}
      </form>
    </Form>
  )
}