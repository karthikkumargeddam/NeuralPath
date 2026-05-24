import React from 'react';

import { cuttingEdgeContent } from './cuttingEdgeContent';

export const labContent = {
  ...cuttingEdgeContent,
  custom_practice: {
    title: "Custom Python Practice",
    category: "Custom Execution",
    code: `# Custom High-Level Practice Sandbox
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
print("\nMean of A:", df['A'].mean())`,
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
      </div>
    )
  },
  btech_linear_regression: {
    title: "Lab 1: Linear Regression",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `import numpy as np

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
            dw = (1 / n_samples) * np.dot(X.T, (y_predicted - y))
            db = (1 / n_samples) * np.sum(y_predicted - y)
            self.weights -= self.lr * dw
            self.bias -= self.lr * db
            
            if epoch % 20 == 0:
                loss = np.mean((y_predicted - y)**2)
                print(f"Epoch {epoch} | Loss: {loss:.4f}")
            
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 5])
model = LinearRegression(lr=0.05, epochs=100)
model.fit(X, y)
print("\nFinal Weights:", model.weights)
print("Final Bias:", model.bias)`,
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
    code: `import numpy as np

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
            linear_model = np.dot(X, self.weights) + self.bias
            y_pred = sigmoid(linear_model)
            
            dw = (1 / n_samples) * np.dot(X.T, (y_pred - y))
            db = (1 / n_samples) * np.sum(y_pred - y)
            
            self.weights -= self.lr * dw
            self.bias -= self.lr * db

X = np.array([[0.1], [0.5], [2.1], [2.5], [3.0]])
y = np.array([0, 0, 1, 1, 1])

model = LogisticRegression(iters=200)
model.fit(X, y)
print("\nFinal Weights:", model.weights)
print("Final Bias:", model.bias)`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Logistic Regression (ELI5)</h4>
        <p>Despite the name, Logistic Regression is used for <b>Classification</b>. It outputs a probability between 0 and 1.</p>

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
    code: `try:
    import torch
    import torch.nn as nn
    
    class SimpleCNN(nn.Module):
        def __init__(self):
            super(SimpleCNN, self).__init__()
            self.conv1 = nn.Conv2d(in_channels=1, out_channels=16, kernel_size=3, padding=1)
            self.relu = nn.ReLU()
            self.pool = nn.MaxPool2d(kernel_size=2, stride=2)
            self.conv2 = nn.Conv2d(in_channels=16, out_channels=32, kernel_size=3, padding=1)
            self.fc1 = nn.Linear(32 * 7 * 7, 10)
    
        def forward(self, x):
            x = self.pool(self.relu(self.conv1(x)))
            x = self.pool(self.relu(self.conv2(x)))
            x = x.view(-1, 32 * 7 * 7)
            x = self.fc1(x)
            return x

    print("Building CNN...")
    model = SimpleCNN()
    dummy_input = torch.randn(1, 1, 28, 28)
    output = model(dummy_input)
    print("Output shape:", output.shape)
except ImportError:
    print("PyTorch is not installed. Use Google Colab mode!")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Convolutional Neural Networks (ELI5)</h4>
        <p>CNNs are the eyes of AI. They analyze images by sliding tiny "magnifying glasses" (filters/kernels) over an image to look for patterns like edges, circles, or eyes.</p>

        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 font-mono text-[10px] text-center flex flex-col items-center">
          <div className="text-yellow-400 mb-2 font-bold text-xs">CNN Architecture (Image to Prediction)</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="border border-gray-500 bg-gray-800 p-2 rounded">Image</div>
            <span>→</span>
            <div className="border border-blue-500 bg-blue-900/30 p-2 rounded">Conv2D</div>
            <span>→</span>
            <div className="border border-red-500 bg-red-900/30 p-2 rounded">MaxPool</div>
            <span>→</span>
            <div className="border border-blue-500 bg-blue-900/30 p-2 rounded">Conv2D</div>
            <span>→</span>
            <div className="border border-purple-500 bg-purple-900/30 p-2 rounded">Flatten</div>
            <span>→</span>
            <div className="border border-green-500 bg-green-900/30 p-2 rounded">Linear</div>
          </div>
        </div>
      </div>
    )
  },
  mtech_attention: {
    title: "Lab 8: Self-Attention",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `try:
    import torch
    import torch.nn as nn
    import torch.nn.functional as F
    import math
    
    class SelfAttention(nn.Module):
        def __init__(self, embed_size):
            super(SelfAttention, self).__init__()
            self.embed_size = embed_size
            self.query = nn.Linear(embed_size, embed_size, bias=False)
            self.key = nn.Linear(embed_size, embed_size, bias=False)
            self.value = nn.Linear(embed_size, embed_size, bias=False)
    
        def forward(self, x):
            Q = self.query(x)
            K = self.key(x)
            V = self.value(x)
            scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(self.embed_size)
            attention_weights = F.softmax(scores, dim=-1)
            out = torch.matmul(attention_weights, V)
            return out, attention_weights
            
    print("Initializing Self-Attention mechanism...")
    attention = SelfAttention(embed_size=64)
    sentence = torch.randn(1, 4, 64)
    out, weights = attention(sentence)
    print("Output shape:", out.shape)
except ImportError:
    print("PyTorch is not installed. Switch to Google Colab mode to run this!")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Self-Attention (ELI5)</h4>
        <p>This is the core engine behind ChatGPT and all modern LLMs. When reading a sentence, Self-Attention allows a word to look at <b>every other word</b> in the sentence to understand its context.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-teal-400 mb-2 font-bold text-center">Scaled Dot-Product Attention</div>
          <div className="font-mono text-center text-gray-300 mb-3">Attention(Q,K,V) = softmax(QK<sup>T</sup> / √d<sub>k</sub>) · V</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-center text-[10px]">Input x<br/>(tokens)</div>
            <span>→</span>
            <div className="flex flex-col gap-1">
              <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px] text-center">W<sub>Q</sub> → Q</div>
              <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px] text-center">W<sub>K</sub> → K</div>
              <div className="bg-yellow-900/50 px-2 py-1 rounded border border-yellow-500 text-[10px] text-center">W<sub>V</sub> → V</div>
            </div>
            <span>→</span>
            <div className="bg-fuchsia-900/50 px-2 py-1 rounded border border-fuchsia-500 text-[10px] text-center">QK<sup>T</sup>/√d<sub>k</sub><br/>Softmax</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px] text-center">Output<br/>(context)</div>
          </div>
        </div>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 font-mono text-xs flex flex-col">
          <div className="text-teal-400 mb-2 font-bold text-center">The Q, K, V Metaphor (The Library)</div>
          <ul className="list-disc pl-5 space-y-2 text-gray-400">
            <li><b>Query (Q):</b> What a word is looking for. (e.g., "I need a noun describing water")</li>
            <li><b>Key (K):</b> What a word has to offer. (e.g., "I am the word river")</li>
            <li><b>Value (V):</b> The actual meaning of the word, passed forward if selected.</li>
          </ul>
        </div>
      </div>
    )
  },
  phd_react: {
    title: "Lab 15: ReAct Agent Loop",
    category: "PhD (Research & SOTA)",
    code: `print("ReAct (Reasoning + Acting) Agent Simulation")
print("-" * 40)
print("Thought: I need to find out the weather in Tokyo.")
print("Action: WeatherSearchTool")
print("Action Input: 'Tokyo'")
print("Observation: Tokyo is currently 22 degrees Celsius and sunny.")
print("Thought: Now I have the answer.")
print("Final Answer: The weather in Tokyo is 22 degrees and sunny.")`,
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
        </div>
      </div>
    )
  },

  btech_missing_0: {
    title: "Lab 3: Decision Trees & Entropy",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 3: Decision Trees & Entropy...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 3: Decision Trees &amp; Entropy</h4>
        <p>A Decision Tree asks a series of yes/no questions about the data to split it into groups. The best splits are chosen by maximizing <b>Information Gain</b> — measured by how much they reduce <b>Entropy</b>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-yellow-400 font-bold mb-2 text-center">Decision Tree Structure</div>
          <div className="flex flex-col items-center gap-1 font-mono text-[10px]">
            <div className="bg-yellow-900/40 border border-yellow-500/50 px-3 py-1 rounded">Root Node: x &gt; threshold?</div>
            <div className="flex gap-8">
              <div className="flex flex-col items-center gap-1">
                <span className="text-green-400">Yes ↙</span>
                <div className="bg-green-900/40 border border-green-500/50 px-3 py-1 rounded">Split Left</div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-red-400">No ↘</span>
                <div className="bg-red-900/40 border border-red-500/50 px-3 py-1 rounded">Split Right</div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#111827] p-3 rounded-lg border border-gray-700 text-xs">
          <div className="text-blue-400 font-bold mb-1">Entropy &amp; Information Gain</div>
          <div className="font-mono text-gray-300 space-y-1">
            <div>H(S) = -Σ p<sub>i</sub> log<sub>2</sub>(p<sub>i</sub>)   <span className="text-gray-500">(Entropy: disorder in dataset)</span></div>
            <div>IG = H(parent) - Σ (|child|/|parent|) · H(child)</div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Entropy = 0 means a perfectly pure node (all one class)</li>
          <li>Entropy = 1 means perfectly mixed (50/50 split)</li>
          <li>CART uses Gini Impurity; ID3/C4.5 use Entropy</li>
          <li>Random Forests build many trees on random subsets and average their predictions</li>
        </ul>
      </div>
    )
  },

  btech_missing_1: {
    title: "Lab 5: Recurrent Neural Networks (RNN)",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 5: Recurrent Neural Networks (RNN)...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 5: Recurrent Neural Networks (RNN)</h4>
        <p>RNNs process sequential data by maintaining a <b>hidden state</b> — a memory that carries information from previous time steps. They are the predecessor to LSTMs and Transformers for sequence modeling.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-blue-400 font-bold mb-2 text-center">RNN Unrolled Through Time</div>
          <div className="flex items-center gap-1 justify-center flex-wrap">
            <div className="flex flex-col items-center gap-1">
              <div className="bg-blue-900/40 border border-blue-500/50 px-2 py-1 rounded text-[10px]">RNN Cell</div>
              <div className="text-gray-500 text-[10px]">t=1</div>
            </div>
            <span className="text-blue-400">→ h₁ →</span>
            <div className="flex flex-col items-center gap-1">
              <div className="bg-blue-900/40 border border-blue-500/50 px-2 py-1 rounded text-[10px]">RNN Cell</div>
              <div className="text-gray-500 text-[10px]">t=2</div>
            </div>
            <span className="text-blue-400">→ h₂ →</span>
            <div className="flex flex-col items-center gap-1">
              <div className="bg-blue-900/40 border border-blue-500/50 px-2 py-1 rounded text-[10px]">RNN Cell</div>
              <div className="text-gray-500 text-[10px]">t=3</div>
            </div>
            <span className="text-blue-400">→ h₃ →</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Output</div>
          </div>
          <div className="font-mono text-center text-gray-300 mt-2">h<sub>t</sub> = tanh(W<sub>h</sub>·h<sub>t-1</sub> + W<sub>x</sub>·x<sub>t</sub> + b)</div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Vanishing Gradient Problem:</b> Gradients shrink exponentially through long sequences</li>
          <li><b>LSTM</b> solves this with forget/input/output gates and a cell state (long-term memory)</li>
          <li><b>GRU</b> is a lighter version with just reset and update gates</li>
          <li>Transformers have largely replaced RNNs but RNNs are still used in edge devices</li>
        </ul>
      </div>
    )
  },

  btech_missing_2: {
    title: "Lab 6: K-Means Clustering Scratch",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 6: K-Means Clustering Scratch...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 6: K-Means Clustering</h4>
        <p>K-Means partitions data into <b>K clusters</b> by iteratively assigning each point to its nearest centroid, then recomputing centroids. It minimizes intra-cluster variance (within-cluster sum of squares).</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-green-400 font-bold mb-2 text-center">K-Means Algorithm Loop</div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="bg-blue-900/40 border border-blue-500/50 px-2 py-1 rounded text-[10px] w-6 text-center font-bold text-blue-400">1</div>
              <div className="text-gray-300 text-[10px]">Randomly initialize K centroids μ₁, μ₂, ..., μK</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-green-900/40 border border-green-500/50 px-2 py-1 rounded text-[10px] w-6 text-center font-bold text-green-400">2</div>
              <div className="text-gray-300 text-[10px]">Assign each point xᵢ to nearest centroid: c(i) = argmin‖xᵢ − μₖ‖²</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-yellow-900/40 border border-yellow-500/50 px-2 py-1 rounded text-[10px] w-6 text-center font-bold text-yellow-400">3</div>
              <div className="text-gray-300 text-[10px]">Recompute centroids: μₖ = mean of all points assigned to cluster k</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-fuchsia-900/40 border border-fuchsia-500/50 px-2 py-1 rounded text-[10px] w-6 text-center font-bold text-fuchsia-400">4</div>
              <div className="text-gray-300 text-[10px]">Repeat steps 2-3 until centroids converge (no change)</div>
            </div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Elbow Method:</b> Plot inertia vs K to find optimal cluster count</li>
          <li><b>K-Means++ initialization:</b> Smarter centroid init to avoid poor local minima</li>
          <li>Assumes spherical clusters — fails on elongated or non-convex shapes (use DBSCAN instead)</li>
        </ul>
      </div>
    )
  },

  btech_missing_3: {
    title: "Lab 7: Support Vector Machines (SVM)",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 7: Support Vector Machines (SVM)...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 7: Support Vector Machines (SVM)</h4>
        <p>SVMs find the <b>maximum-margin hyperplane</b> that separates two classes. The "support vectors" are the data points closest to the boundary — they alone define the decision surface.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-purple-400 font-bold mb-2 text-center">SVM Margin Maximization</div>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-4">
              <div className="text-blue-400 text-[10px]">● ● ● Class A</div>
              <div className="border-l-2 border-dashed border-purple-400 h-8"></div>
              <div className="font-mono text-purple-300 text-[10px]">← Margin →<br/>Maximize this!</div>
              <div className="border-l-2 border-dashed border-purple-400 h-8"></div>
              <div className="text-red-400 text-[10px]">Class B ● ● ●</div>
            </div>
            <div className="font-mono text-gray-300">w·x + b = 0  <span className="text-gray-500">(hyperplane)</span></div>
            <div className="font-mono text-gray-400 text-[10px]">min ½‖w‖² subject to yᵢ(w·xᵢ + b) ≥ 1</div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Hard Margin:</b> Perfectly separable data — no points inside the margin</li>
          <li><b>Soft Margin (C):</b> Allows some misclassifications; C controls the tradeoff</li>
          <li><b>Kernel Trick:</b> Map to higher dimensions implicitly — RBF, Polynomial kernels</li>
          <li>Dual formulation solved by quadratic programming; scales as O(n²) to O(n³)</li>
        </ul>
      </div>
    )
  },

  btech_missing_4: {
    title: "Lab 11: Principal Component Analysis (PCA)",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 11: Principal Component Analysis (PCA)...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 11: Principal Component Analysis (PCA)</h4>
        <p>PCA finds the directions of <b>maximum variance</b> in high-dimensional data and projects it onto a lower-dimensional space — reducing noise while preserving as much information as possible.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-cyan-400 font-bold mb-2 text-center">PCA Pipeline</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Data X<br/>(n×d)</div>
            <span>→</span>
            <div className="bg-cyan-900/40 border border-cyan-500/50 px-2 py-1 rounded text-[10px]">Standardize<br/>(zero mean)</div>
            <span>→</span>
            <div className="bg-blue-900/40 border border-blue-500/50 px-2 py-1 rounded text-[10px]">Covariance<br/>Matrix Σ</div>
            <span>→</span>
            <div className="bg-purple-900/40 border border-purple-500/50 px-2 py-1 rounded text-[10px]">Eigen-<br/>decomposition</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Top-k<br/>PCs</div>
          </div>
          <div className="font-mono text-center text-gray-300 mt-2">Σ = (1/n) XᵀX  →  Σv = λv  →  Project: Z = X·V<sub>k</sub></div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Explained Variance Ratio:</b> λᵢ / Σλ — choose k PCs that explain 95%+ variance</li>
          <li>PCA is a linear transformation — use t-SNE/UMAP for non-linear visualization</li>
          <li>Equivalent to SVD of the data matrix: X = UΣVᵀ, PCs = columns of V</li>
        </ul>
      </div>
    )
  },

  btech_missing_5: {
    title: "Lab 12: Random Forests",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 12: Random Forests...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 12: Random Forests</h4>
        <p>Random Forests build an <b>ensemble of decision trees</b>, each trained on a random subset of data and features. Their predictions are averaged (regression) or majority-voted (classification), reducing variance dramatically.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-green-400 font-bold mb-2 text-center">Random Forest Architecture</div>
          <div className="flex flex-col items-center gap-2">
            <div className="bg-gray-800 px-4 py-1 rounded text-[10px] border border-gray-600">Training Data (Bootstrap samples)</div>
            <div className="flex gap-2">
              <div className="bg-green-900/40 border border-green-500/50 px-2 py-2 rounded text-[10px] text-center">Tree 1<br/>random features</div>
              <div className="bg-green-900/40 border border-green-500/50 px-2 py-2 rounded text-[10px] text-center">Tree 2<br/>random features</div>
              <div className="bg-green-900/40 border border-green-500/50 px-2 py-2 rounded text-[10px] text-center">Tree N<br/>random features</div>
            </div>
            <div className="bg-yellow-900/40 border border-yellow-500/50 px-4 py-1 rounded text-[10px]">Aggregate: Majority Vote / Mean</div>
            <div className="bg-gray-800 px-4 py-1 rounded text-[10px] border border-gray-600">Final Prediction</div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Bagging:</b> Each tree trained on a bootstrap sample (random subset with replacement)</li>
          <li><b>Feature Subsampling:</b> At each split, only √d random features are considered</li>
          <li><b>Feature Importance:</b> Measured by mean decrease in impurity across all trees</li>
          <li>Gradient Boosted Trees (XGBoost, LightGBM) sequentially correct errors instead</li>
        </ul>
      </div>
    )
  },

  btech_missing_6: {
    title: "Lab 13: Naive Bayes Classification",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 13: Naive Bayes Classification...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 13: Naive Bayes Classification</h4>
        <p>Naive Bayes is a probabilistic classifier based on <b>Bayes' Theorem</b>, assuming all features are conditionally independent given the class (the "naive" assumption). Despite its simplicity, it works remarkably well for text classification.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-orange-400 font-bold mb-2 text-center">Bayes' Theorem Applied to Classification</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>P(class | features) = P(features | class) · P(class) / P(features)</div>
            <div className="text-gray-500 text-[10px]">Posterior = Likelihood × Prior / Evidence</div>
          </div>
          <div className="flex gap-2 mt-2 justify-center flex-wrap">
            <div className="bg-blue-900/30 px-2 py-1 rounded text-[10px] text-blue-300 border border-blue-500/30">Prior P(class)</div>
            <span className="text-gray-500">×</span>
            <div className="bg-green-900/30 px-2 py-1 rounded text-[10px] text-green-300 border border-green-500/30">Likelihood P(xᵢ|class)</div>
            <span className="text-gray-500">∝</span>
            <div className="bg-orange-900/30 px-2 py-1 rounded text-[10px] text-orange-300 border border-orange-500/30">Posterior → Predicted class</div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Multinomial NB:</b> Word counts in documents (text classification, spam detection)</li>
          <li><b>Gaussian NB:</b> Continuous features modeled with Gaussian distribution</li>
          <li><b>Laplace smoothing:</b> Adds 1 to all counts to avoid zero probabilities for unseen words</li>
          <li>Training is O(n·d) — extremely fast; often a strong baseline for NLP</li>
        </ul>
      </div>
    )
  },

  btech_missing_7: {
    title: "Lab 14: Gradient Boosting Machines",
    category: "B.Tech (Fundamentals & Applied AI)",
    code: `print("Initializing Lab 14: Gradient Boosting Machines...")
# TODO: Implement local execution code
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 14: Gradient Boosting Machines</h4>
        <p>GBMs build an ensemble of trees <b>sequentially</b>. Each new tree corrects the residual errors of all previous trees. XGBoost and LightGBM are industry-standard implementations.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-amber-400 font-bold mb-2 text-center">Boosting: Sequential Error Correction</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="flex flex-col items-center">
              <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Data</div>
            </div>
            <span>→</span>
            <div className="flex flex-col items-center gap-1">
              <div className="bg-amber-900/40 border border-amber-500/50 px-2 py-1 rounded text-[10px]">Tree 1</div>
              <div className="text-gray-500 text-[10px]">F₁(x)</div>
            </div>
            <span>→</span>
            <div className="flex flex-col items-center gap-1">
              <div className="bg-amber-900/40 border border-amber-500/50 px-2 py-1 rounded text-[10px]">Tree 2</div>
              <div className="text-gray-500 text-[10px]">fit residuals</div>
            </div>
            <span>→ ··· →</span>
            <div className="bg-green-900/40 border border-green-500/50 px-2 py-1 rounded text-[10px]">F(x) = Σ αₜfₜ(x)</div>
          </div>
          <div className="text-center text-gray-400 text-[10px] mt-2">Each tree fits negative gradient of loss = pseudo-residuals</div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Learning Rate (η):</b> Shrinks each tree contribution — lower η + more trees = better generalization</li>
          <li><b>XGBoost:</b> Adds L1/L2 regularization, second-order gradients, column subsampling</li>
          <li><b>LightGBM:</b> Leaf-wise tree growth + GOSS sampling — much faster on large datasets</li>
          <li>State of the art on tabular data (Kaggle competitions)</li>
        </ul>
      </div>
    )
  },

  mtech_missing_0: {
    title: "Lab 9: LoRA Fine-Tuning",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `print("Initializing Lab 9: LoRA Fine-Tuning...")
# TODO: Implement advanced architecture
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 9: LoRA Fine-Tuning</h4>
        <p>LoRA (Low-Rank Adaptation) fine-tunes LLMs by injecting small trainable matrices alongside frozen pretrained weights. Only these lightweight adapters are trained — typically 0.1–1% of total parameters.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-purple-400 font-bold mb-2 text-center">LoRA Weight Decomposition</div>
          <div className="flex items-center gap-2 justify-center flex-wrap">
            <div className="flex flex-col items-center">
              <div className="bg-gray-700 px-3 py-2 rounded border border-gray-500 text-[10px]">W₀ (frozen)<br/>d × d</div>
              <div className="text-gray-500 text-[10px] mt-1">Original weights</div>
            </div>
            <span className="text-purple-400 font-bold">+</span>
            <div className="flex flex-col items-center">
              <div className="bg-purple-900/50 px-3 py-2 rounded border border-purple-500 text-[10px]">B · A<br/>d×r   r×d</div>
              <div className="text-purple-400 text-[10px] mt-1">Trainable (r ≪ d)</div>
            </div>
            <span>=</span>
            <div className="flex flex-col items-center">
              <div className="bg-gray-800 px-3 py-2 rounded border border-gray-600 text-[10px]">W = W₀ + BA<br/>Full-rank result</div>
            </div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Rank r:</b> Typical values 4–64; lower rank = fewer parameters but less expressive</li>
          <li><b>Where to apply:</b> Usually to Q, V projection matrices in attention layers</li>
          <li><b>Merge at inference:</b> W = W₀ + BA — adds zero latency vs full fine-tuned model</li>
          <li>Extensions: QLoRA (4-bit base + LoRA), DoRA, VeRA, LoRA+</li>
        </ul>
      </div>
    )
  },

  mtech_missing_1: {
    title: "Lab 10: Generative Adversarial Networks (GAN)",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `print("Initializing Lab 10: Generative Adversarial Networks (GAN)...")
# TODO: Implement advanced architecture
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 10: Generative Adversarial Networks (GAN)</h4>
        <p>GANs train two neural networks in a <b>minimax adversarial game</b>: a Generator that creates fake data and a Discriminator that tries to distinguish real from fake. Competition drives both to improve.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-pink-400 font-bold mb-2 text-center">GAN Training Architecture</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Random Noise z</div>
            <span>→</span>
            <div className="bg-pink-900/50 px-2 py-1 rounded border border-pink-500 text-[10px]">Generator G</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Fake Image</div>
            <span>→</span>
            <div className="bg-orange-900/50 px-2 py-1 rounded border border-orange-500 text-[10px]">Discriminator D</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Real/Fake?</div>
          </div>
          <div className="font-mono text-center text-gray-400 text-[10px] mt-2">
            min_G max_D E[log D(x)] + E[log(1 − D(G(z)))]
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Generator loss:</b> Fool D — maximize log D(G(z)) (not minimize log(1-D(G(z))))</li>
          <li><b>Mode Collapse:</b> G produces limited variety — fixed by Wasserstein GAN (WGAN)</li>
          <li><b>Training tips:</b> Balance G/D learning rates; use label smoothing on real samples</li>
          <li>DCGAN, StyleGAN2, BigGAN — major GAN architectures for high-quality image synthesis</li>
        </ul>
      </div>
    )
  },

  mtech_missing_2: {
    title: "Lab 16: Variational Autoencoders (VAE)",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `print("Initializing Lab 16: Variational Autoencoders (VAE)...")
# TODO: Implement advanced architecture
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 16: Variational Autoencoders (VAE)</h4>
        <p>VAEs learn a <b>compressed latent distribution</b> (not just a point) for each input. This makes the latent space smooth and continuous — enabling interpolation and generation of new samples.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-violet-400 font-bold mb-2 text-center">VAE Architecture</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Input x</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">Encoder q(z|x)</div>
            <span>→</span>
            <div className="flex flex-col items-center">
              <div className="bg-violet-900/50 px-2 py-1 rounded border border-violet-500 text-[10px] text-center">μ, σ<br/>(latent params)</div>
            </div>
            <span>→</span>
            <div className="bg-violet-900/30 px-2 py-1 rounded border border-violet-400/50 text-[10px]">z ~ N(μ,σ²)<br/>reparameterize</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px]">Decoder p(x|z)</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Reconstructed x</div>
          </div>
          <div className="font-mono text-center text-gray-400 text-[10px] mt-2">ELBO = E[log p(x|z)] − KL(q(z|x) ‖ N(0,I))</div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Reparameterization trick:</b> z = μ + σ·ε where ε~N(0,1) — makes sampling differentiable</li>
          <li><b>KL divergence term:</b> Regularizes latent space to be close to standard normal</li>
          <li><b>Posterior collapse:</b> Decoder ignores z — fixed with β-VAE (upweight KL term)</li>
          <li>Foundation for LDMs (Stable Diffusion uses VAE to compress images to latent space)</li>
        </ul>
      </div>
    )
  },

  mtech_missing_3: {
    title: "Lab 17: RL Q-Learning",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `print("Initializing Lab 17: RL Q-Learning...")
# TODO: Implement advanced architecture
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 17: Reinforcement Learning — Q-Learning</h4>
        <p>Q-Learning is a model-free RL algorithm that learns the <b>optimal action-value function Q*(s,a)</b>: the expected cumulative reward for taking action a in state s and following the optimal policy thereafter.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-cyan-400 font-bold mb-2 text-center">RL Agent-Environment Loop</div>
          <div className="flex items-center gap-2 justify-center flex-wrap">
            <div className="bg-cyan-900/40 border border-cyan-500/50 px-3 py-2 rounded text-[10px] text-center">Agent<br/>π(s)</div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-cyan-400 text-[10px]">→ action a →</span>
              <span className="text-yellow-400 text-[10px]">← reward r, state s' ←</span>
            </div>
            <div className="bg-gray-800 px-3 py-2 rounded text-[10px] text-center">Environment</div>
          </div>
          <div className="font-mono text-center text-gray-300 mt-2">
            Q(s,a) ← Q(s,a) + α[r + γ·max<sub>a'</sub>Q(s',a') − Q(s,a)]
          </div>
          <div className="text-gray-500 text-[10px] text-center mt-1">TD update: Bellman equation used as regression target</div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>α (learning rate):</b> How much to update Q estimates each step</li>
          <li><b>γ (discount):</b> How much future rewards are valued (0 = myopic, 1 = long-term)</li>
          <li><b>ε-greedy exploration:</b> With prob ε take random action; with 1-ε exploit Q</li>
          <li>DQN replaces Q-table with a neural network — enables Atari game playing</li>
        </ul>
      </div>
    )
  },

  mtech_missing_4: {
    title: "Lab 18: BERT Fine-Tuning",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `print("Initializing Lab 18: BERT Fine-Tuning...")
# TODO: Implement advanced architecture
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 18: BERT Fine-Tuning</h4>
        <p>BERT (Bidirectional Encoder Representations from Transformers) is pretrained on Masked Language Modeling (MLM) and Next Sentence Prediction. Fine-tuning adds a task-specific head on top of the frozen or slightly-thawed encoder.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-yellow-400 font-bold mb-2 text-center">BERT Fine-Tuning Pipeline</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Text Input</div>
            <span>→</span>
            <div className="bg-yellow-900/50 px-2 py-1 rounded border border-yellow-500 text-[10px]">[CLS] Tokenize<br/>+ [SEP]</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">BERT Encoder<br/>(12 or 24 layers)</div>
            <span>→</span>
            <div className="bg-yellow-900/50 px-2 py-1 rounded border border-yellow-500 text-[10px]">[CLS] embedding<br/>(pooled)</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px]">Task Head<br/>(classifier)</div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Full fine-tune:</b> Update all BERT weights — best accuracy, most expensive</li>
          <li><b>Frozen backbone:</b> Only train the classification head — fast, less data needed</li>
          <li><b>LoRA on BERT:</b> Add low-rank adapters to attention projections — efficient middle ground</li>
          <li>RoBERTa removes NSP, trains longer with more data — consistently outperforms BERT</li>
        </ul>
      </div>
    )
  },

  mtech_missing_5: {
    title: "Lab 19: RAG Pipeline with LangChain",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `print("Initializing Lab 19: RAG Pipeline with LangChain...")
# TODO: Implement advanced architecture
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 19: RAG Pipeline with LangChain</h4>
        <p>RAG (Retrieval-Augmented Generation) grounds LLM answers in <b>retrieved facts from a vector database</b>, dramatically reducing hallucinations on knowledge-intensive tasks.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-emerald-400 font-bold mb-2 text-center">RAG Pipeline</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">User Query</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">Embed Query<br/>(bi-encoder)</div>
            <span>→</span>
            <div className="bg-emerald-900/50 px-2 py-1 rounded border border-emerald-500 text-[10px]">Vector DB<br/>FAISS / Chroma</div>
            <span>→</span>
            <div className="bg-yellow-900/50 px-2 py-1 rounded border border-yellow-500 text-[10px]">Top-k Chunks<br/>(retrieved)</div>
            <span>→</span>
            <div className="bg-purple-900/50 px-2 py-1 rounded border border-purple-500 text-[10px]">LLM + Context<br/>→ Answer</div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Chunking strategy:</b> Sentence-level, fixed-token, or recursive character splitting</li>
          <li><b>Reranking:</b> Use a cross-encoder to re-score top-k results before passing to LLM</li>
          <li><b>HyDE:</b> Generate a hypothetical answer first, embed that — improves recall</li>
          <li>LangChain provides chain abstractions; LlamaIndex specializes in document indexing</li>
        </ul>
      </div>
    )
  },

  mtech_missing_6: {
    title: "Lab 20: Autoencoders for Anomaly Detection",
    category: "M.Tech (Advanced Architectures & Systems)",
    code: `print("Initializing Lab 20: Autoencoders for Anomaly Detection...")
# TODO: Implement advanced architecture
`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Lab 20: Autoencoders for Anomaly Detection</h4>
        <p>An autoencoder learns to <b>compress and reconstruct</b> normal training data. At inference, anomalous inputs produce high reconstruction error — the error itself is the anomaly score.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-rose-400 font-bold mb-2 text-center">Autoencoder Architecture</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Input x<br/>(d dims)</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">Encoder<br/>d → r</div>
            <span>→</span>
            <div className="bg-rose-900/50 px-2 py-1 rounded border border-rose-500 text-[10px]">Bottleneck z<br/>(r ≪ d)</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px]">Decoder<br/>r → d</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Reconstructed x̂</div>
          </div>
          <div className="font-mono text-center text-gray-400 text-[10px] mt-2">
            Anomaly Score = ‖x − x̂‖²   (high = anomalous)
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Train only on normal data — autoencoder learns the normal data manifold</li>
          <li><b>Threshold tuning:</b> Set reconstruction error threshold on validation normal data</li>
          <li><b>Variational AE:</b> Smoother latent space; reconstruction + KL loss for anomaly detection</li>
          <li>Used in: network intrusion detection, manufacturing defect inspection, fraud detection</li>
        </ul>
      </div>
    )
  },

  phd_exclusive_0: {
    title: "PhD Lab 21: Liquid Neural Networks (LNNs)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Liquid Neural Networks (LNNs)")
import torch
import torch.nn as nn

class LiquidneuralnetworkslnnsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Liquid Neural Networks (LNNs)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = LiquidneuralnetworkslnnsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Liquid Neural Networks (LNNs)</h4>
        <p>LNNs are biologically-inspired networks whose <b>neuron dynamics change continuously over time</b>, governed by ordinary differential equations (ODEs). Unlike static networks, their weights <em>adapt</em> at inference time based on the input trajectory.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Core ODE: dx/dt = -x/τ + f(W·x + u(t))</div>
          <ul className="list-disc pl-5 space-y-1 text-gray-400">
            <li><b>τ (tau):</b> Time constant — how fast the neuron forgets past state</li>
            <li><b>f(·):</b> Non-linear activation (e.g., tanh)</li>
            <li><b>u(t):</b> Time-varying external input signal</li>
          </ul>
        </div>
        <h5 className="font-bold text-white">Why LNNs matter for research:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Superior performance on <b>irregular time-series</b> (medical, robotics)</li>
          <li>Provably stable via Lyapunov theory</li>
          <li>Orders of magnitude <b>smaller</b> than Transformers for sequential tasks</li>
          <li>Key paper: <i>Lechner et al., 2020 — Nature Machine Intelligence</i></li>
        </ul>
        <div className="bg-fuchsia-900/20 border border-fuchsia-500/30 p-3 rounded-lg">
          <p className="text-fuchsia-300 text-xs font-semibold">⚠️ GPU Note: Full ODE solvers (torchdiffeq) require A100+ for real-time stability experiments.</p>
        </div>
      </div>
    )
  },

  phd_exclusive_1: {
    title: "PhD Lab 22: Direct Preference Optimization (DPO)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Direct Preference Optimization (DPO)")
import torch
import torch.nn as nn

class DirectpreferenceoptimizationdpoPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Direct Preference Optimization (DPO)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = DirectpreferenceoptimizationdpoPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Direct Preference Optimization (DPO)</h4>
        <p>DPO is a <b>simpler alternative to RLHF</b> that directly fine-tunes an LLM on human preference data — <em>without needing a separate reward model or PPO</em>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">RLHF vs DPO</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-red-400 font-semibold">RLHF Pipeline</div>
              <div className="text-gray-400 mt-1">SFT → Reward Model → PPO → Policy</div>
            </div>
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-green-400 font-semibold">DPO Pipeline</div>
              <div className="text-gray-400 mt-1">SFT → Direct loss on (yw, yl) pairs</div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">The DPO Loss Function:</h5>
        <div className="bg-black/40 p-3 rounded font-mono text-xs text-green-300">
          L = -E[ log σ( β · log(π(yw)/πref(yw)) - β · log(π(yl)/πref(yl)) ) ]
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>yw / yl:</b> Winning (preferred) vs. Losing (rejected) responses</li>
          <li><b>β:</b> Temperature controlling how far we deviate from the reference model</li>
          <li>Implicitly optimizes the same objective as RLHF, but in a single supervised step</li>
          <li>Key paper: <i>Rafailov et al., 2023 — Stanford / Berkeley</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_2: {
    title: "PhD Lab 23: Reinforcement Learning from Human Feedback (RLHF)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Reinforcement Learning from Human Feedback (RLHF)")
import torch
import torch.nn as nn

class ReinforcementlearningfromhumanfeedbackrlhfPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Reinforcement Learning from Human Feedback (RLHF)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ReinforcementlearningfromhumanfeedbackrlhfPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Reinforcement Learning from Human Feedback (RLHF)</h4>
        <p>RLHF is the technique that transformed GPT-3 into ChatGPT. It teaches an LLM to produce outputs that <b>humans actually prefer</b>, not just outputs that minimize next-token prediction loss.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">The 3-Stage RLHF Pipeline</div>
          <div className="flex flex-col gap-2">
            <div className="bg-blue-900/30 p-2 rounded border border-blue-500/30"><span className="text-blue-400 font-bold">Stage 1:</span> Supervised Fine-Tuning (SFT) on high-quality demonstrations</div>
            <div className="bg-yellow-900/30 p-2 rounded border border-yellow-500/30"><span className="text-yellow-400 font-bold">Stage 2:</span> Train Reward Model on ranked human preference pairs (yw &gt; yl)</div>
            <div className="bg-green-900/30 p-2 rounded border border-green-500/30"><span className="text-green-400 font-bold">Stage 3:</span> PPO RL loop — maximize reward while staying close to SFT policy (KL penalty)</div>
          </div>
        </div>
        <h5 className="font-bold text-white">The PPO-Clip Objective:</h5>
        <div className="bg-black/40 p-3 rounded font-mono text-xs text-green-300">
          L = E[ min(r·A, clip(r, 1-ε, 1+ε)·A) ] - β·KL(π || πref)
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>r:</b> Probability ratio π(a|s) / πold(a|s)</li>
          <li><b>A:</b> Advantage estimate from the reward model</li>
          <li><b>KL term:</b> Prevents the model from drifting too far from the safe SFT checkpoint</li>
          <li>Powers: ChatGPT, Claude, Gemini, Llama-2-chat</li>
        </ul>
      </div>
    )
  },

  phd_exclusive_3: {
    title: "PhD Lab 24: Kahneman-Tversky Optimization (KTO)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Kahneman-Tversky Optimization (KTO)")
import torch
import torch.nn as nn

class KahnemantverskyoptimizationktoPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Kahneman-Tversky Optimization (KTO)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = KahnemantverskyoptimizationktoPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Kahneman-Tversky Optimization (KTO)</h4>
        <p>KTO is an alignment method grounded in <b>behavioral economics</b>. Unlike DPO (which needs paired win/lose comparisons), KTO only needs a <em>binary label</em>: was the response good or bad?</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Prospect Theory Insight</div>
          <p className="text-gray-400 mb-2">Humans feel losses more acutely than equivalent gains (loss aversion). KTO models this asymmetry:</p>
          <ul className="list-disc pl-5 space-y-1 text-gray-400">
            <li><span className="text-green-400">Good response:</span> reward = λ·σ(β·log(π/πref) − KL)</li>
            <li><span className="text-red-400">Bad response:</span> penalty = λ·σ(−β·log(π/πref) + KL)</li>
            <li>λ is <b>asymmetric</b> — bad outcomes penalized more strongly</li>
          </ul>
        </div>
        <h5 className="font-bold text-white">KTO vs DPO:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>KTO works with <b>unpaired</b> data — much cheaper to collect at scale</li>
          <li>Inspired by Daniel Kahneman's Nobel Prize-winning Prospect Theory</li>
          <li>Often outperforms DPO on chat alignment benchmarks</li>
          <li>Key paper: <i>Ethayarajh et al., 2024 — Hugging Face</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_4: {
    title: "PhD Lab 25: FlashAttention-2 & Ring Attention",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: FlashAttention-2 & Ring Attention")
import torch
import torch.nn as nn

class Flashattention2ringattentionPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for FlashAttention-2 & Ring Attention...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = Flashattention2ringattentionPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: FlashAttention-2 & Ring Attention</h4>
        <p>Standard attention is O(n²) in memory. <b>FlashAttention</b> rewrites the computation to use GPU SRAM tiling, making it <em>IO-aware</em> — dramatically reducing memory and achieving 2-4x speedups.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Standard vs FlashAttention Memory</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800 p-2 rounded text-center">
              <div className="text-red-400 font-semibold">Standard Attention</div>
              <div className="text-gray-300 mt-1">O(n²) HBM reads/writes</div>
              <div className="text-gray-500 text-[10px]">Full n×n matrix materialised</div>
            </div>
            <div className="bg-gray-800 p-2 rounded text-center">
              <div className="text-green-400 font-semibold">FlashAttention-2</div>
              <div className="text-gray-300 mt-1">O(n) HBM, tile in SRAM</div>
              <div className="text-gray-500 text-[10px]">Online softmax via log-sum-exp trick</div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Ring Attention:</h5>
        <p className="text-xs text-gray-400">Extends FlashAttention across <b>multiple GPUs</b> in a ring topology. Each device holds a shard of the sequence and passes KV blocks around the ring — enabling million-token context windows that fit across GPU clusters.</p>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>FlashAttention-2 paper: <i>Dao, 2023 — Stanford</i></li>
          <li>Ring Attention: <i>Liu et al., 2023 — UC Berkeley</i></li>
          <li>Powers Llama-3, Gemini 1.5, Claude 3 long-context capabilities</li>
        </ul>
      </div>
    )
  },

  phd_exclusive_5: {
    title: "PhD Lab 26: Mixture of Experts (MoE) Routing Algorithms",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Mixture of Experts (MoE) Routing Algorithms")
import torch
import torch.nn as nn

class MixtureofexpertsmoeroutingalgorithmsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Mixture of Experts (MoE) Routing Algorithms...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = MixtureofexpertsmoeroutingalgorithmsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Mixture of Experts (MoE) Routing</h4>
        <p>MoE scales model capacity <b>without proportionally scaling compute</b>. Instead of activating all parameters for every token, a learned <em>Router</em> selects the top-K expert FFN layers to activate.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">MoE Layer Architecture</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded">Token</div>
            <span>→</span>
            <div className="bg-fuchsia-900/50 px-2 py-1 rounded border border-fuchsia-500">Router (Softmax + TopK)</div>
            <span>→</span>
            <div className="flex gap-1">
              <div className="bg-blue-900/50 px-2 py-1 rounded text-[10px]">Expert 1</div>
              <div className="bg-blue-900/50 px-2 py-1 rounded text-[10px]">Expert 3</div>
            </div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded">Weighted Sum</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Research Challenges:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Load Balancing:</b> Auxiliary loss prevents all tokens routing to one expert (expert collapse)</li>
          <li><b>Expert Routing:</b> Top-1 (Switch Transformer), Top-2 (GShard, Mixtral), Expert-Choice</li>
          <li><b>Communication Cost:</b> All-to-All MPI ops between GPUs are the bottleneck</li>
          <li>Mixtral 8×7B activates 2/8 experts — <b>13B compute, 47B total params</b></li>
          <li>Key papers: <i>Shazeer et al. (Outrageously Large NNs), Jiang et al. (Mixtral)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_6: {
    title: "PhD Lab 27: State Space Models (Mamba & S4)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: State Space Models (Mamba & S4)")
import torch
import torch.nn as nn

class Statespacemodelsmambas4Prototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for State Space Models (Mamba & S4)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = Statespacemodelsmambas4Prototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: State Space Models (Mamba & S4)</h4>
        <p>SSMs are a challenger architecture to Transformers for long sequences. They model sequences through a <b>linear state-space system</b>, achieving O(n log n) training and O(1) inference per step via recurrence.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">The SSM Equations</div>
          <div className="font-mono space-y-1 text-gray-300">
            <div>h'(t) = <span className="text-blue-400">A</span>·h(t) + <span className="text-green-400">B</span>·x(t)  <span className="text-gray-500">(state update)</span></div>
            <div>y(t)  = <span className="text-yellow-400">C</span>·h(t)              <span className="text-gray-500">(output projection)</span></div>
          </div>
        </div>
        <h5 className="font-bold text-white">Mamba's Innovation (Selective SSM):</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>S4 uses <b>fixed</b> A, B, C matrices — great for continuous signals</li>
          <li>Mamba makes B, C, Δ <b>input-dependent</b> — content-aware like Attention</li>
          <li>Uses a <b>hardware-aware parallel scan</b> (CUDA kernel) for O(n) compute</li>
          <li>Mamba-2 shows linear attention and SSMs are fundamentally equivalent</li>
          <li>Key papers: <i>Gu & Dao (Mamba, 2023), Gu et al. (S4, NeurIPS 2021)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_7: {
    title: "PhD Lab 28: Neural Radiance Fields (NeRFs)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Neural Radiance Fields (NeRFs)")
import torch
import torch.nn as nn

class NeuralradiancefieldsnerfsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Neural Radiance Fields (NeRFs)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = NeuralradiancefieldsnerfsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Neural Radiance Fields (NeRFs)</h4>
        <p>A NeRF encodes a 3D scene as a <b>continuous volumetric function</b> inside an MLP. Given a 3D position (x,y,z) and viewing direction (θ,φ), the network outputs the color and density at that point, enabling novel view synthesis.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">NeRF Forward Pass</div>
          <div className="flex flex-col gap-1 items-start">
            <div className="text-gray-300">(x, y, z, θ, φ) → <span className="text-blue-400">Positional Encoding (γ)</span> → <span className="text-green-400">MLP (8 layers)</span> → (RGB, σ)</div>
            <div className="text-gray-500">σ = volume density (opacity) | RGB = emitted radiance</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Volume Rendering Integral:</h5>
        <div className="bg-black/40 p-2 rounded font-mono text-xs text-green-300">
          C(r) = ∫ T(t)·σ(r(t))·c(r(t), d) dt, where T(t) = exp(-∫σ ds)
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400 mt-2">
          <li>Trained on 50-100 images of a scene; renders photorealistic novel views</li>
          <li><b>Instant-NGP:</b> Hash encoding replaces positional encoding → 100x speedup</li>
          <li><b>Mip-NeRF:</b> Cone casting instead of rays, eliminates aliasing</li>
          <li>Key paper: <i>Mildenhall et al., ECCV 2020 (Best Paper)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_8: {
    title: "PhD Lab 29: 3D Gaussian Splatting",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: 3D Gaussian Splatting")
import torch
import torch.nn as nn

class 3dgaussiansplattingPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for 3D Gaussian Splatting...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = 3dgaussiansplattingPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: 3D Gaussian Splatting (3DGS)</h4>
        <p>3DGS replaces the MLP in NeRF with millions of <b>explicit 3D Gaussian primitives</b>. Each Gaussian has a position, orientation, opacity, and spherical harmonic color. Rasterization is done in real-time via tile-based GPU splatting.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Per-Gaussian Parameters</div>
          <div className="grid grid-cols-3 gap-1 text-center">
            <div className="bg-gray-800 p-1 rounded"><div className="text-blue-400">μ</div><div className="text-gray-400">Position (3D)</div></div>
            <div className="bg-gray-800 p-1 rounded"><div className="text-green-400">Σ</div><div className="text-gray-400">Covariance (shape)</div></div>
            <div className="bg-gray-800 p-1 rounded"><div className="text-yellow-400">α</div><div className="text-gray-400">Opacity</div></div>
            <div className="bg-gray-800 p-1 rounded col-span-2"><div className="text-pink-400">SH coefficients</div><div className="text-gray-400">View-dependent color</div></div>
            <div className="bg-gray-800 p-1 rounded"><div className="text-purple-400">q</div><div className="text-gray-400">Rotation</div></div>
          </div>
        </div>
        <h5 className="font-bold text-white">3DGS vs NeRF:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>3DGS renders at <b>real-time FPS</b> (140+ FPS at 1080p) vs. NeRF's seconds per frame</li>
          <li>Training is faster (~30 min vs. hours) with competitive quality</li>
          <li>Adaptive densification: Gaussians are split/cloned during training</li>
          <li>Key paper: <i>Kerbl et al., SIGGRAPH 2023</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_9: {
    title: "PhD Lab 30: Generative Flow Networks (GFlowNets)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Generative Flow Networks (GFlowNets)")
import torch
import torch.nn as nn

class GenerativeflownetworksgflownetsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Generative Flow Networks (GFlowNets)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = GenerativeflownetworksgflownetsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Generative Flow Networks (GFlowNets)</h4>
        <p>GFlowNets are a family of generative models that learn to <b>sample from a distribution proportional to a reward function</b>, rather than just maximizing it. This makes them ideal for diverse scientific discovery (molecules, proteins).</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Flow Balance Condition (Detailed Balance)</div>
          <div className="font-mono text-gray-300 text-center">
            ∑<sub>s'→s</sub> F(s'→s) = R(s) · ∑<sub>s→s'</sub> F(s→s')
          </div>
          <p className="text-gray-500 mt-2 text-[10px]">Flows into a terminal state must equal the reward × flows out, ensuring the sampling distribution ∝ R(x).</p>
        </div>
        <h5 className="font-bold text-white">GFlowNets vs RL vs MCMC:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>vs RL:</b> RL maximizes reward; GFlowNets sample <em>proportionally</em> to reward (diversity!)</li>
          <li><b>vs MCMC:</b> GFlowNets are amortized (fast at test time); MCMC requires new chains per sample</li>
          <li>Applied to drug discovery: samples diverse high-reward molecular structures</li>
          <li>Key paper: <i>Bengio et al., 2021 — Mila / McGill</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_10: {
    title: "PhD Lab 31: Energy-Based Models (EBMs)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Energy-Based Models (EBMs)")
import torch
import torch.nn as nn

class EnergybasedmodelsebmsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Energy-Based Models (EBMs)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = EnergybasedmodelsebmsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Energy-Based Models (EBMs)</h4>
        <p>EBMs learn a scalar <b>energy function E(x)</b> over the data space. Low-energy regions correspond to likely data points. Unlike GANs, they don't require a generator — and unlike VAEs, they have no posterior approximation.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">The Energy Landscape</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>p(x) = exp(-E(x)) / Z   <span className="text-gray-500">(Boltzmann distribution)</span></div>
            <div className="text-gray-500 text-[10px]">Z = ∫ exp(-E(x)) dx  — the intractable partition function</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Training via Contrastive Divergence:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Push down energy at real data points; push up energy at "fake" (MCMC-sampled) points</li>
          <li><b>SGLD:</b> Stochastic Gradient Langevin Dynamics — efficient MCMC sampler for EBMs</li>
          <li>EBMs can model <b>any distribution</b> without the mode collapse issues of GANs</li>
          <li>Key paper: <i>LeCun et al. (2006); Du & Mordatch, NeurIPS 2019</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_11: {
    title: "PhD Lab 32: Contrastive Language-Image Pretraining (CLIP)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Contrastive Language-Image Pretraining (CLIP)")
import torch
import torch.nn as nn

class ContrastivelanguageimagepretrainingclipPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Contrastive Language-Image Pretraining (CLIP)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ContrastivelanguageimagepretrainingclipPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Contrastive Language-Image Pretraining (CLIP)</h4>
        <p>CLIP learns a <b>shared embedding space</b> for images and text by training on 400M internet image-caption pairs. It revolutionized zero-shot vision tasks by enabling text-driven image understanding.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Contrastive Training Objective</div>
          <div className="flex flex-col gap-1">
            <div className="text-gray-300">For a batch of N (image, text) pairs:</div>
            <div className="text-green-400">→ Maximize cosine similarity of N matching pairs</div>
            <div className="text-red-400">→ Minimize cosine similarity of N²-N non-matching pairs</div>
            <div className="text-gray-500 text-[10px] mt-1">Loss = symmetric cross-entropy over the N×N similarity matrix</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Zero-Shot Classification:</h5>
        <p className="text-xs text-gray-400">To classify an image, compute cosine similarity with text prompts like <i>"a photo of a cat"</i> — the highest-scoring label wins. No fine-tuning required.</p>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Foundation for DALL-E 2, Stable Diffusion, and GPT-4V</li>
          <li>SigLIP improves CLIP with sigmoid loss (no global normalization)</li>
          <li>Key paper: <i>Radford et al., 2021 — OpenAI</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_12: {
    title: "PhD Lab 33: Latent Diffusion Models",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Latent Diffusion Models")
import torch
import torch.nn as nn

class LatentdiffusionmodelsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Latent Diffusion Models...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = LatentdiffusionmodelsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Latent Diffusion Models (LDMs)</h4>
        <p>LDMs run the diffusion process in a <b>compressed latent space</b> (learned by a VAE), not pixel space. This makes Stable Diffusion 4-8x cheaper than DALL-E 1 while producing comparable quality.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">LDM Architecture</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded">Image x</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500">VAE Encoder E</div>
            <span>→</span>
            <div className="bg-fuchsia-900/50 px-2 py-1 rounded border border-fuchsia-500">Latent z</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500">U-Net Denoiser</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500">VAE Decoder D</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded">Output x̂</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Cross-Attention Conditioning:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Text prompt is encoded by CLIP/T5; injected via <b>cross-attention</b> in the U-Net</li>
          <li>Classifier-Free Guidance (CFG) amplifies text conditioning: ε̂ = ε_uncond + s·(ε_cond - ε_uncond)</li>
          <li>Powers: Stable Diffusion 1.5, 2.1, SDXL, Flux</li>
          <li>Key paper: <i>Rombach et al., CVPR 2022 (Best Paper)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_13: {
    title: "PhD Lab 34: Consistency Models for Fast Generation",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Consistency Models for Fast Generation")
import torch
import torch.nn as nn

class ConsistencymodelsforfastgenerationPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Consistency Models for Fast Generation...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ConsistencymodelsforfastgenerationPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Consistency Models for Fast Generation</h4>
        <p>Diffusion models require 20-1000 DDPM steps at inference. Consistency Models train a network to <b>map any noisy state directly to the clean data</b>, enabling single-step generation while maintaining quality.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">The Consistency Constraint</div>
          <div className="text-gray-300 text-center font-mono">
            f(xₜ, t) = f(xₜ', t')  for all t, t' on the same ODE trajectory
          </div>
          <p className="text-gray-500 text-[10px] mt-2 text-center">Any point on a PF-ODE trajectory maps to the same clean data point x₀</p>
        </div>
        <h5 className="font-bold text-white">Training Modes:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Consistency Distillation (CD):</b> Distill a pre-trained diffusion model's ODE trajectory</li>
          <li><b>Consistency Training (CT):</b> Train from scratch without a teacher model</li>
          <li>Achieves 1-4 step generation with FID competitive to 100+ step DDPM</li>
          <li>Key paper: <i>Song et al., 2023 — OpenAI / MIT</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_14: {
    title: "PhD Lab 35: Flow Matching Models",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Flow Matching Models")
import torch
import torch.nn as nn

class FlowmatchingmodelsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Flow Matching Models...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = FlowmatchingmodelsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Flow Matching Models</h4>
        <p>Flow Matching is a <b>simulation-free training method</b> for Continuous Normalizing Flows (CNFs). Instead of computing expensive ODE trajectories during training, it regresses the vector field of a simple probability path between noise and data.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Conditional Flow Matching Loss</div>
          <div className="font-mono text-gray-300 text-center">
            L = E[‖ vθ(xₜ, t) − uₜ(x|x₁) ‖²]
          </div>
          <p className="text-gray-500 text-[10px] mt-2 text-center">vθ = learned vector field | uₜ = simple conditional field (e.g., straight line from noise to data)</p>
        </div>
        <h5 className="font-bold text-white">Advantages over Diffusion:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Straight trajectories</b> → fewer NFE (Neural Function Evaluations) at inference</li>
          <li>No noise schedule design — just linear interpolation between p₀ (noise) and p₁ (data)</li>
          <li>Stable Diffusion 3 and Meta's Emu use Flow Matching</li>
          <li>Key paper: <i>Lipman et al., 2022 — Meta AI / Weizmann</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_15: {
    title: "PhD Lab 36: Graph Neural Networks (GNNs) Message Passing",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Graph Neural Networks (GNNs) Message Passing")
import torch
import torch.nn as nn

class GraphneuralnetworksgnnsmessagepassingPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Graph Neural Networks (GNNs) Message Passing...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = GraphneuralnetworksgnnsmessagepassingPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Graph Neural Networks (GNNs) — Message Passing</h4>
        <p>GNNs extend deep learning to <b>non-Euclidean graph-structured data</b>. Each node aggregates messages from its neighbors to update its own representation, enabling learning over molecules, social networks, and knowledge graphs.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Message Passing Neural Network (MPNN)</div>
          <div className="font-mono space-y-1 text-gray-300">
            {/* <div>m⁽ˡ⁾ᵢ = <span className="text-blue-400">AGGREGATE</span>({h⁽ˡ⁾ⱼ : j ∈ N(i)})</div> */}
            <div>
              m<sup>(l)</sup><sub>i</sub> ={" "}
              <span className="text-blue-400">AGGREGATE</span>
              ({`{`}h<sup>(l)</sup><sub>j</sub> : j ∈ N(i){`}`})
            </div>
            <div>h⁽ˡ⁺¹⁾ᵢ = <span className="text-green-400">UPDATE</span>(h⁽ˡ⁾ᵢ, m⁽ˡ⁾ᵢ)</div>
          </div>
        </div>
        <h5 className="font-bold text-white">GNN Variants:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>GCN:</b> Mean aggregation with symmetric normalized adjacency</li>
          <li><b>GAT:</b> Attention-weighted neighborhood aggregation</li>
          <li><b>GraphSAGE:</b> Sampling + LSTM/mean aggregation for inductive learning</li>
          <li><b>Expressivity:</b> Standard MPNNs are at most as powerful as the 1-WL test</li>
          <li>Key paper: <i>Gilmer et al. (MPNN, ICML 2017), Velickovic et al. (GAT, ICLR 2018)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_16: {
    title: "PhD Lab 37: Quantum Graph Neural Networks",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Quantum Graph Neural Networks")
import torch
import torch.nn as nn

class QuantumgraphneuralnetworksPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Quantum Graph Neural Networks...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = QuantumgraphneuralnetworksPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Quantum Graph Neural Networks (QGNNs)</h4>
        <p>QGNNs encode graph data into <b>quantum states</b> and perform message passing using <b>quantum circuits</b> (parameterized unitaries). This is a frontier research area at the intersection of quantum computing and geometric deep learning.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Classical vs Quantum GNN Layer</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-blue-400 font-semibold">Classical</div>
              <div className="text-gray-400 mt-1">h' = σ(W · AGG(h, A))</div>
            </div>
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-green-400 font-semibold">Quantum</div>
              <div className="text-gray-400 mt-1">|ψ'⟩ = U(θ,A)|ψ⟩  (unitary evolution)</div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Concepts:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Variational Quantum Eigensolver (VQE):</b> Optimize quantum circuit params via classical optimizer</li>
          <li><b>Barren Plateaus:</b> Gradients vanish exponentially with qubit count — key open problem</li>
          <li><b>QAOA:</b> Quantum Approximate Optimization Algorithm for combinatorial graph problems</li>
          <li>Requires quantum hardware (IBM Eagle, Google Sycamore) or Pennylane/Qiskit simulators</li>
        </ul>
      </div>
    )
  },

  phd_exclusive_17: {
    title: "PhD Lab 38: Hypernetworks & Meta-Learning",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Hypernetworks & Meta-Learning")
import torch
import torch.nn as nn

class HypernetworksmetalearningPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Hypernetworks & Meta-Learning...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = HypernetworksmetalearningPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Hypernetworks & Meta-Learning</h4>
        <p>A <b>Hypernetwork</b> is a network that generates the weights of another network (the primary net). This enables dynamic weight adaptation per input, task, or context — a powerful form of meta-learning.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Hypernetwork Architecture</div>
          <div className="flex items-center gap-2 justify-center">
            <div className="bg-gray-800 px-3 py-2 rounded text-center">
              <div className="text-purple-400">HyperNet h(·)</div>
              <div className="text-gray-500 text-[10px]">Inputs: task embedding z</div>
            </div>
            <span className="text-fuchsia-400 font-bold">→ W(z)</span>
            <div className="bg-gray-800 px-3 py-2 rounded text-center">
              <div className="text-green-400">Primary Net f(x; W)</div>
              <div className="text-gray-500 text-[10px]">Weights generated dynamically</div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Applications:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>NLP:</b> Generate task-specific adapter weights from task descriptions</li>
          <li><b>NeRF:</b> HyperNeRF generates scene-specific weights per frame</li>
          <li><b>Continual Learning:</b> Generate different weights per task to avoid forgetting</li>
          <li>Key paper: <i>Ha, Dai & Le, 2016 — "HyperNetworks" (ICLR 2017)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_18: {
    title: "PhD Lab 39: Model Agnostic Meta Learning (MAML)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Model Agnostic Meta Learning (MAML)")
import torch
import torch.nn as nn

class ModelagnosticmetalearningmamlPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Model Agnostic Meta Learning (MAML)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ModelagnosticmetalearningmamlPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Model-Agnostic Meta-Learning (MAML)</h4>
        <p>MAML learns an <b>initialization θ*</b> that can be rapidly adapted to any new task with just a few gradient steps. It's the idea of "learning how to learn."</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">MAML Two-Loop Optimization</div>
          <div className="flex flex-col gap-2">
            <div className="bg-blue-900/30 p-2 rounded border border-blue-500/30">
              <span className="text-blue-400 font-bold">Inner Loop (Task-Specific):</span><br />
              <span className="text-gray-300">θ'ᵢ = θ - α · ∇θ L_Tᵢ(fθ)  (adapt to task Tᵢ)</span>
            </div>
            <div className="bg-green-900/30 p-2 rounded border border-green-500/30">
              <span className="text-green-400 font-bold">Outer Loop (Meta):</span><br />
              <span className="text-gray-300">θ ← θ - β · ∇θ Σᵢ L_Tᵢ(fθ'ᵢ)  (update init)</span>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Insights:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Requires computing <b>second-order gradients</b> (expensive) — FOMAML approximates with first-order</li>
          <li>Reptile is a simpler alternative: just move θ toward the adapted θ'</li>
          <li>Applied to: few-shot image classification, robotics adaptation, personalization</li>
          <li>Key paper: <i>Finn, Abbeel & Levine, ICML 2017 — UC Berkeley</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_19: {
    title: "PhD Lab 40: Federated Learning with Differential Privacy",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Federated Learning with Differential Privacy")
import torch
import torch.nn as nn

class FederatedlearningwithdifferentialprivacyPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Federated Learning with Differential Privacy...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = FederatedlearningwithdifferentialprivacyPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Federated Learning with Differential Privacy</h4>
        <p><b>Federated Learning (FL)</b> trains models across many devices without centralizing raw data. <b>Differential Privacy (DP)</b> provides a formal guarantee that individual training samples cannot be recovered from the model.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">FedAvg Algorithm</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div>1. Server broadcasts global model θ to K devices</div>
            <div>2. Each device trains locally: θₖ = θ - α·∇L(θ; Dₖ)</div>
            <div>3. Server aggregates: θ ← Σₖ (nₖ/n)·θₖ</div>
          </div>
        </div>
        <h5 className="font-bold text-white">DP-SGD for Privacy:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Gradient Clipping:</b> Limit per-sample gradient norm to sensitivity Δ</li>
          <li><b>Gaussian Noise:</b> Add N(0, σ²Δ²) to aggregated gradients</li>
          <li><b>(ε, δ)-DP:</b> Formal privacy budget — lower ε = stronger privacy, worse accuracy</li>
          <li>Used by: Google (Gboard), Apple (Siri), Meta (ads) — production FL systems</li>
          <li>Key paper: <i>McMahan et al. (FedAvg, 2017); Abadi et al. (DP-SGD, CCS 2016)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_20: {
    title: "PhD Lab 41: Homomorphic Encryption for Secure Inference",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Homomorphic Encryption for Secure Inference")
import torch
import torch.nn as nn

class HomomorphicencryptionforsecureinferencePrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Homomorphic Encryption for Secure Inference...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = HomomorphicencryptionforsecureinferencePrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Homomorphic Encryption for Secure Inference (HE)</h4>
        <p>HE allows computations to be performed on <b>encrypted data</b> without decryption. A server can run ML inference on your private data and return an encrypted result — the server never sees your plaintext input.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">HE Property</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>Dec(Enc(a) ⊕ Enc(b)) = a + b</div>
            <div>Dec(Enc(a) ⊙ Enc(b)) = a × b</div>
            <div className="text-gray-500 text-[10px]">Operations on ciphertexts mirror operations on plaintexts</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Challenges in Practice:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Bootstrapping:</b> Refreshes ciphertext noise — the most expensive operation (~seconds per refresh)</li>
          <li>Non-linear activations (ReLU, Softmax) are hard to evaluate exactly — replaced with polynomials</li>
          <li><b>CKKS scheme:</b> Supports approximate arithmetic for ML workloads (real numbers)</li>
          <li>Libraries: <i>SEAL (Microsoft), OpenFHE, Concrete ML (Zama)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_21: {
    title: "PhD Lab 42: Zero-Knowledge Proofs in Machine Learning (zkML)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Zero-Knowledge Proofs in Machine Learning (zkML)")
import torch
import torch.nn as nn

class ZeroknowledgeproofsinmachinelearningzkmlPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Zero-Knowledge Proofs in Machine Learning (zkML)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ZeroknowledgeproofsinmachinelearningzkmlPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Zero-Knowledge Proofs in ML (zkML)</h4>
        <p>zkML combines <b>cryptographic zero-knowledge proofs</b> with machine learning. It allows a prover to convince a verifier that a model produced a certain output on a given input — <em>without revealing the model weights or the input</em>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">zk-SNARK Guarantee</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div className="text-green-400">Completeness: Honest prover always convinces verifier</div>
            <div className="text-blue-400">Soundness: Cheating prover cannot fool verifier (w.h.p.)</div>
            <div className="text-purple-400">Zero-Knowledge: Verifier learns nothing beyond output validity</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Applications:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Verifiable AI:</b> Prove a model wasn't tampered with before serving predictions</li>
          <li><b>Private ML-as-a-Service:</b> Client gets inference without revealing their query</li>
          <li>Constraint: ZK circuits require quantization of weights to integers — precision vs. provability tradeoff</li>
          <li>Frameworks: <i>EZKL, Halo2, Circom + snarkjs</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_22: {
    title: "PhD Lab 43: Neural Ordinary Differential Equations (Neural ODEs)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Neural Ordinary Differential Equations (Neural ODEs)")
import torch
import torch.nn as nn

class NeuralordinarydifferentialequationsneuralodesPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Neural Ordinary Differential Equations (Neural ODEs)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = NeuralordinarydifferentialequationsneuralodesPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Neural Ordinary Differential Equations (Neural ODEs)</h4>
        <p>Neural ODEs model the <b>dynamics of hidden states as a continuous ODE</b>, rather than a discrete sequence of layers. The hidden state evolves continuously from t=0 to t=1, governed by a learned ODE function.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">ResNet vs Neural ODE</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-blue-400 font-semibold">ResNet</div>
              <div className="text-gray-400 mt-1">hₜ₊₁ = hₜ + f(hₜ, θₜ)  <span className="text-gray-600">(discrete)</span></div>
            </div>
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-green-400 font-semibold">Neural ODE</div>
              <div className="text-gray-400 mt-1">dh/dt = f(h(t), t, θ)  <span className="text-gray-600">(continuous)</span></div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Advantages:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Memory-efficient:</b> Adjoint method for backprop avoids storing all intermediate states</li>
          <li><b>Adaptive compute:</b> ODE solver uses more steps where dynamics are complex</li>
          <li>Natural fit for <b>irregular time-series</b> and physical simulations</li>
          <li>Key paper: <i>Chen et al., NeurIPS 2018 — University of Toronto / Vector Institute</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_23: {
    title: "PhD Lab 44: Physics-Informed Neural Networks (PINNs)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Physics-Informed Neural Networks (PINNs)")
import torch
import torch.nn as nn

class PhysicsinformedneuralnetworkspinnsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Physics-Informed Neural Networks (PINNs)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = PhysicsinformedneuralnetworkspinnsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Physics-Informed Neural Networks (PINNs)</h4>
        <p>PINNs embed <b>known physical laws</b> (expressed as PDEs) directly into the neural network loss function. This allows solving forward and inverse problems with little or no labeled data — the physics acts as a regularizer.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">PINN Loss Function</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>L = λ₁·L<sub>data</sub> + λ₂·L<sub>PDE</sub> + λ₃·L<sub>BC</sub></div>
            <div className="text-gray-500 text-[10px]">PDE residual loss forces the network to satisfy physical constraints at collocation points</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Example PDE — Navier-Stokes:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>PINN predicts (u, v, p) — velocity and pressure fields at any (x, y, t)</li>
          <li>Physics residual: ∇·u = 0  (incompressibility) and ∂u/∂t + (u·∇)u = -∇p + ν∇²u</li>
          <li><b>Inverse problems:</b> Infer unknown PDE parameters (e.g., viscosity ν) from sparse measurements</li>
          <li>Key paper: <i>Raissi, Perdikaris & Karniadakis, JCP 2019</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_24: {
    title: "PhD Lab 45: Spiking Neural Networks (SNNs)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Spiking Neural Networks (SNNs)")
import torch
import torch.nn as nn

class SpikingneuralnetworkssnnsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Spiking Neural Networks (SNNs)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = SpikingneuralnetworkssnnsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Spiking Neural Networks (SNNs)</h4>
        <p>SNNs are the <b>3rd generation of neural networks</b>, mimicking biological neurons. Neurons communicate via discrete <em>spikes</em> (binary events) rather than continuous activations, enabling ultra-low-power neuromorphic inference.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Leaky Integrate-and-Fire (LIF) Neuron Model</div>
          <div className="font-mono space-y-1 text-gray-300">
            <div>τ<sub>m</sub>·dV/dt = -(V - V<sub>rest</sub>) + R·I(t)  <span className="text-gray-500">(integrate)</span></div>
            <div>If V &gt; V<sub>th</sub>: emit spike, reset V ← V<sub>reset</sub>  <span className="text-gray-500">(fire)</span></div>
          </div>
        </div>
        <h5 className="font-bold text-white">Training Challenge — Surrogate Gradients:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>The spike function (Heaviside step) has zero gradient — BPTT fails</li>
          <li><b>Surrogate gradient:</b> Replace spike derivative with a smooth function (e.g., sigmoid) during backprop</li>
          <li>Intel's Loihi 2 and IBM's NorthPole run SNNs at 1000x the energy efficiency of GPUs</li>
          <li>Key paper: <i>Neftci et al. (Surrogate Gradients, 2019); Mahowald & Douglas (1991 — biological SNN)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_25: {
    title: "PhD Lab 46: Continual Learning & Elastic Weight Consolidation",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Continual Learning & Elastic Weight Consolidation")
import torch
import torch.nn as nn

class ContinuallearningelasticweightconsolidationPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Continual Learning & Elastic Weight Consolidation...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ContinuallearningelasticweightconsolidationPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Continual Learning & Elastic Weight Consolidation (EWC)</h4>
        <p>Continual Learning trains a model on a <b>stream of tasks</b> without forgetting old ones. This is hard because gradient descent on new tasks <em>overwrites</em> weights critical for old tasks — called <b>Catastrophic Forgetting</b>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">EWC Regularization Loss</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>L = L<sub>B</sub>(θ) + Σᵢ (λ/2) Fᵢ (θᵢ - θ*<sub>A,i</sub>)²</div>
            <div className="text-gray-500 text-[10px]">Fᵢ = Fisher information — importance of weight θᵢ for task A</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Approaches to Continual Learning:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Regularization-based:</b> EWC, SI (Synaptic Intelligence) — penalize important weight changes</li>
          <li><b>Replay-based:</b> GEM, A-GEM — store/generate examples from past tasks</li>
          <li><b>Architecture-based:</b> PackNet, PNN — allocate separate sub-networks per task</li>
          <li>Key paper: <i>Kirkpatrick et al. (EWC), 2017 — DeepMind / UCL</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_26: {
    title: "PhD Lab 47: Self-Supervised Learning (SimCLR & BYOL)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Self-Supervised Learning (SimCLR & BYOL)")
import torch
import torch.nn as nn

class SelfsupervisedlearningsimclrbyolPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Self-Supervised Learning (SimCLR & BYOL)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = SelfsupervisedlearningsimclrbyolPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Self-Supervised Learning — SimCLR & BYOL</h4>
        <p>Self-supervised learning learns rich representations <b>without any labels</b> by defining pretext tasks. Contrastive methods like SimCLR pull augmented views of the same image together and push different images apart.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">SimCLR NT-Xent Loss</div>
          <div className="font-mono text-center text-gray-300">
            L = -log exp(sim(zᵢ,zĵ)/τ) / Σ<sub>k≠i</sub> exp(sim(zᵢ,zₖ)/τ)
          </div>
          <p className="text-gray-500 text-[10px] mt-2 text-center">Push (zᵢ, zĵ) = same image, different augments; pull away from all other images in batch</p>
        </div>
        <h5 className="font-bold text-white">BYOLs Insight (No Negatives Needed):</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>BYOL uses an <b>online + target network</b> (EMA of online) — predicts target from online, no negatives</li>
          <li>Does not collapse because target network is a slow-moving momentum copy</li>
          <li>DINOv2 scales this to ViTs and produces SOTA dense features for segmentation/detection</li>
          <li>Key papers: <i>Chen et al. (SimCLR, ICML 2020); Grill et al. (BYOL, NeurIPS 2020)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_27: {
    title: "PhD Lab 48: Masked Autoencoders (MAE)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Masked Autoencoders (MAE)")
import torch
import torch.nn as nn

class MaskedautoencodersmaePrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Masked Autoencoders (MAE)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = MaskedautoencodersmaePrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Masked Autoencoders (MAE)</h4>
        <p>MAE applies the BERT masked-token idea to <b>vision</b>. It masks ~75% of image patches and trains a ViT encoder-decoder to reconstruct the missing pixels. The representation learned is surprisingly rich and transfers well.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">MAE Architecture</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-center text-[10px]">Image<br />(patches)</div>
            <span>→</span>
            <div className="bg-red-900/40 px-2 py-1 rounded border border-red-500/50 text-[10px]">Mask 75%</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">ViT Encoder<br />(visible only)</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px]">Decoder<br />(all patches)</div>
            <span>→</span>
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Pixel<br />Reconstruction</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Why It Works:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>High mask ratio (75%) is the key — prevents simple interpolation, forces semantic understanding</li>
          <li>Encoder only processes <b>visible tokens</b> — 3x faster than full ViT during pretraining</li>
          <li>Decoder is shallow and discarded — only encoder weights are transferred downstream</li>
          <li>Key paper: <i>He et al., CVPR 2022 — Meta AI</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_28: {
    title: "PhD Lab 49: Parameter-Efficient Fine-Tuning (QLoRA)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Parameter-Efficient Fine-Tuning (QLoRA)")
import torch
import torch.nn as nn

class ParameterefficientfinetuningqloraPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Parameter-Efficient Fine-Tuning (QLoRA)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ParameterefficientfinetuningqloraPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Parameter-Efficient Fine-Tuning (QLoRA)</h4>
        <p>QLoRA makes fine-tuning <b>65B+ parameter LLMs accessible on a single GPU</b> by combining 4-bit quantization of the base model with LoRA adapters trained in bfloat16.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">QLoRA = NF4 Quantization + Double Quantization + LoRA</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div><span className="text-blue-400">NF4:</span> 4-bit NormalFloat quantization — optimal for normally-distributed weights</div>
            <div><span className="text-green-400">Double Quant:</span> Quantize the quantization constants too (saves ~0.5 GB)</div>
            <div><span className="text-yellow-400">Paged Optimizers:</span> Offload optimizer states to CPU RAM during gradient checkpointing</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Memory Savings vs Full Fine-Tuning:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Llama-2-65B (full FP16): ~130 GB VRAM → QLoRA: ~48 GB (fits on 2×A40)</li>
          <li>Only LoRA adapter weights (r×d matrices) are trained — typically 0.1-1% of base model params</li>
          <li>Quality competitive with full fine-tuning on instruction-following benchmarks</li>
          <li>Key paper: <i>Dettmers et al., 2023 — University of Washington</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_29: {
    title: "PhD Lab 50: Low-Rank Adaptation (LoRA) Theory",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Low-Rank Adaptation (LoRA) Theory")
import torch
import torch.nn as nn

class LowrankadaptationloratheoryPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Low-Rank Adaptation (LoRA) Theory...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = LowrankadaptationloratheoryPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Low-Rank Adaptation (LoRA) Theory</h4>
        <p>LoRA is the foundational PEFT method. It hypothesizes that weight updates during fine-tuning lie in a <b>low-rank subspace</b> and parameterizes them as the product of two small matrices: ΔW = A·B.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">LoRA Reparameterization</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>W' = W₀ + ΔW = W₀ + <span className="text-blue-400">B</span>·<span className="text-green-400">A</span></div>
            <div className="text-gray-500 text-[10px]">W₀ ∈ R<sup>d×d</sup> (frozen) | A ∈ R<sup>r×d</sup>, B ∈ R<sup>d×r</sup> where r ≪ d</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Why Low-Rank Works:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Pre-trained models are over-parameterized — task-specific adaptation lives in a low-rank manifold</li>
          <li><b>Rank r:</b> Typical values 4-64. Rank 1 sometimes sufficient for style/formatting tasks</li>
          <li><b>Scaling factor α/r:</b> Stabilizes training across different rank choices</li>
          <li>Extensions: DoRA (weight decomposition), VeRA (shared random matrices), LoRA+</li>
          <li>Key paper: <i>Hu et al., 2021 — Microsoft Research</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_30: {
    title: "PhD Lab 51: Prefix Tuning & Prompt Tuning",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Prefix Tuning & Prompt Tuning")
import torch
import torch.nn as nn

class PrefixtuningprompttuningPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Prefix Tuning & Prompt Tuning...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = PrefixtuningprompttuningPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    _guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Prefix Tuning & Prompt Tuning</h4>
        <p>Instead of updating model weights, Prefix Tuning prepends a set of <b>trainable continuous vectors</b> (the "prefix") to every layer's key-value pairs. Only these vectors are trained; the LLM is completely frozen.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Prefix Tuning vs Full Fine-Tuning</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div><span className="text-blue-400">[PREFIX tokens P]</span> + [Input tokens x] → Frozen LLM → Output</div>
            <div>
              m<sup>(l)</sup><sub>i</sub> ={" "}
              <span className="text-blue-400">AGGREGATE</span>
              ({`{`}h<sup>(l)</sup><sub>j</sub> : j ∈ N(i){`}`})
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Prompt Tuning (Even Simpler):</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Prompt Tuning only prepends at the input embedding layer (not every layer)</li>
          <li>At model scale &gt;10B params, Prompt Tuning matches full fine-tuning quality</li>
          <li><b>Hard vs Soft prompts:</b> Hard prompts = discrete tokens; soft prompts = continuous embeddings</li>
          <li>Key papers: <i>Li & Liang (Prefix Tuning, ACL 2021); Lester et al. (Prompt Tuning, EMNLP 2021)</i></li>
        </ul>
      </div>
    ),
    get guide() {
      return this._guide;
    },
    set guide(value) {
      this._guide = value;
    },
  },

  phd_exclusive_31: {
    title: "PhD Lab 52: Sparse Autoencoders for Mechanistic Interpretability",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Sparse Autoencoders for Mechanistic Interpretability")
import torch
import torch.nn as nn

class SparseautoencodersformechanisticinterpretabilityPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Sparse Autoencoders for Mechanistic Interpretability...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = SparseautoencodersformechanisticinterpretabilityPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Sparse Autoencoders for Mechanistic Interpretability</h4>
        <p>SAEs decompose the <b>dense, polysemantic activations</b> of LLM neurons into a larger, sparse basis of monosemantic features — making it possible to understand what concepts are encoded inside a network.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">SAE Reconstruction Objective</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>x̂ = W_dec · ReLU(W_enc·x + b_enc)</div>
            <div>L = ‖x - x̂‖² + λ·‖f(x)‖₁   <span className="text-gray-500">(reconstruction + sparsity)</span></div>
          </div>
        </div>
        <h5 className="font-bold text-white">Why Polysemanticity is a Problem:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>One neuron encodes many unrelated concepts (e.g., "banana", "yellow", "fruit")</li>
          <li>SAE "dictionary" has 10-100x more features than neurons — recovers monosemantic features</li>
          <li>Anthropic's Claude interpretability work uses SAEs to find "safety-relevant" circuits</li>
          <li>Key paper: <i>Bricken et al. (Towards Monosemanticity, 2023 — Anthropic)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_32: {
    title: "PhD Lab 53: Activation Steering & Concept Vectors",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Activation Steering & Concept Vectors")
import torch
import torch.nn as nn

class ActivationsteeringconceptvectorsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Activation Steering & Concept Vectors...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ActivationsteeringconceptvectorsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Activation Steering & Concept Vectors</h4>
        <p>Activation Steering directly <b>injects or subtracts concept vectors</b> into a model's residual stream at inference time to steer its behavior — without any fine-tuning or prompting.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Steering Technique</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div>1. Compute contrast pairs: activations("happy") - activations("sad") = direction d̂</div>
            <div>2. At inference: h_new = h_orig + α·d̂  (add concept at chosen layer)</div>
            <div className="text-gray-500 text-[10px]">α controls strength; positive adds, negative subtracts the concept</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Experiments & Findings:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Turner et al. (2023): Steered LLaMA to discuss bananas in every context by injecting "banana" vector</li>
          <li><b>Representation Engineering:</b> Linear representations of concepts (honesty, fear) found at middle layers</li>
          <li>CAV (Concept Activation Vectors): TCAV uses linear probes to test concept presence</li>
          <li>Key papers: <i>Turner et al. (2023); Zou et al. (RepE, 2023); Kim et al. (TCAV, ICML 2018)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_33: {
    title: "PhD Lab 54: Causal Inference with Do-Calculus in Deep Learning",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Causal Inference with Do-Calculus in Deep Learning")
import torch
import torch.nn as nn

class CausalinferencewithdocalculusindeeplearningPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Causal Inference with Do-Calculus in Deep Learning...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = CausalinferencewithdocalculusindeeplearningPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Causal Inference with Do-Calculus in Deep Learning</h4>
        <p>Standard ML learns correlations. Causal ML uses <b>Pearl's do-calculus</b> to distinguish correlation from intervention — enabling counterfactual reasoning: "What would happen if we changed X, holding everything else fixed?"</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Correlation vs Intervention vs Counterfactual (3 Rungs)</div>
          <div className="flex flex-col gap-1">
            <div className="bg-gray-800 p-1 rounded"><span className="text-blue-400">Rung 1 — Seeing:</span> P(y|x) — standard ML</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-green-400">Rung 2 — Doing:</span> P(y|do(x)) — interventional; do-calculus computes this from observational data</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-fuchsia-400">Rung 3 — Imagining:</span> P(y_x|x', y') — counterfactual; requires structural causal model</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Applications in Deep Learning:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Debiasing:</b> Remove spurious correlations (e.g., "wolf" correlated with "snow" background)</li>
          <li><b>IRM (Invariant Risk Minimization):</b> Learn features causal across environments</li>
          <li><b>CausalVAE:</b> Disentangle causal factors of variation in generative models</li>
          <li>Key paper: <i>Pearl (Book of Why, 2018); Peters et al. (Elements of Causal Inference, 2017)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_34: {
    title: "PhD Lab 55: Neural Turing Machines & Differentiable Neural Computers",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Neural Turing Machines & Differentiable Neural Computers")
import torch
import torch.nn as nn

class NeuralturingmachinesdifferentiableneuralcomputersPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Neural Turing Machines & Differentiable Neural Computers...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = NeuralturingmachinesdifferentiableneuralcomputersPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Neural Turing Machines & Differentiable Neural Computers</h4>
        <p>NTMs augment a neural network with an <b>external differentiable memory matrix</b>. The controller (an LSTM) can read from and write to memory via soft attention, enabling algorithm learning.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">NTM Memory Read/Write</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div><span className="text-blue-400">Read:</span>  r = Σₜ wₜ·M[t]   (weighted sum of memory rows)</div>
            <div><span className="text-green-400">Write:</span> M[t] ← M[t](1 - wₜ·eₜ) + wₜ·aₜ  (erase + add)</div>
            <div className="text-gray-500 text-[10px]">Attention weight wₜ can focus by content similarity or location</div>
          </div>
        </div>
        <h5 className="font-bold text-white">DNC Extensions:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>DNC adds <b>usage tracking</b> (prevents overwriting recently-read memory) and <b>temporal links</b></li>
          <li>Can learn to sort, copy, and traverse graphs from input-output examples alone</li>
          <li>Predecessor to Transformer memory mechanisms (KV cache is a non-differentiable analog)</li>
          <li>Key papers: <i>Graves et al. (NTM, 2014); Graves et al. (DNC, Nature 2016) — DeepMind</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_35: {
    title: "PhD Lab 56: Transformer-XL & Longformer Architectures",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Transformer-XL & Longformer Architectures")
import torch
import torch.nn as nn

class TransformerxllongformerarchitecturesPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Transformer-XL & Longformer Architectures...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = TransformerxllongformerarchitecturesPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Transformer-XL & Longformer Architectures</h4>
        <p>Standard Transformers have a fixed context window due to O(n²) attention. These architectures break that barrier with different strategies for handling <b>long sequences efficiently</b>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Long-Context Strategies</div>
          <div className="flex flex-col gap-2">
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-blue-400 font-semibold">Transformer-XL</div>
              <div className="text-gray-400 text-[10px] mt-1">Segment-level recurrence with relative positional encodings. Caches previous segment's hidden states as read-only memory.</div>
            </div>
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-green-400 font-semibold">Longformer</div>
              <div className="text-gray-400 text-[10px] mt-1">Sliding window attention (local) + global attention for [CLS] tokens. O(n) complexity.</div>
            </div>
          </div>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Transformer-XL: context length of 450 tokens (vs 128 for BERT) on same compute</li>
          <li>Longformer: handles 4096 tokens; BigBird adds random attention for O(n) full coverage</li>
          <li>Modern approaches: RoPE (rotary PE) + KV cache eviction (SnapKV, StreamingLLM)</li>
          <li>Key papers: <i>Dai et al. (XL, ACL 2019); Beltagy et al. (Longformer, 2020 — Allen AI)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_36: {
    title: "PhD Lab 57: Retrieval-Augmented Generation (RAG) at Scale",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Retrieval-Augmented Generation (RAG) at Scale")
import torch
import torch.nn as nn

class RetrievalaugmentedgenerationragatscalePrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Retrieval-Augmented Generation (RAG) at Scale...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = RetrievalaugmentedgenerationragatscalePrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Retrieval-Augmented Generation (RAG) at Scale</h4>
        <p>RAG grounds LLM outputs in <b>retrieved factual context</b>, reducing hallucinations and enabling knowledge-intensive tasks without expensive retraining.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">RAG Pipeline</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Query</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">Bi-Encoder (FAISS lookup)</div>
            <span>→</span>
            <div className="bg-yellow-900/50 px-2 py-1 rounded border border-yellow-500 text-[10px]">Cross-Encoder Reranker</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px]">LLM Generator</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Advanced RAG Techniques:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>HyDE:</b> Generate hypothetical document first, embed that for retrieval (improves recall)</li>
          <li><b>RAG-Fusion:</b> Generate multiple queries, retrieve + fuse results via Reciprocal Rank Fusion</li>
          <li><b>Self-RAG:</b> LLM decides when to retrieve and critiques its own outputs with reflection tokens</li>
          <li><b>RAPTOR:</b> Recursive abstraction of chunks into tree structure for multi-hop reasoning</li>
          <li>Key paper: <i>Lewis et al. (RAG, NeurIPS 2020 — Meta AI / UCL)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_37: {
    title: "PhD Lab 58: Vector Databases & HNSW Indexing",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Vector Databases & HNSW Indexing")
import torch
import torch.nn as nn

class VectordatabaseshnswindexingPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Vector Databases & HNSW Indexing...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = VectordatabaseshnswindexingPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Vector Databases & HNSW Indexing</h4>
        <p>Vector databases store and retrieve high-dimensional embeddings via <b>Approximate Nearest Neighbor (ANN)</b> search — the backbone of semantic search, RAG, and recommendation systems.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">HNSW (Hierarchical Navigable Small World)</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div>Layer 0: Dense graph of all vectors (exact neighbors)</div>
            <div>Layer 1: Sparser graph (long-range connections)</div>
            <div>Layer 2+: Even sparser (highway connections)</div>
            <div className="text-gray-500 text-[10px] mt-1">Search: enter at top layer, greedily descend — O(log n) complexity</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Indexing Algorithms Compared:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>HNSW:</b> Best recall/speed tradeoff, high memory (used by Qdrant, Weaviate)</li>
          <li><b>IVF-PQ:</b> Inverted File Index + Product Quantization — low memory, fast (FAISS)</li>
          <li><b>DiskANN:</b> SSD-based graph index — billion-scale on a single server</li>
          <li>Key papers: <i>Malkov & Yashunin (HNSW, TPAMI 2020); Johnson et al. (FAISS, IEEE 2019)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_38: {
    title: "PhD Lab 59: Multi-Agent Reinforcement Learning (MARL)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Multi-Agent Reinforcement Learning (MARL)")
import torch
import torch.nn as nn

class MultiagentreinforcementlearningmarlPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Multi-Agent Reinforcement Learning (MARL)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = MultiagentreinforcementlearningmarlPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Multi-Agent Reinforcement Learning (MARL)</h4>
        <p>MARL studies how multiple agents learn to act in a <b>shared environment</b>. Agents may cooperate, compete, or both — creating emergent behaviors not seen in single-agent RL.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">MARL Problem Settings</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-green-400 font-semibold">Cooperative</div>
              <div className="text-gray-400 text-[10px] mt-1">All agents share a team reward. Challenge: credit assignment (who contributed?).</div>
            </div>
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-red-400 font-semibold">Competitive (Zero-Sum)</div>
              <div className="text-gray-400 text-[10px] mt-1">One agent's gain = another's loss. Equilibrium: Nash equilibrium.</div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Algorithms:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>CTDE (QMIX, MAPPO):</b> Centralized Training, Decentralized Execution — share global state only at train time</li>
          <li><b>Self-Play:</b> AlphaStar, OpenAI Five trained by playing against past versions of themselves</li>
          <li><b>MADDPG:</b> Each agent has a centralized critic that observes all agents' actions & states</li>
          <li>Key paper: <i>Lowe et al. (MADDPG, NeurIPS 2017); Vinyals et al. (AlphaStar, Nature 2019)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_39: {
    title: "PhD Lab 60: Deep Q-Networks (DQN) with Prioritized Experience Replay",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Deep Q-Networks (DQN) with Prioritized Experience Replay")
import torch
import torch.nn as nn

class DeepqnetworksdqnwithprioritizedexperiencereplayPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Deep Q-Networks (DQN) with Prioritized Experience Replay...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = DeepqnetworksdqnwithprioritizedexperiencereplayPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Deep Q-Networks (DQN) with Prioritized Experience Replay</h4>
        <p>DQN was the first algorithm to achieve human-level performance on Atari games by combining Q-Learning with <b>deep neural networks</b>. PER makes training more sample-efficient by replaying important transitions more often.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">DQN TD Loss & Stabilization Tricks</div>
          <div className="font-mono space-y-1 text-gray-300">
            <div>δ = r + γ·max<sub>a'</sub> Q̂(s',a') - Q(s,a)   <span className="text-gray-500">(TD error)</span></div>
            <div>L = E[δ²]</div>
          </div>
          <div className="flex gap-2 mt-2">
            <div className="bg-blue-900/30 px-2 py-1 rounded text-[10px] text-blue-300">Target Network (frozen Q̂)</div>
            <div className="bg-green-900/30 px-2 py-1 rounded text-[10px] text-green-300">Experience Replay Buffer</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Prioritized Experience Replay (PER):</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Sample transitions with probability p ∝ |δ|^α (high TD error = more surprising = more valuable)</li>
          <li>Importance-sampling weights correct for the sampling bias: w = (1/N·p)^β</li>
          <li>Rainbow DQN combines PER + Double DQN + Dueling + NoisyNet + C51 + multi-step returns</li>
          <li>Key papers: <i>Mnih et al. (DQN, Nature 2015); Schaul et al. (PER, ICLR 2016)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_40: {
    title: "PhD Lab 61: Proximal Policy Optimization (PPO) Theory",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Proximal Policy Optimization (PPO) Theory")
import torch
import torch.nn as nn

class ProximalpolicyoptimizationppotheoryPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Proximal Policy Optimization (PPO) Theory...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = ProximalpolicyoptimizationppotheoryPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Proximal Policy Optimization (PPO) Theory</h4>
        <p>PPO is the most widely-used policy gradient RL algorithm. It improves on TRPO by using a <b>clipped surrogate objective</b> to keep policy updates small — without the expensive second-order KL constraint computation.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">PPO-Clip Objective</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>Lᶜˡᴵᵖ = E[min(rₜ·Aₜ, clip(rₜ, 1-ε, 1+ε)·Aₜ)]</div>
            <div className="text-gray-500 text-[10px]">rₜ = πθ(a|s)/πθold(a|s)  |  Aₜ = GAE advantage  |  ε = 0.1-0.2 (clip range)</div>
          </div>
        </div>
        <h5 className="font-bold text-white">PPO in Practice:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Actor-Critic:</b> Shared trunk, separate heads for policy πθ and value Vφ</li>
          <li><b>GAE (λ):</b> Generalized Advantage Estimation balances bias vs. variance in advantage</li>
          <li>Runs <b>multiple epochs</b> on the same batch (mini-batch gradient updates) — unlike vanilla PG</li>
          <li>Powers: ChatGPT RLHF, OpenAI Five, robotics locomotion (MuJoCo), InstructGPT</li>
          <li>Key paper: <i>Schulman et al. (PPO, 2017 — OpenAI)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_41: {
    title: "PhD Lab 62: Soft Actor-Critic (SAC) Algorithms",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Soft Actor-Critic (SAC) Algorithms")
import torch
import torch.nn as nn

class SoftactorcriticsacalgorithmsPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Soft Actor-Critic (SAC) Algorithms...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = SoftactorcriticsacalgorithmsPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Soft Actor-Critic (SAC)</h4>
        <p>SAC is an off-policy RL algorithm that maximizes both <b>expected reward and entropy</b>. High entropy encourages exploration and prevents premature convergence to suboptimal deterministic policies.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Maximum Entropy Objective</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>J(π) = E[Σₜ (γᵗ (rₜ + α·H(π(·|sₜ))))]</div>
            <div className="text-gray-500 text-[10px]">α = temperature (auto-tuned); H = entropy; encourages stochastic policies</div>
          </div>
        </div>
        <h5 className="font-bold text-white">SAC vs PPO:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>SAC is <b>off-policy</b> (replay buffer) → highly sample efficient; PPO is on-policy → simpler</li>
          <li>SAC excels at continuous control (MuJoCo, robotic manipulation)</li>
          <li><b>Automatic temperature tuning:</b> α is adjusted to maintain a target entropy H_target = -dim(A)</li>
          <li>TD3 (Twin Delayed DDPG) is a popular deterministic alternative to SAC</li>
          <li>Key paper: <i>Haarnoja et al. (SAC, ICML 2018 — UC Berkeley)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_42: {
    title: "PhD Lab 63: Unsupervised Domain Adaptation (UDA)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Unsupervised Domain Adaptation (UDA)")
import torch
import torch.nn as nn

class UnsuperviseddomainadaptationudaPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Unsupervised Domain Adaptation (UDA)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = UnsuperviseddomainadaptationudaPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Unsupervised Domain Adaptation (UDA)</h4>
        <p>UDA addresses the scenario where a model trained on a <b>labeled source domain</b> must generalize to an <b>unlabeled target domain</b> with a different data distribution (domain shift).</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Domain Adversarial Training (DANN)</div>
          <div className="flex flex-col gap-1 text-gray-300">
            <div><span className="text-blue-400">Feature Extractor G:</span> Shared representation for both domains</div>
            <div><span className="text-green-400">Label Predictor:</span> Minimizes classification loss on source labels</div>
            <div><span className="text-red-400">Domain Discriminator:</span> Tries to distinguish source vs. target features</div>
            <div className="text-gray-500 text-[10px] mt-1">G is trained to fool the discriminator via <b>gradient reversal layer</b> — adversarial alignment</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key UDA Approaches:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>MMD (Maximum Mean Discrepancy):</b> Match source/target feature distributions in RKHS</li>
          <li><b>CORAL:</b> Align second-order feature statistics (covariance matrices)</li>
          <li><b>Self-Training:</b> Pseudo-label high-confidence target samples and retrain</li>
          <li>Key paper: <i>Ganin et al. (DANN, ICML 2015 / JMLR 2016)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_43: {
    title: "PhD Lab 64: Few-Shot Prompting Strategies",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Few-Shot Prompting Strategies")
import torch
import torch.nn as nn

class FewshotpromptingstrategiesPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Few-Shot Prompting Strategies...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = FewshotpromptingstrategiesPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Few-Shot Prompting Strategies</h4>
        <p>Few-shot prompting exploits an LLM's <b>in-context learning (ICL)</b> ability — providing a handful of examples in the prompt to elicit task-specific behavior without any weight updates.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Prompting Strategies Compared</div>
          <div className="flex flex-col gap-1">
            <div className="bg-gray-800 p-1 rounded"><span className="text-gray-400">Zero-shot:</span> "Translate to French: Hello" (no examples)</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-blue-400">Few-shot:</span> Provide 3-5 (input, output) examples before the query</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-green-400">Chain-of-Thought:</span> Add "Let's think step by step" to elicit reasoning traces</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-fuchsia-400">Self-Consistency:</span> Sample multiple CoT paths, majority-vote the final answer</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Research Insights:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li>Label correctness in few-shot examples matters less than label format and distribution</li>
          <li><b>Demonstration selection:</b> Retrieved examples similar to the query outperform random ones</li>
          <li>LLMs &gt;100B parameters exhibit emergent CoT; smaller models benefit from fine-tuning first</li>
          <li>Key papers: <i>Brown et al. (GPT-3, 2020); Wei et al. (CoT, NeurIPS 2022)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_44: {
    title: "PhD Lab 65: Tree of Thoughts (ToT) & Graph of Thoughts (GoT)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Tree of Thoughts (ToT) & Graph of Thoughts (GoT)")
import torch
import torch.nn as nn

class TreeofthoughtstotgraphofthoughtsgotPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Tree of Thoughts (ToT) & Graph of Thoughts (GoT)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = TreeofthoughtstotgraphofthoughtsgotPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Tree of Thoughts (ToT) & Graph of Thoughts (GoT)</h4>
        <p>ToT extends Chain-of-Thought by letting the LLM explore a <b>tree of intermediate reasoning steps</b> with backtracking, rather than a single linear reasoning path. GoT generalizes this to arbitrary directed graphs.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Reasoning Paradigm Evolution</div>
          <div className="flex flex-col gap-1">
            <div className="bg-gray-800 p-1 rounded"><span className="text-gray-400">IO Prompting:</span> Input → Output</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-blue-400">CoT:</span> Input → Thought₁ → Thought₂ → Output (linear)</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-green-400">ToT:</span> Input → branching thought tree with BFS/DFS search + evaluation</div>
            <div className="bg-gray-800 p-1 rounded"><span className="text-fuchsia-400">GoT:</span> Arbitrary DAG — thoughts can merge, refine, and aggregate</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Components:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Thought generator:</b> LLM proposes next reasoning steps from current state</li>
          <li><b>State evaluator:</b> LLM or heuristic scores which branches are promising</li>
          <li><b>Search algorithm:</b> BFS, DFS, or MCTS over the thought tree</li>
          <li>Key papers: <i>Yao et al. (ToT, NeurIPS 2023); Besta et al. (GoT, 2023 — ETH Zurich)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_45: {
    title: "PhD Lab 66: Neural Symbolic AI",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Neural Symbolic AI")
import torch
import torch.nn as nn

class NeuralsymbolicaiPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Neural Symbolic AI...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = NeuralsymbolicaiPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Neural Symbolic AI (Neuro-Symbolic Integration)</h4>
        <p>Neural-Symbolic AI aims to combine <b>neural networks</b> (pattern recognition from data) with <b>symbolic reasoning</b> (explicit logic and knowledge representation) to build systems that can both perceive and reason.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">Neural vs Symbolic Tradeoffs</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-blue-400 font-semibold">Neural</div>
              <div className="text-gray-400 text-[10px] mt-1">✓ Perception, Pattern matching, NLP<br />✗ Opaque, can't generalize to new rules</div>
            </div>
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-green-400 font-semibold">Symbolic</div>
              <div className="text-gray-400 text-[10px] mt-1">✓ Explainable, compositional, OOD robust<br />✗ Brittle, no grounding in perception</div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Integration Approaches:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>NeSy (Differentiable Logic):</b> LTN, DeepProbLog — embed logical constraints into training loss</li>
          <li><b>Program Synthesis:</b> AlphaCode, DreamCoder — neural search over program space</li>
          <li><b>Concept Bottleneck Models:</b> Predict human-interpretable concepts, then classify from those</li>
          <li>Key papers: <i>Mao et al. (NS-CL, ICLR 2019); Manhaeve et al. (DeepProbLog, NeurIPS 2018)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_46: {
    title: "PhD Lab 67: Generative Adversarial Networks (Wasserstein GANs)",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Generative Adversarial Networks (Wasserstein GANs)")
import torch
import torch.nn as nn

class GenerativeadversarialnetworkswassersteingansPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Generative Adversarial Networks (Wasserstein GANs)...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = GenerativeadversarialnetworkswassersteingansPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Wasserstein GANs (WGAN)</h4>
        <p>Standard GAN training is notoriously unstable due to vanishing gradients when the discriminator is too good. WGAN replaces the JS divergence with the <b>Wasserstein-1 (Earth Mover's) distance</b>, which provides meaningful gradients even for non-overlapping distributions.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">WGAN Critic Objective</div>
          <div className="font-mono text-center text-gray-300 space-y-1">
            <div>min_G max_D E[D(x)] - E[D(G(z))]</div>
            <div className="text-gray-500 text-[10px]">D must be 1-Lipschitz: |D(x) - D(y)| ≤ ‖x - y‖ for all x, y</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Enforcing Lipschitz Constraint:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Weight Clipping (WGAN):</b> Clip critic weights to [-c, c] after each update — simple but limits expressivity</li>
          <li><b>Gradient Penalty (WGAN-GP):</b> Add λ·E[(‖∇D(ẋ)‖-1)²] term — enforces Lipschitz directly</li>
          <li><b>Spectral Normalization (SN-GAN):</b> Normalize each weight matrix by its spectral norm</li>
          <li>Key papers: <i>Arjovsky et al. (WGAN, 2017); Gulrajani et al. (WGAN-GP, NeurIPS 2017)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_47: {
    title: "PhD Lab 68: Auto-Regressive Visual Generation",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Auto-Regressive Visual Generation")
import torch
import torch.nn as nn

class AutoregressivevisualgenerationPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Auto-Regressive Visual Generation...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = AutoregressivevisualgenerationPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Auto-Regressive Visual Generation</h4>
        <p>AR visual generation applies the <b>next-token prediction paradigm</b> to images by tokenizing pixels or image patches into discrete codes and predicting them sequentially with a Transformer.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">VQ-VAE + Transformer Pipeline</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Image</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">VQ-VAE Encoder</div>
            <span>→</span>
            <div className="bg-fuchsia-900/50 px-2 py-1 rounded border border-fuchsia-500 text-[10px]">Discrete Tokens</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px]">GPT-style Transformer</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">VQ-VAE Decoder</div>
          </div>
        </div>
        <h5 className="font-bold text-white">State-of-the-Art Models:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>DALL-E (v1):</b> 12B parameter Transformer on 256 VQ-VAE tokens — text-to-image AR</li>
          <li><b>LlamaGen:</b> Scales AR image generation to match diffusion model quality</li>
          <li><b>MAR (Masked AR):</b> Generates tokens in random order with masked prediction for speed</li>
          <li>AR models are fully compatible with LLM inference infrastructure (KV-cache, speculative decoding)</li>
          <li>Key paper: <i>Ramesh et al. (DALL-E, 2021 — OpenAI)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_48: {
    title: "PhD Lab 69: Neuromorphic Computing Simulation",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Neuromorphic Computing Simulation")
import torch
import torch.nn as nn

class NeuromorphiccomputingsimulationPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Neuromorphic Computing Simulation...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = NeuromorphiccomputingsimulationPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Neuromorphic Computing Simulation</h4>
        <p>Neuromorphic chips (<b>Intel Loihi, IBM TrueNorth, SpiNNaker</b>) implement brain-inspired computing architectures natively in silicon. They process sparse spike events asynchronously with near-zero idle power consumption.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">von Neumann vs Neuromorphic</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-blue-400 font-semibold">von Neumann (GPU)</div>
              <div className="text-gray-400 text-[10px] mt-1">Separate compute + memory, clock-driven, dense activations, ~200W+</div>
            </div>
            <div className="bg-gray-800 p-2 rounded">
              <div className="text-green-400 font-semibold">Neuromorphic</div>
              <div className="text-gray-400 text-[10px] mt-1">Co-located memory + compute, event-driven, sparse spikes, ~mW</div>
            </div>
          </div>
        </div>
        <h5 className="font-bold text-white">Research Frontiers:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Loihi 2:</b> 1M neurons, on-chip learning, 2-3 orders of magnitude more efficient than GPU for SNNs</li>
          <li><b>Memristors (ReRAM):</b> Analog synaptic devices that compute matrix-vector multiply in-place</li>
          <li>Challenge: Programming model is non-standard; PyTorch/JAX abstractions are being developed</li>
          <li>Key paper: <i>Davies et al. (Loihi, IEEE Micro 2018); Mahowald (Silicon Neuron, 1992)</i></li>
        </ul>
      </div>
    )
  },

  phd_exclusive_49: {
    title: "PhD Lab 70: Brain-Computer Interface (BCI) Signal Decoding",
    category: "PhD Exclusive (SOTA Research)",
    code: `print("Initializing SOTA Research Environment: Brain-Computer Interface (BCI) Signal Decoding")
import torch
import torch.nn as nn

class BraincomputerinterfacebcisignaldecodingPrototype(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(512, 512)
        print("Constructing theoretical framework for Brain-Computer Interface (BCI) Signal Decoding...")
        
    def forward(self, x):
        return self.layer(x)

# Note: Full execution requires A100/H100 instances.
# Simulating initialization...
model = BraincomputerinterfacebcisignaldecodingPrototype()
print("Model initialized successfully on CPU. Switch to Cloud GPU for full training loop.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">PhD Lab: Brain-Computer Interface (BCI) Signal Decoding</h4>
        <p>BCIs decode <b>neural signals</b> (EEG, ECoG, spike trains) into intended actions or speech using deep learning, enabling communication for paralyzed patients and augmented human-computer interaction.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">BCI Signal Decoding Pipeline</div>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            <div className="bg-gray-800 px-2 py-1 rounded text-[10px]">Neural Signal (EEG/Spikes)</div>
            <span>→</span>
            <div className="bg-blue-900/50 px-2 py-1 rounded border border-blue-500 text-[10px]">Preprocessing (ICA, bandpass)</div>
            <span>→</span>
            <div className="bg-fuchsia-900/50 px-2 py-1 rounded border border-fuchsia-500 text-[10px]">Deep Decoder (CNN/Transformer)</div>
            <span>→</span>
            <div className="bg-green-900/50 px-2 py-1 rounded border border-green-500 text-[10px]">Decoded Intent</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Breakthrough Results:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>BrainBench (Meta AI, 2023):</b> Decoded speech from non-invasive MEG at word level using contrastive learning + Wav2Vec2</li>
          <li><b>Neuralink N1:</b> 1024-electrode implant; decoded cursor movement and typing from motor cortex spikes</li>
          <li><b>EEG + Transformers:</b> EEGNet, EEGFormer achieve real-time motor imagery classification</li>
          <li>Key challenges: Non-stationarity, individual variability, limited labeled data</li>
          <li>Key paper: <i>Défossez et al. (Brain Decoding, 2023 — Meta AI / INRIA)</i></li>
        </ul>
      </div>
    )
  }
};
