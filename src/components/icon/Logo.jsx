function Logo() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="128" height="128" rx="28" fill="url(#tubefixer-gradient)" />
      <rect x="24" y="34" width="21.33" height="26" rx="5" fill="white" />
      <rect x="53.33" y="34" width="21.33" height="26" rx="5" fill="white" />
      <rect x="82.67" y="34" width="21.33" height="26" rx="5" fill="white" />
      <rect x="24" y="68" width="21.33" height="26" rx="5" fill="white" />
      <rect x="53.33" y="68" width="21.33" height="26" rx="5" fill="white" />
      <rect x="82.67" y="68" width="21.33" height="26" rx="5" fill="#FBBF24" />
      <defs>
        <linearGradient
          id="tubefixer-gradient"
          x1="0"
          y1="0"
          x2="128"
          y2="128"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#9333EA" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default Logo;
