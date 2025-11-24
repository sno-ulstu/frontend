import { useState } from 'react';
import './Logo.css';

const AnimatedLogo = ({ logoSrc, alt = "Logo", onClick, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`animated-logo-container ${className}`}
    >
      <div className="animated-logo-wrapper">
        {/* Внешнее свечение */}
        <div className={`logo-glow ${isHovered ? 'active' : ''}`} />

        {/* Вращающиеся орбиты (закомментировано) */}
        {/* 
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`logo-orbit logo-orbit-${i} ${isHovered ? 'active' : ''}`}
          >
            <div className="orbit-dot" />
          </div>
        ))}
        */}

        {/* Основное изображение логотипа */}
        <img 
          src={logoSrc}
          alt={alt}
          className={`logo-image ${isHovered ? 'hovered' : ''}`}
        />

        {/* Частицы при наведении */}
        {isHovered && [1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={`particle-${i}`}
            className={`logo-particle logo-particle-${i}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedLogo;