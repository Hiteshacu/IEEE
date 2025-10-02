import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  User, 
  Event, 
  Publication, 
  Society, 
  Notification, 
  LoginData, 
  RegisterData,
  EventFilters,
  PublicationFilters,
  UserFilters,
  PaginatedResponse,
  DashboardStats
} from '../types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
      timeout: 10000,
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication
  async login(data: LoginData): Promise<{ user: User; token: string }> {
    const response = await this.api.post('/auth/login', data);
    return response.data;
  }

  async register(data: RegisterData): Promise<{ user: User; token: string }> {
    const response = await this.api.post('/auth/register', data);
    return response.data;
  }

  async getCurrentUser(): Promise<{ user: User }> {
    const response = await this.api.get('/auth/me');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<{ user: User }> {
    const response = await this.api.put('/auth/profile', data);
    return response.data;
  }

  async updateFCMToken(fcmToken: string): Promise<void> {
    await this.api.put('/auth/fcm-token', { fcmToken });
  }

  // Events
  async getEvents(filters: EventFilters = {}): Promise<PaginatedResponse<Event>> {
    const response = await this.api.get('/events', { params: filters });
    return response.data;
  }

  async getEvent(id: string): Promise<Event> {
    const response = await this.api.get(`/events/${id}`);
    return response.data;
  }

  async createEvent(data: Partial<Event>): Promise<Event> {
    const response = await this.api.post('/events', data);
    return response.data.event;
  }

  async updateEvent(id: string, data: Partial<Event>): Promise<Event> {
    const response = await this.api.put(`/events/${id}`, data);
    return response.data.event;
  }

  async deleteEvent(id: string): Promise<void> {
    await this.api.delete(`/events/${id}`);
  }

  async registerForEvent(id: string): Promise<void> {
    await this.api.post(`/events/${id}/register`);
  }

  async unregisterFromEvent(id: string): Promise<void> {
    await this.api.delete(`/events/${id}/register`);
  }

  async addEventPhotos(id: string, photos: { url: string; caption?: string }[]): Promise<void> {
    await this.api.post(`/events/${id}/photos`, { photos });
  }

  async addEventFeedback(id: string, rating: number, comment: string): Promise<void> {
    await this.api.post(`/events/${id}/feedback`, { rating, comment });
  }

  // Publications
  async getPublications(filters: PublicationFilters = {}): Promise<PaginatedResponse<Publication>> {
    const response = await this.api.get('/publications', { params: filters });
    return response.data;
  }

  async getPublication(id: string): Promise<Publication> {
    const response = await this.api.get(`/publications/${id}`);
    return response.data;
  }

  async createPublication(data: Partial<Publication>): Promise<Publication> {
    const response = await this.api.post('/publications', data);
    return response.data.publication;
  }

  async updatePublication(id: string, data: Partial<Publication>): Promise<Publication> {
    const response = await this.api.put(`/publications/${id}`, data);
    return response.data.publication;
  }

  async deletePublication(id: string): Promise<void> {
    await this.api.delete(`/publications/${id}`);
  }

  async approvePublication(id: string): Promise<void> {
    await this.api.put(`/publications/${id}/approve`);
  }

  async rejectPublication(id: string): Promise<void> {
    await this.api.put(`/publications/${id}/reject`);
  }

  async getPendingPublications(): Promise<Publication[]> {
    const response = await this.api.get('/publications/admin/pending');
    return response.data;
  }

  // Societies
  async getSocieties(): Promise<Society[]> {
    const response = await this.api.get('/societies');
    return response.data;
  }

  async getSociety(name: string): Promise<Society & { recentEvents: Event[]; recentPublications: Publication[] }> {
    const response = await this.api.get(`/societies/${encodeURIComponent(name)}`);
    return response.data;
  }

  async createSociety(data: Partial<Society>): Promise<Society> {
    const response = await this.api.post('/societies', data);
    return response.data.society;
  }

  async updateSociety(name: string, data: Partial<Society>): Promise<Society> {
    const response = await this.api.put(`/societies/${encodeURIComponent(name)}`, data);
    return response.data.society;
  }

  async addSocietyMember(name: string, userId: string, position: string): Promise<void> {
    await this.api.post(`/societies/${encodeURIComponent(name)}/members`, { userId, position });
  }

  async removeSocietyMember(name: string, userId: string): Promise<void> {
    await this.api.delete(`/societies/${encodeURIComponent(name)}/members/${userId}`);
  }

  async updateSocietyOfficers(name: string, officers: {
    chairperson?: string;
    viceChairperson?: string;
    secretary?: string;
    treasurer?: string;
  }): Promise<void> {
    await this.api.put(`/societies/${encodeURIComponent(name)}/officers`, officers);
  }

  async addSocietyAchievement(name: string, achievement: {
    title: string;
    description: string;
    date: Date;
    image?: string;
    category: string;
  }): Promise<void> {
    await this.api.post(`/societies/${encodeURIComponent(name)}/achievements`, achievement);
  }

  async addSocietyGalleryImages(name: string, images: {
    image: string;
    caption?: string;
    event?: string;
  }[]): Promise<void> {
    await this.api.post(`/societies/${encodeURIComponent(name)}/gallery`, { images });
  }

  async addSocietyResource(name: string, resource: {
    title: string;
    description: string;
    url: string;
    type: string;
  }): Promise<void> {
    await this.api.post(`/societies/${encodeURIComponent(name)}/resources`, resource);
  }

  async getSocietyStats(name: string): Promise<any> {
    const response = await this.api.get(`/societies/${encodeURIComponent(name)}/stats`);
    return response.data;
  }

  // Notifications
  async getNotifications(page = 1, limit = 20, unreadOnly = false): Promise<PaginatedResponse<Notification> & { unreadCount: number }> {
    const response = await this.api.get('/notifications', {
      params: { page, limit, unreadOnly }
    });
    return response.data;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await this.api.put(`/notifications/${id}/read`);
  }

  async markAllNotificationsAsRead(): Promise<void> {
    await this.api.put('/notifications/read-all');
  }

  async createNotification(data: Partial<Notification>): Promise<Notification> {
    const response = await this.api.post('/notifications', data);
    return response.data.notification;
  }

  async getAdminNotifications(page = 1, limit = 20, type?: string, status?: string): Promise<PaginatedResponse<Notification>> {
    const response = await this.api.get('/notifications/admin', {
      params: { page, limit, type, status }
    });
    return response.data;
  }

  async updateNotification(id: string, data: Partial<Notification>): Promise<Notification> {
    const response = await this.api.put(`/notifications/${id}`, data);
    return response.data.notification;
  }

  async deleteNotification(id: string): Promise<void> {
    await this.api.delete(`/notifications/${id}`);
  }

  // Users
  async getUsers(filters: UserFilters = {}): Promise<PaginatedResponse<User>> {
    const response = await this.api.get('/users', { params: filters });
    return response.data;
  }

  async getUser(id: string): Promise<{ user: User; events: Event[]; publications: Publication[] }> {
    const response = await this.api.get(`/users/${id}`);
    return response.data;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    const response = await this.api.put(`/users/${id}`, data);
    return response.data.user;
  }

  async deleteUser(id: string): Promise<void> {
    await this.api.delete(`/users/${id}`);
  }

  async updateUserRole(id: string, role: 'admin' | 'member'): Promise<void> {
    await this.api.put(`/users/${id}/role`, { role });
  }

  async addUserAchievement(id: string, achievement: {
    title: string;
    description: string;
    date: Date;
    certificate?: string;
  }): Promise<void> {
    await this.api.put(`/users/${id}/achievements`, achievement);
  }

  async getUserStats(): Promise<any> {
    const response = await this.api.get('/users/admin/stats');
    return response.data;
  }

  async getTeamMembers(): Promise<User[]> {
    const response = await this.api.get('/users/public/team');
    return response.data;
  }

  async getLeaderboard(): Promise<User[]> {
    const response = await this.api.get('/users/public/leaderboard');
    return response.data;
  }

  // Dashboard
  async getDashboardStats(): Promise<DashboardStats> {
    const [events, publications, users, societies] = await Promise.all([
      this.getEvents({ limit: 5, status: 'upcoming' }),
      this.getPublications({ limit: 5, sortBy: 'createdAt', sortOrder: 'desc' }),
      this.getUserStats(),
      this.getSocieties()
    ]);

    return {
      totalUsers: users.total || 0,
      totalEvents: events.total || 0,
      totalPublications: publications.total || 0,
      totalSocieties: societies.length || 0,
      upcomingEvents: events.data || [],
      recentPublications: publications.data || [],
      notifications: []
    };
  }
}

export const apiService = new ApiService();
export default apiService;
