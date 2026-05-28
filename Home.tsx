import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MapView from "@/components/MapView";
import AIForecast from "@/components/AIForecast";
import Integration from "@/components/Integration";
import PolicyAdvice from "@/components/PolicyAdvice";
import MyProposal from "@/components/MyProposal";
import DataSources from "@/components/DataSources";

interface School {
  name: string;
  lat: number;
  lon: number;
  addr: string;
  gu: string;
  total_students: number;
  classes: number;
  teachers: number;
  extinction_risk: "상" | "중" | "하";
  predicted_5y: number;
  risk_reason: string;
  is_small: boolean;
  integration_analysis?: {
    integration_candidates: Array<{
      target_name: string;
      distance: number;
      target_students: number;
    }>;
  };
  space_proposal: string;
  exclude_from_analysis?: boolean;
}

interface Apartment {
  name: string;
  lat: number;
  lon: number;
  households: number;
}

interface Proposal {
  id: number;
  user: string;
  text: string;
  date: string;
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [inputName, setInputName] = useState("");
  const [schoolsData, setSchoolsData] = useState<School[]>([]);
  const [aptData, setAptData] = useState<Apartment[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [activeTab, setActiveTab] = useState("map");

  // 로그인 처리
  const handleLogin = () => {
    if (!inputName.trim()) {
      alert("이름을 입력해주세요!");
      return;
    }
    setUserName(inputName);
    setIsLoggedIn(true);
    // localStorage에서 제안 불러오기
    const saved = localStorage.getItem("dj_proposals");
    if (saved) {
      setProposals(JSON.parse(saved));
    }
  };

  // 로그아웃 처리
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setInputName("");
  };

  // 데이터 로드
  useEffect(() => {
    const loadData = async () => {
      try {
        const [schoolsRes, aptRes] = await Promise.all([
          fetch("/schools_data.json"),
          fetch("/apt_data.json"),
        ]);
        const schools = await schoolsRes.json();
        const apts = await aptRes.json();
        setSchoolsData(schools);
        setAptData(apts);
      } catch (error) {
        console.error("데이터 로드 실패:", error);
      }
    };
    if (isLoggedIn) {
      loadData();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-slate-100 flex items-center justify-center p-4">
        <div className="clay-card p-12 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-black text-slate-900">대전 교육 지도</h2>
            <p className="text-slate-500 text-sm mt-2">
              사용자 이름을 입력해주세요
            </p>
          </div>
          <div className="mb-6">
            <Input
              type="text"
              placeholder="이름을 입력하세요"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
              className="text-base"
            />
          </div>
          <Button
            onClick={handleLogin}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            🚀 시작하기
          </Button>
        </div>
      </div>
    );
  }

  const riskCount = schoolsData.filter((s) => s.extinction_risk === "상" && !s.exclude_from_analysis).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* 헤더 */}
        <header className="mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              대전 교육 미래 지도
            </h1>
            <p className="text-slate-500 mt-2">
              공공데이터 기반 학교 소멸 위험 분석 및 통합 시뮬레이터
            </p>
          </div>
          <div className="flex gap-3 items-center flex-wrap justify-center md:justify-end">
            <div className="clay-card px-6 py-3 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">
                전체 학교
              </p>
              <p className="text-xl font-black text-indigo-600">
                {schoolsData.length}개교
              </p>
            </div>
            <div className="clay-card px-6 py-3 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">
                소멸 위험(상)
              </p>
              <p className="text-xl font-black text-rose-500">{riskCount}개교</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="text-sm font-bold"
            >
              로그아웃
            </Button>
          </div>
        </header>

        {/* 사용자 정보 */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-2xl border border-indigo-100 mb-8 shadow-sm">
          <p className="text-sm text-indigo-700 font-bold">
            👤 <span className="font-black">{userName}</span>님이 접속했습니다.
          </p>
        </div>

        {/* 탭 네비게이션 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 gap-2 mb-8 bg-transparent p-0 h-auto">
            <TabsTrigger
              value="map"
              className="clay-card data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-slate-600 font-bold py-3 px-4 rounded-xl transition-all"
            >
              📍 지도
            </TabsTrigger>
            <TabsTrigger
              value="forecast"
              className="clay-card data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-slate-600 font-bold py-3 px-4 rounded-xl transition-all"
            >
              📈 예측
            </TabsTrigger>
            <TabsTrigger
              value="integration"
              className="clay-card data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-slate-600 font-bold py-3 px-4 rounded-xl transition-all"
            >
              🔄 통합
            </TabsTrigger>
            <TabsTrigger
              value="policy"
              className="clay-card data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-slate-600 font-bold py-3 px-4 rounded-xl transition-all"
            >
              💡 정책
            </TabsTrigger>
            <TabsTrigger
              value="proposal"
              className="clay-card data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-slate-600 font-bold py-3 px-4 rounded-xl transition-all"
            >
              ✍️ 제안
            </TabsTrigger>
            <TabsTrigger
              value="sources"
              className="clay-card data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-slate-600 font-bold py-3 px-4 rounded-xl transition-all"
            >
              📚 출처
            </TabsTrigger>
          </TabsList>

          {/* 탭 콘텐츠 */}
          <TabsContent value="map" className="space-y-6">
            <MapView schoolsData={schoolsData} aptData={aptData} />
          </TabsContent>

          <TabsContent value="forecast" className="space-y-6">
            <AIForecast schoolsData={schoolsData} />
          </TabsContent>

          <TabsContent value="integration" className="space-y-6">
            <Integration schoolsData={schoolsData} />
          </TabsContent>

          <TabsContent value="policy" className="space-y-6">
            <PolicyAdvice />
          </TabsContent>

          <TabsContent value="proposal" className="space-y-6">
            <MyProposal
              userName={userName}
              proposals={proposals}
              setProposals={setProposals}
            />
          </TabsContent>

          <TabsContent value="sources" className="space-y-6">
            <DataSources />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
