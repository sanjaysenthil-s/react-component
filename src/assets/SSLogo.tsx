type SSLogoProps = {
  className?: string;
};

export default function SSLogo({ className = "" }: SSLogoProps) {
  return (
    <svg
      className={className}
      viewBox="75 80 200 90"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="SS logo"
      role="img"
    >
      <text
        x="85"
        y="120"
        className="ss-letter"
        fontSize="30"
        fontFamily="'Segoe Script', cursive"
        fontStyle="normal"
        fontWeight="bold"
        fill="currentColor"
      >
        Sanjay Senthil
      </text>
    </svg>
  );
}
