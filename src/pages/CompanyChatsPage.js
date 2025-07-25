import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import chatService from '../api/ChatService';

const CompanyChatsPage = () => {
  const { companyId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const fetchChats = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await chatService.getCompanyChats(companyId);
        if (res.ok) {
          setChats(res.data || []);
        } else {
          setError(res.message || 'Failed to fetch chats.');
        }
      } catch (err) {
        setError('Network error.');
      } finally {
        setLoading(false);
      }
    };
    if (companyId) fetchChats();
  }, [companyId]);

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 24 }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Company Chats</h2>
      {loading && <div>Loading chats...</div>}
      {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
      {!loading && !error && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {chats.length === 0 ? (
            <li>No chats found for this company.</li>
          ) : (
            chats.map((chat, idx) => (
              <li key={chat._id || idx} style={{ background: '#f3f4f6', borderRadius: 8, marginBottom: 14, padding: 16 }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>User: {chat.userId || 'N/A'}</div>
                <div style={{ color: '#374151', marginBottom: 4 }}>Message: {chat.chatMessage}</div>
                <div style={{ fontSize: 13, color: '#6b7280' }}>Time: {chat.createdAt ? new Date(chat.createdAt).toLocaleString() : 'N/A'}</div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};

export default CompanyChatsPage; 