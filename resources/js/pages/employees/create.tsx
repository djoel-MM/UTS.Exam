import { Head, Link, useForm } from '@inertiajs/react';
import { Save, ArrowLeft } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InputError from '@/components/input-error';

interface Department { id: number; name: string; }
interface Position { id: number; name: string; department_id: number; }
interface SalaryGrade { id: number; name: string; basic_salary_mid: number; }
interface PtkpOption { value: string; label: string; }

interface Props {
    departments: Department[];
    positions: Position[];
    salary_grades: SalaryGrade[];
    ptkp_options: PtkpOption[];
}

export default function Create({ departments, positions, salary_grades, ptkp_options }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        nik: '',
        npwp: '',
        name: '',
        email: '',
        phone: '',
        gender: '',
        birth_date: '',
        birth_place: '',
        address: '',
        department_id: '',
        position_id: '',
        salary_grade_id: '',
        employment_status: '',
        join_date: '',
        end_date: '',
        ptkp_status: '',
        basic_salary: '',
        bank_name: '',
        bank_account_number: '',
        bank_account_name: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/employees');
    };

    const filteredPositions = data.department_id 
        ? positions.filter(p => p.department_id.toString() === data.department_id.toString())
        : positions;

    return (
        <>
            <Head title="Tambah Karyawan" />
            <div className="flex flex-1 flex-col gap-6 p-6 max-w-5xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link href="/employees" className="text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="size-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Tambah Karyawan</h1>
                        <p className="text-muted-foreground text-sm">Masukkan data detail karyawan baru.</p>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Data Pribadi */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Data Pribadi</CardTitle>
                            <CardDescription>Informasi dasar identitas karyawan.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="nik">NIK Karyawan <span className="text-red-500">*</span></Label>
                                <Input id="nik" value={data.nik} onChange={e => setData('nik', e.target.value)} required />
                                <InputError message={errors.nik} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="name">Nama Lengkap <span className="text-red-500">*</span></Label>
                                <Input id="name" value={data.name} onChange={e => setData('name', e.target.value)} required />
                                <InputError message={errors.name} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                                <Input id="email" type="email" value={data.email} onChange={e => setData('email', e.target.value)} required />
                                <InputError message={errors.email} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">No. Handphone</Label>
                                <Input id="phone" value={data.phone} onChange={e => setData('phone', e.target.value)} />
                                <InputError message={errors.phone} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="birth_place">Tempat Lahir</Label>
                                <Input id="birth_place" value={data.birth_place} onChange={e => setData('birth_place', e.target.value)} />
                                <InputError message={errors.birth_place} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="birth_date">Tanggal Lahir</Label>
                                <Input id="birth_date" type="date" value={data.birth_date} onChange={e => setData('birth_date', e.target.value)} />
                                <InputError message={errors.birth_date} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="gender">Jenis Kelamin</Label>
                                <Select value={data.gender} onValueChange={v => setData('gender', v)}>
                                    <SelectTrigger><SelectValue placeholder="Pilih Gender" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="male">Laki-laki</SelectItem>
                                        <SelectItem value="female">Perempuan</SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.gender} />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="address">Alamat Domisili</Label>
                                <Input id="address" value={data.address} onChange={e => setData('address', e.target.value)} />
                                <InputError message={errors.address} />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Data Pekerjaan */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Kepegawaian & Posisi</CardTitle>
                            <CardDescription>Penempatan departemen, jabatan, dan status kerja.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="department_id">Departemen</Label>
                                <Select value={data.department_id} onValueChange={v => { setData('department_id', v); setData('position_id', ''); }}>
                                    <SelectTrigger><SelectValue placeholder="Pilih Departemen" /></SelectTrigger>
                                    <SelectContent>
                                        {departments.map((d) => (
                                            <SelectItem key={d.id} value={d.id.toString()}>{d.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.department_id} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="position_id">Jabatan</Label>
                                <Select value={data.position_id} onValueChange={v => setData('position_id', v)} disabled={!data.department_id}>
                                    <SelectTrigger><SelectValue placeholder="Pilih Jabatan" /></SelectTrigger>
                                    <SelectContent>
                                        {filteredPositions.map((p) => (
                                            <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.position_id} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="employment_status">Status Pekerjaan <span className="text-red-500">*</span></Label>
                                <Select value={data.employment_status} onValueChange={v => setData('employment_status', v)}>
                                    <SelectTrigger><SelectValue placeholder="Pilih Status" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="permanent">Karyawan Tetap</SelectItem>
                                        <SelectItem value="contract">Karyawan Kontrak</SelectItem>
                                        <SelectItem value="probation">Masa Percobaan</SelectItem>
                                        <SelectItem value="intern">Magang / Intern</SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.employment_status} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="join_date">Tanggal Bergabung <span className="text-red-500">*</span></Label>
                                    <Input id="join_date" type="date" value={data.join_date} onChange={e => setData('join_date', e.target.value)} required />
                                    <InputError message={errors.join_date} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="end_date">Tanggal Berakhir (Opsional)</Label>
                                    <Input id="end_date" type="date" value={data.end_date} onChange={e => setData('end_date', e.target.value)} />
                                    <InputError message={errors.end_date} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Pembayaran & Pajak */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Gaji & Pembayaran</CardTitle>
                            <CardDescription>Informasi rekening, gaji pokok, dan perpajakan.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="salary_grade_id">Golongan Gaji</Label>
                                <Select value={data.salary_grade_id} onValueChange={v => {
                                    setData('salary_grade_id', v);
                                    // Auto fill basic salary from mid
                                    const grade = salary_grades.find(g => g.id.toString() === v);
                                    if (grade) setData('basic_salary', grade.basic_salary_mid.toString());
                                }}>
                                    <SelectTrigger><SelectValue placeholder="Pilih Golongan" /></SelectTrigger>
                                    <SelectContent>
                                        {salary_grades.map((sg) => (
                                            <SelectItem key={sg.id} value={sg.id.toString()}>{sg.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.salary_grade_id} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="basic_salary">Gaji Pokok / Basic Salary <span className="text-red-500">*</span></Label>
                                <Input id="basic_salary" type="number" min="0" value={data.basic_salary} onChange={e => setData('basic_salary', e.target.value)} required />
                                <InputError message={errors.basic_salary} />
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="npwp">NPWP</Label>
                                <Input id="npwp" value={data.npwp} onChange={e => setData('npwp', e.target.value)} placeholder="00.000.000.0-000.000" />
                                <InputError message={errors.npwp} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="ptkp_status">Status PTKP <span className="text-red-500">*</span></Label>
                                <Select value={data.ptkp_status} onValueChange={v => setData('ptkp_status', v)}>
                                    <SelectTrigger><SelectValue placeholder="Pilih PTKP" /></SelectTrigger>
                                    <SelectContent>
                                        {ptkp_options.map((opt) => (
                                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.ptkp_status} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bank_name">Nama Bank</Label>
                                <Input id="bank_name" value={data.bank_name} onChange={e => setData('bank_name', e.target.value)} placeholder="BCA / Mandiri / BNI" />
                                <InputError message={errors.bank_name} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="bank_account_number">Nomor Rekening</Label>
                                    <Input id="bank_account_number" value={data.bank_account_number} onChange={e => setData('bank_account_number', e.target.value)} />
                                    <InputError message={errors.bank_account_number} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="bank_account_name">Nama Pemilik Rek.</Label>
                                    <Input id="bank_account_name" value={data.bank_account_name} onChange={e => setData('bank_account_name', e.target.value)} />
                                    <InputError message={errors.bank_account_name} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-4">
                        <Link href="/employees" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
                            Batal
                        </Link>
                        <Button type="submit" disabled={processing}>
                            <Save className="mr-2 size-4" />
                            Simpan Karyawan
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

Create.layout = (page: React.ReactNode) => <AppLayout children={page} breadcrumbs={[
    { title: 'Karyawan', href: '/employees' }, 
    { title: 'Tambah', href: '/employees/create' }
]} />;
