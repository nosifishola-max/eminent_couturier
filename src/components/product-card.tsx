
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/data';
import { getImageUrl, getImageHint } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = getImageUrl(product.imageId);
  const imageHint = getImageHint(product.imageId);
  const hasImage = product.imageId && imageUrl;
  const aspectRatio = product.category === 'Native Cap' ? 'aspect-square' : 'aspect-[4/5]';

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
      {hasImage && (
        <CardHeader className="p-0">
          <div className={cn("relative", aspectRatio)}>
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={imageHint}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        </CardHeader>
      )}
      <CardContent className="p-4 flex-grow">
        <h3 className="text-lg font-semibold font-headline">{product.name}</h3>
        <p className="text-muted-foreground text-sm">{product.category}</p>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-end items-center">
        <Button asChild variant="outline" size="sm">
          <Link href="#">View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
