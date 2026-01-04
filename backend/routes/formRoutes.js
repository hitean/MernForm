const express = require('express')
const Form = require('../models/Form')

const router = express.Router()

 
router.post('/form', async (req, res) => {
  try {
    const { name, email, message } = req.body

    const newForm = new Form({
      name,
      email,
      message,
    })

    await newForm.save()
    console.log('req.body:', req.body)
    console.log('✅ Form data saved successfully[line18 fornRoutes.js]')
    res.status(201).json( {success: true, message:"form submitted"} );
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
})

router.get('/form', (req, res) => {
  res.send('<h1>Form API Running</h1>')
})
module.exports = router