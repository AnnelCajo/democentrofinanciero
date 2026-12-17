const CONFIG = {
  COMPANY_NAME: "LEIA LABS — Mini-ERP Demo",
  SHEET_NAME: "Hoja 1"
};

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);

    if (data.action === "updateStatus") {
      const otBuscada = data.ot.toString().trim();
      const nuevoEstado = data.nuevoEstado;
      const values = sheet.getDataRange().getValues();
      let encontrada = false;

      for (let i = 1; i < values.length; i++) {
        if (values[i][5].toString().trim() === otBuscada) {
          sheet.getRange(i + 1, 13).setValue(nuevoEstado);
          encontrada = true;
        }
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: encontrada ? "success" : "not_found",
        message: encontrada ? "Estado actualizado" : "OT no encontrada"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([
      data.fecha || new Date(),
      data.nroCotizacion || "",
      data.ruc || "",
      data.razonSocial || "",
      data.nroOrden || "",
      data.ot || "",
      data.cantidad || "",
      data.descripcion || "",
      data.importeSoles || 0,
      "",
      data.importeDolares || 0,
      "",
      data.estados || "Pendiente"
    ]);

    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function generarPDFDesdeGAS() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const rows = data.slice(1);
  let totalSoles = 0, totalDolares = 0;

  let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0f1e3c; padding-bottom: 10px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; font-size: 10px; }
        th { background-color: #0f1e3c; color: white; border: 1px solid #0f1e3c; padding: 6px; text-align: left; }
        td { border: 1px solid #ddd; padding: 5px; }
        tfoot td { background-color: #0f1e3c; color: white; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="header">
        <div><h2 style="color:#0f1e3c;margin:0;">${CONFIG.COMPANY_NAME}</h2><div style="font-size:12px;color:#666;">Reporte General de Ordenes</div></div>
        <div style="font-size:10px;color:#888;">Emision: ${Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd/MM/yyyy")}</div>
      </div>
      <table>
        <thead><tr><th>FECHA</th><th>COTIZACION</th><th>RUC</th><th>CLIENTE</th><th>OT</th><th>DESCRIPCION</th><th>SOLES</th><th>DOLARES</th><th>ESTADO</th></tr></thead>
        <tbody>`;

  rows.forEach(row => {
    const valSoles = parseFloat(row[8]) || 0, valDolares = parseFloat(row[10]) || 0;
    totalSoles += valSoles; totalDolares += valDolares;
    htmlContent += `<tr>
      <td>${row[0] ? Utilities.formatDate(new Date(row[0]), Session.getScriptTimeZone(), "dd/MM/yyyy") : "-"}</td>
      <td>${row[1] || "-"}</td><td>${row[2] || "-"}</td><td>${row[3] || "-"}</td>
      <td>${row[5] || "-"}</td><td>${row[7] || "-"}</td>
      <td style="text-align:right;">${valSoles > 0 ? "S/ " + valSoles.toFixed(2) : "-"}</td>
      <td style="text-align:right;">${valDolares > 0 ? "$ " + valDolares.toFixed(2) : "-"}</td>
      <td>${row[12] || "Pendiente"}</td></tr>`;
  });

  htmlContent += `</tbody><tfoot><tr><td colspan="6" style="text-align:right;">Total General:</td>
    <td style="text-align:right;">S/ ${totalSoles.toFixed(2)}</td>
    <td style="text-align:right;">$ ${totalDolares.toFixed(2)}</td><td></td></tr></tfoot></table></body></html>`;

  const pdfBlob = HtmlService.createHtmlOutput(htmlContent).getAs('application/pdf')
    .setName(`Reporte_${CONFIG.COMPANY_NAME.replace(/\s+/g,'_')}_${new Date().toISOString().slice(0,10)}.pdf`);
  DriveApp.createFile(pdfBlob);
  return pdfBlob;
}
