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
  category: 'Native Cap' | 'Kaftan' | 'Ankara Bespoke' | 'Casual Wear' | 'executive Agbada design';
  sizes: string[];
  description: string;
};

export const products: Product[] = [
  {
    id: 'kaftan-1',
    name: '',
    imageId: 'kaftan-img-1',
    category: 'executive Agbada design',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-2',
    name: '',
    imageId: 'kaftan-img-2',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-3',
    name: '',
    imageId: 'kaftan-img-3',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-4',
    name: '',
    imageId: 'kaftan-img-4',
    category: 'Casual Wear',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-5',
    name: '',
    imageId: 'kaftan-img-5',
    category: 'Ankara Bespoke',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-6',
    name: '',
    imageId: 'kaftan-img-6',
    category: 'Ankara Bespoke',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-7',
    name: '',
    imageId: 'kaftan-img-7',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-8',
    name: '',
    imageId: 'kaftan-img-8',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-9',
    name: '',
    imageId: 'kaftan-img-9',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-10',
    name: '',
    imageId: 'kaftan-img-10',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-11',
    name: '',
    imageId: 'kaftan-img-11',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-12',
    name: '',
    imageId: 'kaftan-img-12',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-13',
    name: '',
    imageId: 'kaftan-img-13',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-14',
    name: '',
    imageId: 'kaftan-img-14',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'kaftan-15',
    name: '',
    imageId: 'kaftan-img-15',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: ''
  },
  {
    id: 'cap-1',
    name: '',
    imageId: 'cap-img-1',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-2',
    name: '',
    imageId: 'cap-img-2',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-3',
    name: '',
    imageId: 'cap-img-3',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-4',
    name: '',
    imageId: 'cap-img-4',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: ''
  },
  {
    id: 'cap-5',
    name: '',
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
