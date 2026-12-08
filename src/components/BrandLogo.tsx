export default function BrandLogo({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) {
  return (
    <svg 
      width="280" 
      height="68" 
      viewBox="0 0 460 112" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Goel Ganga Legend County"
      className={className}
      style={style}
    >
      <title>Goel Ganga Legend County</title>
      {/* The "G" Icon */}
      <defs>
        <linearGradient id="g-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="55%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <path 
        d="M52 18C32.1 18 16 34.1 16 54C16 73.9 32.1 90 52 90C64.2 90 74.9 83.9 81.4 74.6L64 64.2C61 68.4 56.7 71.1 52 71.1C42.5 71.1 34.9 63.5 34.9 54C34.9 44.5 42.5 36.9 52 36.9C58.5 36.9 64.1 40.5 67 45.7L84.8 35.5C78.7 25 66.5 18 52 18ZM52 45.4V62.5H86.2V45.4H52Z" 
        fill="url(#g-grad)"
      />
      
      {/* Text: GOEL GANGA LEGEND COUNTY */}
      <text x="104" y="44" fontFamily="var(--font-sans)" fontSize="24" fontWeight="900" fill="#0F172A" style={{ letterSpacing: '0.08em' }}>GOEL GANGA</text>
      <text x="104" y="76" fontFamily="var(--font-serif)" fontSize="31" fontStyle="italic" fontWeight="400" fill="#B45309">LEGEND COUNTY</text>
      <text x="104" y="98" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="800" letterSpacing="0.24em" fill="#475569" style={{ textTransform: 'uppercase' }}>Sports Township • Bavdhan</text>
    </svg>
  );
}
