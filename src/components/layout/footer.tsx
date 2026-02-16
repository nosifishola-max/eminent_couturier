import Link from "next/link";
import { Mail, Phone, MessageCircle, MapPin, Scissors } from "lucide-react";
import { BRAND_NAME, CONTACT_EMAIL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-muted/40">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
                <Scissors className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold font-headline">{BRAND_NAME}</span>
            </Link>
            <p className="text-sm text-muted-foreground">... connecting a delectable fashion style with lifestyle.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-sm hover:text-primary transition-colors">Shop</Link></li>
              <li><Link href="/custom-order" className="text-sm hover:text-primary transition-colors">Custom Order</Link></li>
              <li><Link href="/about" className="text-sm hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/terms" className="text-sm hover:text-primary transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary transition-colors">{CONTACT_EMAIL}</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+2348102134389" className="hover:text-primary transition-colors">+234 8102134389</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                <a href="https://wa.me/2348102134389" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">WhatsApp</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <span>Ladzas Plaza, Federal Housing Estate, Olomore, Abeokuta, Ogun, Nigeria</span>
              </li>
            </ul>
          </div>
          <div>
             <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <p className="text-sm text-muted-foreground">Stay connected on social media for our latest collections and updates.</p>
            {/* Add social media icons here later */}
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
