import { Card } from "@/components/ui/card";

interface School {
  name: string;
  extinction_risk: "상" | "중" | "하";
  is_small: boolean;
  total_students?: number;
  avg_commute_time?: number;
  predicted_commute_time?: number;
  nearby_transit?: {
    bus_lines: number;
    subway_distance: number;
    transit_accessibility: string;
  };
  integration_analysis?: {
    integration_candidates: Array<{
      target_name: string;
      distance: number;
      target_students: number;
    }>;
  };
  integration_commute_change?: {
    distance_change_km: number;
    time_change_minutes: number;
    assessment: string;
  };
  space_proposal: string;
  exclude_from_analysis?: boolean;
}

interface IntegrationProps {
  schoolsData: School[];
}

export default function Integration({ schoolsData }: IntegrationProps) {
  const smallSchools = schoolsData.filter(
    (s) => s.is_small && s.integration_analysis && !s.exclude_from_analysis
  );

  return (
    <div className="space-y-8">
      {/* 통합 시뮬레이션 설명 */}
      <Card className="clay-card p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-600">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              통합 시뮬레이션
            </h2>
            <p className="text-slate-500">
              소멸 위험 학교 대상 최적 통합 거점 추천 로직
            </p>
          </div>
        </div>

        {/* 통합 프로세스 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
            <h4 className="font-bold text-blue-900 mb-2">1단계: 지역 거점 분석</h4>
            <p className="text-slate-600 text-sm">
              VWORLD API를 활용하여 5-10km 내 인근 거점 학교를 자동 분석합니다.
            </p>
          </div>
          <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100">
            <h4 className="font-bold text-purple-900 mb-2">2단계: 수용 능력 검증</h4>
            <p className="text-slate-600 text-sm">
              기존 학교의 학급 및 학생 수용 가능 여부를 검증합니다.
            </p>
          </div>
          <div className="p-6 bg-pink-50 rounded-2xl border border-pink-100">
            <h4 className="font-bold text-pink-900 mb-2">3단계: 최적 시나리오 제시</h4>
            <p className="text-slate-600 text-sm">
              지역 수요 및 통학 환경을 고려한 최적 통합 방안을 제시합니다.
            </p>
          </div>
        </div>

        {/* 통학 환경 분석 */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-600">
            <span className="font-bold">🚌 통학 환경 분석:</span> 거리 외에도 대중교통 연계성, 보행 접근성을 종합 고려합니다. 통합 후 학생들의 평균 통학 시간 변화를 시뮬레이션하여 최적의 통합 방안을 제시합니다.
          </p>
        </div>
      </Card>

      {/* 통합 시나리오 - 테이블 형식 */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900">
          통합 시나리오 ({smallSchools.length}개 학교)
        </h3>
        
        {/* 테이블 형식 */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-indigo-600 text-white">
                <th className="p-4 text-left font-bold rounded-tl-xl">폐교 대상</th>
                <th className="p-4 text-left font-bold">현재 학생</th>
                <th className="p-4 text-left font-bold">거점 학교</th>
                <th className="p-4 text-left font-bold">거리</th>
                <th className="p-4 text-left font-bold">수용 능력</th>
                <th className="p-4 text-left font-bold">통학시간</th>
                <th className="p-4 text-left font-bold rounded-tr-xl">공간 활용</th>
              </tr>
            </thead>
            <tbody>
              {smallSchools.map((school, idx) => {
                const candidate = school.integration_analysis?.integration_candidates[0];
                return (
                  <tr
                    key={school.name}
                    className={`border-b border-slate-200 hover:bg-indigo-50 transition-colors ${
                      idx % 2 === 0 ? "bg-white" : "bg-slate-50"
                    }`}
                  >
                    <td className="p-4 font-bold text-slate-900">{school.name}</td>
                    <td className="p-4 text-slate-600">{school.total_students}명</td>
                    <td className="p-4 text-slate-600 font-medium">
                      {candidate?.target_name || "-"}
                    </td>
                    <td className="p-4 text-slate-600">
                      {candidate?.distance || "-"}km
                    </td>
                    <td className="p-4 text-slate-600">
                      {candidate?.target_students || "-"}명
                    </td>
                    <td className="p-4">
                      <div className="text-xs space-y-1">
                        <div className="text-slate-600">
                          현재: {school.avg_commute_time || 15}분
                        </div>
                        <div className="text-rose-600 font-bold">
                          통합후: {school.predicted_commute_time || 15}분
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-xs text-slate-600 max-w-xs">
                      {school.space_proposal}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 상세 정보 카드 */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">상세 정보</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {smallSchools.map((school) => (
            <Card key={school.name} className="clay-card p-6">
              <h4 className="font-bold text-slate-900 mb-4 text-sm border-b pb-3">
                {school.name}
              </h4>
              <div className="space-y-3 text-xs">
                {school.integration_analysis?.integration_candidates.map(
                  (candidate, idx) => (
                    <div key={idx} className="p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                      <div className="font-bold text-indigo-900 mb-2">
                        {idx + 1}순위: {candidate.target_name}
                      </div>
                      <div className="space-y-1 text-slate-600">
                        <div className="flex justify-between">
                          <span>거리:</span>
                          <b>{candidate.distance}km</b>
                        </div>
                        <div className="flex justify-between">
                          <span>수용 가능:</span>
                          <b>{candidate.target_students}명</b>
                        </div>
                        {school.integration_commute_change && (
                          <div className="mt-2 pt-2 border-t border-indigo-200">
                            <p className="text-indigo-800 font-medium">
                              {school.integration_commute_change.assessment}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 통학 환경 분석 가이드 */}
      <Card className="clay-card p-8 bg-slate-50 border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          📋 통학 환경 분석 기준
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <h4 className="font-bold text-slate-800 mb-2">거리 분석</h4>
            <ul className="text-slate-600 space-y-1 text-xs">
              <li>• 5km 이내: 우수</li>
              <li>• 5-8km: 양호</li>
              <li>• 8km 이상: 주의</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">대중교통 연계성</h4>
            <ul className="text-slate-600 space-y-1 text-xs">
              <li>• 버스 3개 이상: 우수</li>
              <li>• 지하철 2km 이내: 우수</li>
              <li>• 통학 시간 30분 이내</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">보행 안전성</h4>
            <ul className="text-slate-600 space-y-1 text-xs">
              <li>• 신호등 설치 여부</li>
              <li>• 보도 폭 기준 충족</li>
              <li>• 스쿨존 지정 여부</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
