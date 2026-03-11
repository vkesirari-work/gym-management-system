import React, { useEffect, useState } from "react"
import API from "../services/api"

function Members() {

  const [members,setMembers] = useState([])

  const [name,setName] = useState("")
  const [phone,setPhone] = useState("")

  useEffect(()=>{
    fetchMembers()
  },[])

  const fetchMembers = async () => {
    const res = await API.get("/members")
    setMembers(res.data)
  }

  const addMember = async (e) => {
    e.preventDefault()

    await API.post("/members",{
      name,
      phone
    })

    setName("")
    setPhone("")

    fetchMembers()
  }

  return (

    <div>

      <h1>Members</h1>

      <form onSubmit={addMember} style={{marginBottom:"20px"}}>

        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />

        <button type="submit">Add Member</button>

      </form>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Join Date</th>
          </tr>
        </thead>

        <tbody>

          {members.map(m => (

            <tr key={m._id}>
              <td>{m.name}</td>
              <td>{m.phone}</td>
              <td>{new Date(m.joinDate).toLocaleDateString()}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )
}

export default Members