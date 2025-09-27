export default function Pill({
  as: Component = "span",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center rounded-full border border-peach/40 bg-peach/10 px-3 py-1 text-xs font-semibold text-peach transition ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
