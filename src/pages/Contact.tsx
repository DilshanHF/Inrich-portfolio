import React, { lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '../components/UI/AnimatedSection';
import { ContactForm } from '../components/Contact/ContactForm';
import { ContactInfoSection } from '../components/Contact/ContactInfoSection';
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon } from 'lucide-react';
export const Contact: React.FC = () => {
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
            Contact Us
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
            We're here to help you create your dream space
          </motion.p>
          <motion.div initial={{
          opacity: 0,
          y: 40
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.6
        }} className="flex flex-wrap justify-center gap-4 mt-8">
            <a href="#contact-form" className="bg-white text-primary hover:bg-gray-100 transition-colors duration-300 px-8 py-3 font-medium">
              Send Message
            </a>
            <a href="#location" className="bg-transparent border-2 border-white text-white hover:bg-white/10 transition-colors duration-300 px-8 py-3 font-medium">
              Find Our Location
            </a>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent"></div>
      </section>
      {/* Contact Info Section */}
      <ContactInfoSection />
      {/* Main Contact Section */}
      <section className="py-20 bg-white relative" id="contact-form">
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 1.5
      }} className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gray-50 opacity-60 blur-[120px] -z-10" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-8">
                Get In Touch
              </h2>
              <p className="text-gray-700 mb-12 max-w-lg">
                We'd love to hear from you. Visit our showroom, call us, or send
                us an email. Our expert team is ready to answer your questions
                and help you find the perfect pieces for your space.
              </p>
              <div className="space-y-8">
                <motion.div className="flex items-start" whileHover={{
                x: 5
              }} transition={{
                type: 'spring',
                stiffness: 400,
                damping: 10
              }}>
                  <motion.div className="bg-white p-3 rounded-full mr-4 shadow-md border border-gray-100" whileHover={{
                  scale: 1.1,
                  backgroundColor: '#F9F5EB'
                }}>
                    <MapPinIcon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-serif text-gray-900 mb-1">
                      Visit Our Showroom
                    </h3>
                    <p className="text-gray-700">
                      917 Vapik River, New York, NY 10001
                    </p>
                  </div>
                </motion.div>
                <motion.div className="flex items-start" whileHover={{
                x: 5
              }} transition={{
                type: 'spring',
                stiffness: 400,
                damping: 10
              }}>
                  <motion.div className="bg-white p-3 rounded-full mr-4 shadow-md border border-gray-100" whileHover={{
                  scale: 1.1,
                  backgroundColor: '#F9F5EB'
                }}>
                    <PhoneIcon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-serif text-gray-900 mb-1">
                      Call Us
                    </h3>
                    <p className="text-gray-700">+1 244 688 800</p>
                    <p className="text-gray-700">+94 777 552517</p>
                  </div>
                </motion.div>
                <motion.div className="flex items-start" whileHover={{
                x: 5
              }} transition={{
                type: 'spring',
                stiffness: 400,
                damping: 10
              }}>
                  <motion.div className="bg-white p-3 rounded-full mr-4 shadow-md border border-gray-100" whileHover={{
                  scale: 1.1,
                  backgroundColor: '#F9F5EB'
                }}>
                    <MailIcon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-serif text-gray-900 mb-1">
                      Email Us
                    </h3>
                    <p className="text-gray-700">
                      info@mahogonymasterpieces.com
                    </p>
                    <p className="text-gray-700">support@ergocraft.com</p>
                  </div>
                </motion.div>
                <motion.div className="flex items-start" whileHover={{
                x: 5
              }} transition={{
                type: 'spring',
                stiffness: 400,
                damping: 10
              }}>
                  <motion.div className="bg-white p-3 rounded-full mr-4 shadow-md border border-gray-100" whileHover={{
                  scale: 1.1,
                  backgroundColor: '#F9F5EB'
                }}>
                    <ClockIcon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-serif text-gray-900 mb-1">
                      Business Hours
                    </h3>
                    <p className="text-gray-700">
                      Monday – Saturday: 10am – 6pm
                    </p>
                    <p className="text-gray-700">Sunday: Closed</p>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>
            {/* Contact Form */}
            <AnimatedSection delay={0.2}>
              <motion.div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100" whileHover={{
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
            }} transition={{
              duration: 0.3
            }}>
                <h3 className="text-2xl font-serif text-primary mb-6">
                  Send Us a Message
                </h3>
                <ContactForm />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Map Section */}
      <section className="py-16 bg-white relative" id="location">
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 0.5
      }} transition={{
        duration: 1.5
      }} className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-gray-50 blur-[100px] -z-10" />
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-serif text-primary text-center mb-12">
              Find Us
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <motion.div className="h-[400px] w-full rounded-lg overflow-hidden shadow-lg" whileHover={{
            scale: 1.01
          }} transition={{
            duration: 0.3
          }}>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304605!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1630508300317!5m2!1sen!2sus" width="100%" height="100%" style={{
              border: 0
            }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Showroom location"></iframe>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
      {/* Design Consultation Section */}
      <section className="py-20 bg-white relative">
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 0.7
      }} transition={{
        duration: 1.5
      }} className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-gray-50 blur-[120px] -z-10" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <motion.div className="relative h-[400px] rounded-lg overflow-hidden" whileHover={{
              scale: 1.02
            }} transition={{
              duration: 0.5
            }}>
                <img src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Design consultation" className="w-full h-full object-cover" />
                <motion.div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" initial={{
                opacity: 0
              }} whileHover={{
                opacity: 1
              }} transition={{
                duration: 0.3
              }} />
              </motion.div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h3 className="text-3xl font-serif text-primary mb-6">
                Book a Design Consultation
              </h3>
              <p className="text-gray-700 mb-8">
                Experience personalized service with our expert design team.
                Schedule a consultation at our showroom or in the comfort of
                your own home to discuss your vision, explore materials, and
                create a space that perfectly reflects your style.
              </p>
              <motion.button className="bg-primary text-white px-8 py-3 font-medium hover:bg-primary/90 transition-colors" whileHover={{
              scale: 1.05,
              boxShadow: '0 10px 20px rgba(120, 2, 2, 0.2)'
            }} whileTap={{
              scale: 0.98
            }} transition={{
              type: 'spring',
              stiffness: 400,
              damping: 10
            }}>
                Schedule Appointment
              </motion.button>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-16 bg-white relative">
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 0.5
      }} transition={{
        duration: 1.5
      }} className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-gray-50 blur-[100px] -z-10" />
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-serif text-primary text-center mb-12">
              Frequently Asked Questions
            </h2>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto">
            {[{
            question: 'Do you offer international shipping?',
            answer: 'Yes, we ship our furniture worldwide. International shipping costs and delivery times vary by location. Please contact our customer service team for a personalized quote.'
          }, {
            question: 'Can I customize my furniture?',
            answer: "Absolutely! We specialize in custom furniture. Our design team will work with you to select the perfect wood, finish, dimensions, and details to create a piece that's uniquely yours."
          }, {
            question: 'What is your return policy?',
            answer: 'We offer a 30-day satisfaction guarantee on standard items. Custom pieces are non-returnable. All furniture must be in original condition. Please refer to our full policy for details.'
          }, {
            question: 'How long does delivery take?',
            answer: 'Delivery times vary based on your location and whether the item is in stock or custom-made. In-stock items typically ship within 1-2 weeks, while custom pieces may take 8-12 weeks.'
          }].map((faq, index) => <AnimatedSection key={index} delay={0.1 * index}>
                <motion.div className="mb-6 bg-white p-6 rounded-lg shadow-sm border border-gray-100" whileHover={{
              y: -5,
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
              borderColor: '#e5e5e5'
            }} transition={{
              duration: 0.3
            }}>
                  <h3 className="text-xl font-serif text-primary mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </motion.div>
              </AnimatedSection>)}
          </div>
        </div>
      </section>
    </div>;
};