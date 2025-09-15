import React, { useState, useEffect } from 'react';
import { Sun, Moon, Mail, Github, Linkedin, ExternalLink, Calendar, Users, Code, Shield, Cloud, Brain, Database, Palette, ChevronRight, Star, Award, Lightbulb } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'philosophy', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'philosophy', label: 'Philosophy' },
    { id: 'contact', label: 'Contact' }
  ];

  const skills = [
    {
      category: 'Software Development',
      icon: <Code className="w-6 h-6" />,
      items: ['JavaScript/TypeScript', 'Python', 'Java', 'C++', 'React/Next.js', 'Node.js']
    },
    {
      category: 'Cybersecurity',
      icon: <Shield className="w-6 h-6" />,
      items: ['Network Security', 'Penetration Testing', 'Risk Assessment', 'Compliance', 'Incident Response']
    },
    {
      category: 'Cloud Computing',
      icon: <Cloud className="w-6 h-6" />,
      items: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'Microservices', 'DevOps']
    },
    {
      category: 'AI/ML',
      icon: <Brain className="w-6 h-6" />,
      items: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Computer Vision']
    },
    {
      category: 'Databases',
      icon: <Database className="w-6 h-6" />,
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Data Mining', 'ETL Pipelines']
    },
    {
      category: 'UI/UX Design',
      icon: <Palette className="w-6 h-6" />,
      items: ['User Research', 'Prototyping', 'Figma', 'Design Systems', 'Usability Testing']
    }
  ];

  const experiences = [
    {
      title: 'CEO & Founder',
      company: 'DAOU ENTERPRISE',
      period: '2020 - Present',
      description: 'Leading a technology-focused enterprise with emphasis on innovation and strategic growth. Overseeing multiple product development initiatives and establishing partnerships in the tech industry.',
      achievements: ['Scaled company revenue by 300%', 'Led team of 25+ professionals', 'Launched 8+ successful products']
    },
    {
      title: 'Senior Software Engineer',
      company: 'Technology Solutions',
      period: '2018 - 2020',
      description: 'Architected and developed enterprise-level applications with focus on scalability and security. Led cross-functional teams in delivering complex software solutions.',
      achievements: ['Reduced system downtime by 95%', 'Implemented CI/CD pipelines', 'Mentored 10+ junior developers']
    }
  ];

  const projects = [
    {
      title: 'HealthSage',
      description: 'AI-powered healthcare management platform improving patient outcomes through predictive analytics and automated workflows.',
      tech: ['React', 'Python', 'TensorFlow', 'Azure'],
      outcome: 'Improved patient care efficiency by 40%',
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      title: 'Intelligent Document Summarizer',
      description: 'Advanced NLP system that automatically extracts key insights from complex business documents using machine learning.',
      tech: ['Python', 'OpenAI GPT', 'FastAPI', 'MongoDB'],
      outcome: 'Reduced document review time by 75%',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      title: 'Aquaculture Management System',
      description: 'Comprehensive web application for managing aquaculture operations with IoT integration and real-time monitoring.',
      tech: ['Vue.js', 'Node.js', 'PostgreSQL', 'IoT'],
      outcome: 'Increased operational efficiency by 60%',
      image: 'https://images.pexels.com/photos/1643409/pexels-photo-1643409.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      title: 'Enterprise Financial Suite',
      description: 'Complete financial management system with automated reporting, contract management, and HR integration.',
      tech: ['Angular', 'Spring Boot', 'PostgreSQL', 'Docker'],
      outcome: 'Streamlined financial processes for 500+ employees',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${darkMode ? 'bg-slate-900/95' : 'bg-white/95'} backdrop-blur-sm border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="font-bold text-xl">DAOU</div>
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors hover:text-blue-600 ${activeSection === item.id ? 'text-blue-600' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    DAOU ENTERPRISE
                  </span>
                </h1>
                <h2 className="text-2xl lg:text-3xl font-semibold text-slate-600 dark:text-slate-300">
                  CEO & IT Specialist
                </h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl">
                  Visionary leader driving innovation at the intersection of technology and business. 
                  Transforming ideas into scalable solutions that shape the future.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
                >
                  Get In Touch <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="border border-slate-300 dark:border-slate-600 hover:border-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  View Projects
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
                <div className="text-8xl font-bold text-blue-600/30">CEO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">About Me</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Combining executive leadership with deep technical expertise to drive innovation and growth
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p>
                  As CEO of DAOU ENTERPRISE, I lead with a unique blend of business acumen and hands-on technical expertise. 
                  My journey in technology began with a passion for solving complex problems through innovative software solutions.
                </p>
                <p>
                  My educational foundation includes studies at the prestigious University of Debrecen and KIIT University, 
                  where I developed a strong theoretical understanding complemented by practical application in real-world scenarios.
                </p>
                <p>
                  Today, I specialize in software engineering, cybersecurity, data management, cloud computing, and AI-driven applications. 
                  My approach combines strategic thinking with technical implementation, ensuring that our solutions not only meet 
                  current needs but anticipate future challenges.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl">
                <Users className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Leadership</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Proven track record in building and scaling technology teams
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl">
                <Code className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Driving technological advancement through creative solutions
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl">
                <Shield className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Security</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Expert in cybersecurity and risk management strategies
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl">
                <Brain className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">AI/ML</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Leveraging artificial intelligence for business transformation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-20 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Experience</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              A journey of leadership, innovation, and technical excellence
            </p>
          </div>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                    <p className="text-lg text-blue-600 font-semibold">{exp.company}</p>
                  </div>
                  <div className="flex items-center text-slate-600 dark:text-slate-400 mt-2 lg:mt-0">
                    <Calendar className="w-5 h-5 mr-2" />
                    {exp.period}
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-6">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <span key={achievementIndex} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Skills & Expertise</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Comprehensive technical knowledge across multiple domains
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <div className="text-blue-600 mr-3">{skill.icon}</div>
                  <h3 className="text-xl font-semibold">{skill.category}</h3>
                </div>
                <div className="space-y-2">
                  {skill.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-2" />
                      <span className="text-slate-600 dark:text-slate-400">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Projects & Portfolio</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Innovative solutions that drive real business value
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-green-600 dark:text-green-400">
                    <Award className="w-5 h-5 mr-2" />
                    <span className="font-semibold">{project.outcome}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Philosophy & Insights</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Thoughts on leadership, technology, and the future
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <article className="bg-slate-50 dark:bg-slate-800 p-8 rounded-xl">
                <div className="flex items-center mb-4">
                  <Lightbulb className="w-6 h-6 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold">Innovation Through Collaboration</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  True innovation happens when diverse minds come together to solve complex problems. 
                  In my experience leading teams, the most breakthrough solutions emerge from collaborative environments 
                  where technical expertise meets creative thinking.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Published 2 days ago</p>
              </article>
              <article className="bg-slate-50 dark:bg-slate-800 p-8 rounded-xl">
                <div className="flex items-center mb-4">
                  <Brain className="w-6 h-6 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold">The Future of AI in Business</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Artificial Intelligence is not about replacing human intelligence, but amplifying it. 
                  The key to successful AI implementation lies in understanding where human creativity 
                  and machine efficiency can work in harmony.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Published 1 week ago</p>
              </article>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl">
                <h4 className="font-bold mb-4">Weekly Insights</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Join my weekly newsletter for insights on technology trends, leadership strategies, and innovation in business.
                </p>
                <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                  Subscribe
                </button>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl">
                <h4 className="font-bold mb-4">Recent Topics</h4>
                <ul className="space-y-2 text-sm">
                  <li className="text-slate-600 dark:text-slate-400">• Cybersecurity in Remote Work</li>
                  <li className="text-slate-600 dark:text-slate-400">• Cloud Migration Strategies</li>
                  <li className="text-slate-600 dark:text-slate-400">• Building Resilient Teams</li>
                  <li className="text-slate-600 dark:text-slate-400">• Data-Driven Decision Making</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Let's discuss how we can work together to drive innovation
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-blue-600 mr-3" />
                    <span>ceo@daou-enterprise.com</span>
                  </div>
                  <div className="flex items-center">
                    <Linkedin className="w-5 h-5 text-blue-600 mr-3" />
                    <a href="#" className="text-blue-600 hover:text-blue-700">LinkedIn Profile</a>
                  </div>
                  <div className="flex items-center">
                    <Github className="w-5 h-5 text-blue-600 mr-3" />
                    <a href="#" className="text-blue-600 hover:text-blue-700">GitHub Profile</a>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">Let's Collaborate</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Whether you're interested in strategic partnerships, technical consulting, 
                  or innovative project collaboration, I'm always open to meaningful conversations.
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li>• Technology Strategy Consulting</li>
                  <li>• Partnership Opportunities</li>
                  <li>• Speaking Engagements</li>
                  <li>• Technical Advisory</li>
                </ul>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-800"
                    placeholder="Tell me about your project or idea..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  Send Message <ExternalLink className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-600 dark:text-slate-400">
            © 2024 DAOU ENTERPRISE. Building the future through innovation and leadership.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;