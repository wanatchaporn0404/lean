import React, { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [selectedView, setSelectedView] = useState('overview');

  // Color palette - DeOne Academy brand colors
  const colors = {
    primary: '#F5A623',
    secondary: '#FFD54F',
    success: '#4CAF50',
    neutral: '#6B7280',
    background: '#FFF9F0'
  };

  // Data
  const participationData = {
    registered: 36,
    attended: 31,
    surveyed: 16,
    notSurveyed: 15,
    responseRate: 52
  };

  const q1Data = [
    { score: '1', count: 0, label: 'น้อยที่สุด' },
    { score: '2', count: 1, label: 'น้อย' },
    { score: '3', count: 6, label: 'ปานกลาง' },
    { score: '4', count: 9, label: 'มาก' }
  ];

  const q2Data = [
    { score: '1', count: 0, label: 'น้อยที่สุด' },
    { score: '2', count: 0, label: 'น้อย' },
    { score: '3', count: 6, label: 'ปานกลาง' },
    { score: '4', count: 10, label: 'มาก' }
  ];

  const q3Data = [
    { score: '1', count: 0, label: 'น้อยที่สุด' },
    { score: '2', count: 1, label: 'น้อย' },
    { score: '3', count: 4, label: 'ปานกลาง' },
    { score: '4', count: 11, label: 'มาก' }
  ];

  const interestData = [
    { name: 'ต้องการข้อมูลเพิ่มเติม', value: 10, percent: 62, color: '#4CAF50' },
    { name: 'ยังไม่สนใจ', value: 6, percent: 38, color: '#FF9800' }
  ];

  const interestedCompanies = [
    'แพนด้ามอเตอร์',
    'บุญรอดบริวเวอรี่',
    'รพ.จุฬารัตน์9',
    'Inoac',
    'SMC(THAILAND) LTD',
    'บจก.เดอเบล',
    'บริษัท ดีไซน์ ออลเทอร์เนทีฟ',
    'LCS Food Supply',
    'บ.แคปปิตัลเทรดดิ้ง',
    'Siam Kubota'
  ];

  const notInterestedCompanies = [
    { name: 'Siam Kubota', note: '' },
    { name: 'SC', note: '' },
    { name: 'บจก.ทีดีเค (ประเทศไทย)', note: 'มีหลายประเด็นที่ต้องพิจารณา โดยเฉพะ information security' },
    { name: 'TCP', note: '' },
    { name: 'ม.นเรศวร', note: '' },
    { name: 'Inoac Automotive Thailand', note: '' }
  ];

  const chartColors = ['#FFB74D', '#FFA726', '#FF9800', '#FB8C00'];

  const ScoreCard = ({ title, score, subtitle }) => (
    <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4" style={{ borderColor: colors.primary }}>
      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full w-20 h-20 flex items-center justify-center shadow-md">
          <span className="text-3xl font-bold text-white">{score}</span>
        </div>
        <p className="text-gray-500 text-sm flex-1">{subtitle}</p>
      </div>
    </div>
  );

  const StatCard = ({ label, value, subValue, icon }) => (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-600 text-sm font-medium">{label}</span>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="text-3xl font-bold" style={{ color: colors.primary }}>{value}</div>
      {subValue && <p className="text-gray-500 text-xs mt-1">{subValue}</p>}
    </div>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.background }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 via-orange-400 to-yellow-500 text-white py-8 px-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">LEAN TRANSFORMATION</h1>
          <p className="text-xl opacity-90">by TOYOTA Production System</p>
          <p className="text-lg mt-4 font-light">สรุปแบบสอบถามหลังเข้าร่วมงาน Openhouse</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-4 overflow-x-auto">
            {['overview', 'satisfaction', 'interest'].map((view) => (
              <button
                key={view}
                onClick={() => setSelectedView(view)}
                className={`py-4 px-6 font-medium transition-all border-b-4 ${
                  selectedView === view
                    ? 'border-orange-400 text-orange-500'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {view === 'overview' && '📊 ภาพรวม'}
                {view === 'satisfaction' && '⭐ ความพึงพอใจ'}
                {view === 'interest' && '🎯 ความสนใจ'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview Section */}
        {selectedView === 'overview' && (
          <div className="space-y-8">
            {/* Participation Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard
                label="ลงทะเบียน"
                value={participationData.registered}
                subValue="ราย"
                icon="📝"
              />
              <StatCard
                label="เข้าร่วมงาน"
                value={participationData.attended}
                subValue={`จาก ${participationData.registered} ราย`}
                icon="👥"
              />
              <StatCard
                label="ตอบแบบสอบถาม"
                value={participationData.surveyed}
                subValue={`${participationData.responseRate}% ของผู้เข้าร่วม`}
                icon="✅"
              />
              <StatCard
                label="ไม่ได้ตอบ"
                value={participationData.notSurveyed}
                subValue={`${100 - participationData.responseRate}% ของผู้เข้าร่วม`}
                icon="📭"
              />
            </div>

            {/* Response Rate Chart */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">อัตราการตอบแบบสอบถาม</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'ตอบแบบสอบถาม', value: participationData.surveyed },
                        { name: 'ไม่ได้ตอบ', value: participationData.notSurveyed }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="#4CAF50" />
                      <Cell fill="#9E9E9E" />
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Average Scores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ScoreCard
                title="ความรู้ที่เป็นประโยชน์"
                score="3.50"
                subtitle="จาก 4.00 คะแนน"
              />
              <ScoreCard
                title="ความพึงพอใจต่อเนื้อหา"
                score="3.62"
                subtitle="จาก 4.00 คะแนน"
              />
              <ScoreCard
                title="ความพึงพอใจต่อวิทยากร"
                score="3.62"
                subtitle="จาก 4.00 คะแนน"
              />
            </div>
          </div>
        )}

        {/* Satisfaction Section */}
        {selectedView === 'satisfaction' && (
          <div className="space-y-8">
            {/* Q1 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    1. ความรู้ที่ได้รับเป็นประโยชน์มากน้อยเพียงใด
                  </h2>
                  <p className="text-gray-600">ต่อตัวท่าน หน่วยงาน และองค์กร</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-white">3.50</span>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={q1Data}>
                    <XAxis dataKey="score" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill={colors.primary} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Q2 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    2. ความพึงพอใจกับเนื้อหาภายในงาน
                  </h2>
                </div>
                <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-white">3.62</span>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={q2Data}>
                    <XAxis dataKey="score" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill={colors.primary} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Q3 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    3. ความพึงพอใจกับวิทยากร
                  </h2>
                </div>
                <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-white">3.62</span>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={q3Data}>
                    <XAxis dataKey="score" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill={colors.primary} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Interest Section */}
        {selectedView === 'interest' && (
          <div className="space-y-8">
            {/* Interest Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-6 text-gray-800">
                  ความสนใจเข้าร่วมหลักสูตร Lean Transformation in 7 weeks
                </h2>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={interestData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${percent}%`}
                      >
                        {interestData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-6 text-gray-800">สรุปความสนใจ</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-green-500 pl-4 py-3 bg-green-50 rounded">
                    <div className="text-3xl font-bold text-green-600">10 ราย</div>
                    <p className="text-gray-600 text-sm">ต้องการข้อมูลหลักสูตรเพิ่มเติม</p>
                    <p className="text-green-600 text-xs font-medium mt-1">62% ของผู้ตอบแบบสอบถาม</p>
                  </div>
                  <div className="border-l-4 border-orange-400 pl-4 py-3 bg-orange-50 rounded">
                    <div className="text-3xl font-bold text-orange-600">6 ราย</div>
                    <p className="text-gray-600 text-sm">ยังไม่สนใจในขณะนี้</p>
                    <p className="text-orange-600 text-xs font-medium mt-1">38% ของผู้ตอบแบบสอบถาม</p>
                  </div>
                  <div className="border-l-4 border-gray-400 pl-4 py-3 bg-gray-50 rounded">
                    <div className="text-3xl font-bold text-gray-600">0 ราย</div>
                    <p className="text-gray-600 text-sm">พร้อมส่งผู้บริหารเข้าร่วมทันที</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Companies Lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Interested Companies */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">✅</span>
                  <h3 className="text-lg font-bold text-gray-800">
                    ต้องการข้อมูลเพิ่มเติม (10 ราย)
                  </h3>
                </div>
                <div className="space-y-2">
                  {interestedCompanies.map((company, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {idx + 1}
                      </div>
                      <span className="text-gray-700">{company}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Not Interested Companies */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⏸️</span>
                  <h3 className="text-lg font-bold text-gray-800">
                    ยังไม่สนใจ (6 ราย)
                  </h3>
                </div>
                <div className="space-y-2">
                  {notInterestedCompanies.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {idx + 1}
                        </div>
                        <span className="text-gray-700 font-medium">{item.name}</span>
                      </div>
                      {item.note && (
                        <p className="text-xs text-gray-600 mt-2 ml-11 italic">
                          📝 {item.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-gradient-to-r from-orange-400 to-yellow-400 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-4">🎯 Next Steps</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/20 backdrop-blur rounded-lg p-4">
                  <div className="text-3xl font-bold mb-2">10</div>
                  <p className="text-sm">บริษัทที่ต้อง Follow up ส่งข้อมูลเพิ่มเติม</p>
                </div>
                <div className="bg-white/20 backdrop-blur rounded-lg p-4">
                  <div className="text-3xl font-bold mb-2">6</div>
                  <p className="text-sm">บริษัทที่ต้องเข้าใจ Pain Points และ Nurture</p>
                </div>
                <div className="bg-white/20 backdrop-blur rounded-lg p-4">
                  <div className="text-3xl font-bold mb-2">62%</div>
                  <p className="text-sm">Conversion Rate จาก Attendee เป็น Lead</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t mt-12 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
          <p className="text-sm">© 2024 DeOne Academy - Lean Transformation Program</p>
          <p className="text-xs mt-1">สรุปจากแบบสอบถาม Openhouse</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;