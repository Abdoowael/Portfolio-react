import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, ChevronRight, Code, Palette, Smartphone, ArrowUp, Award, Users, Coffee, Briefcase } from 'lucide-react';
import img1 from "../assets/img/image-removebg-preview.jpg"
import img2 from "../assets/img/photo_2025-10-19_00-15-41.jpg"
import project1 from "../assets/img/Gameeeee.png"
import project2 from "../assets/img/gaming.jpeg"
import project3 from "../assets/img/hos.jpeg"
import project4 from "../assets/img/Screenshot 2025-10-07 162925.png"
import project5 from "../assets/img/Screenshot 2025-10-19 004248.png"

export default function NinoPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [counters, setCounters] = useState({ projects: 0, clients: 0, awards: 0, coffee: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
      
      const aboutSection = document.getElementById('about');
      if (aboutSection && !hasAnimated) {
        const rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          animateCounters();
          setHasAnimated(true);
        }
      }
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [hasAnimated]);

  const animateCounters = () => {
    const targets = { projects: 150, clients: 120, awards: 25, coffee: 1000 };
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounters({
        projects: Math.floor(targets.projects * progress),
        clients: Math.floor(targets.clients * progress),
        awards: Math.floor(targets.awards * progress),
        coffee: Math.floor(targets.coffee * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, stepDuration);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };




const projects = [
  {
    title: 'Hospital Management System',
    category: 'Full Stack',
    image: project3,
    description: 'A complete hospital management solution with admin and patient dashboards.',
    color: 'from-purple-500 to-blue-500',
    link: 'https://abdoowael.github.io/My-new-project/'
  },
  {
    title: 'Gaming Community Platform',
    category: 'Frontend + API',
    image: project2,
    description: 'A platform for gamers to connect, share, and compete in tournaments.',
    color: 'from-pink-500 to-rose-500',
    link: 'https://abdoowael.github.io/F4Hub-/' 
  },
  {
    title: 'Hospital Management',
    category: 'Frontend ',
    image: project5,
    description: 'A complete hospital management solution ',
    color: 'from-pink-500 to-rose-500',
    link: 'https://abdoowael.github.io/abdo-pro0/' 
  },
  {
    title: 'Real-Time Game App',
    category: 'WebSockets + Frontend',
    image: project1,
    description: 'Multiplayer real-time game using WebSockets and modern frontend technologies.',
    color: 'from-yellow-500 to-orange-500',
    link: 'https://abdoowael.github.io/Games-store/' 
  },
  {
    title: 'E-Commerce Dashboard',
    category: 'Admin Panel',
    image: project4,
    description: 'Interactive dashboard to manage products, orders, and users.',
    color: 'from-green-500 to-teal-500',
    link: 'https://abdoowael.github.io/project.jssss/'
  }
];

  const services = [
    { icon: <Code className="w-12 h-12" />, title: 'Web Development', description: 'Building responsive and performant web applications using modern technologies.', gradient: 'from-purple-500 to-blue-500' },
   {icon: <Code className="w-12 h-12" />, title: 'Backend Development', description: 'Building robust APIs, server-side logic, and database architecture using Node.js, Express, and MongoDB.', gradient: 'from-yellow-500 to-orange-500' },

{ icon: <Smartphone className="w-12 h-12" />, title: 'Frontend Development', description: 'Crafting modern, responsive web interfaces using React, Next.js, and Tailwind CSS.', gradient: 'from-blue-500 to-purple-500' },
  ];

  const stats = [
    { icon: <Briefcase className="w-8 h-8" />, value: counters.projects, label: 'Projects Completed', suffix: '+' },
    { icon: <Users className="w-8 h-8" />, value: counters.clients, label: 'Happy Clients', suffix: '+' },
    { icon: <Award className="w-8 h-8" />, value: counters.awards, label: 'Awards Won', suffix: '+' },
    { icon: <Coffee className="w-8 h-8" />, value: counters.coffee, label: 'Coffee Cups', suffix: '+' }
  ];
  
const icons = [
  { icon:Github, link: "https://github.com/Abdoowael" },
  { icon:Linkedin, link: "https://linkedin.com/in/your-profile" },
{ icon: Mail, link: "#contact" },
];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-gray-900 to-blue-900"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ top: mousePosition.y - 192, left: mousePosition.x - 192, transition: 'all 0.3s ease-out' }}></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
      </div>

      <div className="relative z-10">
        <nav className="fixed w-full bg-gray-900 bg-opacity-80 backdrop-blur-xl border-b border-white border-opacity-10 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
                Abdo <span className='bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent'>Wael</span>
              </div>
              
              <div className="hidden md:flex space-x-8">
                {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="relative text-gray-300 hover:text-white transition-all duration-300 font-medium group">
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                ))}
              </div>

              <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden bg-gray-800 bg-opacity-95 backdrop-blur-xl border-t border-white border-opacity-10">
              <div className="px-4 py-4 space-y-3">
                {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="block py-2 text-gray-300 hover:text-white transition-all hover:pl-2" onClick={() => setIsMenuOpen(false)}>
                    {item}
                  </a>
                ))}
              </div>
            </div>
          )}
        </nav>

        <section id="home" className="min-h-screen flex items-center px-4 pt-20">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-opacity-20 border border-purple-500 border-opacity-30 rounded-full text-sm font-semibold animate-pulse">
                    👋 Welcome to my portfolio
                  </span>
                </div>
                <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                  Hi, I'm <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">Abdo Wael</span>
                  <br />
                  <span className="text-5xl md:text-6xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">FullStack Developer</span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed">
                  I craft beautiful digital experiences through code and design. Specialized in web and mobile development with a passion for creating intuitive user interfaces.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#portfolio" className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                    View Work <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="#contact" className="px-8 py-4 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500 transition-all duration-300 transform hover:scale-105">
                    Contact Me
                  </a>
                </div>
                <div className="flex gap-4 pt-4">
                 {icons.map(({ icon: Icon, link }, index) => (
                  <a
                    key={index}
                    href={link}
                     {...(link.startsWith('#') ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                   
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-black bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-110 hover:rotate-6"
                  >
                    <Icon size={20} />
                  </a>
  ))}
                </div>
              </div>
              
              <div className="relative">
            
              

                <div className="relative w-full aspect-square">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-20 animate-ping"></div>
                  <div className="absolute inset-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-20 animate-ping" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute inset-16 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 opacity-20 animate-ping" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500"></div>
                  <div className="absolute inset-4 rounded-full bg-gray-900 bg-opacity-80 backdrop-blur-xl">
                    <img
                    src={img1}
                    alt="Abdo Wael"
                    className="w-full rounded-full h-full object-cover"
                  />
                  </div>
                  <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl animate-bounce"></div>
                  <div className="absolute bottom-10 left-10 w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute top-1/2 right-0 w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-lg animate-bounce" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-6 rounded-2xl bg-white bg-opacity-5 backdrop-blur-sm border border-white border-opacity-10 hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-4 transform hover:rotate-12 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">About Me</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Passionate developer with 1+ years of Making Projects Prefect
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity">
                 
                </div>
                
                
                <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 bg-opacity-20 border border-white border-opacity-10">
                    <img
                    src={img2}
                    alt="Abdo Wael"
                    className="w-full  rounded-2xl h-full object-cover"
                  />
                  
                </div>
              </div>

              
              <div className="space-y-6">
                <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  FullStack Devoleber
                </h3>
               <p className="text-gray-300 leading-relaxed text-lg">
                    As a Full Stack Developer, I build complete web solutions from frontend to backend. I enjoy turning complex requirements into efficient, scalable, and user-friendly applications.
                  </p>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    With experience across modern JavaScript frameworks, APIs, and databases, I bring both the visual and functional aspects of digital products to life — delivering fast, secure, and responsive experiences.
                  </p>

                <div className="space-y-6 pt-6">
                  {['React ', 'JavaScript ', 'php', 'Node.js'].map((skill, index) => (
                    <div key={skill}>
                      <div className="flex justify-between mb-3">
                        <span className="font-semibold text-white">{skill}</span>
                        <span className="text-purple-400 font-bold">{95 - index * 5}%</span>
                      </div>
                      <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full transition-all duration-1000" style={{ width: `${95 - index * 5}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Services</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Comprehensive solutions for your digital needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="group relative p-8 rounded-3xl bg-white bg-opacity-5 backdrop-blur-sm border border-white border-opacity-10 hover:bg-opacity-10 transition-all duration-500 hover:-translate-y-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 bg-opacity-10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${service.gradient} mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                    <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>
                    <a href="#contact" className="inline-flex items-center text-purple-400 font-semibold group-hover:gap-2 transition-all">
                      Learn More <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">Latest Work</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Featured projects that showcase my skills and creativity
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="group relative overflow-hidden rounded-3xl bg-white bg-opacity-5 border border-white border-opacity-10 hover:border-opacity-30 transition-all duration-500 hover:-translate-y-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900 via-opacity-60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                    <div className={`inline-block px-3 py-1 bg-gradient-to-r ${project.color} rounded-full text-xs font-semibold mb-3 w-fit`}>
                      {project.category}
                    </div>
                    <h3 className="text-2xl font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {project.description}
                    </p>
                   <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-white font-semibold gap-2">
                        View Project <ExternalLink size={16} />
                      </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">Get In Touch</span>
              </h2>
              <p className="text-xl text-gray-400">Have a project in mind? Let's work together!</p>
            </div>
              <div id='contact'></div>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-white bg-opacity-5 backdrop-blur-xl rounded-3xl border border-white border-opacity-10 p-8 md:p-12">
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all text-white placeholder-gray-500" />
                    <input type="email" placeholder="Your Email" className="w-full px-6 py-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all text-white placeholder-gray-500" />
                  </div>
                  <input type="text" placeholder="Subject" className="w-full px-6 py-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all text-white placeholder-gray-500" />
                  <textarea placeholder="Your Message" rows={6} className="w-full px-6 py-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all resize-none text-white placeholder-gray-500"></textarea>
                  <button className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white border-opacity-10 py-12 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">
              Abdo Wael
            </div>
            <div className="flex justify-center gap-6 mb-8">
                {icons.map(({ icon: Icon, link }, index) => (
                  <a
                    key={index}
                    href={link}
                     {...(link.startsWith('#') ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                     
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-black bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-110 hover:rotate-6"
                  >
                    <Icon size={20} />
                  </a>
  ))}
                
             
            </div>
            <p className="text-gray-500">© {new Date().getFullYear()} Nino. All rights reserved.</p>
          </div>
        </footer>

        {showScrollTop && (
          <button onClick={scrollToTop} className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center z-50 animate-bounce">
            <ArrowUp size={24} />
          </button>
        )}
      </div>
    </div>
  );
}