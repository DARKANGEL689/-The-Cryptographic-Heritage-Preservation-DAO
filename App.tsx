import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Shield, 
  Database, 
  Cpu, 
  Lock, 
  Unlock, 
  Menu,
  X,
  History,
  AlertTriangle,
  ChevronRight,
  Eye
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import UploadWizard from './components/UploadWizard';
import PointCloudCanvas from './components/PointCloudCanvas';
import { generateGovernanceSummary } from './services/geminiService';
import { Artifact, EncryptionStatus, Proposal } from './types';

// Mock Data
const MOCK_ARTIFACTS: Artifact[] = [
  {
    id: '1',
    name: 'Temple of Bel',
    location: 'Palmyra, Syria',
    description: 'Ancient stone temple ruins, significant damage observed.',
    threatLevel: 'CRITICAL',
    scanDate: '2023-11-15',
    pointCount: 450,
    encryptionStatus: EncryptionStatus.LOCKED,
    zkProofHash: '0x7f...3a21',
    arweaveTxId: 'ar://8x9...',
    thumbnailUrl: '',
    uploaderId: 'anon_warrior_01'
  },
  {
    id: '2',
    name: 'Kyiv Pechersk Lavra',
    location: 'Kyiv, Ukraine',
    description: 'Orthodox Christian monastery complex. Detailed interior scan.',
    threatLevel: 'HIGH',
    scanDate: '2024-02-10',
    pointCount: 1200,
    encryptionStatus: EncryptionStatus.VOTING,
    zkProofHash: '0x9b...11cc',
    arweaveTxId: 'ar://1z2...',
    thumbnailUrl: '',
    uploaderId: 'ua_preservation_dao'
  },
  {
    id: '3',
    name: 'Bamiyan Buddha Niches',
    location: 'Bamiyan, Afghanistan',
    description: 'Empty niches where statues stood. Geomorphological scan.',
    threatLevel: 'MODERATE',
    scanDate: '2022-08-30',
    pointCount: 800,
    encryptionStatus: EncryptionStatus.UNLOCKED,
    zkProofHash: '0x1a...99ff',
    arweaveTxId: 'ar://5k9...',
    thumbnailUrl: '',
    uploaderId: 'silk_road_archivist'
  }
];

const VOTING_DATA = [
  { name: 'Decrypt', value: 65, color: '#0aff00' },
  { name: 'Keep Sealed', value: 35, color: '#ef4444' },
];

const App: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'upload' | 'governance'>('dashboard');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const [governanceSummary, setGovernanceSummary] = useState("Loading DAO intelligence...");
  
  useEffect(() => {
    // Simulate fetching summary
    generateGovernanceSummary([]).then(setGovernanceSummary);
  }, []);

  const handleUploadComplete = () => {
    setView('dashboard');
    // In a real app, we'd add the new artifact to the list here
  };

  const renderStatusBadge = (status: EncryptionStatus) => {
    switch(status) {
      case EncryptionStatus.LOCKED:
        return <span className="px-2 py-1 rounded bg-red-900/50 border border-red-700 text-red-400 text-xs font-mono flex items-center gap-1"><Lock size={10} /> ENCRYPTED</span>;
      case EncryptionStatus.VOTING:
        return <span className="px-2 py-1 rounded bg-amber-900/50 border border-amber-700 text-amber-400 text-xs font-mono flex items-center gap-1"><History size={10} /> VOTING ACTIVE</span>;
      case EncryptionStatus.UNLOCKED:
        return <span className="px-2 py-1 rounded bg-emerald-900/50 border border-emerald-700 text-emerald-400 text-xs font-mono flex items-center gap-1"><Unlock size={10} /> PUBLIC</span>;
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-cyber-blue selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('dashboard')}>
              <div className="w-8 h-8 bg-gradient-to-br from-cyber-blue to-blue-700 rounded-sm flex items-center justify-center">
                <Cpu className="text-black w-5 h-5" />
              </div>
              <span className="font-mono font-bold text-lg tracking-tighter text-white">CHRONOS<span className="text-cyber-blue">.DAO</span></span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button onClick={() => setView('dashboard')} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${view === 'dashboard' ? 'text-cyber-blue bg-slate-900' : 'text-slate-400 hover:text-white'}`}>Explore</button>
                <button onClick={() => setView('upload')} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${view === 'upload' ? 'text-cyber-blue bg-slate-900' : 'text-slate-400 hover:text-white'}`}>Contribute Scan</button>
                <button onClick={() => setView('governance')} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${view === 'governance' ? 'text-cyber-blue bg-slate-900' : 'text-slate-400 hover:text-white'}`}>Governance</button>
              </div>
            </div>

            <div className="md:hidden">
              <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="text-slate-400 hover:text-white">
                {showMobileMenu ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-black/95 backdrop-blur-xl p-4">
           <div className="flex flex-col space-y-4">
              <button onClick={() => { setView('dashboard'); setShowMobileMenu(false); }} className="text-left text-lg font-mono text-slate-300">Explore</button>
              <button onClick={() => { setView('upload'); setShowMobileMenu(false); }} className="text-left text-lg font-mono text-slate-300">Contribute Scan</button>
              <button onClick={() => { setView('governance'); setShowMobileMenu(false); }} className="text-left text-lg font-mono text-slate-300">Governance</button>
           </div>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {view === 'dashboard' && (
          <div className="space-y-12 animate-fadeIn">
            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-3 text-slate-400 mb-2">
                  <Database size={16} /> <span className="text-xs font-mono uppercase">Total Storage</span>
                </div>
                <div className="text-2xl font-bold text-white font-mono">482.5 TB</div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-3 text-slate-400 mb-2">
                  <Shield size={16} /> <span className="text-xs font-mono uppercase">Sites Protected</span>
                </div>
                <div className="text-2xl font-bold text-white font-mono">1,240</div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-3 text-slate-400 mb-2">
                  <Globe size={16} /> <span className="text-xs font-mono uppercase">Countries</span>
                </div>
                <div className="text-2xl font-bold text-white font-mono">38</div>
              </div>
               <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-slate-900 to-slate-800">
                <div className="flex items-center gap-3 text-cyber-blue mb-2">
                  <Cpu size={16} /> <span className="text-xs font-mono uppercase">Network Status</span>
                </div>
                <div className="text-sm font-mono text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  ARWEAVE SYNCED
                </div>
              </div>
            </div>

            {/* Main Interactive Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
              
              {/* Artifact List */}
              <div className="lg:col-span-1 bg-slate-900/30 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                <div className="p-4 border-b border-slate-800 bg-slate-900/50">
                   <h3 className="font-bold text-white flex items-center gap-2">
                     <History className="text-amber-500" size={18} />
                     Recent Archives
                   </h3>
                </div>
                <div className="overflow-y-auto flex-1 p-4 space-y-4 custom-scrollbar">
                   {MOCK_ARTIFACTS.map(artifact => (
                     <div 
                        key={artifact.id} 
                        onClick={() => setSelectedArtifact(artifact)}
                        className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedArtifact?.id === artifact.id ? 'bg-slate-800 border-cyber-blue' : 'bg-slate-900/40 border-slate-800 hover:border-slate-600'}`}
                     >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-slate-200">{artifact.name}</h4>
                          {renderStatusBadge(artifact.encryptionStatus)}
                        </div>
                        <p className="text-xs text-slate-500 font-mono mb-2">{artifact.location}</p>
                        <div className="flex justify-between items-center text-xs text-slate-400 mt-3">
                           <span>{artifact.scanDate}</span>
                           <span className="text-amber-500 font-mono">{artifact.threatLevel} THREAT</span>
                        </div>
                     </div>
                   ))}
                </div>
              </div>

              {/* Visualization Engine */}
              <div className="lg:col-span-2 bg-black rounded-xl border border-slate-800 relative overflow-hidden group">
                 <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span className="px-2 py-1 bg-black/50 border border-slate-700 rounded text-[10px] text-cyber-blue font-mono backdrop-blur-md">
                      WebGPU RENDERER :: ACTIVE
                    </span>
                    <span className="px-2 py-1 bg-black/50 border border-slate-700 rounded text-[10px] text-emerald-500 font-mono backdrop-blur-md">
                      60 FPS
                    </span>
                 </div>
                 
                 {selectedArtifact ? (
                   <>
                    <PointCloudCanvas density="high" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                      <h2 className="text-3xl font-bold text-white mb-2">{selectedArtifact.name}</h2>
                      <p className="text-slate-300 max-w-xl mb-4 text-sm leading-relaxed">{selectedArtifact.description}</p>
                      
                      <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500">
                        <div className="flex items-center gap-1">
                          <Database size={12} />
                          {selectedArtifact.pointCount}M POINTS
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield size={12} />
                          ZKP: {selectedArtifact.zkProofHash}
                        </div>
                      </div>
                    </div>
                   </>
                 ) : (
                   <div className="w-full h-full flex items-center justify-center flex-col text-slate-600">
                      <Globe className="w-24 h-24 mb-4 opacity-20" />
                      <p className="font-mono text-sm">SELECT A SITE TO INITIALIZE RENDERER</p>
                   </div>
                 )}
              </div>

            </div>
          </div>
        )}

        {view === 'upload' && (
          <div className="max-w-4xl mx-auto pt-10">
            <div className="mb-10 text-center">
              <h1 className="text-4xl font-bold text-white mb-4">Preserve History Forever</h1>
              <p className="text-slate-400 max-w-xl mx-auto">
                Upload 3D scan data to the Permaweb. Use Zero-Knowledge proofs to verify location and time without revealing your identity or precise coordinates until safe.
              </p>
            </div>
            <UploadWizard onComplete={handleUploadComplete} />
          </div>
        )}

        {view === 'governance' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-8">
               <h2 className="text-2xl font-bold text-white mb-2">DAO Intelligence Summary</h2>
               <p className="text-slate-400 font-mono text-sm leading-relaxed border-l-2 border-cyber-blue pl-4 py-1">
                 {governanceSummary}
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="md:col-span-2">
                 <h3 className="text-xl font-bold text-white mb-6">Active Decryption Proposals</h3>
                 
                 {/* Proposal Card */}
                 <div className="bg-slate-900/30 border border-slate-800 rounded-lg p-6 mb-4">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                         <div className="flex items-center gap-2 mb-1">
                           <span className="text-xs font-mono text-cyber-blue">PROP-104</span>
                           <span className="text-xs font-mono text-amber-500">ENDS IN 24H</span>
                         </div>
                         <h4 className="text-lg font-bold text-white">Decrypt: Kyiv Pechersk Lavra (Interior)</h4>
                       </div>
                       <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded border border-slate-600 transition-colors">
                         View Details
                       </button>
                    </div>
                    
                    <p className="text-slate-400 text-sm mb-6">
                      The immediate threat of kinetic conflict in the specific sector has reduced. Preservationists request decryption to allow restoration planning to begin remotely.
                    </p>

                    <div className="bg-slate-950 rounded-lg p-4 border border-slate-800">
                       <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
                          <span>Current Tally</span>
                          <span>Quorum: Reached</span>
                       </div>
                       <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex">
                          <div className="h-full bg-emerald-500" style={{ width: '65%' }}></div>
                          <div className="h-full bg-red-500" style={{ width: '35%' }}></div>
                       </div>
                       <div className="flex justify-between mt-2 text-xs font-bold">
                          <span className="text-emerald-500">65% UNLOCK</span>
                          <span className="text-red-500">35% KEEP SEALED</span>
                       </div>
                    </div>
                 </div>

               </div>

               <div className="md:col-span-1">
                  <h3 className="text-xl font-bold text-white mb-6">Voting Power</h3>
                  <div className="bg-slate-900/30 border border-slate-800 rounded-lg p-6 flex flex-col items-center justify-center">
                     <div className="h-48 w-full">
                       <ResponsiveContainer width="100%" height="100%">
                         <PieChart>
                           <Pie
                             data={VOTING_DATA}
                             innerRadius={60}
                             outerRadius={80}
                             paddingAngle={5}
                             dataKey="value"
                           >
                             {VOTING_DATA.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={entry.color} />
                             ))}
                           </Pie>
                           <Tooltip 
                              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                              itemStyle={{ color: '#fff' }}
                           />
                         </PieChart>
                       </ResponsiveContainer>
                     </div>
                     <div className="text-center mt-4">
                        <p className="text-2xl font-bold text-white">14,250</p>
                        <p className="text-xs font-mono text-slate-500">CHRONOS TOKENS STAKED</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        )}
      </main>

    </div>
  );
};

export default App;