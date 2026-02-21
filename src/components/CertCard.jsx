export default function CertCard({ cert }) {
  return (
    <div className="group bg-[#111] border border-[#222] hover:bg-[#1a1a1a] hover:border-[#444] rounded-lg px-6 py-7 w-40 min-h-30 flex flex-col items-center justify-center gap-2.5 transition-all duration-200 cursor-default">
      {/* Checkmark */}
      <span className="text-[#aaa] group-hover:text-white text-xl leading-none transition-colors duration-200">
        ✓
      </span>

      {/* Code */}
      <span className="text-white text-sm font-bold font-sans text-center tracking-wide">
        {cert.code}
      </span>

      {/* Label */}
      <span className="text-[#666] text-[11px] font-sans text-center leading-snug">
        {cert.label}
      </span>
    </div>
  );
}