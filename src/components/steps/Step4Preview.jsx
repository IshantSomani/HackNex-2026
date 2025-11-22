import { useFormContext } from "react-hook-form";

export default function Step4Preview({ onBack, submitting }) {
    const { getValues } = useFormContext();
    const values = getValues();

    const members = values.members || [];
    const total = (members.length || 4) * 200;

    return (
        <div className="bg-white rounded-2xl p-10 shadow-sm border border-neutral-100 mb-8 selection:bg-[#0B6EA8] selection:text-white">

            <h2 className="text-2xl font-semibold mb-10">
                Review Your Submission
            </h2>

            <div className="space-y-10">

                {/* TEAM + LEADER */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* TEAM INFO */}
                    <div className="border-b pb-6">
                        <h3 className="text-sm text-neutral-500 uppercase tracking-wide mb-2">
                            Team Information
                        </h3>
                        <p className="text-lg font-semibold">{values.teamName || "-"}</p>
                        <p className="text-sm text-neutral-500 mt-1">{values.college || "-"}</p>
                    </div>

                    {/* TEAM LEADER */}
                    <div className="border-b pb-6">
                        <h3 className="text-sm text-neutral-500 uppercase tracking-wide mb-2">
                            Team Leader
                        </h3>
                        <p className="text-lg font-semibold">{values.leaderName}</p>
                        <p className="text-sm text-neutral-500 mt-1">
                            {values.leaderEmail} • {values.leaderPhone}
                        </p>
                    </div>

                </div>

                {/* MEMBERS */}
                <div className="border-b pb-8">
                    <h3 className="text-sm text-neutral-500 uppercase tracking-wide mb-4">
                        Team Members ({members.length})
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {members.map((m, idx) => (
                            <div key={idx} className="border rounded-xl p-4 bg-neutral-50">
                                <p className="font-medium">#{idx + 1} {m.name}</p>
                                <p className="text-xs text-neutral-500 mt-1">{m.phone}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* PROJECT DETAILS */}
                <div className="border-b pb-8">
                    <h3 className="text-sm text-neutral-500 uppercase tracking-wide mb-4">
                        Project Details
                    </h3>

                    <p className="text-lg font-semibold">
                        PS No: {values.psNo || "-"}
                    </p>

                    {values.github && (
                        <p className="mt-3 text-sm">
                            <strong className="text-neutral-800">GitHub:</strong> {values.github}
                        </p>
                    )}

                    {values.linkedin && (
                        <p className="text-sm mt-1">
                            <strong className="text-neutral-800">LinkedIn:</strong> {values.linkedin}
                        </p>
                    )}
                </div>

                {/* PAYMENT */}
                <div className="border-b pb-8">
                    <h3 className="text-sm text-neutral-500 uppercase tracking-wide mb-4">
                        Payment
                    </h3>

                    <p className="text-base mb-3">
                        Total Paid: <strong>₹{total}</strong>
                    </p>

                    {values.paymentScreenshot ? (
                        <div className="mt-3 border rounded-xl overflow-hidden w-64 mx-auto md:mx-0">
                            <img
                                src={URL.createObjectURL(values.paymentScreenshot)}
                                alt="Payment Screenshot"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ) : (
                        <p className="text-sm text-rose-600 mt-2">
                            Payment screenshot missing
                        </p>
                    )}
                </div>

            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-12 flex justify-end gap-4">

                {/* BACK */}
                <button
                    type="button"
                    onClick={onBack}
                    className="px-6 py-2 rounded-full border text-sm hover:bg-neutral-100 transition cursor-pointer"
                >
                    Back
                </button>

                {/* SUBMIT (Triggers Parent Form Submit) */}
                <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2 rounded-full bg-[#0B6EA8] text-white font-semibold shadow-md hover:shadow-lg disabled:opacity-60 transition cursor-pointer"
                >
                    {submitting ? "Submitting..." : "Confirm & Submit"}
                </button>

            </div>
        </div>
    );
}
