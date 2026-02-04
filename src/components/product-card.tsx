import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/data';
import { getImageUrl, getImageHint } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = getImageUrl(product.imageId);
  const imageHint = getImageHint(product.imageId);
  
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href="#">
          <div className="aspect-[3/4] relative">
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={imageHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <h3 className="text-lg font-semibold font-headline">{product.name}</h3>
        <p className="text-muted-foreground text-sm">{product.category}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-bold text-primary">₦{product.price.toLocaleString()}</p>
        <Button asChild variant="outline" size="sm">
          <Link href="#">View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
