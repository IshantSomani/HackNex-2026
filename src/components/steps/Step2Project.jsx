import { useFormContext } from "react-hook-form";

export default function Step2Project({ onBack, onNext }) {
    const { register, formState: { errors }, trigger } = useFormContext();

    async function handleNext(e) {
        e.preventDefault();
        const ok = await trigger(["psNo"]);
        if (ok) onNext();
    }

    return (
        <div className="bg-white rounded-2xl p-10 shadow-sm border border-neutral-100 mb-8 selection:bg-[#0B6EA8] selection:text-white"
        >
            <h2 className="text-2xl font-semibold mb-10">Your Project Details</h2>

            {/* PS Number */}
            <div className="mb-10">
                <label className="text-sm font-medium block mb-3">
                    PS Number <span className="text-rose-600">*</span>
                </label>

                <input
                    {...register("psNo")}
                    className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                    placeholder="Enter Problem Statement No."
                />

                {errors.psNo && (
                    <p className="text-xs text-rose-600 mt-2">{errors.psNo.message}</p>
                )}
            </div>

            {/* Socials Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* GitHub */}
                <div>
                    <label className="text-sm font-medium block mb-3">GitHub Repo (optional)</label>
                    <input
                        {...register("github")}
                        placeholder="https://github.com/your-project"
                        className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                    />
                </div>

                {/* LinkedIn */}
                <div>
                    <label className="text-sm font-medium block mb-3">LinkedIn (optional)</label>
                    <input
                        {...register("linkedin")}
                        placeholder="https://linkedin.com/in/your-profile"
                        className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                    />
                </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onBack}
                    className="px-6 py-2 rounded-full border text-sm hover:bg-neutral-100 transition select-none cursor-pointer"
                >
                    Back
                </button>

                <button onClick={handleNext} className="px-6 py-2 rounded-full bg-[#0B6EA8] text-white font-semibold shadow-md hover:shadow-lg transition select-none cursor-pointer flex items-center space-x-1"
                >
                    <span>Next</span> <svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} viewBox="0 0 15 15"><path fill="currentColor" d="M8.293 2.293a1 1 0 0 1 1.414 0l4.5 4.5a1 1 0 0 1 0 1.414l-4.5 4.5a1 1 0 0 1-1.414-1.414L11 8.5H1.5a1 1 0 0 1 0-2H11L8.293 3.707a1 1 0 0 1 0-1.414" strokeWidth={0.5} stroke="currentColor"></path></svg>
                </button>
            </div>
        </div>
    );
}
