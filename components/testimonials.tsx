"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    name: "Shaktidhar Gupta",
    position: "CEO, TechStart",
    avatar: "/placeholder.svg?height=100&width=100",
    quote:
      "Working with this developer was an absolute pleasure. They delivered our project on time and exceeded all our expectations. Their attention to detail and creative solutions made our website stand out from the competition.",
    rating: 5,
  },
  {
    name: "Satyam Yadav",
    position: "Marketing Director, GrowthLabs",
    avatar: "/placeholder.svg?height=100&width=100",
    quote:
      "I've worked with many developers over the years, but none have been as thorough and professional. They took the time to understand our business needs and created a solution that perfectly aligned with our goals.",
    rating: 5,
  },
  {
    name: "Aman Choudhary",
    position: "Founder, DesignHub",
    avatar: "/placeholder.svg?height=100&width=100",
    quote:
      "The attention to detail and commitment to quality is what sets this developer apart. They not only delivered a beautiful website but also provided valuable insights that improved our user experience significantly.",
    rating: 5,
  },
  {
    name: "Alina",
    position: "Product Manager, InnovateCorp",
    avatar: "/placeholder.svg?height=100&width=100",
    quote:
      "Our e-commerce platform needed a complete overhaul, and this developer delivered beyond our expectations. The site is now faster, more intuitive, and our conversion rates have increased by 40%.",
    rating: 5,
  },
  {
    name: "Dhairya",
    position: "Creative Director, ArtisanStudios",
    avatar: "/placeholder.svg?height=100&width=100",
    quote:
      "As a design agency, we have high standards for our digital presence. This developer understood our aesthetic requirements perfectly and translated our vision into a stunning website that showcases our work beautifully.",
    rating: 5,
  },
  {
    name: "Rumi",
    position: "CTO, FutureTech",
    avatar: "/placeholder.svg?height=100&width=100",
    quote:
      "The technical expertise demonstrated throughout our project was impressive. Complex features were implemented flawlessly, and the code quality is exceptional. A true professional who delivers excellence.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
  }

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))
  }

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Testimonials</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Here's what my clients have to say about working with me. Their feedback reflects my commitment to
            excellence and client satisfaction.
          </p>
        </motion.div>

        <div className="relative">
          {/* Desktop View - Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </div>

          {/* Mobile/Tablet View - Carousel */}
          <div className="lg:hidden">
            <div className="relative">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-md"
              >
                <TestimonialCard testimonial={testimonials[activeIndex]} />
              </motion.div>

              <div className="flex justify-center mt-8 gap-4">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                  aria-label="Next testimonial"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>

              <div className="flex justify-center mt-4 gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === activeIndex ? "bg-primary" : "bg-white/30"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }) {
  return (
    <Card className="h-full bg-white/5 backdrop-blur-lg border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="mb-4 text-primary">
          <Quote className="h-8 w-8 opacity-50" />
        </div>
        <p className="text-gray-300 mb-6 flex-grow">"{testimonial.quote}"</p>
        <div className="flex items-center mt-auto">
          <Avatar className="h-12 w-12 border-2 border-primary/20">
            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-4">
            <h4 className="font-bold text-white">{testimonial.name}</h4>
            <p className="text-sm text-gray-400">{testimonial.position}</p>
          </div>
        </div>
        <div className="flex mt-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={i < testimonial.rating ? "currentColor" : "none"}
              stroke="currentColor"
              className="text-primary mr-1"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

