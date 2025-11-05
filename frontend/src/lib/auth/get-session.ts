"use server";
import { cookies } from "next/headers";

import { SESSION_TOKEN_COOKIE } from "@/constants/cookies";

import Client from "../api/base";

export type Session = {
  token: string;
  user?: unknown;
};

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_TOKEN_COOKIE)?.value;
  if (!token) {
    return null;
  }
  const client = new Client(token);
  try {
    const user = await client.getCurrentUser();
    return { token, user };
  } catch {
    return null;
  }
}

export async function getClient() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_TOKEN_COOKIE)?.value;

  if (!token) {
    throw new Error("No token found");
  }

  return new Client(token);
}

  