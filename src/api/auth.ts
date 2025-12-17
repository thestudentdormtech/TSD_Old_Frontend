export const login = (pwd: string): boolean => {
  return pwd === import.meta.env.VITE_ADMIN_PASSWORD;
};


export const setSession = (): void => {
  localStorage.setItem("tsd_admin_session", "true");
};


export const clearSession = (): void => {
  localStorage.removeItem("tsd_admin_session");
};


export const isAuthed = (): boolean => {
  return localStorage.getItem("tsd_admin_session") === "true";
};
