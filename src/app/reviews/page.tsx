import { reviews } from '@/lib/data';
import { ReviewCard } from '@/components/review-card';

export default function ReviewsPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Voices of Our Community</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          We are honored to share the experiences of our valued clients. Their satisfaction is our greatest reward.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
