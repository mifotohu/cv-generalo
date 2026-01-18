import { GeneratorForm } from '@/components/features/GeneratorForm'

export default function Home() {
    return (
        <main className="min-h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0B1120] to-black p-4 md:p-8">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 pointer-events-none" />
            <GeneratorForm />
        </main>
    )
}
