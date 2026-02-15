const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'app', 'data', 'education.xlsx');
const workbook = XLSX.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

console.log('Excel data:', JSON.stringify(data, null, 2));
