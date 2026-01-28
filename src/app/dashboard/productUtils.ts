// src/app/dashboard/productUtils.ts

import { MRT_Row } from "mantine-react-table";
import { Product } from "./types";


const clean = (str: any) => {
  const s = String(str || "").replace(/"/g, '""'); 
  return `"${s}"`; 
};


export const handleExportRows = (rows: MRT_Row<Product>[]) => {
  
  const headers = ["ID", "Name", "Description", "Price", "Created At"];

  
  const csvRows = rows.map((row) => {
    const p = row.original;
    
    const dateStr = p.created_at ? new Date(p.created_at).toLocaleDateString("th-TH", {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    }) : "-";

    return [
      clean(p.id),
      clean(p.name),
      clean(p.description),
      clean(p.price),
      clean(dateStr)
    ].join(","); 
  });

  
  const csvContent = [headers.join(","), ...csvRows].join("\n");

  
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });


  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `products_export_${new Date().getTime()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
export const handlePrintRows = (rows: MRT_Row<Product>[]) => {
  const printContent = rows.map((row) => {
    const p = row.original;
    return `
        <tr>
          <td>${p.id}</td>
          <td style="max-width: 120px; word-wrap: break-word;">${p.name}</td>
          <td style="max-width: 300px; white-space: pre-wrap; word-wrap: break-word;">${p.description || "-"}</td>
          <td style="text-align: right;">${p.price.toLocaleString()} ฿</td>
          <td>${p.created_at ? new Date(p.created_at).toLocaleDateString("th-TH") : "-"}</td>
        </tr>
      `;
  }).join("");

  const printWindow = window.open("", "_blank", "width=900,height=650");

  if (printWindow) {
    printWindow.document.write(`
        <html>
          <head>
            <title>Print Product List</title>
            <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;700&display=swap" rel="stylesheet">
            <style>
              body { font-family: 'Sarabun', sans-serif; padding: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 10px; }
              th, td { border: 1px solid #ccc; padding: 8px; text-align: left; font-size: 14px; }
              th { background-color: #f0f0f0; text-align: center; font-weight: bold; }
              .footer { margin-top: 20px; text-align: right; font-size: 12px; color: #888; }
              @media print {
                 @page { margin: 1cm; }
                 th { background-color: #eee !important; -webkit-print-color-adjust: exact; }
              }
            </style>
          </head>
          <body>
            <h2 style="text-align:center;">รายการสินค้า (Product List)</h2>
            <div style="text-align:center; margin-bottom:10px; font-size:14px;">
               print date: ${new Date().toLocaleDateString('th-TH')} | จำนวน: ${rows.length} รายการ
            </div>
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Description</th><th>Price</th><th>Created At</th>
                </tr>
              </thead>
              <tbody>${printContent}</tbody>
            </table>
            <div class="footer">Printed from Stock System</div>
          </body>
        </html>
      `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => { printWindow.print(); }, 500);
  }
};