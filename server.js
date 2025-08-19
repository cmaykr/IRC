const express = require('express')
const app = express()
const path = require("path");
const cors = require('cors');
const port = 8080

app.use(cors());
app.use(express.static('Website'))

app.get('/', (req, res) => {
  console.log("Hello")
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.get('/chat', (req, res) => {
  return res.sendFile(path.join(__dirname, '/Website/chat.html'))
})


app.post('/send', (req, res) => {
  console.log("Hello")

  res.setHeader('Access-Control-Allow-Headers', '*');
  res.send("Hello");
})

app.post('/connect', (req, res) => {
  console.log("Connecting");

  // res.sendFile(path.join(__dirname, '/Website/chat.html'))
  return res.sendFile(path.join(__dirname, '/Website/chat.html'))
})