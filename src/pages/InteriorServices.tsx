import React from 'react';
import { ProjectsSection } from '../components/InteriorServices/ProjectsSection';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/UI/AnimatedSection';
export const InteriorServices: React.FC = () => {
  return <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      duration: 0.8
    }} className="relative h-[50vh] bg-cover bg-center" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')"
    }}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.h1 initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="text-6xl md:text-8xl font-bold text-white tracking-wider">
            PROJECTS
          </motion.h1>
        </div>
      </motion.section>

      {/* Description Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#f4f0e8]/30">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="max-w-4xl mx-auto text-center">
              {/* Decorative top line */}
              <div className="flex items-center justify-center mb-8">
                <div className="h-px w-16 bg-[#c5b9a0]"></div>
                <div className="mx-4 w-2 h-2 rounded-full bg-[#c5b9a0]"></div>
                <div className="h-px w-16 bg-[#c5b9a0]"></div>
              </div>

              {/* Main heading */}
              <h2 className="text-3xl md:text-4xl font-serif text-[#5a3e2b] mb-6">
                Transforming Spaces, Creating Experiences
              </h2>

              {/* Description paragraphs */}
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  At Mahogany Masterpieces, we bring over three decades of
                  expertise in crafting exceptional interior spaces that blend
                  timeless elegance with contemporary functionality. Our
                  portfolio showcases a diverse range of projects spanning
                  luxury residences, boutique hotels, corporate offices, and
                  commercial establishments across Sri Lanka and beyond.
                </p>
                <p className="text-base">
                  Each project is a testament to our commitment to excellence,
                  where meticulous attention to detail meets innovative design
                  thinking. From concept to completion, we work closely with our
                  clients to understand their vision and translate it into
                  spaces that not only meet but exceed expectations. Our
                  integrated approach combines bespoke furniture design,
                  comprehensive interior solutions, and expert craftsmanship to
                  deliver turnkey projects that stand the test of time.
                </p>
              </div>

              {/* Stats or highlights */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-[#c5b9a0]/30">
                <div>
                  <div className="text-3xl font-serif text-[#780202] mb-1">
                    500+
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wider">
                    Projects Completed
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-[#780202] mb-1">
                    30+
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wider">
                    Years Experience
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-[#780202] mb-1">
                    100%
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wider">
                    Client Satisfaction
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-[#780202] mb-1">
                    15+
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wider">
                    Awards Won
                  </div>
                </div>
              </div>

              {/* Decorative bottom line */}
              <div className="flex items-center justify-center mt-8">
                <div className="h-px w-16 bg-[#c5b9a0]"></div>
                <div className="mx-4 w-2 h-2 rounded-full bg-[#c5b9a0]"></div>
                <div className="h-px w-16 bg-[#c5b9a0]"></div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Projects Section */}
      <ProjectsSection />
    </div>;
};