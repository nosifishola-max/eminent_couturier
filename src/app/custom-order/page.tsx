"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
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
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { BRAND_NAME } from "@/lib/constants"


const formSchema = z.object({
  // Section 1
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  phone: z.string().min(10, "Please enter a valid WhatsApp phone number."),
  email: z.string().email("Please enter a valid email address.").optional().or(z.literal('')),
  deliveryAddress: z.string().min(10, "Please enter a valid delivery address."),
  gender: z.enum(["male", "female"], { required_error: "Please select a gender." }),

  // Section 2
  outfitType: z.string({ required_error: "Please select an outfit type." }),
  otherOutfitType: z.string().optional(),
  fitPreference: z.enum(["slim", "regular", "classic"], { required_error: "Please select a fit preference." }),
  sleeveStyle: z.enum(["short", "long", "none"], { required_error: "Please select a sleeve style." }),
  trouserStyle: z.enum(["straight", "slim", "wide", "with_cuff", "without_cuff"]).optional(),

  // Section 3
  neck: z.string().optional(),
  shoulder: z.string().optional(),
  chest: z.string().optional(),
  bust: z.string().optional(),
  underBust: z.string().optional(),
  armhole: z.string().optional(),
  sleeveLength: z.string().optional(),
  bicep: z.string().optional(),
  wrist: z.string().optional(),
  topLength: z.string().optional(),
  waist: z.string().optional(),
  hip: z.string().optional(),
  thigh: z.string().optional(),
  knee: z.string().optional(),
  ankle: z.string().optional(),
  trouserLength: z.string().optional(),

  // Section 4
  fabricProvidedBy: z.enum(["customer", "tailor"], { required_error: "Please specify who provides the fabric." }),
  fabricType: z.string({ required_error: "Please select a fabric type." }),
  otherFabricType: z.string().optional(),
  colorPreference: z.string().optional(),
  designReference: z.any().optional(),
  designInstructions: z.string().optional(),

  // Section 5
  deliveryDate: z.date().optional(),
  urgency: z.enum(["normal", "urgent"], { required_error: "Please select an urgency level." }),

  // Section 6
  specialBodyFeatures: z.string().optional(),
  comfortNotes: z.string().optional(),

  // Section 7
  confirmMeasurements: z.boolean().refine(val => val === true, { message: "You must confirm that your measurements are accurate." }),
  agreeToTerms: z.boolean().refine(val => val === true, { message: "You must agree to the terms and conditions." }),
})
.refine(data => {
    if (data.outfitType === 'other') {
        return !!data.otherOutfitType && data.otherOutfitType.length > 0;
    }
    return true;
}, {
    message: "Please specify the outfit type",
    path: ["otherOutfitType"],
})
.refine(data => {
    if (data.fabricType === 'other') {
        return !!data.otherFabricType && data.otherFabricType.length > 0;
    }
    return true;
}, {
    message: "Please specify the fabric type",
    path: ["otherFabricType"],
});

type FormValues = z.infer<typeof formSchema>

export default function CustomOrderPage() {
  const { toast } = useToast()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      deliveryAddress: "",
      otherOutfitType: "",
      neck: "",
      shoulder: "",
      chest: "",
      bust: "",
      underBust: "",
      armhole: "",
      sleeveLength: "",
      bicep: "",
      wrist: "",
      topLength: "",
      waist: "",
      hip: "",
      thigh: "",
      knee: "",
      ankle: "",
      trouserLength: "",
      otherFabricType: "",
      colorPreference: "",
      designInstructions: "",
      specialBodyFeatures: "",
      comfortNotes: "",
      confirmMeasurements: false,
      agreeToTerms: false,
    },
  })

  const gender = form.watch("gender");
  const outfitType = form.watch("outfitType");
  const fabricType = form.watch("fabricType");

  function onSubmit(values: FormValues) {
    const measurementParts = [
      `*Bespoke Tailoring Order - ${values.fullName}*`,
      "",
      "*SECTION 1: CUSTOMER INFORMATION*",
      `- Full Name: ${values.fullName}`,
      `- Phone: ${values.phone}`,
      `- Email: ${values.email || 'N/A'}`,
      `- Delivery Address: ${values.deliveryAddress}`,
      `- Gender: ${values.gender}`,
      "",
      "*SECTION 2: OUTFIT DETAILS*",
      `- Outfit Type: ${values.outfitType === 'other' ? values.otherOutfitType : values.outfitType}`,
      `- Fit Preference: ${values.fitPreference}`,
      `- Sleeve Style: ${values.sleeveStyle}`,
      `- Trouser Style: ${values.trouserStyle || 'N/A'}`,
      "",
      "*SECTION 3: BODY MEASUREMENTS (in inches)*",
      "*Upper Body*",
      `- Neck: ${values.neck || 'N/A'}`,
      `- Shoulder: ${values.shoulder || 'N/A'}`,
      `- Chest: ${values.chest || 'N/A'}`,
      gender === 'female' && `- Bust: ${values.bust || 'N/A'}`,
      gender === 'female' && `- Under Bust: ${values.underBust || 'N/A'}`,
      `- Armhole: ${values.armhole || 'N/A'}`,
      `- Sleeve Length: ${values.sleeveLength || 'N/A'}`,
      `- Bicep: ${values.bicep || 'N/A'}`,
      `- Wrist: ${values.wrist || 'N/A'}`,
      `- Top Length: ${values.topLength || 'N/A'}`,
      "",
      "*Lower Body*",
      `- Waist: ${values.waist || 'N/A'}`,
      `- Hip: ${values.hip || 'N/A'}`,
      `- Thigh: ${values.thigh || 'N/A'}`,
      `- Knee: ${values.knee || 'N/A'}`,
      `- Ankle: ${values.ankle || 'N/A'}`,
      `- Trouser Length: ${values.trouserLength || 'N/A'}`,
      "",
      "*SECTION 4: FABRIC & DESIGN*",
      `- Fabric Provided By: ${values.fabricProvidedBy}`,
      `- Fabric Type: ${values.fabricType === 'other' ? values.otherFabricType : values.fabricType}`,
      `- Color Preference: ${values.colorPreference || 'N/A'}`,
      `- Design Instructions: ${values.designInstructions || 'N/A'}`,
      values.designReference?.[0] && `(Customer will send design reference image in chat)`,
      "",
      "*SECTION 5: DELIVERY & TIMELINE*",
      `- Preferred Delivery Date: ${values.deliveryDate ? format(values.deliveryDate, "PPP") : "Not specified"}`,
      `- Urgency: ${values.urgency}`,
      "",
      "*SECTION 6: ADDITIONAL NOTES*",
      `- Special Body Features: ${values.specialBodyFeatures || 'N/A'}`,
      `- Comfort Notes: ${values.comfortNotes || 'N/A'}`,
      "",
      "---",
      `This order was submitted via the ${BRAND_NAME} website.`
    ];

    const message = measurementParts.filter(Boolean).join('\n');
    const whatsAppNumber = "2348102134389";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    toast({
      title: "Redirecting to WhatsApp! 🚀",
      description: "Your measurements have been prepared. Please send the message in WhatsApp.",
    })
    form.reset();
  }

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Bespoke Tailoring Measurement Form</h1>
        <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">
          Bring your vision to life. Please fill out the form below with as much detail as possible to start your custom tailoring journey with us.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
            
            {/* Section 1: Customer Information */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold font-headline">📌 Section 1: Customer Information</h2>
                <Separator />
                <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl><Input placeholder="e.g., Adaobi Chukwu" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Phone Number (WhatsApp preferred)</FormLabel>
                            <FormControl><Input placeholder="e.g., +234 801 234 5678" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email Address (optional)</FormLabel>
                        <FormControl><Input type="email" placeholder="your.email@example.com" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="deliveryAddress" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Location / Delivery Address</FormLabel>
                        <FormControl><Input placeholder="Your full delivery address" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="gender" render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormLabel>Gender</FormLabel>
                        <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-8">
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl><RadioGroupItem value="male" /></FormControl>
                                    <FormLabel className="font-normal">Male</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl><RadioGroupItem value="female" /></FormControl>
                                    <FormLabel className="font-normal">Female</FormLabel>
                                </FormItem>
                            </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>

            {/* Section 2: Outfit Details */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold font-headline">👕 Section 2: Outfit Details</h2>
                <Separator />
                <FormField control={form.control} name="outfitType" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Outfit Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select one..." /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="kaftan">Kaftan</SelectItem>
                                <SelectItem value="suit">Suit</SelectItem>
                                <SelectItem value="agbada">Àgbàdá</SelectItem>
                                <SelectItem value="senator">Senator Wear</SelectItem>
                                <SelectItem value="vintage">Vintage Outfit</SelectItem>
                                <SelectItem value="corporate">Corporate Wear</SelectItem>
                                <SelectItem value="native">Native / Traditional Wear</SelectItem>
                                <SelectItem value="casual">Casual Wear</SelectItem>
                                <SelectItem value="other">Other (please specify)</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                {outfitType === 'other' && (
                    <FormField control={form.control} name="otherOutfitType" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Specify Outfit Type</FormLabel>
                            <FormControl><Input placeholder="e.g., Jumpsuit" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                )}
                <div className="grid md:grid-cols-3 gap-6">
                    <FormField control={form.control} name="fitPreference" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Fit Preference</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select fit..." /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="slim">Slim Fit</SelectItem>
                                    <SelectItem value="regular">Regular Fit</SelectItem>
                                    <SelectItem value="classic">Free / Classic Fit</SelectItem>
                                </SelectContent>
                            </Select><FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="sleeveStyle" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Sleeve Style</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select sleeve..." /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="short">Short Sleeve</SelectItem>
                                    <SelectItem value="long">Long Sleeve</SelectItem>
                                    <SelectItem value="none">No Sleeve</SelectItem>
                                </SelectContent>
                            </Select><FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="trouserStyle" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Trouser Style</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="If applicable..." /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="straight">Straight Cut</SelectItem>
                                    <SelectItem value="slim">Slim Cut</SelectItem>
                                    <SelectItem value="wide">Wide Leg</SelectItem>
                                    <SelectItem value="with_cuff">With Cuff</SelectItem>
                                    <SelectItem value="without_cuff">Without Cuff</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormDescription>Select if your outfit includes trousers.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
            </div>

            {/* Section 3: Body Measurements */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold font-headline">📏 Section 3: Body Measurements (in inches)</h2>
                <Separator />
                <h3 className="text-lg font-semibold">Upper Body</h3>
                <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
                    <FormField control={form.control} name="neck" render={({ field }) => (<FormItem><FormLabel>Neck</FormLabel><FormControl><Input placeholder='e.g., 16.5"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="shoulder" render={({ field }) => (<FormItem><FormLabel>Shoulder</FormLabel><FormControl><Input placeholder='e.g., 18"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="chest" render={({ field }) => (<FormItem><FormLabel>Chest</FormLabel><FormControl><Input placeholder='e.g., 42"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    {gender === 'female' && (
                        <FormField control={form.control} name="bust" render={({ field }) => (<FormItem><FormLabel>Bust (for female)</FormLabel><FormControl><Input placeholder='e.g., 38"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    )}
                    {gender === 'female' && (
                         <FormField control={form.control} name="underBust" render={({ field }) => (<FormItem><FormLabel>Under Bust (for female)</FormLabel><FormControl><Input placeholder='e.g., 34"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    )}
                    <FormField control={form.control} name="armhole" render={({ field }) => (<FormItem><FormLabel>Armhole</FormLabel><FormControl><Input placeholder='e.g., 19"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="sleeveLength" render={({ field }) => (<FormItem><FormLabel>Sleeve Length</FormLabel><FormControl><Input placeholder='e.g., 25"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="bicep" render={({ field }) => (<FormItem><FormLabel>Bicep</FormLabel><FormControl><Input placeholder='e.g., 14"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="wrist" render={({ field }) => (<FormItem><FormLabel>Wrist</FormLabel><FormControl><Input placeholder='e.g., 8"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="topLength" render={({ field }) => (<FormItem><FormLabel>Top Length</FormLabel><FormControl><Input placeholder='e.g., 32"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                 <h3 className="text-lg font-semibold pt-4">Lower Body</h3>
                <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
                    <FormField control={form.control} name="waist" render={({ field }) => (<FormItem><FormLabel>Waist</FormLabel><FormControl><Input placeholder='e.g., 36"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="hip" render={({ field }) => (<FormItem><FormLabel>Hip</FormLabel><FormControl><Input placeholder='e.g., 44"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="thigh" render={({ field }) => (<FormItem><FormLabel>Thigh</FormLabel><FormControl><Input placeholder='e.g., 24"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="knee" render={({ field }) => (<FormItem><FormLabel>Knee</FormLabel><FormControl><Input placeholder='e.g., 17"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="ankle" render={({ field }) => (<FormItem><FormLabel>Ankle</FormLabel><FormControl><Input placeholder='e.g., 12"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="trouserLength" render={({ field }) => (<FormItem><FormLabel>Trouser Length</FormLabel><FormControl><Input placeholder='e.g., 42"' {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
            </div>

             {/* Section 4: Fabric & Design */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold font-headline">🧶 Section 4: Fabric & Design</h2>
                <Separator />
                <FormField control={form.control} name="fabricProvidedBy" render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormLabel>Fabric Provided By</FormLabel>
                        <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-8">
                                <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="customer" /></FormControl><FormLabel className="font-normal">Customer</FormLabel></FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="tailor" /></FormControl><FormLabel className="font-normal">Tailor</FormLabel></FormItem>
                        </RadioGroup></FormControl><FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="fabricType" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Fabric Type / Texture</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select fabric..." /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="cotton">Cotton</SelectItem>
                                <SelectItem value="linen">Linen</SelectItem>
                                <SelectItem value="wool">Wool</SelectItem>
                                <SelectItem value="silk">Silk</SelectItem>
                                <SelectItem value="senator">Senator Material</SelectItem>
                                <SelectItem value="cashmere">Cashmere</SelectItem>
                                <SelectItem value="other">Other (specify)</SelectItem>
                            </SelectContent>
                        </Select><FormMessage />
                    </FormItem>
                )} />
                {fabricType === 'other' && (
                    <FormField control={form.control} name="otherFabricType" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Specify Fabric Type</FormLabel>
                            <FormControl><Input placeholder="e.g., Brocade" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                )}
                <FormField control={form.control} name="colorPreference" render={({ field }) => (
                    <FormItem><FormLabel>Color Preference</FormLabel><FormControl><Input placeholder="e.g., Navy Blue, Emerald Green" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                 <FormField
                    control={form.control}
                    name="designReference"
                    render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                        <FormLabel>Design Reference Upload</FormLabel>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept="image/*" 
                                className="pt-2"
                                onChange={(e) => {
                                    onChange(e.target.files);
                                }}
                                {...rest}
                            />
                        </FormControl>
                        <FormDescription>Upload an image of your desired design. You will be prompted to send this in the WhatsApp chat.</FormDescription>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="designInstructions" render={({ field }) => (
                    <FormItem><FormLabel>Additional Design Instructions</FormLabel><FormControl><Textarea placeholder="Any specific details? e.g., 'I want the embroidery to be silver, not gold.'" className="min-h-[120px]" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </div>

            {/* Section 5: Delivery & Timeline */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold font-headline">📅 Section 5: Delivery & Timeline</h2>
                <Separator />
                <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="deliveryDate" render={({ field }) => (
                        <FormItem className="flex flex-col">
                            <FormLabel>Preferred Delivery Date</FormLabel>
                            <Popover><PopoverTrigger asChild><FormControl>
                                <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                    {field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl></PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date()} initialFocus />
                                </PopoverContent>
                            </Popover>
                            <FormDescription>When would you ideally like to receive your outfit?</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="urgency" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Urgency Level</FormLabel>
                            <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="normal" /></FormControl><FormLabel className="font-normal">Normal</FormLabel></FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="urgent" /></FormControl><FormLabel className="font-normal">Urgent (Extra charges may apply)</FormLabel></FormItem>
                            </RadioGroup></FormControl><FormMessage />
                        </FormItem>
                    )} />
                </div>
            </div>

            {/* Section 6: Additional Notes */}
            <div className="space-y-6">
                 <h2 className="text-2xl font-bold font-headline">💬 Section 6: Additional Notes</h2>
                <Separator />
                <FormField control={form.control} name="specialBodyFeatures" render={({ field }) => (
                    <FormItem><FormLabel>Special Body Features</FormLabel><FormControl><Textarea placeholder="e.g., broad shoulders, big thighs, one arm longer than the other, etc." className="min-h-[100px]" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="comfortNotes" render={({ field }) => (
                    <FormItem><FormLabel>Comfort Notes</FormLabel><FormControl><Textarea placeholder="e.g., 'I prefer my trousers slightly loose around the waist', 'Ensure the armhole is not tight.'" className="min-h-[100px]" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </div>

            {/* Section 7: Confirmation */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold font-headline">✅ Section 7: Confirmation</h2>
                <Separator />
                <FormField control={form.control} name="confirmMeasurements" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>I confirm that all measurements provided are accurate to the best of my knowledge.</FormLabel>
                            <FormMessage />
                        </div>
                    </FormItem>
                )} />
                <FormField control={form.control} name="agreeToTerms" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>I agree to the tailoring terms and conditions.</FormLabel>
                            <FormDescription>You can review our terms and conditions <a href="#" className="text-primary hover:underline">here</a>.</FormDescription>
                            <FormMessage />
                        </div>
                    </FormItem>
                )} />
            </div>

            <Button type="submit" size="lg" className="w-full text-lg">👉 Submit Measurements</Button>
          </form>
        </Form>
      </div>
    </div>
  )
}
