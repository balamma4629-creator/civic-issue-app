import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, ReactNode, useEffect, useState } from "react";

type UserType = {
  firstName: string;
  lastName?: string;
  photo?: string;
  email: string;
  phone: string;
  language?: string;
};

type UserContextType = {
  user: UserType | null;
  setUser: (user: UserType | null) => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

export const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
  theme: "light",
  setTheme: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<UserType | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) setUserState(JSON.parse(storedUser));
      const storedTheme = await AsyncStorage.getItem("theme");
      if (storedTheme === "light" || storedTheme === "dark")
        setTheme(storedTheme);
    };
    loadUser();
  }, []);

  const setUser = async (user: UserType | null) => {
    setUserState(user);
    if (user) await AsyncStorage.setItem("user", JSON.stringify(user));
    else await AsyncStorage.removeItem("user");
  };

  const setAppTheme = async (newTheme: "light" | "dark") => {
    setTheme(newTheme);
    await AsyncStorage.setItem("theme", newTheme);
  };

  return (
    <UserContext.Provider
      value={{ user, setUser, theme, setTheme: setAppTheme }}
    >
      {children}
    </UserContext.Provider>
  );
};
