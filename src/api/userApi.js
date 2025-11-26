// Mock user API
export const getUserRequests = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, requests: [] }); // Mock empty for now
    }, 500);
  });
};

export const createRequest = (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, request: { id: 1, ...data } });
    }, 500);
  });
};

export const getUserProfile = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, profile: { name: 'hathiram chaudhari', email: 'thanaouterjamnaparn@delhipolice.gov' } });
    }, 500);
  });
};