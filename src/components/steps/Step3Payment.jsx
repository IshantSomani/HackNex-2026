import { useFormContext } from "react-hook-form";
import QRCard from "../form/QRCard";
import UploadBox from "../form/UploadBox";

export default function Step3Payment({ onBack, onNext }) {
    const { setValue, getValues, formState: { errors }, setError, clearErrors } = useFormContext();

    const members = getValues("members") || [];
    const totalAmount = (members.length || 4) * 200;

    function onFileChange(file) {
        if (file) {
            clearErrors("paymentScreenshot");
            setValue("paymentScreenshot", file, { shouldValidate: true, shouldDirty: true });
        } else {
            setError("paymentScreenshot", { message: "Please upload a payment screenshot" });
        }
    }

    function handleNext() {
        const file = getValues("paymentScreenshot");

        if (!file) {
            setError("paymentScreenshot", {
                type: "manual",
                message: "Please upload a valid payment screenshot",
            });

            // Scroll to error (optional)
            const el = document.getElementById("upload-box");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });

            return; // ⛔ Stop navigation
        }

        onNext(); // ✅ Proceed if file exists
    }

    return (
        <div className="bg-white rounded-2xl p-10 shadow-sm border border-neutral-100 mb-8 selection:bg-[#0B6EA8] selection:text-white">

            <h2 className="text-2xl font-semibold mb-10">
                Payment & Confirmation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                {/* LEFT: QR CARD */}
                <div className="w-full">
                    <QRCard totalAmount={totalAmount} />
                </div>

                {/* RIGHT: Upload Section */}
                <div className="flex flex-col justify-between h-full">

                    <div>
                        <label className="text-sm font-medium block mb-4">
                            Upload Payment Screenshot <span className="text-rose-600">*</span>
                        </label>

                        <div id="upload-box">
                            <UploadBox onFileSelected={onFileChange} />
                        </div>

                        {errors.paymentScreenshot && (
                            <p className="text-xs text-rose-600 mt-2">
                                {errors.paymentScreenshot.message}
                            </p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="mt-12 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onBack}
                            className="px-6 py-2 rounded-full border text-sm hover:bg-neutral-100 transition select-none cursor-pointer"
                        >
                            Back
                        </button>

                        <button
                            type="button"
                            onClick={handleNext}
                            className="px-6 py-2 rounded-full bg-[#0B6EA8] text-white font-semibold shadow-md hover:shadow-lg transition select-none cursor-pointer flex items-center space-x-1"
                        >
                            <span>Next</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} viewBox="0 0 15 15">
                                <path
                                    fill="currentColor"
                                    d="M8.293 2.293a1 1 0 0 1 1.414 0l4.5 4.5a1 1 0 0 1 0 1.414l-4.5 4.5a1 1 0 0 1-1.414-1.414L11 8.5H1.5a1 1 0 0 1 0-2H11L8.293 3.707a1 1 0 0 1 0-1.414"
                                    strokeWidth={0.5}
                                    stroke="currentColor"
                                ></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
