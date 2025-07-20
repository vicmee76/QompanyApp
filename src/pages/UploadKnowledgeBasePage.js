import React, { useState } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Snackbar from '../components/ui/Snackbar';
import companyService from '../api/CompanyService';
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

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
`;

const FormCard = styled.div`
  max-width: 500px;
  width: 100%;
  padding: 32px;
`;

const FormTitle = styled.h1`
  font-size: 18px;
  font-weight: 700;
  color: rgb(20 38 69);
  margin-bottom: 8px;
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
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #111;
`;

const Input = styled.input`
  height: 48px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111;
  transition: border-color 0.3s ease;
  &::placeholder { color: #9ca3af; }
  &:focus { outline: none; border-color: rgb(8, 129, 255); }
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
  &:hover { background-color: rgb(20, 38, 69); }
  &:disabled { background-color: #9ca3af; cursor: not-allowed; }
`;

const FileInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const HiddenInput = styled.input`
  opacity: 0;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
`;

const FileButton = styled.label`
  display: inline-block;
  padding: 12px 24px;
  background: rgb(8, 129, 255);
  color: #fff;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
  &:hover { background: rgb(20, 38, 69); }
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
  &:hover {
    border-color: #FF5722;
    color: #FF5722;
  }
`;

const UploadedFileItem = styled.div`
  margin-top: 16px;
  border: 1px solid #EFEFEF;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #FAFAFA;
`;

const FileInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const FileName = styled.span`
  color: #333;
  font-size: 15px;
  font-family: 'Inter', sans-serif;
`;

const FileMeta = styled.span`
  color: #888;
  font-size: 13px;
  margin-left: 8px;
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
  &:hover {
    color: #FF5722;
  }
`;

const RemoveTextButton = styled.button`
  margin-top: 12px;
  color: #555;
  font-size: 14px;
  text-align: center;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Inter', sans-serif;
  &:hover {
    color: #FF5722;
  }
`;

const UploadKnowledgeBasePage = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type !== 'application/pdf') {
      setError('Only PDF files are allowed.');
      setFile(null);
    } else if (selected && selected.size > 7 * 1024 * 1024) {
      setError('File size must be less than 7 MB.');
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
        setTimeout(() => navigate('/dashboard'), 2000);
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
    <Container>
      <Header />
      <MainContent>
        <FormCard as={FileUploadCard}>
          <FormTitle>Upload Company Knowledge Base</FormTitle>
          <FormSubtitle as="div">
            <ul>
              <li>Upload your company’s knowledge base documents (PDF, DOC, or DOCX).</li>
              <li>This helps our system understand your business and provide smarter answers.</li>
              <li>The more relevant information you provide, the more value you’ll get from our platform.</li>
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
              <div style={{ color: '#bbb', fontSize: 13, marginTop: 4 }}>Max file size: 7 MB</div>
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
                    <AttachmentIcon style={{ color: '#FF5722', fontSize: 20 }} />
                    <FileName>{file.name}</FileName>
                    <FileMeta>{file.type.replace('application/', '.')}</FileMeta>
                    <FileMeta>{(file.size / 1024 / 1024).toFixed(2)} MB</FileMeta>
                  </FileInfo>
                  <RemoveButton type="button" onClick={() => setFile(null)} title="Remove file">
                    <TrashIcon style={{ fontSize: 18 }} />
                  </RemoveButton>
                </UploadedFileItem>
              </>
            )}
            <PrimaryButton type="submit" disabled={loading || !file} style={{ marginTop: 24 }}>
              {loading ? 'Uploading...' : 'Upload'}
            </PrimaryButton>
          </Form>
        </FormCard>
      </MainContent>
      <Footer />
    </Container>
  );
};

export default UploadKnowledgeBasePage; 