import { useState, useEffect } from 'react';
import {
  Satellite,
  Scan,
  AlertTriangle,
  Building2,
  Droplets,
  Route,
  Flame,
  ZoomIn,
  ZoomOut,
  Download,
  RefreshCw,
  Eye,
  Layers,
  MapPin,
  CheckCircle2,
  BarChart3,
  Radio,
  Calendar,
  Clock,
  Camera,
} from 'lucide-react';

interface Detection {
  id: string;
  type: 'building_damage' | 'flooding' | 'road_blockage' | 'fire' | 'infrastructure';
  severity: 'critical' | 'high' | 'medium' | 'low';
  location: string;
  coordinates: { x: number; y: number };
  confidence: number;
  description: string;
}

interface AnalysisRegion {
  id: string;
  name: string;
  status: 'analyzed' | 'analyzing' | 'pending';
  damageLevel: number;
  lastUpdated: string;
  beforeImage: string;
  afterImage: string;
}

interface SatelliteFeed {
  id: string;
  name: string;
  source: string;
  lastUpdate: string;
  resolution: string;
  status: 'live' | 'delayed' | 'offline';
}

export function SatelliteAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [compareMode, setCompareMode] = useState(false);
  const [comparePosition, setComparePosition] = useState(50);
  const [selectedDetection, setSelectedDetection] = useState<string | null>(null);
  const [showOverlay, setShowOverlay] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [selectedRegion, setSelectedRegion] = useState('region-1');
  const [imageType, setImageType] = useState<'visible' | 'infrared' | 'radar'>('visible');
  const [isLive, setIsLive] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live satellite image sources (disaster-related satellite imagery)
  const satelliteImages = {
    visible: {
      before: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&h=800&fit=crop', // Earth from space
      after: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1200&h=800&fit=crop', // Satellite view with clouds
      live: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop', // Night earth view
    },
    infrared: {
      before: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&h=800&fit=crop', // Galaxy/thermal look
      after: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=1200&h=800&fit=crop', // Space thermal
      live: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&h=800&fit=crop', // Nebula/heat signature
    },
    radar: {
      before: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=1200&h=800&fit=crop', // Radar style
      after: 'https://images.unsplash.com/photo-1527066236128-2ff79f7b9705?w=1200&h=800&fit=crop', // Weather radar
      live: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200&h=800&fit=crop', // Storm radar
    },
  };

  // Regional disaster imagery
  const regionImages: Record<string, { before: string; after: string }> = {
    'region-1': {
      before: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1200&h=800&fit=crop', // City aerial before
      after: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=1200&h=800&fit=crop', // Hurricane damage
    },
    'region-2': {
      before: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&h=800&fit=crop', // City skyline
      after: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&h=800&fit=crop', // Flooding
    },
    'region-3': {
      before: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&h=800&fit=crop', // Industrial area
      after: 'https://images.unsplash.com/photo-1573521193826-58c7dc2e13e3?w=1200&h=800&fit=crop', // Fire/smoke
    },
    'region-4': {
      before: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=800&fit=crop', // Residential area
      after: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=1200&h=800&fit=crop', // Storm damage
    },
  };

  const satelliteFeeds: SatelliteFeed[] = [
    { id: 'sat-1', name: 'GOES-16', source: 'NOAA', lastUpdate: '2 min ago', resolution: '500m', status: 'live' },
    { id: 'sat-2', name: 'Sentinel-2', source: 'ESA', lastUpdate: '15 min ago', resolution: '10m', status: 'live' },
    { id: 'sat-3', name: 'Landsat-9', source: 'NASA', lastUpdate: '1 hr ago', resolution: '30m', status: 'delayed' },
    { id: 'sat-4', name: 'WorldView-3', source: 'Maxar', lastUpdate: '5 min ago', resolution: '0.3m', status: 'live' },
  ];

  const detections: Detection[] = [
    {
      id: 'd1',
      type: 'building_damage',
      severity: 'critical',
      location: 'Downtown Sector A',
      coordinates: { x: 25, y: 30 },
      confidence: 94,
      description: 'Multiple collapsed structures detected. Estimated 12 buildings affected.',
    },
    {
      id: 'd2',
      type: 'flooding',
      severity: 'high',
      location: 'Riverside District',
      coordinates: { x: 60, y: 45 },
      confidence: 91,
      description: 'Significant flooding detected. Water level approximately 1.5m above normal.',
    },
    {
      id: 'd3',
      type: 'road_blockage',
      severity: 'medium',
      location: 'Highway 101 Junction',
      coordinates: { x: 40, y: 70 },
      confidence: 87,
      description: 'Debris blocking main highway. Alternative routes recommended.',
    },
    {
      id: 'd4',
      type: 'fire',
      severity: 'critical',
      location: 'Industrial Zone',
      coordinates: { x: 75, y: 25 },
      confidence: 96,
      description: 'Active fire detected in industrial facility. Spreading northeast.',
    },
    {
      id: 'd5',
      type: 'infrastructure',
      severity: 'high',
      location: 'Power Station B',
      coordinates: { x: 15, y: 60 },
      confidence: 89,
      description: 'Structural damage to power infrastructure. Grid section offline.',
    },
  ];

  const regions: AnalysisRegion[] = [
    { id: 'region-1', name: 'Downtown District', status: 'analyzed', damageLevel: 78, lastUpdated: '2 min ago', beforeImage: regionImages['region-1'].before, afterImage: regionImages['region-1'].after },
    { id: 'region-2', name: 'Riverside Area', status: 'analyzed', damageLevel: 65, lastUpdated: '5 min ago', beforeImage: regionImages['region-2'].before, afterImage: regionImages['region-2'].after },
    { id: 'region-3', name: 'Industrial Zone', status: 'analyzing', damageLevel: 45, lastUpdated: 'In progress', beforeImage: regionImages['region-3'].before, afterImage: regionImages['region-3'].after },
    { id: 'region-4', name: 'Residential North', status: 'pending', damageLevel: 0, lastUpdated: 'Queued', beforeImage: regionImages['region-4'].before, afterImage: regionImages['region-4'].after },
  ];

  // Update current time for live feed
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            setIsAnalyzing(false);
            return 100;
          }
          return prev + 1;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isAnalyzing]);

  const startAnalysis = () => {
    setAnalysisProgress(0);
    setIsAnalyzing(true);
  };

  const getDetectionIcon = (type: string) => {
    switch (type) {
      case 'building_damage': return <Building2 className="w-4 h-4" />;
      case 'flooding': return <Droplets className="w-4 h-4" />;
      case 'road_blockage': return <Route className="w-4 h-4" />;
      case 'fire': return <Flame className="w-4 h-4" />;
      case 'infrastructure': return <AlertTriangle className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-black';
      case 'low': return 'bg-blue-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  };

  const getCurrentRegion = () => regions.find(r => r.id === selectedRegion) || regions[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Satellite className="w-6 h-6 text-white" />
            </div>
            Satellite Image Analysis
          </h1>
          <p className="text-slate-400 mt-1">AI-powered damage detection and real-time satellite imagery</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Live Indicator */}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${isLive ? 'bg-red-500/20 border border-red-500/30' : 'bg-slate-700 border border-slate-600'}`}>
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-red-500 animate-pulse' : 'bg-slate-500'}`} />
            <span className={`text-sm font-medium ${isLive ? 'text-red-400' : 'text-slate-400'}`}>
              {isLive ? 'LIVE FEED' : 'OFFLINE'}
            </span>
          </div>
          
          <button
            onClick={() => setCompareMode(!compareMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-colors ${
              compareMode
                ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-400'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            Compare Mode
          </button>
          <button
            onClick={startAnalysis}
            disabled={isAnalyzing}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-white rounded-xl transition-colors"
          >
            <Scan className={`w-4 h-4 ${isAnalyzing ? 'animate-pulse' : ''}`} />
            {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Live Satellite Feeds */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <Radio className="w-5 h-5 text-green-400" />
            Live Satellite Feeds
          </h3>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Clock className="w-4 h-4" />
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {satelliteFeeds.map(feed => (
            <div key={feed.id} className="bg-slate-700/50 rounded-lg p-3 border border-slate-600">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-white">{feed.name}</span>
                <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${
                  feed.status === 'live' ? 'bg-green-500/20 text-green-400' :
                  feed.status === 'delayed' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    feed.status === 'live' ? 'bg-green-400 animate-pulse' :
                    feed.status === 'delayed' ? 'bg-yellow-400' :
                    'bg-red-400'
                  }`} />
                  {feed.status.toUpperCase()}
                </span>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <div className="flex justify-between">
                  <span>Source:</span>
                  <span className="text-slate-300">{feed.source}</span>
                </div>
                <div className="flex justify-between">
                  <span>Resolution:</span>
                  <span className="text-slate-300">{feed.resolution}</span>
                </div>
                <div className="flex justify-between">
                  <span>Updated:</span>
                  <span className="text-slate-300">{feed.lastUpdate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Area Analyzed</span>
            <Satellite className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-white">248 km²</div>
          <div className="text-slate-400 text-sm">Total coverage</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Detections</span>
            <AlertTriangle className="w-5 h-5 text-orange-400" />
          </div>
          <div className="text-2xl font-bold text-orange-400">{detections.length}</div>
          <div className="text-slate-400 text-sm">Anomalies found</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Damage Level</span>
            <BarChart3 className="w-5 h-5 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-red-400">42%</div>
          <div className="text-slate-400 text-sm">Of analyzed area</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">AI Confidence</span>
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-green-400">91%</div>
          <div className="text-slate-400 text-sm">Average accuracy</div>
        </div>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                <Scan className="w-5 h-5 text-indigo-400 animate-pulse" />
              </div>
              <div>
                <div className="font-medium text-white">AI Analysis in Progress</div>
                <div className="text-sm text-slate-400">Processing satellite imagery...</div>
              </div>
            </div>
            <span className="text-xl font-bold text-white">{analysisProgress}%</span>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-300"
              style={{ width: `${analysisProgress}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Satellite Image Viewer */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
            {/* Controls */}
            <div className="p-3 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-white text-sm w-16 text-center">{zoomLevel}%</span>
                <button
                  onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              {/* Image Type Selector */}
              <div className="flex items-center gap-1 bg-slate-700 rounded-lg p-1">
                {(['visible', 'infrared', 'radar'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setImageType(type)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      imageType === type
                        ? 'bg-indigo-500 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowOverlay(!showOverlay)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    showOverlay
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  Detection Overlay
                </button>
                <button
                  onClick={() => setIsLive(!isLive)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    isLive
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  <Radio className="w-4 h-4" />
                  Live
                </button>
              </div>
            </div>

            {/* Image Container */}
            <div className="relative aspect-video overflow-hidden bg-slate-900">
              {compareMode ? (
                // Compare Mode
                <div className="relative w-full h-full">
                  {/* Before Image */}
                  <div className="absolute inset-0">
                    <img
                      src={getCurrentRegion().beforeImage}
                      alt="Before disaster"
                      className="w-full h-full object-cover"
                      style={{ transform: `scale(${zoomLevel / 100})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 bg-green-500/90 text-white px-3 py-1 rounded-lg text-sm font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      BEFORE - Pre-Disaster
                    </div>
                  </div>
                  
                  {/* After Image */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 0 0 ${comparePosition}%)` }}
                  >
                    <img
                      src={getCurrentRegion().afterImage}
                      alt="After disaster"
                      className="w-full h-full object-cover"
                      style={{ transform: `scale(${zoomLevel / 100})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 right-4 bg-red-500/90 text-white px-3 py-1 rounded-lg text-sm font-medium flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      AFTER - Post-Disaster
                    </div>
                  </div>

                  {/* Slider */}
                  <div 
                    className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-lg"
                    style={{ left: `${comparePosition}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-slate-300">
                      <Layers className="w-5 h-5 text-slate-600" />
                    </div>
                  </div>

                  {/* Slider Input */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={comparePosition}
                    onChange={(e) => setComparePosition(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  />

                  {/* Comparison Stats */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg">
                    <div className="text-white text-sm font-medium text-center">Damage Assessment: {getCurrentRegion().damageLevel}%</div>
                  </div>
                </div>
              ) : (
                // Single Image Mode
                <>
                  <img
                    src={isLive ? satelliteImages[imageType].live : getCurrentRegion().afterImage}
                    alt="Satellite view"
                    className="w-full h-full object-cover transition-transform duration-300"
                    style={{ transform: `scale(${zoomLevel / 100})` }}
                  />

                  {/* Live Feed Overlay Effects */}
                  {isLive && (
                    <>
                      {/* Scan lines effect */}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-pulse" />
                      
                      {/* Live indicator */}
                      <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600/90 backdrop-blur px-3 py-1.5 rounded-lg">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        <span className="text-white text-sm font-bold">LIVE</span>
                      </div>

                      {/* Timestamp */}
                      <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg flex items-center gap-2">
                        <Camera className="w-4 h-4 text-cyan-400" />
                        <span className="text-white text-sm font-mono">{currentTime.toLocaleTimeString()}</span>
                      </div>
                    </>
                  )}

                  {/* Scanning Animation */}
                  {isAnalyzing && (
                    <div 
                      className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                      style={{ 
                        top: `${analysisProgress}%`,
                        boxShadow: '0 0 30px 10px rgba(34, 211, 238, 0.5)'
                      }}
                    />
                  )}

                  {/* Detection Overlays */}
                  {showOverlay && detections.map(detection => (
                    <div
                      key={detection.id}
                      className={`absolute cursor-pointer transition-all ${
                        selectedDetection === detection.id ? 'z-10' : ''
                      }`}
                      style={{
                        left: `${detection.coordinates.x}%`,
                        top: `${detection.coordinates.y}%`,
                      }}
                      onClick={() => setSelectedDetection(
                        selectedDetection === detection.id ? null : detection.id
                      )}
                    >
                      {/* Pulse Ring */}
                      <div className={`absolute -inset-4 rounded-full opacity-30 animate-ping ${
                        detection.severity === 'critical' ? 'bg-red-500' :
                        detection.severity === 'high' ? 'bg-orange-500' :
                        detection.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`} />
                      
                      <div className={`relative w-8 h-8 rounded-full flex items-center justify-center ${getSeverityColor(detection.severity)} shadow-lg`}>
                        {getDetectionIcon(detection.type)}
                      </div>
                      
                      {selectedDetection === detection.id && (
                        <div className="absolute left-10 top-0 w-72 bg-slate-900/95 backdrop-blur border border-slate-700 rounded-lg p-4 shadow-xl z-20">
                          <div className="flex items-center justify-between mb-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(detection.severity)}`}>
                              {detection.severity.toUpperCase()}
                            </span>
                            <span className="text-slate-400 text-xs flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-green-400" />
                              {detection.confidence}% confidence
                            </span>
                          </div>
                          <h4 className="font-medium text-white mb-1 flex items-center gap-2">
                            {getDetectionIcon(detection.type)}
                            {detection.type.replace('_', ' ').toUpperCase()}
                          </h4>
                          <p className="text-sm text-cyan-400 mb-2">{detection.location}</p>
                          <p className="text-sm text-slate-400">{detection.description}</p>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Grid Overlay */}
                  {showOverlay && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="w-full h-full grid grid-cols-8 grid-rows-6">
                        {Array.from({ length: 48 }).map((_, i) => (
                          <div
                            key={i}
                            className="border border-cyan-500/20"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Map Info */}
              <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur px-3 py-2 rounded-lg">
                <div className="text-white text-sm font-medium">{getCurrentRegion().name}</div>
                <div className="text-slate-400 text-xs">34.0522° N, 118.2437° W</div>
              </div>

              {/* Image Source */}
              <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur px-3 py-2 rounded-lg">
                <div className="text-slate-400 text-xs">Source: WorldView-3 | Maxar</div>
                <div className="text-slate-500 text-xs">Resolution: 0.3m</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detections Panel */}
        <div className="space-y-4">
          {/* Region Selector */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-400" />
              Analysis Regions
            </h3>
            <div className="space-y-2">
              {regions.map(region => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedRegion === region.id
                      ? 'bg-indigo-500/20 border border-indigo-500/30'
                      : 'bg-slate-700/50 hover:bg-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium">{region.name}</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      region.status === 'analyzed' ? 'bg-green-500/20 text-green-400' :
                      region.status === 'analyzing' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-slate-500/20 text-slate-400'
                    }`}>
                      {region.status}
                    </span>
                  </div>
                  {region.status === 'analyzed' && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">Damage Level</span>
                        <span className="text-white">{region.damageLevel}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-600 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            region.damageLevel > 60 ? 'bg-red-500' :
                            region.damageLevel > 30 ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${region.damageLevel}%` }}
                        />
                      </div>
                    </div>
                  )}
                  {region.status === 'analyzing' && (
                    <div className="mt-2 flex items-center gap-2 text-yellow-400 text-xs">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      Processing satellite data...
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Detections List */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-400" />
              AI Detections
            </h3>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {detections.map(detection => (
                <button
                  key={detection.id}
                  onClick={() => setSelectedDetection(
                    selectedDetection === detection.id ? null : detection.id
                  )}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedDetection === detection.id
                      ? 'bg-indigo-500/20 border border-indigo-500/30'
                      : 'bg-slate-700/50 hover:bg-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getSeverityColor(detection.severity)}`}>
                      {getDetectionIcon(detection.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm truncate capitalize">
                          {detection.type.replace('_', ' ')}
                        </span>
                        <span className="text-green-400 text-xs">{detection.confidence}%</span>
                      </div>
                      <p className="text-slate-400 text-xs mt-0.5">{detection.location}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h3 className="font-semibold text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 p-3 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-400 rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4" />
                Refresh Feed
              </button>
              <button className="flex items-center justify-center gap-2 p-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                Download
              </button>
              <button className="flex items-center justify-center gap-2 p-3 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded-lg transition-colors col-span-2">
                <AlertTriangle className="w-4 h-4" />
                Generate Alert Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
