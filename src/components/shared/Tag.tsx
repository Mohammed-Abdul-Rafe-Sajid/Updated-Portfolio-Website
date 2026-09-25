import type { ReactNode } from 'react';
import './Tag.css';

interface TagProps {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export default function Tag({ children, active = false, onClick }: TagProps) {
  if (onClick) {
    return (
      <button
        className={`tag label ${active ? 'tag--active' : ''}`}
        onClick={onClick}
        type="button"
      >
        {children}
      </button>
    );
  }

  return <span className="tag label">{children}</span>;
}
