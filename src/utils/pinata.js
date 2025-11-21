import { PinataSDK } from "pinata";

const pinata = new PinataSDK({
  pinataJwt: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI2NmI2Mzc5ZS03ZWI3LTQwMjctYjMwYy05YTg4YWYzNDUxMDQiLCJlbWFpbCI6ImNoaW50YW5pa2Euam9zaGlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBpbl9wb2xpY3kiOnsicmVnaW9ucyI6W3siZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiRlJBMSJ9LHsiZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiTllDMSJ9XSwidmVyc2lvbiI6MX0sIm1mYV9lbmFibGVkIjpmYWxzZSwic3RhdHVzIjoiQUNUSVZFIn0sImF1dGhlbnRpY2F0aW9uVHlwZSI6InNjb3BlZEtleSIsInNjb3BlZEtleUtleSI6ImU4YTAwYzhjMmQ0MGQzYjFhNzI5Iiwic2NvcGVkS2V5U2VjcmV0IjoiZmNmMWJlMjI2NzllMjFiMTU5MjA0NmJlZjJiYjg3MjFkYmYzYmVhZDUzMWJlNWZlNTllYjM1ODM5OGE3ZjY5NCIsImV4cCI6MTc5NDk5ODE2N30.W5nP5BHb47yiM07GSdNM3c5E4gdhNgtTJ9AJTJAFHMA",
  pinataGateway: "https://gateway.pinata.cloud/ipfs"
});

// MAIN EXPORT — the one your React components will use
export async function uploadToPinata(file) {
  try {
    const upload = await pinata.upload.public.file(file);

    if (!upload || !upload.cid) {
      throw new Error("Upload failed — No CID returned");
    }

    const url = `https://gateway.pinata.cloud/ipfs/${upload.cid}`;

    return {
      cid: upload.cid,
      url
    };
  } catch (err) {
    console.error("Pinata upload error:", err);
    throw err;
  }
}
