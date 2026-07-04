type SectionTitleProps = {
  title: string;
  className: string;
};

export default function SectionTitle({ title, className }: SectionTitleProps) {
  return <h2 className={className}>{title}</h2>;
}
