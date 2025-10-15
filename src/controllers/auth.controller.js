const prisma = require('../prisma.js')
const crypto = require('crypto')
const bcrypt = require('bcrypt')
const OtpServices = require('../services/otp.services.js')

class AuthController {
    static async login(req, res) {
        const username = req.body.username
        const id = req.body.id
        const password = req.body.password
        try {
            let user = await prisma.user.findUnique({ where: { username: username } })
            if (!username) {
                user = await prisma.user.findUnique({ where: { id: id } })
            }

            if (!user) throw new Error("user tidak ditemukan")

            const match = await bcrypt.compare(password, user.password)

            if (!match) throw new Error("password yang anda masukan salah")

            await prisma.session.deleteMany({ where: { userId: user.id } })

            const token = crypto.randomUUID()
            const expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)

            await prisma.session.create({ data: { token: token, userId: user.id, expiresAt: expires } })
            res.cookie("session_token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                expires: expires
            })

            res.json({ msg: "Login Berhasil" })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async profill(req, res) {
        const profill = req.user
        try {
            res.status(200).json({ msg: "success", data: profill })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async logout(req, res) {
        const token = req.cookies.session_token
        try {
            if (!token) throw new Error("tidak ada sesi")

            const session = await prisma.session.deleteMany({ where: { token: token } })
            if (session.count === 0) console.log('data tidak dihapus')

            res.clearCookie("session_token")
            res.status(200).json({ msg: "Logout berhasil" })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async getOtpViaWa(req, res) {
        const { id, username, number } = req.body
        try {
            let user = await prisma.user.findUnique({ where: { username } })
            if (!username) user = await prisma.user.findUnique({ where: { id } })
            if (!user) throw new Error("User tidak ditemukan")
            if (number !== user.number) throw new Error("Nomor tidak sama dengan data")
            const existingOtp = await prisma.otp.findUnique({ where: { userId: user.id } })
            if (existingOtp) {
                const diff = (Date.now() - new Date(existingOtp.createdAt).getTime()) / 1000 // detik
                if (diff < 120) { // kurang dari 1 menit
                    return res.status(429).json({ msg: `Tunggu ${Math.ceil(120 - diff)} detik sebelum meminta OTP lagi` })
                }
            }

            await OtpServices.sendOtpViaWa(user.number, user.id)
            res.status(200).json({ msg: "OTP telah dikirim ke nomor Anda" })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async getOtpViaEmail(req, res) {
        const { id, username, email } = req.body
        try {
            let user = await prisma.user.findUnique({ where: { username } })
            if (!username) user = await prisma.user.findUnique({ where: { id } })
            if (!user) throw new Error("User tidak ditemukan")
            if (email !== user.email) throw new Error("Email tidak sama dengan data")
            const existingOtp = await prisma.otp.findUnique({ where: { userId: user.id }})
            if (existingOtp) {
                const diff = (Date.now() - new Date(existingOtp.createdAt).getTime()) / 1000 // detik
                if (diff < 120) { // kurang dari 1 menit
                    return res.status(429).json({ msg: `Tunggu ${Math.ceil(120 - diff)} detik sebelum meminta OTP lagi` })
                }
            }

            await OtpServices.sendOtpViaEmail(user.email, user.id)
            res.status(200).json({ msg: "OTP telah dikirim ke Email Anda" })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async verifyOtp(req, res) {
        const { id, username, otp } = req.body
        try {
            let user = await prisma.user.findUnique({ where: { username } })
            if (!username) user = await prisma.user.findUnique({ where: { id } })
            if (!user) throw new Error("User tidak ditemukan")

            await OtpServices.verifyOtp(user.id, otp)

            // Setelah OTP valid → buat session
            await prisma.session.deleteMany({ where: { userId: user.id } })

            const token = crypto.randomUUID()
            const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

            await prisma.session.create({
                data: { token, userId: user.id, expiresAt: expires }
            })

            res.cookie("session_token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                expires,
            })

            res.json({ msg: "Verifikasi OTP berhasil, login sukses" })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }
}

module.exports = AuthController