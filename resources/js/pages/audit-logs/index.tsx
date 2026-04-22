import { Head, router } from '@inertiajs/react';
import { ShieldCheck, History, Search } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AuditLog {
    id: number;
    user: { id: number; name: string };
    event: string;
    auditable_type: string;
    auditable_id: number;
    old_values?: any;
    new_values?: any;
    ip_address: string;
    user_agent: string;
    created_at: string;
}

interface Props {
    logs: { data: AuditLog[]; current_page: number; total: number; links: any[] };
    filters: { event?: string; model?: string; date_from?: string; date_to?: string };
}

const getEventColor = (event: string) => {
    if (event === 'created') return 'bg-emerald-500/10 text-emerald-600 border-none';
    if (event === 'updated') return 'bg-blue-500/10 text-blue-600 border-none';
    if (event === 'deleted') return 'bg-red-500/10 text-red-600 border-none';
    if (event === 'approved') return 'bg-indigo-500/10 text-indigo-600 border-none';
    if (event === 'disbursed') return 'bg-amber-500/10 text-amber-600 border-none';
    return 'bg-zinc-500/10 text-zinc-600 border-none';
};

const formatAuditableType = (type: string) => {
    return type.split('\\').pop() || type;
};

export default function AuditLogs({ logs, filters }: Props) {
    const handleFilter = (key: string, value: string) => {
        router.get('/audit-logs', { ...filters, [key]: value }, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Audit Trail Log" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Audit Trail & System Logs</h1>
                        <p className="text-muted-foreground text-sm">Rekaman aktivitas penting dalam sistem (memenuhi standar kepatuhan).</p>
                    </div>
                </div>

                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex flex-col md:flex-row gap-4 items-end border-b pb-4">
                            <div className="space-y-1.5 flex-1 relative">
                                <Label>Cari Model/Tabel</Label>
                                <Input 
                                    placeholder="Contoh: Employee, PayrollRun..." 
                                    defaultValue={filters.model}
                                    onKeyDown={e => {
                                        if (e.key === 'Enter') handleFilter('model', e.currentTarget.value);
                                    }}
                                />
                            </div>
                            <div className="space-y-1.5 w-[160px]">
                                <Label>Event</Label>
                                <Select value={filters.event || 'all'} onValueChange={v => handleFilter('event', v === 'all' ? '' : v)}>
                                    <SelectTrigger><SelectValue placeholder="Semua Event" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Event</SelectItem>
                                        <SelectItem value="created">Created</SelectItem>
                                        <SelectItem value="updated">Updated</SelectItem>
                                        <SelectItem value="deleted">Deleted</SelectItem>
                                        <SelectItem value="approved">Approved</SelectItem>
                                        <SelectItem value="disbursed">Disbursed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1.5 w-[140px]">
                                <Label>Dari Tanggal</Label>
                                <Input type="date" value={filters.date_from || ''} onChange={e => handleFilter('date_from', e.target.value)} />
                            </div>
                            <div className="space-y-1.5 w-[140px]">
                                <Label>Sampai Tanggal</Label>
                                <Input type="date" value={filters.date_to || ''} onChange={e => handleFilter('date_to', e.target.value)} />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                        {logs.data.length > 0 ? (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                                        <th className="pb-3 pt-2 font-medium">Timestamp</th>
                                        <th className="pb-3 pt-2 font-medium">Pengguna</th>
                                        <th className="pb-3 pt-2 font-medium">Event & Modul</th>
                                        <th className="pb-3 pt-2 font-medium">Data ID</th>
                                        <th className="pb-3 pt-2 font-medium">Client Info</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {logs.data.map(log => (
                                        <tr key={log.id} className="hover:bg-muted/40 transition-colors">
                                            <td className="py-3 text-muted-foreground whitespace-nowrap">
                                                {new Date(log.created_at).toLocaleString('id-ID')}
                                            </td>
                                            <td className="py-3 font-medium">
                                                {log.user?.name || 'System / Batch'}
                                            </td>
                                            <td className="py-3">
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline" className={`uppercase tracking-wide text-[10px] ${getEventColor(log.event)}`}>
                                                        {log.event}
                                                    </Badge>
                                                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                                                        {formatAuditableType(log.auditable_type)}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-3 font-mono text-xs">
                                                ID: {log.auditable_id}
                                            </td>
                                            <td className="py-3">
                                                <div className="text-xs max-w-[200px] truncate" title={log.user_agent}>
                                                    {log.ip_address}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-center py-12 text-muted-foreground text-sm">
                                <History className="size-12 mx-auto mb-3 opacity-30" />
                                <p className="font-medium">Tidak ada log aktivitas</p>
                                <p className="mt-1">Coba sesuaikan fiter pencarian Anda.</p>
                            </div>
                        )}
                        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                            Menampilkan {logs.data.length} dari {logs.total} tercatat
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AuditLogs.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Audit Logs', href: '/audit-logs' }]} />;
