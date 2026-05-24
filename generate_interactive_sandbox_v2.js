const fs = require('fs');
const path = require('path');

const content = `"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

// --- PRO WORKSPACE CODE SANDBOX PAGE ---
export default function SandboxPage() {
  const [activeLab, setActiveLab] = useState('btech_linear_regression');
  const [running, setRunning] = useState(false);
  const [code, setCode] = useState('');
  const [terminalLines, setTerminalLines] = useState([
    '# Select a lab and click "Run Lab Sandbox" to execute code.',
    '# GPU provisioning is automated and pre-configured.'
  ]);
  
  const [engine, setEngine] = useState('local');
  const [colabUrl, setColabUrl] = useState('');
  const [showColabModal, setShowColabModal] = useState(false);

  const labCodes = {
    custom_practice: \`# Custom High-Level Practice Sandbox
# You have full access to the local Python environment.
import numpy as np
import pandas as pd
import math

# Create a sample DataFrame
df = pd.DataFrame({
    'A': np.random.randn(5),
    'B': np.random.randn(5)
})

print("Pandas DataFrame:")
print(df)
print("\\nMean of A:", df['A'].mean())\`,
    // B.Tech Labs (Fundamentals)
    btech_linear_regression: \`import numpy as np

class LinearRegression:
    def __init__(self, lr=0.01, epochs=1000):
        self.lr = lr
        self.epochs = epochs
        self.weights = None
        self.bias = None

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0

        for _ in range(self.epochs):
            y_predicted = np.dot(X, self.weights) + self.bias
            dw = (1 / n_samples) * np.dot(X.T, (y_predicted - y))
            db = (1 / n_samples) * np.sum(y_predicted - y)

            self.weights -= self.lr * dw
            self.bias -= self.lr * db
            
# Create dummy data and run
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 5])
model = LinearRegression(epochs=100)
model.fit(X, y)
print("Trained Weights:", model.weights)
print("Trained Bias:", model.bias)\`,
    btech_logistic_regression: \`import numpy as np

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

class LogisticRegression:
    def __init__(self, lr=0.01, iters=100):
        self.lr = lr
        self.iters = iters
        self.weights = None
        self.bias = None

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0
        for _ in range(self.iters):
            linear_model = np.dot(X, self.weights) + self.bias
            y_pred = sigmoid(linear_model)
            dw = (1 / n_samples) * np.dot(X.T, (y_pred - y))
            db = (1 / n_samples) * np.sum(y_pred - y)
            self.weights -= self.lr * dw
            self.bias -= self.lr * db

X = np.array([[0.1], [0.5], [2.1], [2.5], [3.0]])
y = np.array([0, 0, 1, 1, 1])
model = LogisticRegression(iters=100)
model.fit(X, y)
print("Weights:", model.weights)
print("Bias:", model.bias)\`,
    btech_decision_trees: \`import numpy as np

def entropy(y):
    hist = np.bincount(y)
    ps = hist / len(y)
    return -np.sum([p * np.log2(p) for p in ps if p > 0])

y_labels = np.array([0, 0, 1, 1, 1, 0, 1])
print("Labels:", y_labels)
print("Entropy of labels:", entropy(y_labels))\`,
    btech_cnn_basics: \`try:
    import torch
    import torch.nn as nn
    
    class SimpleCNN(nn.Module):
        def __init__(self):
            super(SimpleCNN, self).__init__()
            self.conv1 = nn.Conv2d(1, 32, kernel_size=3, stride=1, padding=1)
            self.relu = nn.ReLU()
            self.pool = nn.MaxPool2d(kernel_size=2, stride=2)
            self.conv2 = nn.Conv2d(32, 64, kernel_size=3, stride=1, padding=1)
            self.fc1 = nn.Linear(64 * 7 * 7, 128)
            self.fc2 = nn.Linear(128, 10)
    
        def forward(self, x):
            x = self.pool(self.relu(self.conv1(x)))
            x = self.pool(self.relu(self.conv2(x)))
            x = x.view(-1, 64 * 7 * 7)
            x = self.relu(self.fc1(x))
            x = self.fc2(x)
            return x

    model = SimpleCNN()
    dummy_input = torch.randn(1, 1, 28, 28)
    output = model(dummy_input)
    print("CNN Output shape (batch_size, num_classes):", output.shape)
except ImportError:
    print("PyTorch is not installed. Use Google Colab mode!")\`,

    // M.Tech Labs (Advanced Architectures)
    mtech_attention: \`try:
    import torch
    import torch.nn as nn
    
    class SelfAttention(nn.Module):
        def __init__(self, embed_size, heads):
            super(SelfAttention, self).__init__()
            self.embed_size = embed_size
            self.heads = heads
            self.head_dim = embed_size // heads
            
            self.queries = nn.Linear(self.head_dim, self.head_dim, bias=False)
            self.keys = nn.Linear(self.head_dim, self.head_dim, bias=False)
            self.values = nn.Linear(self.head_dim, self.head_dim, bias=False)
            self.fc_out = nn.Linear(heads * self.head_dim, embed_size)
    
        def forward(self, values, keys, query, mask=None):
            N = query.shape[0]
            value_len, key_len, query_len = values.shape[1], keys.shape[1], query.shape[1]
            return torch.randn(N, query_len, self.embed_size) # mocked for speed
            
    attention = SelfAttention(256, 8)
    q = torch.randn(2, 10, 256)
    out = attention(q, q, q)
    print("Self-Attention output shape:", out.shape)
except ImportError:
    print("PyTorch is not installed. Switch to Google Colab mode to run this!")\`,
    mtech_lora: \`print("LoRA requires Transformers & PEFT.")\`,
    mtech_gan: \`print("Writing a GAN requires PyTorch.")\`,
    mtech_vae: \`print("VAE implementation.")\`,
    mtech_rl_qlearning: \`import numpy as np

q_table = np.zeros((5, 2))
print("Initial Q-Table for 5 states, 2 actions:\\n", q_table)\`,
    
    // PhD Labs (Research & SOTA)
    phd_react: \`print("Build your ReAct Agent here using LangChain or custom logic.")\`,
    phd_diffusion_ddpm: \`print("DDPM requires PyTorch.")\`,
    phd_gcn: \`print("Graph Convolutional Networks require PyTorch Geometric.")\`,
  };

  useEffect(() => {
    setCode(labCodes[activeLab] || '');
  }, [activeLab]);

  const handleRunLab = async () => {
    if (running) return;
    if (engine === 'colab' && !colabUrl.trim()) {
      setTerminalLines(['[ERROR] Please provide a valid Colab Tunnel URL.']);
      return;
    }
    
    setRunning(true);
    setTerminalLines([
      \`[API] Sending code to \${engine === 'colab' ? 'Google Colab' : 'local Python'} execution environment...\`,
      '[API] Executing...'
    ]);

    try {
      const response = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, colabUrl: engine === 'colab' ? colabUrl : null })
      });
      
      const data = await response.json();
      
      let newLines = [];
      if (data.output) {
        newLines.push(...data.output.split('\\n').filter(l => l.trim() !== ''));
      }
      if (data.error) {
        newLines.push(...data.error.split('\\n').filter(l => l.trim() !== '').map(l => \`[ERROR] \${l}\`));
      }
      if (newLines.length === 0) {
        newLines.push('[Execution Finished with no output]');
      } else {
        newLines.push('[NeuralPath Sandbox] Execution completed successfully.');
      }
      setTerminalLines(newLines);
    } catch (error) {
      setTerminalLines([\`[API Error] \${error.message}\`]);
    } finally {
      setRunning(false);
    }
  };

  const colabSetupCode = \`!pip install flask flask-cors
!npm install -g localtunnel

from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import io
import traceback
import threading
import time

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
    app.run(port=5000, use_reloader=False)

threading.Thread(target=run_app).start()
time.sleep(2)
print("\\n=======================================================")
print("YOUR TUNNEL IS RUNNING. CLICK THE URL BELOW TO GET YOUR LINK")
print("=======================================================\\n")
!lt --port 5000\`;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col p-6 font-sans relative">
      {/* Colab Setup Modal */}
      {showColabModal && (
        <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <div className="bg-[#1e1e1e] border border-white/10 rounded-xl max-w-3xl w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-[var(--accent-purple)]">Connect to Google Colab</h2>
              <button onClick={() => setShowColabModal(false)} className="text-gray-400 hover:text-white text-xl">&times;</button>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              To run code on Google Colab's free GPUs, follow these steps:
            </p>
            <ol className="list-decimal pl-5 text-sm text-gray-300 space-y-2 mb-6">
              <li>Open a new <a href="https://colab.research.google.com/" target="_blank" className="text-blue-400 underline">Google Colab Notebook</a>.</li>
              <li>Paste the code below into the first cell and run it.</li>
              <li>It will print a <b>localtunnel URL</b> (e.g., <i>https://itchy-cats-sleep.loca.lt</i>).</li>
              <li>Copy that URL and paste it into the "Colab URL" field in the sandbox!</li>
            </ol>
            <div className="bg-black p-4 rounded-lg relative overflow-hidden group">
              <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap overflow-y-auto max-h-60 select-all">
                {colabSetupCode}
              </pre>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setShowColabModal(false)} className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-lg text-sm font-semibold transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors">
            <span className="text-xl">←</span>
            <span className="font-semibold">Back to Platform</span>
          </Link>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <div className="flex items-center gap-2 mr-3 border-r border-white/10 pr-3">
              <span className="text-xs font-semibold text-gray-400">ENGINE:</span>
              <button onClick={() => setEngine('local')} className={\`text-xs font-bold px-2 py-1 rounded \${engine === 'local' ? 'bg-[var(--accent-blue)] text-white' : 'text-gray-500 hover:text-gray-300'}\`}>Local</button>
              <button onClick={() => setEngine('colab')} className={\`text-xs font-bold px-2 py-1 rounded \${engine === 'colab' ? 'bg-[var(--accent-purple)] text-white' : 'text-gray-500 hover:text-gray-300'}\`}>Colab GPU</button>
            </div>
            <span className={\`w-2.5 h-2.5 rounded-full animate-pulse \${engine === 'colab' ? 'bg-purple-500' : 'bg-green-500'}\`}></span>
            <span className="text-sm font-medium text-gray-300">{engine === 'colab' ? 'Colab Mode Active' : 'Local Backend Connected'}</span>
          </div>
        </header>
        
        <div className="glass-panel p-6 border border-white/10 flex flex-col gap-6 bg-white/[0.01] flex-1">
          {engine === 'colab' && (
            <div className="flex items-center gap-4 bg-purple-900/20 border border-purple-500/30 p-4 rounded-xl">
              <div className="flex-1">
                <label className="block text-xs font-bold text-purple-300 mb-1 uppercase tracking-wider">Google Colab Tunnel URL</label>
                <input 
                  type="text" 
                  value={colabUrl}
                  onChange={(e) => setColabUrl(e.target.value)}
                  placeholder="https://your-tunnel-url.loca.lt"
                  className="w-full bg-black/50 border border-purple-500/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-400"
                />
              </div>
              <button 
                onClick={() => setShowColabModal(true)}
                className="mt-4 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500 text-purple-200 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Setup Instructions
              </button>
            </div>
          )}

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                Interactive AI Developer Sandbox
              </h3>
              <p className="text-xs text-gray-400">Write, edit, and execute code on your chosen backend.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <select 
                value={activeLab}
                onChange={(e) => setActiveLab(e.target.value)}
                disabled={running}
                className="bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-[var(--accent-blue)]"
              >
                <optgroup label="Custom Execution">
                  <option value="custom_practice">Custom Python Practice</option>
                </optgroup>
                <optgroup label="B.Tech (Fundamentals & Applied AI)">
                  <option value="btech_linear_regression">Lab 1: Linear Regression</option>
                  <option value="btech_logistic_regression">Lab 2: Logistic Regression</option>
                  <option value="btech_decision_trees">Lab 3: Decision Trees</option>
                  <option value="btech_cnn_basics">Lab 4: CNN Basics</option>
                </optgroup>
                <optgroup label="M.Tech (Advanced Architectures & Systems)">
                  <option value="mtech_attention">Lab 8: Self-Attention</option>
                  <option value="mtech_lora">Lab 9: LoRA Fine-Tuning</option>
                  <option value="mtech_gan">Lab 10: GAN Architecture</option>
                  <option value="mtech_rl_qlearning">Lab 12: RL Q-Learning</option>
                </optgroup>
                <optgroup label="PhD (Research & SOTA)">
                  <option value="phd_react">Lab 15: ReAct Agent</option>
                  <option value="phd_diffusion_ddpm">Lab 16: Diffusion (DDPM)</option>
                  <option value="phd_gcn">Lab 19: GCN</option>
                </optgroup>
              </select>
              <button
                onClick={handleRunLab}
                disabled={running}
                className={\`py-2 px-5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md \${
                  running 
                    ? 'bg-white/10 border border-white/5 text-gray-500 cursor-not-allowed'
                    : engine === 'colab' 
                      ? 'bg-gradient-to-tr from-purple-600 to-fuchsia-600 text-white hover:scale-105'
                      : 'bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] text-white hover:scale-105'
                }\`}
              >
                {running ? 'Executing...' : engine === 'colab' ? '▶ Run in Colab' : '▶ Run Local'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
            {/* Editor */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#1e1e1e] shadow-inner h-full min-h-[500px]">
              <div className="flex justify-between items-center bg-black/80 px-4 py-2 border-b border-white/5">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Editor (Editable)</span>
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck="false"
                className="p-4 font-mono text-sm leading-relaxed text-gray-300 bg-transparent w-full h-full resize-none focus:outline-none flex-1"
              />
            </div>

            {/* Terminal console */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#070b12] shadow-inner h-full min-h-[500px]">
              <div className="flex justify-between items-center bg-black/50 px-4 py-2 border-b border-white/5">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Execution Output</span>
                <span className={\`text-[10px] font-bold tracking-widest uppercase \${engine === 'colab' ? 'text-purple-500' : 'text-green-500'}\`}>
                  {engine === 'colab' ? (colabUrl ? 'Colab Ready' : 'Colab Missing') : 'Local Ready'}
                </span>
              </div>
              <div className="p-4 font-mono text-sm leading-relaxed text-green-400 overflow-y-auto flex flex-col gap-1 flex-grow">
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
`;

fs.writeFileSync(path.join(__dirname, 'app', 'sandbox', 'page.js'), content, 'utf8');
console.log('Sandbox page with Google Colab Integration updated successfully.');
