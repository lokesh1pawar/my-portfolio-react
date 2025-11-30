import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
// import NavLink from './navigation/NavLink';

const Header: React.FC = () => {

  interface NavLinkProps {
    href: string;
    onClick?: () => void; // Include the onClick propz
    children: React.ReactNode;
  }

  const NavLink: React.FC<NavLinkProps> = ({ href, onClick, children }) => (
    <a
      href={href}
      onClick={onClick} // Pass onClick to the <a> tag
      className="text-gray-600 hover:text-gray-900"
    >
      {children}
    </a>
  );

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed w-full bg-white/80 backdrop-blur-sm z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Portfolio</h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <NavLink href="#home">Home</NavLink>
          {/* <NavLink href="#experience">Experience</NavLink> */}
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </nav>

        {/* Social Links and Menu Button */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/lokesh1pawar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900"
          >
            <Github size={25} />
          </a>
          <a
            href="https://www.linkedin.com/in/lokesh-pawar-81b797343/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900"
          >
            <Linkedin size={25} />
          </a>
          <a
            href="mailto:lokesh1pawar@gmail.com"
            className="text-gray-600 hover:text-gray-900"
          >
            <Mail size={25} />
          </a>
          <button className="md:hidden" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white shadow-lg">
          <ul className="space-y-4 px-4 py-6">
            <li>
              <NavLink href="#home" onClick={() => setIsMenuOpen(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink href="#experience" onClick={() => setIsMenuOpen(false)}>
                Experience
              </NavLink>
            </li>
            <li>
              <NavLink href="#skills" onClick={() => setIsMenuOpen(false)}>
                Skills
              </NavLink>
            </li>
            <li>
              <NavLink href="#projects" onClick={() => setIsMenuOpen(false)}>
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink href="#contact" onClick={() => setIsMenuOpen(false)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
