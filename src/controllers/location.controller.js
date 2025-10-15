const prisma = require("../prisma.js")

class LocationController {
    static async getLocations(req, res) {
        if (req.user.role === "COADMIN") {
            try {
                const lokasi = await prisma.lokasi.findMany({
                    where: { perusahaanId: req.user.perusahaan.id },
                    include: { perusahaan: { select: { perusahaan: true } } },
                    orderBy: { perusahaan: { perusahaan: 'asc' } }
                })
                if (!lokasi) throw new Error("tidak ada data")
                res.status(200).json({ msg: "success", data: lokasi })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const lokasi = await prisma.lokasi.findMany({
                    include: { perusahaan: { select: { perusahaan: true } } },
                    orderBy: { perusahaan: { perusahaan: 'asc' } }
                })
                if (!lokasi) throw new Error("tidak ada data")
                res.status(200).json({ msg: "success", data: lokasi })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }
    }

    static async addLocation(req, res) {
        const lokasiValue = req.body.lokasi
        const perusahaanId = req.body.perusahaanId
        if (req.user.role === "COADMIN") {

            try {

                const lokasi = await prisma.lokasi.create({
                    data: {
                        lokasi: lokasiValue,
                        perusahaanId: req.user.perusahaan.id
                    }
                })

                if (!lokasi) throw new Error("gagal menambahkan data")
                res.status(200).json({ msg: "lokasi berhasil ditambahkan" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const lokasi = await prisma.lokasi.create({
                    data: {
                        lokasi: lokasiValue,
                        perusahaanId: perusahaanId
                    }
                })

                if (!lokasi) throw new Error("gagal menambahkan data")
                res.status(200).json({ msg: "lokasi berhasil ditambahkan" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }

        }
    }

    static async getLocation(req, res) {
        const id = req.params.id
        if (req.user.role === "COADMIN") {
            try {
                const lokasi = await prisma.lokasi.findUnique({
                    where: { id: id, perusahaanId: req.user.perusahaan.id },
                    include: {
                        perusahaan: true, karyawan: {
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
                        }
                    },
                })

                if (!lokasi) throw new Error("data tidak ditemukan")
                res.status(200).json({ msg: "success", data: lokasi })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const lokasi = await prisma.lokasi.findUnique({
                    where: { id: id },
                    include: {
                        perusahaan: true, karyawan: {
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
                    },
                })

                if (!lokasi) throw new Error("data tidak ditemukan")
                res.status(200).json({ msg: "success", data: lokasi })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }

        }
    }

    static async updateLocation(req, res) {
        if (req.user.role === "COADMIN") {
            try {
                const id = req.params.id
                const lokasiValue = req.body.lokasi

                const lokasi = await prisma.lokasi.update({
                    where: { id: id, perusahaanId: req.perusahaan.id },
                    data: {
                        lokasi: lokasiValue,
                    }
                })

                if (!lokasi) throw new Error("gagal update data")
                res.status(200).json({ msg: "berhasil menambahkan lokasi" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const id = req.params.id
                const lokasiValue = req.body.lokasi
                const perusahaanId = req.body.perusahaanId

                const lokasi = await prisma.lokasi.update({
                    where: { id: id },
                    data: {
                        lokasi: lokasiValue,
                        perusahaanId: perusahaanId
                    }
                })

                if (!lokasi) throw new Error("gagal update data")
                res.status(200).json({ msg: "berhasil menambahkan lokasi" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }
    }

    static async deleteLocation(req, res) {
        const id = req.params.id
        if (req.user.role === "COADMIN") {
            try {
                const lokasi = await prisma.lokasi.delete({
                    where: { id: id, perusahaanId: req.user.perusahaan.id }
                })

                if (!lokasi) throw new Error("gagal hapus data")
                res.status(200).json({ msg: "lokasi berhasil dihapus" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        } else {
            try {
                const lokasi = await prisma.lokasi.delete({
                    where: { id: id }
                })

                if (!lokasi) throw new Error("gagal hapus data")
                res.status(200).json({ msg: "lokasi berhasil dihapus" })
            } catch (error) {
                res.status(500).json({ msg: error.message })
            }
        }
    }
}

module.exports = LocationController