// PENGATURAN CORS
const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
};

// FORMAT RESPONS JSON
function responseJSON(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            ...corsHeaders,
            "Content-Type": "application/json"
        }
    });
}

// VALIDASI DATA MAHASISWA
function validasiData(data) {
    if (!data || typeof data !== "object") {
        return false;
    }

    const kolomWajib = [
        "nama",
        "nim",
        "tanggal",
        "alamat",
        "jurusan",
        "hp",
        "email",
        "orangTua"
    ];

    return kolomWajib.every(kolom =>
        typeof data[kolom] === "string" &&
        data[kolom].trim() !== ""
    );
}

// API UTAMA
export default {
    async fetch(request, env) {

        // MENANGANI PERMINTAAN CORS
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: corsHeaders
            });
        }

        try {
            const url = new URL(request.url);
            const path = url.pathname;

            // MEMERIKSA KONEKSI DATABASE
            if (!env.DB) {
                return responseJSON({
                    status: "error",
                    message: "Database belum terhubung."
                }, 500);
            }

            // MENAMPILKAN DAN MENCARI DATA MAHASISWA
            if (
                path === "/api/mahasiswa" &&
                request.method === "GET"
            ) {
                const kataKunci =
                    url.searchParams.get("q") || "";

                const polaPencarian = "%" + kataKunci + "%";

                const hasil = await env.DB.prepare(
                    "SELECT * FROM mahasiswa WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC"
                ).bind(
                    polaPencarian,
                    polaPencarian
                ).all();

                return responseJSON({
                    status: "success",
                    data: hasil.results
                });
            }

            // MENAMBAHKAN DATA MAHASISWA
            if (
                path === "/api/mahasiswa" &&
                request.method === "POST"
            ) {
                const data = await request.json();

                if (!validasiData(data)) {
                    return responseJSON({
                        status: "error",
                        message: "Semua kolom wajib diisi."
                    }, 400);
                }

                await env.DB.prepare(
                    "INSERT INTO mahasiswa (nama, nim, tanggal_lahir, alamat, jurusan, no_hp, email, nama_orang_tua) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
                ).bind(
                    data.nama.trim(),
                    data.nim.trim(),
                    data.tanggal.trim(),
                    data.alamat.trim(),
                    data.jurusan.trim(),
                    data.hp.trim(),
                    data.email.trim(),
                    data.orangTua.trim()
                ).run();

                return responseJSON({
                    status: "success",
                    message: "Data mahasiswa berhasil disimpan."
                }, 201);
            }

            // MENGAMBIL ID DARI URL
            const cocok = path.match(
                /^\/api\/mahasiswa\/(\d+)$/
            );

            if (cocok) {
                const id = Number(cocok[1]);

                // MENGEDIT DATA MAHASISWA
                if (request.method === "PUT") {
                    const data = await request.json();

                    if (!validasiData(data)) {
                        return responseJSON({
                            status: "error",
                            message: "Semua kolom wajib diisi."
                        }, 400);
                    }

                    const hasil = await env.DB.prepare(
                        "UPDATE mahasiswa SET nama = ?, nim = ?, tanggal_lahir = ?, alamat = ?, jurusan = ?, no_hp = ?, email = ?, nama_orang_tua = ? WHERE id = ?"
                    ).bind(
                        data.nama.trim(),
                        data.nim.trim(),
                        data.tanggal.trim(),
                        data.alamat.trim(),
                        data.jurusan.trim(),
                        data.hp.trim(),
                        data.email.trim(),
                        data.orangTua.trim(),
                        id
                    ).run();

                    if (hasil.meta.changes === 0) {
                        return responseJSON({
                            status: "error",
                            message: "Data mahasiswa tidak ditemukan."
                        }, 404);
                    }

                    return responseJSON({
                        status: "success",
                        message: "Data mahasiswa berhasil diperbarui."
                    });
                }

                // MENGHAPUS DATA MAHASISWA
                if (request.method === "DELETE") {
                    const hasil = await env.DB.prepare(
                        "DELETE FROM mahasiswa WHERE id = ?"
                    ).bind(id).run();

                    if (hasil.meta.changes === 0) {
                        return responseJSON({
                            status: "error",
                            message: "Data mahasiswa tidak ditemukan."
                        }, 404);
                    }

                    return responseJSON({
                        status: "success",
                        message: "Data mahasiswa berhasil dihapus."
                    });
                }
            }

            // JIKA ALAMAT API TIDAK DITEMUKAN
            return responseJSON({
                status: "error",
                message: "Alamat API tidak ditemukan."
            }, 404);

        } catch (error) {
            return responseJSON({
                status: "error",
                message: error.message
            }, 500);
        }
    }
};