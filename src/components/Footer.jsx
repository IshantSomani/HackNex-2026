/* eslint-disable no-unused-vars */
import { motion } from "motion/react";
import { Link } from "react-router";
import logo from "../assets/SangamUniversity.png";
import DirectionHoverItem from './DirectionHoverItem'

export default function HackathonFooter() {
    return (
        <footer className="relative w-full overflow-hidden bg-[#0A0B10] text-white mt-32 z-50 min-h-screen 2xl:min-h-fit">

            {/* === Curved Top Shape === */}
            <div className="absolute -top-[60px] left-0 w-full z-10">
                <svg width="100%" height="80" viewBox="0 0 1440 80" fill="none">
                    <path
                        d="M0 80C300 10 1140 10 1440 80V0H0V80Z"
                        fill="#0A0B10"
                    />
                </svg>
            </div>

            {/* === Floating Smooth Animated Background Blobs === */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{
                    opacity: [0.2, 0.45, 0.2],
                    x: [0, 60, 0],
                    y: [0, -40, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-10 left-1/4 w-[400px] h-[400px] bg-[#0B6EA8]/30 blur-[150px] rounded-full pointer-events-none"
            />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{
                    opacity: [0.15, 0.4, 0.15],
                    x: [0, -70, 0],
                    y: [0, 50, 0],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-[#0F9B6E]/25 blur-[160px] rounded-full pointer-events-none"
            />

            {/* === Content Wrapper === */}
            <div className="relative z-20 max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 md:grid-cols-[65%_35%] gap-20">

                {/* ================================
                    LEFT — Logo + Contact + Socials
                ================================= */}
                <div className="flex flex-col justify-between space-y-12">

                    {/* Logo — Mobile Only */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="absolute top-6 right-6 md:hidden mb-6 flex items-start bg-white/20 backdrop-blur-lg px-4 py-2 w-fit rounded-lg"
                    >
                        <img src={logo} alt="Sangam University" className="w-24 opacity-90" />
                    </motion.div>

                    {/* === Contact Form === */}
                    <div className="space-y-6">

                        <motion.h3
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-5xl font-semibold"
                        >
                            Contact Us
                        </motion.h3>

                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col md:flex-row gap-4"
                        >
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/10 text-white placeholder-neutral-400 focus:ring-1 focus:ring-white/30"
                            />
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/10 text-white placeholder-neutral-400 focus:ring-1 focus:ring-white/30"
                            />
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-6 py-3 rounded-md bg-white/20 backdrop-blur-md border border-white/10 hover:bg-white/30 transition text-white font-medium w-full md:w-fit cursor-pointer"
                            >
                                Send
                            </motion.button>
                        </motion.div>

                        {/* === Socials with Real SVG Icons === */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex space-x-4 mt-6"
                        >

                            {/* Website / Globe */}
                            <motion.a
                                whileHover={{ scale: 1.1 }}
                                href="https://sangamuniversity.ac.in/"
                                target="_blank"
                                className="p-3 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-md transition text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <path d="M2 12h20"></path>
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10a15.3 15.3 0 0 1-4 10
                     a15.3 15.3 0 0 1-4-10a15.3 15.3 0 0 1 4-10">
                                    </path>
                                </svg>
                            </motion.a>

                            {/* Instagram */}
                            <motion.a
                                whileHover={{ scale: 1.1 }}
                                href="https://www.instagram.com/sangamuniversity/"
                                target="_blank"
                                className="p-3 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-md transition text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 24 24"><path fill="currentColor" d="M12.001 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6m0-2a5 5 0 1 1 0 10a5 5 0 0 1 0-10m6.5-.25a1.25 1.25 0 0 1-2.5 0a1.25 1.25 0 0 1 2.5 0M12.001 4c-2.474 0-2.878.007-4.029.058c-.784.037-1.31.142-1.798.332a2.9 2.9 0 0 0-1.08.703a2.9 2.9 0 0 0-.704 1.08c-.19.49-.295 1.015-.331 1.798C4.007 9.075 4 9.461 4 12c0 2.475.007 2.878.058 4.029c.037.783.142 1.31.331 1.797c.17.435.37.748.702 1.08c.337.336.65.537 1.08.703c.494.191 1.02.297 1.8.333C9.075 19.994 9.461 20 12 20c2.475 0 2.878-.007 4.029-.058c.782-.037 1.308-.142 1.797-.331a2.9 2.9 0 0 0 1.08-.703c.337-.336.538-.649.704-1.08c.19-.492.296-1.018.332-1.8c.052-1.103.058-1.49.058-4.028c0-2.474-.007-2.878-.058-4.029c-.037-.782-.143-1.31-.332-1.798a2.9 2.9 0 0 0-.703-1.08a2.9 2.9 0 0 0-1.08-.704c-.49-.19-1.016-.295-1.798-.331C14.926 4.006 14.54 4 12 4m0-2c2.717 0 3.056.01 4.123.06c1.064.05 1.79.217 2.427.465c.66.254 1.216.598 1.772 1.153a4.9 4.9 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428c.047 1.066.06 1.405.06 4.122s-.01 3.056-.06 4.122s-.218 1.79-.465 2.428a4.9 4.9 0 0 1-1.153 1.772a4.9 4.9 0 0 1-1.772 1.153c-.637.247-1.363.415-2.427.465c-1.067.047-1.406.06-4.123.06s-3.056-.01-4.123-.06c-1.064-.05-1.789-.218-2.427-.465a4.9 4.9 0 0 1-1.772-1.153a4.9 4.9 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.012 15.056 2 14.717 2 12s.01-3.056.06-4.122s.217-1.79.465-2.428a4.9 4.9 0 0 1 1.153-1.772A4.9 4.9 0 0 1 5.45 2.525c.637-.248 1.362-.415 2.427-.465C8.945 2.013 9.284 2 12.001 2"></path></svg>
                            </motion.a>


                            {/* LinkedIn */}
                            <motion.a
                                whileHover={{ scale: 1.1 }}
                                href="https://www.linkedin.com/school/sangam-university-bhilwara/"
                                target="_blank"
                                className="p-3 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-md transition text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 24 24"><circle cx={4} cy={4} r={2} fill="currentColor" fillOpacity={0}><animate fill="freeze" attributeName="fill-opacity" dur="0.15s" values="0;1"></animate></circle><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4}><path strokeDasharray={12} strokeDashoffset={12} d="M4 10v10"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.15s" dur="0.2s" values="12;0"></animate></path><path strokeDasharray={12} strokeDashoffset={12} d="M10 10v10"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.45s" dur="0.2s" values="12;0"></animate></path><path strokeDasharray={24} strokeDashoffset={24} d="M10 15c0 -2.76 2.24 -5 5 -5c2.76 0 5 2.24 5 5v5"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.65s" dur="0.2s" values="24;0"></animate></path></g></svg>
                            </motion.a>

                        </motion.div>

                    </div>

                    {/* === Mobile Menu === */}
                    <div className="space-y-4 my-10 md:hidden">
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Menu</h1>

                        <nav className="grid grid-cols-2 gap-3">
                            {["Teams", "Schedule", "Sponsors"].map((item) => (
                                <motion.a
                                    key={item}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5 }}
                                    href={`/#${item.toLowerCase()}`}
                                    className="text-2xl font-semibold hover:bg-white/10 p-3 rounded backdrop-blur-md border hover:text-white hover:translate-x-2 transition-all cursor-pointer"
                                >
                                    {item}
                                </motion.a>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                className="text-2xl font-semibold hover:bg-white/10 p-3 rounded backdrop-blur-md border hover:text-white hover:translate-x-2 transition-all cursor-pointer"
                            >
                                <Link
                                    to="/register"
                                >
                                    Register
                                </Link>
                            </motion.div>
                        </nav>
                    </div>

                    {/* === Big Title === */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <Link
                            to="/"
                            className="text-7xl md:text-9xl font-black leading-none block text-white/90"
                        >
                            HackNex <br />
                            <span className="text-white/60">2026</span>
                        </Link>
                    </motion.div>
                </div>

                {/* ================================
                    RIGHT — DESKTOP NAVIGATION
                ================================= */}
                <div className="relative hidden md:flex items-start justify-end pt-20">

                    {/* Divider */}
                    <div className="absolute top-0 left-0 h-full w-0.5 bg-white/10"></div>

                    <nav className="flex flex-col space-y-4 text-right w-full pl-6">
                        {["Teams", "Schedule", "Sponsors"].map((item) => (
                            <DirectionHoverItem
                                key={item}
                                href={`/#${item.toLowerCase()}`}
                            >
                                {item}
                            </DirectionHoverItem>
                        ))}

                        <DirectionHoverItem to="/register">
                            Register
                        </DirectionHoverItem>
                    </nav>

                </div>
            </div>
        </footer>
    );
}
