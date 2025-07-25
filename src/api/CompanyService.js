import authService from './AuthService';

class CompanyService {


  constructor() {
    this.baseUrl = process.env.REACT_APP_QOMPANY_API_BASE_URL;
    this.createCompanyPath = process.env.REACT_APP_QOMPANY_API_CREATE_COMPANY_PATH;
    this.getCompaniesByUserIdPath = process.env.REACT_APP_QOMPANY_API_GET_COMPANIES_BY_USER_ID_PATH;
    this.uploadKnowledgeBasePath = process.env.REACT_APP_QOMPANY_API_UPLOAD_DOC_PATH;
    this.getCompanyBySlugPath = process.env.REACT_APP_QOMPANY_API_GET_COMPANY_BY_SLUG_PATH;
    this.getCompanyByIdPath = process.env.REACT_APP_QOMPANY_API_GET_COMPANY_BY_ID_PATH;
  }


  async createCompany({ userId, companyName, country, state, streetAddress, registrationNumber, websiteUrl }) {
    const url = `${this.baseUrl}${this.createCompanyPath}`;
    const payload = { userId, companyName, country, state, streetAddress, registrationNumber, websiteUrl };

    const token = await authService.getValidAccessToken();

    console.log('Making API call to:', url);
    console.log('Payload:', { ...payload });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      const data = await response.json();
      if (data.result) {
        return {
          ok: data.result.success === true,
          data: {
            message: data.result.message,
            code: data.result.code,
            data: data.result.data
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
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      throw error;
    }
  }

  async uploadKnowledgeBase(companyId, file) {
    try {
      const token = await authService.getValidAccessToken();
      const formData = new FormData();
      formData.append('fileBinary', file);

      // Read file as base64
      const fileBase64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          // reader.result is a data URL: 'data:<type>;base64,<base64string>'
          resolve(reader.result);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      formData.append('fileBase64', fileBase64);

      const url = `${this.baseUrl}${this.uploadKnowledgeBasePath}/${companyId}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
        body: formData,
      });
      const data = await response.json();
      if (data.result) {
        return {
          ok: data.result.success === true,
          data: {
            message: data.result.message,
            code: data.result.code,
            data: data.result.data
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
      console.error('CompanyService.uploadKnowledgeBase error:', error);
      return {
        ok: false,
        data: {
          message: error.message || 'Network or server error',
          code: 500,
          data: null
        }
      };
    }
  }




  /*
  Get companies by user id
  
  */
  async getCompaniesByUserId(userId) {
    try {
      const token = await authService.getValidAccessToken();
      const url = `${this.baseUrl}${this.getCompaniesByUserIdPath}/${userId}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          ...(token ? { 'authorization': `Bearer ${token}` } : {})
        },
      });
      const data = await response.json();
      console.log('API Response:', data);
      if (data.result) {
        return {
          ok: data.result.success === true,
          data: {
            message: data.result.message,
            code: data.result.code,
            data: data.result.data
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
      console.error('CompanyService.getCompaniesByUserId error:', error);
      return {
        ok: false,
        data: {
          message: error.message || 'Network or server error',
          code: 500,
          data: null
        }
      };
    }
  }



  /*
  Get company by slug
  @param {string} slug - The slug of the company to get
  @returns {Promise<{ok: boolean, data: {message: string, code: number, data: any}}>}
  */
  async getCompanyBySlug(slug) {
    const url = `${this.baseUrl}${this.getCompanyBySlugPath}/${slug}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: { 'accept': 'application/json' },
        signal: controller.signal
      });
      clearTimeout(timeout);
      const data = await response.json();
      console.log('API Response:', data);
      if (data.result) {
        return {
          ok: data.result.success === true,
          data: {
            message: data.result.message,
            code: data.result.code,
            data: data.result.data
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
   * Get company by ID
   * @param {string} id - The company ID
   * @returns {Promise<{ok: boolean, data: any, message: string}>}
   */
  async getCompanyById(id) {
    const url = `${this.baseUrl}${this.getCompanyByIdPath}/${id}`;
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
      if (data.result) {
        return {
          ok: data.result.success === true,
          message: data.result.message,
          code: data.result.code,
          data: data.result.data
        };
      } else {
        return {
          ok: false,
          message: 'Invalid response format',
          code: 500,
          data: null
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

const companyService = new CompanyService();
export default companyService; 