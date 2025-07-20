import styled from 'styled-components';
import { components, theme } from '../../config/designSystem';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useState, useEffect, useRef } from 'react';

const ChatInputContainer = styled.div`
  background: ${components.chatInput.background};
  border-radius: ${components.chatInput.borderRadius};
  padding: 32px 32px; /* Increased padding */
  box-shadow: ${components.chatInput.boxShadow};
  display: flex;
  align-items: center;
  gap: 24px;
  margin: 0 auto;
  width: 80%;
  
  @media (max-width: 900px) {
    max-width: 98vw;
    padding: 24px 8px;
  }
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    min-height: 70px;
  }
`;

const InputWrapper = styled.div`
  flex: 1;
  min-width: 0;
  height: 50px; /* Increased input height */
  display: flex;
  align-items: center;
`;

const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const examplePlaceholders = [
  'What does this company do?',
  "Can you explain how your products and services work?",
  'What are your pricing plans?',
  'What are your core values, mission, and vision?',
  'How can I get in touch with your support team?',
  'Where are you located?',
  'Summerize your terms of service, refund policy, and privacy policy?',
];


const ChatInput = () => {
  const [message, setMessage] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [placeholder, setPlaceholder] = useState(examplePlaceholders[0]);
  const [typingIdx, setTypingIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const typingTimeout = useRef();

  useEffect(() => {
    typingTimeout.current && clearTimeout(typingTimeout.current);
    const currentText = examplePlaceholders[typingIdx];
    if (!deleting && charIdx < currentText.length) {
      typingTimeout.current = setTimeout(() => {
        setCharIdx(charIdx + 1);
        setPlaceholder(currentText.slice(0, charIdx + 1));
      }, 60);
    } else if (!deleting && charIdx === currentText.length) {
      typingTimeout.current = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && charIdx > 0) {
      typingTimeout.current = setTimeout(() => {
        setCharIdx(charIdx - 1);
        setPlaceholder(currentText.slice(0, charIdx - 1));
      }, 30);
    } else if (deleting && charIdx === 0) {
      typingTimeout.current = setTimeout(() => {
        setDeleting(false);
        setTypingIdx((typingIdx + 1) % examplePlaceholders.length);
      }, 400);
    }
    return () => clearTimeout(typingTimeout.current);
  }, [charIdx, deleting, typingIdx]);

  const handleSend = () => {
    if (message.trim()) {
      console.log('Sending message:', message, 'Private:', isPrivate);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <ChatInputContainer>
      <InputWrapper>
        <Input
          placeholder={placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </InputWrapper>

      <ActionButtons>
        <Button onClick={handleSend} disabled={!message.trim()} style={{ background: 'rgb(8 129 255)', color: 'white' }}>
          Send
        </Button>
      </ActionButtons>
    </ChatInputContainer>
  );
};

export default ChatInput; 