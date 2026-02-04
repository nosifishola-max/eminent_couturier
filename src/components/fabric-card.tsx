import Image from 'next/image';
import type { Fabric } from '@/lib/data';
import { getImageUrl, getImageHint } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type FabricCardProps = {
  fabric: Fabric;
};

export function FabricCard({ fabric }: FabricCardProps) {
    const imageUrl = getImageUrl(fabric.imageId);
    const imageHint = getImageHint(fabric.imageId);

  return (
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="aspect-square relative">
          <Image
            src={imageUrl}
            alt={fabric.name}
            fill
            className="object-cover"
            data-ai-hint={imageHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-xl font-headline">{fabric.name}</CardTitle>
        <CardDescription className="mt-2">{fabric.description}</CardDescription>
      </CardContent>
    </Card>
  );
}
