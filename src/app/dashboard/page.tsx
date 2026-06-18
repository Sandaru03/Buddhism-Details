"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import * as XLSX from "xlsx";
import { Download } from "lucide-react";

const COLORS = ['#8C1C13', '#F4A261'];

export default function DashboardPage() {
  const router = useRouter();
  const [temples, setTemples] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/temples');
        const data = await res.json();
        setTemples(data);
      } catch (error) {
        console.error("Failed to fetch temples", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const exportTemplesToExcel = () => {
    const dataToExport = temples.map(t => ({
      "විහාරස්ථානයේ නම": t.templeName,
      "විහාරාධිපති හිමි": t.chiefMonkName,
      "දිස්ත්‍රික්කය": t.district,
      "ප්‍රාදේශීය ලේකම් කොට්ඨාසය": t.divisionalSecretariat,
      "ලිපිනය": t.address,
      "ලියාපදිංචි අංකය": t.regNumber,
      "ග්‍රාම නිලධාරී වසම": t.gnDivision,
      "සාමණේර ගණන": t.samaneraCount,
      "උපසම්පදා ගණන": t.upasampadaCount,
      "දහම්පාසලක් තිබේද": t.hasDhammaSchool
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Temples");
    XLSX.writeFile(workbook, "Registered_Temples.xlsx");
  };

  const exportDhammaSchoolsToExcel = () => {
    const dhammaSchools = temples.filter(t => t.hasDhammaSchool === 'ඇත');
    const dataToExport = dhammaSchools.map(t => ({
      "දහම්පාසලේ නම": t.dhammaSchool?.name,
      "විහාරස්ථානය": t.templeName,
      "දිස්ත්‍රික්කය": t.district,
      "ලිපිනය": t.dhammaSchool?.address,
      "ලියාපදිංචි අංකය": t.dhammaSchool?.regNumber,
      "ග්‍රාම නිලධාරී වසම": t.dhammaSchool?.gnDivision,
      "පැවිදි ගුරුවරු": t.dhammaSchool?.teachers?.monk,
      "පිරිමි ගුරුවරු": t.dhammaSchool?.teachers?.male,
      "ගැහැණු ගුරුවරු": t.dhammaSchool?.teachers?.female,
      "පිරිමි සිසුන්": t.dhammaSchool?.students?.male,
      "ගැහැණු සිසුන්": t.dhammaSchool?.students?.female
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Dhamma Schools");
    XLSX.writeFile(workbook, "Registered_Dhamma_Schools.xlsx");
  };

  // Compute stats
  const totalTemples = temples.length;
  const totalDhammaSchools = temples.filter(t => t.hasDhammaSchool === 'ඇත').length;
  const totalMonks = temples.reduce((acc, t) => acc + (t.samaneraCount || 0) + (t.upasampadaCount || 0), 0);

  // Compute District Data for Bar Chart
  const districtMap: Record<string, number> = {};
  temples.forEach(t => {
    districtMap[t.district] = (districtMap[t.district] || 0) + 1;
  });
  const data = Object.keys(districtMap).map(key => ({ name: key, temples: districtMap[key] }));

  // Compute Pie Chart Data
  const pieData = [
    { name: 'දහම් පාසල් ඇත', value: totalDhammaSchools },
    { name: 'දහම් පාසල් නැත', value: totalTemples - totalDhammaSchools },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8 pb-20">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">ප්‍රධාන පුවරුව</h1>
            <p className="text-sm md:text-base text-gray-500 mt-1">සමස්ත විහාරස්ථාන සහ දහම් පාසල් තොරතුරු</p>
          </div>
          <Button onClick={() => router.push('/register')} className="w-full md:w-auto">නව තොරතුරු ඇතුළත් කරන්න</Button>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base md:text-lg text-gray-500">ලියාපදිංචි විහාරස්ථාන</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl md:text-4xl font-bold text-gray-900">{loading ? '...' : totalTemples}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base md:text-lg text-gray-500">මුළු දහම් පාසල්</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl md:text-4xl font-bold text-gray-900">{loading ? '...' : totalDhammaSchools}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base md:text-lg text-gray-500">මුළු ස්වාමීන් වහන්සේලා</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl md:text-4xl font-bold text-gray-900">{loading ? '...' : totalMonks}</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">දිස්ත්‍රික්ක අනුව විහාරස්ථාන</CardTitle>
            </CardHeader>
            <CardContent>
              {data.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#8884d8" fontSize={12} />
                    <YAxis fontSize={12} allowDecimals={false} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                    <Bar dataKey="temples" fill="#8C1C13" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-gray-400">දත්ත නොමැත</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">දහම් පාසල් ප්‍රතිශතය</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center items-center">
              {totalTemples > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-gray-400">දත්ත නොමැත</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Temples Data Table */}
        <Card className="overflow-hidden">
          <CardHeader className="bg-gray-50 border-b border-gray-100 p-4 md:p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <CardTitle className="text-lg md:text-xl">ලියාපදිංචි විහාරස්ථාන නාමලේඛනය</CardTitle>
              <Button onClick={exportTemplesToExcel} className="gap-2 bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 hover:text-green-800 cursor-pointer w-full md:w-auto shadow-sm">
                <Download className="w-4 h-4" />
                Excel වෙත ලබාගන්න
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">විහාරස්ථානයේ නම</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">විහාරාධිපති හිමි</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">දිස්ත්‍රික්කය</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">ලියාපදිංචි අංකය</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium text-center">සාමණේර/උපසම්පදා ගණන</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr><td colSpan={5} className="text-center py-8 text-gray-500">දත්ත ලබාගනිමින් පවතී...</td></tr>
                  ) : temples.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-8 text-gray-500">දත්ත නොමැත</td></tr>
                  ) : (
                    temples.map((temple) => (
                      <tr key={temple._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 md:px-6 py-4 font-medium text-gray-900">{temple.templeName}</td>
                        <td className="px-4 md:px-6 py-4 text-gray-600">{temple.chiefMonkName}</td>
                        <td className="px-4 md:px-6 py-4 text-gray-600">{temple.district}</td>
                        <td className="px-4 md:px-6 py-4">
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">
                            {temple.regNumber}
                          </span>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-2 text-gray-600">
                            <span title="සාමණේර" className="bg-orange-50 text-orange-700 px-2 py-1 rounded text-xs font-medium">{temple.samaneraCount}</span>
                            <span className="text-gray-300">/</span>
                            <span title="උපසම්පදා" className="bg-red-50 text-red-700 px-2 py-1 rounded text-xs font-medium">{temple.upasampadaCount}</span>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Dhamma Schools Data Table */}
        <Card className="overflow-hidden">
          <CardHeader className="bg-gray-50 border-b border-gray-100 p-4 md:p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <CardTitle className="text-lg md:text-xl">ලියාපදිංචි දහම් පාසල් නාමලේඛනය</CardTitle>
              <Button onClick={exportDhammaSchoolsToExcel} className="gap-2 bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 hover:text-green-800 cursor-pointer w-full md:w-auto shadow-sm">
                <Download className="w-4 h-4" />
                Excel වෙත ලබාගන්න
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">දහම්පාසලේ නම</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">ලිපිනය</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">ලියාපදිංචි අංකය</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium">ග්‍රාම නිලධාරී වසම</th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium text-center">ගුරුවරු<br/><span className="text-[10px] text-gray-400 normal-case">(පැවිදි/පිරිමි/ගැහැණු)</span></th>
                    <th scope="col" className="px-4 md:px-6 py-4 font-medium text-center">සිසුන්<br/><span className="text-[10px] text-gray-400 normal-case">(පිරිමි/ගැහැණු)</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr><td colSpan={6} className="text-center py-8 text-gray-500">දත්ත ලබාගනිමින් පවතී...</td></tr>
                  ) : temples.filter(t => t.hasDhammaSchool === 'ඇත').length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-8 text-gray-500">දත්ත නොමැත</td></tr>
                  ) : (
                    temples.filter(t => t.hasDhammaSchool === 'ඇත').map((school) => (
                      <tr key={school._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 md:px-6 py-4 font-medium text-gray-900">{school.dhammaSchool?.name}</td>
                        <td className="px-4 md:px-6 py-4 text-gray-600">{school.dhammaSchool?.address}</td>
                        <td className="px-4 md:px-6 py-4">
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">
                            {school.dhammaSchool?.regNumber}
                          </span>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-gray-600">{school.dhammaSchool?.gnDivision}</td>
                        <td className="px-4 md:px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-2 text-gray-600">
                            <span title="පැවිදි" className="bg-orange-50 text-orange-700 w-6 h-6 rounded flex items-center justify-center font-medium">{school.dhammaSchool?.teachers?.monk || 0}</span>
                            <span className="text-gray-300">/</span>
                            <span title="පිරිමි" className="bg-blue-50 text-blue-700 w-6 h-6 rounded flex items-center justify-center font-medium">{school.dhammaSchool?.teachers?.male || 0}</span>
                            <span className="text-gray-300">/</span>
                            <span title="ගැහැණු" className="bg-pink-50 text-pink-700 w-6 h-6 rounded flex items-center justify-center font-medium">{school.dhammaSchool?.teachers?.female || 0}</span>
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-2 text-gray-600">
                            <span title="පිරිමි සිසුන්" className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium">{school.dhammaSchool?.students?.male || 0}</span>
                            <span className="text-gray-300">/</span>
                            <span title="ගැහැණු සිසුන්" className="bg-pink-50 text-pink-700 px-2 py-1 rounded text-xs font-medium">{school.dhammaSchool?.students?.female || 0}</span>
                          </div>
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
