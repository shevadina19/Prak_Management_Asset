import { useState } from 'react'
import './App.css'

// 1. Data Awal Barang (Minimal 10 item sesuai instruksi tugas)
const initialDataBarang = [
  { id: 1, kode: 'KMP-001', nama: 'Laptop ASUS Vivobook 14', kategori: 'Komputer', jumlah: 10, hargaSatuan: 8500000 },
  { id: 2, kode: 'KMP-002', nama: 'PC Desktop Lenovo ThinkCentre', kategori: 'Komputer', jumlah: 8, hargaSatuan: 7200000 },
  { id: 3, kode: 'KMP-003', nama: 'Monitor LG 24 Inch IPS', kategori: 'Komputer', jumlah: 15, hargaSatuan: 1650000 },
  { id: 4, kode: 'KMP-004', nama: 'Printer Epson EcoTank L3210', kategori: 'Komputer', jumlah: 4, hargaSatuan: 2400000 },
  { id: 5, kode: 'ATK-001', nama: 'Kertas HVS PaperOne A4 80gr', kategori: 'ATK', jumlah: 50, hargaSatuan: 55000 },
  { id: 6, kode: 'ATK-002', nama: 'Spidol Whiteboard Snowman', kategori: 'ATK', jumlah: 80, hargaSatuan: 12000 },
  { id: 7, kode: 'ATK-003', nama: 'Stapler Besar Max HD-50', kategori: 'ATK', jumlah: 20, hargaSatuan: 45000 },
  { id: 8, kode: 'ATK-004', nama: 'Buku Agenda Kerja Folio', kategori: 'ATK', jumlah: 35, hargaSatuan: 30000 },
  { id: 9, kode: 'FNT-001', nama: 'Meja Kerja Kantor Kayu', kategori: 'Furnitur', jumlah: 12, hargaSatuan: 1200000 },
  { id: 10, kode: 'FNT-002', nama: 'Kursi Putar Ergonomis', kategori: 'Furnitur', jumlah: 25, hargaSatuan: 750000 },
  { id: 11, kode: 'FNT-003', nama: 'Lemari Arsip Besi 2 Pintu', kategori: 'Furnitur', jumlah: 6, hargaSatuan: 2150000 },
  { id: 12, kode: 'FNT-004', nama: 'Papan Tulis Whiteboard 120x80', kategori: 'Furnitur', jumlah: 5, hargaSatuan: 420000 },
]

function App() {
  // State data barang
  const [dataBarang] = useState(initialDataBarang)

  // State untuk filter
  const [filterKategori, setFilterKategori] = useState('Semua')
  const [filterKode, setFilterKode] = useState('')

  // Format Rupiah sederhana
  const formatRupiah = (angka) => {
    return 'Rp ' + angka.toLocaleString('id-ID')
  }

  // Filter data sesuai kriteria: Kategori dan Kode Barang
  const dataFiltered = dataBarang.filter((item) => {
    // Filter Kategori
    const matchKategori = filterKategori === 'Semua' || item.kategori === filterKategori
    // Filter Kode Barang (case insensitive)
    const matchKode = item.kode.toLowerCase().includes(filterKode.trim().toLowerCase())

    return matchKategori && matchKode
  })

  // Perhitungan Card Statistik (Total Barang & Total Nilai Barang)
  const totalJenisBarang = dataFiltered.length
  const totalJumlahUnit = dataFiltered.reduce((total, item) => total + item.jumlah, 0)
  const totalNilaiBarang = dataFiltered.reduce((total, item) => total + item.jumlah * item.hargaSatuan, 0)

  // Reset filter
  const handleResetFilter = () => {
    setFilterKategori('Semua')
    setFilterKode('')
  }

  return (
    <div className="container">
      {/* Header Banner Berwarna */}
      <header className="header">
        <div>
          <h1>📊 Dashboard Manajemen Aset</h1>
          <p>Sistem Pemantauan dan Informasi Data Barang</p>
        </div>
        <div className="header-badge">
          ✨ Portal Aset Aktif
        </div>
      </header>

      {/* Card Ringkasan Statistik Berwarna */}
      <section className="cards-grid">
        <div className="card card-total-barang">
          <div className="card-info">
            <span className="card-title">Total Barang</span>
            <div className="card-value">{totalJumlahUnit} <span className="card-unit">Unit</span></div>
            <span className="card-sub">({totalJenisBarang} jenis barang)</span>
          </div>
          <div className="card-icon card-icon-blue">📦</div>
        </div>

        <div className="card card-nilai-barang">
          <div className="card-info">
            <span className="card-title">Nilai Barang</span>
            <div className="card-value card-value-green">{formatRupiah(totalNilaiBarang)}</div>
            <span className="card-sub">Total akumulasi nilai aset</span>
          </div>
          <div className="card-icon card-icon-green">💰</div>
        </div>
      </section>

      {/* Bagian Filter */}
      <section className="filter-card">
        <h3 className="section-title">🔍 Filter Data Barang</h3>
        <div className="filter-controls">
          {/* Filter Kategori */}
          <div className="filter-group">
            <label htmlFor="kategori">Kategori:</label>
            <select
              id="kategori"
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Komputer">Komputer (KMP)</option>
              <option value="ATK">ATK (Alat Tulis Kantor)</option>
              <option value="Furnitur">Furnitur (FNT)</option>
            </select>
          </div>

          {/* Filter Kode Barang */}
          <div className="filter-group">
            <label htmlFor="kode">Kode Barang:</label>
            <input
              id="kode"
              type="text"
              placeholder="Contoh: KMP-001, ATK..."
              value={filterKode}
              onChange={(e) => setFilterKode(e.target.value)}
            />
          </div>

          {/* Tombol Reset Filter */}
          {(filterKategori !== 'Semua' || filterKode !== '') && (
            <button className="btn-reset" onClick={handleResetFilter}>
              ✕ Reset Filter
            </button>
          )}
        </div>
      </section>

      {/* Tabel Data Barang Berwarna */}
      <section className="table-card">
        <div className="table-header">
          <h3>📋 Daftar Data Barang</h3>
          <span className="badge-count">Menampilkan: {dataFiltered.length} Item</span>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th className="text-center">No</th>
                <th>Kode Barang</th>
                <th>Nama Barang</th>
                <th>Kategori</th>
                <th className="text-center">Jumlah Barang</th>
                <th className="text-right">Harga Satuan</th>
                <th className="text-right">Total Nilai</th>
              </tr>
            </thead>
            <tbody>
              {dataFiltered.length > 0 ? (
                dataFiltered.map((item, index) => {
                  const totalNilaiItem = item.jumlah * item.hargaSatuan
                  return (
                    <tr key={item.id}>
                      <td className="text-center font-bold">{index + 1}</td>
                      <td>
                        <span className="kode-tag">{item.kode}</span>
                      </td>
                      <td className="nama-barang">{item.nama}</td>
                      <td>
                        <span className={`kategori-badge kategori-${item.kategori.toLowerCase()}`}>
                          {item.kategori}
                        </span>
                      </td>
                      <td className="text-center font-bold">{item.jumlah}</td>
                      <td className="text-right">{formatRupiah(item.hargaSatuan)}</td>
                      <td className="text-right font-bold text-primary">{formatRupiah(totalNilaiItem)}</td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="7" className="text-empty">
                    Tidak ada data barang yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              )}
            </tbody>
            {dataFiltered.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan="4" className="font-bold">Total Keseluruhan</td>
                  <td className="text-center font-bold">{totalJumlahUnit}</td>
                  <td></td>
                  <td className="text-right font-bold text-primary">
                    {formatRupiah(totalNilaiBarang)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Tugas Pemrograman Web &bull; Dashboard Manajemen Aset &bull; Minimal 10 Item Barang</p>
      </footer>
    </div>
  )
}

export default App
