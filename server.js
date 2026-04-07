const express = require('express');
const app = express();

app.use(express.json());

let data = [];

// GET (read data)
app.get('/get', (req, res) => {
  res.json(data);
});

// POST (add data)
app.post('/post', (req, res) => {
  const item = req.body;
  data.push(item);
  res.send("Data added");
});

// DELETE (remove data)
app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;
  data = data.filter((item, index) => index != id);
  res.send("Data deleted");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});