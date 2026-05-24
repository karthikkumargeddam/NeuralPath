import React from 'react';

export const deepLearningContent = {
  dl_week_1: {
    title: "Week 1: Multi-Layer Perceptrons & Backpropagation Math",
    category: "Deep Learning (M.Tech)",
    code: `print("Initializing Deep Learning Lab: MLPs & Backprop")
import torch
import torch.nn as nn

class CustomMLP(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super().__init__()
        # Weights initialized randomly
        self.w1 = nn.Parameter(torch.randn(input_dim, hidden_dim) * 0.1)
        self.b1 = nn.Parameter(torch.zeros(hidden_dim))
        
        self.w2 = nn.Parameter(torch.randn(hidden_dim, output_dim) * 0.1)
        self.b2 = nn.Parameter(torch.zeros(output_dim))
        
    def relu(self, x):
        return torch.max(torch.zeros_like(x), x)
        
    def forward(self, x):
        print("Forward Pass: Calculating activations...")
        z1 = torch.matmul(x, self.w1) + self.b1
        a1 = self.relu(z1)
        
        z2 = torch.matmul(a1, self.w2) + self.b2
        return z2

model = CustomMLP(2, 4, 1)
x = torch.tensor([[0.5, -1.2]]) # Dummy input
out = model(x)
print(f"Network Output: {out.item():.4f}")

# Backprop Mock
print("\\nBackpropagation Phase:")
print("1. Calculate Loss (e.g. MSE)")
print("2. Compute Gradients: dL/dw2, dL/db2 using Chain Rule")
print("3. Backpropagate error to hidden layer: dL/da1")
print("4. Update weights using Gradient Descent: w = w - learning_rate * dL/dw")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 1: Multi-Layer Perceptrons & Backprop</h4>
        <p>The foundation of all Deep Learning is the <b>Multi-Layer Perceptron (MLP)</b>. It consists of an input layer, hidden layers, and an output layer. But how does it actually learn? Through a calculus algorithm called <b>Backpropagation</b>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs text-center">
          <div className="text-blue-400 font-bold mb-2">The Chain Rule of Calculus</div>
          <p className="text-gray-400 mb-2">How much did a specific weight contribute to the final error?</p>
          <div className="bg-gray-800 p-2 rounded font-mono text-[10px] text-green-400 border border-gray-600 inline-block">
            ∂Loss / ∂w = (∂Loss / ∂Output) * (∂Output / ∂Hidden) * (∂Hidden / ∂w)
          </div>
          <p className="mt-2 text-[10px] text-gray-500">By calculating this derivative for every weight, we know exactly which direction to adjust them to minimize the loss!</p>
        </div>
        <h5 className="font-bold text-white">Key Concepts:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Activation Functions (ReLU, Sigmoid):</b> Without these, an MLP is just a giant linear regression model. Activations introduce non-linearity, allowing the network to learn complex shapes.</li>
          <li><b>Gradient Descent:</b> The process of taking steps down the error mountain using the gradients calculated by backprop.</li>
        </ul>
      </div>
    )
  },

  dl_week_2: {
    title: "Week 2: Deep Networks Optimization (Adam, Batch Norm, Dropout)",
    category: "Deep Learning (M.Tech)",
    code: `print("Initializing Deep Learning Lab: Network Optimization")
import torch
import torch.nn as nn
import torch.optim as optim

# Defining an optimized network
class OptimizedNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer1 = nn.Linear(128, 64)
        self.bn1 = nn.BatchNorm1d(64) # Batch Normalization
        self.drop = nn.Dropout(p=0.5) # Dropout
        self.layer2 = nn.Linear(64, 10)
        
    def forward(self, x):
        x = self.layer1(x)
        x = self.bn1(x) # Stabilizes training by normalizing batch
        x = torch.relu(x)
        x = self.drop(x) # Prevents overfitting
        return self.layer2(x)

model = OptimizedNet()
# Adam Optimizer incorporates momentum and adaptive learning rates
optimizer = optim.Adam(model.parameters(), lr=0.001)

print("Network built with Batch Normalization and Dropout.")
print("Optimizer selected: Adam (Adaptive Moment Estimation)")
print("These techniques allow training of ultra-deep networks without vanishing gradients or overfitting!")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 2: Deep Networks Optimization</h4>
        <p>If you stack 50 layers in an MLP, it likely won't learn. Gradients will vanish to zero or explode to infinity. We need modern optimization techniques to make deep learning actually work.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-orange-400 font-bold mb-2">The Holy Trinity of Optimization</div>
          <ul className="space-y-2">
             <li className="bg-gray-800 p-2 rounded border border-gray-600">
               <span className="text-white font-bold">1. Adam Optimizer:</span> Better than standard SGD. It keeps a running average of past gradients (momentum) and adjusts the learning rate for each weight individually.
             </li>
             <li className="bg-gray-800 p-2 rounded border border-gray-600">
               <span className="text-white font-bold">2. Batch Normalization:</span> Standardizes the inputs to a layer for each mini-batch. Prevents internal covariate shift and dramatically speeds up training.
             </li>
             <li className="bg-gray-800 p-2 rounded border border-gray-600">
               <span className="text-white font-bold">3. Dropout:</span> Randomly "turns off" a percentage of neurons during training. This prevents the network from relying too heavily on any single neuron, preventing overfitting.
             </li>
          </ul>
        </div>
      </div>
    )
  },

  dl_week_3: {
    title: "Week 3: Computer Vision with Convolutional Neural Networks (CNNs)",
    category: "Deep Learning (M.Tech)",
    code: `print("Initializing Deep Learning Lab: CNNs")
import torch
import torch.nn as nn

class SimpleCNN(nn.Module):
    def __init__(self):
        super().__init__()
        # 3 input channels (RGB), 16 output channels (filters), 3x3 kernel
        self.conv1 = nn.Conv2d(in_channels=3, out_channels=16, kernel_size=3, padding=1)
        self.pool = nn.MaxPool2d(kernel_size=2, stride=2)
        
    def forward(self, x):
        # x shape: [Batch, Channels, Height, Width]
        print(f"Input image shape: {x.shape}")
        
        # Apply Convolution
        x = self.conv1(x)
        x = torch.relu(x)
        print(f"After Conv2D (16 filters extracting features): {x.shape}")
        
        # Apply Pooling
        x = self.pool(x)
        print(f"After Max Pooling (halved resolution): {x.shape}")
        return x

model = SimpleCNN()
dummy_image = torch.randn(1, 3, 224, 224) # 1 image, RGB, 224x224
out = model(dummy_image)`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 3: Convolutional Neural Networks (CNNs)</h4>
        <p>Feeding a 1-Megapixel image into an MLP requires 1 million inputs per neuron. It's too expensive and ignores spatial structure (pixels close to each other are related). <b>CNNs</b> solve this using moving filters.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs text-center">
          <div className="text-emerald-400 font-bold mb-2">How Convolutions Work</div>
          <p className="text-gray-400 mb-2">A small grid of weights (e.g., 3x3) slides across the image, doing element-wise multiplication.</p>
          <div className="flex justify-center items-center gap-4 text-gray-300">
            <div className="w-12 h-12 bg-gray-800 border border-gray-600 grid grid-cols-3">
               {[...Array(9)].map((_, i) => <div key={i} className="border border-gray-700"></div>)}
            </div>
            <span className="text-emerald-400">×</span>
            <div className="w-12 h-12 bg-emerald-900/40 border border-emerald-500/50 grid grid-cols-3">
               {[...Array(9)].map((_, i) => <div key={i} className="border border-emerald-700/30"></div>)}
            </div>
            <span className="text-emerald-400">=</span>
            <div className="w-4 h-4 bg-gray-300 text-black flex items-center justify-center font-bold text-[8px]">1</div>
          </div>
          <p className="mt-2 text-[10px] text-gray-500">Early layers learn edges. Deep layers learn faces and objects.</p>
        </div>
      </div>
    )
  },

  dl_week_4: {
    title: "Week 4: Recurrent Neural Networks (RNNs) & LSTMs",
    category: "Deep Learning (M.Tech)",
    code: `print("Initializing Deep Learning Lab: LSTMs")
import torch
import torch.nn as nn

class LSTMModel(nn.Module):
    def __init__(self, vocab_size, embedding_dim, hidden_dim):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, embedding_dim)
        
        # Long Short-Term Memory cell
        # Solves the vanishing gradient problem of standard RNNs
        self.lstm = nn.LSTM(embedding_dim, hidden_dim, batch_first=True)
        self.fc = nn.Linear(hidden_dim, 2) # Binary classification (e.g. Sentiment)
        
    def forward(self, x):
        embedded = self.embedding(x)
        # lstm_out contains outputs for all time steps
        # hidden contains the final hidden state and cell state
        lstm_out, (hidden, cell) = self.lstm(embedded)
        
        # We use the final hidden state for classification
        final_state = hidden[-1] 
        return self.fc(final_state)

model = LSTMModel(vocab_size=1000, embedding_dim=64, hidden_dim=128)
# Batch of 2 sentences, 5 words each
sequence = torch.tensor([[12, 45, 99, 10, 3], [5, 23, 1, 88, 41]]) 
out = model(sequence)
print(f"LSTM Processed Sequence! Output shape: {out.shape}")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 4: Sequence Modeling with LSTMs</h4>
        <p>Text, audio, and stock prices are sequential data. A standard MLP takes fixed-size input and has no concept of "time." <b>Recurrent Neural Networks (RNNs)</b> fix this by maintaining a hidden state (memory) that is passed from one time-step to the next.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-fuchsia-400 font-bold mb-2">The LSTM Cell</div>
          <p className="text-gray-400 mb-2">Standard RNNs forget early information due to vanishing gradients. LSTMs use "Gates" to control memory flow.</p>
          <ul className="space-y-1">
            <li><span className="text-fuchsia-300">Forget Gate:</span> Decides what information from the past to throw away.</li>
            <li><span className="text-fuchsia-300">Input Gate:</span> Decides what new information from the current step to store.</li>
            <li><span className="text-fuchsia-300">Output Gate:</span> Decides what part of the memory to output as the current prediction.</li>
          </ul>
        </div>
      </div>
    )
  },

  dl_week_5: {
    title: "Week 5: Framework Mastery in PyTorch",
    category: "Deep Learning (M.Tech)",
    code: `print("Initializing Deep Learning Lab: PyTorch Mastery")
import torch
from torch.utils.data import Dataset, DataLoader

# 1. Custom Dataset
class MyDataset(Dataset):
    def __init__(self):
        self.x = torch.randn(100, 10)
        self.y = torch.randint(0, 2, (100,))
        
    def __len__(self): return 100
    def __getitem__(self, idx): return self.x[idx], self.y[idx]

loader = DataLoader(MyDataset(), batch_size=16, shuffle=True)

# 2. Training Loop Architecture
print("Standard PyTorch Training Loop:")
print("for epoch in range(epochs):")
print("    for batch_x, batch_y in loader:")
print("        optimizer.zero_grad() # Clear old gradients")
print("        outputs = model(batch_x) # Forward pass")
print("        loss = criterion(outputs, batch_y) # Calculate Error")
print("        loss.backward() # Backpropagate to find gradients")
print("        optimizer.step() # Update weights")

print("\\nPyTorch is imperative and dynamic, making debugging incredibly easy compared to static graph frameworks!")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 5: Framework Mastery in PyTorch</h4>
        <p>While understanding the math is crucial, building real-world AI requires mastering the frameworks. <b>PyTorch</b> is the undisputed king of AI research and is rapidly taking over production.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <ul className="list-disc pl-5 space-y-1 text-gray-400">
            <li><b>Dynamic Computation Graphs:</b> PyTorch builds the graph on the fly as operations occur. This allows you to use standard Python `if` and `for` loops inside your neural networks!</li>
            <li><b>Tensors:</b> The core data structure. Like NumPy arrays, but they can seamlessly move to the GPU (`tensor.to('cuda')`) and automatically track gradients for backprop (`requires_grad=True`).</li>
            <li><b>Dataloaders:</b> Essential for feeding massive datasets into the GPU in parallel, handling shuffling, batching, and multiprocessing automatically.</li>
          </ul>
        </div>
      </div>
    )
  },

  dl_week_6: {
    title: "Week 6: Autoencoders & Latent Space Representation",
    category: "Deep Learning (M.Tech)",
    code: `print("Initializing Deep Learning Lab: Autoencoders")
import torch
import torch.nn as nn

class Autoencoder(nn.Module):
    def __init__(self):
        super().__init__()
        # Encoder: Compresses 784 dims (28x28 image) down to 32 dims
        self.encoder = nn.Sequential(
            nn.Linear(784, 128),
            nn.ReLU(),
            nn.Linear(128, 32) # LATENT SPACE / BOTTLENECK
        )
        
        # Decoder: Reconstructs the 784 dims from the 32 dims
        self.decoder = nn.Sequential(
            nn.Linear(32, 128),
            nn.ReLU(),
            nn.Linear(128, 784),
            nn.Sigmoid()
        )
        
    def forward(self, x):
        latent_vector = self.encoder(x)
        reconstruction = self.decoder(latent_vector)
        return reconstruction, latent_vector

model = Autoencoder()
image = torch.rand(1, 784)
recon, latent = model(image)

print(f"Original Data Shape: {image.shape}")
print(f"Compressed Latent Shape: {latent.shape}")
print(f"Reconstructed Data Shape: {recon.shape}")
print("The bottleneck forces the network to learn the most essential features of the data!")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 6: Autoencoders & Latent Space</h4>
        <p>An Autoencoder is a neural network trained to copy its input to its output. But there's a catch: it must pass the data through a tiny <b>bottleneck layer</b>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs text-center">
          <div className="text-pink-400 font-bold mb-2">The Latent Space</div>
          <div className="flex justify-between items-center gap-2">
            <div className="bg-gray-800 p-2 rounded">High-Res Image (784px)</div>
            <span className="text-pink-400">→ Encoder →</span>
            <div className="bg-pink-900/30 border border-pink-500 p-2 rounded text-pink-300 font-bold shadow-[0_0_10px_rgba(244,114,182,0.3)]">Latent Vector (32 floats)</div>
            <span className="text-pink-400">→ Decoder →</span>
            <div className="bg-gray-800 p-2 rounded">Reconstructed Image</div>
          </div>
          <p className="mt-2 text-[10px] text-gray-500">The 32 floats (latent space) contain the compressed "essence" or concept of the image.</p>
        </div>
        <h5 className="font-bold text-white mt-4">Why this matters:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Dimensionality Reduction:</b> Like PCA, but non-linear and much more powerful.</li>
          <li><b>Generative AI Precursor:</b> By understanding Latent Space, you are one step away from Variational Autoencoders (VAEs) and Stable Diffusion (which operates entirely in Latent Space!).</li>
        </ul>
      </div>
    )
  }
};
