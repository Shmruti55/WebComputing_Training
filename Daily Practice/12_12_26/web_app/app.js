const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send("<h1 style= 'color:red'>Hello world!</h1>")
})

app.get('/about', (req, res) => {
  res.send("
    <h1>About Us </h1>
    <p> About our institution</p>")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})