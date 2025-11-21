import { useState } from "react";
import { uploadToPinata } from "../utils/pinata";

export default function SubmitClaim({ getContract, showModal, setLoading }) {
  const [policyId, setPolicyId] = useState("");
  const [file, setFile] = useState(null);

  async function submit() {
    try {
      if (!file) return showModal("No file", "Please upload evidence first.");
      setLoading(true);

      // FIX: Extract cid string
      const { cid } = await uploadToPinata(file);

      const contract = await getContract();

      // FIX: Convert policyId to number
      const tx = await contract.submitClaim(Number(policyId), cid);

      await tx.wait();
      showModal("Claim Submitted", `CID: ${cid}`);
    } catch (e) {
      showModal("Error", e?.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <div className="section-title">Submit Claim</div>
      <div className="section-sub">
        Upload evidence and submit claim for your policy.
      </div>

      <input
        placeholder="Policy ID"
        type="number"
        onChange={(e) => setPolicyId(e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0])}
      />

      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={submit}>Submit Claim</button>
      </div>
    </div>
  );
}
