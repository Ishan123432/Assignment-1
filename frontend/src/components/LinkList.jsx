import React from "react";

export default function LinkList({ links, onDelete }){
  if (!links.length) return <p>No links yet.</p>;
  return (<div>
    {links.map(link => (
      <div key={link._id} style={{ padding:12, border:"1px solid #eee", marginBottom:8, borderRadius:6 }}>
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <div>
            <a href={link.url} target="_blank" rel="noreferrer"><strong>{link.title || link.url}</strong></a>
            <div style={{ marginTop:6, color:"#444" }}>{link.summary ? link.summary.slice(0,300) : "No summary available."}</div>
            <div style={{ marginTop:6, fontSize:12, color:"#888" }}>{new Date(link.createdAt).toLocaleString()}</div>
          </div>
          <div>
            <button onClick={()=>onDelete(link._id)}>Delete</button>
          </div>
        </div>
      </div>
    ))}
  </div>);
}
