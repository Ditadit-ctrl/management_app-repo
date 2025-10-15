const prisma = require('../prisma.js')
const { generatedQRCode, generateQRCodeBuffer } = require('../services/qrcode.services.js')
const bcrypt = require('bcrypt')
const archiver = require('archiver')

class UserController {
    static async getUsers(req, res) {
        if (req.user.role === "COADMIN") {
            try {
                const user = await prisma.user.findMany({
                    where: { perusahaanId: req.user.perusahaan.id },
                    orderBy: { role: "asc" },
                    select: {
                        id: true,
                        username: true,
                        email: true,
                        number: true,
                        role: true,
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
                        perusahaan: true
                    },
                })

                res.status(200).json({ message: "success", data: user })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const user = await prisma.user.findMany({
                    orderBy: { role: "asc" },
                    select: {
                        id: true,
                        username: true,
                        email: true,
                        number: true,
                        role: true,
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
                        perusahaan: true
                    }
                })
                if (!user) throw new Error("data belum ada")
                res.status(200).json({ message: "success", data: user })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }
    }

    static async addUser(req, res) {
        const {
            username,
            password,
            email,
            number,
            role,
            perusahaanId,
            lokasiId,
            divisi,
            jabatan,
            name,
            jenis_kelamin,
            tempat_lahir,
            tanggal_lahir,
            status,
            anak,
            pendidikan,
            alamat,
            tanggal_menjabat,
            tanggal_masuk,
        } = req.body
        const hashed = await bcrypt.hash(password, 10)
        if (!perusahaanId) throw new Error("mohon masukan perusahaan")
        if (!lokasiId) throw new Error("mohon masukan lokasi")
        if (req.user.role === "COADMIN") {
            try {
                const result = await prisma.$transaction(async (tx) => {
                    const user = await tx.user.create({
                        data: {
                            username: username,
                            password: hashed,
                            email: email,
                            number: number,
                            perusahaanId: req.user.perusahaan.id,
                        }
                    })

                    const lokasi = await tx.lokasi.findfirst({
                        where: { id: lokasiId, perusahaanId: user.perusahaanId }
                    })

                    if (!lokasi) throw new Error("lokasi tidak ada dalam perusahaan")

                    const karyawan = await tx.karyawan.create({
                        data: {
                            userId: user.id,
                            lokasiId: lokasi.id,
                            divisi: divisi,
                            jabatan: jabatan,
                            name: name,
                            jenis_kelamin: jenis_kelamin,
                            tempat_lahir: tempat_lahir,
                            tanggal_lahir: new Date(tanggal_lahir),
                            status: status,
                            anak: anak,
                            pendidikan: pendidikan,
                            alamat: alamat,
                            tanggal_menjabat: new Date(tanggal_menjabat),
                            tanggal_masuk: new Date(tanggal_masuk),
                        }
                    })
                    return { user, karyawan }
                })
                if (!result) throw new Error("user gagal ditambahkan")
                res.status(200).json({ msg: "user berhasil ditambahkan" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const result = await prisma.$transaction(async (tx) => {
                    const user = await tx.user.create({
                        data: {
                            username: username,
                            password: hashed,
                            email: email,
                            number: number,
                            perusahaanId: perusahaanId,
                            role: role,
                        }
                    })

                    const lokasi = await tx.lokasi.findUnique({
                        where: { id: lokasiId, perusahaanId: user.perusahaanId }
                    })

                    if (!lokasi) throw new Error("lokasi tidak ada dalam perusahaan")

                    const karyawan = await tx.karyawan.create({
                        data: {
                            userId: user.id,
                            lokasiId: lokasi.id,
                            divisi: divisi,
                            jabatan: jabatan,
                            name: name,
                            jenis_kelamin: jenis_kelamin,
                            tempat_lahir: tempat_lahir,
                            tanggal_lahir: tanggal_lahir ? new Date(tanggal_lahir) : undefined,
                            status: status,
                            anak: anak,
                            pendidikan: pendidikan,
                            alamat: alamat,
                            tanggal_menjabat: tanggal_menjabat ? new Date(tanggal_menjabat) : undefined,
                            tanggal_masuk: tanggal_masuk ? new Date(tanggal_masuk) : undefined,
                        }
                    })
                    return { user, karyawan }
                })
                if (!result) throw new Error("user gagal ditambahkan")
                res.status(200).json({ msg: "user berhasil ditambahkan" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }
    }

    static async getUser(req, res) {
        const id = req.params.id
        if (req.user.role === "COADMIN" || req.user.role === "ADMIN") {
            try {
                const user = await prisma.user.findUnique({
                    where: { id: id },
                    select: {
                        id: true,
                        username: true,
                        email: true,
                        number: true,
                        role: true,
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
                        perusahaan: true,
                    }
                })

                const QR = await generatedQRCode(id)

                if (!user) throw new Error("data tidak ditemukan")

                res.status(200).json({ msg: "success", data: user, QR: QR })
            } catch (error) {
                console.log(error)
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const user = await prisma.user.findUnique({
                    where: { id: id },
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
                        perusahaan: true,
                    }
                })

                if (!user) throw new Error("data tidak ditemukan")

                res.status(200).json({ msg: "success", data: user })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }
    }

    static async downloadQRCode(req, res) {
        const id = req.params.id
        try {

            const user = await prisma.user.findUnique({
                where: { id: id },
                include: { karyawan: true, perusahaan: true, }
            })

            const buffer = await generateQRCodeBuffer(user.id)

            res.setHeader('Content-Type', 'application/octet-stream') // ini paksa browser download
            res.setHeader('Content-Disposition', `attachment; filename="qrcode-${user.karyawan.name}.png"`)
            res.send(buffer)
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async downloadQRCodes(req, res) {
        const ids = req.body.ids

        if (!ids || !Array.isArray(ids) || ids.length === 0) throw new Error("data harus berupa array")
        try {
            const users = await prisma.user.findMany({
                where: { id: { in: ids } }
            })
            res.setHeader('Content-Type', 'application/zip') // ini paksa browser download
            res.setHeader('Content-Disposition', `attachment; filename="qrcode-zip.zip"`)

            const archive = archiver("zip", { zlib: { level: 9 } })
            archive.pipe(res)

            for (const user of users) {
                const buffer = await generateQRCodeBuffer(user.id)
                const safeName = user.username.replace(/[^a-z0-9]/gi, "_")
                archive.append(buffer, { name: `qrcode-${safeName}.png` })
            }

            await archive.finalize()
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }

    }

    static async updateUser(req, res) {
        const { id } = req.params
        const {
            username,
            password,
            email,
            number,
            role,
            perusahaanId,
            lokasiId,
            divisi,
            jabatan,
            name,
            jenis_kelamin,
            tempat_lahir,
            tanggal_lahir,
            status,
            anak,
            pendidikan,
            alamat,
            tanggal_menjabat,
            tanggal_masuk,
        } = req.body

        if (req.user.role === "BASIC") {
            try {
                if (req.user.id !== id) throw new Error("tidak bisa merubah data")

                const user = await prisma.user.update({
                    where: { id: req.user.id, perusahaanId: req.user.perusahaan.id },
                    data: {
                        username: username,
                        password: password ? await bcrypt.hash(password, 10) : undefined,
                        email: email,
                        number: number,
                        perusahaanId: perusahaanId,
                    }
                })

                if (!user) throw new Error("data gagal dirubah")
                res.status(200).json({ msg: "data berhasil dirubah" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else if (req.user.role === "COADMIN") {
            try {
                const existingUser = await prisma.user.findUnique({
                    where: {
                        id: id,
                        perusahaanId: req.user.perusahaan.id
                    },
                    include: { karyawan: true }
                });

                if (!existingUser) throw new Error("user tidak dalam perusahaan yang sama")

                const user = await prisma.user.update({
                    where: { id: id, perusahaanId: req.user.perusahaan.id },
                    data: {
                        username: username,
                        password: password ? await bcrypt.hash(password, 10) : undefined,
                        email: email,
                        number: number,
                        perusahaanId: perusahaanId,
                    }
                })

                const lokasi = await prisma.lokasi.findFirst({
                    where: { id: lokasiId, perusahaanId: existingUser.perusahaanId }
                })

                if (!lokasi) throw new Error("lokasi tidak ada dalam perusahaan")

                const data = {
                    userId: id,
                    lokasiId: lokasiId ? lokasi.id : undefined,
                    divisi: divisi,
                    jabatan: jabatan,
                    name: name,
                    jenis_kelamin: jenis_kelamin,
                    tempat_lahir: tempat_lahir,
                    tanggal_lahir: tanggal_lahir ? new Date(tanggal_lahir) : undefined,
                    status: status,
                    anak: anak,
                    pendidikan: pendidikan,
                    alamat: alamat,
                    tanggal_menjabat: tanggal_menjabat ? new Date(tanggal_menjabat) : undefined,
                    tanggal_masuk: tanggal_masuk ? new Date(tanggal_masuk) : undefined,
                }
                let karyawan
                if (existingUser.karyawan === null && data.divisi) {
                    karyawan = await prisma.karyawan.create({
                        data: data
                    })
                    if (!user || !karyawan) throw new Error("gagal update data")
                } else if (existingUser.karyawan !== null) {
                    karyawan = await prisma.karyawan.update({
                        where: { userId: id },
                        data: data
                    })
                    if (!user || !karyawan) throw new Error("gagal update data")
                }

                if (!user) throw new Error("gagal update data")
                res.status(200).json({ msg: "data berhasil dirubah" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const existingUser = await prisma.user.findUnique({
                    where: {
                        id: id,
                    },
                    include: { karyawan: true }
                });

                if (!existingUser) throw new Error("user tidak ditemukan")

                const user = await prisma.user.update({
                    where: { id: id },
                    data: {
                        username: username,
                        password: password ? await bcrypt.hash(password, 10) : undefined,
                        email: email,
                        number: number,
                        perusahaanId: perusahaanId,
                        role: role
                    }
                })
                let lokasi
                if (existingUser.perusahaanId !== null) {
                    lokasi = await prisma.lokasi.findFirst({
                        where: { id: lokasiId, perusahaanId: existingUser.perusahaanId }
                    })
                    if (!lokasi) throw new Error("lokasi tidak ada dalam perusahaan")
                }

                const data = {
                    userId: id,
                    lokasiId: lokasiId ? lokasi.id : undefined,
                    divisi: divisi,
                    jabatan: jabatan,
                    name: name,
                    jenis_kelamin: jenis_kelamin,
                    tempat_lahir: tempat_lahir,
                    tanggal_lahir: tanggal_lahir ? new Date(tanggal_lahir) : undefined,
                    status: status,
                    anak: anak,
                    pendidikan: pendidikan,
                    alamat: alamat,
                    tanggal_menjabat: tanggal_menjabat ? new Date(tanggal_menjabat) : undefined,
                    tanggal_masuk: tanggal_masuk ? new Date(tanggal_masuk) : undefined,
                }
                let karyawan
                if (existingUser.karyawan === null && data.divisi) {
                    karyawan = await prisma.karyawan.create({
                        data: data
                    })
                    if (!user || !karyawan) throw new Error("gagal update data")
                } else if (existingUser.karyawan !== null) {
                    karyawan = await prisma.karyawan.update({
                        where: { userId: id },
                        data: data
                    })
                    if (!user || !karyawan) throw new Error("gagal update data")
                }

                if (!user) throw new Error("gagal update data")
                res.status(200).json({ msg: "data berhasil dirubah" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }
    }

    static async deleteUser(req, res) {
        const id = req.params.id
        if (req.user.role === "COADMIN") {
            try {

                const user = await prisma.user.delete({
                    where: { id: id, perusahaanId: req.user.perusahaan.id }
                });

                if (!user) throw new Error("gagal hapus data")
                res.status(200).json({ msg: "data berhasil dihapus" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const user = await prisma.user.delete({
                    where: { id: id }
                });

                if (!user) throw new Error("gagal hapus data")
                res.status(200).json({ msg: "data berhasil dihapus" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }

    }
}

module.exports = UserController