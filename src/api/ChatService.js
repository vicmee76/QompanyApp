import authService from './AuthService';

class ChatService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_QOMPANY_API_BASE_URL;
    this.createChatPath = process.env.REACT_APP_QOMPANY_API_CREATE_CHAT_PATH;
  }

  /**
   * Create a chat message
   * @param {Object} params - { companyId, sessionId, chatMessage }
   * @returns {Promise<{ok: boolean, data: any, message: string}>}
   */
  async createChat({ companyId, sessionId, chatMessage }) {
    const url = `${this.baseUrl}${this.createChatPath}`;
    const payload = { companyId, sessionId, chatMessage };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 60000);
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      const data = await response.json();
      console.log(data);
      if (data) {
        return {
            ok: data.success === true,
            data: {
              message: data.message,
              code: data.code,
              data: data.data
            }
        };
      } else {
        return {
            ok: false,
            data: {
              message: 'Invalid response format',
              code: 500,
              data: null
            }
        };
      }
    } catch (error) {
      clearTimeout(timeout);
      return {
        ok: false,
        data: null,
        message: error.message || 'Network or server error',
      };
    }
  }
}

const chatService = new ChatService();
export default chatService; 