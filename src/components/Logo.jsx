import { Link } from 'react-router-dom';

const Logo = ({ size = 'default' }) => {
  const isLarge = size === 'large';
  const iconSize = isLarge ? 'w-[52px] h-[52px]' : 'w-10 h-10';
  const textSize = isLarge ? 'text-3xl' : 'text-xl';
  const taglineSize = isLarge ? 'text-xs' : 'text-[10px]';
  
  return (
    <Link to="/" className="flex items-center space-x-3 group">
      {/* Icon Container with Gradient - Rounded Square */}
      <div className={`${iconSize} rounded-3xl bg-gradient-to-br from-[#1E90FF] via-[#00BFFF] to-[#00CED1] flex items-center justify-center shadow-lg relative overflow-hidden transition-transform duration-300 group-hover:scale-105`}>
        {/* Medical Cross with Heart Cutout */}
        <svg 
          className="w-[65%] h-[65%] text-white" 
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          {/* Vertical bar of cross */}
          <rect x="37" y="10" width="26" height="80" rx="3" />
          
          {/* Horizontal bar of cross */}
          <rect x="10" y="37" width="80" height="26" rx="3" />
          
          {/* Heart cutout at bottom center */}
          <g transform="translate(50, 70)">
            <path 
              d="M0,-6 C-3,-9 -8,-9 -10,-5 C-12,-1 -10,3 0,9 C10,3 12,-1 10,-5 C8,-9 3,-9 0,-6 Z" 
              fill="#00BFFF"
              stroke="none"
            />
          </g>
        </svg>
      </div>

      {/* Text Container */}
      <div className="flex flex-col justify-center">
        <span className={`${textSize} font-extrabold text-[#1e293b] tracking-tight leading-none`}>
          DocMate
        </span>
        {isLarge && (
          <span className={`${taglineSize} text-[#94a3b8] font-semibold tracking-[0.2em] uppercase leading-none mt-0.5`}>
            HEALTHCARE MADE SIMPLE
          </span>
        )}
      </div>
    </Link>
  );
};

export default Logo;
