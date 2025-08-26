import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Github, Linkedin, FileText } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Real Estate Management System (Full Stack)",
      tech: "React.js, Spring Boot, MySQL",
      desc: "Property listing, agent/user/admin dashboards, authentication, role-based access, CRUD operations.",
      link: "#",
    },
    {
      title: "Student CRM (React + Express.js + MySQL)",
      tech: "React.js, Express.js, MySQL",
      desc: "Student profile management, academic records, and admin controls for efficient data handling.",
      link: "#",
    },
    {
      title: "Organic Fruits & Veggie E-Commerce Store",
      tech: "React.js, Spring Boot, MySQL",
      desc: "Product catalog, cart management, order placement, and secure backend APIs.",
      link: "#",
    },
    {
      title: "Car Selling Website",
      tech: "HTML, CSS, JavaScript",
      desc: "Responsive UI, vehicle catalog, and enquiry system.",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 text-gray-900 dark:text-gray-100 p-6">
      {/* About Me */}
      <section className="max-w-4xl mx-auto text-center mb-12">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold mb-4">
          Yuvan Shankar G
        </motion.h1>
        <p className="text-lg leading-relaxed">
          I am a <span className="font-semibold">B.E. Computer Science and Engineering</span> student (Graduating 2026) at Sri Krishna College of Technology, Coimbatore. I am passionate about frontend engineering and full-stack development, with strong expertise in React.js, Redux, and SQL, supported by solid problem-solving skills in Data Structures and Algorithms. I aim to build scalable, efficient, and user-focused applications that merge technology with real-world impact.
        </p>
      </section>

      {/* Skills */}
      <section className="max-w-4xl mx-auto mb-12">
        <h2 className="text-2xl font-bold mb-4">Skills</h2>
        <p className="leading-relaxed">
          <span className="font-semibold">Frontend:</span> React.js, Redux, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3 <br />
          <span className="font-semibold">Backend:</span> Spring Boot, Express.js, REST APIs <br />
          <span className="font-semibold">Database:</span> MySQL, SQL <br />
          <span className="font-semibold">Programming:</span> Java, C++, Python <br />
          <span className="font-semibold">Core CS:</span> Data Structures & Algorithms, OOP, DBMS, Operating Systems
        </p>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto mb-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((proj, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition-all h-full">
                <CardContent className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{proj.tech}</p>
                    <p className="mb-4">{proj.desc}</p>
                  </div>
                  <a href={proj.link} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full">View Project</Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Links */}
      <section className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4">Links</h2>
        <div className="flex justify-center gap-6">
          <a href="https://github.com/YUVAN-5" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600">
            <Github /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/yuvan-shankar-g" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600">
            <Linkedin /> LinkedIn
          </a>
          <a href="https://drive.google.com/file/d/1LLA9caxtzWY9f-ilxBTjKz8wlyaan82Y/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600">
            <FileText /> Resume
          </a>
        </div>
      </section>
    </div>
  );
}
