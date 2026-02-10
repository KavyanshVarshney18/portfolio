import React, { useEffect, useState, useCallback } from "react";
// import { supabase } from "../supabase";
import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";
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

/* =======================
   CERTIFICATE DATA
======================= */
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
   projects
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
function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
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
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [projects, setProjects] = useState([]);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);

  const isMobile = window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  /* =======================
     FETCH PROJECTS
  ======================= */
  const fetchProjects = useCallback(async () => {
    if (!supabase) return;

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("id", { ascending: true });

    if (!error) {
      setProjects(data || []);
      localStorage.setItem("projects", JSON.stringify(data || []));
    }
  }, []);

  useEffect(() => {
    const cached = localStorage.getItem("projects");
    if (cached) setProjects(JSON.parse(cached));
    fetchProjects();
  }, [fetchProjects]);

  const displayedProjects = showAllProjects
    ? projects
    : projects.slice(0, initialItems);

  const displayedCertificates = showAllCertificates
    ? certificates
    : certificates.slice(0, initialItems);

  return (
    <div className="md:px-[10%] px-[5%] bg-[#030014]" id="Portofolio">
      {/* HEADER */}
      <div className="text-center pb-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          Portfolio Showcase
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-2">
          Projects, certifications, and technologies I’ve worked with during my learning journey.
        </p>
      </div>

      {/* TABS */}
      <AppBar position="static" elevation={0} sx={{ bgcolor: "transparent" }}>
        <Tabs
          value={value}
          onChange={(e, v) => setValue(v)}
          variant="fullWidth"
          textColor="inherit"
          TabIndicatorProps={{ style: { backgroundColor: "#8b5cf6" } }}
          sx={{
            "& .MuiTab-root": {
              color: "#94a3b8",
              fontWeight: 600,
            },
            "& .Mui-selected": {
              color: "#ffffff",
            },
          }}
        >
          <Tab icon={<Code />} label="Projects" />
          <Tab icon={<Award />} label="Certificates" />
          <Tab icon={<Boxes />} label="Tech Stack" />
        </Tabs>
      </AppBar>

      <SwipeableViews index={value} onChangeIndex={setValue}>
        {/* PROJECTS */}
        <TabPanel value={value} index={0}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {localProjects.map((project) => (
            <CardProject
              key={project.id}
              Img={project.Img}
              Title={project.Title}
              Github={project.Github}
            />
          ))}
          </div>

          {projects.length > initialItems && (
            <div className="mt-6">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="px-3 py-1.5 text-sm text-slate-300 border border-white/10 rounded-md hover:text-white hover:border-white/20"
              >
                {showAllProjects ? "See Less" : "See More"}
              </button>
            </div>
          )}
        </TabPanel>

        {/* CERTIFICATES */}
        <TabPanel value={value} index={1}>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {displayedCertificates.map((c, i) => (
              <div key={i} className="space-y-3">
                <Certificate ImgSertif={c.Img} />
                <div className="text-center">
                  <h3 className="text-sm font-semibold text-white">{c.title}</h3>
                  <p className="text-xs text-gray-400">{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>

          {certificates.length > initialItems && (
            <div className="mt-6">
              <button
                onClick={() => setShowAllCertificates(!showAllCertificates)}
                className="px-3 py-1.5 text-sm text-slate-300 border border-white/10 rounded-md hover:text-white hover:border-white/20"
              >
                {showAllCertificates ? "See Less" : "See More"}
              </button>
            </div>
          )}
        </TabPanel>

        {/* TECH STACK */}
        <TabPanel value={value} index={2}>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {techStacks.map((s, i) => (
              <TechStackIcon
                key={i}
                TechStackIcon={s.icon}
                Language={s.language}
              />
            ))}
          </div>
        </TabPanel>
      </SwipeableViews>
    </div>
  );
}
