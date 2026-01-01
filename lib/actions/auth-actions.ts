"use server";
import { headers } from "next/headers";
import { auth } from "../auth";

const signup = async (email: string, password: string, name: string) => {
  const result = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
      callbackURL: "/about",
    },
  });
  return result;
};

const signin = async (email: string, password: string) => {
  const result = await auth.api.signInEmail({
    body: {
      email,
      password,
      callbackURL: "/about",
    },
  });
  return result;
};

const signout = async () => {
  const result = await auth.api.signOut({ headers: await headers() });
  return result;
};

export { signup, signin, signout };
