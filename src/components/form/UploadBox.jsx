import { useRef, useState, useEffect } from "react";

export default function UploadBox({ onFileSelected }) {
    const inputRef = useRef(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    function onInputChange(e) {
        setError(null);
        const file = e.target.files?.[0];
        if (!file) {
            setPreview(null);
            onFileSelected(null);
            return;
        }

        const allowed = ["image/png", "image/jpeg", "image/jpg"];
        const maxSize = 5 * 1024 * 1024;
        if (!allowed.includes(file.type)) return setError("Only PNG/JPG allowed");
        if (file.size > maxSize) return setError("File must be ≤ 5MB");

        const url = URL.createObjectURL(file);
        setPreview(url);
        onFileSelected(file);
    }

    return (
        <div>
            <div className="group relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all hover:border-[#0B6EA8] hover:bg-[#0B6EA8]/5 flex flex-col items-center justify-center">
                <input ref={inputRef} type="file" accept="image/png,image/jpeg" onChange={onInputChange} className="absolute inset-0 opacity-0 cursor-pointer" />

                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-neutral-600" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M11.47 3.97a.75.75 0 0 1 1.06 0l3.5 3.5a.75.75 0 0 1 0 1.06h-3.28v6.97a.75.75 0 0 1-1.5 0V8.53H7.97a.75.75 0 0 1 0-1.06zM20 15.25a.75.75 0 0 1 .75.75v1A3.75 3.75 0 0 1 17 20.75H7A3.75 3.75 0 0 1 3.25 17v-.996a.75.75 0 1 1 1.5 0V17A2.25 2.25 0 0 0 7 19.25h10A2.25 2.25 0 0 0 19.25 17v-1a.75.75 0 0 1 .75-.75" strokeWidth={0.5} stroke="currentColor"></path></svg>
                </div>

                <p className="mt-3 text-sm text-neutral-600"><strong>Click to upload</strong> or drag & drop</p>
                <p className="text-xs text-neutral-500 mt-1">PNG / JPG • Max 5MB</p>
            </div>

            {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
            {preview && (
                <div className="mt-4 rounded-xl overflow-hidden border border-neutral-200 shadow">
                    <img src={preview} alt="preview" className="w-full max-h-[280px] object-contain bg-neutral-50" />
                </div>
            )}
        </div>
    );
}

