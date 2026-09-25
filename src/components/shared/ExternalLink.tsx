import { ExternalLink as ExternalLinkIcon } from 'lucide-react';

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
  title?: string;
  'aria-label'?: string;
  download?: string | boolean;
}

export default function ExternalLink({
  href,
  children,
  className = '',
  showIcon = true,
  title,
  'aria-label': ariaLabel,
  download,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title={title}
      aria-label={ariaLabel}
      download={download}
    >
      {children}
      {showIcon && (
        <ExternalLinkIcon
          size={12}
          style={{ marginLeft: '0.25rem', display: 'inline', verticalAlign: 'middle', opacity: 0.6 }}
          aria-hidden="true"
        />
      )}
    </a>
  );
}
