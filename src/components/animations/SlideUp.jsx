function SlideUp({ children, className = "" }) {
  return <div className={`animate-slide-up ${className}`}>{children}</div>;
}

export default SlideUp;
