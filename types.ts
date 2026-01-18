
export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
