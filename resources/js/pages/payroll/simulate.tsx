import { Head, Link } from '@inertiajs/react';
import { LayoutGrid, Calculator } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent } from '@/components/ui/card';

export default function Simulate() {
    return (
        <>
            <Head title="Simulasi Gaji" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-4xl mx-auto w-full">
                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Simulasi Gaji Karyawan</h1>
                        <p className="text-muted-foreground text-sm">Gunakan kalkulator ini untuk mensimulasikan penyesuaian gaji atau jabatan (WIP).</p>
                    </div>
                </div>

                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-24 text-center">
                        <Calculator className="size-16 text-muted-foreground/30 mb-4" />
                        <h3 className="text-xl font-bold text-zinc-700 dark:text-zinc-300">Under Construction</h3>
                        <p className="text-muted-foreground mt-2 max-w-md">Modul interaktif tax dan payroll simulator akan diimplementasikan pada versi berikutnya.</p>
                        <Link href="/payroll" className="mt-6 inline-flex items-center text-sm text-primary hover:underline">
                            Kembali ke Daftar Payroll
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Simulate.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Payroll', href: '/payroll' }, { title: 'Simulasi' }]} />;
