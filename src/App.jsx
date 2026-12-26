import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Typewriter from "typewriter-effect";
import './App.css'
 function App() {
  const projects = [
    {
      id: 1,
      title: "Najmat Alarab Visa Agency ",
      isClient: true,
      description:
        "Clean and modern website for visa documents clearing service with responsive design.",
      tech: ["React.js", "Tailwind", "Responsive UI"],
      image:
        "/image/1.jpg",
      liveDemo:"https://najmatalarabdocsclearing.com"
    },
    {
      id: 2,
      title: "Video Hub",
      description:
        "Full Stack Video sharing website like youtube with user authentication,Dark & Light Mode,Video Upload & Playback,Profile Management, and responsive design.",
      tech: ["React.js", "Tailwind", "nodejs","express","mongodb"],
      image:
        "/image/2.jpg",
        liveDemo:"https://www.linkedin.com/posts/roman-ali-frontend_fullstackdevelopment-webdevelopment-mernstack-ugcPost-7523079273906135040-qcBY/"
      },
      {
      id: 3,
    title: "MindMate AI Chatbot",
      description:
        "MindMate AI is an intelligent conversational assistant powered by the Gemini API. Designed for seamless and personalized interactions, it features secure user authentication and automatic chat history saving",
      tech: ["React.js","Gemini API Key", "Tailwind", "nodejs","express","mongodb"],
      image:
        "/image/image (1).jpg",
        liveDemo:"https://lnkd.in/p/d7hG8UZT"

      },

    {
      id: 4,
  title: "Be My Courier Dashboard",
      description:
        "Clean and modern dashboard frontend with reusable components.",
      tech: ["React.js", "Tailwind", "Responsive UI","Dashboard"],
      image:
        "/image/Untitled.jpg",
      liveDemo:"https://be-my-courier.vercel.app/"

      },
      {
      id: 5,
      title: "Amazora Web",
      description:
        "Clean and modern E-Commerce web.Focused on performance and shopping flow.",
      tech: ["Vue.js", "Tailwind", "Responsive UI"],
      image:
        "/image/amazora-teal.vercel.app_(iPad Pro).jpg",
      liveDemo:"https://amazora-teal.vercel.app/"
      },
      {
      id: 6,
      title: "ForageBoard Web",
      description:
        "A sleek, responsive web dashboard designed to help users manage tasks and data efficiently. Features Dark/Light mode toggle and a clean interface.",
      tech: ["Vue.js", "Tailwind", "Responsive UI"],
      image:
        "/image/12.jpg",
        liveDemo:"https://forge-board.vercel.app/"
      },
      ,
      {
      id: 7,
        title: "Weather Web",
      description:
        "Real-time weather forecast webapp built with react and tailwind css.  ",
      tech: ["React.js", "Tailwind", "Responsive UI",],
      image:
        "/image/Untitled2.jpg",
      liveDemo:"https://react-weather-web.vercel.app/"
      },
  ];

  const skills = [
     "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Vue.js",
    "Tailwind CSS",
    "Node js ",
    "MongoDB",
    "Express js",
    "Responsive Web Design",
    "Git & GitHub",
    "API Integration",
    
   
  ];
  const Constact=[
    {icon:"fab fa-linkedin",title:"LinkedIn",Link:"https://www.linkedin.com/in/romanali2/"},
     {icon:"fab fa-instagram",title:"Instagram",Link:"https://www.instagram.com/roman_ali9/"},
     {icon:"fas fa-briefcase",title:"Fiverr",Link:"https://www.fiverr.com/s/mmYeqmR"},
     {icon:"fab fa-github",title:"Github",Link:"https://github.com/RomanAli3"},
     {icon:"fab fa-whatsapp",title:"Whatsapp",Link:"https://wa.me/923219239412?text=Hi%2C%20im%20a%20website%20developer"}

    ]

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="bg-linear-to-b from-white to-purple-50 min-h-screen text-gray-900 scroll-smooth">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-purple-100"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-3 md:gap-0 justify-between items-center">
          <h1 className="text-2xl font-bold text-purple-700">Roman Ali</h1>

          <div className="flex gap-5 md:gap-8 font-medium text-gray-700">
            {["About", "Projects", "Skills", "Contact"].map((item, i) => (
              <a
                key={i}
                href={`#${item.toLowerCase()}`}
                className="hover:text-purple-600 transition"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <p className="text-purple-600 font-semibold mb-3">
            WELCOME TO MY PORTFOLIO

          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Hi, I am <br/><span className="text-purple-600">ROMAN ALI</span>
          </h1>

          <p className="text-purple-600 font-semibold text-2xl p-2">
        <Typewriter
        className=""
      options={{
        strings: ["Full Stack Web Developer", "Freelancer", "Student"],
        autoStart: true,
        loop: true,
        deleteSpeed: 70,
      }}
    />
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="bg-purple-600 hover:bg-purple-700 transition text-white px-7 py-3 rounded-2xl font-semibold shadow-lg"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/Roman CV.pdf"
              download
              className="border border-purple-300 hover:bg-purple-100 transition px-7 py-3 rounded-2xl font-semibold"
            >
              Download Resume
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-purple-700 blur-xl opacity-30 rounded-full" />

          <motion.div
            whileHover={{ scale: 1.03, rotate: 1 }}
            className="relative flex justify-center bg-white/70 backdrop-blur-xl border border-purple-100 rounded-3xl p-8 shadow-2xl text-center"
          >
            <img
              src="/image/photo.jpg"
              alt="developer"
              className="rounded-full text-center w-50 md:h-80 md:w-80 h-50 "
            />
          </motion.div>
        </motion.div>
      </section>

      {/* About */}
      <motion.section
        id="about"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <div className="bg-white rounded-3xl p-10 shadow-xl border border-purple-100">
          <h2 className="text-4xl font-bold mb-6 text-purple-700">About Me</h2>

          <p className="text-gray-600 text-md leading-9">
           Hi, I’m Roman Ali from Pakistan. I’m a Full Stack Web Developer passionate about building modern, responsive, and functional web applications using React.js, Vue.js, Node.js, Express.js, MongoDB, and Tailwind CSS. I’m a first year DIT student, continuing to expand my knowledge in Computer Science and Web Development. I enjoy turning ideas into real world projects and continuously improving my skills through building and learning.<br/>
<strong className="text-purple-500">" Hard work beats talent when talent doesn’t work hard "</strong>
          </p>
        </div>
      </motion.section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-purple-700 mb-12">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl border border-purple-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-74 w-full "
              />
           

              <div className="p-6">
                   {project.isClient && (
  <span className="inline-flex  items-center gap-2 mb-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
    <span className="w-2 h-2 rounded-full bg-green-500" />
    Client Project
  </span>
)}
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tech.map((item, index) => (
                    <span
                      key={index}
                      className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex items-end gap-4">
                  <a target="_blank" href={project.liveDemo} className="bg-purple-600 cursor-pointer  text-white px-5 py-2 rounded-xl hover:bg-purple-700 transition">
                    Live Demo
                  </a>
                 
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-purple-700 mb-12">Skills</h2>

        <div className="flex flex-wrap gap-5">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1 }}
              className="bg-white border border-purple-100 px-6 py-4 rounded-2xl shadow-md font-medium"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}``
      <motion.section
        id="contact"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <div className="bg-white rounded-3xl p-10 shadow-xl border border-purple-100">
          <h2 className="text-4xl font-bold text-purple-700 mb-10">
            Contact Me
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {Constact.map((item, i) => (
           <a target="_blank" href={item.Link} className="bg-purple-100 hover:bg-purple-200/90 transition items-center py-3 rounded-2xl ">
                <motion.a
                key={i}
                whileHover={{ scale: 1.05 }}
                className="text-center font-semibold"
              > 
              <h1><i className={item.icon}></i> {item.title}</h1> 
            
              </motion.a>
              </a>
          
            ))}
          </div>
        </div>
      </motion.section>
    
      {/* Footer */}
      <footer className="border-t border-purple-100 py-8 text-center text-gray-500">
        © 2026 All Rights Reserved.
      </footer>
    </div>
  );
}

export default App