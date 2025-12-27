export default function documentation_news() {
  return (
    <div className="min-h-screen bg-gray-200 pt-32">
      {/* Header */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        <h1 className="text-2xl font-bold">News and Documentation </h1>
        <p className="text-gray-600">Ini adalah berita dan dokumentasi.</p>
      </div>
      {/* Content */}
      <div className="mx-auto max-w-5xl px-6 pb-10">
        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-gray-700">
            Konten warta jemaat akan ditampilkan di sini (list, pdf, berita, dsb).
          </p>
        </div>
      </div>
    </div>
  );
}
