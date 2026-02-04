import Image from 'next/image';
import Link from 'next/link';
import { products, reviews, getImageUrl, getImageHint } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { ReviewCard } from '@/components/review-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ArrowRight } from 'lucide-react';
import { BRAND_NAME } from '@/lib/constants';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const heroImageUrl = getImageUrl('hero-image');
  const heroImageHint = getImageHint('hero-image');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        <Image
          src={heroImageUrl}
          alt="Elegant fashion model"
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImageHint}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container h-full flex flex-col items-start justify-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline leading-tight max-w-2xl">
            Elegance, Redefined.
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-xl text-white/90">
            Experience the pinnacle of Nigerian craftsmanship with our bespoke and ready-to-wear fashion.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/shop">Shop Collection</Link>
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Featured Collection</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Explore a curated selection of our most popular designs, crafted with passion and precision.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/shop">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Snippet */}
      <section className="py-16 md:py-24 bg-muted/20">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline">The Art of Tailoring</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    At {BRAND_NAME}, we believe clothing is a form of self-expression. Our master tailors combine generations of Nigerian tailoring heritage with modern techniques to create garments that are not just worn, but experienced. Every stitch tells a story of quality, precision, and a deep love for the craft.
                </p>
                <Button asChild className="mt-6" variant="link" >
                    <Link href="/about">Discover Our Story <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden shadow-xl">
                 <Image src={getImageUrl('about-us-image')} alt="Tailor at work" fill className="object-cover" data-ai-hint={getImageHint('about-us-image')} sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Clients Say</h2>
            <p className="text-muted-foreground mt-2">Words of appreciation from our valued customers.</p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {reviews.map((review) => (
                <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/2 p-4">
                  <ReviewCard review={review} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
