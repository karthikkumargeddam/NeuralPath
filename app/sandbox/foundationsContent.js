import React from 'react';

export const foundationsContent = {
  foundations_week_1: {
    title: "Week 1: Python for Data Analysis",
    category: "AI Foundations (B.Tech)",
    code: `print("Initializing Foundations Lab: Python for Data Analysis")
import numpy as np
import pandas as pd

# 1. NumPy: Fast Numerical Computing
print("\\n--- NumPy ---")
# Create a 3x3 matrix of random weights
weights = np.random.randn(3, 3)
print(f"Random Weights Matrix:\\n{weights}")
print(f"Matrix Shape: {weights.shape}")
print(f"Matrix Mean: {np.mean(weights):.4f}")

# 2. Pandas: Data Manipulation
print("\\n--- Pandas ---")
# Simulate a dataset of housing prices
data = {
    'Area (sq ft)': [1200, 1500, 1800, 2200],
    'Bedrooms': [2, 3, 3, 4],
    'Price ($)': [250000, 320000, 380000, 450000]
}
df = pd.DataFrame(data)
print("Housing Dataset:")
print(df)

# Feature Engineering: Price per sq ft
df['Price/SqFt'] = df['Price ($)'] / df['Area (sq ft)']
print("\\nAfter Feature Engineering:")
print(df)`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 1: Python for Data Analysis</h4>
        <p>Before you can build Artificial Intelligence, you need to know how to handle Data. AI models don't eat raw Excel files; they consume raw mathematical vectors and matrices.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-blue-400 font-bold mb-2">The Essential Trinity</div>
          <ul className="space-y-2">
             <li className="bg-gray-800 p-2 rounded border border-gray-600">
               <span className="text-white font-bold">1. NumPy:</span> The backbone of AI. It provides N-dimensional arrays (tensors) that are heavily optimized in C/C++, making math operations exponentially faster than standard Python lists.
             </li>
             <li className="bg-gray-800 p-2 rounded border border-gray-600">
               <span className="text-white font-bold">2. Pandas:</span> Your data manipulation powerhouse. It allows you to load CSVs, clean missing data, and engineer new features (columns) for your model.
             </li>
             <li className="bg-gray-800 p-2 rounded border border-gray-600">
               <span className="text-white font-bold">3. Matplotlib/Seaborn:</span> If you can't visualize your data, you are flying blind. These libraries let you plot distributions and find correlations visually.
             </li>
          </ul>
        </div>
      </div>
    )
  },

  foundations_week_2: {
    title: "Week 2: Linear Algebra (Vectors & Matrices)",
    category: "AI Foundations (B.Tech)",
    code: `print("Initializing Foundations Lab: Linear Algebra")
import numpy as np

# A Vector is just an array of numbers representing a point in space
vector_a = np.array([2, 4])
vector_b = np.array([3, 1])

# 1. Vector Addition
print(f"Vector Addition: {vector_a + vector_b}")

# 2. The Dot Product (How similar are two vectors?)
dot_product = np.dot(vector_a, vector_b)
print(f"Dot Product: {dot_product}")
# Math: (2 * 3) + (4 * 1) = 6 + 4 = 10

# 3. Matrix Multiplication (The core of Neural Networks)
# Imagine 2 inputs going into 3 hidden neurons
inputs = np.array([[1.0, 2.0]]) # 1x2 Matrix
weights = np.array([
    [0.2, 0.8, -0.5],
    [0.5, -0.91, 0.26]
]) # 2x3 Matrix

print(f"\\nInputs Shape: {inputs.shape}")
print(f"Weights Shape: {weights.shape}")

# Matrix multiplication
outputs = np.dot(inputs, weights)
print(f"\\nOutputs Shape: {outputs.shape}")
print(f"Output Values: {outputs}")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 2: Linear Algebra</h4>
        <p>Linear algebra is the language of machine learning. Deep learning is essentially just doing billions of matrix multiplications very quickly on a GPU.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs text-center">
          <div className="text-purple-400 font-bold mb-2">Matrix Multiplication</div>
          <p className="text-gray-400 mb-2">When data passes through a layer of a neural network, it is multiplied by a weight matrix.</p>
          <div className="bg-gray-800 p-2 rounded font-mono text-[10px] text-purple-300 border border-gray-600 inline-block">
            Output = Input_Matrix × Weight_Matrix + Bias_Vector
          </div>
          <p className="mt-2 text-[10px] text-gray-500">Understanding shapes (e.g., [1x2] × [2x3] = [1x3]) is the most important debugging skill in deep learning.</p>
        </div>
      </div>
    )
  },

  foundations_week_3: {
    title: "Week 3: Calculus & Optimization",
    category: "AI Foundations (B.Tech)",
    code: `print("Initializing Foundations Lab: Calculus & Optimization")
import numpy as np

# A simple parabola: y = x^2 (We want to find the minimum)
def f(x):
    return x**2

# The derivative (slope): y' = 2x
def df(x):
    return 2 * x

# Gradient Descent Algorithm
x = 5.0 # Random starting point
learning_rate = 0.1
epochs = 15

print(f"Starting at x = {x:.4f}, f(x) = {f(x):.4f}\\n")

for i in range(epochs):
    # 1. Calculate the gradient (slope) at current position
    gradient = df(x)
    
    # 2. Take a step in the OPPOSITE direction of the gradient
    step = learning_rate * gradient
    x = x - step
    
    print(f"Epoch {i+1:02d} | x = {x:.4f} | f(x) = {f(x):.4f} | Gradient = {gradient:.4f}")

print("\\nWe found the minimum! (x = 0)")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 3: Calculus & Optimization</h4>
        <p>If Linear Algebra is how neural networks are structured, Calculus is how they learn.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-emerald-400 font-bold mb-2">Gradient Descent</div>
          <p className="text-gray-400 mb-2">Imagine you are blindfolded on a mountain and want to find the lowest valley. You feel the slope of the ground (the derivative) with your feet, and take a step downhill.</p>
          <ul className="space-y-2 mt-2">
            <li><span className="text-emerald-300">Learning Rate:</span> The size of your step. Too big, and you bounce around. Too small, and it takes forever.</li>
            <li><span className="text-emerald-300">Derivatives:</span> Calculus tells us exactly how much a small change in our input will change our output.</li>
          </ul>
        </div>
      </div>
    )
  },

  foundations_week_4: {
    title: "Week 4: Statistics & Data Distributions",
    category: "AI Foundations (B.Tech)",
    code: `print("Initializing Foundations Lab: Statistics")
import numpy as np

# Generate a Normal (Gaussian) Distribution of heights (in cm)
# Mean = 170cm, Standard Deviation = 10cm, 1000 samples
heights = np.random.normal(loc=170, scale=10, size=1000)

print(f"--- Dataset Statistics ---")
print(f"Mean (Average): {np.mean(heights):.2f} cm")
print(f"Median (Middle): {np.median(heights):.2f} cm")
print(f"Standard Deviation: {np.std(heights):.2f} cm")
print(f"Min: {np.min(heights):.2f} cm | Max: {np.max(heights):.2f} cm")

# Normalization (Z-Score)
# Machine learning models perform much better when data is normalized!
normalized_heights = (heights - np.mean(heights)) / np.std(heights)

print(f"\\n--- After Z-Score Normalization ---")
print(f"New Mean: {np.mean(normalized_heights):.4f} (Close to 0)")
print(f"New Std Dev: {np.std(normalized_heights):.4f} (Close to 1)")
print("Data is now centered and scaled properly for an AI model.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 4: Statistics & Data Preprocessing</h4>
        <p>Garbage In = Garbage Out. If your data is skewed, unscaled, or biased, your AI model will fail regardless of how advanced the architecture is.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-orange-400 font-bold mb-2">Why Normalize?</div>
          <p className="text-gray-400 mb-2">Imagine predicting house prices using Area (e.g., 2000 sq ft) and Age (e.g., 5 years). The Area numbers are much larger than Age. An AI model might accidentally think Area is more important just because the numbers are bigger.</p>
          <div className="bg-gray-800 p-2 rounded border border-gray-600 text-[10px] text-gray-300">
            Z-Score Normalization scales all features so they have a mean of 0 and a standard deviation of 1. This puts all features on an equal playing field.
          </div>
        </div>
      </div>
    )
  }
};
