import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse";
import mammoth from "mammoth";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        let text = "";

        if (file.name.endsWith(".pdf")) {
            const data = await pdf(buffer);
            text = data.text;
        } else if (file.name.endsWith(".docx") || file.name.endsWith(".doc")) {
            const result = await mammoth.extractRawText({ buffer });
            text = result.value;
        } else {
            return NextResponse.json({ error: "Unsupported file format" }, { status: 400 });
        }

        // Basic cleanup
        text = text.replace(/\s+/g, " ").trim();

        return NextResponse.json({ text });
    } catch (error) {
        console.error("Parse error:", error);
        return NextResponse.json({ error: "Failed to parse file" }, { status: 500 });
    }
}
