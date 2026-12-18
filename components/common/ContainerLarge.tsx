const widths = {
  mobile: "w-full",
  md: "md:w-full md:max-w-[73.75rem]",
  lg: "lg:w-full lg:max-w-[73.75rem]",
};

export default function ContainerLarge({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto ${widths.mobile} ${widths.md} ${widths.lg}`}>
      {children}
    </div>
  );
}
