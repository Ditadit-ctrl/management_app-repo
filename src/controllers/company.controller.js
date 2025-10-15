const prisma = require("../prisma.js")

class CompanyController {
    static async getCompanys(req, res) {
        try {
            const perusahaan = await prisma.perusahaan.findMany()

            if (!perusahaan) throw new Error("tidak ada data")
            res.status(200).json({ msg: "success", data: perusahaan })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async addCompany(req, res) {
        try {
            const perusahaanValue = req.body.perusahaan

            const perusahaan = await prisma.perusahaan.create({
                data: {
                    perusahaan: perusahaanValue,
                }
            })

            if (!perusahaan) throw new Error("gagal menambahkan data")
            res.status(200).json({ msg: "data berhasil ditambahkan" })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async getCompany(req, res) {
        const id = req.params.id
        try {
            const perusahaan = await prisma.perusahaan.findUnique({
                where: { id: id },
                include: {
                    lokasi: { orderBy: { lokasi: 'asc' } },
                    User: {
                        orderBy: { role: 'asc' }, include: {
                            karyawan: {
                                select: {
                                    name: true,
                                    divisi: true,
                                    lokasi: {select: {lokasi: true, id: true}},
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
                        }
                    }
                },
            })

            if (!perusahaan) throw new Error("data tidak ditemukan")
            res.status(200).json({ msg: "success", data: perusahaan })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async updateCompany(req, res) {
        try {
            const id = req.params.id
            const perusahaanValue = req.body.perusahaan

            const perusahaan = await prisma.perusahaan.update({
                where: { id: id },
                data: {
                    perusahaan: perusahaanValue,
                }
            })

            if (!perusahaan) throw new Error("gagal update data")
            res.status(200).json({ msg: "data berhasil dirubah" })
        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }

    static async deleteCompany(req, res) {
        try {
            const id = req.params.id

            const perusahaan = await prisma.perusahaan.delete({
                where: { id: id }
            })

            if (!perusahaan) throw new Error("gagal hapus data")
            res.status(200).json({ msg: "data berhasil dihapus" })

        } catch (error) {
            res.status(500).json({ msg: error.message })
        }
    }
}

module.exports = CompanyController 