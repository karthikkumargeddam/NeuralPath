import React from 'react';

export const cuttingEdgeContent = {
  week_1: {
    title: "Week 1: Attention Mechanisms & Transformers",
    category: "Cutting Edge (Beginner)",
    code: `print("Initializing Cutting Edge Lab: Transformer Attention")
import torch
import torch.nn as nn
import math

class SelfAttention(nn.Module):
    def __init__(self, d_model, heads):
        super().__init__()
        self.d_model = d_model
        self.heads = heads
        self.head_dim = d_model // heads
        
        self.q_proj = nn.Linear(d_model, d_model)
        self.k_proj = nn.Linear(d_model, d_model)
        self.v_proj = nn.Linear(d_model, d_model)
        self.out_proj = nn.Linear(d_model, d_model)
        
    def forward(self, x):
        B, SeqLen, D = x.size()
        
        # 1. Linear Projections
        Q = self.q_proj(x).view(B, SeqLen, self.heads, self.head_dim).transpose(1, 2)
        K = self.k_proj(x).view(B, SeqLen, self.heads, self.head_dim).transpose(1, 2)
        V = self.v_proj(x).view(B, SeqLen, self.heads, self.head_dim).transpose(1, 2)
        
        # 2. Scaled Dot-Product Attention
        scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(self.head_dim)
        attn_weights = torch.softmax(scores, dim=-1)
        
        # 3. Apply to Values
        out = torch.matmul(attn_weights, V)
        
        # 4. Output Projection
        out = out.transpose(1, 2).contiguous().view(B, SeqLen, D)
        return self.out_proj(out)

# Dummy sequence: Batch=1, SeqLen=10, d_model=256
dummy_seq = torch.randn(1, 10, 256)
attn = SelfAttention(d_model=256, heads=8)
output = attn(dummy_seq)
print(f"Self-Attention Output Shape: {output.shape}")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 1: Attention Mechanisms & Transformers</h4>
        <p>The "Attention Is All You Need" paper revolutionized AI by replacing RNNs with <b>Self-Attention</b>. This allows models to process entire sequences in parallel and directly model long-range dependencies.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs text-center">
          <div className="text-blue-400 font-bold mb-2">Q, K, V Matrix Mechanics</div>
          <p className="text-gray-400 mb-2">Attention(Q, K, V) = softmax(Q · Kᵀ / √d_k) · V</p>
          <div className="flex justify-center gap-4 text-gray-300">
            <div className="p-2 border border-gray-600 rounded"><b>Query (Q):</b> What am I looking for?</div>
            <div className="p-2 border border-gray-600 rounded"><b>Key (K):</b> What do I contain?</div>
            <div className="p-2 border border-gray-600 rounded"><b>Value (V):</b> The actual content.</div>
          </div>
        </div>
        <h5 className="font-bold text-white">Key Concepts:</h5>
        <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
          <li><b>Multi-Head Attention:</b> Running multiple attention operations in parallel to capture different types of relationships (e.g., grammar vs semantics).</li>
          <li><b>Positional Encoding:</b> Transformers don't process data sequentially. They need sine/cosine waves added to the input embeddings so they know word order.</li>
        </ul>
      </div>
    )
  },

  week_2: {
    title: "Week 2: LLMs & Mixture of Experts (MoE)",
    category: "Cutting Edge (Intermediate)",
    code: `print("Initializing Cutting Edge Lab: LLMs & MoE")
import torch
import torch.nn as nn
import torch.nn.functional as F

class SparseMoEBlock(nn.Module):
    def __init__(self, d_model, num_experts=4, top_k=2):
        super().__init__()
        self.top_k = top_k
        self.router = nn.Linear(d_model, num_experts)
        self.experts = nn.ModuleList([
            nn.Sequential(nn.Linear(d_model, d_model*2), nn.SiLU(), nn.Linear(d_model*2, d_model))
            for _ in range(num_experts)
        ])
        
    def forward(self, x):
        print("Routing tokens to the top-K specialized experts...")
        router_logits = self.router(x)
        routing_weights = F.softmax(router_logits, dim=-1)
        top_k_weights, top_k_indices = torch.topk(routing_weights, self.top_k, dim=-1)
        top_k_weights = top_k_weights / top_k_weights.sum(dim=-1, keepdim=True)
        
        print(f"Expert Routing Distribution: {top_k_indices.tolist()}")
        return x # Mock output

moe = SparseMoEBlock(256)
out = moe(torch.randn(1, 256))`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 2: Decoder-Only Architectures & MoE</h4>
        <p>Modern LLMs like GPT-3/4 drop the encoder and solely use the <b>Decoder</b> half of the Transformer for causal next-token prediction. To scale up efficiently, they use <b>Mixture of Experts (MoE)</b>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-lime-400 font-bold mb-2">Sparse Activation (MoE)</div>
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="bg-gray-800 px-4 py-2 rounded">Token: "E=mc²"</div>
            <span className="text-lime-400">↓ Router ↓</span>
            <div className="flex gap-2 justify-center w-full">
              <div className="bg-gray-800 p-2 rounded opacity-30">Expert 1 (Poetry)</div>
              <div className="bg-lime-900/40 p-2 rounded border border-lime-500/50">Expert 2 (Physics) - ACTIVE</div>
              <div className="bg-gray-800 p-2 rounded opacity-30">Expert 3 (Coding)</div>
            </div>
            <div className="text-[9px] text-gray-400">MoE saves compute by only activating relevant sub-networks per token.</div>
          </div>
        </div>
      </div>
    )
  },

  week_3: {
    title: "Week 3: PEFT (LoRA) & Alignment (RLHF / DPO)",
    category: "Cutting Edge (Intermediate)",
    code: `print("Initializing Cutting Edge Lab: LoRA & DPO")
import torch
import torch.nn as nn
import torch.nn.functional as F

class LoRALinear(nn.Module):
    def __init__(self, in_dim, out_dim, r=8, alpha=16):
        super().__init__()
        # Pre-trained frozen weights
        self.weight = nn.Parameter(torch.randn(out_dim, in_dim), requires_grad=False)
        
        # Low Rank Adapter (trainable)
        self.lora_A = nn.Parameter(torch.randn(r, in_dim))
        self.lora_B = nn.Parameter(torch.zeros(out_dim, r))
        self.scaling = alpha / r
        
    def forward(self, x):
        # Base forward
        base = F.linear(x, self.weight)
        # LoRA forward
        lora = F.linear(F.linear(x, self.lora_A), self.lora_B) * self.scaling
        return base + lora

print("LoRA Matrix A and B initialized. Frozen weights bypassed for efficient fine-tuning.")
lora_layer = LoRALinear(512, 512, r=4)
print(f"Trainable params reduced from 262,144 down to just {4*512*2}!")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 3: Parameter-Efficient Fine-Tuning & Alignment</h4>
        <p>Full-tuning a 70B parameter model is too expensive. <b>LoRA (Low-Rank Adaptation)</b> freezes the base model and injects tiny trainable rank-decomposition matrices.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-orange-400 font-bold mb-2">Alignment: DPO vs RLHF</div>
          <div className="flex flex-col gap-2">
            <div className="bg-gray-800 p-2 rounded"><b>RLHF:</b> Needs a separate Reward Model + unstable PPO loops.</div>
            <div className="bg-orange-900/20 p-2 rounded border border-orange-500/50"><b>DPO (Direct Preference Optimization):</b> Bypasses the reward model! Uses a simple math trick to directly apply contrastive loss to the LLM.</div>
          </div>
        </div>
      </div>
    )
  },

  week_4: {
    title: "Week 4: RAG & Vector Databases",
    category: "Cutting Edge (Intermediate)",
    code: `print("Initializing Cutting Edge Lab: Retrieval-Augmented Generation (RAG)")
import numpy as np

# Mocking a Vector Database (HNSW algorithm)
class SimpleVectorDB:
    def __init__(self):
        self.embeddings = []
        self.documents = []
        
    def add(self, text, vector):
        self.documents.append(text)
        self.embeddings.append(vector)
        
    def search(self, query_vec, top_k=1):
        # Cosine similarity
        similarities = [np.dot(query_vec, doc_vec) for doc_vec in self.embeddings]
        best_idx = np.argmax(similarities)
        return self.documents[best_idx]

db = SimpleVectorDB()
# Add enterprise documents
db.add("The company policy states 30 days of PTO.", np.array([0.9, 0.1, 0.0]))
db.add("The CEO is John Doe.", np.array([0.0, 0.8, 0.2]))

# Querying the DB
query = np.array([0.85, 0.15, 0.0]) # "How many days of PTO?"
retrieved_doc = db.search(query)
print(f"Retrieved Context for LLM: '{retrieved_doc}'")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 4: Retrieval-Augmented Generation (RAG)</h4>
        <p>LLMs hallucinate and lack private data. <b>RAG</b> solves this by embedding private documents into a <b>Vector Database</b> and retrieving the most semantically relevant text to inject into the LLM's prompt.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-emerald-400 font-bold mb-2">The RAG Pipeline</div>
          <div className="flex flex-col gap-2 text-center text-gray-400 font-bold">
             <div className="bg-gray-800 p-1 rounded">1. User Question</div>
             <span className="text-emerald-400">↓ (Embedding Model) ↓</span>
             <div className="bg-gray-800 p-1 rounded">2. Vector Representation [0.12, -0.44...]</div>
             <span className="text-emerald-400">↓ (Vector Database Search) ↓</span>
             <div className="bg-gray-800 p-1 rounded">3. Retrieved Chunk: "Company PTO is 30 days"</div>
             <span className="text-emerald-400">↓ (LLM Prompting) ↓</span>
             <div className="bg-emerald-900/30 p-1 rounded border border-emerald-500">4. LLM Answer: "You have 30 days of PTO."</div>
          </div>
        </div>
      </div>
    )
  },

  week_5: {
    title: "Week 5: Diffusion Models & Flow Matching",
    category: "Cutting Edge (Advanced)",
    code: `print("Initializing Cutting Edge Lab: Flow Matching & Generative Models")
import torch
import torch.nn as nn

class VectorFieldNetwork(nn.Module):
    def __init__(self, dim=64):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(dim + 1, 128), nn.SiLU(), nn.Linear(128, dim))
        
    def forward(self, x, t):
        t_expand = t.view(-1, 1).expand(-1, 1) if t.dim() == 0 else t.unsqueeze(-1)
        return self.net(torch.cat([x, t_expand], dim=-1))

print("Vector Field Network Initialized.")
print("Unlike Diffusion (curved random walks), Flow Matching maps noise to data in straight, deterministic ODE paths!")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 5: Diffusion & Flow Matching</h4>
        <p>Image synthesis relies on iteratively denoising images. While Diffusion simulates a noisy random walk (SDE), modern SOTA like <b>Flow Matching</b> (Sora, SD3) learns deterministic ODE vector fields for straighter paths and faster generation.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <ul className="list-disc pl-5 space-y-1 text-gray-400">
            <li><b>Diffusion:</b> Needs 20-50 steps of generation.</li>
            <li><b>Flow Matching / Rectified Flow:</b> Straight paths allow generation in 1-4 steps!</li>
            <li><b>CFG:</b> Classifier-Free Guidance pushes the generation toward the text prompt by extrapolating away from an empty prompt.</li>
          </ul>
        </div>
      </div>
    )
  },

  week_6: {
    title: "Week 6: Autonomous AI Agents (ReAct)",
    category: "Cutting Edge (Advanced)",
    code: `print("Initializing Cutting Edge Lab: ReAct Agent")

class Agent:
    def __init__(self):
        self.tools = {"calculate": lambda exp: eval(exp)}
        
    def run(self, prompt):
        print(f"Goal: {prompt}")
        print("Thought 1: I need to calculate 25 * 4.")
        print("Action 1: calculate('25 * 4')")
        obs = self.tools["calculate"]("25 * 4")
        print(f"Observation 1: {obs}")
        print(f"Thought 2: The answer is {obs}. I can finish now.")
        return f"Final Answer: {obs}"

agent = Agent()
result = agent.run("What is 25 times 4?")
print(f"\\nAgent Output: {result}")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 6: Autonomous Agents (ReAct)</h4>
        <p>Agents turn LLMs from passive chatbots into active problem solvers. The <b>ReAct (Reason + Act)</b> paradigm forces the LLM to output its "thoughts" before executing tools.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs text-center">
          <div className="text-fuchsia-400 font-bold mb-2">The ReAct Loop</div>
          <div className="flex justify-center gap-2">
            <span className="text-blue-400">Thought</span> &rarr;
            <span className="text-green-400">Action (Tool)</span> &rarr;
            <span className="text-yellow-400">Observation</span>
          </div>
          <p className="mt-2 text-[10px] text-gray-500">Loops until the Agent decides it has the final answer.</p>
        </div>
      </div>
    )
  },

  week_7: {
    title: "Week 7: Multi-Agent Architectures",
    category: "Cutting Edge (Advanced)",
    code: `print("Initializing Cutting Edge Lab: Multi-Agent Orchestration")

class Orchestrator:
    def __init__(self):
        print("Spawning Agent 1: Research Analyst")
        print("Spawning Agent 2: Technical Writer")
        
    def execute_workflow(self, topic):
        print(f"\\nWorkflow started for topic: {topic}")
        print("[Researcher]: Browsing internet for top papers...")
        print("[Researcher]: Passed notes to Writer.")
        print("[Writer]: Drafting comprehensive markdown report...")
        print("Workflow Complete!")

orch = Orchestrator()
orch.execute_workflow("Next-Gen Battery Tech")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 7: Multi-Agent Systems</h4>
        <p>Instead of one monolithic agent doing everything, frameworks like <b>CrewAI</b> and <b>AutoGen</b> orchestrate swarms of specialized agents that converse and debate with each other to solve tasks.</p>
        <ul className="list-disc pl-5 text-xs text-gray-400 mt-2 space-y-1">
          <li><b>Delegation:</b> A Manager agent can spin up worker agents to handle sub-tasks.</li>
          <li><b>Role-Playing:</b> Assigning specific personas ("Senior DevOps Engineer") forces the LLM to access specialized probability distributions.</li>
        </ul>
      </div>
    )
  },

  week_8: {
    title: "Week 8: MLOps & Speculative Decoding",
    category: "Cutting Edge (Expert)",
    code: `print("Initializing Cutting Edge Lab: Speculative Decoding & Quantization")
import torch

print("Applying 4-bit AWQ / GPTQ Quantization to model weights...")
print("Memory footprint reduced by 4x. VRAM usage optimized.")

def speculative_decoding_mock():
    print("Draft Model guesses 4 tokens: ['I', 'am', 'a', 'robot']")
    print("Target Model (Large) verifies all 4 tokens in 1 forward pass!")
    print("Speedup Achieved: 2.5x faster TTFT (Time-To-First-Token)")

speculative_decoding_mock()`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 8: MLOps & Scalable Deployment</h4>
        <p>Deploying LLMs requires extreme optimization. We use <b>Quantization (AWQ, GPTQ)</b> to compress weights to 4-bit or 8-bit, reducing VRAM costs drastically.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <div className="text-yellow-400 font-bold mb-2">Speculative Decoding</div>
          <p className="text-gray-400">Inference is memory-bandwidth bound. A tiny draft model quickly generates guesses, and the massive target model verifies them in parallel. This results in massive speedups with zero quality loss.</p>
        </div>
      </div>
    )
  },

  week_9: {
    title: "Week 9: Test-Time Compute (o1 Architecture)",
    category: "Cutting Edge (Expert)",
    code: `print("Initializing Cutting Edge Lab: Test-Time Compute (OpenAI o1)")
import random

def mcts_reasoning_rollout():
    print("Prompt: Solve a complex logic puzzle.")
    print("Generator Model proposes 3 possible reasoning paths...")
    
    paths = ["Path A: Sub-optimal", "Path B: Logical flaw", "Path C: Correct"]
    print("Process Reward Model (PRM) scores each step...")
    
    scores = {"Path A": 0.4, "Path B": 0.1, "Path C": 0.95}
    best_path = max(scores, key=scores.get)
    
    print(f"MCTS selects {best_path}. Generating final answer.")

mcts_reasoning_rollout()`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 9: Test-Time Compute Scaling</h4>
        <p>OpenAI's o1 architecture proves that scaling <b>Test-Time Compute</b> (giving the model more time to "think" before responding) yields massive breakthroughs in math and coding.</p>
        <ul className="list-disc pl-5 text-xs text-gray-400 mt-2 space-y-1">
          <li><b>Process Reward Models (PRMs):</b> Reward models trained to evaluate <i>intermediate</i> reasoning steps, not just the final answer.</li>
          <li><b>Search Algorithms:</b> MCTS (Monte Carlo Tree Search) or Beam Search explores the "Tree of Thought", backtracking when it hits dead ends.</li>
        </ul>
      </div>
    )
  },

  week_10: {
    title: "Week 10: Kolmogorov-Arnold Networks (KANs)",
    category: "Cutting Edge (Expert)",
    code: `print("Initializing Cutting Edge Lab: Kolmogorov-Arnold Networks (KANs)")
print("KANs challenge the standard Multi-Layer Perceptron (MLP) architecture.")
print("Instead of fixed activation functions on nodes, KANs place learnable splines on the edges!")

def kan_mock_forward(x):
    print(f"Applying learnable 1D B-spline activation to edge weight for input {x}")
    return sum([x * 1.5, x * -0.2]) # Mocking spline outputs

print(f"KAN Output: {kan_mock_forward(0.8)}")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 10: Kolmogorov-Arnold Networks</h4>
        <p>KANs fundamentally challenge the Multi-Layer Perceptron (MLP). Instead of fixed activation functions on nodes, KANs place <b>learnable activation functions (splines) on the edges</b>.</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <ul className="list-disc pl-5 text-gray-400 space-y-1">
            <li><b>Interpretability:</b> Splines can be symbolically regressed into exact mathematical formulas (e.g., discovering physics laws).</li>
            <li><b>Continual Learning:</b> Splines are local; modifying one part doesn't catastrophically forget others.</li>
          </ul>
        </div>
      </div>
    )
  },

  week_11: {
    title: "Week 11: Large Action Models (LAMs) & OS Control",
    category: "Cutting Edge (Expert)",
    code: `print("Initializing Cutting Edge Lab: Large Action Models (LAMs)")

class DigitalAgent:
    def __init__(self):
        print("LAM Vision Module loaded. Resolving screen coordinates...")
        
    def take_action(self, instruction):
        print(f"Parsing instruction: '{instruction}'")
        print("Locating GUI element 'Submit Button' at coordinates (x:450, y:800)")
        print("Executing py_autogui.click(450, 800)")
        print("Action successfully resolved via Computer Use API!")

agent = DigitalAgent()
agent.take_action("Click the submit button on the form.")`,
    guide: (
      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
        <h4 className="text-lg font-bold text-white">Week 11: Large Action Models (LAMs)</h4>
        <p>Moving beyond Large Language Models (LLMs), Large Action Models (LAMs) are designed to <b>take autonomous actions in digital environments</b>. They can operate browsers, APIs, and GUI applications directly (e.g., Anthropic Computer Use API).</p>
        <div className="bg-[#111827] p-4 rounded-lg border border-gray-700 text-xs">
          <p className="text-gray-400"><b>Multimodal VLM Vision:</b> Models natively read screen coordinates and DOM trees. Frameworks translate semantic goals ("Book a flight") into precise OS-level mouse and keyboard interactions.</p>
        </div>
      </div>
    )
  }
};
