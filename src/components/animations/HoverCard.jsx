function HoverCard({ children, className = "" }) {
  return (
    <div className={`transition duration-300 hover:-translate-y-1 hover:shadow-soft ${className}`}>
      {children}
    </div>
  );
}

export default HoverCard;
