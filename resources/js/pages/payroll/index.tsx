import { Head, Link } from '@inertiajs/react';
import { BadgeDollarSign, Calendar, Info, Plus, ChevronRight } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PayrollRun {
    id: number;
    name: string;
    year: number;
    month: number;
    period_start: string;
    period_end: string;
    payment_date?: string;
    status: string;
    total_gross?: number;
    total_deductions?: number;
    total_net?: number;
    employee_count?: number;
    createdBy?: { id: number; name: string };
    created_at: string;
}

interface Props {
    payrolls: { data: PayrollRun[]; current_page: number; last_page: number; total: number };
}

const statusMap: Record<string, { label: string; class: string }> = {
    draft: { label: 'Draft', class: 'bg-zinc-500/10 text-zinc-600' },
    processing: { label: 'Processing', class: 'bg-blue-500/10 text-blue-600' },
    preview: { label: 'Menunggu Approval', class: 'bg-amber-500/10 text-amber-600' },
    approved: { label: 'Disetujui', class: 'bg-emerald-500/10 text-emerald-600 border-none' },
    disbursed: { label: 'Tercairkan', class: 'bg-indigo-500/10 text-indigo-600 border-none relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-indigo-500/10 before:to-transparent' },
};

const formatRupiah = (amount?: number) => {
    if (amount === undefined || amount === null) return '-';
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

const months = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

export default function Index({ payrolls }: Props) {
    return (
        <>
            <Head title="Daftar Payroll" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Riwayat Penggajian</h1>
                        <p className="text-muted-foreground text-sm">Daftar seluruh proses payroll yang telah dan sedang berjalan.</p>
                    </div>
                    <Link
                        href="/payroll/create"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
                    >
                        <Plus className="size-4" /> Proses Baru
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {payrolls.data.length > 0 ? (
                        payrolls.data.map(run => (
                            <Link key={run.id} href={`/payroll/${run.id}`} className="group block focus:outline-none">
                                <Card className="group-hover:border-primary/50 group-focus:ring-2 ring-primary transition-all duration-200 shadow-sm hover:shadow-md relative overflow-hidden h-full">
                                    {run.status === 'disbursed' && (
                                        <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/10 transform rotate-45 translate-x-8 -translate-y-8 group-hover:bg-indigo-500/20 transition-colors" />
                                    )}
                                    <CardHeader className="pb-4">
                                        <div className="flex items-start justify-between">
                                            <div className="space-y-1">
                                                <CardTitle className="text-lg group-hover:text-primary transition-colors">{run.name}</CardTitle>
                                                <CardDescription className="flex items-center gap-1.5">
                                                    <Calendar className="size-3.5" /> 
                                                    {months[run.month]} {run.year}
                                                </CardDescription>
                                            </div>
                                            <Badge variant="outline" className={statusMap[run.status]?.class || ''}>
                                                {statusMap[run.status]?.label}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4 text-sm bg-muted/50 p-3 rounded-lg">
                                                <div>
                                                    <span className="text-muted-foreground text-xs block mb-1">Total Karyawan</span>
                                                    <span className="font-semibold">{run.employee_count || '-'} org</span>
                                                </div>
                                                <div>
                                                    <span className="text-muted-foreground text-xs block mb-1">Total Net Pay</span>
                                                    <span className="font-semibold text-emerald-600 dark:text-emerald-500">{formatRupiah(run.total_net)}</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                                                <span className="truncate">Oleh: {run.createdBy?.name || 'Sistem'}</span>
                                                <span className="flex items-center gap-1 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                                                    Lihat Detail <ChevronRight className="size-3" />
                                                </span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))
                    ) : (
                        <div className="col-span-full">
                            <Card className="border-dashed">
                                <CardContent className="flex flex-col items-center justify-center py-16">
                                    <div className="bg-primary/10 rounded-full p-4 mb-4">
                                        <BadgeDollarSign className="size-8 text-primary" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2">Belum ada proses payroll</h3>
                                    <p className="text-muted-foreground text-sm max-w-sm text-center mb-6">
                                        Mulai dengan membuat proses payroll baru untuk menghitung gaji karyawan berdasarkan data absensi bulan ini.
                                    </p>
                                    <Link
                                        href="/payroll/create"
                                        className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                                    >
                                        Dihitung Sekarang
                                    </Link>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Payroll', href: '/payroll' }, { title: 'Daftar' }]} />;
