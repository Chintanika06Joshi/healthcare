import { useState } from "react";
import { ethers } from "ethers";   // ✅ REQUIRED IMPORT

export default function CreatePolicy({ getContract, showModal, setLoading, addPolicy }) {
  const [premium, setPremium] = useState("");
  const [coverage, setCoverage] = useState("");
  const [metadataCID, setMetadataCID] = useState("");

  async function handleCreatePolicy(e) {
    e.preventDefault();
    if (!premium || !coverage || !metadataCID) {
      return showModal("Error", "All fields are required");
    }

    setLoading(true);
    try {
      const contract = await getContract();

      const tx = await contract.createPolicyTemplate(
        ethers.utils.parseUnits(premium, "ether"),
        coverage,
        metadataCID
      );
      await tx.wait();

      const newPolicy = {
        id: Date.now(),
        premium,
        coverage,
        metadataCID,
        status: "Active"
      };
      addPolicy(newPolicy);

      showModal("Success", "Policy created successfully!");
      setPremium("");
      setCoverage("");
      setMetadataCID("");
    } catch (err) {
      console.error(err);
      showModal("Error", err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleCreatePolicy}>
      <div className="form-group">
        <label>Premium (ETH)</label>
        <input
          type="number"
          value={premium}
          onChange={(e) => setPremium(e.target.value)}
          placeholder="Enter premium"
        />
      </div>

      <div className="form-group">
        <label>Coverage</label>
        <input
          type="number"
          value={coverage}
          onChange={(e) => setCoverage(e.target.value)}
          placeholder="Enter coverage amount"
        />
      </div>

      <div className="form-group">
        <label>Metadata CID</label>
        <input
          type="text"
          value={metadataCID}
          onChange={(e) => setMetadataCID(e.target.value)}
          placeholder="Enter IPFS CID or description"
        />
      </div>

      <button type="submit" className="btn premium">
        Create Policy
      </button>
    </form>
  );
}
