type SectionHeaderType = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}
const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderType ) => {
  return (
    <div className={`section-heading ${align === "left" ? "section-heading-left" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export default SectionHeader;
