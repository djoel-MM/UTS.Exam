import { Head, Link } from '@inertiajs/react';
import { Target, Calendar, CheckCircle } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface TargetModel {
    id: number;
    employee: { name: string; nik: string };
    framework: { name: string };
    year: number;
    period: number;
    score_count: number;
    targets: any[];
}

interface Props {
    targets: { data: TargetModel[]; total: number; current_page: number; };
    employees: any[];
    frameworks: any[];
}

export default function Targets({ targets }: Props) {
    return (
        <>
            <Head title="Target KPI Karyawan" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Ekspektasi & Target KPI</h1>
                        <p className="text-muted-foreground text-sm">Menetapkan target kuantitatif dan kualitatif berdasarkan Framework ke setiap karyawan.</p>
                    </div>
                    <Button className="gap-2"><Target className="size-4" /> Tetapkan Target Baru</Button>
                </div>

                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2"><Calendar className="size-5 text-indigo-500" /> Daftar Target Terjadwal</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {targets.data.length > 0 ? (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                                        <th className="pb-3 font-medium">Periode</th>
                                        <th className="pb-3 font-medium">Karyawan</th>
                                        <th className="pb-3 font-medium">Framework</th>
                                        <th className="pb-3 font-medium text-center">Status Evaluasi</th>
                                        <th className="pb-3 font-medium text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {targets.data.map(item => (
                                        <tr key={item.id} className="hover:bg-muted/40 transition-colors">
                                            <td className="py-3 font-medium">
                                                Period {item.period} / {item.year}
                                            </td>
                                            <td className="py-3">
                                                <div className="font-semibold text-zinc-900 dark:text-zinc-100">{item.employee?.name}</div>
                                                <div className="text-xs text-muted-foreground">{item.employee?.nik}</div>
                                            </td>
                                            <td className="py-3 font-medium text-muted-foreground">
                                                {item.framework?.name}
                                            </td>
                                            <td className="py-3 text-center">
                                                {item.score_count > 0 ? (
                                                    <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 shadow-none">Tertilai</Badge>
                                                ) : (
                                                    <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-none">Menunggu Nilai</Badge>
                                                )}
                                            </td>
                                            <td className="py-3 text-right">
                                                <Button size="sm" variant="ghost" className="text-primary">
                                                    {item.score_count > 0 ? 'Lihat Hasil' : 'Beri Nilai'}
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-center py-12 text-muted-foreground text-sm">
                                <Target className="size-12 mx-auto mb-3 text-muted-foreground/30" />
                                <p className="font-medium">Belum ada target yang dibuat</p>
                                <p className="mt-1">Pilih framework dan tetapkan target untuk karyawan-karyawan Anda.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Targets.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'KPI', href: '/kpi/frameworks' }, { title: 'Target' }]} />;
