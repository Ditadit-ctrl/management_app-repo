const app = require('./server.js')

const port = process.env.PORT

app.listen(port, () => {
  console.log(`app listening on port ${port}`)
})

// var QRCode = require('qrcode')

// QRCode.toDataURL('I am a pony!', function (err, url) {
//   console.log(url)
// })

// module.exports = QRCode