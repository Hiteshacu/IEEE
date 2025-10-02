export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
  studentId: string;
  department: string;
  year: number;
  phone: string;
  profileImage?: string;
  societies: string[];
  position?: string;
  bio?: string;
  achievements: Achievement[];
  isActive: boolean;
  lastLogin: Date;
  createdAt: Date;
}

export interface Achievement {
  title: string;
  description: string;
  date: Date;
  certificate?: string;
}

export interface Event {
  _id: string;
  title: string;
  description: string;
  date: Date;
  venue: string;
  society: string;
  eventType: 'workshop' | 'seminar' | 'competition' | 'meeting' | 'conference' | 'social';
  photos: EventPhoto[];
  organizers: User[];
  participants: EventParticipant[];
  maxParticipants?: number;
  registrationDeadline?: Date;
  isRegistrationOpen: boolean;
  requirements?: string;
  agenda: AgendaItem[];
  resources: EventResource[];
  certificates: EventCertificate[];
  feedback: EventFeedback[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdBy: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface EventPhoto {
  url: string;
  caption?: string;
  uploadedBy: string;
}

export interface EventParticipant {
  user: User;
  registrationDate: Date;
  attended: boolean;
}

export interface AgendaItem {
  time: string;
  activity: string;
  speaker?: string;
}

export interface EventResource {
  name: string;
  url: string;
  type: 'pdf' | 'link' | 'video' | 'other';
}

export interface EventCertificate {
  participant: string;
  certificateUrl: string;
  issuedDate: Date;
}

export interface EventFeedback {
  user: User;
  rating: number;
  comment: string;
  date: Date;
}

export interface Publication {
  _id: string;
  title: string;
  authors: PublicationAuthor[];
  abstract: string;
  journal: string;
  volume?: string;
  issue?: string;
  pages?: string;
  publishedDate: Date;
  doi?: string;
  ieeeXploreUrl?: string;
  pdfUrl?: string;
  keywords: string[];
  category: 'journal' | 'conference' | 'magazine' | 'book' | 'thesis';
  society: string;
  citations: number;
  downloads: number;
  tags: string[];
  isOpenAccess: boolean;
  uploadedBy: User;
  approvedBy?: User;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

export interface PublicationAuthor {
  name: string;
  affiliation?: string;
  isIEEEMember: boolean;
}

export interface Society {
  _id: string;
  name: string;
  description: string;
  mission: string;
  vision: string;
  logo?: string;
  bannerImage?: string;
  chairperson?: User;
  viceChairperson?: User;
  secretary?: User;
  treasurer?: User;
  members: SocietyMember[];
  events: string[];
  publications: string[];
  achievements: SocietyAchievement[];
  gallery: GalleryImage[];
  socialLinks: SocialLinks;
  contactInfo: ContactInfo;
  resources: SocietyResource[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SocietyMember {
  user: User;
  position: string;
  joinedDate: Date;
}

export interface SocietyAchievement {
  title: string;
  description: string;
  date: Date;
  image?: string;
  category: 'award' | 'recognition' | 'milestone' | 'project';
}

export interface GalleryImage {
  image: string;
  caption?: string;
  event?: string;
  uploadedBy: string;
  uploadedDate: Date;
}

export interface SocialLinks {
  website?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
  github?: string;
}

export interface ContactInfo {
  email?: string;
  phone?: string;
  office?: string;
}

export interface SocietyResource {
  title: string;
  description: string;
  url: string;
  type: 'tutorial' | 'documentation' | 'tool' | 'dataset' | 'other';
  uploadedBy: string;
}

export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'event' | 'publication' | 'achievement' | 'announcement' | 'reminder' | 'system';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetAudience: 'all' | 'members' | 'admins' | 'society' | 'custom';
  society?: string;
  relatedEvent?: string;
  relatedPublication?: string;
  actionUrl?: string;
  actionText?: string;
  image?: string;
  scheduledFor: Date;
  expiresAt?: Date;
  isActive: boolean;
  createdBy: User;
  sentAt?: Date;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  loading: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  studentId: string;
  department: string;
  year: number;
  phone: string;
  societies?: string[];
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalPages: number;
  currentPage: number;
  total: number;
}

export interface EventFilters {
  society?: string;
  eventType?: string;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface PublicationFilters {
  category?: string;
  society?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface UserFilters {
  role?: string;
  department?: string;
  year?: number;
  society?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface DashboardStats {
  totalUsers: number;
  totalEvents: number;
  totalPublications: number;
  totalSocieties: number;
  upcomingEvents: Event[];
  recentPublications: Publication[];
  notifications: Notification[];
}
