import styled from 'styled-components';
import { theme, animations } from '../../config/designSystem';

const StyledInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border-radius: ${theme.borderRadius};
  border: 1px solid #e0e0e0;
  font-size: 16px;
  background-color: #ffffff;
  transition: all 0.3s ease;
  
  &:focus {
    outline: ${animations.focus.inputField.outline};
    border-color: #aaa;
    box-shadow: 0 0 0 2px rgba(170, 170, 170, 0.2);
  }
  
  &::placeholder {
    color: #999;
  }
  
  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const Input = ({ 
  placeholder, 
  value, 
  onChange, 
  type = 'text', 
  disabled = false,
  ...props 
}) => {
  return (
    <StyledInput
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      {...props}
    />
  );
};

export default Input; 