import { Head, Link, useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, errors } = useForm({
        nama: "",
        nim: "",
        jurusan: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("mahasiswa.store"));
    };

    return (
        <div className="container mt-4">
            <Head>
                <title>Tambah Mahasiswa</title>
                <meta
                    name="keywords"
                    content="mahasiswa, laravel, inertia, react"
                />
            </Head>

            <h2>Tambah Mahasiswa</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Nama</label>
                    <input
                        type="text"
                        className={`form-control ${
                            errors.nama ? "is-invalid" : ""
                        }`}
                        value={data.nama}
                        onChange={(e) => setData("nama", e.target.value)}
                    />
                    {errors.nama && (
                        <div className="invalid-feedback">{errors.nama}</div>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label">NIM</label>
                    <input
                        type="text"
                        className={`form-control ${
                            errors.nim ? "is-invalid" : ""
                        }`}
                        value={data.nim}
                        onChange={(e) => setData("nim", e.target.value)}
                    />
                    {errors.nim && (
                        <div className="invalid-feedback">{errors.nim}</div>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label">Jurusan</label>
                    <input
                        type="text"
                        className={`form-control ${
                            errors.jurusan ? "is-invalid" : ""
                        }`}
                        value={data.jurusan}
                        onChange={(e) => setData("jurusan", e.target.value)}
                    />
                    {errors.jurusan && (
                        <div className="invalid-feedback">{errors.jurusan}</div>
                    )}
                </div>

                <button type="submit" className="btn btn-success me-2">
                    Simpan
                </button>

                <Link
                    href={route("mahasiswa.index")}
                    className="btn btn-danger"
                >
                    Batal
                </Link>
            </form>
        </div>
    );
}
