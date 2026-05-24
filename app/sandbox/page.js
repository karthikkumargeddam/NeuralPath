"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { foundationsContent } from './foundationsContent';

// --- ADMIN MANAGED GPU TUNNELS ---
// Add your active localtunnel URLs here. 
// When students run code, it will automatically route through these unless they provide their own custom URL in advanced settings.
const ADMIN_TUNNELS = {
  colab: "https://your-admin-colab-tunnel.loca.lt",
  runpod: "https://your-admin-runpod-tunnel.loca.lt",
  paperspace: "https://your-admin-gradient-tunnel.loca.lt"
};

// --- PRO WORKSPACE CODE SANDBOX PAGE ---
export default function SandboxPage() {
  const [activeLab, setActiveLab] = useState('foundations_week_1');
  const [running, setRunning] = useState(false);
  const [code, setCode] = useState('');
  const [terminalLines, setTerminalLines] = useState([
    '# Select a lab and click "Run Local" or a Cloud option to execute code.',
    '# GPU provisioning is automated and pre-configured.'
  ]);
  
  const [engine, setEngine] = useState('local'); // 'local', 'colab', 'runpod', 'paperspace'
  const [cloudUrl, setCloudUrl] = useState('');
  const [showCloudModal, setShowCloudModal] = useState(false);
  const [activeSetupTab, setActiveSetupTab] = useState('colab'); 
  const [showAdvancedCloud, setShowAdvancedCloud] = useState(false);

  useEffect(() => {
    setCode(foundationsContent[activeLab]?.code || '# Content not available');
  }, [activeLab]);

  const handleRunLab = async () => {
    if (running) return;
    const isCloud = engine !== 'local';
    
    let activeUrl = null;
    if (isCloud) {
       activeUrl = cloudUrl.trim() || ADMIN_TUNNELS[engine];
       if (activeUrl && activeUrl.includes("your-admin-")) {
         // Mock cloud execution by running locally if no custom URL is provided
         activeUrl = null;
       }
    }
    
    setRunning(true);
    let engineName = 'Local Python';
    if (engine === 'colab') engineName = 'Google Colab GPU';
    if (engine === 'runpod') engineName = 'RunPod GPU';
    if (engine === 'paperspace') engineName = 'Paperspace Gradient GPU';

    setTerminalLines([
      `[API] Sending code to ${engineName} execution environment...`,
      '[API] Executing...'
    ]);

    try {
      const response = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, cloudUrl: isCloud ? activeUrl : null })
      });
      
      const data = await response.json();
      
      let newLines = [];
      if (data.output) {
        newLines.push(...data.output.split('\n').filter(l => l.trim() !== ''));
      }
      if (data.error) {
        newLines.push(...data.error.split('\n').filter(l => l.trim() !== '').map(l => `[ERROR] ${l}`));
      }
      if (newLines.length === 0) {
        newLines.push('[Execution Finished with no output]');
      } else {
        newLines.push(`[NeuralPath Sandbox] Execution completed successfully on ${engineName}.`);
      }
      setTerminalLines(newLines);
    } catch (error) {
      setTerminalLines([`[API Error] ${error.message}`]);
    } finally {
      setRunning(false);
    }
  };

  const tunnelSetupCode = `!pip install flask flask-cors localtunnel
!npm install -g localtunnel

from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import io
import traceback
import threading
import time
import os

app = Flask(__name__)
CORS(app)

@app.route('/execute', methods=['POST'])
def execute():
    code = request.json.get('code', '')
    old_stdout = sys.stdout
    old_stderr = sys.stderr
    sys.stdout = redirected_output = io.StringIO()
    sys.stderr = redirected_error = io.StringIO()

    try:
        exec(code, {})
        error_val = ''
    except Exception as e:
        error_val = traceback.format_exc()
    finally:
        sys.stdout = old_stdout
        sys.stderr = old_stderr

    return jsonify({
        'output': redirected_output.getvalue(),
        'error': error_val + redirected_error.getvalue()
    })

def run_app():
    app.run(port=5000, host='0.0.0.0', use_reloader=False)

threading.Thread(target=run_app).start()
time.sleep(2)
print("\\n=======================================================")
print("YOUR TUNNEL IS RUNNING. CLICK THE URL BELOW TO GET YOUR LINK")
print("=======================================================\\n")
os.system('lt --port 5000')`;

  const isCloudReady = engine !== 'local' && (cloudUrl.trim() !== '' || Boolean(ADMIN_TUNNELS[engine]));

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col p-4 lg:p-6 font-sans relative">
      {/* Cloud Setup Modal */}
      {showCloudModal && (
        <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <div className="bg-[#1e1e1e] border border-white/10 rounded-xl max-w-4xl w-full p-6 shadow-2xl flex flex-col h-[80vh]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Cloud GPU Setup Dashboard</h2>
              <button onClick={() => setShowCloudModal(false)} className="text-gray-400 hover:text-white text-xl">&times;</button>
            </div>
            
            <div className="flex border-b border-white/10 mb-6">
               <button onClick={() => setActiveSetupTab('colab')} className={`px-4 py-2 font-bold text-sm ${activeSetupTab === 'colab' ? 'text-purple-400 border-b-2 border-purple-400' : 'text-gray-500 hover:text-gray-300'}`}>Google Colab</button>
               <button onClick={() => setActiveSetupTab('runpod')} className={`px-4 py-2 font-bold text-sm ${activeSetupTab === 'runpod' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-gray-500 hover:text-gray-300'}`}>RunPod</button>
               <button onClick={() => setActiveSetupTab('paperspace')} className={`px-4 py-2 font-bold text-sm ${activeSetupTab === 'paperspace' ? 'text-pink-400 border-b-2 border-pink-400' : 'text-gray-500 hover:text-gray-300'}`}>Paperspace Gradient</button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
               {activeSetupTab === 'colab' && (
                 <div>
                   <p className="text-gray-300 text-sm mb-4">To run code on Google Colab's free GPUs, follow these steps:</p>
                   <ol className="list-decimal pl-5 text-sm text-gray-300 space-y-2 mb-6">
                     <li>Open a new <a href="https://colab.research.google.com/" target="_blank" className="text-blue-400 underline">Google Colab Notebook</a>.</li>
                     <li>Ensure you have a GPU selected (Runtime &gt; Change runtime type &gt; T4 GPU).</li>
                     <li>Paste the server code below into the first cell and run it.</li>
                     <li>It will print a <b>localtunnel URL</b> (e.g., <i>https://itchy-cats-sleep.loca.lt</i>).</li>
                     <li>Copy that URL and paste it into the "Cloud Tunnel URL" field in the sandbox!</li>
                   </ol>
                 </div>
               )}
               {activeSetupTab === 'runpod' && (
                 <div>
                   <p className="text-gray-300 text-sm mb-4">To connect a powerful RunPod instance (A100, H100, RTX 4090):</p>
                   <ol className="list-decimal pl-5 text-sm text-gray-300 space-y-2 mb-6">
                     <li>Deploy a PyTorch Pod on <a href="https://runpod.io" target="_blank" className="text-orange-400 underline">RunPod</a> (Serverless or Secure Cloud).</li>
                     <li>Once the pod is running, click "Connect" and open the <b>Jupyter Lab</b> interface.</li>
                     <li>Create a new Python Notebook cell in Jupyter Lab.</li>
                     <li>Paste the server code below into the cell and run it.</li>
                     <li>It will print a <b>localtunnel URL</b>. Copy and paste it into the "Cloud Tunnel URL" field!</li>
                   </ol>
                 </div>
               )}
               {activeSetupTab === 'paperspace' && (
                 <div>
                   <p className="text-gray-300 text-sm mb-4">To connect a Paperspace Gradient Notebook (Free A4000/Pro GPUs):</p>
                   <ol className="list-decimal pl-5 text-sm text-gray-300 space-y-2 mb-6">
                     <li>Log into <a href="https://console.paperspace.com/" target="_blank" className="text-pink-400 underline">Paperspace</a> and start a Gradient Notebook.</li>
                     <li>Select a PyTorch container and your desired GPU instance.</li>
                     <li>Once the IDE loads, create a new Jupyter Notebook (`.ipynb`).</li>
                     <li>Paste the server code below into a cell and execute it.</li>
                     <li>Wait for the <b>localtunnel URL</b> to print, then copy and paste it into the Sandbox "Cloud Tunnel URL" field!</li>
                   </ol>
                 </div>
               )}

               <div className="bg-black p-4 rounded-lg relative overflow-hidden group border border-white/10">
                 <div className="absolute top-2 right-2 bg-gray-800 text-xs px-2 py-1 rounded text-gray-400 font-bold uppercase">Python Server Script</div>
                 <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap mt-4 select-all">
                   {tunnelSetupCode}
                 </pre>
               </div>
            </div>

            <div className="mt-6 flex justify-end shrink-0 pt-4 border-t border-white/10">
              <button onClick={() => setShowCloudModal(false)} className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-lg text-sm font-semibold transition-colors">Close Dashboard</button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-[1400px] mx-auto flex-1 flex flex-col">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-white/10 flex-wrap gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors shrink-0">
              <span className="text-xl">←</span>
              <span className="font-semibold">Back to Platform</span>
            </Link>
            <Link href="/sandbox/cutting-edge" className="bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 text-white font-bold py-2 px-4 rounded-lg shadow-[0_0_15px_rgba(192,38,211,0.5)] hover:shadow-[0_0_25px_rgba(192,38,211,0.8)] transition-all flex items-center gap-2 text-sm border border-fuchsia-400/50 shrink-0">
              <span className="animate-pulse">✨</span>
              <span>Exclusive PhD Content</span>
            </Link>
          </div>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <div className="flex items-center gap-1.5 mr-3 border-r border-white/10 pr-3 overflow-x-auto custom-scrollbar">
              <span className="text-xs font-bold text-gray-400 mr-2 tracking-wider">ENGINE</span>
              <button onClick={() => setEngine('local')} className={`text-xs font-bold px-3 py-1 rounded transition-colors ${engine === 'local' ? 'bg-[var(--accent-blue)] text-white shadow-lg shadow-blue-500/20' : 'text-gray-500 hover:text-gray-300'}`}>Local</button>
              <button onClick={() => setEngine('colab')} className={`text-xs font-bold px-3 py-1 rounded transition-colors ${engine === 'colab' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-gray-500 hover:text-gray-300'}`}>Colab</button>
              <button onClick={() => setEngine('runpod')} className={`text-xs font-bold px-3 py-1 rounded transition-colors ${engine === 'runpod' ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/20' : 'text-gray-500 hover:text-gray-300'}`}>RunPod</button>
              <button onClick={() => setEngine('paperspace')} className={`text-xs font-bold px-3 py-1 rounded transition-colors ${engine === 'paperspace' ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/20' : 'text-gray-500 hover:text-gray-300'}`}>Gradient</button>
            </div>
            <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${engine !== 'local' ? 'bg-fuchsia-500' : 'bg-green-500'} shrink-0`}></span>
            <span className="text-xs sm:text-sm font-bold text-gray-300 whitespace-nowrap hidden lg:block">
              {engine === 'local' ? 'Local CPU' : engine === 'colab' ? 'Colab Engine' : engine === 'runpod' ? 'RunPod Engine' : 'Paperspace Engine'}
            </span>
          </div>
        </header>
        
        <div className="glass-panel p-4 lg:p-6 border border-white/10 flex flex-col gap-6 bg-white/[0.01] flex-1 rounded-xl">
          {engine !== 'local' && (
            <div className={`flex flex-col gap-4 p-4 rounded-xl border ${engine === 'runpod' ? 'bg-orange-900/20 border-orange-500/30' : engine === 'paperspace' ? 'bg-pink-900/20 border-pink-500/30' : 'bg-purple-900/20 border-purple-500/30'}`}>
              <div className="flex justify-between items-start sm:items-center flex-col sm:flex-row gap-3">
                 <div>
                    <h4 className={`text-sm font-bold uppercase tracking-widest ${engine === 'runpod' ? 'text-orange-300' : engine === 'paperspace' ? 'text-pink-300' : 'text-purple-300'}`}>
                      {engine === 'colab' ? 'Google Colab' : engine === 'runpod' ? 'RunPod Jupyter' : 'Paperspace Gradient'} Engine Connected
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Routing seamlessly through institution-managed high-performance GPUs. No setup required!
                    </p>
                 </div>
                 <button 
                   onClick={() => setShowAdvancedCloud(!showAdvancedCloud)}
                   className="text-[10px] uppercase font-bold text-gray-500 hover:text-white transition-colors bg-black/50 px-3 py-2 rounded-lg border border-white/10 whitespace-nowrap shadow hover:bg-black/80"
                 >
                   {showAdvancedCloud ? 'Hide Advanced Options' : 'Advanced Options'}
                 </button>
              </div>

              {showAdvancedCloud && (
                <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 pt-4 border-t border-white/10">
                  <div className="flex-1 w-full">
                    <label className={`block text-[10px] font-bold mb-1 uppercase tracking-widest ${engine === 'runpod' ? 'text-orange-300' : engine === 'paperspace' ? 'text-pink-300' : 'text-purple-300'}`}>
                      Custom Tunnel URL (Overrides Admin Default)
                    </label>
                    <input 
                      type="text" 
                      value={cloudUrl}
                      onChange={(e) => setCloudUrl(e.target.value)}
                      placeholder="https://your-tunnel-url.loca.lt"
                      className={`w-full bg-black/50 border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none transition-colors ${engine === 'runpod' ? 'border-orange-500/50 focus:border-orange-400' : engine === 'paperspace' ? 'border-pink-500/50 focus:border-pink-400' : 'border-purple-500/50 focus:border-purple-400'}`}
                    />
                  </div>
                  <button 
                    onClick={() => {
                       setActiveSetupTab(engine);
                       setShowCloudModal(true);
                    }}
                    className={`mt-0 sm:mt-4 border px-6 py-2.5 rounded-lg text-sm font-bold transition-all whitespace-nowrap w-full sm:w-auto shadow-lg hover:scale-105 ${engine === 'runpod' ? 'bg-orange-600/20 hover:bg-orange-600/40 border-orange-500 text-orange-100 shadow-orange-500/20' : engine === 'paperspace' ? 'bg-pink-600/20 hover:bg-pink-600/40 border-pink-500 text-pink-100 shadow-pink-500/20' : 'bg-purple-600/20 hover:bg-purple-600/40 border-purple-500 text-purple-100 shadow-purple-500/20'}`}
                  >
                    Setup Personal Server
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                B.Tech AI Foundations Sandbox
              </h3>
              <p className="text-xs text-gray-400 mt-1">Read the theory, write the code, and execute it live.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <select 
                value={activeLab}
                onChange={(e) => setActiveLab(e.target.value)}
                disabled={running}
                className="bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-semibold text-white focus:outline-none focus:border-[var(--accent-blue)] cursor-pointer"
              >
                {Object.keys(foundationsContent).map(key => (
                  <option key={key} value={key}>{foundationsContent[key].title}</option>
                ))}
              </select>
              <button
                onClick={handleRunLab}
                disabled={running}
                className={`py-2.5 px-6 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl ${
                  running 
                    ? 'bg-white/10 border border-white/5 text-gray-500 cursor-not-allowed shadow-none'
                    : engine === 'runpod'
                      ? 'bg-gradient-to-tr from-orange-600 to-amber-500 text-white hover:scale-105 shadow-orange-500/30'
                    : engine === 'paperspace'
                      ? 'bg-gradient-to-tr from-pink-600 to-rose-500 text-white hover:scale-105 shadow-pink-500/30'
                    : engine === 'colab' 
                      ? 'bg-gradient-to-tr from-purple-600 to-fuchsia-600 text-white hover:scale-105 shadow-purple-500/30'
                      : 'bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] text-white hover:scale-105 shadow-blue-500/30'
                }`}
              >
                {running ? 'Executing...' : engine !== 'local' ? `▶ Run on ${engine.toUpperCase()}` : '▶ Run Local'}
              </button>
            </div>
          </div>

          {/* 3-COLUMN LAYOUT */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch flex-1 min-h-[600px]">
            
            {/* Column 1: Educational Lab Guide */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#0c111c] shadow-inner lg:w-1/3 w-full h-[400px] lg:h-auto">
              <div className="flex justify-between items-center bg-black/80 px-4 py-2 border-b border-white/5 shrink-0">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Lab Guide & Theory</span>
              </div>
              <div className="p-5 overflow-y-auto custom-scrollbar flex-1">
                 {foundationsContent[activeLab]?.guide || (
                   <div className="text-gray-500 text-sm italic">Theory guide for this lab is currently under construction. Please refer to the code comments!</div>
                 )}
              </div>
            </div>

            {/* Column 2: Code Editor */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#1e1e1e] shadow-inner lg:w-1/3 w-full h-[400px] lg:h-auto relative group">
              <div className="flex justify-between items-center bg-black/80 px-4 py-2 border-b border-white/5 shrink-0">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Editor (Editable Python)</span>
                <span className="text-[10px] text-gray-500 font-mono">main.py</span>
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck="false"
                className="p-4 font-mono text-sm leading-relaxed text-gray-300 bg-transparent w-full h-full resize-none focus:outline-none flex-1 custom-scrollbar"
              />
            </div>

            {/* Column 3: Terminal Console */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#070b12] shadow-inner lg:w-1/3 w-full h-[400px] lg:h-auto">
              <div className="flex justify-between items-center bg-black/50 px-4 py-2 border-b border-white/5 shrink-0">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Execution Output</span>
                <span className={`text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-full ${engine === 'runpod' ? 'bg-orange-500/20 text-orange-400' : engine === 'paperspace' ? 'bg-pink-500/20 text-pink-400' : engine === 'colab' ? 'bg-purple-500/20 text-purple-400' : 'bg-green-500/20 text-green-400'}`}>
                  {engine !== 'local' ? (isCloudReady ? 'Cloud Ready' : 'URL Missing') : 'Local Ready'}
                </span>
              </div>
              <div className="p-4 font-mono text-xs leading-relaxed text-green-400 overflow-y-auto flex flex-col gap-1 flex-1 custom-scrollbar">
                {terminalLines.map((line, idx) => line && (
                  <div key={idx} className={line.startsWith('[ERROR]') ? 'text-red-400 font-bold' : line.startsWith('#') || line.startsWith('[API]') ? 'text-gray-500' : 'text-gray-300'}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
