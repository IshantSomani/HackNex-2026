/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import IshantImg from "../assets/IshantSomani.jpg";

const UPLOADED_IMG = IshantImg;


// Combined data grouped under titles
const teamGroups = [
    {
        title: "Event Leads",
        members: [
            { initials: "DD", name: "Deepesh Dhanwani", role: "Event Lead" },
            { initials: "IS", name: "Ishant Somani", role: "Event Lead", img: UPLOADED_IMG },
        ],
    },
    {
        title: "Sponsorship",
        members: [
            { initials: "BL", name: "Bhumika Lalwani", role: "Sponsorship Manager" },
            { initials: "LL", name: "Laveena Lakhani", role: "Sponsorship Manager" },
        ],
    },
    {
        title: "Patron",
        members: [{ initials: "VS", name: "Prof. (Dr.) Vikas Somani", role: "Patron" }],
    },
    {
        title: "Faculty Coordinator",
        members: [
            { initials: "AS", name: "Mr. Ajay Suwalka", role: "Faculty Coordinator" },
            { initials: "PP", name: "Ms. Pallavi Purohit", role: "Faculty Coordinator" },
        ],
    },
    {
        title: "Chief Patron",
        members: [
            { initials: "VC", name: "Vice Chancellor", role: "VC" },
            { initials: "PVC", name: "Pro Vice Chancellor", role: "Pro VC" },
            { initials: "R", name: "Registrar", role: "Registrar" },
        ],
    },
    {
        title: "Contact Support",
        members: [{ initials: "R", name: "Raghav", role: "Support Lead" }],
    },
];

// Dramatic container variant (staggered)
const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.10, when: "beforeChildren" },
    },
};

// Dramatic card entrance: scale + rotate + opacity
const cardVariant = {
    hidden: { opacity: 0, scale: 0.9, rotate: -6, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        rotate: 0,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1], // punchy ease
        },
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        rotate: 4,
        y: 10,
        transition: { duration: 0.45, ease: "easeInOut" },
    },
};

const tabsContainer = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            staggerChildren: 0.12,
        },
    },
};

const tabItem = {
    hidden: { opacity: 0, y: 15 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: "easeOut" },
    },
};

const TeamCard = ({ person }) => {
    // initials fallback if not provided
    const initials =
        person.initials ||
        person.name
            .split(" ")
            .map((p) => p[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

    return (
        <motion.article
            variants={cardVariant}
            whileHover={{ y: -10, scale: 1.02, rotate: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/50 rounded-lg p-4 border border-neutral-200"
            role="article"
            aria-label={`${person.name} - ${person.role}`}
        >
            <div className="flex flex-col items-start">
                {/* avatar (square, large like your reference) */}
                <div className="w-full mb-4">
                    <div className="aspect-square w-full rounded-md overflow-hidden bg-neutral-100 flex items-center justify-center">
                        {person.img ? (
                            <img
                                src={person.img}
                                alt={person.name}
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-6xl font-extrabold text-neutral-700">
                                {initials}
                            </div>
                        )}
                    </div>
                </div>

                {/* name + role */}
                <div className="w-full">
                    <p className="text-lg text-neutral-900 font-semibold truncate whitespace-nowrap">{person.name}</p>

                    <div className="mt-1">
                        {/* permanent gradient highlight behind role */}
                        <span className="relative inline-block">
                            <span className="relative z-10 whitespace-nowrap px-2 py-0.5 text-sm"
                                style={{
                                    background: "linear-gradient(90deg, rgba(11,110,168,0.22), rgba(15,155,110,0.22))",
                                    display: "inline-block",
                                    transform: "skewX(12deg)",
                                }}>{person.role}</span>
                            {/* <span
                                aria-hidden
                                className="absolute left-0 right-0 bottom-0 h-4 -skew-x-6 -z-10 pointer-events-none"
                                style={{
                                    background: "linear-gradient(90deg, rgba(11,110,168,0.18), rgba(15,155,110,0.18))",
                                    display: "inline-block",
                                    transform: "skewX(12deg)",
                                }}
                            /> */}
                        </span>
                    </div>
                </div>
            </div>
        </motion.article>
    );
};

export default function TeamSection() {
    const [activeTab, setActiveTab] = useState(teamGroups[0].title);

    const activeGroup = teamGroups.find((g) => g.title === activeTab) || teamGroups[0];

    return (
        <section id="teams" className="py-12 selection:bg-[#0B6EA8] selection:text-white">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black text-center mb-10">The Team</h1>

            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Top tabs centered like reference */}
                <motion.div
                    variants={tabsContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="flex flex-wrap gap-6 justify-center mb-10"
                >
                    {teamGroups.map((group) => {
                        const isActive = group.title === activeTab;
                        return (
                            <motion.button
                                variants={tabItem}
                                key={group.title}
                                onClick={() => setActiveTab(group.title)}
                                className={`relative pb-1 px-1 transition-colors cursor-pointer ${isActive ? "text-black font-bold" : "text-neutral-400 hover:text-black"
                                    }`}
                                aria-pressed={isActive}
                            >
                                <span className="text-base md:text-lg">{group.title}</span>

                                {/* animated underline using layoutId so it moves smoothly */}
                                {isActive && (
                                    <motion.span
                                        layoutId="tab-underline"
                                        className="absolute left-0 right-0 h-[3px] bg-black bottom-0"
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </motion.div>

                {/* Grid of cards */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        variants={containerVariant}
                        initial="hidden"
                        whileInView="visible"
                        exit="hidden"
                        viewport={{ once: true, amount: 0.4 }}
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
                    >
                        {activeGroup.members.map((person, idx) => (
                            <TeamCard key={person.name + idx} person={person} />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
