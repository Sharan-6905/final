const XLSX = require('xlsx');

const data = [
  { id: 1, name: 'ABC School', type: 'School', location: 'New York', rating: 4.5 },
  { id: 2, name: 'XYZ College', type: 'College', location: 'Boston', rating: 4.2 }
];

const workbook = XLSX.utils.book_new();
const worksheet = XLSX.utils.json_to_sheet(data);
XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
XLSX.writeFile(workbook, 'app/data/education.xlsx');

console.log('Excel file created with sample data!');
