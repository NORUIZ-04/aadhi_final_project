export const saveAuth = (data) => {
  localStorage.setItem("token", data.access_token);
  localStorage.setItem("role", data.role);
};

export const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};

export const getToken = () => localStorage.getItem("token");
export const getRole = () => localStorage.getItem("role");