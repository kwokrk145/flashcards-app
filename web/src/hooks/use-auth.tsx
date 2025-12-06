import { signIn, signOut, signUp } from "../data/api";
import { useStore } from "@nanostores/react";
import { $user, clearUser, setUser } from "../lib/store";
import { toast } from "sonner";

function useAuth() {
  const user = useStore($user);

  const login = async (username: string, password: string) => {
    try {
      console.log(username, password);
      if (!username || !password) {
        throw new Error("Username and password are required!");
      }
      const data = await signIn(username, password);
      setUser(data);
      return true;
    } catch (error) {
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error signing in 🙁",
        { description: errorMessage }
      );
      return false;
    }
  };

  const register = async (name: string, username: string, password: string) => {
    try {
      if (!name || !username || !password) {
        throw new Error("Name, username, and password are required!");
      }
      const data = await signUp(name, username, password);
      setUser(data);
      return true;
    } catch (error) {
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error signing up 🙁",
        { description: errorMessage }
      );
      return false;
    }
  };

  const logout = async () => {
    try {
      await signOut();
      clearUser();
    } catch (error) {
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error signing out 🙁",
        { description: errorMessage }
      );
    }
  };

  return { user, login, register, logout };
}

export default useAuth;