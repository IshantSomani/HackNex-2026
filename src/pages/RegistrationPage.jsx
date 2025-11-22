/* eslint-disable no-unused-vars */
import Stepper from "../components/form/Stepper";
import Step1TeamDetails from "../components/steps/Step1TeamDetails";
import Step2Project from "../components/steps/Step2Project";
import Step3Payment from "../components/steps/Step3Payment";
import Step4Preview from "../components/steps/Step4Preview";
import { motion, AnimatePresence } from "motion/react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema } from "../lib/schema";
import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";

const TOTAL_AMOUNT_PER_MEMBER = 200;

export default function RegistrationPage() {

    const methods = useForm({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            teamName: "",
            college: "",
            leaderName: "",
            leaderEmail: "",
            leaderPhone: "",
            members: [
                { name: "", phone: "" },
                { name: "", phone: "" },
                { name: "", phone: "" },
                { name: "", phone: "" },
            ],
            psNo: "",
            github: "",
            linkedin: "",
            paymentScreenshot: null,
        },
        mode: "onBlur",
    });

    const [step, setStep] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const goNext = () => {
        setStep(s => Math.min(4, s + 1));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goBack = () => {
        setStep(s => Math.max(1, s - 1));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // FINAL SUBMIT HANDLER
    const handleFinalSubmit = async () => {
        const data = methods.getValues();
        setSubmitting(true);

        try {
            const fd = new FormData();

            // --- MEMBERS MUST BE SENT AS INDIVIDUAL KEYS ---
            data.members.forEach((m, i) => {
                fd.append(`members[${i}][name]`, m.name);
                fd.append(`members[${i}][phone]`, m.phone);
            });

            // --- OTHER FIELDS ---
            fd.append("teamName", data.teamName);
            fd.append("college", data.college);
            fd.append("leaderName", data.leaderName);
            fd.append("leaderEmail", data.leaderEmail);
            fd.append("leaderPhone", data.leaderPhone);
            fd.append("psNo", data.psNo);
            fd.append("projectDescription", data.projectDescription || "");
            fd.append("github", data.github || "");
            fd.append("linkedin", data.linkedin || "");

            // --- FILE ---
            if (data.paymentScreenshot instanceof File) {
                fd.append("paymentScreenshot", data.paymentScreenshot);
            } else {
                alert("Please upload payment screenshot");
                return;
            }

            // --- TOTAL ---
            fd.append("totalAmount", String(data.members.length * TOTAL_AMOUNT_PER_MEMBER));

            const response = await axios.post(
                `${import.meta.env.VITE_BASE_URI}/register.php`,
                fd,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            if (response.data.ok) {
                navigate("/success");
            } else {
                alert("Server Error: " + response.data.error);
            }

        } catch (err) {
            console.error("SUBMIT ERROR:", err);
            alert("Submission failed.");
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <FormProvider {...methods}>
            <main className="min-h-screen text-black pt-10 selection:bg-[#0B6EA8] selection:text-white">

                <div className="max-w-4xl mx-auto px-4 sm:px-6">

                    {/* HEADER */}
                    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 select-none">
                        <div>
                            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900">
                                Team Registration
                            </h1>
                            <p className="text-sm text-neutral-600 mt-2">
                                Teams: <span className="font-semibold text-neutral-900">4–5 Members</span> • Feb 2026
                            </p>
                        </div>

                        <div className="flex flex-col items-start sm:items-end space-y-1">
                            <div className="px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-neutral-200 shadow-sm">
                                ₹{TOTAL_AMOUNT_PER_MEMBER} / Member
                            </div>
                            <div className="text-xs text-neutral-500">
                                Submission closes:{" "}
                                <span className="font-medium text-neutral-800">Feb 8, 2026</span>
                            </div>
                        </div>
                    </header>

                    {/* STEPPER */}
                    <div className="mb-8">
                        <Stepper step={step} />
                    </div>

                    {/* ONE FORM FOR ALL STEPS */}
                    <form onSubmit={methods.handleSubmit(handleFinalSubmit, (errors) => {
                        console.log("Submit blocked by errors:", errors);
                        alert("Fix all form errors before submitting.");
                    })}>
                        <AnimatePresence mode="wait">

                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.45 }}
                                >
                                    <Step1TeamDetails onNext={goNext} />
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.45 }}
                                >
                                    <Step2Project onBack={goBack} onNext={goNext} />
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.45 }}
                                >
                                    <Step3Payment onBack={goBack} onNext={goNext} />
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div
                                    key="step4"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.45 }}
                                >
                                    <Step4Preview
                                        onBack={goBack}
                                        submitting={submitting}
                                    />
                                </motion.div>
                            )}

                        </AnimatePresence>
                    </form>

                </div>
            </main>
        </FormProvider>
    );
}
