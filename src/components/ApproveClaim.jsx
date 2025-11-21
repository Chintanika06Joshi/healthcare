import { useState } from "react";

export default function ApproveClaim({ getContract, showModal, setLoading }) {
  const [policyId, setPolicyId] = useState("");
  const [payout, setPayout] = useState("");

  async function approve() {
    try {
      setLoading(true);
      const contract = await getContract();
      const tx = await contract.approveClaim(policyId, payout);
      await tx.wait();
      showModal("Approved", `Claim ${policyId} approved for ${payout} wei`);
    } catch (e) {
      showModal("Error", e?.message || String(e));
    } finally { setLoading(false); }
  }

  async function reject() {
    try {
      setLoading(true);
      const contract = await getContract();
      const tx = await contract.rejectClaim(policyId);
      await tx.wait();
      showModal("Rejected", `Claim ${policyId} rejected`);
    } catch (e) {
      showModal("Error", e?.message || String(e));
    } finally { setLoading(false); }
  }

  return (
    <div className="card">
      <div className="section-title">Approve / Reject Claim</div>

      <input placeholder="Policy ID" type="number" onChange={(e)=>setPolicyId(e.target.value)} />
      <input placeholder="Payout amount (wei)" type="number" onChange={(e)=>setPayout(e.target.value)} />

      <div style={{marginTop:12}} className="row">
        <button className="btn secondary" onClick={approve}>Approve</button>
        <button className="btn warn" onClick={reject}>Reject</button>
      </div>
    </div>
  );
}
