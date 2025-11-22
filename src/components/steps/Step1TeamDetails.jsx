/* eslint-disable no-unused-vars */
import { useFormContext, useFieldArray } from "react-hook-form";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function Step1TeamDetails({ onNext, limit = 6 }) {
    const { register, control, formState: { errors }, trigger, watch, setValue } = useFormContext();
    const { fields, append, remove } = useFieldArray({ control, name: "members" });

    const leaderName = watch("leaderName");
    const leaderPhone = watch("leaderPhone");

    // Sync leader → Member 1
    useEffect(() => {
        setValue("members.0.name", leaderName || "");
        setValue("members.0.phone", leaderPhone || "");
    }, [leaderName, leaderPhone, setValue]);

    async function handleNext(e) {
        e.preventDefault();

        const names = fields.map((_, i) => `members.${i}.name`);
        const phones = fields.map((_, i) => `members.${i}.phone`);

        const ok = await trigger([
            "teamName",
            "college",
            "leaderName",
            "leaderEmail",
            "leaderPhone",
            ...names,
            ...phones
        ]);

        if (ok) onNext();
    }

    return (
        <div className="bg-white/50 drop-shadow-2xl backdrop-blur-sm rounded-2xl p-10 shadow-sm border border-neutral-100 mb-8 selection:bg-[#0B6EA8] selection:text-white"
        >
            <h2 className="text-2xl font-semibold mb-10">Tell us about your team</h2>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* Team Name */}
                <div>
                    <label className="text-sm font-medium block mb-3">Team Name <span className="text-rose-600">*</span></label>
                    <input
                        {...register("teamName")}
                        className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                        placeholder="Team Innovate"
                    />
                    {errors.teamName && <p className="text-xs text-rose-600 mt-1">{errors.teamName.message}</p>}
                </div>

                {/* College */}
                <div>
                    <label className="text-sm font-medium block mb-3">College <span className="text-rose-600">*</span></label>
                    <input
                        {...register("college")}
                        className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                        placeholder="Sangam University"
                    />
                    {errors.college && <p className="text-xs text-rose-600 mt-1">{errors.college.message}</p>}
                </div>

                {/* Leader Name */}
                <div>
                    <label className="text-sm font-medium block mb-3">Leader Name <span className="text-rose-600">*</span></label>
                    <input
                        {...register("leaderName")}
                        className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                        placeholder="John Doe"
                    />
                    {errors.leaderName && <p className="text-xs text-rose-600 mt-1">{errors.leaderName.message}</p>}
                </div>

                {/* Leader Email */}
                <div>
                    <label className="text-sm font-medium block mb-3">Leader Email <span className="text-rose-600">*</span></label>
                    <input
                        {...register("leaderEmail")}
                        className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                        placeholder="leader@example.com"
                    />
                    {errors.leaderEmail && <p className="text-xs text-rose-600 mt-1">{errors.leaderEmail.message}</p>}
                </div>

                {/* Leader Phone */}
                <div>
                    <label className="text-sm font-medium block mb-3">Leader Phone <span className="text-rose-600">*</span></label>
                    <input
                        {...register("leaderPhone")}
                        className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                        maxLength={10}
                        placeholder="98XXX XXXXX"
                    />
                    {errors.leaderPhone && <p className="text-xs text-rose-600 mt-1">{errors.leaderPhone.message}</p>}
                </div>
            </div>

            {/* Member Section */}
            <div className="mt-12">
                <h3 className="text-lg font-semibold mb-4">
                    Team Members <span className="text-neutral-500 text-sm">(min 4, max {limit})</span>
                </h3>

                {/* Pills UI */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {fields.map((field, i) => (
                        <motion.div
                            key={field.id}
                            layout
                            className="p-4 border rounded-xl bg-white/20 backdrop-blur-md"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-sm">Member {i + 1}</span>

                                {i >= 1 && fields.length > 4 && (
                                    <button
                                        type="button"
                                        className="text-xs text-rose-600 cursor-pointer hover:underline"
                                        onClick={() => remove(i)}
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>

                            <input
                                {...register(`members.${i}.name`)}
                                placeholder="Full Name"
                                disabled={i === 0}
                                className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2 mb-4"
                            />
                            {errors.members?.[i]?.name && (
                                <p className="text-xs text-rose-600">{errors.members[i].name.message}</p>
                            )}

                            <input
                                {...register(`members.${i}.phone`)}
                                placeholder="Phone Number"
                                disabled={i === 0}
                                maxLength={10}
                                className="w-full border-b border-neutral-300 focus:border-black outline-none pb-2"
                            />
                            {errors.members?.[i]?.phone && (
                                <p className="text-xs text-rose-600">{errors.members[i].phone.message}</p>
                            )}
                        </motion.div>
                    ))}
                </div>

                {fields.length < limit && (
                    <button
                        type="button"
                        onClick={() => append({ name: "", phone: "" })}
                        className="mt-6 px-5 py-2 rounded-full bg-neutral-100 hover:bg-black hover:text-white transition cursor-pointer flex items-center space-x-1 ring-1 ring-black/5 shadow-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M11.5 12.5h-5q-.213 0-.356-.144T6 11.999t.144-.356t.356-.143h5v-5q0-.213.144-.356T12.001 6t.356.144t.143.356v5h5q.213 0 .356.144t.144.357t-.144.356t-.356.143h-5v5q0 .213-.144.356t-.357.144t-.356-.144t-.143-.356z" strokeWidth={0.5} stroke="currentColor"></path></svg>
                        <span>Add Member</span>
                    </button>
                )}
            </div>

            {/* Next Button */}
            <div className="mt-10 flex justify-end">
                <button onClick={handleNext} className="px-5 py-3 rounded-full bg-[#0B6EA8] text-white font-semibold shadow-md hover:shadow-lg transition cursor-pointer flex items-center space-x-1"
                >
                    <span>Continue</span> <svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} viewBox="0 0 15 15"><path fill="currentColor" d="M8.293 2.293a1 1 0 0 1 1.414 0l4.5 4.5a1 1 0 0 1 0 1.414l-4.5 4.5a1 1 0 0 1-1.414-1.414L11 8.5H1.5a1 1 0 0 1 0-2H11L8.293 3.707a1 1 0 0 1 0-1.414" strokeWidth={0.5} stroke="currentColor"></path></svg>
                </button>
            </div>
        </div>
    );
}
