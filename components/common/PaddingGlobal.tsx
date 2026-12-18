const paddings = {
  mobile: "px-4",
  md: "md:px-10",
  lg: "lg:px-10",
};

export default function PaddingGlobal({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`h-full ${paddings.mobile} ${paddings.md} ${paddings.lg}`}>
      {children}
    </div>
  );
}
