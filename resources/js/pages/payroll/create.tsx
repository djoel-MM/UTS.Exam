import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Play, Settings2, Users } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InputError from '@/components/input-error';

interface Props {
    active_employees: number;
}

export default function Create({ active_employees }: Props) {
    const today = new Date();
    
    // Default to previous month if we are in the first few days of the month
    const defaultMonth = today.getDate() < 10 ? (today.getMonth() === 0 ? 12 : today.getMonth()) : today.getMonth() + 1;
    const defaultYear = today.getDate() < 10 && today.getMonth() === 0 ? today.getFullYear() - 1 : today.getFullYear();

    const { data, setData, post, processing, errors } = useForm({
        name: `Payroll ${defaultMonth}/${defaultYear}`,
        year: defaultYear.toString(),
        month: defaultMonth.toString(),
        period_start: `${defaultYear}-${String(defaultMonth).padStart(2, '0')}-01`,
        period_end: new Date(defaultYear, defaultMonth, 0).toISOString().split('T')[0],
        payment_date: '',
        notes: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/payroll');
    };

    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

    return (
        <>
            <Head title="Proses Payroll Baru" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-4xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link href="/payroll" className="text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="size-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Inisiasi Payroll Baru</h1>
                        <p className="text-muted-foreground text-sm">Buat draft periode penggajian sebelum sistem mengkalkulasi komponen gaji.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="md:col-span-1 bg-primary/5 border-primary/20 h-fit">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-lg flex items-center gap-2"><Settings2 className="size-5" /> Parameter</CardTitle>
                            <CardDescription>Sistem akan memuat data berikut:</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary/20 p-2 rounded-md"><Users className="text-primary size-5" /></div>
                                <div>
                                    <p className="font-semibold">{active_employees} Karyawan Aktif</p>
                                    <p className="text-xs text-muted-foreground">Termasuk komponen tetap</p>
                                </div>
                            </div>
                            <div className="text-sm text-muted-foreground mt-4 space-y-2">
                                <p>✓ PPh 21 Otomatis</p>
                                <p>✓ BPJS Kesehatan & TK Otomatis</p>
                                <p>✓ Penyesuaian Absensi & Lembur</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle>Rincian Periode</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Judul/Nama Proses <span className="text-red-500">*</span></Label>
                                    <Input id="name" value={data.name} onChange={e => setData('name', e.target.value)} required placeholder="Contoh: Payroll Reguler Oktober 2026" />
                                    <InputError message={errors.name} />
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Bulan <span className="text-red-500">*</span></Label>
                                        <Select value={data.month} onValueChange={v => {
                                            setData('month', v);
                                            // auto update dates
                                            const e = new Date(parseInt(data.year), parseInt(v), 0).toISOString().split('T')[0];
                                            setData('period_start', `${data.year}-${v.padStart(2, '0')}-01`);
                                            setData('period_end', e);
                                        }}>
                                            <SelectTrigger><SelectValue placeholder="Pilih Bulan" /></SelectTrigger>
                                            <SelectContent>
                                                {months.map((m, i) => <SelectItem key={i+1} value={(i+1).toString()}>{m}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.month} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Tahun <span className="text-red-500">*</span></Label>
                                        <Select value={data.year} onValueChange={v => setData('year', v)}>
                                            <SelectTrigger><SelectValue placeholder="Tahun" /></SelectTrigger>
                                            <SelectContent>
                                                {[2025, 2026, 2027].map((y) => <SelectItem key={y} value={y.toString()}>{y}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.year} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Tanggal Mulai Cut-off <span className="text-red-500">*</span></Label>
                                        <Input type="date" value={data.period_start} onChange={e => setData('period_start', e.target.value)} required />
                                        <InputError message={errors.period_start} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Tanggal Akhir Cut-off <span className="text-red-500">*</span></Label>
                                        <Input type="date" value={data.period_end} onChange={e => setData('period_end', e.target.value)} required />
                                        <InputError message={errors.period_end} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Rencana Tanggal Pencairan</Label>
                                    <Input type="date" value={data.payment_date} onChange={e => setData('payment_date', e.target.value)} />
                                    <p className="text-xs text-muted-foreground mt-1">Opsional: Tanggal target transfer bank.</p>
                                    <InputError message={errors.payment_date} />
                                </div>

                                <div className="space-y-2">
                                    <Label>Catatan Tambahan</Label>
                                    <Input value={data.notes} onChange={e => setData('notes', e.target.value)} placeholder="Catatan internal..." />
                                </div>

                                <div className="flex justify-end pt-4">
                                    <Button type="submit" disabled={processing} className="w-full sm:w-auto">
                                        Buat Draft Payroll <Play className="size-4 ml-2" />
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Create.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Payroll', href: '/payroll' }, { title: 'Baru' }]} />;
