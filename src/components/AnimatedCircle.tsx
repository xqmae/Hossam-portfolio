interface AnimatedCircleProps {
  imageSrc: string;
}

export default function AnimatedCircle({ imageSrc }: AnimatedCircleProps) {
  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-neon border-r-neon animate-circle-pulse"></div>
      <div className="absolute inset-8 rounded-full border-2 border-transparent border-b-neon border-l-neon animate-circle-pulse" style={{ animationDirection: 'reverse', animationDuration: '6s' }}></div>

      <img
        src={imageSrc}
        alt="Profile"
        className="relative w-72 h-72 rounded-full object-cover z-10 border-2 border-dark-secondary"
      />
    </div>
  );
}
