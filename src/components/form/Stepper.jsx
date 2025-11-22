export default function Stepper({ step = 1 }) {
    return (
        <div className="mb-6 flex gap-3 items-center justify-around flex-wrap select-none">
            <div className="flex items-center gap-3">
                <div className={`px-3 py-1.5 rounded-full flex items-center justify-center text-sm ${step >= 1 ? "bg-[#0B6EA8] text-white" : "bg-neutral-200 text-neutral-600"}`}>1</div>
                <div>
                    <div className="text-sm font-semibold whitespace-nowrap">Team Details</div>
                    <div className="text-xs text-neutral-500 whitespace-nowrap">Team & Members</div>
                </div>
            </div>


            <div className="hidden sm:block flex-1 mx-6">
                <div className="h-1 bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-1 bg-linear-to-r from-[#0B6EA8] to-[#0F9B6E]" style={{ width: step === 1 ? "33%" : "100%" }} />
                </div>
            </div>


            <div className="flex items-center gap-3">
                <div className={`px-3 py-1.5 rounded-full flex items-center justify-center text-sm ${step >= 2 ? "bg-[#0B6EA8] text-white" : "bg-neutral-200 text-neutral-600"}`}>2</div>
                <div>
                    <div className="text-sm font-semibold whitespace-nowrap">Project & Socials</div>
                    <div className="text-xs text-neutral-500 whitespace-nowrap">Idea & Links</div>
                </div>
            </div>


            <div className="hidden sm:block flex-1 mx-6">
                <div className="h-1 bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-1 bg-linear-to-r from-[#0B6EA8] to-[#0F9B6E]" style={{ width: step === 1 ? "0%" : step === 2 ? "0%" : step === 3 ? "33%" : "100%" }} />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className={`px-3 py-1.5 rounded-full flex items-center justify-center text-sm ${step >= 3 ? "bg-[#0B6EA8] text-white" : "bg-neutral-200 text-neutral-600"}`}>3</div>
                <div>
                    <div className="text-sm font-semibold whitespace-nowrap">Payment</div>
                    <div className="text-xs text-neutral-500 whitespace-nowrap">Upload screenshot</div>
                </div>
            </div>
        </div>
    );
}

