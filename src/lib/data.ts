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
    description: 'A pristine ivory white kaftan, elegantly detailed with contrasting black embroidery on the chest. This piece combines comfort with sophisticated design, perfect for any special occasion.'
  },
  {
    id: 'kaftan-2',
    name: 'Subtle Elegance Kaftan',
    imageId: 'kaftan-img-2',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A brilliant white kaftan featuring subtle, tasteful grey embroidery around the collar. The perfect choice for a clean, sophisticated look.'
  },
  {
    id: 'kaftan-3',
    name: 'Midnight Gold Kaftan',
    imageId: 'kaftan-img-3',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'This striking black kaftan boasts bold, golden embroidery on the chest, creating a powerful and luxurious statement.'
  },
  {
    id: 'kaftan-4',
    name: 'Classic Cream Kaftan',
    imageId: 'kaftan-img-4',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Simple and refined, this cream-colored kaftan offers a timeless look. Its clean design makes it a versatile piece for any wardrobe.'
  },
  {
    id: 'kaftan-5',
    name: 'Onyx Embroidered Kaftan',
    imageId: 'kaftan-img-5',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A sharp black kaftan detailed with intricate white embroidery on the chest, offering a modern and stylish contrast.'
  },
  {
    id: 'kaftan-6',
    name: 'Azure Texture Kaftan',
    imageId: 'kaftan-img-6',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'This unique kaftan comes in a deep azure blue with a distinctive textured fabric, perfect for making a subtle yet stylish impression.'
  },
  {
    id: 'kaftan-7',
    name: 'Graphite Two-Tone Kaftan',
    imageId: 'kaftan-img-7',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A contemporary two-tone kaftan featuring shades of graphite grey. The modern color blocking makes this a standout piece.'
  },
  {
    id: 'kaftan-8',
    name: 'Sky Blue Sheen Kaftan',
    imageId: 'kaftan-img-8',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A beautiful sky blue kaftan with a subtle sheen to the fabric. This piece is both elegant and eye-catching.'
  },
  {
    id: 'kaftan-9',
    name: 'Minimalist Black Kaftan',
    imageId: 'kaftan-img-9',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'The essence of elegance. This all-black kaftan is perfectly tailored for a sharp, minimalist aesthetic.'
  },
  {
    id: 'kaftan-10',
    name: 'Pristine White Kaftan',
    imageId: 'kaftan-img-10',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Clean, crisp, and classic. This pristine white kaftan features a very subtle woven pattern for a touch of texture.'
  },
  {
    id: 'kaftan-11',
    name: 'Azure Stripe Kaftan',
    imageId: 'kaftan-img-11',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A stylish kaftan with vertical stripes of azure blue and white, offering a fresh and modern look.'
  },
  {
    id: 'kaftan-12',
    name: 'Earthy Brown Kaftan',
    imageId: 'kaftan-img-12',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A rich, earthy brown kaftan that provides a warm and grounded look. Simple, yet profoundly stylish.'
  },
  {
    id: 'kaftan-13',
    name: 'Sterling Grey Kaftan',
    imageId: 'kaftan-img-13',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A handsome kaftan in a clean sterling grey. Its understated color makes it a versatile and sophisticated choice.'
  },
  {
    id: 'kaftan-14',
    name: 'Regal White & Gold Embroidered Kaftan',
    imageId: 'kaftan-img-14',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A stunning white kaftan featuring elaborate gold embroidery that exudes opulence. A perfect statement piece for prestigious events.'
  },
  {
    id: 'kaftan-15',
    name: 'Modern Noir Textured Kaftan',
    imageId: 'kaftan-img-15',
    category: 'Kaftan',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A sleek black kaftan featuring a subtle, self-colored pattern on the chest for a touch of modern texture. The epitome of understated elegance.'
  },
  {
    id: 'cap-1',
    name: 'Intricate Gold & Black Cap',
    imageId: 'cap-img-1',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'Crown your attire with this exquisite black cap, featuring dense, intricate gold embroidery that signifies prestige and style.'
  },
  {
    id: 'cap-2',
    name: 'Royal Purple & Gold Cap',
    imageId: 'cap-img-2',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'Exude royalty with this majestic purple cap. Lavish gold embroidery swirls across the rich fabric, creating a look of opulence and high status.'
  },
  {
    id: 'cap-3',
    name: 'Silver-Lined Blue Cap',
    imageId: 'cap-img-3',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'This deep blue cap is beautifully accented with fine, geometric silver embroidery, offering a crisp and distinguished look.'
  },
  {
    id: 'cap-4',
    name: 'Woven Earth-Tone Cap',
    imageId: 'cap-img-4',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'Celebrate natural textures with this uniquely woven cap. The rich, earthy brown tones provide a look that is both grounded and exceptionally stylish.'
  },
  {
    id: 'cap-5',
    name: 'Golden Swirl Pattern Cap',
    imageId: 'cap-img-5',
    category: 'Native Cap',
    sizes: ['One Size'],
    description: 'Capture the eye with this dynamic black cap. A bold, golden swirl pattern dominates the design, creating a sense of movement and artistic flair.'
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
