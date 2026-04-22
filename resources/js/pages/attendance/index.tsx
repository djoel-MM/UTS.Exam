import { Head, Link, router, useForm } from '@inertiajs/react';
import { Calendar as CalendarIcon, Filter, Plus, Search, CheckCircle2, XCircle, Clock, AlertTriangle } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

interface Attendance {
    id: number;
    employee_id: number;
    date: string;
    check_in?: string;
    check_out?: string;
    work_hours?: number;
    status: string;
    notes?: string;
    employee: { id: number; name: string; nik: string; department_id: number };
}

interface Employee { id: number; name: string; nik: string; }

interface Props {
    attendances: { data: Attendance[]; current_page: number; last_page: number; total: number };
    employees: Employee[];
    filters: { month?: string; year?: string; employee_id?: string };
    month: string;
    year: string;
}

const statusMap: Record<string, { label: string; class: string; icon: any }> = {
    present: { label: 'Hadir', class: 'bg-emerald-500/10 text-emerald-600', icon: CheckCircle2 },
    absent: { label: 'Mangkir', class: 'bg-red-500/10 text-red-600', icon: XCircle },
    sick: { label: 'Sakit', class: 'bg-yellow-500/10 text-yellow-600', icon: AlertTriangle },
    leave: { label: 'Cuti', class: 'bg-blue-500/10 text-blue-600', icon: CalendarIcon },
    holiday: { label: 'Libur', class: 'bg-zinc-500/10 text-zinc-600', icon: CalendarIcon },
    off: { label: 'Off', class: 'bg-zinc-500/10 text-zinc-600', icon: Clock },
};

export default function Index({ attendances, employees, filters, month, year }: Props) {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        check_in: '',
        check_out: '',
        status: 'present',
        notes: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/attendance', {
            onSuccess: () => {
                setIsAddModalOpen(false);
                reset();
            },
        });
    };

    const handleFilter = (key: string, value: string) => {
        router.get('/attendance', { ...filters, [key]: value }, { preserveState: true, replace: true });
    };

    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

    return (
        <>
            <Head title="Data Absensi" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Data Absensi</h1>
                        <p className="text-muted-foreground text-sm">Kelola dan pantau catatan kehadiran karyawan.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link href="/attendance/monitor" className="bg-secondary text-secondary-foreground hover:bg-secondary/80 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors">
                            <Clock className="size-4" /> Monitor Hari Ini
                        </Link>
                        
                        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                            <DialogTrigger asChild>
                                <Button className="gap-2">
                                    <Plus className="size-4" /> Input Manual
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Input Absensi Manual</DialogTitle>
                                    <DialogDescription>Masukkan data kehadiran karyawan secara manual.</DialogDescription>
                                </DialogHeader>
                                <form onSubmit={submit} className="space-y-4 py-4">
                                    <div className="space-y-2">
                                        <Label>Karyawan</Label>
                                        <Select value={data.employee_id} onValueChange={v => setData('employee_id', v)}>
                                            <SelectTrigger><SelectValue placeholder="Pilih Karyawan" /></SelectTrigger>
                                            <SelectContent>
                                                {employees.map(e => <SelectItem key={e.id} value={e.id.toString()}>{e.name} ({e.nik})</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Tanggal</Label>
                                            <Input type="date" value={data.date} onChange={e => setData('date', e.target.value)} required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Status</Label>
                                            <Select value={data.status} onValueChange={v => setData('status', v)}>
                                                <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                                                <SelectContent>
                                                    {Object.entries(statusMap).map(([key, item]) => (
                                                        <SelectItem key={key} value={key}>{item.label}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    {data.status === 'present' && (
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Jam Masuk</Label>
                                                <Input type="time" value={data.check_in} onChange={e => setData('check_in', e.target.value)} required={data.status === 'present'} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Jam Keluar</Label>
                                                <Input type="time" value={data.check_out} onChange={e => setData('check_out', e.target.value)} />
                                            </div>
                                        </div>
                                    )}
                                    <div className="space-y-2">
                                        <Label>Catatan Tambahan</Label>
                                        <Input value={data.notes} onChange={e => setData('notes', e.target.value)} placeholder="Alasan telat, dll..." />
                                    </div>
                                    <DialogFooter className="pt-4">
                                        <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>Batal</Button>
                                        <Button type="submit" disabled={processing}>Simpan Absensi</Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex flex-col md:flex-row gap-4 items-end">
                            <div className="space-y-1.5 flex-1">
                                <Label>Pilih Karyawan</Label>
                                <Select value={filters.employee_id || 'all'} onValueChange={v => handleFilter('employee_id', v === 'all' ? '' : v)}>
                                    <SelectTrigger><SelectValue placeholder="Semua Karyawan" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Karyawan</SelectItem>
                                        {employees.map(e => <SelectItem key={e.id} value={e.id.toString()}>{e.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1.5 w-[160px]">
                                <Label>Bulan</Label>
                                <Select value={month.toString()} onValueChange={v => handleFilter('month', v)}>
                                    <SelectTrigger><SelectValue placeholder="Bulan" /></SelectTrigger>
                                    <SelectContent>
                                        {months.map((m, i) => <SelectItem key={i+1} value={(i+1).toString()}>{m}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1.5 w-[120px]">
                                <Label>Tahun</Label>
                                <Select value={year.toString()} onValueChange={v => handleFilter('year', v)}>
                                    <SelectTrigger><SelectValue placeholder="Tahun" /></SelectTrigger>
                                    <SelectContent>
                                        {[2024, 2025, 2026, 2027].map(y => <SelectItem key={y} value={y.toString()}>{y}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {attendances.data.length > 0 ? (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                                        <th className="pb-3 font-medium">Tanggal</th>
                                        <th className="pb-3 font-medium">Karyawan</th>
                                        <th className="pb-3 font-medium text-center">Masuk - Keluar</th>
                                        <th className="pb-3 font-medium text-center">Durasi</th>
                                        <th className="pb-3 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {attendances.data.map(att => {
                                        const StatusIcon = statusMap[att.status]?.icon || CheckCircle2;
                                        return (
                                            <tr key={att.id} className="hover:bg-muted/40 transition-colors">
                                                <td className="py-3 font-medium">
                                                    {new Date(att.date).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })}
                                                </td>
                                                <td className="py-3">
                                                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{att.employee?.name}</div>
                                                    <div className="text-xs text-muted-foreground">{att.employee?.nik}</div>
                                                </td>
                                                <td className="py-3 text-center">
                                                    {att.status === 'present' ? (
                                                        <span className="font-mono text-xs font-medium tracking-wide">
                                                            <span className={att.check_in > '09:00:00' ? 'text-red-500' : ''}>{att.check_in?.substring(0, 5) || '--:--'}</span>
                                                            <span className="mx-2 text-muted-foreground">-</span>
                                                            {att.check_out?.substring(0, 5) || '--:--'}
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
                                                    )}
                                                </td>
                                                <td className="py-3 text-center font-medium">
                                                    {att.work_hours ? `${att.work_hours} jam` : '-'}
                                                </td>
                                                <td className="py-3">
                                                    <div className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusMap[att.status]?.class || ''}`}>
                                                        <StatusIcon className="size-3" />
                                                        {statusMap[att.status]?.label}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-center text-sm text-muted-foreground">
                                <CalendarIcon className="size-12 mb-3 text-muted-foreground/50" />
                                <p className="font-medium">Tidak ada data absensi</p>
                                <p>Belum ada catatan pada periode ini.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Absensi', href: '/attendance' }, { title: 'Data Absensi' }]} />;
