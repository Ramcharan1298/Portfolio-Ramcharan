import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, FileText, Award, GraduationCap } from 'lucide-react';
import resumePdf from '@/components/Resume/RamCharan-Resume.pdf';
// import ramcharan from '../Resume/'

const ResumeSection = () => {
  const resumeData = {
    education: [
      {
        degree: "Bachelor's in Computer Science",
        institution: "St.Mary's Group of Institutions",
        year: "2022",
        description: "Relevant coursework: Data Structures, Web Development, Database Systems"
      }
    ],
    certifications: [
      {
        company: "ERROR TECHNOLOGIES PVT LTD",
        role: "Frontend Developer (Internship)",
        duration: "6th Dec 2022 – 1st Jul 2023",
        location: "Hyderabad, Kukatpally",
        description: [
          "Error Technologies Pvt Ltd is a service based company providing technical support to start-ups with in house-applications and products focused on web and application development.",
          "Developed and maintained dynamic front-end features using React.js and Tailwind CSS.",
          "Collaborated with back-end teams for seamless integration of REST APIs and real-time data interactions.",
          "Participated in daily stand-ups and regular code reviews."
        ]
      }
    ],
    achievements: [
      "Built 3+ frontend web applications",
      "Proficient in MERN stack development",
      "Strong problem-solving and analytical skills",
      "Excellent teamwork and communication abilities"
    ]
  };

  const handleDownloadResume = () => {
    // Use the imported PDF asset so Vite serves the correct URL
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'RamCharan-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section id="resume" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Resume</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Download my resume or explore my educational background and achievements
          </p>
        </motion.div>

        {/* Download Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Card className="glassmorphism card-glow p-8 max-w-md mx-auto">
            <motion.div
              className="w-20 h-20 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full flex items-center justify-center mx-auto mb-6"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FileText className="w-10 h-10 text-black" />
            </motion.div>
            <h3 className="text-xl font-bold mb-4 gradient-text">Download Resume</h3>
            <p className="text-muted-foreground mb-6">
              Get the complete overview of my skills, experience, and projects in PDF format
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={handleDownloadResume}
                className="bg-gradient-to-r from-neon-cyan to-neon-blue hover:from-neon-blue hover:to-neon-cyan transition-all duration-300 w-full"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Resume PDF
              </Button>

              {/* Quick view link */}
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-3 text-sm text-neon-cyan hover:underline"
              >
                View Resume (opens in new tab)
              </a>
            </motion.div>
          </Card>
        </motion.div>

        {/* Resume Preview */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Education */}
            <Card className="glassmorphism card-glow p-6">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="w-6 h-6 text-neon-cyan" />
                <h3 className="text-xl font-bold gradient-text">Education</h3>
              </div>
              {resumeData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="border-l-2 border-neon-cyan pl-4 pb-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <span className="text-sm bg-neon-cyan/10 text-neon-cyan px-2 py-1 rounded">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.description}</p>
                </motion.div>
              ))}
            </Card>

            {/* Certifications */}
            <Card className="glassmorphism card-glow p-6">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-neon-purple" />
                <h3 className="text-xl font-bold gradient-text">Internship</h3>
              </div>
              <div className="space-y-4">
                {resumeData.certifications.map((intern, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-lg hover:bg-background/20 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground text-lg">{intern.company}</h4>
                        <div className="text-sm text-muted-foreground"> • {intern.role} • {intern.location}</div>
                      </div>
                      <div className="text-sm text-neon-cyan ml-4">{intern.duration}</div>
                    </div>

                    <ul className="mt-3 list-disc list-inside space-y-2 text-sm text-muted-foreground">
                      {intern.description.map((d, i) => (
                         <li key={i}> • {d}</li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Achievements & Skills Summary */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Key Achievements */}
            <Card className="glassmorphism card-glow p-6">
              <h3 className="text-xl font-bold mb-6 gradient-text">Key Achievements</h3>
              <div className="space-y-3">
                {resumeData.achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 bg-neon-cyan rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">{achievement}</p>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Professional Summary */}
            <Card className="glassmorphism card-glow p-6">
              <h3 className="text-xl font-bold mb-6 gradient-text">Professional Summary</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Enthusiastic MERN Stack Developer with a passion for creating modern, 
                  scalable web applications. Strong foundation in React.js, Node.js, 
                  MongoDB, and Express.js.
                </p>
                <p>
                  Dedicated to writing clean, efficient code and staying current with 
                  the latest industry trends and best practices. Eager to contribute 
                  to meaningful projects and continue growing as a developer.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-neon-cyan">3+</div>
                    <div className="text-sm">Projects Built</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-neon-purple">10+</div>
                    <div className="text-sm">Technologies</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Contact for Opportunities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="glassmorphism p-6 text-center"
            >
              <h4 className="font-bold text-neon-cyan mb-2">Ready to Work</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Available for full-time opportunities and exciting projects
              </p>
              <Button
                variant="outline"
                className="border-neon-purple text-neon-purple "
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
