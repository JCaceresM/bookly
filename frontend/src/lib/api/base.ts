
class BaseClient {
  url: string = `${process.env.NEXT_PUBLIC_API_URL}/api/`;

  constructor(private token: string) {}

  async fetch(urlPath: string, options: RequestInit = {}) {
    try {
      const response = await fetch(`${this.url}${urlPath}`, {
        ...options,
        credentials: 'include',
        headers: {
          ...options.headers,
          Authorization: `Bearer ${this.token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("UNAUTHORIZED");
        }
        throw new Error(`HTTP status code: ${response.status}`);
      }

      return response;
    } catch {
      throw new Error("Unable to connect to the server.");
    }
  }
 
  async getCurrentUser() {
    try {
      const response = await this.fetch("users/me");
      return response.json();
    } catch {
      throw new Error("Unable to get current user.");
    }
  }

}

export default BaseClient;
