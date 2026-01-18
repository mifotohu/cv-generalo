"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import React from "react";

interface SkillSliderProps {
    label: string;
    value: number;
    onChange: (val: number) => void;
}

const levels = [
    "1 - Kezdő (Ismerkedem)",
    "2 - Alapszint (Láttam már)",
    "3 - Középhaladó (Használom)",
    "4 - Haladó (Értek hozzá)",
    "5 - Profi (Tanítom)"
];

const getLevelColor = (val: number) => {
    if (val <= 2) return "text-gray-400";
    if (val === 3) return "text-blue-300";
    return "text-green-400";
}

export function SkillSlider({ label, value, onChange }: SkillSliderProps) {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center mb-1">
                <Label className="text-base">{label}</Label>
                <span className={`text-sm font-medium transition-colors ${getLevelColor(value)}`}>
                    {levels[value - 1]}
                </span>
            </div>
            <Slider
                value={value}
                min={1}
                max={5}
                step={1}
                onChange={(e) => onChange(Number(e.target.value))}
            />
        </div>
    );
}
