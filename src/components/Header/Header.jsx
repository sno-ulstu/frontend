import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Header.css';
import logo from '../../assets/logo-test.svg';

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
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
        <header className="header">
            <div className="top-bar">
                <div className="logo-container">
                    <Link to="/" onClick={closeMenu}>
                        <img src={logo} alt="Logo" className="logo" />
                    </Link>
                </div>

                <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
                    <ul className="nav-list">
                        <li className="nav-item">
                            <NavLink to="/"
                                className={({ isActive }) => isActive ? "active" : ""}
                                onClick={closeMenu}>
                                <span>Главная</span>
                            </NavLink>
                        </li>

                        {/* TODO: pages for news and projects */}
                        {/* <li className="nav-item"> */}
                        {/*     <NavLink to="/news"  */}
                        {/*         className={({ isActive }) => isActive ? "active" : ""}  */}
                        {/*         onClick={closeMenu}> */}
                        {/*         <span>Новости</span> */}
                        {/*     </NavLink> */}
                        {/* </li> */}
                        {/* <li className="nav-item"> */}
                        {/*     <NavLink to="/projects"  */}
                        {/*         className={({ isActive }) => isActive ? "active" : ""}  */}
                        {/*         onClick={closeMenu}> */}
                        {/*         <span>Проекты</span> */}
                        {/*     </NavLink> */}
                        {/* </li> */}

                        <li className="nav-item">
                            <NavLink to="/events"
                                className={({ isActive }) => isActive ? "active" : ""}
                                onClick={closeMenu}>
                                <span>Мероприятия</span>
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/members"
                                className={({ isActive }) => isActive ? "active" : ""}
                                onClick={closeMenu}>
                                <span>Участники</span>
                            </NavLink>
                        </li>
                    </ul>
                    <Link to="/join" className="btn-join mobile-join" onClick={closeMenu}>
                        Присоединиться
                    </Link>
                </nav>

                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    {isMenuOpen ? '✕' : '☰'}
                </button>

                <div className="btn-join-container">
                    <Link to="/join" className="btn-join">
                        Присоединиться
                    </Link>
                </div>
            </div>

            <div className={`overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
        </header>
    );
}

export default Header;
