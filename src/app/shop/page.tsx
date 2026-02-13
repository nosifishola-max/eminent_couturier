"use client";

import React, { useState, useMemo } from 'react';
import { products, type Product } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const categories = ['All', 'Kaftan', 'Native Cap', 'Ankara Bespoke', 'Casual Wear', 'executive Agbada design'];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return products;
    }
    return products.filter(
      (product) => product.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Collection</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Browse our exquisite range of ready-to-wear garments, each crafted with the finest materials and exceptional skill.
        </p>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-2xl grid-cols-3 sm:grid-cols-6 h-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
          </TabsList>
        </div>
        
        <AnimatePresence products={filteredProducts} />
        
      </Tabs>
    </div>
  );
}

// A simple component to handle the animation aspect without complex libraries
function AnimatePresence({ products }: { products: Product[] }) {
  const [displayedProducts, setDisplayedProducts] = useState(products);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setDisplayedProducts(products);
    }, 150); // A short delay for the fade out/in effect

    return () => clearTimeout(timeout);
  }, [products]);
  
  const isVisible = displayedProducts === products;

  return (
    <div className={`transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        {products.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
                <p>No products found in this category.</p>
            </div>
        )}
    </div>
  );
}
