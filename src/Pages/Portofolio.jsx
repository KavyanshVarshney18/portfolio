import React, { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import AOS from "aos";
import "aos/dist/aos.css";
import { Code, Award, Boxes } from "lucide-react";

import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import Certificate from "../components/Certificate";

/* =======================
   LOCAL CERTIFICATES
======================= */
import azureAI from "../assets/certificates/azure_ai.png";
import cris from "../assets/certificates/cris.png";
import generativeAI from "../assets/certificates/generative_ai.png";
import git from "../assets/certificates/git.png";
import manipal from "../assets/certificates/manipal.png";
import nptel from "../assets/certificates/nptel.png";
import python from "../assets/certificates/python.png";
import sixSigma from "../assets/certificates/six_sigma.png";

const certificates = [
  { Img: azureAI, title: "Azure AI Fundamentals", issuer: "Microsoft" },
  { Img: generativeAI, title: "Generative AI", issuer: "Microsoft" },
  { Img: cris, title: "Internship Certificate", issuer: "CRIS (Govt. of India)" },
  { Img: git, title: "Git & GitHub", issuer: "Developer Training" },
  { Img: python, title: "Python Programming", issuer: "Online Certification" },
  { Img: nptel, title: "NPTEL Course", issuer: "IIT / NPTEL" },
  { Img: manipal, title: "Technical Training", issuer: "Manipal University" },
  { Img: sixSigma, title: "Six Sigma Fundamentals", issuer: "Six Sigma Council" },
];

/* =======================
   LOCAL PROJECTS
======================= */
const localProjects = [
  {
    id: 1,
    Title: "AI Assistant",
    Img: "/projects/ai.png",
    Github: "https://github.com/KavyanshVarshney18/Geminiapiproject",
  },
  {
    id: 2,
    Title: "ClothVerse",
    Img: "/projects/clothverse.png",
    Github: "https://github.com/KavyanshVarshney18/E-commerce",
  },
  {
    id: 3,
    Title: "Medicare System",
    Img: "/projects/medicare.png",
    Github: "https://github.com/KavyanshVarshney18/Doctor-consultancy-platform",
  },
  {
    id: 4,
    Title: "School Management",
    Img: "/projects/school.png",
    Github: "https://github.com/KavyanshVarshney18/kamal-public-school",
  },
];

/* =======================
   TECH STACK
======================= */
const techStacks = [
  { icon: "html.svg", language: "HTML" },
  { icon: "css.svg", language: "CSS" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: "reactjs.svg", language: "ReactJS" },
  { icon: "vite.svg", language: "Vite" },
  { icon: "nodejs.svg", language: "Node JS" },
  { icon: "vercel.svg", language: "Vercel" },
  { icon: "nextjs.png", language: "Next JS" },
];

/* =======================
   TAB PANEL
======================= */
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`portfolio-tabpanel-${index}`}
      aria-labelledby={`portfolio-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          {children}
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

/* =======================
   MAIN COMPONENT
======================= */
export default function Portofolio() {
  const [value, setValue] = useState(0);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);

  const initialItems = 3;

  useEffect(() => {
    AOS.init({ 
        once: false,
        duration: 1000,
    });
  }, []);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleProjects = () => setShowAllProjects(!showAllProjects);
  const toggleCertificates = () => setShowAllCertificates(!showAllCertificates);

  const displayedProjects = showAllProjects
    ? localProjects
    : localProjects.slice(0, initialItems);

  const displayedCertificates = showAllCertificates
    ? certificates
    : certificates.slice(0, initialItems);

  return (
    <section className="relative md:px-[10%] px-[5%] bg-[#030014] py-20" id="Portofolio">
      {/* HEADER */}
      <div className="text-center pb-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          Portfolio Showcase
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-2">
          Projects, certifications, and technologies I’ve worked with.
        </p>
      </div>

      {/* TABS */}
      <Box sx={{ width: '100%' }}>
        <AppBar position="static" elevation={0} sx={{ bgcolor: "transparent", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            variant="fullWidth"
            textColor="inherit"
            TabIndicatorProps={{ style: { backgroundColor: "#8b5cf6", height: "3px" } }}
            sx={{
              "& .MuiTab-root": {
                color: "#94a3b8",
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem'
              },
              "& .Mui-selected": {
                color: "#ffffff !important",
              },
            }}
          >
            <Tab icon={<Code size={20} />} iconPosition="start" label="Projects" />
            <Tab icon={<Award size={20} />} iconPosition="start" label="Certificates" />
            <Tab icon={<Boxes size={20} />} iconPosition="start" label="Tech Stack" />
          </Tabs>
        </AppBar>

        {/* PROJECTS */}
        <TabPanel value={value} index={0}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project) => (
              <div key={project.id} data-aos="fade-up">
                <CardProject
                  Img={project.Img}
                  Title={project.Title}
                  Github={project.Github}
                />
              </div>
            ))}
          </div>

          {localProjects.length > initialItems && (
            <div className="mt-8 text-center">
              <button
                onClick={toggleProjects}
                className="px-6 py-2 text-sm font-medium text-slate-300 border border-white/10 rounded-full hover:text-white hover:bg-white/5 transition-all duration-300"
              >
                {showAllProjects ? "See Less" : "See More"}
              </button>
            </div>
          )}
        </TabPanel>

        {/* CERTIFICATES */}
        <TabPanel value={value} index={1}>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {displayedCertificates.map((c, i) => (
              <div key={i} className="flex flex-col items-center space-y-4" data-aos="zoom-in">
                <Certificate ImgSertif={c.Img} />
                <div className="text-center">
                  <h3 className="text-md font-semibold text-white">
                    {c.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {c.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {certificates.length > initialItems && (
            <div className="mt-8 text-center">
              <button
                onClick={toggleCertificates}
                className="px-6 py-2 text-sm font-medium text-slate-300 border border-white/10 rounded-full hover:text-white hover:bg-white/5 transition-all duration-300"
              >
                {showAllCertificates ? "See Less" : "See More"}
              </button>
            </div>
          )}
        </TabPanel>

        {/* TECH STACK */}
        <TabPanel value={value} index={2}>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {techStacks.map((s, i) => (
              <div key={i} data-aos="fade-up" data-aos-delay={i * 50}>
                <TechStackIcon
                  TechStackIcon={s.icon}
                  Language={s.language}
                />
              </div>
            ))}
          </div>
        </TabPanel>
      </Box>
    </section>
  );
}