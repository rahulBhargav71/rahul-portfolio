'use client';
import { ReactNode } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";


type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
};

function Card({ children, className = "" }: Props) {
  return <div className={`bg-white rounded-2xl shadow-md ${className}`}>{children}</div>;
}

function CardContent({ children, className = "" }: Props) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

function Button({ children, href }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
    >
      {children}
    </a>
  );
}
export default function Portfolio() {
  const skills = [
    "C++",
    "HTML",
    "CSS",
    "SQL",
    "JavaScript",
    "TypeScript",
    "ReactJS",
    "NextJS",
    "NodeJS",
    "PostgreSQL",
    "MongoDB"
  ];

  const projects = [
    {
      title: "CaseXpress",
      desc: "An e-commerce solution where users can design custom phone cases using their own images and place shipping orders. Integrated Stripe as payment gateway. Implemented a user-friendly drag-and-drop interface for uploading files, simplifying the process for customers to customize their orders. Created a fully custom phone case configurator, allowing customers to personalize their phone cases with ease. Implemented secret admin dashboard to manage orders. Integrated authentication using Kinde, providing secure and efficient user login and registration. Tech stack used : React.js , Next.js14 ,PostgreSQL, Tailwind CSS ,TypeScript, shadcn/ui ,Stripe, Kinde Auth",
      link: "https://caseexpress.onrender.com/",
    },
    {
      title: "Artflow",
      desc: "A real-time collaborative whiteboard app built with **React.js, Next.js, Tailwind CSS, shadcn/ui, Fabric.js, and Liveblocks**, enabling multiple users to draw, comment, and react simultaneously. Features include freehand drawing tools, shape creation, live cursor chat, reactions, history tracking, and file export — all optimized for smooth multi-user performance and seamless real-time synchronization.",
      link: "https://art-flow.vercel.app/",
    },
  ];
  const codingProfiles = [
    { name: "LeetCode", link: "https://leetcode.com/u/rbh_code/", icon: "💻" },
   
  ];
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="flex flex-col items-center justify-center py-16 text-center bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-2"
        >
          Rahul Bhargav
        </motion.h1>
        <p className="text-lg font-medium">Software Developer</p>
        <div className="flex gap-4 mt-4">
          <a href="https://www.linkedin.com/in/rahul-bhargav-a14332257/" className="hover:text-gray-200"><Linkedin /></a>
          <a href="https://github.com/rahulBhargav71" className="hover:text-gray-200"><Github /></a>
          <a href="rahulbhargav27524@gmail.com" className="hover:text-gray-200"><Mail /></a>
          <a href="#" className="hover:text-gray-200"><Phone /></a>
        </div>
      </header>

      {/* About */}
      <section className="max-w-4xl mx-auto text-center py-12 px-4">
        <h2 className="text-3xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-600 leading-relaxed">
          I’m a passionate Software Developer skilled in building modern web applications using the MERN stack and TypeScript.
          I enjoy solving complex problems and crafting efficient, scalable digital solutions.
        </p>
      </section>

      {/* Skills */}
      <section className="bg-white py-12">
        <h2 className="text-3xl font-semibold text-center mb-6">Skills</h2>
        <div className="flex flex-wrap justify-center gap-3 px-6">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="py-12 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-8">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto px-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="shadow-md hover:shadow-lg transition">
                <CardContent>
                  <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                  <p className="text-gray-600 mb-4">{p.desc}</p>
                  <Button href={p.link}>View Project</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Coding Profiles */}
      <section className="bg-white py-12 text-center">
        <h2 className="text-3xl font-semibold mb-6">Coding Profiles</h2>
        <div className="flex justify-center gap-6">
          {codingProfiles.map((p, i) => (
            <motion.a
              key={i}
              href={p.link}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 bg-gray-100 px-6 py-3 rounded-xl shadow hover:bg-blue-100 transition text-gray-700"
            >
              <span className="text-2xl">{p.icon}</span>
              <span className="font-medium">{p.name}</span>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Resume */}
      <section className="py-12 bg-gray-50 text-center">
        <h2 className="text-3xl font-semibold mb-4">Resume</h2>
        <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
        Download a copy of my resume to see my academic profile, projects, skills, and contact details.
        </p>
        <div className="flex justify-center gap-4">
          <a
          href="https://drive.google.com/file/d/1Lqifr6qY3M_iXpvQEiTD7ZLEx6bfbH5t/view?usp=sharing"
          download
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
          >
            Resume
          </a>
          <a
          href="https://drive.google.com/file/d/1Lqifr6qY3M_iXpvQEiTD7ZLEx6bfbH5t/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-transparent border border-gray-300 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
          >
          View Resume
          </a>
        </div>
      </section>

      {/* Education */}
      <section className="bg-white py-12 text-center">
        <h2 className="text-3xl font-semibold mb-4">Education</h2>
        <p className="text-gray-700">
          <strong>B.Tech in Electrical Engineering</strong><br />
          MNNIT Allahabad | CPI: 8.1
        </p>
      </section>

      {/* Contact */}
      <footer className="py-8 text-center bg-gray-900 text-gray-300">
        <p>Connect with me:</p>
        <div className="flex justify-center gap-4 mt-3">
          <a href="https://www.linkedin.com/in/rahul-bhargav-a14332257/" className="hover:text-white"><Linkedin /></a>
          <a href="https://github.com/rahulBhargav71" className="hover:text-white"><Github /></a>
          <a href="rahulbhargav27524@gmail.com" className="hover:text-white"><Mail /></a>
          <a href="" className="hover:text-white"><Phone /></a>
        </div>
        <p className="mt-4 text-sm text-gray-400">© 2025 Rahul Bhargav. All rights reserved.</p>
      </footer>
    </div>
  );
}