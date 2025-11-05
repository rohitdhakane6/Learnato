import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getSession, signIn, signOut, signUp } from "@/lib/auth-client";

// Get current session
export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const { data } = await getSession();
      return data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Sign in mutation
export function useSignIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      const { data, error } = await signIn.email(
        {
          email,
          password,
          callbackURL: "/post",
          rememberMe: true,
        },
        {
          onRequest: () => {},
          onSuccess: () => {},
          onError: () => {},
        }
      );

      if (error) {
        throw new Error(error.message); // ✅ make react-query treat it as error
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] });
    },
  });
}
// Sign up mutation
export function useSignUp() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      email,
      password,
      name,
    }: {
      email: string;
      password: string;
      name: string;
    }) => {
      const { data, error } = await signUp.email({
        email,
        password,
        name,
        callbackURL: "/post",
      });

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] });
    },
  });
}

// Sign out mutation
export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return await signOut();
    },
    onSuccess: () => {
      // Clear all queries or just session
      queryClient.clear(); // or queryClient.invalidateQueries({ queryKey: ['session'] })
    },
  });
}
