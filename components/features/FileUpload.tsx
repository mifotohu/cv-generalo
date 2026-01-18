"use client";

import { Card } from "@/components/ui/card";
import { UploadCloud } from "lucide-react";
import React, { useRef, useState } from "react";

interface FileUploadProps {
    onFileSelect: (file: File) => void;
}

export function FileUpload({ onFileSelect }: FileUploadProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFileName(file.name);
            onFileSelect(file);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            setFileName(file.name);
            onFileSelect(file);
        }
    };

    return (
        <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="cursor-pointer group relative overflow-hidden rounded-xl border border-dashed border-white/20 bg-background/20 hover:bg-background/40 transition-all duration-300 p-8 text-center"
        >
            <div className="flex flex-col items-center gap-2">
                <div className="p-3 bg-blue-500/10 rounded-full group-hover:bg-blue-500/20 transition-colors">
                    <UploadCloud className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                </div>
                {fileName ? (
                    <p className="text-sm font-medium text-green-400 break-all">{fileName}</p>
                ) : (
                    <>
                        <p className="text-sm font-medium text-foreground">
                            Kattints vagy húzd ide a CV-det
                        </p>
                        <p className="text-xs text-muted-foreground">
                            (PDF vagy Word, max 3MB)
                        </p>
                    </>
                )}
            </div>
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".pdf,.docx,.doc"
                onChange={handleFileChange}
            />
        </div>
    );
}
