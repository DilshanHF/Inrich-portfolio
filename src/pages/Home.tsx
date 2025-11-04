import React from 'react';
import { HeroBanner } from '../components/Home/HeroBanner';
import { FeaturedProducts } from '../components/Home/FeaturedProducts';
import { WhyChooseUs } from '../components/Home/WhyChooseUs';
import { CategorySelector } from '../components/Home/CategorySelector';
import { ProjectVideoSlider } from '../components/Home/ProjectVideoSlider';
import { BrandSlider } from '../components/Home/BrandSlider';
export const Home: React.FC = () => {
  return <div>
      <HeroBanner />
      <ProjectVideoSlider />
      <CategorySelector />
      <FeaturedProducts />
      <BrandSlider />
      <WhyChooseUs />
    </div>;
};