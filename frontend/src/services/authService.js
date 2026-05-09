import { authApi } from "./api";

export const authService = {
  register: authApi.register,
  login: authApi.login,
};

export default authService;
