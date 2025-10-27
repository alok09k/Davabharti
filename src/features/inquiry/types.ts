

export interface Inquiry {
  id: string;
  userId: string;
  question: string;
  reply: string | null;
  repliedById: string | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// ✅ Request payload
export interface CreateInquiryPayload {
  question: string;
}

// ✅ API Response structure
export interface InquiryResponse {
  data: {
    query: {
      inquiry: Inquiry;
    };
  };
  status: string;
  message: string;
  errors: any;
}
