import { Head, Link } from '@inertiajs/react';
import { Users, Clock, ArrowLeft, Building2 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface Employee { id: number; name: string; nik: string; department?: { id: number; name: string } }
interface Attendance { id: number; check_in: string; check_out?: string; employee: Employee }
interface Summary { present: number; absent: number; total: number; date: string; }

interface Props {
    present_today: Attendance[];
    absent_today: Employee[];
    summary: Summary;
}

export default function Monitor({ present_today, absent_today, summary }: Props) {
    const presenceRate = summary.total > 0 ? Math.round((summary.present / summary.total) * 100) : 0;

    return (
        <>
            <Head title="Monitor Absensi" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link href="/attendance" className="text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="size-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Monitor Absensi Harian</h1>
                        <p className="text-muted-foreground text-sm">
                            Pantauan langsung kehadiran tanggal {new Date(summary.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Tingkat Kehadiran</p>
                                    <h2 className="text-3xl font-bold mt-1 text-primary">{presenceRate}%</h2>
                                </div>
                                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Users className="size-6 text-primary" />
                                </div>
                            </div>
                            <div className="mt-4 w-full bg-muted rounded-full h-2">
                                <div className="bg-primary h-2 rounded-full" style={{ width: `${presenceRate}%` }} />
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Hadir (Log In)</p>
                                    <h2 className="text-3xl font-bold mt-1 text-emerald-600 dark:text-emerald-500">{summary.present}</h2>
                                    <p className="text-xs text-muted-foreground mt-1">karyawan</p>
                                </div>
                                <div className="size-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                    <Clock className="size-6 text-emerald-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Belum Hadir / Absen</p>
                                    <h2 className="text-3xl font-bold mt-1 text-red-600 dark:text-red-500">{summary.absent}</h2>
                                    <p className="text-xs text-muted-foreground mt-1">karyawan</p>
                                </div>
                                <div className="size-12 rounded-full bg-red-500/10 flex items-center justify-center">
                                    <Users className="size-6 text-red-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader className="border-b bg-muted/20">
                            <CardTitle className="text-emerald-700 dark:text-emerald-500 flex items-center gap-2 text-lg">
                                <Clock className="size-5" /> Karyawan Hadir ({present_today.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y max-h-[500px] overflow-y-auto">
                                {present_today.map(att => (
                                    <div key={att.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="size-10">
                                                <AvatarFallback className="bg-primary/10 text-primary font-medium">{att.employee.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium text-sm">{att.employee.name}</p>
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <span>{att.employee.nik}</span>
                                                    {att.employee.department && (
                                                        <>
                                                            <span>•</span>
                                                            <Building2 className="size-3" />
                                                            <span>{att.employee.department.name}</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-none">
                                                In: {att.check_in.substring(0, 5)}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                                {present_today.length === 0 && <div className="p-8 text-center text-muted-foreground">Belum ada karyawan yang check-in.</div>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="border-b bg-muted/20">
                            <CardTitle className="text-red-700 dark:text-red-500 flex items-center gap-2 text-lg">
                                <Users className="size-5" /> Belum Hadir ({absent_today.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y max-h-[500px] overflow-y-auto">
                                {absent_today.map(emp => (
                                    <div key={emp.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="size-10">
                                                <AvatarFallback className="bg-muted text-muted-foreground">{emp.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium text-sm opacity-80">{emp.name}</p>
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <span>{emp.nik}</span>
                                                    {emp.department && (
                                                        <>
                                                            <span>•</span>
                                                            <span>{emp.department.name}</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <Badge variant="secondary" className="text-xs">Absent</Badge>
                                    </div>
                                ))}
                                {absent_today.length === 0 && <div className="p-8 text-center text-muted-foreground">Semua karyawan telah hadir.</div>}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Monitor.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Absensi', href: '/attendance' }, { title: 'Monitor' }]} />;
