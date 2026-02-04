import { PlaceHolderImages } from './placeholder-images';
import { BRAND_NAME } from './constants';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return image ? image.imageUrl : '';
};

const findImageHint = (id: string) => {
    const image = PlaceHolderImages.find((img) => img.id === id);
    return image ? image.imageHint : '';
};

export type Product = {
  id: string;
  name: string;
  price: number;
  imageId: string;
  category: 'Men' | 'Women' | 'Traditional' | 'Corporate' | 'Casual' | 'Vintage';
  sizes: string[];
  description: string;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Blue Kaftan',
    price: 25000,
    imageId: 'product-kaftan',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
    description: 'A regal kaftan made from the finest polished cotton, perfect for any special occasion.',
  },
  {
    id: '3',
    name: 'Grandeur Agbada',
    price: 75000,
    imageId: 'product-agbada',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'A majestic three-piece Agbada, hand-embroidered with traditional motifs.',
  },
  {
    id: '4',
    name: 'Executive Power Suit',
    price: 60000,
    imageId: 'product-suit',
    category: 'Corporate',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description: 'A sharp, modern suit tailored to perfection for the discerning gentleman.',
  },
  {
    id: '7',
    name: 'Weekend Casual Shirt',
    price: 15000,
    imageId: 'product-kaftan',
    category: 'Casual',
    sizes: ['M', 'L', 'XL'],
    description: 'A comfortable yet stylish casual shirt, perfect for your weekend outings.'
  }
];

export type Review = {
  id: string;
  author: string;
  text: string;
  rating: number;
  imageId: string;
};

export const reviews: Review[] = [
  {
    id: '2',
    author: 'Tunde Adeboye',
    text: `My Agbada from ${BRAND_NAME} makes me feel like royalty. The fabric is premium and the fit is perfect.`,
    rating: 5,
    imageId: 'avatar-2',
  },
    {
    id: '4',
    author: 'David Okon',
    text: "My suit for my graduation was perfect. It fit like a glove and I felt so confident. Thank you!",
    rating: 5,
    imageId: 'avatar-2',
  },
];


export type Fabric = {
  id: string;
  name: string;
  imageId: string;
  description: string;
};

export const fabrics: Fabric[] = [
  {
    id: '1',
    name: 'Italian Silk',
    imageId: 'fabric-silk',
    description: 'Luxuriously smooth with a beautiful drape, our Italian silk is perfect for elegant gowns and blouses.',
  },
  {
    id: '2',
    name: 'Egyptian Cotton',
    imageId: 'fabric-cotton',
    description: 'Known for its softness and durability, this premium cotton is ideal for crisp shirts and comfortable kaftans.',
  },
  {
    id: '3',
    name: 'French Lace',
    imageId: 'fabric-lace',
    description: 'Intricate and delicate, our French lace adds a touch of romance and sophistication to any garment.',
  },
];


export const getImageUrl = (id: string) => findImage(id);
export const getImageHint = (id: string) => findImageHint(id);
