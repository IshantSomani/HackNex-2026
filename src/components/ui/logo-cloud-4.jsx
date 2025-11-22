import { InfiniteSlider } from "./infinite-slider";
import { ProgressiveBlur } from "./progressive-blur";

export function LogoCloud({ logos = [] }) {

    const hasLogos = Array.isArray(logos) && logos.length > 0;

    return (
        <div className="relative mx-auto max-w-3xl bg-linear-to-r from-secondary via-transparent to-secondary py-6 md:border-x">

            <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t" />

            {/* If NO logos → show sponsor message */}
            {!hasLogos && (
                <div className="flex flex-col items-center justify-center py-2 px-6 text-center">

                    <h2 className="text-xl font-bold text-neutral-800">
                        We are open for Sponsors 🤝
                    </h2>

                    <p className="text-neutral-600 text-sm mt-2 max-w-sm">
                        Become a proud sponsor of <span className="font-semibold">HackNex 2026</span>{" "}
                        & join us in empowering innovation.
                    </p>

                    <a
                        href="/contact"
                        className="mt-4 inline-block rounded-md bg-linear-to-r from-[#0B6EA8] to-[#0F9B6E] px-5 py-2 text-white font-medium shadow hover:shadow-md transition"
                    >
                        Contact Us
                    </a>
                </div>
            )}

            {/* If logos exist → normal slider */}
            {hasLogos && (
                <>
                    <InfiniteSlider gap={42} reverse speed={60} speedOnHover={20}>
                        {logos.map((logo) => (
                            <img
                                key={`logo-${logo.alt}`}
                                src={logo.src}
                                alt={logo.alt}
                                loading="lazy"
                                className="pointer-events-none h-4 select-none md:h-5"
                            />
                        ))}
                    </InfiniteSlider>

                    <ProgressiveBlur
                        blurIntensity={1}
                        className="pointer-events-none absolute top-0 left-0 h-full w-40"
                        direction="left"
                    />
                    <ProgressiveBlur
                        blurIntensity={1}
                        className="pointer-events-none absolute top-0 right-0 h-full w-40"
                        direction="right"
                    />
                </>
            )}

            <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b" />
        </div>
    );
}
