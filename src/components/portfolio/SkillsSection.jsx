import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiGithub,
  SiPostman,    
//   SiCode
} from 'react-icons/si';
import { VscVscode } from "react-icons/vsc";

const SkillsSection = () => {
  // Languages to display as boxed cards (replacing the previous progress/range layout)
  const frontendLanguages = [
    { name: 'HTML', icon: SiHtml5, color: 'from-[#FF8A80] to-[#FF80AB]' },
    { name: 'CSS', icon: SiCss3, color: 'from-[#B39DDB] to-[#7C4DFF]' },
    { name: 'JavaScript', icon: SiJavascript, color: 'from-[#FFD166] to-[#FF9F1C]' },
    { name: 'React', icon: SiReact, color: 'from-[#7FFFD4] to-[#40E0D0]' },
    { name: 'Tailwind', icon: SiTailwindcss, color: 'from-[#7C4DFF] to-[#3A0CA3]' },
    { name: 'Bootstrap', icon: SiBootstrap, color: 'from-[#80DEEA] to-[#00B4D8]' }
  ];

  const backendLanguages = [
    { name: 'Node.js', icon: SiNodedotjs, color: 'from-[#7EF9A6] to-[#34D399]' },
    { name: 'Express.js', icon: SiExpress, color: 'from-[#F0ABFC] to-[#A78BFA]' }
  ];


  const databaseLanguages = [
    { name: 'MongoDB', icon: SiMongodb, color: 'from-[#A3E635] to-[#22C55E]' },
    { name: 'Firebase', icon: SiFirebase, color: 'from-[#FF8A65] to-[#FF7043]' }
  ];

  const toolslibraries = [
    { name: 'Git & Github', icon: SiGithub, color: 'from-[#7EF9A6] to-[#34D399]' },
    { name: 'Postman', icon: SiPostman, color: 'from-[#F0ABFC] to-[#A78BFA]' },
    { name: 'Vs Code', icon: VscVscode, color: 'from-[#A3E635] to-[#22C55E]' },
    { name: 'ShadCn UI', icon: SiReact, color: 'from-[#FF8A65] to-[#FF7043]' }
  ];



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const skillVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Frontend Languages Card */}
          <motion.div variants={itemVariants} className="h-full">
            <Card className="glassmorphism card-glow p-6 h-full transform hover:scale-103 transition-all duration-300">
              <h3 className="text-xl font-bold mb-6 gradient-text text-center">Frontend Development</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {frontendLanguages.map((lang, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.06, y: -6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`relative group rounded-lg p-4 bg-background/40 border border-background/30 shadow-md overflow-hidden cursor-pointer flex items-center justify-center`}
                  >
                    <div className={`absolute -inset-1 bg-gradient-to-br ${lang.color} opacity-0 group-hover:opacity-25 transition-opacity duration-300 blur-md`}></div>
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="text-2xl p-3 rounded-full bg-muted/20 group-hover:scale-110 transition-transform duration-300">
                        {(() => {
                          const Icon = lang.icon;
                          return <Icon className="w-6 h-6" />;
                        })()}
                      </div>
                      <div className="text-sm font-medium gradient-text">{lang.name}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Backend Languages Card */}
          <motion.div variants={itemVariants} className="h-full">
            <Card className="glassmorphism card-glow p-6 h-full transform hover:scale-103 transition-all duration-300">
              <h3 className="text-xl font-bold mb-6 gradient-text text-center">Backend Development</h3>
              <div className="grid grid-cols-2 gap-4">
                {backendLanguages.map((lang, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.06, y: -6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`relative group rounded-lg p-4 bg-background/40 border border-background/30 shadow-md overflow-hidden cursor-pointer flex items-center justify-center`}
                  >
                    <div className={`absolute -inset-1 bg-gradient-to-br ${lang.color} opacity-0 group-hover:opacity-25 transition-opacity duration-300 blur-md`}></div>
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="text-2xl p-3 rounded-full bg-muted/20 group-hover:scale-110 transition-transform duration-300">
                        {(() => {
                          const Icon = lang.icon;
                          return <Icon className="w-6 h-6" />;
                        })()}
                      </div>
                      <div className="text-sm font-medium gradient-text">{lang.name}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>


          {/* Databases & Auth Card */}
          <motion.div variants={itemVariants} className="h-full">
            <Card className="glassmorphism card-glow p-6 h-full transform hover:scale-103 transition-all duration-300">
              <h3 className="text-xl font-bold mb-6 gradient-text text-center">Databases & Auth</h3>
              <div className="grid grid-cols-2 gap-4">
                {databaseLanguages.map((lang, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.06, y: -6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`relative group rounded-lg p-4 bg-background/40 border border-background/30 shadow-md overflow-hidden cursor-pointer flex items-center justify-center`}
                  >
                    <div className={`absolute -inset-1 bg-gradient-to-br ${lang.color} opacity-0 group-hover:opacity-25 transition-opacity duration-300 blur-md`}></div>
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="text-2xl p-3 rounded-full bg-muted/20 group-hover:scale-110 transition-transform duration-300">
                        {(() => {
                          const Icon = lang.icon;
                          return <Icon className="w-6 h-6" />;
                        })()}
                      </div>
                      <div className="text-sm font-medium gradient-text">{lang.name}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Tools & Libraries Card */}
          <motion.div variants={itemVariants} className="h-full">
            <Card className="glassmorphism card-glow p-6 h-full transform hover:scale-103 transition-all duration-300">
              <h3 className="text-xl font-bold mb-6 gradient-text text-center">Tools & Libraries</h3>
              <div className="grid grid-cols-2 gap-4">
                {toolslibraries.map((lang, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.06, y: -6 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`relative group rounded-lg p-4 bg-background/40 border border-background/30 shadow-md overflow-hidden cursor-pointer`}
                  >
                    <div className={`absolute -inset-1 bg-gradient-to-br ${lang.color} opacity-0 group-hover:opacity-25 transition-opacity duration-300 blur-md`}></div>
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="text-2xl p-3 rounded-full bg-muted/20 group-hover:scale-110 transition-transform duration-300">
                        {(() => {
                          const Icon = lang.icon;
                          return <Icon className="w-6 h-6" />;
                        })()}
                      </div>
                      <div className="text-sm font-medium gradient-text">{lang.name}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </motion.div>



        


        

        {/* Featured Skills Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'React', icon: SiReact },
              { name: 'Node.js', icon: SiNodedotjs },
              { name: 'MongoDB', icon: SiMongodb },
              { name: 'Tailwind', icon: SiTailwindcss }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.05,
                    rotateY: 10
                  }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="glassmorphism p-4 text-center group cursor-pointer flex flex-col items-center justify-center h-28"
                >
                  <div className="text-2xl mb-2 group-hover:animate-bounce">
                    <Icon className="inline-block w-7 h-7" />
                  </div>
                  <p className="text-sm font-medium gradient-text">{item.name}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
