import React, {useState} from "react";
const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export default function AddLink({ onAdd, token }){
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  async function save(){
    setLoading(true);
    const res = await fetch(API+"/links", { method:"POST", headers:{ "Content-Type":"application/json", Authorization: "Bearer "+token }, body: JSON.stringify({ url })});
    const data = await res.json();
    setLoading(false);
    if (res.ok) { onAdd(data); setUrl(""); }
    else alert(data.error||"Failed");
  }
  return (<div style={{ marginTop:12, marginBottom:12 }}>
    <input style={{ width: "70%" }} placeholder="https://example.com/article" value={url} onChange={e=>setUrl(e.target.value)} />
    <button onClick={save} disabled={loading} style={{ marginLeft:8 }}>{loading ? "Saving..." : "Save"}</button>
  </div>);
}
