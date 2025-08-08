import React, {useEffect, useState} from "react";
import AddLink from "./components/AddLink";
import LinkList from "./components/LinkList";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

function App(){
  const [token, setToken] = useState(localStorage.getItem("token")||"");
  const [links, setLinks] = useState([]);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  useEffect(()=>{ if(token) fetchLinks(); }, [token]);

  async function fetchLinks(){
    const res = await fetch(API+"/links", { headers: { Authorization: "Bearer "+token }});
    if (res.ok) setLinks(await res.json());
  }
  async function handleSignup(){
    const res = await fetch(API+"/auth/signup", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ email, password: pw })});
    const data = await res.json();
    if (res.ok && data.token){ setToken(data.token); localStorage.setItem("token", data.token); fetchLinks(); }
    else alert(data.error||"Signup failed");
  }
  async function handleLogin(){
    const res = await fetch(API+"/auth/login", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ email, password: pw })});
    const data = await res.json();
    if (res.ok && data.token){ setToken(data.token); localStorage.setItem("token", data.token); fetchLinks(); }
    else alert(data.error||"Login failed");
  }

  async function handleAdd(link){
    setLinks(prev=>[link, ...prev]);
  }
  async function handleDelete(id){
    await fetch(API+"/links/"+id, { method:"DELETE", headers:{ Authorization: "Bearer "+token }});
    setLinks(prev=>prev.filter(l=>l._id!==id));
  }

  return (<div style={{ maxWidth:800, margin:"24px auto", fontFamily:"Arial, sans-serif" }}>
    {!token ? (
      <div style={{ marginBottom:20 }}>
        <h2>Welcome — Link Saver</h2>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={pw} onChange={e=>setPw(e.target.value)} />
        <div style={{ marginTop:8 }}>
          <button onClick={handleSignup}>Sign up</button>
          <button onClick={handleLogin} style={{ marginLeft:8 }}>Log in</button>
        </div>
      </div>
    ) : (
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <h3>Your Links</h3>
          <div>
            <button onClick={()=>{ localStorage.removeItem("token"); setToken(""); setLinks([]); }}>Logout</button>
          </div>
        </div>
        <AddLink onAdd={handleAdd} token={token} />
        <LinkList links={links} onDelete={handleDelete} />
      </div>
    )}
  </div>);
}

export default App;
