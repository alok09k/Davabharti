export const ENDPOINTS = Object.freeze({
  DUMMY: {
    DUMMY1: 'dummy/dummy1',
    DUMMY2: 'dummy/dummy2',
  },
   MEDICINES: {
    LIST: '/medicine',
    DETAIL: (id: string) => `/medicine/${id}`,
  },
  //add endpoints for future features
});
