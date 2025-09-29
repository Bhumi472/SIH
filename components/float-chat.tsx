"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Database, Network, Radar, Globe, BarChart3, FileText, Activity, Zap } from "lucide-react"

interface FloatChatProps {
  onBack: () => void
}

export default function FloatChat({ onBack }: FloatChatProps) {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-slate-800">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1 className="text-4xl font-bold text-center flex-1">FloatChat</h1>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Scientist Portal */}
          <Card className="bg-slate-800 border-cyan-500/30 border-2">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-cyan-400 mb-2">Scientist Portal</h2>
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center">👨‍🔬</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-cyan-400">CID</span>
                    <Zap className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
              </div>

              {/* Ocean Memory AI */}
              <div
                className="bg-slate-700 rounded-lg p-4 mb-4 cursor-pointer hover:bg-slate-600 transition-colors"
                onClick={() => setSelectedFeature("ocean-memory")}
              >
                <h3 className="font-semibold text-cyan-300 mb-3">Ocean Memory AI</h3>
                <div className="relative h-24 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Network className="w-16 h-16 text-cyan-400 opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-4 gap-2">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ocean Risk Radar */}
              <div
                className="bg-slate-700 rounded-lg p-4 mb-4 cursor-pointer hover:bg-slate-600 transition-colors"
                onClick={() => setSelectedFeature("risk-radar")}
              >
                <h3 className="font-semibold text-green-300 mb-3">Ocean Risk Radar</h3>
                <div className="relative h-24 bg-slate-800 rounded-lg flex items-center justify-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-2 border-green-400 rounded-full animate-ping opacity-30" />
                    <div
                      className="absolute inset-2 border-2 border-green-400 rounded-full animate-ping opacity-50"
                      style={{ animationDelay: "0.5s" }}
                    />
                    <div
                      className="absolute inset-4 border-2 border-green-400 rounded-full animate-ping opacity-70"
                      style={{ animationDelay: "1s" }}
                    />
                    <Radar className="absolute inset-0 w-16 h-16 text-green-400" />
                  </div>
                </div>
              </div>

              {/* 3D Globe Visualization */}
              <div className="bg-slate-700 rounded-lg p-4">
                <h3 className="font-semibold text-blue-300 mb-3">3D Globe Visualization</h3>
                <div className="relative h-24 bg-slate-800 rounded-lg flex items-center justify-center">
                  <div className="relative">
                    <Globe className="w-16 h-16 text-blue-400 animate-spin" style={{ animationDuration: "10s" }} />
                    <div className="absolute inset-0 border border-blue-400/30 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Central Architecture */}
          <Card className="bg-slate-800 border-green-500/30 border-2">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-green-400" />
                </div>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <div className="w-8 h-0.5 bg-cyan-400" />
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <div className="w-8 h-0.5 bg-green-400" />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                </div>
              </div>

              {/* RAG Pipeline */}
              <div className="bg-slate-700 rounded-lg p-4 mb-4 text-center">
                <h3 className="font-semibold text-green-300 mb-2">RAG Pipeline</h3>
                <Badge variant="secondary" className="bg-green-500/20 text-green-300">
                  Active
                </Badge>
              </div>

              {/* Intelligent Routing */}
              <div className="bg-slate-700 rounded-lg p-4 mb-4 text-center">
                <h3 className="font-semibold text-blue-300 mb-2">Intelligent Routing</h3>
                <div className="flex justify-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>

              {/* PostgreSQL */}
              <div className="bg-slate-700 rounded-lg p-4 mb-4 text-center">
                <Database className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h3 className="font-semibold text-blue-300">PostgreSQL</h3>
              </div>

              {/* Vector Database */}
              <div className="bg-slate-700 rounded-lg p-4 text-center">
                <h3 className="font-semibold text-purple-300 mb-2">ChromaDB/FAISS</h3>
                <p className="text-sm text-purple-200">Vector Database</p>
              </div>
            </CardContent>
          </Card>

          {/* Public Portal */}
          <Card className="bg-slate-800 border-orange-500/30 border-2">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-orange-400 mb-2">Public Portal</h2>
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center">👤</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-orange-400">Sam</span>
                    <Globe className="w-6 h-6 text-orange-400" />
                  </div>
                </div>
              </div>

              {/* Narrative Insights */}
              <div className="bg-slate-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-orange-300 mb-3">Narrative Insights</h3>
                <div className="space-y-2">
                  <div className="bg-slate-600 rounded p-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-400 rounded" />
                      <span className="text-blue-300">ESVBET</span>
                    </div>
                  </div>
                  <div className="bg-slate-600 rounded p-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-cyan-400 rounded" />
                      <span className="text-cyan-300">MEADUE</span>
                    </div>
                  </div>
                  <div className="bg-slate-600 rounded p-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-400 rounded" />
                      <span className="text-green-300">PGNT</span>
                    </div>
                  </div>
                  <div className="bg-slate-600 rounded p-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-400 rounded" />
                      <span className="text-purple-300">MOUT</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Simple Visuals */}
              <div className="bg-slate-700 rounded-lg p-4">
                <h3 className="font-semibold text-green-300 mb-3">Simple Visuals</h3>
                <div className="space-y-3">
                  <div className="bg-slate-800 rounded-lg p-3 h-16 flex items-end justify-center gap-1">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-2 bg-green-400 rounded-t"
                        style={{ height: `${Math.random() * 80 + 20}%` }}
                      />
                    ))}
                  </div>
                  <div className="bg-slate-800 rounded-lg p-3 h-16 flex items-center justify-center">
                    <Activity className="w-8 h-8 text-green-400" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Raw Data Ingestion */}
        <Card className="bg-slate-800 border-green-500/30 border-2 mt-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-green-400 text-center mb-6">Raw Data Ingestion</h2>
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mb-2">
                  <FileText className="w-8 h-8 text-blue-400" />
                </div>
                <span className="text-sm text-blue-300">NetCDF</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🐍</span>
                </div>
                <span className="text-sm text-yellow-300">Python</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center mb-2">
                  <BarChart3 className="w-8 h-8 text-purple-400" />
                </div>
                <span className="text-sm text-purple-300">Pandas</span>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-500/20 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">✕</span>
                </div>
                <span className="text-sm text-gray-300">xarray</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feature Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-slate-800 border-cyan-500/30 max-w-2xl w-full">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-cyan-400">
                  {selectedFeature === "ocean-memory" ? "Ocean Memory AI" : "Ocean Risk Radar"}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedFeature(null)}
                  className="text-white hover:bg-slate-700"
                >
                  ✕
                </Button>
              </div>
              <div className="text-gray-300">
                {selectedFeature === "ocean-memory" ? (
                  <p>
                    Advanced AI system that remembers decades of float data and builds cause-effect chains. Analyzes
                    patterns like monsoon delays leading to salinity anomalies and fish migration changes.
                  </p>
                ) : (
                  <p>
                    Real-time monitoring system that scans live float and satellite streams for early warning signals.
                    Predicts risks like coral bleaching, dead zones, and cyclone intensification.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
