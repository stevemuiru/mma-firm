import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

app.get('/', (req, res) => {
  res.send('mma-firm api is running')
})

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateEnquiry(body) {
  const errors = {}

  if (typeof body.fullName !== 'string' || !body.fullName.trim()) {
    errors.fullName = 'Full name is required'
  }
  if (typeof body.email !== 'string' || !EMAIL_PATTERN.test(body.email)) {
    errors.email = 'A valid email is required'
  }
  if (typeof body.matterDescription !== 'string' || body.matterDescription.trim().length < 15) {
    errors.matterDescription = 'Please describe the matter in at least 15 characters'
  }

  return errors
}

app.post('/api/enquiries', (req, res) => {
  const errors = validateEnquiry(req.body ?? {})

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ errors })
  }

  
  console.log('New enquiry:', req.body)

  res.status(201).json({ message: 'Enquiry received' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})