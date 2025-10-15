const prisma = require('../prisma.js')

class AuthMiddleware {
    static async authenticate(req, res, next) {
        const token = req.cookies.session_token

        if (!token) return res.status(401).json({ msg: "tidak ada sesi login" })

        const session = await prisma.session.findFirst({
            where: { token: token },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        email: true,
                        number: true,
                        karyawan: {
                            select: {
                                name: true,
                                divisi: true,
                                lokasi: { select: { lokasi: true, id: true } },
                                jabatan: true,
                                tanggal_masuk: true,
                                tanggal_menjabat: true,
                                tempat_lahir: true,
                                tanggal_lahir: true,
                                jenis_kelamin: true,
                                alamat: true,
                                pendidikan: true,
                                status: true,
                                anak: true
                            }
                        },
                        number: true,
                        perusahaan: true,
                        role: true
                    }
                }
            }
        })

        if (!session) return res.status(401).json({ msg: "sesi login anda tidak valid" })

        if (session.expiresAt < new Date(Date.now())) {
            await prisma.session.delete({ where: { id: session.id } })
            res.clearCookie('session_token')
            return res.status(401).json({ msg: "sesi login telah kadaluwarsa" })
        }

        req.user = session.user
        next()
    }

    static async adminOnly(req, res, next) {
        const role = req.user.role

        if (!role || role === "BASIC") return res.status(401).json({ msg: "anda tidak diijinkan" })
        next()
    }

    static async superAdmin(req, res, next) {
        const role = req.user.role

        if (!role || role === "BASIC" || role === "COADMIN") return res.status(401).json({ msg: "anda tidak diijinkan" })
        next()
    }
}

module.exports = AuthMiddleware 