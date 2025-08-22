import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import mkr from "../Images/Project-images/image-1.png"
import shophub from "../Images/Project-images/image-3.png"
import movies from "../Images/Project-images/image.png"



const ProjectsSection = () => {
  const projects = [
    {
      title: "Maa Ki Rasoi Application",
      description: "A food restaurant website is a digital platform that showcases a restaurant’s brand, menu, and services, enabling guests to explore dishes, view prices, and discover specials online. It streamlines customer interactions by offering easy navigation to menus, reservations, and contact/location details, often featuring high-quality imagery and clear calls-to-action",
      techStack: [ "Javascript",  "React.js","Tailwind CSS"],
      image: mkr,
      liveDemo: "https://maa-ki-rasoi-restaurent.netlify.app/",
      github: "https://github.com/Ramcharan1298/Maa-Ki-Rasoi-Restaurent.git",
      featured: true
    },
    {
      title: "Shophub Website (E-Commerce)",
      description: "E-commerce, also known as electronic commerce or internet commerce, refers to the buying and selling of goods or services using the internet, and the transfer of money and data to execute these transactions. E-commerce is often used to refer to the sale of physical products online, but it can also describe any kind of commercial transaction that is facilitated through the internet.",
      techStack: ["Javascript","React.js", "CSS","Bootstrap", "React-Redux", "Context API"],
      image: shophub,
      liveDemo: "https://shop-hub-ecommerce-ramcharan.netlify.app/",
      github: "https://github.com/Ramcharan1298/shopping-app.git",
      featured: false
    },
    {
      title: "Movies OTT Project",
      description: "An online platform for movies and TV shows , also known as an Over-The-Top(OTT) platform, is a digital platform that streams and distributes movies and TV shows over the internet. These platforms have become increasingly popular in recent years as more people turn to online streaming services to access their favorite movies and TV shows.",
      techStack: ["React.js", "Shadcn/ui", "Tailwind CSS", "Framer Motion", "Storybook"],
      image: movies,
      liveDemo: "https://movies-ott-project.netlify.app/",
      github: "https://github.com/Ramcharan1298/movies-ott-project.git",
      featured: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for development
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={projectVariants}
              className={index % 2 === 0 ? "" : ""}
            >
              <Card className="glassmorphism card-glow overflow-hidden group hover:scale-[1.02] transition-all duration-500">
                <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Project Image */}
                  <div className={`relative overflow-hidden ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <motion.div
                      className="aspect-video lg:aspect-square bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 relative"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent"></div>
                      
                      {/* Floating Tech Icons */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex gap-2 flex-wrap justify-center p-4">
                          {project.techStack.slice(0, 3).map((tech, techIndex) => (
                            <motion.span
                              key={techIndex}
                              className="bg-card/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium"
                              initial={{ y: 20, opacity: 0 }}
                              whileInView={{ y: 0, opacity: 1 }}
                              transition={{ delay: techIndex * 0.1 }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>

                    {project.featured && (
                      <motion.div
                        className="absolute top-4 left-4 bg-gradient-to-r from-neon-purple to-neon-pink px-3 py-1 rounded-full text-xs font-bold"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.5 }}
                      >
                        Featured
                      </motion.div>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className={`p-6 sm:p-8 flex flex-col justify-center min-w-0 overflow-hidden ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <motion.h3 
                      className="text-2xl font-bold mb-4 gradient-text"
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      {project.title}
                    </motion.h3>

                    <motion.p 
                      className="text-muted-foreground mb-6 leading-relaxed break-words max-w-full"
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                    >
                      {project.description}
                    </motion.p>

                    {/* Tech Stack */}
                    <motion.div 
                      className="mb-6"
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <h4 className="text-sm font-semibold text-neon-cyan mb-2">Tech Stack:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            className="bg-secondary/50 text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium border border-border"
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div 
                      className="flex gap-4"
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      <Button
                        className="bg-gradient-to-r from-neon-cyan to-neon-blue hover:from-neon-blue hover:to-neon-cyan transition-all duration-300"
                        onClick={() => window.open(project.liveDemo, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                      <Button
                        variant="outline"
                        className="border-neon-purple text-neon-purple"
                        onClick={() => window.open(project.github, '_blank')}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Projects Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Button
            variant="outline"
            size="lg"
            className="border-gradient bg-transparent hover:bg-gradient-to-r hover:from-neon-purple/10 hover:to-neon-cyan/10 transition-all duration-300"
          >
            View All Projects on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
