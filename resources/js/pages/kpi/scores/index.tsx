import { Head, Link } from '@inertiajs/react';
import { Target, Award, LineChart } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface KpiScore {
    id: number;
    employee: { name: string; nik: string };
    target: { framework: { name: string }; year: number; period: number };
    total_score: number;
    achievement_percentage: number;
    created_at: string;
}

interface Props {
    scores: { data: KpiScore[]; total: number; current_page: number; };
}

export default function Scores({ scores }: Props) {
    return (
        <>
            <Head title="Penilaian KPI Karyawan" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Hasil Penilaian (Scoring)</h1>
                        <p className="text-muted-foreground text-sm">Review capaian kinerja dan skor akhir per karyawan yang digunakan sebagai dasar perhitungan bonus/penalti.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {scores.data.length > 0 ? scores.data.map(score => {
                        const isGood = score.achievement_percentage >= 80;
                        const isBad = score.achievement_percentage < 50;
                        return (
                            <Card key={score.id} className="relative overflow-hidden group hover:border-primary/40 transition-colors">
                                <div className={`absolute top-0 right-0 w-2 h-full ${isGood ? 'bg-emerald-500' : isBad ? 'bg-red-500' : 'bg-amber-500'}`} />
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start pr-4">
                                        <div>
                                            <CardTitle className="text-base">{score.employee?.name}</CardTitle>
                                            <div className="text-xs text-muted-foreground mt-1">{score.target?.framework?.name}</div>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-end justify-between mt-2">
                                        <div>
                                            <span className="text-xs text-muted-foreground block mb-1">Total Capaian</span>
                                            <div className={`text-3xl font-bold ${isGood ? 'text-emerald-600 dark:text-emerald-500' : isBad ? 'text-red-500' : 'text-amber-500'}`}>
                                                {score.achievement_percentage}%
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-xs text-muted-foreground block mb-1">Weighted Score</span>
                                            <div className="text-xl font-semibold text-zinc-700 dark:text-zinc-300">
                                                {score.total_score}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t text-xs text-muted-foreground flex justify-between items-center pr-4">
                                        <span>Period {score.target?.period} / {score.target?.year}</span>
                                        <span>Evaluated {new Date(score.created_at).toLocaleDateString('id-ID', {month:'short', year:'numeric'})}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    }) : (
                        <div className="col-span-full py-16 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                            <Award className="size-12 mx-auto mb-3 opacity-50" />
                            <p className="font-medium">Belum ada evaluasi kinerja yang disubmit.</p>
                            <p className="text-sm mt-1 mb-4">Gunakan menu Target KPI untuk mulai memberi nilai pada karyawan.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

Scores.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'KPI', href: '/kpi/frameworks' }, { title: 'Penilaian (Scoring)' }]} />;
