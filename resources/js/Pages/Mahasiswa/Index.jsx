import { Head, Link, usePage } from "@inertiajs/react";

export default function Index() {
    const { mahasiswas, flash } = usePage().props;

    return (
        <div className="container mt-4">
            <Head>
                <title>Data Mahasiswa</title>
                <meta
                    name="description"
                    content="CRUD mahasiswa dengan Laravel + Inertia + react"
                />
                <meta
                    name="keywords"
                    content="mahasiswa, laravel, inertia, react"
                />
            </Head>

            <h2>Data Mahasiswa</h2>

            {flash.success && (
                <div className="alert alert-success">{flash.success}</div>
            )}

            {flash.error && (
                <div className="alert alert-danger">{flash.error}</div>
            )}

            <Link
                href={route("mahasiswa.create")}
                className="btn btn-primary mb-3"
            >
                Tambah Data
            </Link>

            <table className="table table-bordered">
                <thead className="table-light">
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>NIM</th>
                        <th>Jurusan</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {mahasiswas.data.map((mahasiswa, index) => (
                        <tr key={mahasiswa.id}>
                            <td>{mahasiswas.from + index}</td>
                            <td>{mahasiswa.nama}</td>
                            <td>{mahasiswa.nim}</td>
                            <td>{mahasiswa.jurusan}</td>
                            <td>
                                <Link
                                    href={route("mahasiswa.edit", mahasiswa)}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>
                                <Link
                                    as="button"
                                    method="delete"
                                    href={route("mahasiswa.destroy", mahasiswa)}
                                    className="btn btn-danger btn-sm"
                                    onClick={(e) => {
                                        if (!confirm("Yakin hapus?"))
                                            e.preventDefault();
                                    }}
                                >
                                    Hapus
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Pagination */}
            <nav>
                <ul className="pagination">
                    {mahasiswas.links.map((link, i) => (
                        <li
                            key={i}
                            className={`page-item
                ${link.active ? "active" : ""}
                ${link.url === null ? "disabled" : ""}`}
                        >
                            <Link
                                href={link.url || "#"}
                                className="page-link"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                preserveScroll
                            />
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
