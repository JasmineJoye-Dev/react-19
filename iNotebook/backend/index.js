const ConnectToMongo=require('./db');
ConnectToMongo();
const express = require('express');
const app = express();
const port = 3000;
app.use(express.json())
// app.get('/signup', (req, res) => {
//   res.send('Hello jasmine signup!');
// });
// app.get('/login', (req, res) => {
//   res.send('Hello harry login!');
// });
app.use('/app/auth',require('./Routes/auth.js'))
app.use('/app/notes',require('./Routes/notes.js'))

app.listen(port, () => {
  console.log(`Example app listening at http://localhost: ${port}`);
});