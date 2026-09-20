function doGet() {
  return HtmlService.createHtmlOutputFromFile('Form')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL); // Supaya bisa di-embed di Blogger
}

function prosesForm(data) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var folder = DriveApp.getFolderById("ID_FOLDER_DRIVE_ANDA"); // Ganti dengan ID Folder Drive Anda
    
    // Proses Upload Foto
    var fileBlob = data.foto;
    var file = folder.createFile(fileBlob);
    file.setDescription("Diunggah oleh " + data.nama);
    var fileUrl = file.getUrl();
    
    // Masukkan data ke Google Sheets
    sheet.appendRow([
      new Date(),
      data.nama,
      data.email,
      data.whatsapp,
      data.kategori,
      data.judul,
      data.isi,
      fileUrl
    ]);
    
    return "Sukses! Berita berhasil dikirim.";
  } catch(e) {
    return "Gagal: " + e.toString();
  }
}
