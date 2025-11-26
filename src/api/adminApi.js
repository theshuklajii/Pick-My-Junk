// Mock admin API
export const getAllRequests = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, requests: [] }); // Mock empty for now
    }, 500);
  });
};

export const getRequestDetails = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, request: { id, status: 'pending' } });
    }, 500);
  });
};

export const getAllUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, users: [] }); // Mock empty for now
    }, 500);
  });
};