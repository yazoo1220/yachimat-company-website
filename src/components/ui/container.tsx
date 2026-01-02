type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={["mx-auto w-full max-w-6xl px-6 lg:px-12", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

