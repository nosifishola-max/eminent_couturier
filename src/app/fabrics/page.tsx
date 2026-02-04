import { fabrics } from '@/lib/data';
import { FabricCard } from '@/components/fabric-card';

export default function FabricsPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Premium Fabrics</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          The foundation of every masterpiece is the material. We source only the highest quality fabrics to ensure durability, comfort, and a luxurious feel.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {fabrics.map((fabric) => (
          <FabricCard key={fabric.id} fabric={fabric} />
        ))}
      </div>
    </div>
  );
}
