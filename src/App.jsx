import { useState, useEffect } from "react";
import { ethers } from "ethers";
import CreatePolicy from "./components/CreatePolicy";
import PurchasePolicy from "./components/PurchasePolicy";
import SubmitClaim from "./components/SubmitClaim";
import ApproveClaim from "./components/ApproveClaim";
import abi from "./abi/health.json";
import useTheme from "./hooks/useTheme";
import Modal from "./components/Modal";
import Loader from "./components/Loader";
import "./App.css";

const CONTRACT_ADDRESS = "0xc896e00b09744178A04C37781Df46563522bdCEC";

export default function App() {
  const [account, setAccount] = useState(null);
  const [page, setPage] = useState("purchase");
  const [isModalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});
  const [loading, setLoading] = useState(false);
  const { theme, toggle } = useTheme();

  const [policies, setPolicies] = useState([]);
  const [stats, setStats] = useState({
    totalPolicies: 0,
    active: 0,
    pendingClaims: 0,
  });

  // -----------------------
  // WALLET CONNECT
  // -----------------------
  async function connectWallet() {
    if (!window.ethereum) return alert("Please install MetaMask");

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);
  }

  async function rewonConnect() {
    await connectWallet();
  }

  // -----------------------
  // ETHERS v5 SIGNER + CONTRACT
  // -----------------------
  async function getSigner() {
    if (!window.ethereum) throw new Error("MetaMask not detected");

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    return provider.getSigner();
  }

  async function getContract() {
    if (!window.ethereum) throw new Error("MetaMask not found");

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
  }

  // ----------------------------------------------------
  // FETCH ALL POLICIES FROM CONTRACT (ADDED)
  // ----------------------------------------------------
  async function fetchPolicies() {
    try {
      const contract = await getContract();

      const nextId = await contract.nextPolicyId();
      const list = [];

      for (let i = 1; i < nextId; i++) {
        const p = await contract.policies(i);

        if (p.id.toString() === "0") continue;

        list.push({
          id: p.id.toString(),
          holder: p.holder,
          premium: p.premium.toString(),
          coverage: p.coverage.toString(),
          startAt: p.startAt.toString(),
          expiresAt: p.expiresAt.toString(),
          status: getStatusName(p.status),
          metadataCID: p.metadataCID,
          claimEvidenceCID: p.claimEvidenceCID,
        });
      }

      setPolicies(list);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  }

  // Convert enum uint → readable text
  function getStatusName(num) {
    const map = [
      "Active",
      "Expired",
      "ClaimPending",
      "ClaimApproved",
      "ClaimRejected",
    ];
    return map[Number(num)] || "Unknown";
  }

  // Auto-fetch when wallet connects
  useEffect(() => {
    fetchPolicies();
  }, [account]);

  // -----------------------
  // MODALS
  // -----------------------
  function showModal(title, content, actions = null) {
    setModalContent({ title, content, actions });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setModalContent({});
  }

  // -----------------------
  // UPDATE STATS ON POLICY CHANGE
  // -----------------------
  useEffect(() => {
    const total = policies.length;
    const active = policies.filter((p) => p.status === "Active").length;
    const pendingClaims = policies.filter(
      (p) => p.status === "ClaimPending"
    ).length;

    setStats({ totalPolicies: total, active, pendingClaims });
  }, [policies]);

  // -----------------------
  // UI
  // -----------------------
  return (
    <div className={`app-wrapper ${theme === "premium" ? "premium-theme" : ""}`}>
      <div className="header">
        <div className="brand">
          <div className="logo">HI</div>
          <div>
            <div className="title">HealthInsurance DApp</div>
            <div className="note">Polygon • Ethers.js v5</div>
          </div>
        </div>

        <div className="controls">
          {!account ? (
            <>
              <button className="btn ghost" onClick={rewonConnect}>
                REWON Connect
              </button>
              <button className="btn" onClick={connectWallet}>
                Connect
              </button>
            </>
          ) : (
            <div className="wallet-badge">
              Connected: {account.slice(0, 6)}...{account.slice(-4)}
            </div>
          )}

          <div className="theme-toggle" onClick={toggle} title="Toggle theme">
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </div>
        </div>
      </div>

      <div className="nav-bar">
        <button
          className={page === "create" ? "active" : ""}
          onClick={() => setPage("create")}
        >
          Create Policy
        </button>
        <button
          className={page === "purchase" ? "active" : ""}
          onClick={() => setPage("purchase")}
        >
          Purchase Policy
        </button>
        <button
          className={page === "submit" ? "active" : ""}
          onClick={() => setPage("submit")}
        >
          Submit Claim
        </button>
        <button
          className={page === "approve" ? "active" : ""}
          onClick={() => setPage("approve")}
        >
          Approve Claim
        </button>
      </div>

      <div className="grid">
        <div>
          <div className="card fade-in">
            {page === "create" && (
              <CreatePolicy
                getContract={getContract}
                showModal={showModal}
                setLoading={setLoading}
                addPolicy={(policy) => setPolicies((prev) => [...prev, policy])}
              />
            )}

            {page === "purchase" && (
              <PurchasePolicy
                getContract={getContract}
                showModal={showModal}
                setLoading={setLoading}
              />
            )}

            {page === "submit" && (
              <SubmitClaim
                getContract={getContract}
                showModal={showModal}
                setLoading={setLoading}
              />
            )}

            {page === "approve" && (
              <ApproveClaim
                getContract={getContract}
                showModal={showModal}
                setLoading={setLoading}
              />
            )}
          </div>
        </div>

        <aside className="panel">
          <div className="card">
            <div className="section-title">Overview</div>
            <div className="overview">
              <div className="stat">
                <div className="small">Total Policies</div>
                <div className="big">{stats.totalPolicies}</div>
              </div>

              <div className="stat">
                <div className="small">Active</div>
                <div className="big">{stats.active}</div>
              </div>

              <div className="stat">
                <div className="small">Pending Claims</div>
                <div className="big">{stats.pendingClaims}</div>
              </div>

              <div className="stat">
                <div className="small">Contract</div>
                <div className="big">
                  {CONTRACT_ADDRESS.slice(0, 8)}...
                  {CONTRACT_ADDRESS.slice(-6)}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="section-title">Quick Actions</div>
            <div className="row">
              <button className="btn premium" onClick={() => setPage("create")}>
                Create Policy
              </button>
              <button className="btn" onClick={() => setPage("purchase")}>
                Buy
              </button>
            </div>

            <div style={{ marginTop: 12 }} className="note">
              Use these shortcuts to quickly test the contract flows.
            </div>
          </div>
        </aside>
      </div>

      {loading && (
        <div style={{ position: "fixed", right: 20, bottom: 20 }}>
          <Loader />
        </div>
      )}

      <Modal
        open={isModalOpen}
        onClose={closeModal}
        title={modalContent.title}
        actions={modalContent.actions}
      >
        <div>{modalContent.content}</div>
      </Modal>
    </div>
  );
}
