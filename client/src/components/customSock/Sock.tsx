import React, { useId } from 'react';

interface SockProps {
  color?: string;
  pattern: string | null;
  image: string | null;
}

const Sock: React.FC<SockProps> = ({ color = '#3357FF', pattern, image })=> {
  const id = useId();
  const mainPath =
    'M154.5 30H234.5V240C234.5 280 221.167 313.333 194.5 340L124.5 400C97.8333 423.333 74.5 423.333 54.5 400C44.5 373.333 54.5 346.667 84.5 320L154.5 260V30Z';

  const maskId = `sock-mask-${id}`;
  const filterId = `sock-shadow-filter-${id}`;
  const gradientId = `sock-gradient-${id}`;
  const patternId = `sock-pattern-fill-${id}`;

  const patternSize = 20;
  const patternPath = pattern ? `/patterns/${pattern}` : '';
  const imagePath = image ? `/pictures/${image}` : '';

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 325 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ maxHeight: '100%', maxWidth: '100%' }}
    >
      <defs>
        <clipPath id={maskId}>
          <path d={mainPath} />
        </clipPath>

        {pattern && (
          <pattern
            id={patternId}
            patternUnits="userSpaceOnUse"
            width={patternSize}
            height={patternSize}
          >
            <image
              href={patternPath}
              x="0"
              y="0"
              width={patternSize}
              height={patternSize}
              preserveAspectRatio="xMidYMid slice"
            />
          </pattern>
        )}

        <filter
          id={filterId}
          x="-25.5"
          y="-25"
          width="400"
          height="600"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="25" />
          <feGaussianBlur stdDeviation="25" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_1_17"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_1_17"
            result="shape"
          />
        </filter>

        <linearGradient
          id={gradientId}
          x1="50.75"
          y1="30"
          x2="18425.8"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" stopOpacity="0.4" />
          <stop offset="0.2" stopColor="white" stopOpacity="0" />
          <stop offset="0.8" stopOpacity="0" />
          <stop offset="1" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      <g filter={`url(#${filterId})`}>
        <path d={mainPath} fill={color} stroke="#D1D5DB" strokeWidth="1.5" />

        {pattern && (
          <path
            d={mainPath}
            fill={`url(#${patternId})`}
            style={{
              opacity: 0.6,
              mixBlendMode: 'multiply',
            }}
          />
        )}

        {image && (
          <image
            href={imagePath}
            x="179"
            y="80"
            width="32"
            height="32"
            style={{ filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.2))' }}
          />
        )}

        <path
          d="M234.5 240C234.5 280 221.167 313.333 194.5 340L179.5 325C199.5 305 209.5 276.667 209.5 240H234.5Z"
          fill="black"
          fillOpacity="0.2"
          stroke={color === '#000000' ? 'white' : 'none'}
          strokeOpacity="0.1"
          strokeWidth="2"
        />
        <path
          d="M124.5 400C97.8333 423.333 74.5 423.333 54.5 400C44.5 373.333 54.5 346.667 84.5 320L99.5 340C76.1667 360 84.5 380 124.5 400Z"
          fill="black"
          fillOpacity="0.2"
          stroke={color === '#000000' ? 'white' : 'none'}
          strokeOpacity="0.1"
          strokeWidth="2"
        />
        <path
          d="M154.5 30H234.5V70H154.5V30Z"
          fill="black"
          fillOpacity="0.2"
          stroke={color === '#000000' ? 'white' : 'none'}
          strokeOpacity="0.1"
          strokeWidth="2"
        />

        <path
          d={mainPath}
          fill={`url(#${gradientId})`}
          style={{ mixBlendMode: 'overlay' }}
        />
      </g>
    </svg>
  );
};

export default Sock;
