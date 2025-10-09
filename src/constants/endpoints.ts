export const ENDPOINTS = Object.freeze({
  DUMMY: {
    DUMMY1: 'dummy/dummy1',
    DUMMY2: 'dummy/dummy2',
  },
  MEDICINES: {
    LIST: '/medicine',
    DETAIL: (id: string) => `/medicine/${id}`,
  },
  SECTIONS: {
    LIST: '/section',
  },
  CUSTOMER: {
    PROFILE: '/customer/me',
    ADDRESS: '/customer/address',
    ADDRESS_DETAIL: (id: string) => `/customer/address/${id}`,
  },
  CART: {
    BASE: '/cart',
    ITEM: (id: string) => `/cart/${id}`,
  },
  ORDER: {
    BASE: '/order/customer',
    DETAIL: (id: string) => `/order/${id}`,
  },
  //add endpoints for future features
});
