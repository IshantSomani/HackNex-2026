import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const PS = [
    {
        id: 1,
        organization: "Sangam University",
        title: "Smart Campus Attendance using Face-ID",
        Description:
            "Build a face-recognition based attendance system that works offline and syncs when internet is available. Focus on privacy, anti-spoofing and low-power inference.",
        category: "Software",
        ps_no: "PS-001",
        submitted_ideas: 12,
    },
    {
        id: 2,
        organization: "HealthTech Labs",
        title: "AI-based Symptom Triage Chatbot",
        Description:
            "A triage assistant that asks follow-up questions and suggests next steps. Prioritize explainability, local fallback, and multilingual support.",
        category: "Healthcare",
        ps_no: "PS-002",
        submitted_ideas: 8,
    },
    {
        id: 3,
        organization: "GreenEnergy Co.",
        title: "Microgrid Optimizer for Solar Storage",
        Description:
            "Optimizer that balances storage, local demand and grid export to maximize revenue and lifetime of batteries under uncertain weather.",
        category: "Energy",
        ps_no: "PS-003",
        submitted_ideas: 5,
    },
    {
        id: 4,
        organization: "CityTransport",
        title: "Predictive Bus Arrival Using Low-cost IoT",
        Description:
            "Low-cost GPS+IMU trackers plus lightweight edge model to predict arrival times in poor connectivity zones — integrate with route disruptions.",
        category: "IoT",
        ps_no: "PS-004",
        submitted_ideas: 9,
    },
    {
        id: 5,
        organization: "EduNext",
        title: "Personalized Learning Path Generator",
        Description:
            "Create adaptive learning paths from learning objectives and student interactions. Focus on privacy-preserving models and offline caches.",
        category: "EdTech",
        ps_no: "PS-005",
        submitted_ideas: 15,
    },
    {
        id: 6,
        organization: "AgriSmart",
        title: "Crop Disease Detection from Phone Camera",
        Description:
            "On-device image models and smart capture UX to detect early disease signs for smallholder farmers with low-bandwidth sync.",
        category: "Agritech",
        ps_no: "PS-006",
        submitted_ideas: 7,
    },
    {
        id: 7,
        organization: "FinFlow",
        title: "Open-source Fraud Detection Framework",
        Description:
            "Pipeline for streaming feature extraction and model scoring with explainability hooks and modular rules for rapid iteration.",
        category: "Fintech",
        ps_no: "PS-007",
        submitted_ideas: 4,
    },
    {
        id: 8,
        organization: "SafeCity",
        title: "Real-time Anomaly Detection in CCTV Streams",
        Description:
            "Lightweight CV models working on edge devices to detect anomalies and push secure alerts; focus on false positive reduction.",
        category: "Computer Vision",
        ps_no: "PS-008",
        submitted_ideas: 11,
    },
    {
        id: 11,
        organization: "FoodChain",
        title: "Cold-chain Monitoring with Low-power Sensors",
        Description:
            "Low-power sensors + predictive maintenance to reduce spoilage and provide automated exception workflows for logistics managers.",
        category: "Hardware",
        ps_no: "PS-009",
        submitted_ideas: 3,
    },
    {
        id: 10,
        organization: "OpenGov",
        title: "Citizen Feedback Dashboard using RAG",
        Description:
            "Aggregate citizen feedback, use retrieval-augmented generation for summaries and automated issue tagging for municipal teams.",
        category: "Public Sector",
        ps_no: "PS-010",
        submitted_ideas: 6,
    },
];

const ITEMS_PER_PAGE = 5;

export default function ProblemStatementPage() {
    const [openId, setOpenId] = useState(null);
    const [page, setPage] = useState(1);

    const totalPages = Math.ceil(PS.length / ITEMS_PER_PAGE);

    const toggleOpen = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const paginatedPS = PS.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    return (
        <main className="min-h-screen text-neutral-900 selection:bg-[#0B6EA8] selection:text-white py-12">
            <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">

                {/* header */}
                <header className="mb-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                        Problem Statements
                    </h1>
                    <p className="mt-3 text-sm text-neutral-600">
                        Browse current problem statements from partner organisations.
                    </p>

                    <div className="mt-6 w-full">
                        <div className="h-0.5 w-24 bg-neutral-900/90 rounded-sm" />
                    </div>
                </header>

                {/* Pagination */}
                <footer className="mx-3 mb-8 flex flex-col md:flex-row items-end md:items-center justify-between gap-4">
                    <div className="text-sm text-neutral-600">
                        Showing {paginatedPS.length} of {PS.length} problem statements
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-2 py-1 rounded-md bg-[#0B6EA8] text-white disabled:opacity-70 hover:bg-[#0B6EA8]/85 transition-transform hover:scale-95"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M14.71 15.88L10.83 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L8.71 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.39.39 1.02.39 1.41 0c.38-.39.39-1.03 0-1.42"></path></svg>
                        </button>

                        <span className="text-sm font-medium">
                            Page {page} / {totalPages}
                        </span>

                        <button
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="px-2 py-1 rounded-md bg-[#0B6EA8] text-white disabled:opacity-70 hover:bg-[#0B6EA8]/85 transition-transform hover:scale-95"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M9.29 15.88L13.17 12L9.29 8.12a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 0 1-1.41 0c-.38-.39-.39-1.03 0-1.42"></path></svg>
                        </button>
                    </div>
                </footer>

                {/* Problem list with smooth animations */}
                <section className="space-y-5">
                    <AnimatePresence mode="popLayout">
                        {paginatedPS.map((ps) => (
                            <motion.div
                                key={ps.id}
                                layout
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.25 }}
                                className="w-full bg-white shadow border border-neutral-200 rounded-xl overflow-hidden"
                            >
                                {/* Main Row */}
                                <div
                                    onClick={() => toggleOpen(ps.id)}
                                    className="w-full p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 cursor-pointer"
                                >
                                    {/* ID Circle */}
                                    <div className="flex sm:block justify-end">
                                        <div className="text-center font-mono text-sm text-neutral-600 font-semibold bg-neutral-200 h-9 w-9 flex items-center justify-center rounded-full">
                                            {ps.id}
                                        </div>
                                    </div>

                                    {/* Title + Organization */}
                                    <div className="flex-1 sm:px-4">
                                        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-neutral-900 leading-snug">
                                            {ps.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-neutral-600">{ps.organization}</p>
                                    </div>

                                    {/* PS Code + Category */}
                                    <div className="flex justify-between items-baseline md:flex-col md:items-end text-sm text-neutral-700 min-w-[90px] sm:min-w-[110px]">
                                        <div className="font-mono font-bold text-lg sm:text-xl md:text-2xl">
                                            {ps.ps_no}
                                        </div>
                                        <div className="text-xs text-neutral-500">{ps.category}</div>
                                    </div>
                                </div>

                                {/* Smooth Content Reveal */}
                                <AnimatePresence>
                                    {openId === ps.id && (
                                        <motion.div
                                            key={ps.id + "-content"}
                                            layout
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-6 text-sm text-neutral-700 border-t border-neutral-300 pt-4">
                                                <div className="text-base sm:text-lg leading-relaxed">
                                                    {ps.Description}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </section>
            </div>
        </main>
    );
}
