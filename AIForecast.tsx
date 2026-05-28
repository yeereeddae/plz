import { Card } from "@/components/ui/card";

interface School {
  name: string;
  extinction_risk: "상" | "중" | "하";
  total_students: number;
  predicted_5y: number;
  risk_reason: string;
  model_confidence?: number;
  avg_commute_time?: number;
  predicted_commute_time?: number;
  nearby_transit?: {
    bus_lines: number;
    subway_distance: number;
    transit_accessibility: string;
  };
  nearby_apartments?: number;
  integration_commute_change?: {
    distance_change_km: number;
    time_change_minutes: number;
    assessment: string;
  };
  prediction_model?: {
    type: string;
    variables: string[];
    confidence: number;
    note: string;
  };
  exclude_from_analysis?: boolean;
}

interface AIForecastProps {
  schoolsData: School[];
}

export default function AIForecast({ schoolsData }: AIForecastProps) {
  const riskSchools = schoolsData.filter((s) => s.extinction_risk === "상" && !s.exclude_from_analysis);
  const avgConfidence =
    schoolsData
      .filter((s) => !s.exclude_from_analysis)
      .reduce((sum, s) => sum + (s.model_confidence || 85), 0) /
    schoolsData.filter((s) => !s.exclude_from_analysis).length;

  return (
    <div className="space-y-8">
      {/* 모델 설명 */}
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
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              학교 소멸 위험 분석 (AI Forecast)
            </h2>
            <p className="text-slate-500">
              공공데이터 기반 미래 학생 수 예측 및 위험도 판정
            </p>
          </div>
        </div>

        {/* 예측 모델 설명 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
            <h4 className="font-bold text-indigo-900 mb-2">📊 예측 모델</h4>
            <p className="text-slate-600 text-sm">
              선형 회귀 분석 기반 5년 학생수 예측. 과거 5년 학생수 추이를 분석하여 미래 학생수를 예측합니다.
            </p>
          </div>
          <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
            <h4 className="font-bold text-emerald-900 mb-2">📈 주요 변수</h4>
            <p className="text-slate-600 text-sm">
              현재 학생수, 학급수, 교사수, 인근 아파트 입주 연도 및 세대수 등을 종합 분석합니다.
            </p>
          </div>
          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
            <h4 className="font-bold text-amber-900 mb-2">⚠️ 위험도 판정</h4>
            <p className="text-slate-600 text-sm">
              상: 100명 미만 / 중: 100-450명 / 하: 450명 이상
            </p>
          </div>
        </div>

        {/* 신뢰도 설명 */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mb-6">
          <p className="text-sm text-slate-600">
            <span className="font-bold">📌 모델 신뢰도:</span> 평균 {avgConfidence.toFixed(0)}% - 과거 5년 데이터 기반 선형 회귀 분석으로 예측하였으며, 예측값은 참고용입니다. 실제 학생수는 신입생 수, 전입/전출, 특수학급 등 다양한 요인에 의해 변동될 수 있습니다.
          </p>
        </div>

        {/* 통학 환경 분석 */}
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-sm text-blue-800">
            <span className="font-bold">🚌 통학 환경 분석:</span> 거리 외에도 대중교통 연계성, 보행 접근성을 종합 고려합니다. 통합 후 학생들의 평균 통학 시간 변화를 시뮬레이션하여 최적의 통합 방안을 제시합니다.
          </p>
        </div>
      </Card>

      {/* 위험 학교 카드 */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900">
          소멸 위험 학교 ({riskSchools.length}개)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {riskSchools.map((school) => (
            <Card
              key={school.name}
              className="clay-card p-6 hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-bold text-slate-900 text-sm">{school.name}</h4>
                <span className="bg-rose-100 text-rose-700 border border-rose-200 px-2 py-1 rounded-md text-[10px] font-bold uppercase">
                  위험도 상
                </span>
              </div>

              {/* 기본 통계 */}
              <div className="space-y-2 text-xs text-slate-600 mb-4 pb-4 border-b border-slate-100">
                <div className="flex justify-between">
                  <span>현재 학생수</span>
                  <b className="text-slate-900">{school.total_students}명</b>
                </div>
                <div className="flex justify-between">
                  <span>5년 후 예측</span>
                  <b className="text-rose-600">{school.predicted_5y}명</b>
                </div>
                <div className="flex justify-between">
                  <span>감소 예상</span>
                  <b className="text-rose-600">
                    {school.total_students - school.predicted_5y}명
                    ({(((school.total_students - school.predicted_5y) / school.total_students) * 100).toFixed(1)}%)
                  </b>
                </div>
                <div className="flex justify-between">
                  <span>모델 신뢰도</span>
                  <b className="text-indigo-600">{school.model_confidence || 85}%</b>
                </div>
              </div>

              {/* 통학 환경 */}
              {school.avg_commute_time && (
                <div className="space-y-2 text-xs text-slate-600 mb-4 pb-4 border-b border-slate-100">
                  <div className="font-bold text-slate-800 mb-2">🚌 통학 환경</div>
                  <div className="flex justify-between">
                    <span>현재 평균 통학 시간</span>
                    <b className="text-slate-900">{school.avg_commute_time}분</b>
                  </div>
                  {school.predicted_commute_time && (
                    <div className="flex justify-between">
                      <span>통합 후 예상 시간</span>
                      <b className="text-slate-900">{school.predicted_commute_time}분</b>
                    </div>
                  )}
                  {school.nearby_transit && (
                    <>
                      <div className="flex justify-between">
                        <span>인근 버스 노선</span>
                        <b className="text-slate-900">{school.nearby_transit.bus_lines}개</b>
                      </div>
                      <div className="flex justify-between">
                        <span>지하철 거리</span>
                        <b className="text-slate-900">{school.nearby_transit.subway_distance}km</b>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* 배후 수요 */}
              {school.nearby_apartments !== undefined && (
                <div className="space-y-2 text-xs text-slate-600 mb-4 pb-4 border-b border-slate-100">
                  <div className="font-bold text-slate-800 mb-2">🏢 배후 수요</div>
                  <div className="flex justify-between">
                    <span>2km 내 아파트 단지</span>
                    <b className="text-slate-900">{school.nearby_apartments}개</b>
                  </div>
                </div>
              )}

              {/* 분석 근거 */}
              <div className="mt-2 pt-2">
                <p className="text-slate-600 font-medium text-[11px] mb-1">
                  📋 판단 근거:
                </p>
                <p className="text-slate-500 text-[10px] leading-tight">
                  {school.risk_reason}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 예측 모델 상세 정보 */}
      <Card className="clay-card p-8 bg-slate-50 border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          🔬 예측 모델 상세 정보
        </h3>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-bold text-slate-800 mb-2">모델 유형</h4>
            <p className="text-slate-600">선형 회귀 분석 (Linear Regression)</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">주요 변수</h4>
            <ul className="text-slate-600 space-y-1 list-disc list-inside">
              <li>현재 학생수 (최근 3년 평균)</li>
              <li>학급수 및 학급당 학생 수</li>
              <li>교사 수 (교사 1인당 학생 수)</li>
              <li>인근 아파트 세대수</li>
              <li>아파트 입주 연도 (신규 입주 예상)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">신뢰도 범위</h4>
            <p className="text-slate-600">
              평균 {avgConfidence.toFixed(0)}% (범위: 75-95%)
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">주의사항</h4>
            <p className="text-slate-600">
              본 예측은 과거 추세 분석 기반이므로, 정책 변화, 신규 아파트 입주, 학생 이동 등으로 인해 실제 결과와 차이가 발생할 수 있습니다.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
