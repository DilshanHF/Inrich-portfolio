import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../components/UI/AnimatedSection';
import { CraftGallerySlider } from '../components/UI/CraftGallerySlider';
import { CheckIcon, PaintbrushIcon, ScissorsIcon, SprayCanIcon, PencilRulerIcon, DownloadIcon, ShieldCheckIcon, ClockIcon, HeartIcon } from 'lucide-react';
export default function QualityCare() {
  const craftSlides = [{
    image: 'https://images.unsplash.com/photo-1558637845-c8b7ead71a3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    caption: 'Hand-selecting the finest timber'
  }, {
    image: 'https://images.unsplash.com/photo-1581190275409-da21c4f81d20?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    caption: 'Precision joinery techniques'
  }, {
    image: 'https://images.unsplash.com/photo-1581190251599-13f716d5ae21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    caption: 'Applying natural finishes'
  }, {
    image: 'https://images.unsplash.com/photo-1611023587929-85e0a7c636b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    caption: 'Master craftsmen at work'
  }, {
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    caption: 'The art of furniture restoration'
  }];
  return <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <motion.div initial={{
        scale: 1.1
      }} animate={{
        scale: 1
      }} transition={{
        duration: 1.5,
        ease: 'easeOut'
      }} className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')"
      }}></motion.div>
        <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center relative z-20">
          <motion.h1 initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="text-4xl md:text-6xl font-serif text-white mb-4 text-center">
            Quality & Care
          </motion.h1>
          <motion.p initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className="text-lg md:text-xl text-white/90 max-w-2xl text-center">
            The good things in life, crafted to perfection.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent"></div>
      </section>
      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-serif text-primary text-center mb-16 tracking-wide">
              QUALITY & CARE
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-800 mb-6">
                  At Mahogany Masterpieces, we believe that exceptional
                  furniture is born from an unwavering dedication to quality and
                  a meticulous attention to detail. Our commitment to excellence
                  begins with the careful selection of premium hardwoods,
                  sourced sustainably from responsible suppliers.
                </p>
                <p className="text-gray-800">
                  Each piece in our collection represents the pinnacle of
                  craftsmanship—a harmonious blend of time-honored techniques
                  passed down through generations and innovative approaches that
                  push the boundaries of furniture design. We create more than
                  just furniture; we craft heirlooms that will be cherished for
                  generations to come.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="relative h-[400px] md:h-full">
                <img src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Furniture blueprint" className="w-full h-full object-cover rounded-lg shadow-lg" />
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
                <img src="https://images.unsplash.com/photo-1630699144919-681cf308ae82?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Furniture blueprint overlay" className="absolute inset-0 w-full h-full object-contain opacity-20 mix-blend-overlay" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Craftsmanship Section - Quality */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img src="https://images.unsplash.com/photo-1611023587929-85e0a7c636b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Craftsman working on furniture" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h3 className="text-2xl font-serif text-primary mb-6 tracking-wide">
                QUALITY
              </h3>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-800 mb-4">
                  Quality is the cornerstone of our philosophy. We select only
                  the finest hardwoods—mahogany, teak, oak, and walnut—chosen
                  for their exceptional grain patterns, durability, and timeless
                  beauty.
                </p>
                <p className="text-gray-800 mb-4">
                  Our master craftsmen employ traditional joinery techniques
                  that have stood the test of time, ensuring structural
                  integrity without relying on nails or screws. Each joint,
                  curve, and finish is executed with precision and care,
                  resulting in furniture that is as sturdy as it is beautiful.
                </p>
                <p className="text-gray-800">
                  We never rush the creative process. Our furniture pieces
                  undergo multiple quality checks throughout production,
                  ensuring that when a piece bears our name, it represents the
                  very best in luxury craftsmanship.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Craftsmanship Section - Care */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection className="order-2 md:order-1">
              <h3 className="text-2xl font-serif text-primary mb-6 tracking-wide">
                CARE
              </h3>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-800 mb-4">
                  Our commitment to excellence extends far beyond the moment of
                  purchase. We believe in creating furniture that not only
                  enhances your space today but continues to do so for
                  generations to come.
                </p>
                <p className="text-gray-800 mb-4">
                  Each piece is finished with natural oils and waxes that
                  nourish the wood while providing lasting protection. These
                  finishes are not only beautiful but environmentally friendly,
                  ensuring your furniture is as safe for your family as it is
                  for the planet.
                </p>
                <p className="text-gray-800">
                  We stand behind our work with comprehensive care guides,
                  maintenance services, and a dedication to customer
                  satisfaction that is unmatched in the industry. When you
                  choose Mahogany Masterpieces, you're not just buying
                  furniture—you're investing in a relationship built on trust
                  and exceptional service.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection className="order-1 md:order-2" delay={0.2}>
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Furniture care and maintenance" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Art of the Craft Gallery */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-serif text-primary text-center mb-16 tracking-wide">
              ART OF THE CRAFT
            </h2>
            <p className="text-gray-800 text-center max-w-3xl mx-auto mb-12">
              Our artisans bring decades of experience to each piece they
              create. The marriage of traditional techniques with modern
              precision results in furniture that stands apart in both beauty
              and durability.
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <CraftGallerySlider slides={craftSlides} interval={6000} />
          </AnimatedSection>
        </div>
      </section>
      {/* Taking Care of Your Furniture */}
      <section className="py-20 bg-white relative border-t border-gray-100">
        <div className="absolute inset-0 opacity-5">
          <img src="https://images.unsplash.com/photo-1630699144919-681cf308ae82?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Blueprint background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-serif text-primary text-center mb-16 tracking-wide">
              TAKING CARE OF YOUR FURNITURE
            </h2>
          </AnimatedSection>
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <p className="text-gray-800 text-center mb-12">
                Proper care ensures your furniture remains beautiful for
                generations. Follow these guidelines to preserve the natural
                beauty and integrity of your Mahogany Masterpieces.
              </p>
            </AnimatedSection>
            <div className="space-y-8">
              {[{
              title: 'Regular Dusting',
              description: 'Use a soft, clean cloth to dust your furniture weekly. Always dust with the grain to prevent scratching the surface.'
            }, {
              title: 'Avoid Direct Sunlight',
              description: 'Position furniture away from direct sunlight to prevent fading and drying of the wood. Use window treatments to filter harsh light.'
            }, {
              title: 'Maintain Humidity Levels',
              description: 'Keep your home at a consistent humidity level (40-60%) to prevent wood from warping, cracking, or splitting.'
            }, {
              title: 'Clean Spills Immediately',
              description: 'Blot spills gently with a soft, dry cloth. Never rub, as this can drive the liquid deeper into the wood.'
            }, {
              title: 'Use Coasters and Pads',
              description: 'Always use coasters under beverages and felt pads under accessories to prevent water rings and surface scratches.'
            }, {
              title: 'Seasonal Conditioning',
              description: 'Apply our recommended wood conditioner every 3-6 months to nourish the wood and maintain its natural luster.'
            }].map((item, index) => <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-full flex-shrink-0 shadow-sm border border-gray-100">
                      <CheckIcon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  </div>
                </AnimatedSection>)}
            </div>
            <AnimatedSection delay={0.6}>
              <div className="mt-12 text-center">
                <Link to="/contact" className="inline-block bg-primary text-white px-8 py-3 rounded-sm hover:bg-primary/90 transition-colors">
                  Request Our Complete Care Guide
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Furniture Spa & Aftercare Services */}
      <section className="py-24 bg-gradient-to-br from-[#780202] to-[#1C0A0A] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-serif mb-8 tracking-wide">
                Furniture Spa <br />
                Aftercare Services
              </h2>
              <p className="text-white/80 mb-8 max-w-xl">
                Beyond our standard warranty, we offer specialized aftercare
                services to restore and rejuvenate your furniture, ensuring
                decades of enjoyment and use.
              </p>
              <Link to="/contact" className="inline-flex items-center border border-white px-6 py-3 hover:bg-white hover:text-primary transition-colors group">
                <span>Download Service Profile</span>
                <DownloadIcon className="ml-2 h-5 w-5 group-hover:text-primary" />
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[{
                icon: <PaintbrushIcon className="h-6 w-6" />,
                title: 'Re-Polishing',
                description: "Restore the original luster and sheen to your furniture's finish."
              }, {
                icon: <ScissorsIcon className="h-6 w-6" />,
                title: 'Re-Upholstery',
                description: 'Update your furniture with new premium fabrics and padding.'
              }, {
                icon: <SprayCanIcon className="h-6 w-6" />,
                title: 'Deep Cleaning',
                description: 'Professional cleaning to remove built-up grime and restore natural beauty.'
              }, {
                icon: <PencilRulerIcon className="h-6 w-6" />,
                title: 'Re-Lacquering',
                description: 'Apply fresh protective coatings to guard against wear and damage.'
              }].map((service, index) => <div key={index} className="flex flex-col items-start">
                    <div className="p-3 border border-white/20 rounded-full mb-4">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-serif mb-2">{service.title}</h3>
                    <p className="text-white/70">{service.description}</p>
                  </div>)}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Warranty Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-8 tracking-wide">
                WARRANTY DETAILS
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-800 mb-6">
                  We stand behind the quality of our furniture with a
                  comprehensive 10-year warranty that covers structural
                  integrity, joinery, and craftsmanship.
                </p>
                <p className="text-gray-800 mb-6">
                  This warranty represents our confidence in the durability and
                  longevity of each piece we create. Should any issues arise due
                  to manufacturing defects or material failure, we will repair
                  or replace your furniture at no cost.
                </p>
                <div className="flex flex-col space-y-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheckIcon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-800">
                      Covers all structural components and joinery
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClockIcon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-800">
                      Extended coverage available for up to 25 years
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-800">
                      Includes in-home service and repairs
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <HeartIcon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-800">Transferable to new owners</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3} className="flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <img src="https://images.unsplash.com/photo-1613843452161-1959f4f58f08?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Warranty seal" className="absolute inset-0 w-full h-full object-contain opacity-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-56 h-56 md:w-72 md:h-72">
                    <div className="absolute inset-0 rounded-full border-8 border-[#D4AF37] flex items-center justify-center animate-[spin_30s_linear_infinite]">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-full flex items-center justify-center text-center">
                          {Array.from({
                          length: 20
                        }).map((_, i) => <div key={i} className="absolute w-full h-full flex items-center justify-center" style={{
                          transform: `rotate(${i * 18}deg)`
                        }}>
                              <div className="h-2 w-2 rounded-full bg-[#D4AF37] absolute top-0"></div>
                            </div>)}
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-2 rounded-full border-4 border-[#D4AF37] bg-[#780202] flex items-center justify-center">
                      <div className="text-center p-4">
                        <div className="font-serif text-white text-xl md:text-2xl font-bold mb-1">
                          10 YEAR
                        </div>
                        <div className="font-serif text-white text-3xl md:text-4xl font-bold">
                          WARRANTY
                        </div>
                        <div className="text-[#D4AF37] text-xs mt-2">
                          MAHOGANY MASTERPIECES
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>;
}