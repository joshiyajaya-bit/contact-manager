export const DEFAULT_USER = {
  id: 'usr_demo_1',
  name: 'Alex Morgan',
  email: 'demo@contacthub.com',
  company: 'Apex Digital Solutions',
  title: 'Senior Product Lead',
  phone: '+1 (555) 234-5678',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  bio: 'Product strategist and tech enthusiast passionate about design system architectures.',
  joinedDate: '2026-01-15',
  theme: 'dark'
};

export const DEFAULT_CATEGORIES = [
  { id: 'cat_work', name: 'Work & Clients', color: '#3b82f6', icon: 'Briefcase', description: 'Colleagues, clients, and project partners' },
  { id: 'cat_family', name: 'Family', color: '#10b981', icon: 'Heart', description: 'Immediate & extended family members' },
  { id: 'cat_friends', name: 'Friends', color: '#f59e0b', icon: 'Users', description: 'Personal friends and acquaintances' },
  { id: 'cat_vip', name: 'VIP & Executive', color: '#8b5cf6', icon: 'Crown', description: 'Key decision makers and important stakeholders' },
  { id: 'cat_vendors', name: 'Suppliers & Vendors', color: '#ec4899', icon: 'Truck', description: 'Contractors, service providers, and vendors' },
];

export const DEFAULT_CONTACTS = [
  {
    id: 'cnt_1',
    firstName: 'Sarah',
    lastName: 'Jenkins',
    email: 'sarah.j@nexustech.io',
    phone: '+1 (555) 432-8910',
    workPhone: '+1 (555) 987-1234',
    company: 'Nexus Technologies',
    jobTitle: 'VP of Engineering',
    category: 'cat_work',
    isFavorite: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    address: '742 Evergreen Terrace, San Francisco, CA 94107',
    birthday: '1990-04-12',
    notes: 'Key lead for the Q3 API integration project. Prefers communication via email or Slack.',
    tags: ['Engineering', 'Q3 Project', 'Decision Maker'],
    socials: {
      linkedin: 'https://linkedin.com/in/sarahjenkins',
      twitter: 'https://twitter.com/sarahtech',
      github: 'https://github.com/sjenkins'
    },
    createdAt: '2026-02-10T14:22:00Z',
    updatedAt: '2026-07-20T09:15:00Z'
  },
  {
    id: 'cnt_2',
    firstName: 'Marcus',
    lastName: 'Vance',
    email: 'marcus.vance@quantumcorp.com',
    phone: '+1 (555) 876-5432',
    workPhone: '+1 (555) 345-6789',
    company: 'Quantum Corp',
    jobTitle: 'Head of Product Design',
    category: 'cat_vip',
    isFavorite: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    address: '100 Innovation Way, Austin, TX 78701',
    birthday: '1985-09-28',
    notes: 'Met at Design Summit 2026. Great contact for UI/UX consultancy.',
    tags: ['Design', 'UX Lead', 'Consultant'],
    socials: {
      linkedin: 'https://linkedin.com/in/marcusvance',
      twitter: 'https://twitter.com/marcusv_ux',
      github: ''
    },
    createdAt: '2026-03-01T10:00:00Z',
    updatedAt: '2026-07-22T16:45:00Z'
  },
  {
    id: 'cnt_3',
    firstName: 'Elena',
    lastName: 'Rostova',
    email: 'elena.r@horizonmedia.net',
    phone: '+1 (555) 210-9876',
    workPhone: '',
    company: 'Horizon Media',
    jobTitle: 'Creative Director',
    category: 'cat_work',
    isFavorite: false,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    address: '45 Broad Street, New York, NY 10004',
    birthday: '1992-11-15',
    notes: 'Handles brand design collateral and video promo assets.',
    tags: ['Branding', 'Media', 'Creative'],
    socials: {
      linkedin: 'https://linkedin.com/in/elenarostova',
      twitter: '',
      github: ''
    },
    createdAt: '2026-03-12T11:30:00Z',
    updatedAt: '2026-06-18T13:20:00Z'
  },
  {
    id: 'cnt_4',
    firstName: 'David',
    lastName: 'Chen',
    email: 'david.chen@gmail.com',
    phone: '+1 (555) 654-3210',
    workPhone: '+1 (555) 111-2233',
    company: 'Starlight Capital',
    jobTitle: 'Managing Partner',
    category: 'cat_vip',
    isFavorite: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    address: '500 Palo Alto Blvd, Palo Alto, CA 94301',
    birthday: '1982-06-04',
    notes: 'Angel investor interested in enterprise SaaS tech stack expansion.',
    tags: ['Investor', 'Finance', 'VIP'],
    socials: {
      linkedin: 'https://linkedin.com/in/davidchenvc',
      twitter: 'https://twitter.com/davidchenvc',
      github: ''
    },
    createdAt: '2026-01-20T08:45:00Z',
    updatedAt: '2026-07-24T11:00:00Z'
  },
  {
    id: 'cnt_5',
    firstName: 'Olivia',
    lastName: 'Taylor',
    email: 'olivia.taylor@family.me',
    phone: '+1 (555) 321-7654',
    workPhone: '',
    company: 'Bright Path Pediatric',
    jobTitle: 'Pediatric Specialist',
    category: 'cat_family',
    isFavorite: true,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    address: '128 Maple Avenue, Seattle, WA 98101',
    birthday: '1991-08-20',
    notes: 'Cousin. Always call for holiday planning and family gatherings.',
    tags: ['Family', 'Seattle'],
    socials: {
      linkedin: '',
      twitter: '',
      github: ''
    },
    createdAt: '2026-01-01T09:00:00Z',
    updatedAt: '2026-05-10T12:00:00Z'
  },
  {
    id: 'cnt_6',
    firstName: 'Robert',
    lastName: 'Kowalski',
    email: 'r.kowalski@apexlogistics.com',
    phone: '+1 (555) 789-0123',
    workPhone: '+1 (555) 444-5566',
    company: 'Apex Logistics',
    jobTitle: 'Operations Director',
    category: 'cat_vendors',
    isFavorite: false,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    address: '88 Harbor Commerce Way, Chicago, IL 60607',
    birthday: '1979-02-14',
    notes: 'Primary contact for hardware shipping and warehouse logistics.',
    tags: ['Logistics', 'Shipping', 'Vendor'],
    socials: {
      linkedin: 'https://linkedin.com/in/rkowalski',
      twitter: '',
      github: ''
    },
    createdAt: '2026-04-05T15:10:00Z',
    updatedAt: '2026-06-30T10:00:00Z'
  },
  {
    id: 'cnt_7',
    firstName: 'Chloe',
    lastName: 'Dubois',
    email: 'chloe.d@artisanbakery.com',
    phone: '+1 (555) 901-2345',
    workPhone: '',
    company: 'Dubois Artisan Catering',
    jobTitle: 'Founder & Head Chef',
    category: 'cat_friends',
    isFavorite: false,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    address: '320 Culinary Lane, Portland, OR 97201',
    birthday: '1993-07-09',
    notes: 'Friend from college. Contact for corporate catering events.',
    tags: ['Friends', 'Catering', 'Events'],
    socials: {
      linkedin: '',
      twitter: 'https://twitter.com/chloe_bakes',
      github: ''
    },
    createdAt: '2026-04-18T13:40:00Z',
    updatedAt: '2026-07-01T14:15:00Z'
  },
  {
    id: 'cnt_8',
    firstName: 'Amir',
    lastName: 'Khan',
    email: 'amir.khan@cyberfort.net',
    phone: '+1 (555) 678-9012',
    workPhone: '+1 (555) 777-8899',
    company: 'CyberFort Security',
    jobTitle: 'Lead Security Auditor',
    category: 'cat_work',
    isFavorite: false,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    address: '201 Cyber Shield Tower, Boston, MA 02108',
    birthday: '1988-12-01',
    notes: 'Conducts annual penetration testing and security compliance audits.',
    tags: ['Security', 'Infosec', 'Auditor'],
    socials: {
      linkedin: 'https://linkedin.com/in/amirkhan-sec',
      twitter: '',
      github: 'https://github.com/amirkhan-sec'
    },
    createdAt: '2026-05-02T16:20:00Z',
    updatedAt: '2026-07-15T09:30:00Z'
  }
];

export const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80'
];
