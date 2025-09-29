"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Activity,
  Brain,
  Radar,
  Fish,
  Waves,
  AlertTriangle,
  Heart,
  MessageSquare,
  Settings,
  Bell,
  Search,
  BookOpen,
  Globe,
  Thermometer,
} from "lucide-react"

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Waves className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-foreground">Ocean Explorer</h1>
            </div>
            <Badge variant="secondary" className="bg-primary text-primary-foreground">
              Explorer
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-sidebar-border bg-sidebar p-4">
          <nav className="space-y-2">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("overview")}
            >
              <Globe className="mr-2 h-4 w-4" />
              Ocean Overview
            </Button>
            <Button
              variant={activeTab === "insights" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("insights")}
            >
              <Brain className="mr-2 h-4 w-4" />
              AI Insights
            </Button>
            <Button
              variant={activeTab === "alerts" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("alerts")}
            >
              <AlertTriangle className="mr-2 h-4 w-4" />
              Ocean Alerts
            </Button>
            <Button
              variant={activeTab === "ecosystem" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("ecosystem")}
            >
              <Fish className="mr-2 h-4 w-4" />
              Marine Life
            </Button>
            <Button
              variant={activeTab === "learn" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("learn")}
            >
              <BookOpen className="mr-2 h-4 w-4" />
              Learn More
            </Button>
            <Button
              variant={activeTab === "chat" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("chat")}
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Ask AI
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Ocean Health Today</h2>
                  <p className="text-muted-foreground">Real-time insights about our oceans</p>
                </div>
                <Button>
                  <Activity className="mr-2 h-4 w-4" />
                  View Live Data
                </Button>
              </div>

              {/* Ocean Health Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Ocean Temperature</CardTitle>
                    <Thermometer className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">18.2°C</div>
                    <p className="text-xs text-muted-foreground">Global average today</p>
                    <div className="mt-2">
                      <Badge variant="secondary" className="text-xs">
                        Normal range
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Ocean Health</CardTitle>
                    <Heart className="h-4 w-4 text-accent" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-accent">Good</div>
                    <p className="text-xs text-muted-foreground">Overall condition</p>
                    <div className="mt-2">
                      <Progress value={75} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">3</div>
                    <p className="text-xs text-muted-foreground">Areas need attention</p>
                    <div className="mt-2">
                      <Badge variant="outline" className="text-xs">
                        Monitoring
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Marine Life</CardTitle>
                    <Fish className="h-4 w-4 text-purple-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">Stable</div>
                    <p className="text-xs text-muted-foreground">Ecosystem status</p>
                    <div className="mt-2">
                      <Badge className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300">
                        Thriving
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Featured Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      Today's AI Insights
                    </CardTitle>
                    <CardDescription>What our AI discovered about the oceans</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-primary/5 border-l-4 border-l-primary">
                      <h4 className="font-semibold text-primary mb-2">Coral Recovery Spotted</h4>
                      <p className="text-sm text-muted-foreground">
                        AI detected signs of coral recovery in the Great Barrier Reef. Temperature stabilization and
                        improved water quality are contributing factors.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-accent/5 border-l-4 border-l-accent">
                      <h4 className="font-semibold text-accent mb-2">Fish Migration Pattern</h4>
                      <p className="text-sm text-muted-foreground">
                        Unusual but positive migration patterns observed in the North Atlantic. Fish populations are
                        moving to healthier waters.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5 text-accent" />
                      Ocean Regions Status
                    </CardTitle>
                    <CardDescription>Health status across major ocean regions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
                        <div>
                          <p className="font-medium">Pacific Ocean</p>
                          <p className="text-sm text-muted-foreground">Stable conditions</p>
                        </div>
                        <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                          Healthy
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                        <div>
                          <p className="font-medium">Atlantic Ocean</p>
                          <p className="text-sm text-muted-foreground">Good overall health</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">Good</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                        <div>
                          <p className="font-medium">Indian Ocean</p>
                          <p className="text-sm text-muted-foreground">Some areas need attention</p>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300">
                          Caution
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Insights Tab */}
            <TabsContent value="insights" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">AI Ocean Insights</h2>
                  <p className="text-muted-foreground">Discover what AI learns from decades of ocean data</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Ocean Memory Discoveries</CardTitle>
                    <CardDescription>Patterns found in historical data</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
                      <h4 className="font-semibold mb-2">Climate Connection Found</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        AI discovered that monsoon patterns directly affect ocean salinity, which then impacts marine
                        life distribution.
                      </p>
                      <div className="flex items-center gap-2 text-xs">
                        <Badge variant="outline">23 years of data</Badge>
                        <Badge variant="outline">94% confidence</Badge>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20">
                      <h4 className="font-semibold mb-2">Recovery Patterns</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Ocean ecosystems show remarkable recovery when temperature changes slow down, even by small
                        amounts.
                      </p>
                      <div className="flex items-center gap-2 text-xs">
                        <Badge variant="outline">Global analysis</Badge>
                        <Badge variant="outline">87% accuracy</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>What This Means</CardTitle>
                    <CardDescription>Simple explanations of complex discoveries</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg border border-border">
                      <h4 className="font-semibold mb-2 text-primary">For Marine Life</h4>
                      <p className="text-sm text-muted-foreground">
                        Fish and other sea creatures are adapting to changes by moving to areas with better conditions.
                        This is actually a good sign of resilience.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg border border-border">
                      <h4 className="font-semibold mb-2 text-accent">For Our Planet</h4>
                      <p className="text-sm text-muted-foreground">
                        The ocean acts like Earth's air conditioner. When we understand its patterns better, we can
                        predict weather and climate changes more accurately.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg border border-border">
                      <h4 className="font-semibold mb-2 text-secondary">For You</h4>
                      <p className="text-sm text-muted-foreground">
                        These insights help predict things like fishing conditions, beach safety, and even weather
                        patterns that affect your daily life.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Ocean Alerts Tab */}
            <TabsContent value="alerts" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Ocean Alerts</h2>
                  <p className="text-muted-foreground">Stay informed about important ocean changes</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Radar className="h-5 w-5 text-primary" />
                      Current Alerts
                    </CardTitle>
                    <CardDescription>Areas that need attention right now</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-950/20 border-l-4 border-l-yellow-500">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-yellow-700 dark:text-yellow-400">Warm Water Alert</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Caribbean waters are warmer than usual. Coral reefs may experience stress.
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">Expected duration: 2-3 weeks</p>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          Monitoring
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border-l-4 border-l-blue-500">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-blue-700 dark:text-blue-400">Ocean Current Shift</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Slight changes in North Atlantic currents detected. Weather patterns may be affected.
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">Impact: Minimal to moderate</p>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          Info
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border-l-4 border-l-emerald-500">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-emerald-700 dark:text-emerald-400">Good News!</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Oxygen levels in the Pacific are improving. Marine life activity is increasing.
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">Trend: Positive</p>
                        </div>
                        <Badge className="ml-2 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                          Good
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Alert Explanations</CardTitle>
                    <CardDescription>What these alerts mean in simple terms</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-muted/50">
                      <h4 className="font-semibold mb-2">Why We Monitor</h4>
                      <p className="text-sm text-muted-foreground">
                        Our AI system watches the oceans 24/7, looking for changes that might affect marine life,
                        weather, or coastal communities. Early detection helps everyone prepare.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-muted/50">
                      <h4 className="font-semibold mb-2">How Alerts Work</h4>
                      <p className="text-sm text-muted-foreground">
                        We use data from thousands of sensors floating in the ocean. When patterns change significantly,
                        our AI creates an alert and explains what it means.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-muted/50">
                      <h4 className="font-semibold mb-2">What You Can Do</h4>
                      <p className="text-sm text-muted-foreground">
                        Stay informed, share interesting findings with friends, and support ocean conservation efforts.
                        Every small action helps protect our oceans.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="ecosystem" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Fish className="w-5 h-5 text-chart-3" />
                    Marine Ecosystem Updates
                  </CardTitle>
                  <CardDescription>How ocean changes are affecting marine life</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold">AI-Detected Changes</h4>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-primary/10 rounded-lg">
                          <Fish className="w-5 h-5 text-primary mt-0.5" />
                          <div>
                            <div className="font-semibold text-primary">Fish Migration Alert</div>
                            <div className="text-sm text-muted-foreground">
                              Our AI detected tuna populations moving 40km southward to find cooler waters. This affects
                              local fishing communities.
                            </div>
                            <Badge variant="outline" className="bg-primary/10 text-primary mt-2">
                              AI Confidence: 87%
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-chart-3/10 rounded-lg">
                          <Waves className="w-5 h-5 text-chart-3 mt-0.5" />
                          <div>
                            <div className="font-semibold text-chart-3">Coral Adaptation</div>
                            <div className="text-sm text-muted-foreground">
                              AI analysis shows some coral species developing increased heat tolerance in response to
                              warming waters.
                            </div>
                            <Badge variant="outline" className="bg-chart-3/10 text-chart-3 mt-2">
                              AI Confidence: 72%
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg">
                          <Activity className="w-5 h-5 text-accent mt-0.5" />
                          <div>
                            <div className="font-semibold text-accent">Plankton Pattern Change</div>
                            <div className="text-sm text-muted-foreground">
                              Ocean Memory AI identified unusual phytoplankton blooms changing seasonal patterns,
                              affecting the food chain.
                            </div>
                            <Badge variant="outline" className="bg-accent/10 text-accent mt-2">
                              AI Confidence: 94%
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">Impact Assessment</h4>
                      <div className="space-y-3">
                        <div className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">Fish Populations</span>
                            <Badge variant="outline" className="bg-primary/10 text-primary">
                              Stable
                            </Badge>
                          </div>
                          <Progress value={75} className="h-2" />
                          <div className="text-xs text-muted-foreground mt-1">
                            AI Risk Assessment: Low migration impact
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">Coral Health</span>
                            <Badge variant="outline" className="bg-chart-4/10 text-chart-4">
                              Declining
                            </Badge>
                          </div>
                          <Progress value={45} className="h-2" />
                          <div className="text-xs text-muted-foreground mt-1">
                            AI Prediction: 15% further decline expected
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">Food Chain</span>
                            <Badge variant="outline" className="bg-accent/10 text-accent">
                              Adapting
                            </Badge>
                          </div>
                          <Progress value={65} className="h-2" />
                          <div className="text-xs text-muted-foreground mt-1">
                            AI Analysis: Natural adaptation occurring
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Species Spotlight</CardTitle>
                  <CardDescription>Featured marine species and AI-predicted status changes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                      <div className="font-semibold mb-2">Pacific Bluefin Tuna</div>
                      <div className="text-sm text-muted-foreground mb-3">
                        AI predicts continued southward migration due to temperature changes. Ocean Memory AI found
                        similar patterns in 2003-2004.
                      </div>
                      <Badge variant="outline" className="bg-primary/10 text-primary">
                        AI Monitoring
                      </Badge>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="font-semibold mb-2">Great Barrier Reef Corals</div>
                      <div className="text-sm text-muted-foreground mb-3">
                        Risk Radar detected critical stress levels. Ecosystem Translator predicts 85% bleaching
                        probability.
                      </div>
                      <Badge variant="outline" className="bg-destructive/10 text-destructive">
                        AI Alert: Critical
                      </Badge>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="font-semibold mb-2">Arctic Phytoplankton</div>
                      <div className="text-sm text-muted-foreground mb-3">
                        AI analysis shows earlier blooming due to ice melt. Ocean Memory AI links this to 1990s
                        patterns.
                      </div>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        AI Insight: Adapting
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Learn More Tab */}
            <TabsContent value="learn" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Learn About Our Oceans</h2>
                  <p className="text-muted-foreground">Discover fascinating facts and educational content</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Did You Know?</CardTitle>
                    <CardDescription>Fascinating ocean facts</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-primary/5 border-l-4 border-l-primary">
                      <h4 className="font-semibold text-primary mb-2">Ocean Memory</h4>
                      <p className="text-sm text-muted-foreground">
                        The ocean has a "memory" that can last decades! Water that sinks to the deep ocean today might
                        not return to the surface for 100+ years.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-accent/5 border-l-4 border-l-accent">
                      <h4 className="font-semibold text-accent mb-2">Ocean Sensors</h4>
                      <p className="text-sm text-muted-foreground">
                        There are over 4,000 robotic floats drifting in our oceans right now, measuring temperature,
                        salt levels, and more every 10 days.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-secondary/5 border-l-4 border-l-secondary">
                      <h4 className="font-semibold text-secondary mb-2">AI Ocean Detective</h4>
                      <p className="text-sm text-muted-foreground">
                        Our AI can spot patterns in ocean data that would take human scientists years to discover,
                        helping us understand climate change faster.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>How It All Works</CardTitle>
                    <CardDescription>The technology behind ocean monitoring</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-muted/50">
                      <h4 className="font-semibold mb-2">1. Data Collection</h4>
                      <p className="text-sm text-muted-foreground">
                        Floating sensors collect data on temperature, salinity, oxygen, and more from the ocean surface
                        down to 2000 meters deep.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-muted/50">
                      <h4 className="font-semibold mb-2">2. AI Analysis</h4>
                      <p className="text-sm text-muted-foreground">
                        Our AI processes millions of data points to find patterns, predict changes, and understand how
                        different ocean factors connect.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-muted/50">
                      <h4 className="font-semibold mb-2">3. Insights for Everyone</h4>
                      <p className="text-sm text-muted-foreground">
                        We translate complex scientific data into easy-to-understand insights that help scientists,
                        policymakers, and curious people like you.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Assistant Tab */}
            <TabsContent value="chat" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Ask Our Ocean AI</h2>
                  <p className="text-muted-foreground">Get answers about ocean health, marine life, or climate</p>
                </div>
              </div>

              <Card className="h-96">
                <CardHeader>
                  <CardTitle>Chat with Ocean AI</CardTitle>
                  <CardDescription>Ask questions about ocean health, marine life, or climate</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">AI chat interface will be implemented in upcoming tasks</p>
                    <Button className="mt-4 bg-transparent" variant="outline">
                      Coming Soon
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
