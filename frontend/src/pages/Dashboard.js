import React from "react"

function Dashboard() {

  return (
    <div>

      <h1>Gym Dashboard</h1>

      <div style={{display:"flex", gap:"20px"}}>

        <div style={{background:"#eee", padding:"20px"}}>
          Total Members
        </div>

        <div style={{background:"#eee", padding:"20px"}}>
          Active Members
        </div>

        <div style={{background:"#eee", padding:"20px"}}>
          Revenue
        </div>

      </div>

    </div>
  )
}

export default Dashboard