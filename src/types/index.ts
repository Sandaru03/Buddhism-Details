export interface BuddhistAffairsData {
  id: string;
  district: string;              // දිස්ත්‍රික්කය
  divisionalSecretariat: string; // ප්‍රාදේශීය ලේකම් කොට්ඨාසය
  templeName: string;            // විහාරස්ථානයේ නම
  address: string;               // ලිපිනය
  regNumber: string;             // ලියාපදිංචි අංකය
  gnDivision: string;            // ග්‍රාම නිලධාරී වසම
  chiefMonkName: string;         // වර්තමාන විහාරාධිපති ස්වාමීන් වහන්සේගේ නම
  samaneraCount: number;         // සාමණේර ස්වාමීන් වහන්සේලා ගණන
  upasampadaCount: number;       // උපසම්පදා ස්වාමීන් වහන්සේලා ගණන
  hasDhammaSchool: 'ඇත' | 'නැත'; // දහම්පාසලක් තිබේද?
  
  // දහම් පාසල් තොරතුරු (Optional - තිබේ නම් පමණි)
  dhammaSchool?: {
    name: string;                // දහම්පාසලේ නම
    address: string;             // ලිපිනය
    regNumber: string;           // ලියාපදිංචි අංකය
    gnDivision: string;          // ග්‍රාම නිලධාරී වසම
    teachers: {
      monk: number;              // පැවිදි ගුරුවරු
      male: number;              // පිරිමි ගුරුවරු
      female: number;            // ගැහැණු ගුරුවරු
    };
    students: {
      male: number;              // පිරිමි සිසුන්
      female: number;            // ගැහැණු සිසුන්
    };
  };
}
