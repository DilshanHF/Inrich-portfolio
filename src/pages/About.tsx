import React from 'react';
import { AnimatedSection } from '../components/UI/AnimatedSection';
import { ImageSlider } from '../components/UI/ImageSlider';
import { ProcessTimeline } from '../components/About/ProcessTimeline';
const aboutImages = ['https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80'];
export const About: React.FC = () => {
  return <div>
      <section className="relative h-[50vh]">
        <ImageSlider images={aboutImages} height="h-[50vh]" showDots={false} />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
            About Us
          </h1>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl font-serif text-primary mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4">
                Founded in 2005, our luxury furniture company was born from a
                passion for exquisite craftsmanship and timeless design. What
                began as a small workshop has evolved into a renowned brand
                synonymous with elegance and quality.
              </p>
              <p className="text-gray-600 mb-4">
                Our founder's vision was simple: create furniture that combines
                artistic expression with functional excellence. This philosophy
                continues to guide every piece we create today.
              </p>
              <p className="text-gray-600">
                Over the years, we've had the privilege of furnishing some of
                the most beautiful homes and establishments around the world,
                earning a reputation for our attention to detail and commitment
                to excellence.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <img src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Workshop" className="w-full h-auto rounded-lg shadow-xl" />
            </AnimatedSection>
          </div>
        </div>
      </section>
      <ProcessTimeline />
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-serif text-primary mb-4">
              Our Philosophy
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We believe that furniture is more than functional—it's an
              expression of personal style and a foundation for life's most
              cherished moments.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="bg-white p-8 shadow-md h-full border border-gray-100">
                <h3 className="text-xl font-serif text-primary mb-4">
                  Craftsmanship
                </h3>
                <p className="text-gray-600">
                  Every piece is meticulously crafted by skilled artisans who
                  take pride in their work. We combine traditional techniques
                  with modern precision to create furniture that stands the test
                  of time.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="bg-white p-8 shadow-md h-full border border-gray-100">
                <h3 className="text-xl font-serif text-primary mb-4">
                  Sustainability
                </h3>
                <p className="text-gray-600">
                  We are committed to responsible sourcing and sustainable
                  practices. Our materials are carefully selected to minimize
                  environmental impact while maximizing quality and durability.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="bg-white p-8 shadow-md h-full border border-gray-100">
                <h3 className="text-xl font-serif text-primary mb-4">
                  Innovation
                </h3>
                <p className="text-gray-600">
                  While respecting traditional craftsmanship, we continuously
                  explore new designs, materials, and techniques to push the
                  boundaries of what luxury furniture can be.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>;
};