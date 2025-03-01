"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

import heroPicture from "../app/assets/main.jpg"

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-xl mt-[5em]">
              <Image src={heroPicture} alt="Profile" fill className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-white">Who I Am</h3>
                <p className="text-gray-300 mb-6">
                  I'm a passionate web developer and designer with expertise in creating stunning digital experiences.
                  My journey in tech began with a strong foundation in programming languages and has evolved into
                  full-stack web development.
                </p>
                <p className="text-gray-300 mb-6">
                  I specialize in front-end development with React, responsive design, and creating accessible websites
                  that provide exceptional user experiences. I'm constantly learning and exploring new technologies to
                  stay at the cutting edge of web development.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div>
                    <h4 className="font-medium text-primary mb-2">Name:</h4>
                    <p className="text-gray-300">Dhananjay Kumar</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-primary mb-2">Email:</h4>
                    <p className="text-gray-300">devdnjy@gmail.com</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-primary mb-2">Location:</h4>
                    <p className="text-gray-300">Bhilai, CG, India</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-primary mb-2">Phone:</h4>
                    <p className="text-gray-300">+91 9835XXXXXX</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

