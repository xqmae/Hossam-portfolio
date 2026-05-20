interface PageTransitionProps {
  isExiting: boolean;
  children: React.ReactNode;
}

export default function PageTransition({ isExiting, children }: PageTransitionProps) {
  return (
    <div
      className={`transition-opacity duration-300 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
    >
      {children}
    </div>
  );
}
