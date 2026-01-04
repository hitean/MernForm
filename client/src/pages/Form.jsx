import React, { useState } from 'react'
import axios from 'axios'

function Form() {

const [status, setStatus] = useState("");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    try {
    e.preventDefault()
    const res= await axios.post('http://localhost:5000/api/form', formData)
    
    console.log('Form submitted:', formData)
 

    if (res.data.success) {
      setStatus(res.data.message);
    }
  } catch (error) { console.log("Message " + error)} };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 bg-gray-900 p-6 rounded-lg shadow-lg space-y-4"
    >
      <div>
        <label className="block text-gray-300 mb-1">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded"
        />
      </div>

      <div>
        <label className="block text-gray-300 mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded"
        />
      </div>

      <div>
        <label className="block text-gray-300 mb-1">Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Submit
      </button>

    
 <h1 className='text-white text-center ' >{status}</h1>
    </form>
  )
}

export default Form
