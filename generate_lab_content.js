const fs = require('fs');
const path = require('path');

const labContentCode = `import React from 'react';

export const labContent = {
  custom_practice: {
    title: "Custom Python Practice",
    category: "Custom Execution",
    code: \`# Custom High-Level Practice Sandbox
# You have full access to the local Python environment.
import numpy as np
import pandas as pd

# Create a sample DataFrame
df = pd.DataFrame({
    'A': np.random.randn(5),
    'B': np.random.randn(5)
})

print("Pandas DataFrame:")
print(df)
print("\\nMean of A:", df['A'].mean())
\`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Python Sandbox</h4>
        <p>Welcome to the open sandbox! This space allows you to write and execute any Python code using your connected backend.</p>
        <div className="bg-black/30 p-4 rounded-lg border border-white/5">
          <h5 className="font-semibold text-blue-400 mb-2">Capabilities:</h5>
          <ul className="list-disc pl-5 space-y-1">
            <li>Data Manipulation: <code className="text-xs bg-white/10 px-1 rounded">pandas</code>, <code className="text-xs bg-white/10 px-1 rounded">numpy</code></li>
            <li>Machine Learning: <code className="text-xs bg-white/10 px-1 rounded">sklearn</code>, <code className="text-xs bg-white/10 px-1 rounded">torch</code></li>
            <li>Standard Library: <code className="text-xs bg-white/10 px-1 rounded">math</code>, <code className="text-xs bg-white/10 px-1 rounded">json</code>, etc.</li>
          </ul>
        </div>
        <p>If you are connected to Google Colab, you have access to a powerful GPU and almost all standard ML libraries pre-installed.</p>
      </div>
    )
  },
  btech_linear_regression: {
    title: "Lab 1: Linear Regression",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: \`import numpy as np

class LinearRegression:
    def __init__(self, lr=0.01, epochs=100):
        self.lr = lr
        self.epochs = epochs
        self.weights = None
        self.bias = None

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0

        for epoch in range(self.epochs):
            y_predicted = np.dot(X, self.weights) + self.bias
            
            # Gradients
            dw = (1 / n_samples) * np.dot(X.T, (y_predicted - y))
            db = (1 / n_samples) * np.sum(y_predicted - y)

            # Update parameters
            self.weights -= self.lr * dw
            self.bias -= self.lr * db
            
            if epoch % 20 == 0:
                loss = np.mean((y_predicted - y)**2)
                print(f"Epoch {epoch} | Loss: {loss:.4f}")
            
# Create dummy data and run
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 5])
model = LinearRegression(lr=0.05, epochs=100)
model.fit(X, y)
print("\\nFinal Weights:", model.weights)
print("Final Bias:", model.bias)\`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Linear Regression (ELI5)</h4>
        <p>Imagine you are trying to draw a single straight line through a scatterplot of dots so that the line is as close to all the dots as possible. That is Linear Regression!</p>
        
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 font-mono text-xs text-center flex flex-col items-center">
           <div className="text-blue-400 mb-2 font-bold">Line Equation: y = Wx + b</div>
           <div className="flex items-center gap-2">
              <span className="bg-gray-800 px-2 py-1 rounded">Input (X)</span> 
              <span>→</span>
              <span className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500">Multiply by Weight (W)</span>
              <span>→</span>
              <span className="bg-purple-900/50 px-2 py-1 rounded border border-purple-500">Add Bias (b)</span>
              <span>→</span>
              <span className="bg-gray-800 px-2 py-1 rounded">Prediction (y)</span> 
           </div>
        </div>

        <h5 className="font-bold text-white mt-4">How it learns (Gradient Descent):</h5>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Start with a random line (Weights and Bias = 0).</li>
          <li>Make predictions. They will be wrong.</li>
          <li>Calculate the <b>Loss</b> (how wrong we are using Mean Squared Error).</li>
          <li>Calculate the <b>Gradients</b> (which direction to tilt the line to reduce the error).</li>
          <li>Update the Weights and Bias by a tiny step (Learning Rate).</li>
        </ol>
      </div>
    )
  },
  btech_logistic_regression: {
    title: "Lab 2: Logistic Regression",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: \`import numpy as np

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

class LogisticRegression:
    def __init__(self, lr=0.1, iters=200):
        self.lr = lr
        self.iters = iters
        self.weights = None
        self.bias = None

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0
        
        for epoch in range(self.iters):
            # 1. Linear Model
            linear_model = np.dot(X, self.weights) + self.bias
            # 2. Sigmoid Activation (squash between 0 and 1)
            y_pred = sigmoid(linear_model)
            
            # 3. Gradients
            dw = (1 / n_samples) * np.dot(X.T, (y_pred - y))
            db = (1 / n_samples) * np.sum(y_pred - y)
            
            # 4. Update
            self.weights -= self.lr * dw
            self.bias -= self.lr * db
            
            if epoch % 50 == 0:
                print(f"Epoch {epoch} complete.")

# 1D feature array
X = np.array([[0.1], [0.5], [2.1], [2.5], [3.0]])
# Binary classifications (0 or 1)
y = np.array([0, 0, 1, 1, 1])

model = LogisticRegression(iters=200)
model.fit(X, y)
print("\\nFinal Weights:", model.weights)
print("Final Bias:", model.bias)

# Test a prediction
test_val = np.array([[1.5]])
pred = sigmoid(np.dot(test_val, model.weights) + model.bias)
print(f"Prediction for 1.5: {pred[0][0]:.3f} (Probability of class 1)")\`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Logistic Regression (ELI5)</h4>
        <p>Despite the name, Logistic Regression is used for <b>Classification</b> (e.g., Is this email spam? Yes or No?). It outputs a probability between 0 and 1.</p>
        
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 font-mono text-xs text-center flex flex-col items-center">
           <div className="text-green-400 mb-2 font-bold">The Sigmoid Function</div>
           <p className="text-gray-400 mb-3 whitespace-normal">Takes any number (from -∞ to +∞) and squashes it into a neat probability (0 to 1).</p>
           <div className="flex items-center gap-2">
              <span className="bg-gray-800 px-2 py-1 rounded">Score (z)</span> 
              <span>→</span>
              <span className="bg-green-900/50 px-2 py-1 rounded border border-green-500">1 / (1 + e^-z)</span>
              <span>→</span>
              <span className="bg-gray-800 px-2 py-1 rounded">Probability (0 to 1)</span> 
           </div>
        </div>

        <h5 className="font-bold text-white mt-4">How it works:</h5>
        <ul className="list-disc pl-5 space-y-1">
          <li>It calculates a score exactly like Linear Regression: <code className="bg-black/50 px-1 rounded">z = Wx + b</code>.</li>
          <li>It passes that score through the <b>Sigmoid</b> function.</li>
          <li>If the probability &gt; 0.5, it predicts Class 1. If &lt; 0.5, it predicts Class 0.</li>
        </ul>
      </div>
    )
  },
  btech_cnn_basics: {
    title: "Lab 4: CNN Basics",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: \`try:
    import torch
    import torch.nn as nn
    
    class SimpleCNN(nn.Module):
        def __init__(self):
            super(SimpleCNN, self).__init__()
            # Convolutional Layer 1: extracts basic features (edges, corners)
            self.conv1 = nn.Conv2d(in_channels=1, out_channels=16, kernel_size=3, padding=1)
            self.relu = nn.ReLU()
            self.pool = nn.MaxPool2d(kernel_size=2, stride=2)
            
            # Convolutional Layer 2: extracts complex features
            self.conv2 = nn.Conv2d(in_channels=16, out_channels=32, kernel_size=3, padding=1)
            
            # Fully Connected Layer for classification
            # Image size after 2 poolings: 28 -> 14 -> 7
            self.fc1 = nn.Linear(32 * 7 * 7, 10)
    
        def forward(self, x):
            print("Input shape:", x.shape)
            x = self.pool(self.relu(self.conv1(x)))
            print("After Conv1+Pool:", x.shape)
            
            x = self.pool(self.relu(self.conv2(x)))
            print("After Conv2+Pool:", x.shape)
            
            x = x.view(-1, 32 * 7 * 7) # Flatten
            x = self.fc1(x)
            print("Final Output (Classes):", x.shape)
            return x

    print("Building CNN...")
    model = SimpleCNN()
    
    # Simulate a single Grayscale Image (Batch Size 1, 1 Channel, 28x28 pixels)
    print("\\nPassing an image through the network:\\n")
    dummy_input = torch.randn(1, 1, 28, 28)
    output = model(dummy_input)
    
except ImportError:
    print("PyTorch is not installed. Use Google Colab mode!")\`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Convolutional Neural Networks (ELI5)</h4>
        <p>CNNs are the eyes of AI. They analyze images by sliding tiny "magnifying glasses" (filters/kernels) over an image to look for patterns like edges, circles, or eyes.</p>
        
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 font-mono text-[10px] text-center flex flex-col items-center">
           <div className="text-yellow-400 mb-2 font-bold text-xs">CNN Architecture (Image to Prediction)</div>
           <div className="flex items-center gap-1">
              <div className="border border-gray-500 bg-gray-800 p-2 rounded">Image<br/>(28x28)</div>
              <span>→</span>
              <div className="border border-blue-500 bg-blue-900/30 p-2 rounded">Conv2D<br/>(Find Edges)</div>
              <span>→</span>
              <div className="border border-red-500 bg-red-900/30 p-2 rounded">MaxPool<br/>(Shrink)</div>
              <span>→</span>
              <div className="border border-blue-500 bg-blue-900/30 p-2 rounded">Conv2D<br/>(Find Shapes)</div>
              <span>→</span>
              <div className="border border-purple-500 bg-purple-900/30 p-2 rounded">Flatten<br/>(1D Array)</div>
              <span>→</span>
              <div className="border border-green-500 bg-green-900/30 p-2 rounded">Linear<br/>(Cat or Dog)</div>
           </div>
        </div>

        <h5 className="font-bold text-white mt-4">Key Concepts:</h5>
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Convolution:</b> A mathematical filter that slides over pixels to detect visual features.</li>
          <li><b>ReLU:</b> Makes negative numbers 0. Helps the network learn non-linear (complex) patterns.</li>
          <li><b>Pooling (MaxPool):</b> Shrinks the image size to reduce computation and prevent overfitting.</li>
        </ul>
      </div>
    )
  },
  mtech_attention: {
    title: "Lab 8: Self-Attention",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: \`try:
    import torch
    import torch.nn as nn
    import torch.nn.functional as F
    import math
    
    class SelfAttention(nn.Module):
        def __init__(self, embed_size):
            super(SelfAttention, self).__init__()
            self.embed_size = embed_size
            
            # Linear transformations to create Q, K, V
            self.query = nn.Linear(embed_size, embed_size, bias=False)
            self.key = nn.Linear(embed_size, embed_size, bias=False)
            self.value = nn.Linear(embed_size, embed_size, bias=False)
    
        def forward(self, x):
            # x shape: (Batch Size, Sequence Length, Embedding Size)
            # e.g., 1 sentence, 5 words, 64-dimensional vectors
            
            Q = self.query(x)
            K = self.key(x)
            V = self.value(x)
            
            # Attention Scores: Q dot-product with K transpose
            # How much does each word care about every other word?
            scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(self.embed_size)
            
            # Softmax converts scores into percentages (probabilities summing to 1)
            attention_weights = F.softmax(scores, dim=-1)
            
            # Multiply percentages by Values to get final context-aware word representations
            out = torch.matmul(attention_weights, V)
            return out, attention_weights
            
    print("Initializing Self-Attention mechanism...")
    attention = SelfAttention(embed_size=64)
    
    # 1 Sentence, 4 words (e.g., "The bank of river"), 64 dimensions each
    sentence = torch.randn(1, 4, 64)
    
    out, weights = attention(sentence)
    print("\\nContextualized Output shape:", out.shape)
    print("Attention Weights matrix (4x4):\\n", weights[0].detach().numpy().round(2))
    print("\\nNotice how the rows of the weight matrix sum to 1.0!")
    
except ImportError:
    print("PyTorch is not installed. Switch to Google Colab mode to run this!")\`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Self-Attention (ELI5)</h4>
        <p>This is the core engine behind ChatGPT and all modern LLMs. When reading a sentence, Self-Attention allows a word to look at <b>every other word</b> in the sentence to understand its context.</p>
        
        <p>If the sentence is <i>"The bank of the river"</i>, the word "bank" needs to pay high <b>attention</b> to the word "river" so it knows it's not a financial institution!</p>
        
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 font-mono text-xs flex flex-col">
           <div className="text-teal-400 mb-2 font-bold text-center">The Q, K, V Metaphor (The Library)</div>
           <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li><b>Query (Q):</b> What a word is looking for. (e.g., "I need a noun describing water")</li>
              <li><b>Key (K):</b> What a word has to offer. (e.g., "I am the word 'river'")</li>
              <li><b>Value (V):</b> The actual meaning of the word.</li>
           </ul>
        </div>

        <h5 className="font-bold text-white mt-4">The Math:</h5>
        <p className="bg-black/50 p-2 rounded text-center text-teal-300 font-mono text-xs">
          Attention(Q, K, V) = Softmax( Q·Kᵀ / √d ) · V
        </p>
        <p>We multiply Queries and Keys (Dot Product) to find matches. We use Softmax to turn the matches into percentages. Finally, we blend the Values together using those percentages.</p>
      </div>
    )
  },
  phd_react: {
    title: "Lab 15: ReAct Agent Loop",
    category: "PhD (Research & SOTA)",
    code: \`print("ReAct (Reasoning + Acting) Agent Simulation")
print("-" * 40)
print("Thought: I need to find out the weather in Tokyo.")
print("Action: WeatherSearchTool")
print("Action Input: 'Tokyo'")
print("Observation: Tokyo is currently 22 degrees Celsius and sunny.")
print("Thought: Now I have the answer.")
print("Final Answer: The weather in Tokyo is 22 degrees and sunny.")\`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">ReAct Agent Architecture</h4>
        <p>ReAct (Reasoning and Acting) is a paradigm that allows Large Language Models to solve complex problems by combining chain-of-thought reasoning with tool use.</p>
        
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 font-mono text-[10px] text-center flex flex-col items-center">
           <div className="text-fuchsia-400 mb-2 font-bold text-xs">The ReAct Loop</div>
           <div className="border border-fuchsia-500/50 p-3 rounded-lg flex flex-col gap-2 items-center">
              <div className="bg-gray-800 px-4 py-1 rounded w-full text-left"><span className="text-gray-400">1.</span> Thought (Reasoning)</div>
              <div className="bg-gray-800 px-4 py-1 rounded w-full text-left"><span className="text-gray-400">2.</span> Action (Tool Selection)</div>
              <div className="bg-gray-800 px-4 py-1 rounded w-full text-left"><span className="text-gray-400">3.</span> Observation (Tool Output)</div>
           </div>
           <div className="mt-2 text-gray-500">Loop repeats until the model outputs a Final Answer.</div>
        </div>

        <p>By forcing the model to explicitly state its "Thought" before choosing an "Action", it breaks down massive multi-step tasks into reliable components, drastically reducing hallucinations.</p>
      </div>
    )
  }
};
`;

const pageCode = `"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { labContent } from './labContent';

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

  useEffect(() => {
    setCode(labContent[activeLab]?.code || '# Content not available');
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
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col p-4 lg:p-6 font-sans relative">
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

      <div className="w-full max-w-[1400px] mx-auto flex-1 flex flex-col">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors">
            <span className="text-xl">←</span>
            <span className="font-semibold">Back to Platform</span>
          </Link>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <div className="flex items-center gap-2 mr-3 border-r border-white/10 pr-3">
              <span className="text-xs font-semibold text-gray-400 hidden sm:block">ENGINE:</span>
              <button onClick={() => setEngine('local')} className={\`text-xs font-bold px-2 py-1 rounded transition-colors \${engine === 'local' ? 'bg-[var(--accent-blue)] text-white shadow-lg shadow-blue-500/20' : 'text-gray-500 hover:text-gray-300'}\`}>Local</button>
              <button onClick={() => setEngine('colab')} className={\`text-xs font-bold px-2 py-1 rounded transition-colors \${engine === 'colab' ? 'bg-[var(--accent-purple)] text-white shadow-lg shadow-purple-500/20' : 'text-gray-500 hover:text-gray-300'}\`}>Colab GPU</button>
            </div>
            <span className={\`w-2.5 h-2.5 rounded-full animate-pulse \${engine === 'colab' ? 'bg-purple-500' : 'bg-green-500'}\`}></span>
            <span className="text-xs sm:text-sm font-medium text-gray-300 hidden sm:block">{engine === 'colab' ? 'Colab Active' : 'Local Connected'}</span>
          </div>
        </header>
        
        <div className="glass-panel p-4 lg:p-6 border border-white/10 flex flex-col gap-6 bg-white/[0.01] flex-1">
          {engine === 'colab' && (
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-purple-900/20 border border-purple-500/30 p-4 rounded-xl">
              <div className="flex-1 w-full">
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
                className="mt-0 sm:mt-4 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500 text-purple-200 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap w-full sm:w-auto"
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
              <p className="text-xs text-gray-400">Read the theory, write the code, and execute it live.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <select 
                value={activeLab}
                onChange={(e) => setActiveLab(e.target.value)}
                disabled={running}
                className="bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-[var(--accent-blue)]"
              >
                {Object.keys(labContent).map(key => (
                  <option key={key} value={key}>{labContent[key].title}</option>
                ))}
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

          {/* 3-COLUMN LAYOUT */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch flex-1 min-h-[600px]">
            
            {/* Column 1: Educational Lab Guide */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#0c111c] shadow-inner lg:w-1/3 w-full h-[400px] lg:h-auto">
              <div className="flex justify-between items-center bg-black/80 px-4 py-2 border-b border-white/5 shrink-0">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Lab Guide & Theory</span>
              </div>
              <div className="p-5 overflow-y-auto custom-scrollbar flex-1">
                 {labContent[activeLab]?.guide || (
                   <div className="text-gray-500 text-sm italic">Theory guide for this lab is currently under construction. Please refer to the code comments!</div>
                 )}
              </div>
            </div>

            {/* Column 2: Code Editor */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#1e1e1e] shadow-inner lg:w-1/3 w-full h-[400px] lg:h-auto">
              <div className="flex justify-between items-center bg-black/80 px-4 py-2 border-b border-white/5 shrink-0">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Editor (Editable Python)</span>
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
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Execution Output</span>
                <span className={\`text-[10px] font-bold tracking-widest uppercase \${engine === 'colab' ? 'text-purple-500' : 'text-green-500'}\`}>
                  {engine === 'colab' ? (colabUrl ? 'Colab Ready' : 'Colab Missing') : 'Local Ready'}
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
`;

fs.writeFileSync(path.join(__dirname, 'app', 'sandbox', 'labContent.js'), labContentCode, 'utf8');
fs.writeFileSync(path.join(__dirname, 'app', 'sandbox', 'page.js'), pageCode, 'utf8');
console.log('Sandbox 3-column UI and lab content files updated successfully.');
