"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  TrendingUp,
  TrendingDown,
  Download,
  Filter,
  RefreshCw,
  Activity,
  Database,
  Clock,
  Target,
  Zap,
} from "lucide-react"
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar as RechartsRadar,
} from "recharts"

// Mock analytics data
const temperatureTrends = [
  { month: "Jan", current: 18.2, historical: 17.8, predicted: 18.5 },
  { month: "Feb", current: 18.5, historical: 18.1, predicted: 18.8 },
  { month: "Mar", current: 19.1, historical: 18.6, predicted: 19.4 },
  { month: "Apr", current: 20.3, historical: 19.8, predicted: 20.7 },
  { month: "May", current: 21.8, historical: 21.2, predicted: 22.3 },
  { month: "Jun", current: 23.2, historical: 22.5, predicted: 23.8 },
]

const regionalData = [
  { region: "Pacific", temperature: 21.5, oxygen: 6.8, salinity: 34.7, risk: 75 },
  { region: "Atlantic", temperature: 19.8, oxygen: 7.2, salinity: 35.1, risk: 45 },
  { region: "Indian", temperature: 24.1, oxygen: 6.5, salinity: 34.9, risk: 85 },
  { region: "Arctic", temperature: 2.3, oxygen: 8.9, salinity: 32.1, risk: 95 },
  { region: "Southern", temperature: 15.7, oxygen: 7.8, salinity: 34.2, risk: 35 },
]

const dataQualityMetrics = [
  { name: "Excellent", value: 65, color: "hsl(var(--primary))" },
  { name: "Good", value: 25, color: "hsl(var(--accent))" },
  { name: "Fair", value: 8, color: "hsl(var(--chart-3))" },
  { name: "Poor", value: 2, color: "hsl(var(--destructive))" },
]

const performanceData = [
  { metric: "Data Processing", current: 94, target: 95, trend: "up" },
  { metric: "Prediction Accuracy", current: 87, target: 90, trend: "up" },
  { metric: "System Uptime", current: 99.7, target: 99.5, trend: "stable" },
  { metric: "Response Time", current: 1.2, target: 1.5, trend: "down" },
]

const radarData = [
  { subject: "Temperature", A: 85, B: 78, fullMark: 100 },
  { subject: "Oxygen", A: 92, B: 88, fullMark: 100 },
  { subject: "Salinity", A: 78, B: 82, fullMark: 100 },
  { subject: "pH", A: 88, B: 85, fullMark: 100 },
  { subject: "Currents", A: 75, B: 79, fullMark: 100 },
  { subject: "Biology", A: 82, B: 76, fullMark: 100 },
]

export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [timeRange, setTimeRange] = useState("30d")
  const [selectedRegion, setSelectedRegion] = useState("all")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Advanced Analytics</h2>
          <p className="text-muted-foreground">Comprehensive ocean data analysis and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="pacific">Pacific</SelectItem>
              <SelectItem value="atlantic">Atlantic</SelectItem>
              <SelectItem value="indian">Indian</SelectItem>
              <SelectItem value="arctic">Arctic</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="regional">Regional</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Performance Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Data Points</span>
                </div>
                <div className="text-2xl font-bold">2.4M</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  +12% from last month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">Accuracy</span>
                </div>
                <div className="text-2xl font-bold">94.7%</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  +2.1% improvement
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-chart-3" />
                  <span className="text-sm font-medium">Processing Time</span>
                </div>
                <div className="text-2xl font-bold">1.2s</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingDown className="w-3 h-3 text-green-500" />
                  -0.3s faster
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-chart-4" />
                  <span className="text-sm font-medium">Alerts Generated</span>
                </div>
                <div className="text-2xl font-bold">156</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingDown className="w-3 h-3 text-red-500" />
                  -8% from last week
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Temperature Analysis</CardTitle>
                <CardDescription>Current vs Historical vs Predicted</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsLineChart data={temperatureTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="current" stroke="hsl(var(--primary))" strokeWidth={2} />
                    <Line
                      type="monotone"
                      dataKey="historical"
                      stroke="hsl(var(--muted-foreground))"
                      strokeDasharray="5 5"
                    />
                    <Line type="monotone" dataKey="predicted" stroke="hsl(var(--accent))" strokeWidth={2} />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Quality Distribution</CardTitle>
                <CardDescription>Quality assessment of collected data</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Tooltip />
                    <RechartsPieChart data={dataQualityMetrics} cx="50%" cy="50%" outerRadius={80}>
                      {dataQualityMetrics.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </RechartsPieChart>
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-4">
                  {dataQualityMetrics.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="text-sm">
                        {entry.name} ({entry.value}%)
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>System Performance Metrics</CardTitle>
              <CardDescription>Real-time system health and performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {performanceData.map((metric) => (
                  <div key={metric.metric} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{metric.metric}</span>
                      {metric.trend === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
                      {metric.trend === "down" && <TrendingDown className="w-4 h-4 text-red-500" />}
                      {metric.trend === "stable" && <Activity className="w-4 h-4 text-blue-500" />}
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>
                          Current: {metric.current}
                          {metric.metric === "Response Time" ? "s" : "%"}
                        </span>
                        <span>
                          Target: {metric.target}
                          {metric.metric === "Response Time" ? "s" : "%"}
                        </span>
                      </div>
                      <Progress
                        value={
                          metric.metric === "Response Time"
                            ? Math.max(0, 100 - (metric.current / metric.target) * 100)
                            : (metric.current / metric.target) * 100
                        }
                        className="h-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trends Tab */}
        <TabsContent value="trends" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Multi-Parameter Trends</CardTitle>
                <CardDescription>Ocean parameters over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={temperatureTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="current"
                      stackId="1"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="historical"
                      stackId="2"
                      stroke="hsl(var(--accent))"
                      fill="hsl(var(--accent))"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Correlation Analysis</CardTitle>
                <CardDescription>Parameter relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ScatterChart data={regionalData}>
                    <CartesianGrid />
                    <XAxis dataKey="temperature" name="Temperature" unit="°C" />
                    <YAxis dataKey="oxygen" name="Oxygen" unit="mg/L" />
                    <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                    <Scatter dataKey="risk" fill="hsl(var(--primary))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Predictive Trends</CardTitle>
              <CardDescription>AI-powered forecasting for next 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsLineChart data={temperatureTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="predicted" stroke="hsl(var(--chart-4))" strokeWidth={3} />
                  <Line
                    type="monotone"
                    dataKey="current"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Regional Tab */}
        <TabsContent value="regional" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Regional Comparison</CardTitle>
                <CardDescription>Ocean parameters across different regions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="temperature" fill="hsl(var(--chart-4))" />
                    <Bar dataKey="oxygen" fill="hsl(var(--primary))" />
                    <Bar dataKey="salinity" fill="hsl(var(--accent))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Assessment</CardTitle>
                <CardDescription>Regional risk levels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {regionalData.map((region) => (
                    <div key={region.region} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{region.region}</span>
                        <Badge variant={region.risk > 80 ? "destructive" : region.risk > 60 ? "secondary" : "outline"}>
                          {region.risk}%
                        </Badge>
                      </div>
                      <Progress value={region.risk} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Multi-Dimensional Analysis</CardTitle>
              <CardDescription>Radar chart showing parameter relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis />
                  <RechartsRadar
                    name="Current"
                    dataKey="A"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                  />
                  <RechartsRadar
                    name="Historical"
                    dataKey="B"
                    stroke="hsl(var(--accent))"
                    fill="hsl(var(--accent))"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Real-time system monitoring</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>CPU Usage</span>
                    <span>67%</span>
                  </div>
                  <Progress value={67} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Memory Usage</span>
                    <span>84%</span>
                  </div>
                  <Progress value={84} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Storage Usage</span>
                    <span>45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Network I/O</span>
                    <span>23%</span>
                  </div>
                  <Progress value={23} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Processing Statistics</CardTitle>
                <CardDescription>Data processing metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">2.4M</div>
                  <p className="text-sm text-muted-foreground">Records Processed Today</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">847</div>
                  <p className="text-sm text-muted-foreground">Active Processing Jobs</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-3">99.7%</div>
                  <p className="text-sm text-muted-foreground">System Uptime</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-4">1.2s</div>
                  <p className="text-sm text-muted-foreground">Avg Response Time</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Error Tracking</CardTitle>
              <CardDescription>System errors and resolution status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="font-semibold">All Systems Operational</div>
                    <div className="text-sm text-muted-foreground">
                      No critical errors detected in the last 24 hours
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    Healthy
                  </Badge>
                </div>
                <div className="flex items-center gap-3 p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="font-semibold">Minor Processing Delays</div>
                    <div className="text-sm text-muted-foreground">
                      Some float data processing experiencing 2-3 minute delays
                    </div>
                  </div>
                  <Badge variant="secondary">Warning</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Generate Custom Report</CardTitle>
                <CardDescription>Create detailed analytics reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="report-type">Report Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly Summary</SelectItem>
                      <SelectItem value="quarterly">Quarterly Analysis</SelectItem>
                      <SelectItem value="annual">Annual Report</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parameters">Parameters</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select parameters" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Parameters</SelectItem>
                      <SelectItem value="temperature">Temperature Only</SelectItem>
                      <SelectItem value="oxygen">Oxygen Only</SelectItem>
                      <SelectItem value="salinity">Salinity Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="format">Export Format</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                      <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                      <SelectItem value="csv">CSV Data</SelectItem>
                      <SelectItem value="json">JSON Data</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Reports</CardTitle>
                <CardDescription>Previously generated reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-semibold">Monthly Ocean Analysis - June 2024</div>
                      <div className="text-sm text-muted-foreground">Generated 2 days ago</div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-semibold">Temperature Trends Q2 2024</div>
                      <div className="text-sm text-muted-foreground">Generated 1 week ago</div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-semibold">Risk Assessment Report</div>
                      <div className="text-sm text-muted-foreground">Generated 2 weeks ago</div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Automated Reporting</CardTitle>
              <CardDescription>Schedule regular reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-semibold">Weekly Risk Summary</div>
                    <div className="text-sm text-muted-foreground">Every Monday at 9:00 AM</div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-semibold">Monthly Data Quality Report</div>
                    <div className="text-sm text-muted-foreground">First day of each month</div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-semibold">Quarterly Analysis</div>
                    <div className="text-sm text-muted-foreground">End of each quarter</div>
                  </div>
                  <Badge variant="secondary">Paused</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
