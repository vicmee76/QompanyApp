import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import Snackbar from '../components/ui/Snackbar';
import companyService from '../api/CompanyService';
import authService from '../api/AuthService';
import UserSubscriptionService from '../api/UserSubscriptionService';
import UserPageLayout from '../components/layout/UserPageLayout';
import { checkAuthAndRedirect } from '../utils/authUtils';
// Remove SVG imports and define inline icon components
const PlusCircleIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" width={props.size || 24} height={props.size || 24} {...props}>
    <circle cx="12" cy="12" r="10" stroke={props.color || '#999'} strokeWidth="2" fill="none" />
    <path d="M12 8v8M8 12h8" stroke={props.color || '#999'} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const AttachmentIcon = (props) => (
  <svg viewBox="0 0 20 20" fill="none" width={props.size || 20} height={props.size || 20} {...props}>
    <path d="M7 13.5V7.75A2.75 2.75 0 0 1 9.75 5h0A2.75 2.75 0 0 1 12.5 7.75v6.5A4.75 4.75 0 0 1 7.75 19h0A4.75 4.75 0 0 1 3 14.25v-7.5A6.75 6.75 0 0 1 9.75 0h0A6.75 6.75 0 0 1 16.5 6.75V15" stroke={props.color || '#FF5722'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrashIcon = (props) => (
  <svg viewBox="0 0 20 20" fill="none" width={props.size || 18} height={props.size || 18} {...props}>
    <rect x="5" y="7" width="10" height="8" rx="2" stroke={props.color || '#888'} strokeWidth="1.5" />
    <path d="M3 7h14M8 10v3M12 10v3M7 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" stroke={props.color || '#888'} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ContentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  max-width: 600px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 8px;
    margin-bottom: 16px;
    max-width: 100%;
  }
  
  @media (max-width: 480px) {
    padding: 16px;
    margin-bottom: 12px;
    border-radius: 6px;
  }
  
  @media (max-width: 320px) {
    padding: 12px;
    margin-bottom: 8px;
  }
`;

const FormTitle = styled.h1`
  font-size: 18px;
  font-weight: 700;
  color: rgb(20 38 69);
  margin-bottom: 8px;
  
  @media (max-width: 768px) {
    font-size: 16px;
  }
  
  @media (max-width: 480px) {
    font-size: 15px;
  }
`;

const FormSubtitle = styled.p`
  font-size: 13px;
  color: #6B7280;
  margin-bottom: 18px;
  line-height: 1.6;
  padding-left: 18px;
  
  ul {
    margin: 0;
    padding-left: 18px;
  }
  
  li {
    margin-bottom: 6px;
  }
  
  @media (max-width: 768px) {
    font-size: 12px;
    padding-left: 12px;
    margin-bottom: 16px;
    
    ul {
      padding-left: 12px;
    }
  }
  
  @media (max-width: 480px) {
    font-size: 11px;
    padding-left: 8px;
    margin-bottom: 12px;
    
    ul {
      padding-left: 8px;
    }
    
    li {
      margin-bottom: 4px;
    }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  @media (max-width: 768px) {
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`;


const PrimaryButton = styled.button`
  height: 48px;
  border-radius: 8px;
  background-color: rgb(8, 129, 255);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  min-height: 44px; /* Ensure touch-friendly minimum size */
  width: 100%;
  
  &:hover { 
    background-color: rgb(20, 38, 69); 
  }
  
  &:disabled { 
    background-color: #9ca3af; 
    cursor: not-allowed; 
  }
  
  @media (max-width: 768px) {
    height: 44px;
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    height: 40px;
    font-size: 12px;
  }
  
  @media (max-width: 320px) {
    height: 38px;
    font-size: 11px;
  }
`;


const FileUploadCard = styled.div`
  padding: 24px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #E0E0E0;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  max-width: 700px;
  width: 100%;
  font-family: 'Inter', sans-serif;
  
  @media (max-width: 768px) {
    padding: 16px;
    border-radius: 8px;
  }
  
  @media (max-width: 480px) {
    padding: 12px;
  }
`;

const Dropzone = styled.div`
  height: 150px;
  border: 2px dashed #D0D0D0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #888888;
  font-size: 14px;
  cursor: pointer;
  background: #fff;
  transition: border-color 0.2s;
  padding: 16px;
  width: 100%;
  box-sizing: border-box;
  
  &:hover {
    border-color: #FF5722;
    color: #FF5722;
  }
  
  @media (max-width: 768px) {
    height: 120px;
    font-size: 13px;
    padding: 12px;
    min-height: 120px;
  }
  
  @media (max-width: 480px) {
    height: 100px;
    font-size: 12px;
    padding: 8px;
    min-height: 100px;
    
    /* Make text more readable on small screens */
    > div:first-child {
      font-weight: 500;
    }
  }
  
  @media (max-width: 320px) {
    height: 90px;
    font-size: 11px;
    padding: 6px;
    min-height: 90px;
    
    > div {
      line-height: 1.3;
    }
  }
`;

const UploadedFileItem = styled.div`
  margin-top: 16px;
  border: 1px solid #EFEFEF;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  background: #FAFAFA;
  
  @media (max-width: 768px) {
    margin-top: 12px;
    padding: 12px;
    align-items: flex-start;
    gap: 12px;
  }
  
  @media (max-width: 480px) {
    margin-top: 8px;
    padding: 10px;
    gap: 8px;
  }
`;

const FileInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 8px;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
  }
  
  @media (max-width: 480px) {
    gap: 6px;
  }
`;

const FileNameRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  @media (max-width: 768px) {
    gap: 8px;
  }
  
  @media (max-width: 480px) {
    gap: 6px;
  }
`;

const FileMetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding-left: 28px; /* Align with icon + gap */
  }
  
  @media (max-width: 480px) {
    padding-left: 26px; /* Adjust for smaller icon */
    gap: 6px;
  }
`;

const FileName = styled.span`
  color: #333;
  font-size: 15px;
  font-family: 'Inter', sans-serif;
  word-break: break-word;
  
  @media (max-width: 768px) {
    font-size: 14px;
  }
  
  @media (max-width: 480px) {
    font-size: 13px;
  }
`;

const FileMeta = styled.span`
  color: #888;
  font-size: 13px;
  
  @media (max-width: 768px) {
    font-size: 12px;
  }
  
  @media (max-width: 480px) {
    font-size: 11px;
  }
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #888;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 12px;
  min-height: 44px; /* Touch-friendly */
  padding: 8px;
  border-radius: 4px;
  
  &:hover {
    color: #FF5722;
    background-color: rgba(255, 87, 34, 0.1);
  }
  
  @media (max-width: 768px) {
    margin-left: 8px;
    align-self: flex-end;
    min-height: 40px;
    padding: 6px;
  }
  
  @media (max-width: 480px) {
    margin-left: 0;
    align-self: flex-start;
    min-height: 36px;
    padding: 4px;
    font-size: 14px;
  }
`;

// Custom wide container for Upload Knowledge Base page
const UploadKBContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    max-width: 100%;
  }
  
  @media (max-width: 640px) {
    padding: 0 16px;
  }
  
  @media (max-width: 480px) {
    padding: 0 12px;
  }
  
  @media (max-width: 320px) {
    padding: 0 8px;
  }
`;

// Custom Upload KB Layout that bypasses Container width constraint
const UploadKBLayout = styled.div`
  padding-top: 80px;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;
  margin-left: ${props => props.isAdmin ? '130px' : '0'};
  transition: margin-left 0.3s ease;
  overflow-x: hidden; /* Prevent horizontal scroll */
  
  @media (max-width: 1024px) {
    margin-left: 0;
    padding-top: 70px;
  }
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding-top: 60px;
  }
  
  @media (max-width: 480px) {
    padding-top: 50px;
  }
  
  @media (max-width: 320px) {
    padding-top: 40px;
  }
`;


const UploadKnowledgeBasePage = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [userSubscription, setUserSubscription] = useState(null);
  const [loadingSubscription, setLoadingSubscription] = useState(true);
  const [maxFileSizeMB, setMaxFileSizeMB] = useState(7); // Default fallback

  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect('/login', true);
  }, []);

  // Fetch user subscription to get max document size
  useEffect(() => {
    const fetchUserSubscription = async () => {
      const user = authService.getUser();
      if (!user?.userId) {
        setLoadingSubscription(false);
        return;
      }

      try {
        const userSubscriptionService = new UserSubscriptionService();
        const response = await userSubscriptionService.getActiveUserSubscription(user.userId);

        if (response.ok && response.data.data) {
          const subscription = response.data.data;
          setUserSubscription(subscription);
          
          // Get max document size from subscription plan
          const maxDocSize = subscription.subscriptionPlanId?.maxDocSize || 7;
          setMaxFileSizeMB(maxDocSize);
        }
      } catch (err) {
        console.error('Error fetching user subscription:', err);
        // Keep default 7MB if there's an error
      } finally {
        setLoadingSubscription(false);
      }
    };

    fetchUserSubscription();
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type !== 'application/pdf') {
      setError('Only PDF files are allowed.');
      setFile(null);
    } else if (selected && selected.size > maxFileSizeMB * 1024 * 1024) {
      setError(`File size must be less than ${maxFileSizeMB} MB.`);
      setFile(null);
    } else {
      setError('');
      setFile(selected);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }
    setLoading(true);
    try {
      const response = await companyService.uploadKnowledgeBase(companyId, file);
      if (response.ok) {
        setSuccess(true);
        setTimeout(() => navigate('/dashboard'));
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to upload document.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <UploadKBLayout isAdmin={authService.getUserRole() === 'admin'}>
      <UploadKBContainer>
        <ContentCard>
          <FormTitle>Upload Company Knowledge Base</FormTitle>
            <FormSubtitle as="div">
              <ul>
                <li>Upload your company's knowledge base documents (PDF, DOC, or DOCX).</li>
                <li>This helps our system understand your business and provide smarter answers.</li>
                <li>The more relevant information you provide, the more value you'll get from our platform.</li>
              </ul>
            </FormSubtitle>
            <br></br>
            <Snackbar
              isVisible={!!error}
              message={error}
              type="error"
              onClose={() => setError('')}
            />
            <Snackbar
              isVisible={!!success}
              message="Document uploaded successfully! Redirecting..."
              type="success"
              onClose={() => setSuccess(false)}
            />
            <Form onSubmit={handleSubmit} style={{ gap: 0 }}>
              <Dropzone
                onClick={() => !loading && document.getElementById('file-upload-input').click()}
                onDrop={e => {
                  e.preventDefault();
                  if (loading) return;
                  const dropped = e.dataTransfer.files[0];
                  if (dropped) handleFileChange({ target: { files: [dropped] } });
                }}
                onDragOver={e => e.preventDefault()}
                style={{ marginBottom: file ? 0 : 24 }}
              >
                <PlusCircleIcon style={{ fontSize: 24, color: '#999', marginBottom: 8 }} />
                <div>Drag & drop or click to choose files</div>
                <div style={{ color: '#bbb', fontSize: 13, marginTop: 4 }}>
                  {loadingSubscription ? 'Loading...' : `Max file size: ${maxFileSizeMB} MB`}
                </div>
                <input
                  id="file-upload-input"
                  type="file"
                  accept=".pdf,application/pdf"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                  disabled={loading}
                />
              </Dropzone>
              {file && (
                <>
                  <UploadedFileItem>
                    <FileInfo>
                      <FileNameRow>
                        <AttachmentIcon style={{ color: '#FF5722', fontSize: 20 }} />
                        <FileName>{file.name}</FileName>
                      </FileNameRow>
                      <FileMetaRow>
                        <FileMeta>{file.type.replace('application/', '.')}</FileMeta>
                        <FileMeta>{(file.size / 1024 / 1024).toFixed(2)} MB</FileMeta>
                      </FileMetaRow>
                    </FileInfo>
                    <RemoveButton type="button" onClick={() => setFile(null)} title="Remove file">
                      <TrashIcon style={{ fontSize: 18 }} />
                    </RemoveButton>
                  </UploadedFileItem>
                </>
              )}
              <PrimaryButton 
                type="submit" 
                disabled={loading || !file} 
                style={{ marginTop: 24 }}
              >
                {loading ? 'Uploading...' : 'Upload'}
              </PrimaryButton>
            </Form>
          </ContentCard>
      </UploadKBContainer>
    </UploadKBLayout>
  );
};

export default UploadKnowledgeBasePage; 