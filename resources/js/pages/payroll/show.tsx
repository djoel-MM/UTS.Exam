import { Head, Link, useForm, router } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, Calculator, Play, Ban, Download, Eye, FileText, Send } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface PayrollItem {
    id: number;
    employee: { id: number; name: string; nik: string; position?: { name: string } };
    basic_salary: number;
    total_allowances: number;
    gross_salary: number;
    total_deductions: number;
    net_salary: number;
    tax_amount: number;
    status: string;
}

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
    notes?: string;
    items?: PayrollItem[];
    createdBy?: { name: string };
    approvedBy?: { name: string };
}

interface Props {
    payroll: PayrollRun;
}

const statusMap: Record<string, { label: string; class: string }> = {
    draft: { label: 'Draft', class: 'bg-zinc-500/10 text-zinc-600' },
    processing: { label: 'Processing', class: 'bg-blue-500/10 text-blue-600' },
    preview: { label: 'Menunggu Approval', class: 'bg-amber-500/10 text-amber-600' },
    approved: { label: 'Disetujui', class: 'bg-emerald-500/10 text-emerald-600 border-none' },
    disbursed: { label: 'Tercairkan', class: 'bg-indigo-500/10 text-indigo-600 border-none' },
};

const formatRupiah = (amount?: number) => {
    if (amount === undefined || amount === null) return '-';
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

export default function Show({ payroll }: Props) {
    const { post, processing: processingAction } = useForm();
    const [isProcessing, setIsProcessing] = useState(false);

    const processPayroll = () => {
        setIsProcessing(true);
        router.post(`/payroll/${payroll.id}/process`, {}, {
            onFinish: () => setIsProcessing(false)
        });
    };

    const approvePayroll = () => {
        if(confirm('Setelah disetujui, kalkulasi ini tidak bisa diubah lagi. Lanjutkan?')) {
            post(`/payroll/${payroll.id}/approve`);
        }
    };

    const disbursePayroll = () => {
        if(confirm('Peringatan: Aksi ini menandai bahwa dana telah ditransfer/dicairkan. Lanjutkan?')) {
            post(`/payroll/${payroll.id}/disburse`);
        }
    };

    return (
        <>
            <Head title={`Payroll Detail - ${payroll.name}`} />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-[1400px] mx-auto w-full">
                {/* Header Row */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/payroll" className="text-muted-foreground hover:text-foreground">
                            <ArrowLeft className="size-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold tracking-tight">{payroll.name}</h1>
                                <Badge variant="outline" className={statusMap[payroll.status]?.class}>{statusMap[payroll.status]?.label}</Badge>
                            </div>
                            <p className="text-muted-foreground text-sm">Periode {payroll.period_start} s/d {payroll.period_end}</p>
                        </div>
                    </div>
                    {/* Action Buttons Based on Status */}
                    <div className="flex items-center gap-3">
                        {(payroll.status === 'draft' || payroll.status === 'preview') && (
                            <Button 
                                variant={payroll.status === 'draft' ? "default" : "outline"} 
                                onClick={processPayroll} 
                                disabled={isProcessing || processingAction}
                                className={payroll.status === 'draft' ? "bg-primary" : ""}
                            >
                                <Calculator className="size-4 mr-2" /> 
                                {payroll.status === 'draft' ? 'Kalkulasi Sekarang' : 'Hitung Ulang'}
                            </Button>
                        )}

                        {payroll.status === 'preview' && (
                            <Button 
                                onClick={approvePayroll} 
                                disabled={processingAction}
                                className="bg-emerald-600 hover:bg-emerald-700"
                            >
                                <CheckCircle2 className="size-4 mr-2" /> Setujui Data
                            </Button>
                        )}

                        {payroll.status === 'approved' && (
                            <Button 
                                onClick={disbursePayroll} 
                                disabled={processingAction}
                                className="bg-indigo-600 hover:bg-indigo-700"
                            >
                                <Send className="size-4 mr-2" /> Tandai Tercairkan
                            </Button>
                        )}
                        
                        {(payroll.status === 'approved' || payroll.status === 'disbursed') && (
                            <Button variant="outline" className="gap-2">
                                <Download className="size-4" /> Download Laporan (WIP)
                            </Button>
                        )}
                    </div>
                </div>

                {/* Sub-Header / Summary Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Card>
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Total Keseluruhan Net</p>
                            <h2 className="text-2xl font-bold mt-1 text-emerald-600 dark:text-emerald-500">{formatRupiah(payroll.total_net)}</h2>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Total Bruto</p>
                            <h2 className="text-2xl font-bold mt-1">{formatRupiah(payroll.total_gross)}</h2>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Total Potongan (Pajak+BPJS+dll)</p>
                            <h2 className="text-2xl font-bold mt-1 text-red-500">{formatRupiah(payroll.total_deductions)}</h2>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Total Karyawan Terproses</p>
                            <h2 className="text-2xl font-bold mt-1">{payroll.employee_count || 0} org</h2>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content Area */}
                <Card className="flex-1">
                    <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                        <CardTitle className="text-lg">Daftar Penerima</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {payroll.status === 'draft' ? (
                            <div className="flex flex-col items-center justify-center py-24 text-center">
                                <Calculator className="size-16 text-muted-foreground/30 mb-4" />
                                <h3 className="text-xl font-bold text-zinc-700 dark:text-zinc-300">Siap Dikalkulasi</h3>
                                <p className="text-muted-foreground mt-2 max-w-md">Klik tombol "Kalkulasi Sekarang" di sudut kanan atas untuk meminta sistem menghitung pph 21, bpjs, absensi, KPI, dan semua komponen lainnya.</p>
                            </div>
                        ) : payroll.items && payroll.items.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-muted/50 text-muted-foreground text-xs uppercase font-medium">
                                        <tr>
                                            <th className="px-4 py-3">Karyawan</th>
                                            <th className="px-4 py-3 text-right">Gaji Pokok</th>
                                            <th className="px-4 py-3 text-right">Tunjangan & Bonus</th>
                                            <th className="px-4 py-3 text-right">Penalti & Potongan Tetap</th>
                                            <th className="px-4 py-3 text-right">Pajak (PPh 21)</th>
                                            <th className="px-4 py-3 text-right">Take Home Pay</th>
                                            <th className="px-4 py-3 text-center">Slip Gaji</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {payroll.items.map((item) => (
                                            <tr key={item.id} className="hover:bg-muted/40 transition-colors">
                                                <td className="px-4 py-3">
                                                    <div className="font-semibold text-zinc-900 dark:text-zinc-100">{item.employee.name}</div>
                                                    <div className="text-xs text-muted-foreground">{item.employee.position?.name || item.employee.nik}</div>
                                                </td>
                                                <td className="px-4 py-3 text-right font-medium">{formatRupiah(item.basic_salary)}</td>
                                                <td className="px-4 py-3 text-right font-medium text-emerald-600 dark:text-emerald-400">+{formatRupiah(item.total_allowances)}</td>
                                                <td className="px-4 py-3 text-right text-red-500">-{formatRupiah(item.total_deductions - item.tax_amount)}</td>
                                                <td className="px-4 py-3 text-right text-red-500">-{formatRupiah(item.tax_amount)}</td>
                                                <td className="px-4 py-3 text-right font-bold text-lg">{formatRupiah(item.net_salary)}</td>
                                                <td className="px-4 py-3 text-center">
                                                    <Button variant="ghost" size="icon" title="Lihat Slip" disabled>
                                                        <FileText className="size-4 text-muted-foreground opacity-50" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="py-24 text-center">Terjadi kesalahan. Data tidak ditemukan.</div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Show.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Payroll', href: '/payroll' }, { title: 'Detail' }]} />;
