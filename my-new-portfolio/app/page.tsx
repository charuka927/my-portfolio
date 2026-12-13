"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const CONTACT_EMAIL = "hmcpherath927@gmail.com";
const CONTACT_PHONE = "+94773121506";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    };
  }, []);

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formError) setFormError(null);
    if (isSubmitted) setIsSubmitted(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFormError("Please fill in all fields before sending your message.");
      setIsSubmitted(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      setIsSubmitted(false);
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    setIsSubmitted(false);

    if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    submitTimerRef.current = setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 500);
  };

  const handleHireMeClick = () => {
    setIsOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const { scrollY } = useScroll();
  const navBackground = useTransform(scrollY, [0, 120], ["rgba(0,0,0,0.5)", "rgba(0,0,0,0.8)"]);
  const navBorder = useTransform(scrollY, [0, 120], ["rgba(255,255,255,0.1)", "rgba(255,255,255,0.25)"]);

  const navItems = ['Home', 'About', 'Experience', 'Education', 'Skills', 'Projects', 'Contact'];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[url('/bck.jpg')] bg-cover bg-center bg-fixed text-white">
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 px-8 pb-8 pt-24 md:px-20 md:pt-28">
      {/* Navbar */}
      <motion.nav
        className="fixed top-0 left-0 w-full z-[100] flex items-center justify-between px-4 py-4 md:px-8 backdrop-blur-md border-b"
        style={{
          backgroundColor: navBackground,
          borderColor: navBorder,
        }}
      >
        <div className="text-2xl font-bold tracking-tighter text-purple-400">Portfolio.</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10 text-lg">
          {navItems.map((item) => (
            <motion.a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="relative px-2 py-1 cursor-pointer font-medium"
              whileHover={{ color: "#22d3ee" }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Mobile Hamburger Button */}
        <button className="md:hidden text-2xl z-50" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-gray-900/95 p-8 flex flex-col items-center space-y-6 md:hidden rounded-lg z-40 border border-cyan-500/20"
            >
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-xl font-medium hover:text-cyan-400">
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="scroll-mt-24 md:scroll-mt-28 flex flex-col-reverse md:flex-row items-center justify-between gap-12 mb-32">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold">
            Hi, I&apos;m <br /><span className="text-cyan-400">Charuka Prabhasha Herath</span>
          </h1>
          <h2 className="text-3xl mt-4 text-blue-300">Undergraduate</h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
            I am a motivated IT undergraduate at SLIIT with a deep passion for UI/UX design and user-centered development. I specialize in bridging the gap between technical functionality and aesthetic design, ensuring that every interface I build is clean, intuitive, and user-friendly. With a solid foundation in modern web frameworks and design tools like Figma, I am eager to apply my skills to real-world projects and grow as a UI/UX professional.
          </p>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleHireMeClick}
              className="cursor-pointer bg-cyan-900/30 border border-cyan-500 px-8 py-3 rounded-full font-semibold hover:bg-cyan-500 hover:text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 transition-all"
            >
              Hire Me
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="border border-purple-500 px-8 py-3 rounded-full font-semibold hover:bg-purple-900 transition-all"
            >
              MY CV
            </button>
          </div>
        </div>

        {/* Profile Image with Glow Effect */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-cyan-500/30 p-2 shadow-[0_0_60px_-10px_rgba(34,211,238,0.6)]"
        >
          <Image
            src="/photo.png" 
            alt="Charuka Prabhasha Herath"
            fill
            className="rounded-full object-cover"
          />
        </motion.div>
      </section>

      {/* CV Download Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-[110] bg-black/80 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }} 
              className="bg-gray-900 p-8 rounded-2xl border border-cyan-500 max-w-sm w-full"
            >
              <h3 className="text-xl font-bold mb-6 text-center">Select Download Format</h3>
              <div className="flex flex-col gap-4">
                <a href="/cv.pdf" download="Charuka_CV.pdf" className="bg-cyan-600 p-3 text-center rounded-lg hover:bg-cyan-700 transition-all">Download as PDF</a>
                <a href="/cv.jpg" download="Charuka_CV.jpg" className="bg-gray-700 p-3 text-center rounded-lg hover:bg-gray-600 transition-all">Download as JPG</a>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 mt-2 hover:underline">Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Experience Section */}
      <section id="experience" className="py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <p className="text-cyan-400 font-bold tracking-widest uppercase mb-2">Experience</p>
          <h2 className="text-4xl font-bold">Work Experience</h2>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8">
          {[
            {
              role: "UI/UX Designer Intern",
              company: "Gamage Recruiters (Pvt) Ltd",
              duration: "July 2026 – Present",
              highlights: [
                "Designing responsive web and mobile UI/UX interfaces in Figma.",
                "Collaborating across multi-module design projects and maintaining consistent design guidelines.",
                "Reviewing daily graphic design tasks for fellow interns.",
              ],
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -6, scale: 1.01, borderColor: "#22d3ee" }}
              className="rounded-2xl border border-gray-800 bg-gray-900/90 p-7 shadow-lg shadow-black/20 backdrop-blur-sm transition-all"
            >
              <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
                      <rect x="3" y="7" width="18" height="13" rx="2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-cyan-400">{item.role}</h3>
                    <p className="mt-1 text-base font-medium text-gray-200">{item.company}</p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300">
                  {item.duration}
                </span>
              </div>

              <ul className="space-y-3 text-sm leading-relaxed text-gray-300">
                {item.highlights.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <p className="text-cyan-400 font-bold tracking-widest uppercase mb-2">Education</p>
          <h2 className="text-4xl font-bold">My Academic Journey</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              institution: "SLIIT",
              degree: "BSc (Hons) in Information Technology Specialization",
              duration: "2023 May - Present",
              description: "Studying software engineering, UI/UX, web technologies, and modern application development with a strong focus on user-centered design.",
            },
            {
              institution: "IMBS Green Campus",
              degree: "Diploma in Information Technology",
              duration: "2026 April - Present",
              description: "Completed studies in Physical Science stream with a strong academic foundation in problem-solving and analytical thinking.",
            },
            {
              institution: "Aquinas College of Higher Studies",
              degree: "Certificate in Information & Communication Technology Technician",
              duration: "2025 Jan - 2025 Aug",
              description: "Built a strong base in academics, leadership, and extracurricular participation during secondary education.",
            },
            {
              institution: "Cisco Network Academy",
              degree: "Introduction to Cybersecurity",
              duration: "2026",
              description: "Built a strong base in academics, leadership, and extracurricular participation during secondary education.",
            },
            {
              institution: "Cisco Network Academy",
              degree: "Getting Started with Cisco Packet Tracer",
              duration: "2026",
              description: "Built a strong base in academics, leadership, and extracurricular participation during secondary education.",
            },
            {
              institution: "Sri Saranankara National College, Bingiriya.",
              degree: "G.C.E. Advanced Level",
              duration: "2021(2022)",
              description: "G.C.E. Advanced Level in Art stream",
            },
            {
              institution: "Sri Saranankara National College, Bingiriya.",
              degree: "G.C.E. Ordinary Level",
              duration: "2018",
              description: "G.C.E. Ordinary Level",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -6, scale: 1.01, borderColor: "#22d3ee" }}
              className="rounded-2xl border border-gray-800 bg-gray-900/90 p-7 shadow-lg shadow-black/20 transition-all"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16.5v3a2 2 0 005 0v-3" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-cyan-400">{item.institution}</h3>
              <p className="mb-3 text-sm font-medium text-gray-300">{item.degree}</p>
              <p className="mb-4 text-sm text-cyan-300">{item.duration}</p>
              <p className="text-sm leading-relaxed text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <p className="text-cyan-400 font-bold tracking-widest uppercase mb-2">Skills</p>
          <h2 className="text-4xl font-bold">Technical Expertise</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {[
            {
              title: "Frontend",
              accent: "cyan",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 3H5a2 2 0 00-2 2v3m0 10v3a2 2 0 002 2h3m8-18h3a2 2 0 012 2v3m0 10v3a2 2 0 01-2 2h-3" />
                  <rect x="8" y="8" width="8" height="8" rx="2" />
                </svg>
              ),
              skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML/CSS"],
            },
            {
              title: "Backend",
              accent: "purple",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 8h8M8 12h5M8 16h3" />
                </svg>
              ),
              skills: ["Node.js", "Express", "REST APIs", "MongoDB", "Firebase"],
            },
            {
              title: "Tools & Design",
              accent: "amber",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 4H6a2 2 0 00-2 2v4m10-6h4a2 2 0 012 2v4M4 14v4a2 2 0 002 2h4m10-6v4a2 2 0 01-2 2h-4" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ),
              skills: ["Git", "GitHub", "Figma", "VS Code", "Postman"],
            },
          ].map((category, index) => {
            const accentStyles = {
              cyan: {
                border: "border-cyan-500/50",
                title: "text-cyan-400",
                iconWrap: "border-cyan-500/30 bg-cyan-900/20 text-cyan-400",
                badge: "border-cyan-500/20 bg-cyan-900/20 text-cyan-200 hover:border-cyan-400 hover:bg-cyan-800/30",
                hoverGlow: "0 0 0 1px rgba(34,211,238,0.15), 0 0 24px rgba(34,211,238,0.2)",
              },
              purple: {
                border: "border-purple-500/50",
                title: "text-purple-400",
                iconWrap: "border-purple-500/30 bg-purple-900/20 text-purple-400",
                badge: "border-purple-500/20 bg-purple-900/20 text-purple-200 hover:border-purple-400 hover:bg-purple-800/30",
                hoverGlow: "0 0 0 1px rgba(168,85,247,0.15), 0 0 24px rgba(168,85,247,0.2)",
              },
              amber: {
                border: "border-amber-500/50",
                title: "text-amber-400",
                iconWrap: "border-amber-500/30 bg-amber-900/20 text-amber-400",
                badge: "border-amber-500/20 bg-amber-900/20 text-amber-200 hover:border-amber-400 hover:bg-amber-800/30",
                hoverGlow: "0 0 0 1px rgba(245,158,11,0.15), 0 0 24px rgba(245,158,11,0.2)",
              },
            };

            const style = accentStyles[category.accent as keyof typeof accentStyles];

            return (
              <motion.div
                key={index}
                whileHover={{ y: -6, scale: 1.01, borderColor: style.border.replace("border-", "").replace("/50", ""), boxShadow: style.hoverGlow }}
                className={`rounded-2xl border bg-gray-900/90 p-6 shadow-lg shadow-black/20 backdrop-blur-sm transition-all ${style.border}`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full border ${style.iconWrap}`}>
                    {category.icon}
                  </div>
                  <h3 className={`text-xl font-semibold ${style.title}`}>{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full border px-3 py-2 text-sm text-gray-200 transition-all ${style.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <p className="text-cyan-400 font-bold tracking-widest uppercase mb-2">Projects</p>
          <h2 className="text-4xl font-bold">My Recent Work</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Air Ticket Reservation System', desc: 'Airline reservation system with search filters.' },
            { title: 'Spare Parts Selling System', desc: 'Spare parts selling platform with inventory management.' },
            { title: 'Online Grocery Store', desc: 'Online grocery shopping platform with real-time inventory updates.' },
            { title: 'Financial Tracking Application', desc: 'Application for tracking financial transactions and reports.' },
            { title: 'Restaurant Mobile Application', desc: 'Mobile application for restaurant ordering and management.' },
            { title: 'Redesign MD Foods Website', desc: 'Fixed website design and layout.' },
            { title: 'Student Collaboration & Support System', desc: 'Student Collaboration & Support System.' },
            { title: 'Library Seat Booking System', desc: 'Library Seat Booking System.' },
          ].map((proj, index) => (
            <div key={index} className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-cyan-500 transition-all">
              <h3 className="text-2xl font-bold text-cyan-400">{proj.title}</h3>
              <p className="mt-4 text-gray-400">{proj.desc}</p>
              <button className="mt-6 text-cyan-400 hover:underline">View Details →</button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <p className="text-cyan-400 font-bold tracking-widest uppercase mb-2">Contact</p>
          <h2 className="text-4xl font-bold">Get In Touch</h2>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column: Contact Info & Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-5"
          >
            <p className="text-base leading-relaxed text-gray-300">
              I&apos;m open to UI/UX design internships, web and software development opportunities, and creative collaborations. Feel free to reach out directly or send a message using the form.
            </p>

            {/* Email Card */}
            <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-6 backdrop-blur-sm transition-colors hover:border-cyan-500/50">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Email</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-medium text-cyan-400 hover:underline sm:text-base">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="w-fit rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition-all hover:border-cyan-400 hover:bg-cyan-500/20"
                >
                  {copiedEmail ? "Copied!" : "Copy Email"}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-6 backdrop-blur-sm transition-colors hover:border-cyan-500/50">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Phone</p>
                  <a href={`tel:${CONTACT_PHONE}`} className="text-base font-medium text-cyan-400 hover:underline">
                    {CONTACT_PHONE}
                  </a>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-6 backdrop-blur-sm transition-colors hover:border-cyan-500/50">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Location</p>
                  <p className="text-base font-medium text-gray-200">Chilaw, Sri Lanka</p>
                </div>
              </div>
            </div>

            {/* Social / Profile Links Card */}
            <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-6 backdrop-blur-sm transition-colors hover:border-cyan-500/50">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Profiles &amp; Socials</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/charuka927"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-800/80 px-4 py-2.5 text-sm font-medium text-gray-200 transition-all hover:border-cyan-400 hover:text-cyan-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/charukaprabhasha927/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-800/80 px-4 py-2.5 text-sm font-medium text-gray-200 transition-all hover:border-cyan-400 hover:text-cyan-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-xl border border-gray-800 bg-gray-900/90 p-6 backdrop-blur-sm md:p-8"
          >
            <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
              {([
                { id: "contact-name", name: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "contact-email", name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
                { id: "contact-subject", name: "subject", label: "Subject", type: "text", placeholder: "Project inquiry or collaboration" },
              ] as const).map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="mb-2 block text-sm font-medium text-gray-300">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.name}
                    type={field.type}
                    required
                    value={formData[field.name]}
                    onChange={(e) => updateField(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-gray-700 bg-gray-950/70 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-400"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-gray-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none rounded-lg border border-gray-700 bg-gray-950/70 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-400"
                />
              </div>

              {formError && (
                <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                  {formError}
                </p>
              )}

              {isSubmitted && (
                <p role="status" className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm text-cyan-300">
                  Thank you! Your message has been received and I&apos;ll get back to you soon.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white transition-all hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
      </div>
    </main>
  );
}