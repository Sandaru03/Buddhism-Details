"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [temples, setTemples] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    district: '',
    divisionalSecretariat: '',
    templeName: '',
    address: '',
    regNumber: '',
    gnDivision: '',
    chiefMonkName: '',
    samaneraCount: 0,
    upasampadaCount: 0,
    hasDhammaSchool: 'නැත',
    dhammaSchool: {
      name: '',
      address: '',
      regNumber: '',
      gnDivision: '',
      teachers: { monk: 0, male: 0, female: 0 },
      students: { male: 0, female: 0 }
    }
  });

  const fetchTemples = async () => {
    try {
      const res = await fetch('/api/temples');
      const data = await res.json();
      setTemples(data);
    } catch (error) {
      console.error("Failed to fetch temples", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemples();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const parts = name.split('.');
      setFormData(prev => {
        let newObj = { ...prev };
        let curr: any = newObj;
        for (let i = 0; i < parts.length - 1; i++) {
          curr[parts[i]] = { ...curr[parts[i]] };
          curr = curr[parts[i]];
        }
        curr[parts[parts.length - 1]] = e.target.type === 'number' ? Number(value) : value;
        return newObj;
      });
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: e.target.type === 'number' ? Number(value) : value
      }));
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && formData.hasDhammaSchool === 'ඇත') {
      setStep(2);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const method = editId ? 'PUT' : 'POST';
      const url = editId ? `/api/temples/${editId}` : '/api/temples';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editId ? "දත්ත සාර්ථකව යාවත්කාලීන කරන ලදී!" : "දත්ත සාර්ථකව ඇතුළත් කරන ලදී!");
        resetForm();
        fetchTemples();
      } else {
        alert("දෝෂයක් මතු විය!");
      }
    } catch (error) {
      console.error(error);
      alert("දෝෂයක් මතු විය!");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("මෙම දත්ත මකා දැමීමට අවශ්‍ය බව විශ්වාසද?")) return;
    try {
      const res = await fetch(`/api/temples/${id}`, { method: 'DELETE' });
      if (res.ok) fetchTemples();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (temple: any) => {
    setFormData(temple);
    setEditId(temple._id);
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditId(null);
    setStep(1);
    setFormData({
      district: '',
      divisionalSecretariat: '',
      templeName: '',
      address: '',
      regNumber: '',
      gnDivision: '',
      chiefMonkName: '',
      samaneraCount: 0,
      upasampadaCount: 0,
      hasDhammaSchool: 'නැත',
      dhammaSchool: {
        name: '', address: '', regNumber: '', gnDivision: '',
        teachers: { monk: 0, male: 0, female: 0 },
        students: { male: 0, female: 0 }
      }
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8 md:space-y-12 overflow-x-hidden w-full">
      
      {/* Top Navigation */}
      <div className="flex items-center">
        <Button variant="ghost" className="gap-2 text-gray-600 hover:text-primary" onClick={() => router.push('/dashboard')}>
          <ArrowLeft className="w-4 h-4" />
          ප්‍රධාන පුවරුවට
        </Button>
      </div>

      {/* Form Section */}
      <Card className="w-full max-w-3xl mx-auto shadow-md">
        <CardHeader className="border-b border-gray-100 pb-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-xl md:text-2xl break-words whitespace-normal">
              {editId ? "දත්ත යාවත්කාලීන කිරීම" : (step === 1 ? "පියවර 01: විහාරස්ථාන තොරතුරු" : "පියවර 02: දහම් පාසල් තොරතුරු")}
            </CardTitle>
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {editId && <Button variant="outline" size="sm" onClick={resetForm} className="flex-1 sm:flex-none">අවලංගු කරන්න</Button>}
              <span className="text-sm font-medium bg-accent/20 text-accent-dark px-3 py-1 rounded-full whitespace-nowrap">
                පියවර {step} / {formData.hasDhammaSchool === 'ඇත' ? '2' : '1'}
              </span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleNext} className="space-y-6">
            
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <label className="text-sm font-medium">දිස්ත්‍රික්කය</label>
                  <select name="district" value={formData.district} onChange={handleChange} className="flex h-12 w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" required>
                    <option value="">තෝරන්න...</option>
                    <option value="අම්පාර">අම්පාර</option>
                    <option value="අනුරාධපුර">අනුරාධපුර</option>
                    <option value="බදුල්ල">බදුල්ල</option>
                    <option value="මඩකලපුව">මඩකලපුව</option>
                    <option value="කොළඹ">කොළඹ</option>
                    <option value="ගාල්ල">ගාල්ල</option>
                    <option value="ගම්පහ">ගම්පහ</option>
                    <option value="හම්බන්තොට">හම්බන්තොට</option>
                    <option value="යාපනය">යාපනය</option>
                    <option value="කළුතර">කළුතර</option>
                    <option value="මහනුවර">මහනුවර</option>
                    <option value="කෑගල්ල">කෑගල්ල</option>
                    <option value="කිලිනොච්චි">කිලිනොච්චි</option>
                    <option value="කුරුණෑගල">කුරුණෑගල</option>
                    <option value="මන්නාරම">මන්නාරම</option>
                    <option value="මාතලේ">මාතලේ</option>
                    <option value="මාතර">මාතර</option>
                    <option value="මොණරාගල">මොණරාගල</option>
                    <option value="මුලතිව්">මුලතිව්</option>
                    <option value="නුවරඑළිය">නුවරඑළිය</option>
                    <option value="පොළොන්නරුව">පොළොන්නරුව</option>
                    <option value="පුත්තලම">පුත්තලම</option>
                    <option value="රත්නපුර">රත්නපුර</option>
                    <option value="ත්‍රිකුණාමලය">ත්‍රිකුණාමලය</option>
                    <option value="වවුනියාව">වවුනියාව</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ප්‍රාදේශීය ලේකම් කොට්ඨාසය</label>
                  <Input name="divisionalSecretariat" value={formData.divisionalSecretariat} onChange={handleChange} required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">විහාරස්ථානයේ නම</label>
                  <Input name="templeName" value={formData.templeName} onChange={handleChange} required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">ලිපිනය</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} className="flex w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ලියාපදිංචි අංකය</label>
                  <Input name="regNumber" value={formData.regNumber} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ග්‍රාම නිලධාරී වසම</label>
                  <Input name="gnDivision" value={formData.gnDivision} onChange={handleChange} required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">වර්තමාන විහාරාධිපති ස්වාමීන් වහන්සේගේ නම</label>
                  <Input name="chiefMonkName" value={formData.chiefMonkName} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">සාමණේර ස්වාමීන් වහන්සේලා ගණන</label>
                  <Input type="number" name="samaneraCount" value={formData.samaneraCount} onChange={handleChange} min="0" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">උපසම්පදා ස්වාමීන් වහන්සේලා ගණන</label>
                  <Input type="number" name="upasampadaCount" value={formData.upasampadaCount} onChange={handleChange} min="0" required />
                </div>
                <div className="space-y-2 md:col-span-2 bg-gray-50 p-4 rounded-xl border border-gray-100 mt-2">
                  <label className="text-sm font-medium block mb-3">දහම්පාසලක් තිබේද?</label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="hasDhammaSchool" 
                        value="ඇත" 
                        checked={formData.hasDhammaSchool === 'ඇත'}
                        onChange={handleChange}
                        className="w-4 h-4 text-primary focus:ring-primary"
                      />
                      <span>ඇත</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="hasDhammaSchool" 
                        value="නැත" 
                        checked={formData.hasDhammaSchool === 'නැත'}
                        onChange={handleChange}
                        className="w-4 h-4 text-primary focus:ring-primary"
                      />
                      <span>නැත</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-right-4 duration-300">
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">දහම්පාසලේ නම</label>
                  <Input name="dhammaSchool.name" value={formData.dhammaSchool.name} onChange={handleChange} required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">ලිපිනය</label>
                  <textarea name="dhammaSchool.address" value={formData.dhammaSchool.address} onChange={handleChange} className="flex w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[80px]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ලියාපදිංචි අංකය</label>
                  <Input name="dhammaSchool.regNumber" value={formData.dhammaSchool.regNumber} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ග්‍රාම නිලධාරී වසම</label>
                  <Input name="dhammaSchool.gnDivision" value={formData.dhammaSchool.gnDivision} onChange={handleChange} required />
                </div>
                
                <div className="space-y-4 md:col-span-2 border-t border-gray-100 pt-6 mt-2">
                  <h4 className="font-semibold text-primary">දහම්පාසලේ ගුරුවරුන් සංඛ්‍යාව</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">පැවිදි</label>
                      <Input type="number" name="dhammaSchool.teachers.monk" value={formData.dhammaSchool.teachers.monk} onChange={handleChange} min="0" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">පිරිමි</label>
                      <Input type="number" name="dhammaSchool.teachers.male" value={formData.dhammaSchool.teachers.male} onChange={handleChange} min="0" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">ගැහැණු</label>
                      <Input type="number" name="dhammaSchool.teachers.female" value={formData.dhammaSchool.teachers.female} onChange={handleChange} min="0" required />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 md:col-span-2 border-t border-gray-100 pt-6">
                  <h4 className="font-semibold text-primary">සිසුන් සංඛ්‍යාව</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">පිරිමි සිසුන් ගණන</label>
                      <Input type="number" name="dhammaSchool.students.male" value={formData.dhammaSchool.students.male} onChange={handleChange} min="0" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">ගැහැණු සිසුන් ගණන</label>
                      <Input type="number" name="dhammaSchool.students.female" value={formData.dhammaSchool.students.female} onChange={handleChange} min="0" required />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t border-gray-100 mt-8">
              {step === 2 && (
                <Button type="button" variant="outline" onClick={() => setStep(1)} disabled={isSubmitting} className="w-full sm:w-auto cursor-pointer">
                  පෙර පියවරට
                </Button>
              )}
              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto cursor-pointer">
                {isSubmitting ? "කරුණාකර රැඳීසිටින්න..." : (step === 1 && formData.hasDhammaSchool === 'ඇත' ? "මීළඟ පියවරට" : (editId ? "යාවත්කාලීන කරන්න" : "දත්ත ඇතුළත් කරන්න"))}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Admin Table Section */}
      <div className="pt-8 border-t border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">ඇතුළත් කළ දත්ත කළමනාකරණය</h2>
        </div>
        
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-medium">විහාරස්ථානය</th>
                    <th scope="col" className="px-6 py-4 font-medium">දිස්ත්‍රික්කය</th>
                    <th scope="col" className="px-6 py-4 font-medium">දහම් පාසල</th>
                    <th scope="col" className="px-6 py-4 font-medium text-right">ක්‍රියාමාර්ග</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr><td colSpan={4} className="text-center py-8 text-gray-500">දත්ත ලබාගනිමින් පවතී...</td></tr>
                  ) : temples.length === 0 ? (
                    <tr><td colSpan={4} className="text-center py-8 text-gray-500">දත්ත නොමැත</td></tr>
                  ) : (
                    temples.map((temple) => (
                      <tr key={temple._id} className="hover:bg-gray-50/50">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{temple.templeName}</div>
                          <div className="text-xs text-gray-500 mt-1">{temple.regNumber}</div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{temple.district}</td>
                        <td className="px-6 py-4">
                          {temple.hasDhammaSchool === 'ඇත' ? (
                            <span className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-medium">
                              {temple.dhammaSchool?.name}
                            </span>
                          ) : (
                            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">නැත</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <Button size="sm" variant="outline" className="h-8 border-primary text-primary" onClick={() => handleEdit(temple)}>
                            වෙනස් කරන්න
                          </Button>
                          <Button size="sm" variant="outline" className="h-8 border-red-200 text-red-600 hover:bg-red-50" onClick={() => handleDelete(temple._id)}>
                            මකා දමන්න
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
