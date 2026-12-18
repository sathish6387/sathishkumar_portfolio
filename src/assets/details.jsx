import delivery from "./Zento_logo.png";
import music from "./play_logo.png";
import tasks from "./todo_logo.png";
import weather from "./weather_logo.png";
import creatorHub from "./creatorHub_logo.png";
import { FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaGitAlt, FaGithub, FaCode, FaLaptopCode, FaDatabase, FaTools } from "react-icons/fa";
import { RiJavascriptFill, RiTailwindCssFill } from "react-icons/ri";
import { SiPhp, SiMysql, SiMongodb } from "react-icons/si";

export const skills = [
    {
        category: "Programming",
        icon: <FaCode />,
        items: [
            { name: "JavaScript", icon: <RiJavascriptFill /> },
            { name: "PHP", icon: <SiPhp /> },
        ],
    },

    {
        category: "Frontend",
        icon: <FaLaptopCode />,
        items: [
            { name: "HTML", icon: <FaHtml5 /> },
            { name: "CSS", icon: <FaCss3Alt /> },
            { name: "React", icon: <FaReact /> },
            { name: "Bootstrap", icon: <FaBootstrap /> },
            { name: "Tailwind CSS", icon: <RiTailwindCssFill /> },
        ],
    },

    {
        category: "Database",
        icon: <FaDatabase />,
        items: [
            { name: "MySQL", icon: <SiMysql /> },
            { name: "MongoDB", icon: <SiMongodb /> },
        ],
    },

    {
        category: "Tools",
        icon: <FaTools />,
        items: [
            { name: "Git", icon: <FaGitAlt /> },
            { name: "GitHub", icon: <FaGithub /> },
        ],
    },
];

export const experiences = [
    {
        role: "PHP Developer",
        company: "AV7 SCM-HO",
        duration: "Jul 2024 – Jul 2025",
        description:
            "Developed and maintained PHP-based web applications. Worked with MySQL databases, created responsive interfaces, and optimized application performance.",
        tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    },
    {
        role: "Web Development Intern",
        company: "LITZ Tech",
        duration: "Jul 2023",
        description:
            "Completed a 15-day internship in web development, where I learned the fundamentals of building responsive web applications and gained hands-on experience with front-end and back-end technologies.",
        tech: ["C#", "HTML", "CSS", "Visual Studio"],
    },
];

export const projects = [
    {
        title: "CreatorHub",
        description: "A screenwriting workspace where filmmakers can write scripts, reorder scenes, track cast and locations, and compare drafts.",
        image: creatorHub,
        live: "https://creatorhub-murex.vercel.app/",
        tech: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
        title: "Zento Delivery",
        description: "A Swiggy-inspired food delivery application with restaurant listing, cart management, search, filtering, and responsive UI.",
        image: delivery,
        github: "https://github.com/sathish6387/zentoDelivery",
        live: "https://zento-delivery.vercel.app/",
        tech: ["React", "Redux Toolkit", "Tailwind CSS"],
    },
    {
        title: "ZeninzoPlay",
        description: "A Spotify-inspired music streaming application featuring playlists, audio playback, and a responsive interface.",
        image: music,
        github: "https://github.com/sathish6387/zeninzoPlay",
        live: "https://zeninzo-play.vercel.app/",
        tech: ["React", "Tailwind CSS"],
    },
    {
        title: "To-Do List",
        description: "A simple task management application with add, update, delete, and status management features.",
        image: tasks,
        github: "https://github.com/sathish6387/sk_todo_list",
        live: "https://sathish6387.github.io/sk_todo_list/",
        tech: ["HTML", "CSS", "JavaScript"],
    },
    {
        title: "Weather App",
        description: "Weather forecasting application using OpenWeather API with real-time weather updates.",
        image: weather,
        github: "https://github.com/sathish6387/weather_site",
        live: "#",
        tech: ["HTML", "CSS", "JavaScript", "API"],
    },
];
