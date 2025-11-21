import { useContext, useEffect } from "react";
import { DashboardContext } from "../context/DashboardContext";
import { ethers } from "ethers";
import abi from "../abi/health.json";

const CONTRACT_ADDRESS = "0xB3F62314e335E494C646e5E56C932D779d8bb32D";

export default function Dashboard() {
  const { useBackend, setUseBackend, stats, setStats } =
    useContext(DashboardContext);

  // ---------------------------
  // BACKEND MODE: Smart Contract Fetch
  // ---------------------------
  const fetchFromBackend = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, provider);

      // backend functions
      const total = await contract.nextPolicyId();
      const pending = await contract.getPendingClaimsCount();
      const active = await contract.getActivePoliciesCount();

      setStats({
        totalPolicies: Number(total),
        activePolicies: Number(active),
        pendingClaims: Number(pending),
      });
    } catch (err) {
      console.log("Backend fetch error:", err);
    }
  };

  // ---------------------------
  // Auto-load backend when toggle ON
  // ---------------------------
  useEffect(() => {
    if (useBackend) fetchFromBackend();
  }, [useBackend]);

  return (
    <div className="dashboard-card">
      <h2>Overview</h2>

      <label className="toggle">
        <input
          type="checkbox"
          checked={useBackend}
          onChange={(e) => setUseBackend(e.target.checked)}
        />
        Use Backend Data
      </label>

      {/* Display Values */}
      <div className="stats">
        <p>Total Policies: {stats.totalPolicies}</p>
        <p>Active Policies: {stats.activePolicies}</p>
        <p>Pending Claims: {stats.pendingClaims}</p>
      </div>

      {/* MANUAL INPUT MODE (only when backend OFF) */}
      {!useBackend && (
        <div className="manual-inputs">
          <input
            type="number"
            placeholder="Total Policies"
            value={stats.totalPolicies}
            onChange={(e) =>
              setStats({ ...stats, totalPolicies: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Active Policies"
            value={stats.activePolicies}
            onChange={(e) =>
              setStats({ ...stats, activePolicies: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Pending Claims"
            value={stats.pendingClaims}
            onChange={(e) =>
              setStats({ ...stats, pendingClaims: e.target.value })
            }
          />
        </div>
      )}
    </div>
  );
}
