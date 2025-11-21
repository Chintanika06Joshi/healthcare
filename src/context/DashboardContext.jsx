import { createContext, useState } from "react";

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [useBackend, setUseBackend] = useState(false); // toggle
  const [stats, setStats] = useState({
    totalPolicies: 0,
    activePolicies: 0,
    pendingClaims: 0,
  });

  return (
    <DashboardContext.Provider
      value={{ useBackend, setUseBackend, stats, setStats }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
