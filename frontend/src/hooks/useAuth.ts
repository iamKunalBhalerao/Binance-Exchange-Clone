import { api } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";

async function submitAuthForm(path: string, form: FormData) {
  const { data } = await api.post(path, Object.fromEntries(form));
  return data;
}

export function useSignUp() {
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (form: FormData) => submitAuthForm("/auth/signup", form),
    onSuccess: (data) => setUser(data.user),
  });
}

export function useSignIn() {
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (form: FormData) => submitAuthForm("/auth/signin", form),
    onSuccess: (data) => setUser(data.user),
  });
}

export function useSignOut() {
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => api.post("/auth/signout"),
    onSuccess: () => {
      navigate("/", { replace: true });
      setUser(null);
    },
  });
}
