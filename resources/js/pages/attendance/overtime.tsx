import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Check, CheckCircle2, Clock, X } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

interface Overtime {
    id: number;
    employee: { id: number; name: string; nik: string; };
    date: string;
    start_time: string;
    end_time: string;
    hours: number;
    reason: string;
    status: string;
    approvedBy?: { id: number; name: string; };
    created_at: string;
}

interface Props {
    overtimes: { data: Overtime[]; total: number; current_page: number; };
}

function ApproveModal({ overtime }: { overtime: Overtime }) {
    const [open, setOpen] = useState(false);
    const { data, setData, post, processing } = useForm({ notes: '' });

    const handleAction = (action: 'approve' | 'reject') => {
        post(`/attendance/overtime/${overtime.id}/${action}`, {
            onSuccess: () => setOpen(false),
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="gap-2">Proses</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Persetujuan Lembur</DialogTitle>
                    <DialogDescription>Pengajuan lembur (overtime) oleh {overtime.employee.name}.</DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="bg-primary/5 rounded-lg p-4 border border-primary/10 flex items-center justify-between">
                        <div>
                            <span className="text-muted-foreground text-xs block">Tanggal & Waktu Lembur</span>
                            <div className="font-semibold">{new Date(overtime.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })}</div>
                            <div className="text-primary font-mono text-xl">{overtime.start_time.substring(0,5)} - {overtime.end_time.substring(0,5)}</div>
                        </div>
                        <div className="text-right">
                            <span className="text-muted-foreground text-xs block">Durasi</span>
                            <div className="text-3xl font-bold">{overtime.hours}<span className="text-base font-normal ml-1">jam</span></div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Alasan/Tugas Lembur</Label>
                        <div className="text-sm p-3 border rounded-md bg-zinc-50 dark:bg-zinc-900/50">{overtime.reason}</div>
                    </div>
                    <div className="space-y-2">
                        <Label>Catatan Approval (Opsional)</Label>
                        <Input value={data.notes} onChange={e => setData('notes', e.target.value)} placeholder="Catatan persetujuan..." />
                    </div>
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="destructive" onClick={() => handleAction('reject')} disabled={processing}><X className="size-4 mr-2" /> Tolak</Button>
                    <Button onClick={() => handleAction('approve')} disabled={processing} className="bg-emerald-600 hover:bg-emerald-700"><Check className="size-4 mr-2" /> Setujui</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function Overtime({ overtimes }: Props) {
    return (
        <>
            <Head title="Pengajuan Lembur" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link href="/attendance" className="text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="size-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Pengajuan Lembur</h1>
                        <p className="text-muted-foreground text-sm">Kelola dan persetujuan klaim jam tambahan karyawan.</p>
                    </div>
                </div>

                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2"><Clock className="size-5 text-amber-500" /> Daftar Pengajuan Aktif</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {overtimes.data.length > 0 ? (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                                        <th className="pb-3 font-medium">Tanggal Lembur</th>
                                        <th className="pb-3 font-medium">Karyawan</th>
                                        <th className="pb-3 font-medium">Jam</th>
                                        <th className="pb-3 font-medium">Durasi</th>
                                        <th className="pb-3 font-medium">Alasan Lembur</th>
                                        <th className="pb-3 font-medium">Status</th>
                                        <th className="pb-3 font-medium text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {overtimes.data.map(ot => (
                                        <tr key={ot.id} className="hover:bg-muted/40 transition-colors">
                                            <td className="py-3 font-medium">
                                                {new Date(ot.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </td>
                                            <td className="py-3">
                                                <div className="font-medium">{ot.employee.name}</div>
                                                <div className="text-xs text-muted-foreground">{ot.employee.nik}</div>
                                            </td>
                                            <td className="py-3 font-mono text-xs">
                                                {ot.start_time.substring(0,5)} - {ot.end_time.substring(0,5)}
                                            </td>
                                            <td className="py-3 font-medium text-amber-600 dark:text-amber-500">
                                                {ot.hours} jam
                                            </td>
                                            <td className="py-3">
                                                <span className="truncate max-w-[200px] inline-block" title={ot.reason}>{ot.reason}</span>
                                            </td>
                                            <td className="py-3">
                                                {ot.status === 'pending' && <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-none">Pending</Badge>}
                                                {ot.status === 'approved' && <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-none">Disetujui</Badge>}
                                                {ot.status === 'rejected' && <Badge variant="outline" className="bg-red-500/10 text-red-600 border-none">Ditolak</Badge>}
                                            </td>
                                            <td className="py-3 text-right">
                                                {ot.status === 'pending' ? (
                                                    <ApproveModal overtime={ot} />
                                                ) : (
                                                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md max-w-[120px] truncate inline-block">Apprv: {ot.approvedBy?.name}</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-center py-12 text-muted-foreground text-sm">
                                <CheckCircle2 className="size-12 mx-auto mb-3 text-emerald-500/50" />
                                <p className="font-medium">Tidak ada pengajuan lembur pending</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Overtime.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Absensi', href: '/attendance' }, { title: 'Pengajuan Lembur' }]} />;
