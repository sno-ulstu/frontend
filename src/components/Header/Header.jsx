import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Header.css';
// import logo from '../../assets/logo-test.svg';
import logo from '../../assets/logo-transparent.svg';
import GooeyNav from '../GooeyNav/GooeyNav';
import AnimatedLogo from '../Logo/Logo';

function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };


    const handleNavClick = (e, href) => {
        e.preventDefault();
        
        if (location.pathname === href) {
            return;
        }

        navigate(href);
        closeMenu();
    };

    const navItems = [
        { label: "Главная", href: "/" },
        { label: "Мероприятия", href: "/events" },
        { label: "Участники", href: "/members" },
    ];

    const getActiveIndex = () => {
        const index = navItems.findIndex(item => item.href === location.pathname);
        return index !== -1 ? index : 0;
    };

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    return (
      <>
        <header className="header">
          <div className="top-bar">
            <div className="logo-container">
              <Link to="/" onClick={closeMenu}>
                <AnimatedLogo logoSrc={logo} alt="Logo" />
              </Link>
              <span className="logo-text">СНС УлГТУ</span>
            </div>

            <div className="nav-wrapper">
              <GooeyNav
                items={navItems}
                particleCount={15}
                particleDistances={[90, 10]}
                particleR={100}
                initialActiveIndex={getActiveIndex()}
                animationTime={600}
                timeVariance={300}
                colors={[1, 2, 3, 1, 2, 3, 1, 4]}
                onItemClick={handleNavClick}
              />
            </div>
          </div>
        </header>
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isMenuOpen ? "✕" : "☰"}
        </button>
        {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
        <nav className={`nav ${isMenuOpen ? "open" : ""}`}>
          <ul className="nav-list">
            {navItems.map((item, index) => (
              <li key={index} className="nav-item">
                <Link
                  to={item.href}
                  className={location.pathname === item.href ? "active" : ""}
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </>
    );
}

export default Header;
