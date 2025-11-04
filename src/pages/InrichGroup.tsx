import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/UI/AnimatedSection';
import { Link } from 'react-router-dom';
import { BuildingIcon, UsersIcon, AwardIcon, TrendingUpIcon, GlobeIcon, HeartIcon } from 'lucide-react';
export const InrichGroup: React.FC = () => {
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
        backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')"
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
            Inrich Group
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
            Building Excellence Through Innovation and Craftsmanship
          </motion.p>
        </div>
      </section>
      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">
                Who We Are
              </h2>
              <p className="text-gray-700 mb-4">
                Inrich Group is a diversified conglomerate with a rich heritage
                spanning over three decades. Founded on the principles of
                quality, innovation, and customer satisfaction, we have grown
                into a leading force across multiple industries.
              </p>
              <p className="text-gray-700 mb-4">
                Our portfolio includes premium furniture manufacturing, interior
                design services, real estate development, and hospitality
                ventures. Each division operates with the same commitment to
                excellence that has defined our brand since inception.
              </p>
              <p className="text-gray-700">
                Mahogany Masterpieces represents our flagship furniture brand,
                showcasing the finest in handcrafted luxury furniture and
                embodying our dedication to timeless design and superior
                craftsmanship.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Modern office building" className="w-full h-auto rounded-lg shadow-xl" />
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-16 bg-[#F9F5EB]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{
            number: '30+',
            label: 'Years of Excellence'
          }, {
            number: '5000+',
            label: 'Projects Completed'
          }, {
            number: '50+',
            label: 'Expert Team Members'
          }, {
            number: '15+',
            label: 'International Markets'
          }].map((stat, index) => <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-serif text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-700">{stat.label}</div>
                </div>
              </AnimatedSection>)}
          </div>
        </div>
      </section>
      {/* Our Divisions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">
              Our Divisions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A diverse portfolio of businesses united by a commitment to
              excellence
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[{
            icon: <BuildingIcon className="h-8 w-8" />,
            title: 'Mahogany Masterpieces',
            description: 'Premium handcrafted furniture combining traditional craftsmanship with contemporary design.'
          }, {
            icon: <UsersIcon className="h-8 w-8" />,
            title: 'Interior Design Services',
            description: 'Complete interior solutions for residential and commercial spaces with personalized design.'
          }, {
            icon: <GlobeIcon className="h-8 w-8" />,
            title: 'Real Estate Development',
            description: 'Developing premium residential and commercial properties with sustainable practices.'
          }, {
            icon: <AwardIcon className="h-8 w-8" />,
            title: 'Hospitality Ventures',
            description: 'Boutique hotels and resorts offering exceptional experiences with attention to detail.'
          }, {
            icon: <TrendingUpIcon className="h-8 w-8" />,
            title: 'Export Division',
            description: 'Bringing Sri Lankan craftsmanship to international markets across the globe.'
          }, {
            icon: <HeartIcon className="h-8 w-8" />,
            title: 'Community Initiatives',
            description: 'Supporting local communities through education, skill development, and sustainability programs.'
          }].map((division, index) => <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-8 rounded-lg border border-gray-100 hover:shadow-lg transition-shadow duration-300 h-full">
                  <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4 text-primary">
                    {division.icon}
                  </div>
                  <h3 className="text-xl font-serif text-gray-900 mb-3">
                    {division.title}
                  </h3>
                  <p className="text-gray-600">{division.description}</p>
                </div>
              </AnimatedSection>)}
          </div>
        </div>
      </section>
      {/* Our Values */}
      <section className="py-20 bg-gradient-to-br from-primary to-[#5a0101] text-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">
              Our Core Values
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              The principles that guide every decision we make
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
            title: 'Excellence',
            description: 'We strive for perfection in every project, never compromising on quality or craftsmanship.'
          }, {
            title: 'Innovation',
            description: 'We embrace new ideas and technologies while respecting traditional techniques and values.'
          }, {
            title: 'Integrity',
            description: 'We conduct business with honesty, transparency, and respect for all stakeholders.'
          }, {
            title: 'Sustainability',
            description: 'We are committed to environmentally responsible practices and sustainable growth.'
          }, {
            title: 'Customer Focus',
            description: 'We put our customers at the center of everything we do, exceeding expectations.'
          }, {
            title: 'Community',
            description: 'We believe in giving back and supporting the communities where we operate.'
          }].map((value, index) => <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <h3 className="text-2xl font-serif mb-3">{value.title}</h3>
                  <p className="text-white/80">{value.description}</p>
                </div>
              </AnimatedSection>)}
          </div>
        </div>
      </section>
      {/* Leadership Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">
              Our Leadership
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Guided by visionary leaders with decades of industry experience
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[{
            name: 'Rajesh Fernando',
            position: 'Chairman & CEO',
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          }, {
            name: 'Priya Wickramasinghe',
            position: 'Chief Operating Officer',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          }, {
            name: 'Anil Perera',
            position: 'Chief Design Officer',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
          }].map((leader, index) => <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                    <img src={leader.image} alt={leader.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <h3 className="text-xl font-serif text-gray-900 mb-1">
                    {leader.name}
                  </h3>
                  <p className="text-gray-600">{leader.position}</p>
                </div>
              </AnimatedSection>)}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 bg-[#F9F5EB]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">
                Partner With Us
              </h2>
              <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
                Whether you're looking for premium furniture, interior design
                services, or business opportunities, we'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="bg-primary text-white px-8 py-3 font-medium uppercase tracking-wider hover:bg-primary/90 transition-colors">
                  Get In Touch
                </Link>
                <Link to="/furniture" className="border-2 border-primary text-primary px-8 py-3 font-medium uppercase tracking-wider hover:bg-primary/5 transition-colors">
                  Explore Our Work
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>;
};