
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { FeaturedProducts } from './components/FeaturedProducts';
import { CtaBanner } from './components/CtaBanner';
import { Testimonials } from './components/Testimonials';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';

import type { Product, Testimonial } from './types';

const specialCoffees: Product[] = [
  {
    id: 1,
    name: "Iced Americano",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 15.000,
    imageUrl: "./image/americano.jpeg",
  },
  {
    id: 2,
    name: "Iced blue lagoon",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 25.000,
    imageUrl: "./image/ice-blue-lagoon.jpeg",
  },
  {
    id: 3,
    name: "Iced Caramel Coffe Latte",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 20.000,
    imageUrl: "./image/ice-caramel-coffe-latte.jpeg",
  },
  {
    id: 4,
    name: "Iced Green Tea Latte",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 25.000,
    imageUrl: "./image/ice-green-tea-latte.jpeg",
  },
  {
    id: 5,
    name: "Iced Strowberry Latte",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 18.000,
    imageUrl: "./image/ice-strowberry-latte.jpeg",
  },
];

const specialDesserts: Product[] = [
  {
    id: 1,
    name: "Chicken Katsu Rice Bowl",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 23.000,
    imageUrl: "./image/chicken-katsu-rice-bowl.jpeg",
  },
  {
    id: 2,
    name: "Fried Sauce",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 10.000,
    imageUrl: "./image/fried-souce.jpeg",
  },
  {
    id: 3,
    name: "Spageti Bolognese",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: 15.000,
    imageUrl: "./image/spageti-bolognese.jpeg",
  },
];

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: 'Jane Adams',
    title: 'Entrepreneur',
    quote: 'I dropped by to have a cappuccino and honestly, after 30 days here we did not have high expectations but it was a great experience with perfectly normal prices that I recommend.',
    rating: 5,
    imageUrl: 'https://picsum.photos/100/100?random=11',
  },
  {
    id: 2,
    name: 'Sam Williams',
    title: 'Designer',
    quote: "I've been ordering beans from you for ten years, the quality of the product is consistently high! I'm grateful for the core that is apparently put into the roasts and the excellent customer service.",
    rating: 5,
    imageUrl: 'https://picsum.photos/100/100?random=12',
  },
  {
    id: 3,
    name: 'Angela Gonzales',
    title: 'Photographer',
    quote: "The quality of the product is considerably high! I'm grateful for the care that is apparently put into the roasts and the excellent customer service. Your beans give way to the best cups of coffee.",
    rating: 5,
    imageUrl: 'https://picsum.photos/100/100?random=13',
  },
  {
    id: 4,
    name: 'Mike Johnson',
    title: 'Developer',
    quote: 'The atmosphere is so cozy and warm. It is my favorite place to get some work done while enjoying a fantastic cup of coffee. The staff is always friendly and welcoming.',
    rating: 5,
    imageUrl: 'https://picsum.photos/100/100?random=14',
  },
   {
    id: 5,
    name: 'Sarah Chen',
    title: 'Marketing Manager',
    quote: 'Absolutely the best cold brew in town. The flavor is so smooth and never bitter. The ambience of the shop is perfect for catching up with friends or just relaxing.',
    rating: 5,
    imageUrl: 'https://picsum.photos/100/100?random=16',
  },
  {
    id: 6,
    name: 'David Lee',
    title: 'Student',
    quote: 'A great study spot! The Wi-Fi is reliable, there are plenty of outlets, and the coffee keeps me going. The pastries are a delicious bonus!',
    rating: 5,
    imageUrl: 'https://picsum.photos/100/100?random=17',
  },
];


const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="bg-[#E8D8C3] text-[#38220F]">
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts 
          id="coffee"
          title="Our Special Coffee" 
          products={specialCoffees} 
          onProductClick={setSelectedProduct}
        />
        <FeaturedProducts 
          id="dessert"
          title="Our Special Dessert" 
          products={specialDesserts}
          onProductClick={setSelectedProduct}
        />
        <CtaBanner id="shop" />
        <Testimonials id="testimonials" testimonials={testimonialsData} />
        <Newsletter />
      </main>
      <Footer />
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default App;