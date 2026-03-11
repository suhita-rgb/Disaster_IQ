import { useState, useEffect } from 'react';
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  BarChart3,
  RefreshCw,
  ChevronRight,
  Activity,
  Shield,
  Users,
  ThumbsUp,
  ThumbsDown,
  Play,
  FileText,
  Lightbulb,
  GitBranch,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Recommendation {
  id: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  confidence: number;
  resources: string[];
  timeframe: string;
  status: 'pending' | 'implemented' | 'rejected';
}

interface PredictionModel {
  id: string;
  name: string;
  accuracy: number;
  status: 'active' | 'training' | 'offline';
  lastUpdate: string;
  predictions: number;
}

interface Decision {
  id: string;
  timestamp: string;
  type: 'automatic' | 'human_approved';
  action: string;
  status: 'implemented' | 'pending' | 'under_review';
  confidence: number;
}

export function AIDecisionSupport() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'recommendations' | 'simulation' | 'models' | 'history'>('recommendations');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [aiAutoMode, setAiAutoMode] = useState(false);
  const [expandedRec, setExpandedRec] = useState<string | null>(null);

  const recommendations: Recommendation[] = [
    {
      id: '1',
      priority: 'critical',
      title: 'Immediate Evacuation of Zone A-7',
      description: 'AI analysis indicates 94% probability of flash flooding in the next 2 hours. Recommend immediate evacuation of 2,450 residents.',
      impact: 'Potential to save 2,450 lives and prevent $12M in property damage',
      confidence: 94,
      resources: ['15 buses', '30 rescue personnel', '5 medical units'],
      timeframe: '2 hours',
      status: 'pending',
    },
    {
      id: '2',
      priority: 'high',
      title: 'Deploy Emergency Medical Teams to Sector 5',
      description: 'Predictive model shows increasing casualty risk in Sector 5. Pre-positioning medical teams can reduce response time by 65%.',
      impact: 'Reduce average response time from 18 to 6 minutes',
      confidence: 87,
      resources: ['3 ambulances', '12 paramedics', 'Mobile medical unit'],
      timeframe: '30 minutes',
      status: 'pending',
    },
    {
      id: '3',
      priority: 'high',
      title: 'Reinforce Levee at Grid Reference B-12',
      description: 'Structural analysis indicates 78% chance of levee breach within 6 hours under current conditions.',
      impact: 'Prevent flooding of 500-acre residential area',
      confidence: 78,
      resources: ['2,000 sandbags', '25 volunteers', '3 heavy equipment'],
      timeframe: '4 hours',
      status: 'pending',
    },
    {
      id: '4',
      priority: 'medium',
      title: 'Establish Secondary Command Post',
      description: 'Communication redundancy analysis suggests establishing backup command post to ensure operational continuity.',
      impact: 'Ensure 99.9% communication uptime during operations',
      confidence: 82,
      resources: ['Communication equipment', '5 operators', 'Generator'],
      timeframe: '2 hours',
      status: 'implemented',
    },
  ];

  const predictionModels: PredictionModel[] = [
    { id: '1', name: 'Weather Pattern Analysis', accuracy: 96, status: 'active', lastUpdate: '2 min ago', predictions: 1247 },
    { id: '2', name: 'Flood Risk Assessment', accuracy: 92, status: 'active', lastUpdate: '5 min ago', predictions: 856 },
    { id: '3', name: 'Seismic Activity Monitor', accuracy: 89, status: 'active', lastUpdate: '1 min ago', predictions: 432 },
    { id: '4', name: 'Infrastructure Vulnerability', accuracy: 91, status: 'training', lastUpdate: '15 min ago', predictions: 678 },
    { id: '5', name: 'Population Movement', accuracy: 94, status: 'active', lastUpdate: '3 min ago', predictions: 2103 },
    { id: '6', name: 'Resource Depletion', accuracy: 88, status: 'active', lastUpdate: '8 min ago', predictions: 567 },
  ];

  const recentDecisions: Decision[] = [
    { id: '1', timestamp: '14:32:15', type: 'automatic', action: 'Rerouted evacuation traffic to Route 7B', status: 'implemented', confidence: 96 },
    { id: '2', timestamp: '14:28:03', type: 'human_approved', action: 'Deployed reserve medical supplies to Shelter C', status: 'implemented', confidence: 89 },
    { id: '3', timestamp: '14:15:47', type: 'automatic', action: 'Issued weather alert to 15,000 subscribers', status: 'implemented', confidence: 98 },
    { id: '4', timestamp: '14:02:31', type: 'human_approved', action: 'Requested military helicopter support', status: 'pending', confidence: 85 },
    { id: '5', timestamp: '13:55:12', type: 'automatic', action: 'Activated backup communication channels', status: 'under_review', confidence: 91 },
  ];

  useEffect(() => {
    if (isSimulating) {
      const interval = setInterval(() => {
        setSimulationProgress(prev => {
          if (prev >= 100) {
            setIsSimulating(false);
            return 100;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isSimulating]);

  const runSimulation = () => {
    setSimulationProgress(0);
    setIsSimulating(true);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            {t('aiDecisionSupport')}
          </h1>
          <p className="text-slate-400 mt-1">AI-powered recommendations and decision automation</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-xl border border-slate-700">
            <span className="text-sm text-slate-400">AI Auto-Mode</span>
            <button
              onClick={() => setAiAutoMode(!aiAutoMode)}
              className={`relative w-12 h-6 rounded-full transition-colors ${aiAutoMode ? 'bg-purple-500' : 'bg-slate-600'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${aiAutoMode ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition-colors">
            <RefreshCw className="w-4 h-4" />
            <span>Generate Analysis</span>
          </button>
        </div>
      </div>

      {/* AI Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-sm">AI Confidence</span>
            <Brain className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-3xl font-bold text-white">94%</div>
          <div className="flex items-center gap-1 mt-1 text-green-400 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+2.3% from last hour</span>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-sm">Threat Level</span>
            <Shield className="w-5 h-5 text-red-400" />
          </div>
          <div className="text-3xl font-bold text-red-400">HIGH</div>
          <div className="h-2 bg-slate-700 rounded-full mt-2 overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-full" />
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-sm">Active Incidents</span>
            <AlertTriangle className="w-5 h-5 text-orange-400" />
          </div>
          <div className="text-3xl font-bold text-white">7</div>
          <div className="flex items-center gap-1 mt-1 text-orange-400 text-sm">
            <Activity className="w-4 h-4" />
            <span>3 critical, 4 monitoring</span>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-sm">Models Running</span>
            <Zap className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="text-3xl font-bold text-white">6</div>
          <div className="flex items-center gap-1 mt-1 text-green-400 text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 bg-slate-800/50 p-1 rounded-xl border border-slate-700 w-fit">
        {[
          { id: 'recommendations', label: 'Recommendations', icon: Lightbulb },
          { id: 'simulation', label: 'Scenario Simulation', icon: GitBranch },
          { id: 'models', label: 'Prediction Models', icon: BarChart3 },
          { id: 'history', label: 'Decision History', icon: Clock },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-purple-500 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'recommendations' && (
        <div className="space-y-4">
          {recommendations.map(rec => (
            <div key={rec.id} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
              <div 
                className="p-4 cursor-pointer"
                onClick={() => setExpandedRec(expandedRec === rec.id ? null : rec.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase border ${getPriorityColor(rec.priority)}`}>
                      {rec.priority}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{rec.title}</h3>
                      <p className="text-slate-400 text-sm mt-1 line-clamp-2">{rec.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm text-slate-400">Confidence</div>
                      <div className="text-lg font-bold text-white">{rec.confidence}%</div>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${expandedRec === rec.id ? 'rotate-90' : ''}`} />
                  </div>
                </div>
              </div>

              {expandedRec === rec.id && (
                <div className="border-t border-slate-700 p-4 bg-slate-800/50">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <div className="text-slate-400 text-xs uppercase mb-1">Expected Impact</div>
                      <div className="text-white text-sm">{rec.impact}</div>
                    </div>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <div className="text-slate-400 text-xs uppercase mb-1">Required Resources</div>
                      <div className="flex flex-wrap gap-1">
                        {rec.resources.map((r, i) => (
                          <span key={i} className="px-2 py-0.5 bg-slate-600 text-slate-200 text-xs rounded">{r}</span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <div className="text-slate-400 text-xs uppercase mb-1">Timeframe</div>
                      <div className="text-white text-sm flex items-center gap-2">
                        <Clock className="w-4 h-4 text-purple-400" />
                        {rec.timeframe}
                      </div>
                    </div>
                  </div>

                  {rec.status === 'pending' && (
                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        Approve & Implement
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors">
                        <ThumbsDown className="w-4 h-4" />
                        Reject
                      </button>
                      <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                        <FileText className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {rec.status === 'implemented' && (
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>This recommendation has been implemented</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'simulation' && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Scenario Simulation</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Current Trajectory */}
            <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
              <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                Current Trajectory (No Action)
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Estimated Casualties</span>
                  <span className="text-2xl font-bold text-red-400">127</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Evacuees at Risk</span>
                  <span className="text-2xl font-bold text-orange-400">4,850</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Property Damage</span>
                  <span className="text-2xl font-bold text-yellow-400">$48M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Recovery Time</span>
                  <span className="text-2xl font-bold text-slate-300">18 months</span>
                </div>
              </div>
            </div>

            {/* With AI Recommendations */}
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl p-4 border border-green-500/30">
              <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                With AI Recommendations
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Estimated Casualties</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-green-400">12</span>
                    <span className="text-sm text-green-400 ml-2">(-91%)</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Evacuees at Risk</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-green-400">320</span>
                    <span className="text-sm text-green-400 ml-2">(-93%)</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Property Damage</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-green-400">$8M</span>
                    <span className="text-sm text-green-400 ml-2">(-83%)</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Recovery Time</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-green-400">3 months</span>
                    <span className="text-sm text-green-400 ml-2">(-83%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Simulation Progress */}
          {isSimulating && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400 text-sm">Running simulation...</span>
                <span className="text-white font-medium">{simulationProgress}%</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300"
                  style={{ width: `${simulationProgress}%` }}
                />
              </div>
            </div>
          )}

          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-500/50 text-white rounded-xl transition-colors font-medium"
          >
            <Play className="w-5 h-5" />
            {isSimulating ? 'Simulating...' : 'Run New Simulation'}
          </button>
        </div>
      )}

      {activeTab === 'models' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {predictionModels.map(model => (
            <div key={model.id} className="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-white">{model.name}</h3>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  model.status === 'active' ? 'bg-green-500/20 text-green-400' :
                  model.status === 'training' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-slate-500/20 text-slate-400'
                }`}>
                  {model.status}
                </span>
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Accuracy</span>
                  <span className="text-white font-medium">{model.accuracy}%</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                    style={{ width: `${model.accuracy}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between text-sm text-slate-400">
                <span>Updated: {model.lastUpdate}</span>
                <span>{model.predictions.toLocaleString()} predictions</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-700">
            <h3 className="font-semibold text-white">Recent AI Decisions</h3>
          </div>
          <div className="divide-y divide-slate-700">
            {recentDecisions.map(decision => (
              <div key={decision.id} className="p-4 hover:bg-slate-700/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      decision.type === 'automatic' ? 'bg-purple-500/20' : 'bg-blue-500/20'
                    }`}>
                      {decision.type === 'automatic' ? (
                        <Zap className="w-4 h-4 text-purple-400" />
                      ) : (
                        <Users className="w-4 h-4 text-blue-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-white font-medium">{decision.action}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-slate-500 text-sm">{decision.timestamp}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          decision.type === 'automatic' 
                            ? 'bg-purple-500/20 text-purple-400' 
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {decision.type === 'automatic' ? 'Automatic' : 'Human Approved'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-xs text-slate-400">Confidence</div>
                      <div className="font-medium text-white">{decision.confidence}%</div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      decision.status === 'implemented' ? 'bg-green-500/20 text-green-400' :
                      decision.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-slate-500/20 text-slate-400'
                    }`}>
                      {decision.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
