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
    id: 'agbada-1',
    name: 'Sky Blue Agbada',
    imageId: 'agbada-img-1',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'Elegant sky blue agbada with fine embroidery.'
  },
  {
    id: 'agbada-2',
    name: 'Regal Blue Agbada',
    imageId: 'agbada-img-2',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'A deep blue agbada for a regal and commanding presence.'
  },
  {
    id: 'agbada-3',
    name: 'Classic Cream Agbada',
    imageId: 'agbada-img-3',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'A timeless cream-colored agbada, perfect for any occasion.'
  },
  {
    id: 'agbada-4',
    name: 'Maroon Patterned Agbada',
    imageId: 'agbada-img-4',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'Rich maroon agbada with intricate patterns.'
  },
  {
    id: 'agbada-5',
    name: 'Charcoal Grey Agbada',
    imageId: 'agbada-img-5',
    category: 'Traditional',
    sizes: ['Free Size'],
    description: 'A modern and sleek charcoal grey agbada.'
  },
  {
    id: 'cap-1',
    name: 'Intricate Gold & Black Cap',
    imageId: 'cap-img-1',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'A beautifully crafted cap with intricate gold and black details.'
  },
  {
    id: 'cap-2',
    name: 'Royal Purple & Gold Cap',
    imageId: 'cap-img-2',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'Feel like royalty with this stunning purple and gold cap.'
  },
  {
    id: 'cap-3',
    name: 'Silver-Lined Blue Cap',
    imageId: 'cap-img-3',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'A stylish blue cap accented with fine silver lines.'
  },
  {
    id: 'cap-4',
    name: 'Woven Earth-Tone Cap',
    imageId: 'cap-img-4',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'A cap with a unique woven texture in earthy tones.'
  },
  {
    id: 'cap-5',
    name: 'Golden Swirl Pattern Cap',
    imageId: 'cap-img-5',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'An eye-catching cap with a dynamic golden swirl pattern.'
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
