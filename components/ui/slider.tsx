import * as React from "react"
import { cn } from "@/lib/utils"

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
    value: number
    max?: number
    min?: number
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
    ({ className, value, max = 5, min = 1, ...props }, ref) => {
        return (
            <div className="relative w-full">
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    ref={ref}
                    className={cn(
                        "h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-blue-500",
                        className
                    )}
                    {...props}
                />
            </div>
        )
    }
)
Slider.displayName = "Slider"

export { Slider }
