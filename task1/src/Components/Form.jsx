import { useState } from "react"

export const Form = () => {

  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [dept, setDept] = useState("")
  const [email, setEmail] = useState("")

  const [arr, setarr] = useState([])
  const [editIndex, setEditIndex] = useState(null)
  const [msg, setMsg] = useState("")

  const handleAdd = () => {
    if (editIndex !== null) {
      const newArr = arr.map((item, i) =>
        i === editIndex
          ? { Fullname: name, Personage: age, Department: dept, EmailId: email }
          : item
      )
      setarr(newArr)
      setEditIndex(null)
      setMsg("Data Updated Successfully ")
    } else {
      setarr([
        ...arr,
        { Fullname: name, Personage: age, Department: dept, EmailId: email }
      ])
      setMsg("Data Added Successfully ")
    }

    setName("")
    setAge("")
    setDept("")
    setEmail("")

  }

  const Delete = (i) => {
    setarr(arr.filter((_, index) => index !== i))
    setMsg("Data Deleted Successfully ")

  }

  const Update = (i) => {
    const data = arr[i]
    setName(data.Fullname)
    setAge(data.Personage)
    setDept(data.Department)
    setEmail(data.EmailId)
    setEditIndex(i)
  }

  return (
    <center>
      <h2>Student Form</h2>

      Name:<input placeholder="Name" value={name} onChange={e => setName(e.target.value)} /><br/><br/>
      Age: <input placeholder="Age" value={age} onChange={e => setAge(e.target.value)} /><br/><br/>
      Department:<input placeholder="Department" value={dept} onChange={e => setDept(e.target.value)} /><br/><br/>
      Email ID: <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/><br/>

      <button onClick={handleAdd}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <br/><br/>

      {msg && <h4 style={{color:"green"}}>{msg}</h4>}

      {arr.length > 0 && (
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Dept</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {arr.map((item, i) => (
              <tr key={i}>
                <td>{item.Fullname}</td>
                <td>{item.Personage}</td>
                <td>{item.Department}</td>
                <td>{item.EmailId}</td>
                <td>
                  <button onClick={() => Update(i)}>Update</button>
                  <button onClick={() => Delete(i)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </center>
  )
}
