import React, { useRef, useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import QompanyLogo from '../assets/images/logo.png';
import { FaPaperPlane, FaRegCopy, FaInfoCircle } from 'react-icons/fa';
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
  box-sizing: border-box;
  overflow-x: hidden;
  @media (max-width: 768px) {
    padding: 16px;
  }
  @media (max-width: 480px) {
    padding: 12px;
  }
`;

const CenteredContent = styled.div`
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  box-sizing: border-box;
  @media (max-width: 768px) {
    gap: 24px;
    max-width: calc(100vw - 32px);
    width: calc(100vw - 32px);
  }
  @media (max-width: 480px) {
    gap: 20px;
    max-width: calc(100vw - 24px);
    width: calc(100vw - 24px);
  }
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
  overflow-x: hidden;
  @media (max-width: 768px) {
    padding: 12px 20px;
  }
  @media (max-width: 480px) {
    padding: 10px 16px;
  }
`;

const CompanyNameCorner = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color:rgb(8, 129, 255);
  letter-spacing: 0.01em;
  @media (max-width: 768px) {
    font-size: 1.3rem;
  }
  @media (max-width: 480px) {
    font-size: 1.1rem;
  }
`;

const SearchCard = styled.div`
  background: #fff;
  border-radius: 16px;
  border: 1px solid rgb(211, 211, 211);
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  transition: bottom 0.3s;
  box-sizing: border-box;
  @media (max-width: 768px) {
    padding: 16px;
    gap: 12px;
    max-width: calc(100vw - 32px);
  }
  @media (max-width: 480px) {
    padding: 12px;
    gap: 10px;
    border-radius: 12px;
    max-width: calc(100vw - 24px);
  }
  ${({ atBase }) => atBase && `
    position: fixed;
    left: 50%;
    bottom: 50px;
    transform: translateX(-50%);
    margin: 0 auto;
    border-radius: 16px;
    z-index: 101;
    border: 1px solid rgb(173, 173, 173);
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
    width: calc(100vw - 32px);
    max-width: 800px;
    @media (max-width: 768px) {
      bottom: 60px;
      left: 16px;
      right: 16px;
      transform: none;
      width: calc(100vw - 32px);
      max-width: none;
    }
    @media (max-width: 480px) {
      bottom: 50px;
      left: 12px;
      right: 12px;
      border-radius: 12px;
      width: calc(100vw - 24px);
    }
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
  @media (max-width: 768px) {
    padding: 0 10px;
  }
  @media (max-width: 480px) {
    padding: 0 8px;
  }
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
  @media (max-width: 768px) {
    font-size: 12px;
    padding: 12px 0 44px 0;
  }
  @media (max-width: 480px) {
    font-size: 12px;
    padding: 10px 0 40px 0;
    line-height: 1.4;
  }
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
  box-sizing: border-box;
  @media (max-width: 768px) {
    gap: 16px;
    max-width: calc(100vw - 32px);
    margin: 0 auto 24px auto;
  }
  @media (max-width: 480px) {
    gap: 20px;
    min-height: 100px;
    max-width: calc(100vw - 24px);
    margin: 0 auto 32px auto;
  }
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
    @media (max-width: 768px) {
      top: 56px;
      bottom: 160px;
      max-height: calc(100vh - 56px - 160px);
      left: 16px;
      right: 16px;
      width: calc(100vw - 32px);
      padding-bottom: 1%;
    }
    @media (max-width: 480px) {
      top: 52px;
      bottom: 140px;
      max-height: calc(100vh - 52px - 140px);
      left: 12px;
      right: 12px;
      width: calc(100vw - 24px);
      padding: 0 4px 10% 4px;
    }
  `}
`;

const ChatMessageRow = styled.div`
  display: flex;
  justify-content: ${({ isUser }) => (isUser ? 'flex-end' : 'flex-start')};
  margin-top: ${({ isResponseGap }) => (isResponseGap ? '20px' : '0')};
  @media (max-width: 768px) {
    margin-top: ${({ isResponseGap }) => (isResponseGap ? '24px' : '0')};
  }
  @media (max-width: 480px) {
    margin-top: ${({ isResponseGap }) => (isResponseGap ? '28px' : '0')};
  }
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
  @media (max-width: 768px) {
    width: ${({ isUser }) => (isUser ? '75%' : '100%')};
    padding: 10px 16px;
    line-height: 28px;
  }
  @media (max-width: 480px) {
    width: ${({ isUser }) => (isUser ? '80%' : '100%')};
    padding: 8px 14px;
    line-height: 26px;
    font-size: 12px;
    border-radius: 16px;
  }
`;

const SearchButton = styled.button`
  position: absolute;
  right: 20px;
  bottom: 8px;
  background: rgb(8, 129, 255);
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
  z-index: 102;
  &:hover {
    background: rgb(20, 38, 69);
  }
  @media (max-width: 768px) {
    right: 18px;
    bottom: 7px;
    width: 38px;
    height: 38px;
    font-size: 17px;
  }
  @media (max-width: 480px) {
    right: 16px;
    bottom: 6px;
    width: 36px;
    height: 36px;
    font-size: 16px;
  }
`;

const Footer = styled.footer`
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #9A9A9A;
  margin-top: 32px;
  @media (max-width: 768px) {
    margin-top: 24px;
    font-size: 11px;
  }
  @media (max-width: 480px) {
    margin-top: 20px;
    font-size: 10px;
  }
`;

const TopRightFooter = styled.div`
  font-size: 14px;
  color: #9A9A9A;
  a {
    color: rgb(8, 129, 255);
    text-decoration: none;
    font-weight: 600;
  }
  @media (max-width: 768px) {
    font-size: 13px;
  }
  @media (max-width: 480px) {
    font-size: 11px;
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
  z-index: 100;
  box-sizing: border-box;
  overflow-x: hidden;
  @media (max-width: 768px) {
    font-size: 11px;
    padding: 10px 0;
  }
  @media (max-width: 480px) {
    font-size: 10px;
    padding: 8px 0;
  }
`;

const SuggestionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin: 16px 0 0 0;
  @media (max-width: 768px) {
    gap: 8px;
    margin: 12px 0 0 0;
  }
  @media (max-width: 480px) {
    gap: 6px;
    margin: 10px 0 0 0;
  }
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
    background: rgb(8, 129, 255);
    color: #fff;
  }
  @media (max-width: 768px) {
    padding: 6px 16px;
    font-size: 13px;
  }
  @media (max-width: 480px) {
    padding: 5px 14px;
    font-size: 12px;
  }
`;

const ResponseRow = styled.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  @media (max-width: 768px) {
    margin-top: 8px;
  }
  @media (max-width: 480px) {
    margin-top: 12px;
  }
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
  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 12px;
  }
  @media (max-width: 480px) {
    padding: 8px 14px;
    font-size: 11px;
    border-radius: 16px;
  }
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

const CopyIcon = styled.span`
  display: inline-flex;
  align-items: center;
  margin-left: 10px;
  color: #888;
  cursor: pointer;
  font-size: 1.1em;
  transition: color 0.2s;
  &:hover {
    color: rgb(8, 129, 255);
  }
`;

const CopyTooltip = styled.span`
  margin-left: 8px;
  color: #1A1A1A;
  font-size: 12px;
  background: #f5f5f5;
  border-radius: 6px;
  padding: 2px 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  @media (max-width: 480px) {
    font-size: 11px;
    padding: 1px 6px;
  }
`;

const CharacterCounter = styled.div`
  width: 100%;
  text-align: left;
  font-size: 12px;
  color: ${props => props.length >= 1000 ? 'red' : '#888'};
  margin-top: 2px;
  margin-bottom: -12px;
  padding-right: 8px;
  @media (max-width: 768px) {
    font-size: 11px;
    margin-bottom: -10px;
  }
  @media (max-width: 480px) {
    font-size: 10px;
    margin-bottom: -8px;
  }
`;

const CopyRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 6px;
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
          { text: formatTextToHtml(responseText), isUser: false, timestamp: new Date().toISOString() }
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
    const originalOverflowX = document.body.style.overflowX;
    document.body.style.overflow = 'hidden';
    document.body.style.overflowX = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.overflowX = originalOverflowX;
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
                      <ResponseWithCopy
                        text={msg.text}
                        isTypewriter={isLast}
                        animate={isLast}
                        timestamp={msg.timestamp}
                      />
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
              <CharacterCounter length={inputValue.length}>
                {inputValue.length}/1000
              </CharacterCounter>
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
          Powered by <a href="https://qompany.ai" target="_blank" rel="noopener noreferrer" style={{ color: 'rgb(8, 129, 255)', textDecoration: 'none' }}>Qompany.</a>  T&C applies.
        </Footer>
      )}
      {!showSuggestions && (
        <InfoFooter>
          <b style={{color: 'rgb(8, 129, 255)'}}>{companyName}</b> knowledge. Mistakes might happen in our response.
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

// ResponseWithCopy component for response bubble with copy icon and feedback
function ResponseWithCopy({ text, isTypewriter, animate, timestamp }) {
  const [copied, setCopied] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  // Remove HTML tags for plain text copy
  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }
  const handleCopy = () => {
    const plainText = stripHtml(text);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(plainText)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        })
        .catch(() => {
          fallbackCopy(plainText);
        });
    } else {
      fallbackCopy(plainText);
    }
  };

  function fallbackCopy(plainText) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = plainText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (err) {
      alert('Copy not supported in this browser.');
    }
  }
  return (
    <>
      {isTypewriter ? (
        <TypewriterText text={text} animate={animate} rich />
      ) : (
        <span dangerouslySetInnerHTML={{ __html: text }} />
      )}
      <CopyRow>
        <CopyIcon title="Copy response" onClick={handleCopy}><FaRegCopy /></CopyIcon>
        {copied && <CopyTooltip>Copied!</CopyTooltip>}
      </CopyRow>
    </>
  );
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