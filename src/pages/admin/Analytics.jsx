import {
  Activity,
  BookOpen,
  DollarSign,
  TrendingUp,
  Users,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import PageHeader from "../../components/ui/PageHeader";

import {
  getAdminAnalytics,
} from "../../services/adminService";

function Analytics() {
  const [analytics, setAnalytics] =
    useState({
      monthlyEnrollments: [],
      courseCompletion: [],
      revenueTrend: [],
    });

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const data =
          await getAdminAnalytics();

        setAnalytics(data);
      } catch (error) {
        console.log(error);
      }
    };

    loadAnalytics();
  }, []);

  // ENROLLMENT DATA
 const enrollmentData =
  analytics.monthlyEnrollments || [];

  // COMPLETION DATA
const completionData =
  analytics.courseCompletion || [];

  // REVENUE DATA
const revenueData =
  analytics.revenueTrend || [];

  // PIE DATA
const categoryData =
  analytics.categoryDistribution || [];

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <PageHeader
        eyebrow="Analytics"
        title="Platform Analytics"
        description="Monitor enrollments, revenue growth, course completion, and overall LMS performance."
      />

      {/* TOP STATS */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Total Revenue
              </p>

              <h2 className="mt-2 text-4xl font-bold">
               ₹{analytics.summary?.totalRevenue}
              </h2>
            </div>

            <DollarSign className="text-green-400" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Active Students
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {analytics.summary?.activeStudents}
              </h2>
            </div>

            <Users className="text-cyan-400" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Completion Rate
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {analytics.summary?.averageCompletion}%
              </h2>
            </div>

            <Activity className="text-indigo-400" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Growth Rate
              </p>

             <h2 className="mt-2 text-4xl font-bold">
  {analytics.summary?.growthRate || 0}%
</h2>
            </div>

            <TrendingUp className="text-amber-400" />
          </div>
        </div>
      </div>

      {/* MAIN CHARTS */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* REVENUE CHART */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

          <div className="flex items-center justify-between">

            <h2 className="text-2xl font-bold text-white">
              Revenue Growth
            </h2>

            <DollarSign className="text-green-400" />
          </div>

          <div className="mt-8 h-[320px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <AreaChart
                data={revenueData}
              >
                <defs>
                  <linearGradient
                    id="colorRevenue"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#6366f1"
                      stopOpacity={0.8}
                    />

                    <stop
                      offset="95%"
                      stopColor="#6366f1"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                />

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ENROLLMENT CHART */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

          <div className="flex items-center justify-between">

            <h2 className="text-2xl font-bold text-white">
              Student Enrollments
            </h2>

            <Users className="text-cyan-400" />
          </div>

          <div className="mt-8 h-[320px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={enrollmentData}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                />

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Bar
                  dataKey="students"
                  fill="#06b6d4"
                  radius={[
                    10,
                    10,
                    0,
                    0,
                  ]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SECOND ROW */}
      <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">

        {/* COURSE COMPLETION */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

          <div className="flex items-center justify-between">

            <h2 className="text-2xl font-bold text-white">
              Course Completion
            </h2>

            <BookOpen className="text-indigo-400" />
          </div>

          <div className="mt-8 space-y-5">

            {completionData.map(
              (item) => (
                <div key={item.name}>

                  <div className="mb-2 flex items-center justify-between">

                    <p className="text-slate-400">
                      {item.name}
                    </p>

                    <p className="font-semibold text-white">
                      {
                        item.completion
                      }
                      %
                    </p>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">

                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                      style={{
                        width: `${item.completion}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* PIE CHART */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

          <h2 className="text-2xl font-bold text-white">
            Course Categories
          </h2>

          <div className="mt-8 h-[260px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>

                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  fill="#6366f1"
                  label
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* LEGEND */}
          <div className="mt-6 space-y-3">

            {categoryData.map(
              (item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >

                  <p className="text-slate-400">
                    {item.name}
                  </p>

                  <p className="font-semibold text-white">
                    {item.value}%
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;