import React from 'react';
import { scrollToSection } from '../../utils/scroll';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

const NavLink = ({ href, children }: NavLinkProps) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    scrollToSection(sectionId);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
    >
      {children}
    </a>
  );
};

export default NavLink;