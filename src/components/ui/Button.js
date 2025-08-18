import styled from 'styled-components';
import { components, animations } from '../../config/designSystem';

const StyledButton = styled.button`
  border-radius: ${components.button.default.borderRadius};
  padding: ${components.button.default.padding};
  font-size: ${components.button.default.fontSize};
  font-weight: ${components.button.default.fontWeight};
  min-height: 48px;
  background-color: ${props => 
    props.variant === 'secondary' 
      ? components.button.secondary.backgroundColor 
      : components.button.default.backgroundColor
  };
  color: ${props => 
    props.variant === 'secondary' 
      ? components.button.secondary.textColor 
      : components.button.default.textColor
  };
  transition: ${animations.hover.button.transition};
  border-radius: ${components.button.rounded ? '50px' : components.button.default.borderRadius};
  border: none;
  cursor: pointer;
  
  &:hover {
    transform: scale(${animations.hover.button.scale});
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
  
  @media (max-width: 768px) {
    min-height: 44px;
    padding: 10px 16px;
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    min-height: 42px;
    padding: 9px 14px;
    font-size: 14px;
  }
`;

const Button = ({ 
  children, 
  variant = 'default', 
  onClick, 
  disabled = false, 
  type = 'button',
  ...props 
}) => {
  return (
    <StyledButton
      variant={variant}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default Button; 