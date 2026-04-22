import { Head, Link, useForm } from '@inertiajs/react';
import { Target, BookOpen, Building2, UserCircle2, Plus } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

interface Framework {
    id: number;
    name: string;
    code: string;
    description?: string;
    period_type: string;
    is_active: boolean;
    department?: { name: string };
    position?: { name: string };
    targets_count: number;
    indicators: any[];
}

interface Props {
    frameworks: { data: Framework[]; current_page: number; total: number; };
    departments: { id: number; name: string }[];
    positions: { id: number; name: string }[];
}

export default function Frameworks({ frameworks, departments, positions }: Props) {
    const [open, setOpen] = useState(false);
    
    // Stub form for now to represent UI
    const { data, setData, post, processing } = useForm({
        name: '',
        code: '',
        period_type: 'monthly',
        indicators: [{ name: '', weight: 100, target_type: 'quantitative' }],
    });

    return (
        <>
            <Head title="Framework KPI" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Katalog Framework KPI</h1>
                        <p className="text-muted-foreground text-sm">Kelola dan desain standar penilaian kinerja (KPI) perusahaan.</p>
                    </div>
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button className="gap-2"><Plus className="size-4" /> Framework Baru</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Framework KPI Baru</DialogTitle>
                                <DialogDescription>Tambahkan indikator standar yang akan digunakan untuk mengukur kinerja.</DialogDescription>
                            </DialogHeader>
                            <div className="py-4 text-center text-muted-foreground">
                                Form dinamis untuk membuat indikator KPI.
                                <br /> <span className="text-xs text-amber-500">(Fitur form lengkap under construction)</span>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {frameworks.data.length > 0 ? frameworks.data.map(fw => (
                        <Card key={fw.id} className="flex flex-col overflow-hidden transition-all hover:border-primary/30 hover:shadow-md">
                            <CardHeader className="bg-muted/30 border-b pb-4">
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <BookOpen className="size-4 text-primary" />
                                            <CardTitle className="text-lg">{fw.name}</CardTitle>
                                        </div>
                                        <CardDescription className="font-mono text-xs text-primary/70">{fw.code}</CardDescription>
                                    </div>
                                    <Badge variant={fw.is_active ? "default" : "secondary"}>
                                        {fw.period_type}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 pt-6 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <p className="text-sm text-muted-foreground line-clamp-2">{fw.description || 'Tidak ada deskripsi.'}</p>
                                    
                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Building2 className="size-4" /> 
                                            <span className="truncate">{fw.department?.name || 'Semua Dept'}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <UserCircle2 className="size-4" />
                                            <span className="truncate">{fw.position?.name || 'Semua Jabatan'}</span>
                                        </div>
                                    </div>

                                    {fw.indicators && (
                                        <div className="pt-4 border-t space-y-2">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Indikator Terdaftar</p>
                                            {fw.indicators.slice(0,3).map((ind, i) => (
                                                <div key={i} className="flex items-center justify-between text-sm">
                                                    <span className="truncate w-3/4">{ind.name}</span>
                                                    <span className="font-medium text-emerald-600 dark:text-emerald-500">{ind.weight}%</span>
                                                </div>
                                            ))}
                                            {fw.indicators.length > 3 && (
                                                <div className="text-xs text-muted-foreground mt-2 italic">+ {fw.indicators.length - 3} indikator lainnya</div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                <div className="mt-6 pt-4 border-t flex items-center justify-between">
                                    <div className="flex gap-2 text-xs">
                                        <Badge variant="outline" className="font-normal text-muted-foreground">🎯 {fw.targets_count} Target Aktif</Badge>
                                    </div>
                                    <Button variant="ghost" size="sm" className="h-8 text-primary">Detail / Edit</Button>
                                </div>
                            </CardContent>
                        </Card>
                    )) : (
                        <div className="col-span-full py-16 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                            <Target className="size-12 mx-auto mb-3 opacity-50" />
                            <p className="font-medium">Belum ada Framework KPI</p>
                            <p className="text-sm mt-1 mb-4">Mulai dengan menentukan acuan indikator penilaian kinerja karyawan.</p>
                            <Button variant="outline" onClick={() => setOpen(true)}>Buat Framework Pertama</Button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

Frameworks.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'KPI', href: '/kpi/frameworks' }, { title: 'Framework' }]} />;
