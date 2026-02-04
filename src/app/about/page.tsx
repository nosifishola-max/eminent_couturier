import Image from 'next/image';
import Link from 'next/link';
import { getImageUrl, getImageHint } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { BRAND_NAME } from '@/lib/constants';

export default function AboutPage() {
  const aboutImageUrl = getImageUrl('about-us-image');
  const aboutImageHint = getImageHint('about-us-image');

  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Story</h1>
          <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">
            Weaving tradition into modern elegance, one thread at a time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src={aboutImageUrl}
              alt="A tailor meticulously working on a piece of clothing."
              fill
              className="object-cover"
              data-ai-hint={aboutImageHint}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <h2 className="text-3xl font-bold font-headline text-foreground">From Heritage to High Fashion</h2>
            <p>
              {BRAND_NAME} was born from a passion for Nigeria's rich textile history and a deep respect for the art of tailoring. Our founder, drawing inspiration from generations of family artisans, envisioned a brand that would celebrate Nigerian culture on a global stage. We started in a small workshop in Ogun, with a simple mission: to create beautiful, high-quality clothing that makes people feel confident and proud of their heritage.
            </p>
            <p>
              Our name, "{BRAND_NAME}," reflects our commitment to masterful design and exceptional quality. Each garment is a testament to this connection, crafted with meticulous attention to detail and an unwavering commitment to quality.
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-24 space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-headline">Our Philosophy</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 border rounded-lg bg-card">
              <h3 className="text-xl font-semibold mb-2">Unmatched Craftsmanship</h3>
              <p className="text-sm text-muted-foreground">Our tailors are masters of their craft, employing both time-honored techniques and modern precision to ensure every garment is a work of art.</p>
            </div>
            <div className="p-6 border rounded-lg bg-card">
              <h3 className="text-xl font-semibold mb-2">Premium Materials</h3>
              <p className="text-sm text-muted-foreground">We travel far and wide to source the finest fabrics, from luxurious silks to durable, breathable cottons, ensuring comfort and longevity.</p>
            </div>
            <div className="p-6 border rounded-lg bg-card">
              <h3 className="text-xl font-semibold mb-2">Personalized Experience</h3>
              <p className="text-sm text-muted-foreground">Whether you choose a ready-to-wear piece or a bespoke creation, we provide a personalized service to ensure your complete satisfaction.</p>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-16 md:mt-24">
            <h2 className="text-3xl font-bold font-headline">Begin Your Style Journey</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Ready to experience the {BRAND_NAME} difference? Explore our collection or start your custom design today.</p>
            <div className="flex gap-4 justify-center mt-6">
                 <Button asChild size="lg">
                    <Link href="/shop">Shop Now</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <Link href="/custom-order">Create Your Own</Link>
                </Button>
            </div>
        </div>

      </div>
    </div>
  );
}
