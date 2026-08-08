import { ReactNode } from 'react';

export interface Blog {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  content?: string;
  component?: () => ReactNode;
  draft?: boolean;
}
