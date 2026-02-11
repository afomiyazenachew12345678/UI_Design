
export enum Department {
  ENGINEERING = 'Engineering',
  DESIGN = 'Design',
  MARKETING = 'Marketing',
  SALES = 'Sales',
  HR = 'Human Resources',
  OPERATIONS = 'Operations'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  VIEWER = 'VIEWER'
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  avatar: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: Department;
  managerId: string | null;
  email: string;
  avatar: string;
  bio?: string;
  joinDate: string;
}

export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  DIRECTORY = 'DIRECTORY',
  HIERARCHY = 'HIERARCHY',
  DEPARTMENTS = 'DEPARTMENTS'
}

export interface HierarchyNode extends Employee {
  subordinates: HierarchyNode[];
}
