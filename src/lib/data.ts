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
  category: 'Native Cap' | 'Kaftan';
  sizes: string[];
  description: string;
};

export const products: Product[] = [
  {
    id: 'kaftan-1',
    name: 'Ivory White Embroidered Kaftan',
    imageId: 'kaftan-img-1',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-2',
    name: 'Subtle Elegance Kaftan',
    imageId: 'kaftan-img-2',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-3',
    name: 'Midnight Gold Kaftan',
    imageId: 'kaftan-img-3',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-4',
    name: 'Classic Cream Kaftan',
    imageId: 'kaftan-img-4',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-5',
    name: 'Onyx Embroidered Kaftan',
    imageId: 'kaftan-img-5',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-6',
    name: 'Azure Texture Kaftan',
    imageId: 'kaftan-img-6',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-7',
    name: 'Graphite Two-Tone Kaftan',
    imageId: 'kaftan-img-7',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-8',
    name: 'Sky Blue Sheen Kaftan',
    imageId: 'kaftan-img-8',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-9',
    name: 'Minimalist Black Kaftan',
    imageId: 'kaftan-img-9',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-10',
    name: 'Pristine White Kaftan',
    imageId: 'kaftan-img-10',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-11',
    name: 'Azure Stripe Kaftan',
    imageId: 'kaftan-img-11',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-12',
    name: 'Earthy Brown Kaftan',
    imageId: 'kaftan-img-12',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-13',
    name: 'Sterling Grey Kaftan',
    imageId: 'kaftan-img-13',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-14',
    name: 'Regal White & Gold Embroidered Kaftan',
    imageId: 'kaftan-img-14',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-15',
    name: 'Modern Noir Textured Kaftan',
    imageId: 'kaftan-img-15',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'cap-1',
    name: 'Intricate Gold & Black Cap',
    imageId: 'cap-img-1',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-2',
    name: 'Royal Purple & Gold Cap',
    imageId: 'cap-img-2',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-3',
    name: 'Silver-Lined Blue Cap',
    imageId: 'cap-img-3',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-4',
    name: 'Woven Earth-Tone Cap',
    imageId: 'cap-img-4',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-5',
    name: 'Golden Swirl Pattern Cap',
    imageId: 'cap-img-5',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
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

export const fabrics: Fabric[] = [];


export const getImageUrl = (id: string) => findImage(id);
export const getImageHint = (id: string) => findImageHint(id);
