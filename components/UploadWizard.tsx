import React, { useState } from 'react';
import { Upload, ShieldCheck, Database, FileText, CheckCircle, Loader2, Lock } from 'lucide-react';
import { analyzeArtifactDescription } from '../services/geminiService';
import PointCloudCanvas from './PointCloudCanvas';

interface UploadWizardProps {
  onComplete: () => void;
}

const UploadWizard: React.FC<UploadWizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(1);
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  
  // ZKP Simulation States
  const [zkpProgress, setZkpProgress] = useState(0);
  const [zkpStage, setZkpStage] = useState('');
  
  // Arweave Simulation States
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleAnalyze = async () => {
    if (!description) return;
    setIsAnalyzing(true);
    const result = await analyzeArtifactDescription(description);
    setAnalysis(result);
    setIsAnalyzing(false);
    setStep(2);
  };

  const startZKP = () => {
    setStep(3);
    const stages = [
      "Initializing WASM Circuit...",
      "Hashing GPS Coordinates...",
      "Generating Private Inputs...",
      "Computing Witness...",
      "Generating SNARK Proof..."
    ];
    
    let currentStage = 0;
    setZkpStage(stages[0]);

    const interval = setInterval(() => {
      setZkpProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          startUpload();
          return 100;
        }
        
        // Change stage text based on progress
        if (prev > 20 && prev < 40) setZkpStage(stages[1]);
        if (prev > 40 && prev < 60) setZkpStage(stages[2]);
        if (prev > 60 && prev < 80) setZkpStage(stages[3]);
        if (prev > 80) setZkpStage(stages[4]);
        
        return prev + 2;
      });
    }, 80);
  };

  const startUpload = () => {
    setStep(4);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  return (
    <div className="bg-obsidian border border-slate-700 rounded-xl p-6 shadow-2xl max-w-2xl mx-auto relative overflow-hidden">
      {/* Background Matrix Effect Placeholder */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <h2 className="text-2xl font-mono text-white mb-6 flex items-center gap-3">
        <Upload className="w-6 h-6 text-cyber-blue" />
        Secure Artifact Upload
      </h2>

      {/* Progress Stepper */}
      <div className="flex justify-between mb-8 text-xs font-mono text-slate-500">
        <div className={`flex items-center gap-2 ${step >= 1 ? 'text-cyber-blue' : ''}`}>
          <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-cyber-blue' : 'bg-slate-700'}`} />
          METADATA
        </div>
        <div className={`flex items-center gap-2 ${step >= 2 ? 'text-cyber-blue' : ''}`}>
          <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-cyber-blue' : 'bg-slate-700'}`} />
          ANALYSIS
        </div>
        <div className={`flex items-center gap-2 ${step >= 3 ? 'text-cyber-blue' : ''}`}>
          <div className={`w-3 h-3 rounded-full ${step >= 3 ? 'bg-cyber-blue' : 'bg-slate-700'}`} />
          ZK-PROOF
        </div>
        <div className={`flex items-center gap-2 ${step >= 4 ? 'text-cyber-blue' : ''}`}>
          <div className={`w-3 h-3 rounded-full ${step >= 4 ? 'bg-cyber-blue' : 'bg-slate-700'}`} />
          PERMAWEB
        </div>
      </div>

      <div className="min-h-[300px]">
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 flex flex-col items-center justify-center bg-slate-900/50 hover:border-cyber-blue transition-colors cursor-pointer group">
              <Upload className="w-12 h-12 text-slate-600 group-hover:text-cyber-blue mb-4 transition-colors" />
              <p className="text-slate-400 font-mono text-sm">Drag & Drop Lidar point cloud (.las, .e57)</p>
              <button className="mt-4 px-4 py-2 bg-slate-800 text-white rounded hover:bg-slate-700 text-sm font-mono">
                Select File
              </button>
            </div>
            
            <div>
              <label className="block text-slate-400 text-sm font-mono mb-2">Description / Context</label>
              <textarea 
                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-slate-300 focus:border-cyber-blue outline-none transition-colors h-32"
                placeholder="Describe the site, its location, and current threats..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button 
              onClick={handleAnalyze}
              disabled={!description || isAnalyzing}
              className="w-full py-3 bg-cyber-blue text-obsidian font-bold rounded flex items-center justify-center gap-2 hover:bg-cyan-400 transition-colors disabled:opacity-50"
            >
              {isAnalyzing ? <Loader2 className="animate-spin" /> : <FileText />}
              {isAnalyzing ? "Gemini Analyzing..." : "Analyze Metadata"}
            </button>
          </div>
        )}

        {step === 2 && analysis && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900 p-4 rounded border-l-4 border-amber-500">
              <h3 className="text-amber-500 font-bold font-mono text-sm mb-2">THREAT ASSESSMENT</h3>
              <p className="text-slate-300">{analysis.threatAssessment}</p>
            </div>
            
            <div>
              <h4 className="text-slate-400 font-mono text-xs mb-2">GENERATED TAGS</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.tags.map((tag: string, i: number) => (
                  <span key={i} className="px-2 py-1 bg-slate-800 text-cyber-blue text-xs rounded border border-slate-700">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
               <h4 className="text-slate-400 font-mono text-xs mb-2">PREVIEW</h4>
               <div className="h-32 bg-black rounded border border-slate-800 overflow-hidden relative">
                 <div className="absolute top-2 right-2 text-[10px] text-green-500 font-mono">
                   WebGPU: Active
                 </div>
                 <PointCloudCanvas density="low" />
               </div>
            </div>

            <button 
              onClick={startZKP}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors"
            >
              <ShieldCheck />
              Generate Zero-Knowledge Proof
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center justify-center h-full space-y-6 animate-fadeIn py-10">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="60" stroke="#1e293b" strokeWidth="8" fill="none" />
                <circle 
                  cx="64" cy="64" r="60" 
                  stroke="#00f0ff" strokeWidth="8" 
                  fill="none" 
                  strokeDasharray={377}
                  strokeDashoffset={377 - (377 * zkpProgress) / 100}
                  className="transition-all duration-300 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Lock className="w-10 h-10 text-cyber-blue animate-pulse" />
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-cyber-blue font-mono font-bold text-lg mb-2">{zkpProgress}%</h3>
              <p className="text-slate-400 font-mono text-sm animate-pulse">{zkpStage}</p>
            </div>

            <div className="text-xs text-slate-500 font-mono max-w-xs text-center border-t border-slate-800 pt-4">
              Proving location without revealing coordinates to the browser...
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center justify-center h-full space-y-6 animate-fadeIn py-10">
             <div className="relative w-full max-w-md h-4 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                  style={{ width: `${uploadProgress}%` }}
                />
             </div>
             <div className="text-center">
               <h3 className="text-white font-bold mb-2 flex items-center gap-2 justify-center">
                 <Database className="w-5 h-5 text-emerald-500" />
                 Bundling to Arweave
               </h3>
               <p className="text-slate-400 text-sm font-mono">
                 Transaction ID: <span className="text-slate-600">0x...{Math.random().toString(16).substr(2, 8)}</span>
               </p>
             </div>
             
             {uploadProgress === 100 && (
               <div className="flex flex-col items-center text-emerald-500 mt-4">
                 <CheckCircle className="w-12 h-12 mb-2" />
                 <span className="font-bold">IMMUTABLE ARCHIVE CREATED</span>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadWizard;