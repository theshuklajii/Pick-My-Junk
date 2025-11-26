// Mock auth API
export const loginUser = (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, user: { id: 1, email, role: 'user' } });
    }, 500);
  });
};

export const loginAdmin = (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, user: { id: 1, email, role: 'admin' } });
    }, 500);
  });
};

export const registerUser = (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, user: { id: 1, email, role: 'user' } });
    }, 500);
  });
};