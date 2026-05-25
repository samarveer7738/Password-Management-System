import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid'
import 'react-toastify/dist/ReactToastify.css'

const Manager = () => {

  const ref = useRef()
  const passwordRef = useRef()

  const [form, setform] = useState({
    site: "",
    username: "",
    password: ""
  })

  const [passwordArray, setPasswordArray] = useState([])

  // Load from localStorage
  useEffect(() => {
    let passwords = localStorage.getItem("passwords")
    if (passwords) {
      setPasswordArray(JSON.parse(passwords))
    }
  }, [])

  // Copy text
  const copyText = (text) => {
    navigator.clipboard.writeText(text)
    toast("Copied!", { theme: "dark" })
  }

  // Show/Hide password
  const showPassword = () => {
    if (ref.current.src.includes("eyecross.png")) {
      ref.current.src = "/icons/eye.png"
      passwordRef.current.type = "password"
    } else {
      ref.current.src = "/icons/eyecross.png"
      passwordRef.current.type = "text"
    }
  }

  // Save password
  const savePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

      const newPasswords = [...passwordArray, { ...form, id: uuidv4() }]

      setPasswordArray(newPasswords)
      localStorage.setItem("passwords", JSON.stringify(newPasswords))

      setform({ site: "", username: "", password: "" })

      toast("Password saved!", { theme: "dark" })
    } else {
      toast("Error: Fill all fields!", { theme: "dark" })
    }
  }

  // Delete password
  const deletePassword = (id) => {
    if (confirm("Delete this password?")) {
      const newArr = passwordArray.filter(item => item.id !== id)
      setPasswordArray(newArr)
      localStorage.setItem("passwords", JSON.stringify(newArr))
      toast("Deleted!", { theme: "dark" })
    }
  }

  // Edit password
  const editPassword = (id) => {
    const item = passwordArray.find(i => i.id === id)
    setform(item)
    const newArr = passwordArray.filter(i => i.id !== id)
    setPasswordArray(newArr)
  }

  // Handle input
  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <>
      <ToastContainer />

      {/* Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 
      bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),
      linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] 
      bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto 
        h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
      </div>

      <div className="p-3 md:container md:mx-auto min-h-[88vh]">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-500">&lt;</span>
          Pass
          <span className="text-green-500">OP/&gt;</span>
        </h1>

        <p className="text-green-900 text-lg text-center">
          Your own Password Manager
        </p>

        {/* Input Section */}
        <div className="flex flex-col p-4 gap-6 items-center">

          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border border-green-500 w-full p-3"
            type="text"
            name="site"
          />

          <div className="flex flex-col md:flex-row w-full gap-6">

            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full p-3"
              type="text"
              name="username"
            />

            <div className="relative w-full">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 w-full p-3"
                type="password"
                name="password"
              />

              <span
                className="absolute right-3 top-2 cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  src="/icons/eye.png"
                  className="w-6"
                  alt="eye"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="bg-green-400 hover:bg-green-300 rounded-full px-6 py-2 border border-green-900"
          >
            Save Password
          </button>
        </div>

        {/* Table */}
        <div>
          <h2 className="font-bold text-2xl py-4">Your Passwords</h2>

          {passwordArray.length === 0 && <div>No passwords to show</div>}

          {passwordArray.length !== 0 && (
            <table className="table-auto w-full rounded-md overflow-hidden">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th>Site</th>
                  <th>Username</th>
                  <th>Password</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody className="bg-green-100">
                {passwordArray.map((item) => (
                  <tr key={item.id}>
                    <td className="text-center">
                      <a href={item.site} target="_blank">{item.site}</a>
                    </td>

                    <td className="text-center">{item.username}</td>
                    <td className="text-center">{item.password}</td>

                    <td className="text-center">
                      <button onClick={() => editPassword(item.id)}>✏️</button>
                      <button onClick={() => deletePassword(item.id)}>🗑️</button>
                      <button onClick={() => copyText(item.password)}>📋</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </>
  )
}

export default Manager