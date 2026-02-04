"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  garmentType: z.string().min(1, "Please select a garment type."),
  fabricPreference: z.string().optional(),
  measurements: z.string().min(10, "Please provide your measurements or sizing details."),
  styleDescription: z.string().min(10, "Please describe the style you want."),
})

export default function CustomOrderPage() {
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      garmentType: "",
      fabricPreference: "",
      measurements: "",
      styleDescription: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Request Submitted!",
      description: "Thank you for your custom order request. We will get back to you shortly.",
    })
    form.reset()
  }

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Bespoke Tailoring</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Bring your vision to life. Fill out the form below to start your custom tailoring journey with us.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Adaobi Chukwu" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                        <Input placeholder="your.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., +234 801 234 5678" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="garmentType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type of Garment</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select what you'd like us to make" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="dress">Dress</SelectItem>
                      <SelectItem value="kaftan">Kaftan</SelectItem>
                      <SelectItem value="agbada">Àgbàdá</SelectItem>
                      <SelectItem value="suit">Suit</SelectItem>
                      <SelectItem value="trousers">Trousers / Skirt</SelectItem>
                      <SelectItem value="corporate-set">Corporate Wear (Set)</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fabricPreference"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fabric Preference (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Silk, Ankara, Lace, or 'I'm open to suggestions'" {...field} />
                  </FormControl>
                  <FormDescription>
                    Let us know if you have a specific fabric in mind.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="measurements"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Measurements</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Please provide detailed measurements (e.g., Bust, Waist, Hips, Sleeve length) or your standard dress size."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    The more detail, the better the fit. We can also schedule a virtual measurement session.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="styleDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Style Description & Inspiration</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the design you have in mind. You can mention colors, cut, and any special details. Feel free to reference styles you've seen."
                      className="min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    You will be able to upload inspiration images after we contact you.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full">Submit Request</Button>
          </form>
        </Form>
      </div>
    </div>
  )
}
