import React, { useRef, useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import QompanyLogo from '../assets/images/logo.png';
import { FaPaperPlane } from 'react-icons/fa';
import companyService from '../api/CompanyService';
import chatService from '../api/ChatService';
import { allSuggestions, getRandomSuggestions } from '../data/suggestions';

const PageWrapper = styled.div`
  background: #fff;
  min-height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const CenteredContent = styled.div`
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
`;

const HeaderBar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  background: #fff;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 32px 18px 32px;
  box-sizing: border-box;
  @media (max-width: 600px) {
    padding: 10px 10px 10px 10px;
  }
`;

const CompanyNameCorner = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1A1A1A;
  letter-spacing: 0.01em;
  @media (max-width: 600px) {
    font-size: 1.2rem;
  }
`;

const SearchCard = styled.div`
  background: #fff;
  border-radius: 16px;
  border: 1px solid rgb(212, 212, 212);
  padding: 20px;
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  transition: bottom 0.3s;
  ${({ atBase }) => atBase && `
    position: fixed;
    left: 50%;
    bottom: 50px;
    transform: translateX(-50%);
    margin: 0 auto;
    border-radius: 16px;
    z-index: 101;
    border: 1px solid rgb(238, 238, 238);
  `}
`;

const SearchInputWrapper = styled.div`
  width: 100%;
  position: relative;
  border-radius: 12px;
  background: #fff;
  padding: 0 12px;
  display: flex;
  flex-direction: column;
`;

const SearchInput = styled.textarea`
  width: 100%;
  border: none;
  outline: none;
  font-size: 14px;
  font-family: 'Inter', sans-serif;
  color: #1A1A1A;
  background: transparent;
  padding: 14px 0 48px 0;
  resize: none;
  line-height: 1.5;
  overflow: hidden;
  box-sizing: border-box;
  &::placeholder {
    color: #7A7A7A;
  }
`;

const ChatArea = styled.div`
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0 auto 16px auto;
  padding: 0 0 8px 0;
  position: relative;
  min-height: 120px;
  ${({ atBase }) => atBase && `
    position: fixed;
    top: 64px; /* header height */
    left: 0;
    right: 0;
    margin: 0 auto;
    max-width: 800px;
    z-index: 100;
    pointer-events: auto;
    bottom: 140px; /* height of SearchCard + larger gap */
    max-height: calc(100vh - 64px - 140px);
    overflow-y: auto;
    padding-bottom: 5%;
    padding-top: 2%;
  `}
`;

const ChatMessageRow = styled.div`
  display: flex;
  justify-content: ${({ isUser }) => (isUser ? 'flex-end' : 'flex-start')};
  margin-top: ${({ isResponseGap }) => (isResponseGap ? '20px' : '0')};
`;

const ChatBubble = styled.div`
  width: ${({ isUser }) => (isUser ? '70%' : '100%')};
  padding: 12px 18px;
  border-radius: 18px;
  line-height: 30px;
  font-size: 13px;
  background: ${({ isUser }) => (isUser ? '#f1f7ff' : 'transparent')};
  border: ${({ isUser }) => (isUser ? '1.5px solid whitesmoke' : 'none')};
  color: #222;
  margin-bottom: 2px;
  word-break: break-word;
`;

const SearchButton = styled.button`
  position: absolute;
  right: 20px;
  bottom: 8px;
  background: #000;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  margin-left: 8px;
  &:hover {
    background: rgb(8, 129, 255);
  }
`;

const Footer = styled.footer`
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #9A9A9A;
  margin-top: 32px;
`;

const TopRightFooter = styled.div`
  font-size: 14px;
  color: #9A9A9A;
  a {
    color: rgb(8, 129, 255);
    text-decoration: none;
    font-weight: 600;
  }
  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

const InfoFooter = styled.footer`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  text-align: center;
  font-size: 12px;
  color: #9A9A9A;
  background: #fff;
  padding: 12px 0 12px 0;
  z-index: 300;
  box-shadow: 0 -1px 6px rgba(0,0,0,0.03);
`;

const SuggestionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin: 16px 0 0 0;
`;

const SuggestionButton = styled.button`
  background: #F0F0F0;
  color: #1A1A1A;
  border: none;
  border-radius: 999px;
  padding: 7px 18px;
  font-size: 14px;
  font-family: 'Inter', sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #E0E0E0;
  }
`;

const ResponseRow = styled.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
`;

const Avatar = styled.img`
  width: 16px;
  height: 16px;
  border-radius: 10px;
  border: 1px solid rgb(8, 129, 255);
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
`;

const ThinkingBubble = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #888;
  font-size: 13px;
  margin-bottom: 2px;
  padding: 12px 18px;
  border-radius: 18px;
`;

const pulse = keyframes`
  0% { opacity: 0.2; }
  20% { opacity: 1; }
  100% { opacity: 0.2; }
`;

const Dots = styled.span`
  display: inline-block;
  margin-left: 6px;
  span {
    display: inline-block;
    font-size: 1rem;
    font-weight: 600;
    margin-right: 2px;
    line-height: 1;
    color: #222;
    animation: ${pulse} 1.2s infinite;
  }
  span:nth-child(2) { animation-delay: 0.2s; }
  span:nth-child(3) { animation-delay: 0.4s; }
`;

const AboutUsPage = () => {
  const [inputValue, setInputValue] = useState('');
  const sessionGuidRef = useRef(null);
  const [companyName, setCompanyName] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [chatMessages, setChatMessages] = useState([]);
  const chatAreaRef = useRef(null);
  const chatEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Get subdomain from window.location.hostname
  useEffect(() => {
    const fetchCompany = async () => {
      const host = window.location.hostname;
      let subdomain = '';
      const parts = host.split('.');

      if (host.startsWith('www.')) {
        // e.g. www.qompany.localhost or www.qompany.domain.com
        if (parts.length > 2) {
          subdomain = parts[1];
        }
      } else if (
        parts.length > 1 &&
        host !== 'localhost' &&
        host !== '127.0.0.1'
      ) {
        // e.g. qompany.domain.com or qompany.localhost
        subdomain = parts[0];
      }

      if (subdomain) {
        try {
          const result = await companyService.getCompanyBySlug(subdomain);
          if (result.ok && result.data) {
            setCompanyName(result.data.data.companyName || '');
            setCompanyId(result.data.data._id || '');
          } else {
            setCompanyName('');
          }
        } catch {
          setCompanyName('');
        }
      }
    };
    fetchCompany();
  }, []);

  // Generate session GUID on mount
  useEffect(() => {
    sessionGuidRef.current = generateGUID();
    console.log('Session GUID:', sessionGuidRef.current);
  }, []);

  // Generate 5 random suggestions on each page load
  const suggestions = React.useMemo(() => getRandomSuggestions(allSuggestions, 5), []);

  // Auto-resize textarea as user types
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
    if (e.target.value.length === 0) {
      setShowSuggestions(true);
    }
  };

  const [thinking, setThinking] = useState(false);
  const handleSend = async (e) => {
    e.preventDefault();
    const message = inputValue.trim();
    if (message.length > 0) {
      setShowSuggestions(false);
      setChatMessages((prev) => [
        ...prev,
        { text: message, isUser: true }
      ]);
      setInputValue('');
      setThinking(true);
      try {
        const sessionId = sessionGuidRef.current;
        const result = await chatService.createChat({
          companyId,
          sessionId,
          chatMessage: message
        });
        setThinking(false);
        let responseText = 'Sorry, no response.';
        if (result.ok && result.data && result.data.data && typeof result.data.data === 'string') {
          responseText = result.data.data;
        } else if (result.ok && result.data && result.data.data && result.data.data.response) {
          responseText = result.data.data.response;
        } else if (result.data && result.data.message) {
          responseText = result.data.message;
        }
        setChatMessages((prev) => [
          ...prev,
          { text: formatTextToHtml(responseText), isUser: false }
        ]);
      } catch (err) {
        setThinking(false);
        setChatMessages((prev) => [
          ...prev,
          { text: 'Sorry, there was an error getting a response.', isUser: false }
        ]);
      }
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (question) => {
    setInputValue('');
    setTimeout(() => setInputValue(question), 0); // Ensures textarea clears before setting new value
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  // Ensure height is correct on mount and value change
  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [inputValue]);

  // Auto-scroll chat to bottom when new message is added and atBase
  useEffect(() => {
    if (!showSuggestions && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, showSuggestions]);

  useEffect(() => {
    const original = document.body.style.background;
    document.body.style.background = '#fff';
    return () => {
      document.body.style.background = original;
    };
  }, []);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <PageWrapper>
      <HeaderBar>
        <CompanyNameCorner>{companyName}</CompanyNameCorner>
        {!showSuggestions && (
          <TopRightFooter>
            Powered by <a href="https://qompany.ai" target="_blank" rel="noopener noreferrer">Qompany</a>
          </TopRightFooter>
        )}
      </HeaderBar>
      <CenteredContent>
        {!showSuggestions && (
          <ChatArea id="chat-area" atBase ref={chatAreaRef}>
            {chatMessages.map((msg, idx) => {
              // Add extra space before a response if previous was user
              const isResponseGap =
                !msg.isUser && idx > 0 && chatMessages[idx - 1].isUser;
              if (!msg.isUser) {
                // Typewriter effect for the last response only
                const isLast = idx === chatMessages.length - 1 && !thinking;
                return (
                  <ResponseRow key={idx} style={{ marginTop: isResponseGap ? 20 : 0 }}>
                    <Avatar src={process.env.PUBLIC_URL + '/favicon.png'} alt="AI" />
                    <ChatBubble isUser={false}>
                      {isLast ? (
                        <TypewriterText text={msg.text} animate={isLast} rich />
                      ) : (
                        <span dangerouslySetInnerHTML={{ __html: msg.text }} />
                      )}
                    </ChatBubble>
                  </ResponseRow>
                );
              }
              return (
                <ChatMessageRow key={idx} isUser={msg.isUser} isResponseGap={isResponseGap}>
                  <ChatBubble isUser={msg.isUser}>{msg.text}</ChatBubble>
                </ChatMessageRow>
              );
            })}
            {thinking && (
              <ResponseRow>
                <Avatar src={process.env.PUBLIC_URL + '/favicon.png'} alt="AI" />
                <ThinkingBubble>
                  Thinking
                  <Dots>
                    <span>.</span><span>.</span><span>.</span>
                  </Dots>
                </ThinkingBubble>
              </ResponseRow>
            )}
            <div ref={chatEndRef} />
          </ChatArea>
          
        )}


        <SearchCard
          atBase={!showSuggestions}
          style={{ minHeight: textareaRef.current ? textareaRef.current.scrollHeight + 40 : undefined }}
        >
          <form style={{ width: '100%' }} onSubmit={handleSend}>
            <SearchInputWrapper>
              <SearchInput
                ref={textareaRef}
                placeholder="Ask a question..."
                autoFocus
                rows={1}
                value={inputValue}
                onChange={handleInputChange}
                maxLength={1000}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(e);
                  }
                }}
              />
              <div style={{
                width: '100%',
                textAlign: 'left',
                fontSize: '12px',
                color: inputValue.length >= 1000 ? 'red' : '#888',
                marginTop: '2px',
                marginBottom: '-12px',
                paddingRight: '8px'
              }}>
                {inputValue.length}/1000
              </div>
              <SearchButton aria-label="Send" type="submit">
                <FaPaperPlane />
              </SearchButton>
            </SearchInputWrapper>
          </form>
        </SearchCard>
        {showSuggestions && (
          <SuggestionsRow>
            {suggestions.map((q, idx) => (
              <SuggestionButton key={idx} onClick={() => handleSuggestionClick(q)}>
                {q}
              </SuggestionButton>
            ))}
          </SuggestionsRow>
        )}
      </CenteredContent>
      {showSuggestions && (
        <Footer>
          Powered by <a href="https://qompany.ai" target="_blank" rel="noopener noreferrer" style={{ color: 'rgb(8, 129, 255)', textDecoration: 'none' }}>Qompany.</a> By using this service you agree to our Terms and Privacy Policy.
        </Footer>
      )}
      {!showSuggestions && (
        <InfoFooter>
         Responses are gotten from the <b style={{color: 'rgb(8, 129, 255)'}}>{companyName}</b> knowledge base. Mistakes might happen in our response.
          </InfoFooter>
      )}
    </PageWrapper>
  );
};

// Typewriter animation for response with auto-scroll and rich text
function TypewriterText({ text, animate, rich }) {
  const [displayed, setDisplayed] = useState(animate ? '' : text);
  const indexRef = useRef(0);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!animate) {
      setDisplayed(text);
      return;
    }
    setDisplayed('');
    indexRef.current = 0;
    let cancelled = false;

    function typeNext() {
      if (cancelled) return;
      setDisplayed(text.slice(0, indexRef.current + 1));
      if (indexRef.current < text.length - 1) {
        indexRef.current += 1;
        setTimeout(typeNext, 8);
      }
    }
    typeNext();

    return () => { cancelled = true; };
  }, [text, animate]);

  useEffect(() => {
    if (animate && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [displayed, animate]);

  if (rich) {
    return <span dangerouslySetInnerHTML={{ __html: displayed }} ref={chatEndRef} />;
  }
  return <span>{displayed}<span ref={chatEndRef} /></span>;
}

// Helper to generate a GUID
function generateGUID() {
  if (window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  // Fallback for older browsers
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Helper to convert newlines to <br/>
function formatTextToHtml(text) {
  if (!text) return '';
  return text.replace(/(?:\r\n|\r|\n)/g, '<br/>');
}

export default AboutUsPage; 