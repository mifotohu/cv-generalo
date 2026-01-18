"use client";

import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import React from "react";

export type StyleOption =
    | "Professzionális"
    | "Megoldásközpontú"
    | "Innovátor"
    | "Storyteller"
    | "Adatvezérelt"
    | "Minimalista";

interface StyleSelectorProps {
    value: StyleOption;
    onChange: (value: StyleOption) => void;
}

const styles: { id: StyleOption; label: string; desc: string }[] = [
    { id: "Professzionális", label: "Professzionális", desc: "Távolságtartó, udvarias, precíz, formális. Multis környezetbe." },
    { id: "Megoldásközpontú", label: "Megoldásközpontú", desc: "Probléma -> Megoldás fókusz. Cselekvő, határozott. Operatív pozíciókhoz." },
    { id: "Innovátor", label: "Innovátor", desc: "Lendületes, jövőbemutató, lelkes. Startupokhoz, kreatív iparba." },
    { id: "Storyteller", label: "Storyteller", desc: "Személyes történetekre épít, érzelmekre hat. Marketing/HR területre." },
    { id: "Adatvezérelt", label: "Adatvezérelt", desc: "Tények, számok, logikus felépítés. Pénzügyi és mérnöki pozíciókhoz." },
    { id: "Minimalista", label: "Minimalista", desc: "Tömör, csak a tények, bullet-pontok. Fejlesztőknek." },
];

export function StyleSelector({ value, onChange }: StyleSelectorProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {styles.map((style) => (
                <div
                    key={style.id}
                    onClick={() => onChange(style.id)}
                    className={cn(
                        "cursor-pointer p-4 rounded-xl border border-transparent transition-all duration-200 hover:scale-[1.02]",
                        value === style.id
                            ? "bg-blue-500/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            : "bg-background/40 hover:bg-background/60 border-white/5"
                    )}
                >
                    <h4 className={cn("font-bold mb-1", value === style.id ? "text-blue-400" : "text-foreground")}>
                        {style.label}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        {style.desc}
                    </p>
                </div>
            ))}
        </div>
    );
}
