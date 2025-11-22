import paymentQR from "../../assets/google_pay_qr.jpg";

const QR_IMG = paymentQR;

export default function QRCard({ totalAmount }) {
    return (
        <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm flex flex-col items-center gap-4">
            <img src={QR_IMG} alt="Payment QR" className="w-full max-w-[260px] rounded-md object-contain md:max-h-[330px] select-none" />
            <div className="text-base font-medium text-neutral-800">Scan & Pay <span className="text-[#0B6EA8] font-bold">₹{totalAmount}</span></div>
            <p className="text-xs text-neutral-500 text-center">Use UPI or Netbanking and upload the payment screenshot below</p>
        </div>
    );
}