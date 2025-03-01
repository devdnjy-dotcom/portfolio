"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Code, Palette, Smartphone, Layers, Users } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code className="h-10 w-10 text-primary" />,
    skills: [
      { name: "Java", level: 60 },
      { name: "C", level: 70 },
      { name: "C++", level: 70 },
      { name: "Data Structures", level: 50 },
    ],
  },
  {
    title: "Web Technologies",
    icon: <Smartphone className="h-10 w-10 text-primary" />,
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 75 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 90 },
      { name: "MongoDB", level: 70 },
    ],
  },
  {
    title: "Tools",
    icon: <Layers className="h-10 w-10 text-primary" />,
    skills: [
      { name: "VS Code", level: 90 },
      { name: "Canva", level: 80 },
      { name: "MS Excel", level: 85 },
    ],
  },
  {
    title: "Soft Skills",
    icon: <Users className="h-10 w-10 text-primary" />,
    skills: [
      { name: "Teamwork", level: 85 },
      { name: "Problem Solving", level: 80 },
      { name: "Adaptability", level: 75 },
      { name: "Quick Learner", level: 90 },
    ],
  },
  {
    title: "Extra Skills",
    icon: <Palette className="h-10 w-10 text-primary" />,
    skills: [
      { name: "Video Editing", level: 92 },
      { name: "Photo Editing", level: 87 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            I've developed expertise in various areas of web development and design. Here are the key skills and
            technologies I work with.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white/5 backdrop-blur-lg border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 ">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    {category.icon}
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between mb-1 text-white">
                          <span className="text-sm font-medium ">{skill.name}</span>
                          <span className="text-sm text-gray-400">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

