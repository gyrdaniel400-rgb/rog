import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTheme } from '../../design-system/theme/ThemeProvider';
import { PREMIUM_SPACING } from '../../design-system/tokens';

const ToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${PREMIUM_SPACING.sm}px;
`;

const ToggleButton = styled(motion.button)`
  position: relative;
  width: 54px;
  height: 28px;
  border-radius: 14px;
  border: none;
  cursor: pointer;
  background: ${props => props.theme.mode === 'dark' 
    ? 'linear-gradient(135deg, #D4AF37, #BF9A22)' 
    : 'linear-gradient(135deg, #4A8D6A, #0A4021)'};
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  outline: none;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  &:focus-visible {
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2), 0 0 0 3px rgba(212, 175, 55, 0.3);
  }
`;

const ToggleSlider = styled(motion.div)`
  position: absolute;
  top: 2px;
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
`;

const Label = styled.span`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.text?.secondary || '#666666'};
  font-weight: 500;
  user-select: none;
`;

const ThemeIcon = styled.span`
  display: inline-block;
  transition: transform 0.3s ease;
`;

interface ThemeToggleProps {
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  showLabel = true, 
  size = 'md',
  className 
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme.mode === 'dark';
  const mode = theme.mode;

  const sliderVariants = {
    light: { x: 2 },
    dark: { x: 28 }
  };

  const iconVariants = {
    light: { rotate: 0, scale: 1 },
    dark: { rotate: 180, scale: 1.1 }
  };

  return (
    <ToggleContainer className={className}>
      {showLabel && (
        <Label>
          {isDark ? 'Dark' : 'Light'}
        </Label>
      )}
      
      <ToggleButton
        onClick={toggleTheme}
        whileTap={{ scale: 0.95 }}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        role="switch"
        aria-checked={isDark}
      >
        <ToggleSlider
          variants={sliderVariants}
          animate={mode}
          transition={{ type: "spring", stiffness: 700, damping: 30 }}
        >
          <ThemeIcon
            as={motion.span}
            variants={iconVariants}
            animate={mode}
            transition={{ duration: 0.3 }}
          >
            {isDark ? '🌙' : '☀️'}
          </ThemeIcon>
        </ToggleSlider>
      </ToggleButton>
    </ToggleContainer>
  );
};

export default ThemeToggle;

