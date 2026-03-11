import { useState } from 'react';
import {
  Building2,
  MapPin,
  Users,
  Phone,
  Navigation,
  Search,
  Filter,
  Heart,
  Utensils,
  Droplets,
  Wifi,
  Zap,
  Car,
  Accessibility,
  PawPrint,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
  Star,
} from 'lucide-react';

interface Shelter {
  id: string;
  name: string;
  address: string;
  distance: string;
  capacity: number;
  currentOccupancy: number;
  status: 'open' | 'near_capacity' | 'full';
  type: 'emergency' | 'community' | 'school' | 'hospital';
  amenities: string[];
  phone: string;
  coordinates: { lat: number; lng: number };
  rating: number;
  lastUpdated: string;
}

const amenityIcons: Record<string, React.ReactNode> = {
  medical: <Heart className="w-4 h-4" />,
  food: <Utensils className="w-4 h-4" />,
  water: <Droplets className="w-4 h-4" />,
  wifi: <Wifi className="w-4 h-4" />,
  power: <Zap className="w-4 h-4" />,
  parking: <Car className="w-4 h-4" />,
  accessible: <Accessibility className="w-4 h-4" />,
  pets: <PawPrint className="w-4 h-4" />,
};

export function ShelterFinder() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [expandedShelter, setExpandedShelter] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'distance' | 'capacity' | 'availability'>('distance');

  const shelters: Shelter[] = [
    {
      id: '1',
      name: 'Central Community Center',
      address: '123 Main Street, Downtown',
      distance: '1.2 km',
      capacity: 500,
      currentOccupancy: 234,
      status: 'open',
      type: 'community',
      amenities: ['medical', 'food', 'water', 'wifi', 'power', 'accessible'],
      phone: '+1 (555) 123-4567',
      coordinates: { lat: 34.0522, lng: -118.2437 },
      rating: 4.8,
      lastUpdated: '2 min ago',
    },
    {
      id: '2',
      name: 'Lincoln High School Gymnasium',
      address: '456 Oak Avenue, Westside',
      distance: '2.5 km',
      capacity: 800,
      currentOccupancy: 687,
      status: 'near_capacity',
      type: 'school',
      amenities: ['food', 'water', 'power', 'parking', 'accessible'],
      phone: '+1 (555) 234-5678',
      coordinates: { lat: 34.0622, lng: -118.2537 },
      rating: 4.5,
      lastUpdated: '5 min ago',
    },
    {
      id: '3',
      name: 'St. Mary\'s Emergency Shelter',
      address: '789 Church Lane, East District',
      distance: '3.1 km',
      capacity: 300,
      currentOccupancy: 300,
      status: 'full',
      type: 'emergency',
      amenities: ['medical', 'food', 'water', 'wifi', 'pets'],
      phone: '+1 (555) 345-6789',
      coordinates: { lat: 34.0722, lng: -118.2337 },
      rating: 4.9,
      lastUpdated: '1 min ago',
    },
    {
      id: '4',
      name: 'Valley Sports Complex',
      address: '321 Stadium Road, Valley',
      distance: '4.8 km',
      capacity: 2000,
      currentOccupancy: 892,
      status: 'open',
      type: 'community',
      amenities: ['food', 'water', 'power', 'parking', 'accessible', 'pets'],
      phone: '+1 (555) 456-7890',
      coordinates: { lat: 34.0822, lng: -118.2637 },
      rating: 4.3,
      lastUpdated: '8 min ago',
    },
    {
      id: '5',
      name: 'Memorial Hospital Annex',
      address: '555 Medical Center Drive',
      distance: '5.2 km',
      capacity: 400,
      currentOccupancy: 156,
      status: 'open',
      type: 'hospital',
      amenities: ['medical', 'food', 'water', 'wifi', 'power', 'accessible'],
      phone: '+1 (555) 567-8901',
      coordinates: { lat: 34.0422, lng: -118.2737 },
      rating: 4.7,
      lastUpdated: '3 min ago',
    },
  ];

  const allAmenities = ['medical', 'food', 'water', 'wifi', 'power', 'parking', 'accessible', 'pets'];

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const filteredShelters = shelters
    .filter(shelter => {
      const matchesSearch = shelter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shelter.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesAmenities = selectedAmenities.length === 0 ||
        selectedAmenities.every(a => shelter.amenities.includes(a));
      return matchesSearch && matchesAmenities;
    })
    .sort((a, b) => {
      if (sortBy === 'distance') {
        return parseFloat(a.distance) - parseFloat(b.distance);
      } else if (sortBy === 'capacity') {
        return b.capacity - a.capacity;
      } else {
        return (a.capacity - a.currentOccupancy) - (b.capacity - b.currentOccupancy);
      }
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'near_capacity': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'full': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hospital': return '🏥';
      case 'school': return '🏫';
      case 'community': return '🏛️';
      case 'emergency': return '⛺';
      default: return '🏠';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            Smart Shelter Finder
          </h1>
          <p className="text-slate-400 mt-1">Find nearby shelters with real-time availability</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search shelters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 w-64"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-colors ${
              showFilters || selectedAmenities.length > 0
                ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
            {selectedAmenities.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 bg-blue-500 text-white text-xs rounded-full">
                {selectedAmenities.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="text-sm text-slate-400 block mb-2">Amenities</label>
              <div className="flex flex-wrap gap-2">
                {allAmenities.map(amenity => (
                  <button
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      selectedAmenities.includes(amenity)
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {amenityIcons[amenity]}
                    <span className="capitalize">{amenity}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="ml-auto">
              <label className="text-sm text-slate-400 block mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                <option value="distance">Distance</option>
                <option value="capacity">Capacity</option>
                <option value="availability">Availability</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Total Shelters</span>
            <Building2 className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">{shelters.length}</div>
          <div className="text-slate-400 text-sm">In your area</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Open Shelters</span>
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-green-400">
            {shelters.filter(s => s.status === 'open').length}
          </div>
          <div className="text-slate-400 text-sm">Available now</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Total Capacity</span>
            <Users className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white">
            {shelters.reduce((sum, s) => sum + s.capacity, 0).toLocaleString()}
          </div>
          <div className="text-slate-400 text-sm">Maximum occupancy</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Available Spots</span>
            <MapPin className="w-5 h-5 text-orange-400" />
          </div>
          <div className="text-2xl font-bold text-orange-400">
            {shelters.reduce((sum, s) => sum + (s.capacity - s.currentOccupancy), 0).toLocaleString()}
          </div>
          <div className="text-slate-400 text-sm">Remaining capacity</div>
        </div>
      </div>

      {/* Shelter List */}
      <div className="space-y-4">
        {filteredShelters.map(shelter => (
          <div
            key={shelter.id}
            className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center text-2xl">
                    {getTypeIcon(shelter.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white">{shelter.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getStatusColor(shelter.status)}`}>
                        {shelter.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm mt-1 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {shelter.address}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-blue-400 text-sm font-medium">{shelter.distance}</span>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm">{shelter.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400 text-sm">
                        <Clock className="w-4 h-4" />
                        Updated {shelter.lastUpdated}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm text-slate-400">Occupancy</div>
                  <div className="text-xl font-bold text-white">
                    {shelter.currentOccupancy}/{shelter.capacity}
                  </div>
                  <div className="w-32 h-2 bg-slate-700 rounded-full mt-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        shelter.status === 'full' ? 'bg-red-500' :
                        shelter.status === 'near_capacity' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${(shelter.currentOccupancy / shelter.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="flex items-center gap-2 mt-4">
                {shelter.amenities.map(amenity => (
                  <div
                    key={amenity}
                    className="flex items-center gap-1 px-2 py-1 bg-slate-700 rounded-lg text-slate-300 text-sm"
                    title={amenity}
                  >
                    {amenityIcons[amenity]}
                    <span className="capitalize hidden sm:inline">{amenity}</span>
                  </div>
                ))}
              </div>

              {/* Expand/Collapse */}
              <button
                onClick={() => setExpandedShelter(expandedShelter === shelter.id ? null : shelter.id)}
                className="flex items-center gap-1 text-blue-400 text-sm mt-4 hover:text-blue-300 transition-colors"
              >
                {expandedShelter === shelter.id ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Show less
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Show more details
                  </>
                )}
              </button>
            </div>

            {/* Expanded Details */}
            {expandedShelter === shelter.id && (
              <div className="border-t border-slate-700 p-4 bg-slate-800/50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-slate-700/50 p-3 rounded-lg">
                    <div className="text-slate-400 text-xs uppercase mb-1">Contact</div>
                    <div className="flex items-center gap-2 text-white">
                      <Phone className="w-4 h-4 text-green-400" />
                      {shelter.phone}
                    </div>
                  </div>
                  <div className="bg-slate-700/50 p-3 rounded-lg">
                    <div className="text-slate-400 text-xs uppercase mb-1">Available Spots</div>
                    <div className="text-white font-medium">
                      {shelter.capacity - shelter.currentOccupancy} spots available
                    </div>
                  </div>
                  <div className="bg-slate-700/50 p-3 rounded-lg">
                    <div className="text-slate-400 text-xs uppercase mb-1">Shelter Type</div>
                    <div className="text-white font-medium capitalize">{shelter.type} Shelter</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors font-medium">
                    <Navigation className="w-5 h-5" />
                    Get Directions
                  </button>
                  <button className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors">
                    <Phone className="w-5 h-5" />
                    Call
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {filteredShelters.length === 0 && (
          <div className="text-center py-12 bg-slate-800 border border-slate-700 rounded-xl">
            <Building2 className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No shelters found</h3>
            <p className="text-slate-400">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
