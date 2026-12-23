// npm install express cors @supabase/supabase-js dotenv
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { createClient } = require('@supabase/supabase-js')

const app = express()
app.use(cors())
app.use(express.json())

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
)

app.post('/forms', async (req, res) => {
  const { title, questions } = req.body

  const { data, error } = await supabase
    .from('forms')
    .insert({ title, questions })
    .select()
    .single()

  if (error) {
    console.error(error)
    return res.status(500).json({ error: error.message })
  }

  res.json(data)
})

app.listen(3001, () => console.log('http://localhost:3001'))