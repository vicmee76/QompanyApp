import authService from './AuthService';

class ChatService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_QOMPANY_API_BASE_URL;
    this.createChatPath = process.env.REACT_APP_QOMPANY_API_CREATE_CHAT_PATH;
    this.countChatsByCompanyIdPath = process.env.REACT_APP_QOMPANY_API_COUNT_CHATS_BY_COMPANY_ID_PATH;
    this.getCompanyChatsPath = process.env.REACT_APP_QOMPANY_API_GET_COMPANY_CHATS_PATH;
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

  /**
   * Count chats for a company by companyId
   * @param {string} companyId
   * @returns {Promise<{ok: boolean, data: any, message: string}>}
   */
  async countChatsByCompanyId(companyId) {
    const url = `${this.baseUrl}${this.countChatsByCompanyIdPath}/${companyId}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    const token = await authService.getValidAccessToken();
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      const data = await response.json();
      if (data) {
        return {
          ok: data.success === true,
          data: data.data,
          message: data.message || '',
        };
      } else {
        return {
          ok: false,
          data: null,
          message: 'Invalid response format',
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



  
  /**
   * Get all chats for a company by companyId, with pagination (page/limit)
   * @param {string} companyId
   * @param {Object} options - { page, limit }
   * @returns {Promise<{ok: boolean, data: any, message: string}>}
   */
  async getCompanyChats(companyId, options = {}) {
    const { page = 1, limit = 20, dateFilter, startDate, endDate } = options;
    let url = `${this.baseUrl}${this.getCompanyChatsPath}/${companyId}?page=${page}&limit=${limit}`;
    if (dateFilter) {
      url += `&dateFilter=${encodeURIComponent(dateFilter)}`;
      if (dateFilter === 'custom') {
        if (startDate) url += `&startDate=${encodeURIComponent(startDate)}`;
        if (endDate) url += `&endDate=${encodeURIComponent(endDate)}`;
      }
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    const token = await authService.getValidAccessToken();
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
        signal: controller.signal
      });
      clearTimeout(timeout);
      const data = await response.json();
      if (data) {
        return {
          ok: data.success === true,
          data: data.data,
          message: data.message || '',
        };
      } else {
        return {
          ok: false,
          data: null,
          message: 'Invalid response format',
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