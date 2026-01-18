"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Loader2, RefreshCw } from "lucide-react";
import React, { useState } from "react";
import { FileUpload } from "./FileUpload";
import { SkillSlider } from "./SkillSlider";
import { StyleOption, StyleSelector } from "./StyleSelector";

export function GeneratorForm() {
    const [step, setStep] = useState<"input" | "working" | "result">("input");

    // State
    const [apiKey, setApiKey] = useState("");
    const [cvText, setCvText] = useState("");
    const [isParsing, setIsParsing] = useState(false);

    const [skills, setSkills] = useState([
        { name: "Prompt Engineering", value: 3 },
        { name: "Python / Coding", value: 3 },
        { name: "Szoftver architektúra", value: 3 },
        { name: "AI eszközök használata", value: 3 },
        { name: "Problémamegoldás", value: 3 },
    ]);

    const [jobDetails, setJobDetails] = useState("");
    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [salary, setSalary] = useState("");
    const [style, setStyle] = useState<StyleOption>("Professzionális");

    const [result, setResult] = useState<{ email: any; coverLetter: string } | null>(null);

    // Handlers
    const handleFileSelect = async (file: File) => {
        setIsParsing(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/parse-cv", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.text) {
                setCvText(data.text);
            } else {
                alert("Nem sikerült szöveget kinyerni a fájlból.");
            }
        } catch (e) {
            console.error(e);
            alert("Hiba történt a feltöltéskor.");
        } finally {
            setIsParsing(false);
        }
    };

    const handleGenerate = async () => {
        if (!apiKey) {
            alert("Kérlek add meg a Gemini API kulcsodat!");
            return;
        }
        setStep("working");

        try {
            const payload = {
                apiKey,
                cvText,
                jobDetails,
                company,
                position,
                salary,
                style,
                skills
            };

            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (data.error) {
                throw new Error(data.error);
            }

            setResult(data);
            setStep("result");
        } catch (e: any) {
            console.error(e);
            alert(`Hiba a generálás során: ${e.message}`);
            setStep("input");
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert("Másolva a vágólapra!");
    };

    const resetForm = () => {
        setStep("input");
        setResult(null);
    };

    if (step === "working") {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px] text-center space-y-4 animate-in fade-in duration-700">
                <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                    Az AI dolgozik a pályázatodon...
                </h2>
                <p className="text-muted-foreground">Ez eltarthat pár másodpercig.</p>
            </div>
        );
    }

    if (step === "result" && result) {
        return (
            <div className="space-y-8 animate-in slide-in-from-bottom-10 fade-in duration-500">
                <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-bold">Generált Dokumentumok</h2>
                    <Button variant="outline" onClick={resetForm} className="gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Újragenerálás
                    </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle>Email Sablon</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-black/30 rounded-lg text-sm font-mono text-gray-300">
                                <span className="text-blue-400">Tárgy:</span> {result.email?.subject || "Nincs tárgy"}
                            </div>
                            <div className="whitespace-pre-wrap text-sm text-gray-300 p-4 bg-black/30 rounded-lg border border-white/5 min-h-[300px]">
                                {result.email?.body || JSON.stringify(result)}
                            </div>
                            <Button className="w-full" onClick={() => copyToClipboard(result.email?.body || "")}>
                                Email másolása
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle>Motivációs Levél</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="whitespace-pre-wrap text-sm text-gray-300 p-4 bg-black/30 rounded-lg border border-white/5 min-h-[400px]">
                                {result.coverLetter || "Hiba a megjelenítésben."}
                            </div>
                            <Button className="w-full" onClick={() => copyToClipboard(result.coverLetter || "")}>
                                Levél másolása
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        )
    }

    return (
        <div className="grid gap-8 max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-500">

            {/* Header Info */}
            <Card className="glass-card border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                <CardHeader>
                    <CardTitle className="text-center text-3xl">Pályázati Anyag Generátor</CardTitle>
                    <p className="text-center text-muted-foreground">
                        Töltsd fel a CV-d, add meg a hirdetés adatait, és az AI megírja helyetted a tökéletes pályázatot.
                    </p>
                    <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-xs text-yellow-200/80 text-center">
                        A feltöltött adatokat nem tároljuk. A háttérben futó AI az adatokat felhasználhatja tanítási célra.
                    </div>
                </CardHeader>
            </Card>

            {/* API Key Input */}
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle className="text-lg">1. Beállítások</CardTitle>
                </CardHeader>
                <CardContent>
                    <Label>Google Gemini API Kulcs</Label>
                    <Input
                        type="password"
                        placeholder="Illeszd be az API kulcsodat (AI Studio)"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        className="mt-2"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                        Nincs kulcsod? <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-blue-400 hover:underline">Kérj egyet ingyen itt.</a>
                    </p>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Left Column: CV & Skills */}
                <div className="space-y-6">
                    <Card className="glass-card h-full">
                        <CardHeader>
                            <CardTitle>2. Rólad</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <Label className="mb-2 block">Önéletrajz feltöltése</Label>
                                <FileUpload onFileSelect={handleFileSelect} />
                                {cvText && (
                                    <p className="text-xs text-green-400 mt-2">✓ Szöveg sikeresen beolvasva ({cvText.length} karakter)</p>
                                )}
                                {isParsing && <p className="text-xs text-blue-400 mt-2 animate-pulse">Feldolgozás...</p>}
                            </div>

                            <div className="bg-white/5 p-4 rounded-xl space-y-4">
                                <Label className="text-lg font-semibold text-blue-300">AI Tudásszinted</Label>
                                {skills.map((skill, idx) => (
                                    <SkillSlider
                                        key={idx}
                                        label={skill.name}
                                        value={skill.value}
                                        onChange={(val) => {
                                            const newSkills = [...skills];
                                            newSkills[idx].value = val;
                                            setSkills(newSkills);
                                        }}
                                    />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Job Details */}
                <div className="space-y-6">
                    <Card className="glass-card h-full">
                        <CardHeader>
                            <CardTitle>3. A Munka</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>Cég neve</Label>
                                <Input
                                    placeholder="Pl. Google, Kisbolt Kft."
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                />
                            </div>
                            <div>
                                <Label>Pozíció megnevezése</Label>
                                <Input
                                    placeholder="Pl. Senior Frontend Fejlesztő"
                                    value={position}
                                    onChange={(e) => setPosition(e.target.value)}
                                />
                            </div>
                            <div>
                                <div className="flex justify-between">
                                    <Label>Álláshirdetés szövege</Label>
                                    <span className={cn("text-xs", jobDetails.length > 1500 ? "text-red-500" : jobDetails.length > 1400 ? "text-orange-400" : "text-muted-foreground")}>
                                        {jobDetails.length} / 1500
                                    </span>
                                </div>
                                <Textarea
                                    placeholder="Másold be ide a lényeget..."
                                    className="min-h-[150px] mt-2"
                                    value={jobDetails}
                                    onChange={(e) => setJobDetails(e.target.value.slice(0, 1500))}
                                />
                            </div>
                            <div>
                                <Label>Bérigény (Opcionális)</Label>
                                <Input
                                    placeholder="Pl. Bruttó 1.2M HUF"
                                    value={salary}
                                    onChange={(e) => setSalary(e.target.value)}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Style Selection */}
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>4. Stílus és Hangvétel</CardTitle>
                </CardHeader>
                <CardContent>
                    <StyleSelector value={style} onChange={setStyle} />
                </CardContent>
            </Card>

            {/* Action Button */}
            <div className="flex justify-center pb-20">
                <Button
                    size="lg"
                    variant="gradient"
                    className="w-full md:w-1/2 text-lg h-14 rounded-full font-bold tracking-wide transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleGenerate}
                    disabled={!cvText || !jobDetails || !company || isParsing}
                >
                    {isParsing ? "Önéletrajz feldolgozása..." : "GENERÁLÁS INDÍTÁSA ✨"}
                </Button>
            </div>

        </div>
    );
}
