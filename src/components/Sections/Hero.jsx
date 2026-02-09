import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import profileImage from "../../assets/profilepic.jpg";

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/robsiuuu", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/rob-siu/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:robertsonsiu@gmail.com", label: "Email" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 md:pt-20">
      <div className="container-responsive"> {/* Use responsive container */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-16">
          
          {/* Text Content - Full width on mobile, half on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            {/* Badge */}
            <span className="inline-block px-3 py-1 md:px-4 md:py-2 bg-primary/10 text-primary rounded-full text-sm md:text-base font-medium mb-4 md:mb-6">
              Frontend Developer
            </span>
            
            {/* Heading - Responsive sizes */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6">
              Hi, I'm <span className="text-primary">Robertson Siu</span>
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-6 md:mb-8">
              Building modern web and app experiences
            </h2>
            
            {/* Description */}
            <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0">
              I create beautiful, functional websites and mobile applications with React/React Native and modern web technologies.
            </p>
            
            {/* Action Buttons - Stack on mobile, row on desktop */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 md:mb-8 justify-center lg:justify-start">
              <button className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto">
                View Projects
                <ArrowRight size={18} className="md:w-5 md:h-5" />
              </button>
              <button className="border-2 border-primary text-primary px-4 py-2 md:px-6 md:py-3 rounded-lg font-medium hover:bg-primary/10 transition-all w-full sm:w-auto text-sm md:text-base">
                Contact Me
              </button>
            </div>
            
            {/* Social Links */}
            <div className="flex flex-col items-center lg:items-start gap-3">
              <p className="text-gray-600 font-medium text-sm md:text-base">Connect with me:</p>
              <div className="flex gap-3 md:gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="p-2 md:p-3 bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-all"
                    aria-label={link.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <link.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Image - Full width on mobile, half on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
          >
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80">
              {/* Main image container */}
              <div className="w-full h-full bg-gradient-to-br from-primary to-secondary rounded-full overflow-hidden border-4 md:border-8 border-white shadow-lg md:shadow-2xl">
                <img
                  src={profileImage}
                  alt="Robertson Siu - Web Developer"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "50% 5%" }}
                />
              </div>
              
              {/* Decorative elements - hide on very small screens */}
              <div className="absolute -top-2 -right-2 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-yellow-400 rounded-full -z-10 animate-pulse opacity-70"></div>
              <div className="absolute -bottom-2 -left-2 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-purple-400 rounded-full -z-10 animate-pulse delay-1000 opacity-70"></div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;