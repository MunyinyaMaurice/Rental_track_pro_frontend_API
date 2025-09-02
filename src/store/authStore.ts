import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "@/lib/api";
import type { User, LoginForm, AuthResponse } from "@/types/api";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (credentials: LoginForm) => Promise<void>;
  logout: () => void;
  refreshAuth: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  clearError: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginForm) => {
        try {
          set({ isLoading: true, error: null });

          const response: AuthResponse = await api.post(
            "/auth/login",
            credentials
          );

          if (response.success && response.data) {
            const { user, tokens } = response.data;

            // Store tokens
            localStorage.setItem("accessToken", tokens.accessToken);
            localStorage.setItem("refreshToken", tokens.refreshToken);

            // Update auth header
            api.setAuthHeader(tokens.accessToken);

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            throw new Error(response.error || "Login failed");
          }
        } catch (error: any) {
          const errorMessage = error.error || error.message || "Login failed";
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          });
          throw error;
        }
      },

      logout: () => {
        // Clear tokens and auth header
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        api.removeAuthHeader();

        // Make logout API call (fire and forget)
        api.post("/auth/logout").catch(() => {
          // Ignore logout API errors
        });

        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      },

      refreshAuth: async () => {
        try {
          const token = localStorage.getItem("accessToken");
          if (!token) {
            get().logout();
            return;
          }

          set({ isLoading: true });

          // Get current user profile
          const response = await api.get("/auth/profile");

          if (response.success && response.data) {
            set({
              user: response.data.user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            get().logout();
          }
        } catch (error: any) {
          console.error("Auth refresh failed:", error);
          get().logout();
        }
      },

      updateProfile: async (data: Partial<User>) => {
        try {
          set({ isLoading: true, error: null });

          const response = await api.put("/auth/profile", data);

          if (response.success && response.data) {
            set({
              user: response.data.user,
              isLoading: false,
              error: null,
            });
          } else {
            throw new Error(response.error || "Profile update failed");
          }
        } catch (error: any) {
          const errorMessage =
            error.error || error.message || "Profile update failed";
          set({
            isLoading: false,
            error: errorMessage,
          });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Auth hooks for common operations
export const useAuth = () => {
  const { user, isAuthenticated } = useAuthStore();
  return { user, isAuthenticated };
};

export const useAuthActions = () => {
  const { login, logout, refreshAuth, updateProfile, clearError } =
    useAuthStore();
  return { login, logout, refreshAuth, updateProfile, clearError };
};
