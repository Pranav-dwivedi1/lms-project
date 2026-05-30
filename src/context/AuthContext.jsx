import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  loginUser,
  registerUser,
} from "../services/authService";

import {
  clearStoredUser,
  getStoredUser,
  setStoredToken,
  setStoredUser,
} from "../utils/auth";

const AuthContext = createContext(null);

export function AuthProvider({
  children,
}) {

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // LOAD USER
  useEffect(() => {

    setUser(
      getStoredUser()
    );

    setLoading(false);

  }, []);

  // LOGIN
  const login = async (
    credentials
  ) => {

    const authData =
      await loginUser(
        credentials
      );

    // AUTO ROLE
    const role =
      authData.email ===
      "admin@lms.com"

        ? "admin"

        : "student";

    const loggedInUser = {

      id:
        authData.userId,

      name:
        authData.fullName,

      email:
        authData.email,

      role,

      avatar:
        authData.fullName
          .split(" ")
          .map(
            (part) =>
              part[0]
          )
          .join("")
          .slice(0, 2)
          .toUpperCase(),

    };

    // SAVE TOKEN
    setStoredToken(
      authData.token
    );

    // SAVE USER
    setStoredUser(
      loggedInUser
    );

    setUser(
      loggedInUser
    );

    return loggedInUser;

  };

  // REGISTER
  const register = async (
    formData
  ) => {

    // AUTO ROLE
    const role =
      formData.email ===
      "admin@lms.com"

        ? "ADMIN"

        : "STUDENT";

    const authData =
      await registerUser({

        fullName:
          formData.name,

        email:
          formData.email,

        password:
          formData.password,

        role,

      });

    const registeredUser = {

      id:
        authData.userId,

      name:
        authData.fullName,

      email:
        authData.email,

      role:
        role.toLowerCase(),

      avatar:
        authData.fullName
          .split(" ")
          .map(
            (part) =>
              part[0]
          )
          .join("")
          .slice(0, 2)
          .toUpperCase(),

    };

    // SAVE TOKEN
    setStoredToken(
      authData.token
    );

    // SAVE USER
    setStoredUser(
      registeredUser
    );

    setUser(
      registeredUser
    );

    // =========================
    // SAVE INTO STUDENTS
    // =========================

    const students =
      JSON.parse(
        localStorage.getItem(
          "students"
        )
      ) || [];

    const studentExists =
      students.find(
        (student) =>
          student.email ===
          registeredUser.email
      );

    if (!studentExists) {

      students.push({

        id:
          registeredUser.id,

        name:
          registeredUser.name,

        email:
          registeredUser.email,

        enrolledCourses: [],

        progress: 0,

        phone: "",

        joinedAt:
          new Date(),

      });

      localStorage.setItem(
        "students",
        JSON.stringify(
          students
        )
      );

    }

    return registeredUser;

  };

  // LOGOUT
  const logout = () => {

    clearStoredUser();

    setUser(null);

  };

  const value = useMemo(
    () => ({

      user,

      loading,

      isLoggedIn:
        Boolean(user),

      login,

      register,

      logout,

    }),

    [user, loading]
  );

  return (

    <AuthContext.Provider
      value={value}
    >

      {children}

    </AuthContext.Provider>

  );

}

export const useAuth = () => {

  const context =
    useContext(
      AuthContext
    );

  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );

  }

  return context;

};