
import React from 'react';
import { Employee, Department } from './types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Chief Executive Officer',
    department: Department.OPERATIONS,
    managerId: null,
    email: 'sarah.chen@pis-corp.com',
    avatar: 'https://picsum.photos/seed/sarah/200',
    joinDate: '2020-01-15',
    bio: 'Visionary leader with 15+ years of experience in tech scaling.'
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'VP of Engineering',
    department: Department.ENGINEERING,
    managerId: '1',
    email: 'm.rodriguez@pis-corp.com',
    avatar: 'https://picsum.photos/seed/michael/200',
    joinDate: '2020-03-10'
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Chief Design Officer',
    department: Department.DESIGN,
    managerId: '1',
    email: 'emily.w@pis-corp.com',
    avatar: 'https://picsum.photos/seed/emily/200',
    joinDate: '2020-02-20'
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'Engineering Manager',
    department: Department.ENGINEERING,
    managerId: '2',
    email: 'david.k@pis-corp.com',
    avatar: 'https://picsum.photos/seed/david/200',
    joinDate: '2021-05-12'
  },
  {
    id: '5',
    name: 'Jessica Lee',
    role: 'Senior Product Designer',
    department: Department.DESIGN,
    managerId: '3',
    email: 'jessica.l@pis-corp.com',
    avatar: 'https://picsum.photos/seed/jessica/200',
    joinDate: '2021-08-30'
  },
  {
    id: '6',
    name: 'Alex Thompson',
    role: 'Backend Developer',
    department: Department.ENGINEERING,
    managerId: '4',
    email: 'alex.t@pis-corp.com',
    avatar: 'https://picsum.photos/seed/alex/200',
    joinDate: '2022-11-05'
  },
  {
    id: '7',
    name: 'Sophia Martinez',
    role: 'Frontend Developer',
    department: Department.ENGINEERING,
    managerId: '4',
    email: 'sophia.m@pis-corp.com',
    avatar: 'https://picsum.photos/seed/sophia/200',
    joinDate: '2023-01-20'
  }
];

export const ICONS = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
  ),
  Directory: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  ),
  Hierarchy: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
  ),
  Departments: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
  ),
  Add: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
  ),
  Search: () => (
    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
  ),
  Edit: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
  ),
  Delete: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
  )
};
