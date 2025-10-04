const yargs = require("yargs");
const Stocks = require("./stocks");

yargs
  .command({
    command: "add",
    describe: "Menambahkan Stock Baru",
    builder: {
      tanggal: {
        describe: "Isi Tanggal Barang Masuk",
        demandOption: true,
        type: "string",
      },
      namaBarang: {
        describe: "Isi Nama Barang Barang Masuk",
        demandOption: true,
        type: "string",
      },
      kodeBarang: {
        describe: "Isi Kode Barang Barang Masuk",
        demandOption: true,
        type: "string",
      },
      stokAwal: {
        describe: "Isi Stok Awal Barang",
        demandOption: true,
        type: "string",
      },
      jumlahMasuk: {
        describe: "Isi Jumlah Barang Masuk",
        demandOption: true,
        type: "string",
      },
      jumlahKeluar: {
        describe: "Isi Jumlah Barang keluar",
        demandOption: true,
        type: "string",
      },
      sisaBarang: {
        describe: "Isi Sisa Jumlah Barang",
        demandOption: true,
        type: "string",
      },
      keterangan: {
        describe: "Isi keterangan Barang",
        demandOption: false,
        type: "string",
      },
    },
    handler(argv) {
      Stocks.simpanStock(
        argv.tanggal,
        argv.kodeBarang,
        argv.namaBarang,
        argv.stokAwal,
        argv.jumlahMasuk,
        argv.jumlahKeluar,
        argv.sisaBarang,
        argv.keterangan
      );
    },
  })
  .demandCommand();

//menampilkan daftar stock
yargs.command({
  command: "list",
  describe: "Menampilkan Seluruh Stock",
  handler() {
    Stocks.listStock();
  },
});

//menampilkan detail stock berdasarkan kode barang
yargs.command({
  command: "detail",
  describe: "Menampilkan Detail Stock berdasarkan Kode Barang",
  builder: {
    kodeBarang: {
      describe: "Masukkan Kode Barang",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    Stocks.detailStock(argv.kodeBarang);
  },
});

//menghapus stock berdasarkan kode barang
yargs.command({
  command: "delete",
  describe: "Menghapus Stock berdasarkan kode barang",
  builder: {
    kodeBarang: {
      describe: "Masukkan Kode Barang",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    Stocks.deleteStock(argv.kodeBarang);
  },
});

yargs.parse();
