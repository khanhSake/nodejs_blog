const express = require('express')
const app = express()
const port = 3000

app.get('/tintuc', (req, res) => {
        var a=1;
        var b=3;
        var c = b + a;

  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
