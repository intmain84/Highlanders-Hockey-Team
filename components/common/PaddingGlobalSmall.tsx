const paddings = {
  mobile: "px-2",
  md: "md:px-[1.125rem]",
  lg: "lg:px-[1.125rem]",
};

export default function PaddingGlobalSmall({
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
