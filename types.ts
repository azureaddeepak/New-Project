
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  groundingSources?: GroundingSource[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ProductInfo {
  name: string;
  price: string;
  platform: string;
  link: string;
  rating?: string;
  image?: string;
}
