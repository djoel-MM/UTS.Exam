import { Head, Link, router } from '@inertiajs/react';
import { Plus, Search, Building2, User, MoreVertical, Edit, Eye, Filter } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface Employee {
    id: number;
    nik: string;
    name: string;
    email: string;
    employment_status: string;
    is_active: boolean;
    department?: { id: number; name: string };
    position?: { id: number; name: string };
}

interface Department {
    id: number;
    name: string;
}

interface Props {
    employees: {
        data: Employee[];
        links: any[];
        current_page: number;
        last_page: number;
        total: number;
    };
    departments: Department[];
    filters: {
        search?: string;
        department_id?: string;
        status?: string;
        is_active?: string;
    };
}

const statusMap: Record<string, { label: string; class: string }> = {
    permanent: { label: 'Tetap', class: 'bg-emerald-500/10 text-emerald-600' },
    contract: { label: 'Kontrak', class: 'bg-blue-500/10 text-blue-600' },
    probation: { label: 'Probation', class: 'bg-yellow-500/10 text-yellow-600' },
    intern: { label: 'Magang', class: 'bg-zinc-500/10 text-zinc-600' },
};

export default function Index({ employees, departments, filters }: Props) {
    const handleFilter = (key: string, value: string) => {
        router.get(
            '/employees',
            { ...filters, [key]: value },
            { preserveState: true, replace: true }
        );
    };

    return (
        <>
            <Head title="Karyawan" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Karyawan</h1>
                        <p className="text-muted-foreground text-sm">Kelola data master karyawan, jabatan, dan status kepegawaian.</p>
                    </div>
                    <Link
                        href="/employees/create"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                    >
                        <Plus className="size-4" />
                        Tambah Karyawan
                    </Link>
                </div>

                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center">
                            <div className="relative flex-1">
                                <Search className="text-muted-foreground absolute left-3 top-1/2 size-4 -translate-y-1/2" />
                                <Input
                                    placeholder="Cari karyawan (nama, nik)..."
                                    className="pl-9"
                                    defaultValue={filters.search}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleFilter('search', e.currentTarget.value);
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <Select
                                    value={filters.department_id || 'all'}
                                    onValueChange={(val) => handleFilter('department_id', val === 'all' ? '' : val)}
                                >
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Semua Departemen" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Departemen</SelectItem>
                                        {departments.map((d) => (
                                            <SelectItem key={d.id} value={d.id.toString()}>
                                                {d.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <Select
                                    value={filters.status || 'all'}
                                    onValueChange={(val) => handleFilter('status', val === 'all' ? '' : val)}
                                >
                                    <SelectTrigger className="w-[160px]">
                                        <SelectValue placeholder="Status Kontrak" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="permanent">Tetap</SelectItem>
                                        <SelectItem value="contract">Kontrak</SelectItem>
                                        <SelectItem value="probation">Probation</SelectItem>
                                        <SelectItem value="intern">Magang</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {employees.data.length > 0 ? (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-muted-foreground border-b text-left text-xs uppercase">
                                        <th className="pb-3 font-medium">Karyawan</th>
                                        <th className="pb-3 font-medium">Departemen / Jabatan</th>
                                        <th className="pb-3 font-medium">Status Pekerjaan</th>
                                        <th className="pb-3 font-medium">Status Aktif</th>
                                        <th className="pb-3 font-medium text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {employees.data.map((emp) => (
                                        <tr key={emp.id} className="hover:bg-muted/40 transition-colors">
                                            <td className="py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-primary/10 flex size-9 shrink-0 items-center justify-center rounded-full">
                                                        <User className="text-primary size-4" />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-zinc-900 dark:text-zinc-100">{emp.name}</p>
                                                        <p className="text-muted-foreground text-xs">{emp.nik}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <div className="flex flex-col">
                                                    <span className="font-medium">{emp.department?.name || '-'}</span>
                                                    <span className="text-muted-foreground text-xs">{emp.position?.name || '-'}</span>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                {emp.employment_status && (
                                                    <span
                                                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusMap[emp.employment_status]?.class || ''}`}
                                                    >
                                                        {statusMap[emp.employment_status]?.label}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-3">
                                                {emp.is_active ? (
                                                    <span className="bg-emerald-500/10 text-emerald-600 rounded-full px-2.5 py-0.5 text-xs font-medium">Aktif</span>
                                                ) : (
                                                    <span className="bg-red-500/10 text-red-600 rounded-full px-2.5 py-0.5 text-xs font-medium">Nonaktif</span>
                                                )}
                                            </td>
                                            <td className="py-3 text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="size-8">
                                                            <MoreVertical className="size-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/employees/${emp.id}`}>
                                                                <Eye className="mr-2 size-4" /> Detail
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/employees/${emp.id}/edit`}>
                                                                <Edit className="mr-2 size-4" /> Ubah Data
                                                            </Link>
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-muted-foreground flex flex-col items-center justify-center py-12 text-center text-sm">
                                <User className="text-muted-foreground/50 mb-3 size-12" />
                                <p className="font-medium">Tidak ada data karyawan</p>
                                <p>Ganti filter atau tambah karyawan baru.</p>
                            </div>
                        )}

                        {/* Pagination placeholder if needed */}
                        <div className="mt-4 flex items-center justify-between text-sm">
                            <div className="text-muted-foreground">
                                Menampilkan <span className="font-medium">{employees.data.length}</span> dari <span className="font-medium">{employees.total}</span> data
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[{ title: 'Karyawan', href: '/employees' }]} />;
