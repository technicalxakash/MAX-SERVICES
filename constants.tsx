
import React from 'react';
import { 
  CreditCard, 
  Tag, 
  FolderOpen, 
  BookOpen, 
  Users, 
  FileText, 
  Calendar, 
  Cake, 
  Award, 
  Book, 
  Image as ImageIcon, 
  ShieldCheck, 
  Ticket, 
  Wind, 
  ShoppingBag 
} from 'lucide-react';
import { ServiceItem } from './types.ts';

export const SERVICES: ServiceItem[] = [
  { id: '1', title: 'Identity Cards', description: 'Premium PVC cards for students & staff.', icon: <CreditCard className="w-8 h-8" /> },
  { id: '2', title: 'Labels', description: 'Durable adhesive labels for all purposes.', icon: <Tag className="w-8 h-8" /> },
  { id: '3', title: 'Files / Folders', description: 'Custom branded institutional storage.', icon: <FolderOpen className="w-8 h-8" /> },
  { id: '4', title: 'Student Albums', description: 'Preserving academic memories elegantly.', icon: <BookOpen className="w-8 h-8" /> },
  { id: '5', title: 'Group Photos', description: 'High-res large format printing.', icon: <Users className="w-8 h-8" /> },
  { id: '6', title: 'Progress Reports', description: 'Detailed academic achievement tracking.', icon: <FileText className="w-8 h-8" /> },
  { id: '7', title: 'Calendars', description: 'Institutional wall & desk calendars.', icon: <Calendar className="w-8 h-8" /> },
  { id: '8', title: 'Birthday Cards', description: 'Personalized greeting solutions.', icon: <Cake className="w-8 h-8" /> },
  { id: '9', title: 'Certificates', description: 'Secure & elegant award prints.', icon: <Award className="w-8 h-8" /> },
  { id: '10', title: 'Diaries', description: 'Custom journals for school/college.', icon: <Book className="w-8 h-8" /> },
  { id: '11', title: 'Photos', description: 'Professional lab quality printing.', icon: <ImageIcon className="w-8 h-8" /> },
  { id: '12', title: 'Badges', description: 'Custom metal & plastic badges.', icon: <ShieldCheck className="w-8 h-8" /> },
  { id: '13', title: 'Hall Tickets', description: 'Bulk examination card printing.', icon: <Ticket className="w-8 h-8" /> },
  { id: '14', title: 'Binding Rolls', description: 'Industrial grade binding supplies.', icon: <Wind className="w-8 h-8" /> },
  { id: '15', title: 'Loop Handle Bags', description: 'Eco-friendly branded packaging.', icon: <ShoppingBag className="w-8 h-8" /> },
];
