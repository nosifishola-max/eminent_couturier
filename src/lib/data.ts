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
  imageId: string;
  category: 'Traditional' | 'Native Cap';
  sizes: string[];
  description: string;
};

export const products: Product[] = [
  {
    id: '9',
    name: 'Ivory & Gold Agbada',
    imageId: 'agbada-white-gold',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'Pristine white agbada complemented by rich gold patterns.'
  },
  {
    id: '10',
    name: 'Onyx & Gold Agbada',
    imageId: 'agbada-black-gold',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'A bold black agbada with striking gold embroidery details.'
  },
  {
    id: '11',
    name: 'Earthen Tone Agbada',
    imageId: 'agbada-brown',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'A sophisticated brown agbada, perfect for a subtle and classy look.'
  },
  {
    id: '12',
    name: 'White Patterned Agbada',
    imageId: 'agbada-white-pattern',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'An elegant white agbada featuring a unique, subtle pattern.'
  },
  {
    id: 'cap-1',
    name: 'Asake Style Red Cap',
    imageId: 'native-cap-red-gold',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'A vibrant red native cap with striking gold embroidery, embodying a bold and regal look.'
  },
  {
    id: 'cap-2',
    name: 'Oga Black Aso-Oke Cap',
    imageId: 'native-cap-black-intricate',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'An intricately designed black Aso-Oke cap, perfect for making a sophisticated statement.'
  },
  {
    id: 'cap-3',
    name: 'Classic White & Gold Swirl Cap',
    imageId: 'native-cap-white-gold-swirl',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'A timeless white cap featuring an elegant gold swirl design, suitable for any grand occasion.'
  },
  {
    id: 'cap-4',
    name: 'Royal Blue & Silver Cap',
    imageId: 'native-cap-blue-silver',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'A majestic royal blue cap detailed with fine silver embroidery for a distinguished appearance.'
  },
  {
    id: 'cap-5',
    name: 'Minimalist Black Fila',
    imageId: 'native-cap-black-simple',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'A simple yet elegant black Fila, versatile for both casual and formal traditional wear.'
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
