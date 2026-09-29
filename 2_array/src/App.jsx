import { useState } from "react"
import CreateUser from "./components/CreateUser"
import UserList from "./components/UserList"
import { useRef } from "react"



function App() {
  const [inputs, setInputs] = useState({
    userid: "",
    name: "",
    email: ""
  })

  const { userid, name, email } = inputs

  const [users, setUsers] = useState([
    {
      id: 1,
      userid: "apple",
      name: "김사과",
      email: "student-f6bcd818@example.com",
      select: true
    },
    {
      id: 2,
      userid: "banana",
      name: "반하나",
      email: "student-ac8d6b5a@example.com",
      select: false
    },
    {
      id: 3,
      userid: "orange",
      name: "오렌지",
      email: "student-d4054f12@example.com",
      select: false
    },
    {
      id: 4,
      userid: "melon",
      name: "이메론",
      email: "student-c634a1dd@example.com",
      select: false
    }
  ])

  const onChange = (e) => {
    const { name, value } = e.target
    setInputs({
      ...inputs,
      [name]: value
    })
  }

  const nextId = useRef(5)


  const onCreate = () => {
    const user = {
      id: nextId.current,
      userid,
      name,
      email
    }

    setUsers([...users, user])

    setInputs({
      userid: "",
      name: "",
      email: ""
    })

    nextId.current += 1
  }

  const onRemove = (id) => {
    setUsers(users.filter((user) => user.id !== id))
  }

  const onToggle = (id) => {
    setUsers(
      users.map((user) => user.id === id ? { ...user, select: !user.select } : user)
    )
  }


  return (
    <>
      <CreateUser userid={userid} name={name} email={email} onChange={onChange} onCreate={onCreate}></CreateUser>
      <UserList users={users} onRemove={onRemove} onToggle={onToggle}></UserList>
    </>

  )
}


export default App