import './SectionHeader.css';

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({ label, title, subtitle, align = 'left' }: SectionHeaderProps) {
  return (
    <header className={`section-header section-header--${align}`}>
      {label && <span className="section-header__label label">{label}</span>}
      <h2 className="section-header__title display-m">{title}</h2>
      {subtitle && <p className="section-header__subtitle body-l">{subtitle}</p>}
    </header>
  );
}
