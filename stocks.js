const fs = require("fs");
const chalk = require("chalk");


//membuat folder data jika belum ada
const dirPath = "./data";
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath);
}

//membuat file stock.json jika belum ada
const dataPath = "./data/stocks.json";
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, "[]", "utf8");
}

//load data stock
const loadStocks = () => {
  let stocks = [];
  try {
    const fileBuffer = fs.readFileSync("data/stocks.json", "utf8");
    if (fileBuffer) {
      stocks = JSON.parse(fileBuffer);
    }
  } catch (e) {
    stocks = [];
  }

  return stocks;
};

//menyimpan data stock
const simpanStock = (
  tanggal,
  kodeBarang,
  namaBarang,
  stokAwal,
  jumlahMasuk,
  JumlahKeluar,
  sisaBarang,
  keterangan
) => {
  const stock = {
    tanggal,
    kodeBarang,
    namaBarang,
    stokAwal,
    jumlahMasuk,
    JumlahKeluar,
    sisaBarang,
    keterangan,
  };

  const stocks = loadStocks();

  //validasi duplicate kode Barang
  const duplicateKodeBarang = stocks.find(
    (stock) => stock.kodeBarang === kodeBarang
  );
  if (duplicateKodeBarang) {
    console.log(
      chalk.bgRed.white.inverse.bold(
        "stock sudah terdaftar, gunakan kode barang lain"
      )
    );
    return false;
  }

  //validasi duplicate nama barang
  const duplicateNamaBarang = stocks.find(
    (stock) => stock.namaBarang === namaBarang
  );
  if (duplicateNamaBarang) {
    console.log(
      chalk.bgRed.white.inverse.bold(
        "stock sudah terdaftar, gunakan nama barang lain"
      )
    );
    return false;
  }

  stocks.push(stock);

  fs.writeFileSync("data/stocks.json", JSON.stringify(stocks));

  console.log(chalk.bgGreen.bold("Terima kasih data berhasil di input"));
};

//fungsi menampilkan stocks
const listStock = () => {
  const stocks = loadStocks();
  console.log(chalk.cyan.inverse.bold("Daftar Stock Barang:"));
  stocks.forEach((stock, i) => {
    console.log(`${i + 1}. ${stock.kodeBarang} - ${stock.namaBarang}`);
  });
};

//fungsi detail stock
const detailStock = (kodeBarang) => {
  const stocks = loadStocks();
  const stock = stocks.find(
    (stock) => stock.kodeBarang.toLowerCase() === kodeBarang.toLowerCase()
  );

  if (!stock) {
    console.log(
      chalk.bgRed.white.inverse.bold(
        `Stock dengan kode barang ${kodeBarang} tidak ditemukan!`
      )
    );
    return false;
  }

  console.log(`Tanggal: ${stock.tanggal}`);
  console.log(`kode barang: ${chalk.cyan.inverse.bold(stock.kodeBarang)}`);
  console.log(`Nama Barang: ${stock.namaBarang}`);
  console.log(`Stok Awal: ${stock.stokAwal}`);
  console.log(`Jumlah Masuk: ${stock.jumlahMasuk}`);
  console.log(`Jumlah Keluar: ${stock.JumlahKeluar}`);
  console.log(`Sisa Barang: ${stock.sisaBarang}`);
  console.log(`Keterangan: ${stock.keterangan}`);
};

//fungsi hapus stock
const deleteStock = (kodeBarang) => {
  const stocks = loadStocks();
  const newStocks = stocks.filter(
    (stock) => stock.kodeBarang.toLowerCase() !== kodeBarang.toLowerCase()
  );

  if (stocks.length === newStocks.length) {
    console.log(
      chalk.bgBlack.red.inverse.bold(
        `Stock dengan kode barang ${kodeBarang} tidak ditemukan!`
      )
    );
    return false;
  }

  fs.writeFileSync("data/stocks.json", JSON.stringify(newStocks));

  console.log(
    chalk.bgGreen.white.inverse.bold(
      `Stock dengan kode barang ${kodeBarang} berhasil dihapus!`
    )
  );
};

module.exports = {
  simpanStock,
  listStock,
  detailStock,
  deleteStock,
};
