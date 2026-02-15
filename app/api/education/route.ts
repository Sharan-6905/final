import { NextResponse } from "next/server";
import * as XLSX from "xlsx";
import path from "path";
import fs from "fs";

const filePath = path.join(process.cwd(), "app", "data", "education.xlsx");

function readExcel() {
  const fileBuffer = fs.readFileSync(filePath);
  const workbook = XLSX.read(fileBuffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0];
  return XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
}

function writeExcel(data: any[]) {
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(data);
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  XLSX.writeFile(workbook, filePath);
}

export async function GET() {
  try {
    const data = readExcel();
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to read excel file" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newRecord = await request.json();
    const data = readExcel();
    data.push(newRecord);
    writeExcel(data);
    return NextResponse.json({ success: true, data: newRecord });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to add record" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...updates } = await request.json();
    const data = readExcel();
    const index = data.findIndex((item: any) => item.id === id);
    if (index === -1) return NextResponse.json({ error: "Record not found" }, { status: 404 });
    data[index] = { ...data[index], ...updates };
    writeExcel(data);
    return NextResponse.json({ success: true, data: data[index] });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update record" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    const data = readExcel();
    const filtered = data.filter((item: any) => item.id !== id);
    if (filtered.length === data.length) return NextResponse.json({ error: "Record not found" }, { status: 404 });
    writeExcel(filtered);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete record" }, { status: 500 });
  }
}
