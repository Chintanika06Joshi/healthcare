import { useState } from "react";
import { ethers } from "ethers";

export default function PurchasePolicy({ getContract, showModal, setLoading }) {
  const [id, setId] = useState("");
  const [premium, setPremium] = useState("");

  async function buy() {
    try {
      setLoading(true);
      const contract = await getContract();
      const tx = await contract.purchasePolicy(id, { value: ethers.utils.parseEther(premium)});
      await tx.wait();
      showModal("Purchased", `Policy #${id} purchased — tx confirmed.`);
    } catch (e) {
      showModal("Error", e?.message || String(e));
    } finally { setLoading(false); }
  }

  return (
    <div className="card">
      <div className="section-title">Purchase Policy</div>
      <div className="section-sub">Buy an available policy template by ID.</div>

      <input placeholder="Policy ID" type="number" onChange={(e)=>setId(e.target.value)} />
      <input placeholder="Premium (MATIC)" type="number" onChange={(e)=>setPremium(e.target.value)} />

      <div style={{marginTop:12}}>
        <button className="btn" onClick={buy}>Buy Policy</button>
      </div>
    </div>
  );
}
