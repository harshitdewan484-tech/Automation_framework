export interface ContactMessageSummary {
  id: number;
  name: string;
  subject: string;
  read: boolean;
}

export interface ContactMessage extends ContactMessageSummary {
  email: string;
  phone: string;
  description: string;
}

export interface MessageListResponse {
  messages: ContactMessageSummary[];
}

export interface CreateMessagePayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  description: string;
}
