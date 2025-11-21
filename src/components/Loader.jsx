export default function Loader({ small=false, dark=false }) {
  return (
    <div style={{display:"inline-flex",alignItems:"center",gap:8}}>
      <div className={`loader ${dark ? "dark": ""}`} style={{width: small?14:20, height: small?14:20}} />
      <span style={{fontSize: small?12:13, color:"var(--muted)"}}>Loading</span>
    </div>
  );
}
