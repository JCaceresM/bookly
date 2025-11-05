"use client";

import { Session } from "@/lib/auth/get-session";
import { createContext, useContext, ReactNode } from "react";
export interface SessionContextProps {
  session: Session | null | undefined;
}

const SessionContext = createContext<SessionContextProps>({
  session: null,
});

export const SessionProvider = ({
  children,
  session,
}: {
  children: ReactNode;
  session: Session | null | undefined;
}) => {
  return (
    <SessionContext.Provider value={{ session }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => useContext(SessionContext);
