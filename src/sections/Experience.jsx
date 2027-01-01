import { motion } from "framer-motion";

const experiences = [
  {
    company: "NOVICBASE",
    role: "Frontend Developer Intern",
    date: "Jan 2026 - April 2026",
    location: "Surat (Remote)",
    points: [
      "Built responsive landing pages, portfolio sites and e-commerce pages with React.js and Tailwind CSS.",
      "Worked with designers and backend developers to ship clean, cross-browser-compatible UIs.",
    ],
  },
  {
    company: "INFOLABZ IT SERVICES PVT. LTD.",
    role: "React.js Developer Intern",
    date: "July 2025",
    location: "Ahmedabad (Remote)",
    points: [
      "Built responsive UIs with React components, hooks and state management.",
      "Contributed to two production projects using a reusable component architecture.",
    ],
  },
];

function Experience() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mt-20 px-2 max-w-4xl flex flex-col gap-2 justify-start text-white"
    >
      <h2 className="text-xl font-bold">Experience</h2>

      {experiences.map((job, index) => (
        <div key={job.company} className={index > 0 ? "pt-10" : ""}>
          <div className="flex flex-col xs:flex-row justify-between text-neutral-200 text-base">
            <div>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
            </div>
            <div className="xs:text-right">
              <p>{job.date}</p>
              <p>{job.location}</p>
            </div>
          </div>

          <ul className="list-disc pl-4 pt-4 text-base text-neutral-300">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
  );
}

export default Experience;
