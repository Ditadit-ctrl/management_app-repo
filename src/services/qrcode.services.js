const qrcode = require('qrcode')

class QRCodeService {
    static async generatedQRCode(id) {
        try {
            const url = await qrcode.toDataURL(id, {
                width: 500,
            })  // tidak pakai callback
            return url
        } catch (err) {
            console.error('Error generating QR:', err)
            throw err
        }
    }

    static async generateQRCodeBuffer(id) {
        try {
            const buffer = await qrcode.toBuffer(id, {
                width:500,
            }) // hasil dalam bentuk file buffer PNG
            return buffer
        } catch (err) {
            console.error('Error generating QR:', err)
            throw err
        }
    }
}

module.exports = QRCodeService
