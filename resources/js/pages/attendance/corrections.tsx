import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Check, CheckCircle2, ClipboardList, X } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

interface Correction {
    id: number;
    employee: { id: number; name: string; nik: string; };
    original_check_in: string;
    original_check_out?: string;
    corrected_check_in?: string;
    corrected_check_out?: string;
    reason: string;
    status: string;
    approvedBy?: { id: number; name: string; };
    created_at: string;
}

interface Props {
    corrections: { data: Correction[]; total: number; current_page: number; };
}

function ApproveModal({ correction }: { correction: Correction }) {
    const [open, setOpen] = useState(false);
    const { data, setData, post, processing } = useForm({ notes: '' });

    const handleAction = (action: 'approve' | 'reject') => {
        post(`/attendance/corrections/${correction.id}/${action}`, {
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
                    <DialogTitle>Proses Koreksi Absensi</DialogTitle>
                    <DialogDescription>Pengajuan perubahan data absensi oleh {correction.employee.name}.</DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm bg-muted rounded-lg p-3">
                        <div>
                            <span className="text-muted-foreground block text-xs">Data Asli</span>
                            <div className="font-mono mt-1">{correction.original_check_in?.substring(0,5)} - {correction.original_check_out?.substring(0,5) || '??:??'}</div>
                        </div>
                        <div>
                            <span className="text-muted-foreground block text-xs">Koreksi Ke</span>
                            <div className="font-mono mt-1 text-primary">{correction.corrected_check_in?.substring(0,5) || '??:??'} - {correction.corrected_check_out?.substring(0,5) || '??:??'}</div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Alasan Koreksi</Label>
                        <div className="text-sm p-3 border rounded-md bg-zinc-50 dark:bg-zinc-900/50">{correction.reason}</div>
                    </div>
                    <div className="space-y-2">
                        <Label>Catatan Approval (Opsional)</Label>
                        <Input value={data.notes} onChange={e => setData('notes', e.target.value)} placeholder="Tuliskan catatan..." />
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

export default function Corrections({ corrections }: Props) {
    return (
        <>
            <Head title="Koreksi Absensi" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/attendance" className="text-muted-foreground hover:text-foreground">
                            <ArrowLeft className="size-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Koreksi Absensi</h1>
                            <p className="text-muted-foreground text-sm">Persetujuan perubahan waktu kehadiran.</p>
                        </div>
                    </div>
                </div>

                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2"><ClipboardList className="size-5 text-indigo-500" /> Daftar Pengajuan Koreksi</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {corrections.data.length > 0 ? (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                                        <th className="pb-3 font-medium">Tanggal Pengajuan</th>
                                        <th className="pb-3 font-medium">Karyawan</th>
                                        <th className="pb-3 font-medium">Perubahan Waktu</th>
                                        <th className="pb-3 font-medium">Alasan</th>
                                        <th className="pb-3 font-medium">Status</th>
                                        <th className="pb-3 font-medium text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {corrections.data.map(corr => (
                                        <tr key={corr.id} className="hover:bg-muted/40 transition-colors">
                                            <td className="py-3 text-muted-foreground">
                                                {new Date(corr.created_at).toLocaleDateString('id-ID')}
                                            </td>
                                            <td className="py-3">
                                                <div className="font-medium">{corr.employee.name}</div>
                                                <div className="text-xs text-muted-foreground">{corr.employee.nik}</div>
                                            </td>
                                            <td className="py-3">
                                                <div className="flex items-center gap-2 text-xs">
                                                    <span className="text-muted-foreground line-through">
                                                        {corr.original_check_in?.substring(0,5)} - {corr.original_check_out?.substring(0,5) || '??:??'}
                                                    </span>
                                                    <span className="text-primary font-medium">
                                                        {corr.corrected_check_in?.substring(0,5)} - {corr.corrected_check_out?.substring(0,5) || '??:??'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <span className="truncate max-w-[200px] inline-block" title={corr.reason}>{corr.reason}</span>
                                            </td>
                                            <td className="py-3">
                                                {corr.status === 'pending' && <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-none">Pending</Badge>}
                                                {corr.status === 'approved' && <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-none">Disetujui</Badge>}
                                                {corr.status === 'rejected' && <Badge variant="outline" className="bg-red-500/10 text-red-600 border-none">Ditolak</Badge>}
                                            </td>
                                            <td className="py-3 text-right">
                                                {corr.status === 'pending' ? (
                                                    <ApproveModal correction={corr} />
                                                ) : (
                                                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Oleh: {corr.approvedBy?.name}</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-center py-12 text-muted-foreground text-sm">
                                <CheckCircle2 className="size-12 mx-auto mb-3 text-emerald-500/50" />
                                <p className="font-medium">Tidak ada pengajuan koreksi</p>
                                <p>Semua absensi telah tertangani.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Corrections.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Absensi', href: '/attendance' }, { title: 'Koreksi Absensi' }]} />;
