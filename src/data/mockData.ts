// Mock Data for Dental Hospital Management System

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  address: string;
  assignedDoctor: string;
  status: 'Active' | 'Inactive' | 'Pending';
  lastVisit: string;
  nextAppointment: string;
  treatments: Treatment[];
  billingHistory: Billing[];
}

export interface Treatment {
  id: string;
  date: string;
  procedure: string;
  tooth?: string;
  notes: string;
  doctor: string;
  status: 'Completed' | 'Ongoing' | 'Scheduled';
}

export interface Billing {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  avatar: string;
  availability: string[];
  patientsCount: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  status: 'Scheduled' | 'Waiting' | 'In Progress' | 'Completed' | 'Cancelled';
}

export const doctors: Doctor[] = [
  {
    id: 'D001',
    name: 'Dr. Sarah Johnson',
    specialization: 'Orthodontics',
    experience: '12 years',
    avatar: '👩‍⚕️',
    availability: ['Mon', 'Tue', 'Wed', 'Thu'],
    patientsCount: 45,
  },
  {
    id: 'D002',
    name: 'Dr. Michael Chen',
    specialization: 'Endodontics',
    experience: '8 years',
    avatar: '👨‍⚕️',
    availability: ['Mon', 'Wed', 'Fri'],
    patientsCount: 38,
  },
  {
    id: 'D003',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Periodontics',
    experience: '15 years',
    avatar: '👩‍⚕️',
    availability: ['Tue', 'Thu', 'Fri'],
    patientsCount: 52,
  },
  {
    id: 'D004',
    name: 'Dr. James Wilson',
    specialization: 'Prosthodontics',
    experience: '10 years',
    avatar: '👨‍⚕️',
    availability: ['Mon', 'Tue', 'Thu', 'Fri'],
    patientsCount: 41,
  },
];

export const patients: Patient[] = [
  {
    id: 'P001',
    name: 'John Smith',
    age: 35,
    gender: 'Male',
    phone: '+1 (555) 123-4567',
    email: 'john.smith@email.com',
    address: '123 Oak Street, Boston, MA',
    assignedDoctor: 'D001',
    status: 'Active',
    lastVisit: '2024-01-15',
    nextAppointment: '2024-02-20',
    treatments: [
      { id: 'T001', date: '2024-01-15', procedure: 'Dental Cleaning', tooth: 'All', notes: 'Regular cleaning, no issues found', doctor: 'Dr. Sarah Johnson', status: 'Completed' },
      { id: 'T002', date: '2024-02-20', procedure: 'Orthodontic Adjustment', tooth: 'Upper arch', notes: 'Scheduled adjustment', doctor: 'Dr. Sarah Johnson', status: 'Scheduled' },
    ],
    billingHistory: [
      { id: 'B001', date: '2024-01-15', description: 'Dental Cleaning', amount: 150, status: 'Paid' },
    ],
  },
  {
    id: 'P002',
    name: 'Maria Garcia',
    age: 28,
    gender: 'Female',
    phone: '+1 (555) 234-5678',
    email: 'maria.garcia@email.com',
    address: '456 Maple Ave, Cambridge, MA',
    assignedDoctor: 'D002',
    status: 'Active',
    lastVisit: '2024-01-20',
    nextAppointment: '2024-02-15',
    treatments: [
      { id: 'T003', date: '2024-01-20', procedure: 'Root Canal', tooth: '14', notes: 'Root canal treatment completed', doctor: 'Dr. Michael Chen', status: 'Completed' },
    ],
    billingHistory: [
      { id: 'B002', date: '2024-01-20', description: 'Root Canal Treatment', amount: 800, status: 'Paid' },
    ],
  },
  {
    id: 'P003',
    name: 'Robert Johnson',
    age: 52,
    gender: 'Male',
    phone: '+1 (555) 345-6789',
    email: 'robert.j@email.com',
    address: '789 Pine Road, Somerville, MA',
    assignedDoctor: 'D003',
    status: 'Active',
    lastVisit: '2024-01-25',
    nextAppointment: '2024-02-25',
    treatments: [
      { id: 'T004', date: '2024-01-25', procedure: 'Periodontal Treatment', tooth: 'Lower quadrant', notes: 'Deep cleaning required', doctor: 'Dr. Emily Rodriguez', status: 'Ongoing' },
    ],
    billingHistory: [
      { id: 'B003', date: '2024-01-25', description: 'Periodontal Consultation', amount: 200, status: 'Pending' },
    ],
  },
  {
    id: 'P004',
    name: 'Lisa Chen',
    age: 41,
    gender: 'Female',
    phone: '+1 (555) 456-7890',
    email: 'lisa.chen@email.com',
    address: '321 Cedar Lane, Brookline, MA',
    assignedDoctor: 'D004',
    status: 'Pending',
    lastVisit: '2024-01-10',
    nextAppointment: '2024-02-18',
    treatments: [
      { id: 'T005', date: '2024-02-18', procedure: 'Crown Fitting', tooth: '36', notes: 'Crown preparation', doctor: 'Dr. James Wilson', status: 'Scheduled' },
    ],
    billingHistory: [
      { id: 'B004', date: '2024-01-10', description: 'Consultation', amount: 100, status: 'Paid' },
      { id: 'B005', date: '2024-02-18', description: 'Crown Fitting (Estimated)', amount: 1200, status: 'Pending' },
    ],
  },
  {
    id: 'P005',
    name: 'David Williams',
    age: 29,
    gender: 'Male',
    phone: '+1 (555) 567-8901',
    email: 'david.w@email.com',
    address: '654 Birch Street, Newton, MA',
    assignedDoctor: 'D001',
    status: 'Active',
    lastVisit: '2024-01-28',
    nextAppointment: '2024-03-01',
    treatments: [
      { id: 'T006', date: '2024-01-28', procedure: 'Braces Adjustment', tooth: 'Full mouth', notes: 'Monthly adjustment', doctor: 'Dr. Sarah Johnson', status: 'Completed' },
    ],
    billingHistory: [
      { id: 'B006', date: '2024-01-28', description: 'Orthodontic Adjustment', amount: 250, status: 'Paid' },
    ],
  },
  {
    id: 'P006',
    name: 'Emma Thompson',
    age: 34,
    gender: 'Female',
    phone: '+1 (555) 678-9012',
    email: 'emma.t@email.com',
    address: '987 Elm Court, Quincy, MA',
    assignedDoctor: 'D002',
    status: 'Inactive',
    lastVisit: '2023-11-15',
    nextAppointment: '',
    treatments: [
      { id: 'T007', date: '2023-11-15', procedure: 'Wisdom Tooth Extraction', tooth: '38', notes: 'Successful extraction', doctor: 'Dr. Michael Chen', status: 'Completed' },
    ],
    billingHistory: [
      { id: 'B007', date: '2023-11-15', description: 'Tooth Extraction', amount: 400, status: 'Paid' },
    ],
  },
];

export const appointments: Appointment[] = [
  { id: 'A001', patientId: 'P001', patientName: 'John Smith', doctorId: 'D001', doctorName: 'Dr. Sarah Johnson', date: '2024-02-05', time: '09:00', type: 'Orthodontic Adjustment', status: 'Waiting' },
  { id: 'A002', patientId: 'P002', patientName: 'Maria Garcia', doctorId: 'D002', doctorName: 'Dr. Michael Chen', date: '2024-02-05', time: '10:00', type: 'Follow-up', status: 'In Progress' },
  { id: 'A003', patientId: 'P003', patientName: 'Robert Johnson', doctorId: 'D003', doctorName: 'Dr. Emily Rodriguez', date: '2024-02-05', time: '11:00', type: 'Periodontal Treatment', status: 'Scheduled' },
  { id: 'A004', patientId: 'P004', patientName: 'Lisa Chen', doctorId: 'D004', doctorName: 'Dr. James Wilson', date: '2024-02-05', time: '14:00', type: 'Crown Fitting', status: 'Scheduled' },
  { id: 'A005', patientId: 'P005', patientName: 'David Williams', doctorId: 'D001', doctorName: 'Dr. Sarah Johnson', date: '2024-02-05', time: '15:30', type: 'Braces Check', status: 'Completed' },
  { id: 'A006', patientId: 'P001', patientName: 'John Smith', doctorId: 'D001', doctorName: 'Dr. Sarah Johnson', date: '2024-02-06', time: '09:30', type: 'Cleaning', status: 'Scheduled' },
  { id: 'A007', patientId: 'P003', patientName: 'Robert Johnson', doctorId: 'D003', doctorName: 'Dr. Emily Rodriguez', date: '2024-02-07', time: '10:00', type: 'Follow-up', status: 'Scheduled' },
];

export const toothData = [
  { id: '11', name: 'Upper Right Central Incisor', status: 'normal' },
  { id: '12', name: 'Upper Right Lateral Incisor', status: 'normal' },
  { id: '13', name: 'Upper Right Canine', status: 'treated' },
  { id: '14', name: 'Upper Right First Premolar', status: 'normal' },
  { id: '15', name: 'Upper Right Second Premolar', status: 'pending' },
  { id: '16', name: 'Upper Right First Molar', status: 'normal' },
  { id: '17', name: 'Upper Right Second Molar', status: 'normal' },
  { id: '18', name: 'Upper Right Third Molar', status: 'normal' },
  { id: '21', name: 'Upper Left Central Incisor', status: 'normal' },
  { id: '22', name: 'Upper Left Lateral Incisor', status: 'normal' },
  { id: '23', name: 'Upper Left Canine', status: 'normal' },
  { id: '24', name: 'Upper Left First Premolar', status: 'treated' },
  { id: '25', name: 'Upper Left Second Premolar', status: 'normal' },
  { id: '26', name: 'Upper Left First Molar', status: 'normal' },
  { id: '27', name: 'Upper Left Second Molar', status: 'pending' },
  { id: '28', name: 'Upper Left Third Molar', status: 'normal' },
  { id: '31', name: 'Lower Left Central Incisor', status: 'normal' },
  { id: '32', name: 'Lower Left Lateral Incisor', status: 'normal' },
  { id: '33', name: 'Lower Left Canine', status: 'normal' },
  { id: '34', name: 'Lower Left First Premolar', status: 'normal' },
  { id: '35', name: 'Lower Left Second Premolar', status: 'normal' },
  { id: '36', name: 'Lower Left First Molar', status: 'pending' },
  { id: '37', name: 'Lower Left Second Molar', status: 'normal' },
  { id: '38', name: 'Lower Left Third Molar', status: 'treated' },
  { id: '41', name: 'Lower Right Central Incisor', status: 'normal' },
  { id: '42', name: 'Lower Right Lateral Incisor', status: 'normal' },
  { id: '43', name: 'Lower Right Canine', status: 'normal' },
  { id: '44', name: 'Lower Right First Premolar', status: 'normal' },
  { id: '45', name: 'Lower Right Second Premolar', status: 'normal' },
  { id: '46', name: 'Lower Right First Molar', status: 'normal' },
  { id: '47', name: 'Lower Right Second Molar', status: 'normal' },
  { id: '48', name: 'Lower Right Third Molar', status: 'normal' },
];