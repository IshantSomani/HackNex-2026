import { motion } from "motion/react";

export default function NotFoundPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden selection:bg-[#0B6EA8] selection:text-white">

            {/* Background gradient */}
            <div className="absolute inset-0 bg-linear-to-br from-[#e1f6ff] via-[#dcefe2] to-[#F5F3EE] -z-10" />

            {/* Floating blobs */}
            <div className="absolute -top-40 left-1/3 w-[600px] h-[600px] bg-[#0B6EA8]/20 blur-[120px] rounded-full animate-[float_9s_ease-in-out_infinite]" />
            <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#0F9B6E]/20 blur-[100px] rounded-full animate-[float_11s_ease-in-out_infinite]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="text-center max-w-md relative z-10"
            >
                {/* Big 404 Number */}
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-7xl sm:text-8xl font-extrabold text-neutral-800 drop-shadow-sm"
                >
                    404
                </motion.h1>

                {/* Subheading */}
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="text-xl sm:text-2xl font-semibold text-neutral-700 mt-4"
                >
                    Page Not Found
                </motion.h2>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="text-neutral-600 mt-3 leading-relaxed"
                >
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                    <br />
                    Let&apos;s get you back on track.
                </motion.p>

                {/* Call-to-action button */}
                <motion.a
                    href="/"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    className="inline-block mt-8 px-6 py-3 rounded-lg bg-linear-to-r from-[#0B6EA8] to-[#0F9B6E] text-white font-medium shadow-md hover:shadow-lg transition-all select-none"
                >
                    Back to Home
                </motion.a>
            </motion.div>

            {/* Float animation keyframes */}
            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-18px); }
                    100% { transform: translateY(0px); }
                }
            `}</style>
        </div>
    );
}
