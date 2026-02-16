// Importing React to provide the namespace for React.ReactNode
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface LocationInfo {
  type: 'Head Office' | 'Branch Office';
  city: string;
  address: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}
