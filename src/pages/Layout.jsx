import { Link, Outlet } from "react-router";
import HackathonFooter from "../components/Footer";

function Layout() {
    return (
        <main className="bg-[#F5F3EE] text-[#111] selection:bg-[#0B6EA8] selection:text-white overflow-x-hidden">
            {/* Header */}
            <header className="w-full border-b border-neutral-300/60 bg-[#F5F3EE]/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col items-center justify-between gap-4">
                    <h1 className="text-4xl sm:text-5xl md:text-8xl font-extrabold tracking-tight text-black">
                        HackNex 2026
                    </h1>

                    <nav className="flex items-center gap-6 text-sm font-medium text-neutral-700">
                        <a href="/#teams" className="hover:text-black transition">Teams</a>
                        <a href="/#schedule" className="hover:text-black transition">Schedule</a>
                        <a href="/#sponsors" className="hover:text-black transition">Sponsors</a>
                        <Link to="/register" className="hover:text-black transition">Register</Link>
                    </nav>
                </div>
            </header>

            <Outlet />

            <HackathonFooter />
        </main>
    );
}

export default Layout;
