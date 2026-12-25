'use client'

import React from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

export const LANGUAGES = [
    { value: 'cpp', label: 'C++ (GCC 14.1)' },
    { value: 'python', label: 'Python 3.8' },
    { value: 'java', label: 'Java 13' },
    { value: 'javascript', label: 'Node.js 12' },
    { value: 'go', label: 'Go 1.13' },
    { value: 'rust', label: 'Rust 1.40' },
]

interface LanguageSelectorProps {
    value: string
    onChange: (value: string) => void
}

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className={cn("w-[110px] sm:w-[180px] bg-background text-xs sm:text-sm px-2 sm:px-3", !value && "text-muted-foreground")}>
                <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
                {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
