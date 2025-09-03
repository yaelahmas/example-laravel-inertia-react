import { Head, Link, useForm, usePage } from "@inertiajs/react";

export default function Edit() {
    const { mahasiswa } = usePage().props;

    const { data, setData, put, errors } = useForm({
        nama: mahasiswa.nama || "",
        nim: mahasiswa.nim || "",
        jurusan: mahasiswa.jurusan || "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("mahasiswa.update", mahasiswa));
    };

    return (
        <div className="container mt-4">
            <Head>
                <title>Edit Mahasiswa</title>
                <meta
                    name="keywords"
                    content="mahasiswa, laravel, inertia, react"
                />
            </Head>

            <h2>Edit Mahasiswa</h2>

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
                    Update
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
