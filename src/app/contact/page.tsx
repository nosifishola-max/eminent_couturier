import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/constants";

const contactDetails = [
    {
        icon: Mail,
        title: "Email Us",
        value: CONTACT_EMAIL,
        href: `mailto:${CONTACT_EMAIL}`,
        actionText: "Send an Email"
    },
    {
        icon: Phone,
        title: "Call Us",
        value: "+234 801 234 5678",
        href: "tel:+2348012345678",
        actionText: "Make a Call"
    },
    {
        icon: MessageCircle,
        title: "WhatsApp",
        value: "Chat with us",
        href: "https://wa.me/2348012345678",
        actionText: "Start a Chat"
    },
];

export default function ContactPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Get In Touch</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Have a question or a custom request? We'd love to hear from you. Reach out through any of the channels below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {contactDetails.map((detail) => (
            <Card key={detail.title} className="text-center flex flex-col items-center p-6">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full">
                        <detail.icon className="h-8 w-8 text-primary" />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <CardTitle className="text-xl mb-2">{detail.title}</CardTitle>
                    <p className="text-muted-foreground">{detail.value}</p>
                </CardContent>
                <Button asChild variant="outline">
                    <a href={detail.href} target="_blank" rel="noopener noreferrer">{detail.actionText}</a>
                </Button>
            </Card>
        ))}
      </div>

       <div className="text-center">
            <h2 className="text-3xl font-bold font-headline mb-4">Visit Our Studio</h2>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>123 Fashion Avenue, Lekki Phase 1, Lagos, Nigeria</span>
            </div>
            <div className="mt-6 rounded-lg overflow-hidden h-80 bg-muted flex items-center justify-center">
               <p className="text-muted-foreground">[Map Placeholder]</p>
            </div>
      </div>

    </div>
  );
}
