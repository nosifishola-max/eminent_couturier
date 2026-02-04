import Image from 'next/image';
import { Star } from 'lucide-react';
import type { Review } from '@/lib/data';
import { getImageUrl, getImageHint } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type ReviewCardProps = {
  review: Review;
};

export function ReviewCard({ review }: ReviewCardProps) {
  const imageUrl = getImageUrl(review.imageId);
  const imageHint = getImageHint(review.imageId);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar>
          <AvatarImage src={imageUrl} alt={review.author} data-ai-hint={imageHint} />
          <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-base font-semibold">{review.author}</CardTitle>
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'h-4 w-4',
                  i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground'
                )}
              />
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground italic">"{review.text}"</p>
      </CardContent>
    </Card>
  );
}
