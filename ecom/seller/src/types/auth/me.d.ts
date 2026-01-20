declare global {
  interface Store {
    _id: string;
    store_logo?: string;
    store_name: { en: string; bn: string };
    store_url?: string;
  }
  interface Seller {
    _id: string;
    email: string;
    phone: string;
  }
  interface MeResponse {
    success: boolean;
    message?: string;
    code?: string;
    seller: Seller;
    store: Store;
  }
}

export {};
