const prisma = require("../prisma.js")
const nodemailer = require("nodemailer")

const FONNTE_TOKEN = process.env.TOKEN_FONNTE // simpan API key di .env

class OtpServices {
    static async sendOtpViaWa(number, userId) {
        // Hapus OTP lama milik user
        await prisma.otp.deleteMany({ where: { userId } })

        // Buat OTP baru
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const expires = new Date(Date.now() + 5 * 60 * 1000) // 5 menit

        await prisma.otp.create({
            data: {
                userId,
                code: otp,
                expiresAt: expires
            }
        })

        const message = `Kode OTP kamu adalah *${otp}*\nBerlaku 5 menit.\nJangan bagikan ke siapa pun!`

        // Kirim via WhatsApp API (Fonnte)
        const res = await fetch("https://api.fonnte.com/send", {
            method: "POST",
            headers: {
                Authorization: FONNTE_TOKEN,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                target: number,
                message: message
            })
        })

        if (!res.ok) {
            const text = await res.text()
            throw new Error(`Gagal kirim OTP: ${text}`)
        }

        return otp
    }

    static async sendOtpViaEmail(email, userId) {
        await prisma.otp.deleteMany({ where: { userId } })

        // Buat OTP baru
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const expires = new Date(Date.now() + 5 * 60 * 1000) // 5 menit
        const emailAdmin = process.env.EMAIL_ADMIN
        const passwordAdmin = process.env.PASSWORD_EMAIL

        await prisma.otp.create({
            data: {
                userId,
                code: otp,
                expiresAt: expires
            }
        })

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: emailAdmin, // ganti
                pass: passwordAdmin   // pakai App Password Gmail
            },
        });

        const res = await transporter.sendMail({
            from: `"Verifikasi OTP" <${emailAdmin}>`,
            to: email,
            subject: "Kode OTP Verifikasi Anda",
            text: `Kode OTP Anda adalah ${otp}. Berlaku selama 5 menit.`,
        });

        if (!res) {
            throw new Error('Gagal kirim OTP')
        }

        return otp
    }

    static async verifyOtp(userId, otp) {
        const record = await prisma.otp.findFirst({ where: { userId } })
        if (!record) throw new Error("OTP tidak ditemukan")
        if (new Date() > record.expiresAt) {
            await prisma.otp.delete({ where: { id: record.id } })
            throw new Error("OTP sudah kadaluarsa")
        }
        if (record.code !== otp) throw new Error("OTP salah")

        // Hapus OTP setelah verifikasi berhasil
        await prisma.otp.delete({ where: { id: record.id } })
        return true
    }
}

module.exports = OtpServices
