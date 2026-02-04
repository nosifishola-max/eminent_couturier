import Link from 'next/link';
import type { Product } from '@/lib/data';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
      <CardContent className="p-4 flex-grow">
        <h3 className="text-lg font-semibold font-headline">{product.name}</h3>
        <p className="text-muted-foreground text-sm">{product.category}</p>
        <p className="text-sm text-muted-foreground mt-2">{product.description}</p>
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
