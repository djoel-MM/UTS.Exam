import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Building2, Calendar, Edit, Mail, MapPin, Phone, User, BadgeDollarSign, Target, Gift, ScrollText } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Employee {
    id: number;
    nik: string;
    npwp?: string;
    name: string;
    email: string;
    phone?: string;
    gender?: string;
    birth_date?: string;
    birth_place?: string;
    address?: string;
    employment_status: string;
    join_date: string;
    end_date?: string;
    basic_salary: number;
    ptkp_status: string;
    ptkp_amount?: number;
    bank_name?: string;
    bank_account_number?: string;
    bank_account_name?: string;
    is_active: boolean;
    department?: { id: number; name: string };
    position?: { id: number; name: string };
    salary_grade?: { id: number; name: string };
    salary_components?: any[];
    payroll_items?: any[];
    kpi_scores?: any[];
    bonus_records?: any[];
}

const statusMap: Record<string, { label: string; class: string }> = {
    permanent: { label: 'Tetap', class: 'bg-emerald-500/10 text-emerald-600' },
    contract: { label: 'Kontrak', class: 'bg-blue-500/10 text-blue-600' },
    probation: { label: 'Probation', class: 'bg-yellow-500/10 text-yellow-600' },
    intern: { label: 'Magang', class: 'bg-zinc-500/10 text-zinc-600' },
};

const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

export default function Show({ employee }: { employee: Employee }) {
    return (
        <>
            <Head title={`Detail - ${employee.name}`} />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-6xl mx-auto w-full">
                {/* Header Action */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/employees" className="text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 p-2 rounded-full transition-colors">
                            <ArrowLeft className="size-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold tracking-tight">{employee.name}</h1>
                                {!employee.is_active && (
                                    <Badge variant="destructive">Nonaktif</Badge>
                                )}
                            </div>
                            <p className="text-muted-foreground text-sm">{employee.nik} • {employee.position?.name || 'Tidak ada jabatan'}</p>
                        </div>
                    </div>
                    <Link
                        href={`/employees/${employee.id}/edit`}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
                    >
                        <Edit className="size-4" />
                        Edit Karyawan
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Profil Singkat (Left Column) */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader className="pb-4">
                                <CardTitle>Profil Karyawan</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex flex-col items-center mb-6">
                                    <div className="bg-primary/10 flex size-24 shrink-0 items-center justify-center rounded-full mb-4">
                                        <User className="text-primary size-10" />
                                    </div>
                                    <h3 className="font-semibold text-lg">{employee.name}</h3>
                                    <p className="text-muted-foreground text-sm">{employee.department?.name || 'Belum ada departemen'}</p>
                                    <div className="mt-2">
                                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusMap[employee.employment_status]?.class || ''}`}>
                                            {statusMap[employee.employment_status]?.label}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3 text-sm">
                                    <div className="flex items-center gap-3">
                                        <Mail className="size-4 text-muted-foreground shrink-0" />
                                        <span>{employee.email}</span>
                                    </div>
                                    {employee.phone && (
                                        <div className="flex items-center gap-3">
                                            <Phone className="size-4 text-muted-foreground shrink-0" />
                                            <span>{employee.phone}</span>
                                        </div>
                                    )}
                                    {employee.address && (
                                        <div className="flex items-start gap-3">
                                            <MapPin className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                                            <span className="leading-snug">{employee.address}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-3 pt-3 border-t">
                                        <Calendar className="size-4 text-muted-foreground shrink-0" />
                                        <span>Bergabung: {new Date(employee.join_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric'})}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="pb-4">
                                <CardTitle>Data Keuangan Dasar</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 text-sm">
                                <div className="grid grid-cols-2 gap-y-3">
                                    <div className="text-muted-foreground">Golongan Gaji</div>
                                    <div className="font-medium text-right">{employee.salary_grade?.name || '-'}</div>

                                    <div className="text-muted-foreground">Gaji Pokok</div>
                                    <div className="font-semibold text-right">{formatRupiah(employee.basic_salary)}</div>

                                    <div className="text-muted-foreground">Status PTKP</div>
                                    <div className="font-medium text-right">{employee.ptkp_status}</div>

                                    <div className="text-muted-foreground">NPWP</div>
                                    <div className="font-medium text-right">{employee.npwp || '-'}</div>
                                </div>
                                
                                {employee.bank_name && (
                                    <div className="pt-3 border-t mt-3">
                                        <div className="text-xs text-muted-foreground mb-1">Rekening Bank</div>
                                        <div className="font-medium">{employee.bank_name}</div>
                                        <div className="tracking-widest my-1">{employee.bank_account_number}</div>
                                        <div className="text-muted-foreground text-xs uppercase">{employee.bank_account_name}</div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Rincian Detail (Right Column) */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Komponen Gaji Tambahan */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <BadgeDollarSign className="size-5 text-indigo-500" />
                                    <CardTitle>Komponen Gaji Tetap</CardTitle>
                                </div>
                                <CardDescription>Tunjangan dan potongan tetap bulanan di luar gaji pokok.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {employee.salary_components && employee.salary_components.length > 0 ? (
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                                                <th className="pb-2 font-medium">Komponen</th>
                                                <th className="pb-2 font-medium">Jenis</th>
                                                <th className="pb-2 font-medium text-right">Layanan Nominal</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {employee.salary_components.map((comp) => (
                                                <tr key={comp.id} className="hover:bg-muted/40 transition-colors">
                                                    <td className="py-2.5 font-medium">{comp.name}</td>
                                                    <td className="py-2.5">
                                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${comp.type === 'allowance' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                                            {comp.type === 'allowance' ? 'Tunjangan' : 'Potongan'}
                                                        </span>
                                                    </td>
                                                    <td className="py-2.5 text-right font-medium">
                                                        {comp.pivot?.amount ? formatRupiah(comp.pivot.amount) : 'Berdasarkan Kehadiran'}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="text-center py-6 text-muted-foreground text-sm">
                                        Belum ada komponen gaji tetap yang ditambahkan.
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Riwayat Payroll Terakhir */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <ScrollText className="size-5 text-violet-500" />
                                    <CardTitle>Riwayat Payroll Terakhir</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {employee.payroll_items && employee.payroll_items.length > 0 ? (
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                                                <th className="pb-2 font-medium">Periode</th>
                                                <th className="pb-2 font-medium text-right">Total Bruto</th>
                                                <th className="pb-2 font-medium text-right">Potongan</th>
                                                <th className="pb-2 font-medium text-right">Take Home Pay</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {employee.payroll_items.slice(0, 5).map((item) => (
                                                <tr key={item.id} className="hover:bg-muted/40 transition-colors">
                                                    <td className="py-3 font-medium">
                                                        {item.payroll_run?.name || `Period ${item.payroll_run_id}`}
                                                    </td>
                                                    <td className="py-3 text-right">{formatRupiah(item.gross_salary)}</td>
                                                    <td className="py-3 text-right text-red-500">-{formatRupiah(item.total_deductions)}</td>
                                                    <td className="py-3 text-right font-semibold text-emerald-600 dark:text-emerald-400">{formatRupiah(item.net_salary)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="text-center py-6 text-muted-foreground text-sm">
                                        Belum ada riwayat penggajian pada sistem.
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* KPI Metrics */}
                            <Card>
                                <CardHeader className="pb-4">
                                    <div className="flex items-center gap-2">
                                        <Target className="size-5 text-amber-500" />
                                        <CardTitle className="text-base">Performa KPI</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    {employee.kpi_scores && employee.kpi_scores.length > 0 ? (
                                        <div className="space-y-4">
                                            {employee.kpi_scores.slice(0, 3).map((score) => (
                                                <div key={score.id} className="space-y-1">
                                                    <div className="flex justify-between text-sm">
                                                        <span className="font-medium truncate pr-4">{score.target?.framework?.name || 'KPI'}</span>
                                                        <span className="font-semibold">{score.final_score}%</span>
                                                    </div>
                                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                        <div className="h-full bg-amber-500" style={{ width: `${Math.min(100, score.final_score)}%` }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-4 text-muted-foreground text-sm">Belum ada penilaian KPI.</div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Bonus & Penalty */}
                            <Card>
                                <CardHeader className="pb-4">
                                    <div className="flex items-center gap-2">
                                        <Gift className="size-5 text-pink-500" />
                                        <CardTitle className="text-base">Bonus Terakhir</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    {employee.bonus_records && employee.bonus_records.length > 0 ? (
                                        <div className="space-y-3">
                                            {employee.bonus_records.slice(0, 3).map((bonus) => (
                                                <div key={bonus.id} className="flex justify-between items-center text-sm border-b pb-2 last:border-0 last:pb-0">
                                                    <div>
                                                        <div className="font-medium">{bonus.type}</div>
                                                        <div className="text-xs text-muted-foreground capitalize">{bonus.status}</div>
                                                    </div>
                                                    <div className="font-semibold text-emerald-600 dark:text-emerald-400">
                                                        +{formatRupiah(bonus.amount)}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-4 text-muted-foreground text-sm">Tidak ada catatan bonus terbaru.</div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Show.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[
    { title: 'Karyawan', href: '/employees' }, 
    { title: 'Detail Karyawan', href: '#' }
]} />;
