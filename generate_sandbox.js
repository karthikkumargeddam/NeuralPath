const fs = require('fs');
const path = require('path');

const content = `"use client";

import { useState } from 'react';
import Link from 'next/link';

// --- PRO WORKSPACE CODE SANDBOX PAGE ---
export default function SandboxPage() {
  const [activeLab, setActiveLab] = useState('btech_linear_regression');
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [terminalLines, setTerminalLines] = useState([
    '# Select a lab and click "Run Lab Sandbox" to execute code.',
    '# GPU provisioning is automated and pre-configured.'
  ]);

  const labCodes = {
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
            self.bias -= self.lr * db\`,
    btech_logistic_regression: \`import numpy as np

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

class LogisticRegression:
    def __init__(self, lr=0.01, iters=1000):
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
            self.bias -= self.lr * db\`,
    btech_decision_trees: \`import numpy as np
from collections import Counter

def entropy(y):
    hist = np.bincount(y)
    ps = hist / len(y)
    return -np.sum([p * np.log2(p) for p in ps if p > 0])

class Node:
    def __init__(self, feature=None, threshold=None, left=None, right=None, *, value=None):
        self.feature = feature
        self.threshold = threshold
        self.left = left
        self.right = right
        self.value = value
        
    def is_leaf_node(self):
        return self.value is not None\`,
    btech_cnn_basics: \`import torch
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
        return x\`,
    btech_rnn_basics: \`import torch
import torch.nn as nn

class CharRNN(nn.Module):
    def __init__(self, input_size, hidden_size, output_size):
        super(CharRNN, self).__init__()
        self.hidden_size = hidden_size
        self.rnn = nn.RNN(input_size, hidden_size, batch_first=True)
        self.fc = nn.Linear(hidden_size, output_size)

    def forward(self, x, hidden):
        out, hidden = self.rnn(x, hidden)
        out = out.contiguous().view(-1, self.hidden_size)
        out = self.fc(out)
        return out, hidden\`,
    btech_kmeans: \`import numpy as np

class KMeans:
    def __init__(self, k=3, max_iters=100):
        self.k = k
        self.max_iters = max_iters

    def predict(self, X):
        self.X = X
        self.n_samples, self.n_features = X.shape
        random_sample_idxs = np.random.choice(self.n_samples, self.k, replace=False)
        self.centroids = [self.X[idx] for idx in random_sample_idxs]
        
        for _ in range(self.max_iters):
            self.clusters = self._create_clusters(self.centroids)
            centroids_old = self.centroids
            self.centroids = self._get_centroids(self.clusters)
            if self._is_converged(centroids_old, self.centroids):
                break
        return self._get_cluster_labels(self.clusters)\`,
    btech_svm: \`import numpy as np

class SVM:
    def __init__(self, learning_rate=0.001, lambda_param=0.01, n_iters=1000):
        self.lr = learning_rate
        self.lambda_param = lambda_param
        self.n_iters = n_iters
        self.w = None
        self.b = None

    def fit(self, X, y):
        y_ = np.where(y <= 0, -1, 1)
        n_samples, n_features = X.shape
        self.w = np.zeros(n_features)
        self.b = 0

        for _ in range(self.n_iters):
            for idx, x_i in enumerate(X):
                condition = y_[idx] * (np.dot(x_i, self.w) - self.b) >= 1
                if condition:
                    self.w -= self.lr * (2 * self.lambda_param * self.w)
                else:
                    self.w -= self.lr * (2 * self.lambda_param * self.w - np.dot(x_i, y_[idx]))
                    self.b -= self.lr * y_[idx]\`,

    // M.Tech Labs (Advanced Architectures)
    mtech_attention: \`import torch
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

    def forward(self, values, keys, query, mask):
        N = query.shape[0]
        value_len, key_len, query_len = values.shape[1], keys.shape[1], query.shape[1]\`,
    mtech_lora: \`from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM

model_id = "meta-llama/Meta-Llama-3-8B"
model = AutoModelForCausalLM.from_pretrained(model_id, device_map="auto")

peft_config = LoraConfig(
    r=8,
    lora_alpha=16,
    target_modules=["q_proj", "v_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)
lora_model = get_peft_model(model, peft_config)\`,
    mtech_gan: \`import torch.nn as nn

class Generator(nn.Module):
    def __init__(self, nz, ngf, nc):
        super(Generator, self).__init__()
        self.main = nn.Sequential(
            nn.ConvTranspose2d(nz, ngf * 8, 4, 1, 0, bias=False),
            nn.BatchNorm2d(ngf * 8),
            nn.ReLU(True),
            nn.ConvTranspose2d(ngf * 8, ngf * 4, 4, 2, 1, bias=False),
            nn.BatchNorm2d(ngf * 4),
            nn.ReLU(True),
            nn.ConvTranspose2d(ngf * 4, ngf * 2, 4, 2, 1, bias=False),
            nn.BatchNorm2d(ngf * 2),
            nn.ReLU(True),
            nn.ConvTranspose2d(ngf * 2, nc, 4, 2, 1, bias=False),
            nn.Tanh()
        )\`,
    mtech_vae: \`import torch
import torch.nn as nn
import torch.nn.functional as F

class VAE(nn.Module):
    def __init__(self, input_dim=784, hidden_dim=400, latent_dim=20):
        super(VAE, self).__init__()
        self.fc1 = nn.Linear(input_dim, hidden_dim)
        self.fc21 = nn.Linear(hidden_dim, latent_dim)
        self.fc22 = nn.Linear(hidden_dim, latent_dim)
        self.fc3 = nn.Linear(latent_dim, hidden_dim)
        self.fc4 = nn.Linear(hidden_dim, input_dim)

    def encode(self, x):
        h1 = F.relu(self.fc1(x))
        return self.fc21(h1), self.fc22(h1)

    def reparameterize(self, mu, logvar):
        std = torch.exp(0.5*logvar)
        eps = torch.randn_like(std)
        return mu + eps*std\`,
    mtech_rl_qlearning: \`import numpy as np

class QLearningAgent:
    def __init__(self, n_states, n_actions, alpha=0.1, gamma=0.99, epsilon=0.1):
        self.q_table = np.zeros((n_states, n_actions))
        self.alpha = alpha
        self.gamma = gamma
        self.epsilon = epsilon

    def get_action(self, state):
        if np.random.uniform(0, 1) < self.epsilon:
            return np.random.choice(self.q_table.shape[1])
        return np.argmax(self.q_table[state, :])

    def update(self, state, action, reward, next_state):
        best_next_action = np.argmax(self.q_table[next_state, :])
        td_target = reward + self.gamma * self.q_table[next_state, best_next_action]
        td_error = td_target - self.q_table[state, action]
        self.q_table[state, action] += self.alpha * td_error\`,
    mtech_bert_finetune: \`from transformers import BertForSequenceClassification, Trainer, TrainingArguments
import torch

model = BertForSequenceClassification.from_pretrained('bert-base-uncased', num_labels=2)

training_args = TrainingArguments(
    output_dir='./results',
    num_train_epochs=3,
    per_device_train_batch_size=16,
    per_device_eval_batch_size=64,
    warmup_steps=500,
    weight_decay=0.01,
    logging_dir='./logs',
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=eval_dataset
)\`,
    mtech_rag: \`from langchain.chains import RetrievalQA
from langchain.llms import OpenAI
from langchain.vectorstores import FAISS
from langchain.embeddings import OpenAIEmbeddings
from langchain.document_loaders import TextLoader
from langchain.text_splitter import CharacterTextSplitter

loader = TextLoader('document.txt')
documents = loader.load()
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_documents(documents)

embeddings = OpenAIEmbeddings()
docsearch = FAISS.from_documents(texts, embeddings)

qa = RetrievalQA.from_chain_type(llm=OpenAI(), chain_type="stuff", retriever=docsearch.as_retriever())
qa.run("What is the main topic of the document?")\`,

    // PhD Labs (Research & SOTA)
    phd_react: \`class ReActAgent:
    def __init__(self, tools, llm):
        self.tools = tools
        self.llm = llm
        self.memory = []

    def plan(self, user_prompt):
        thought = self.llm.generate(f"Thought: What tool to use for '{user_prompt}'?")
        action = self.extract_action(thought)
        observation = self.tools[action.name].execute(action.args)
        return self.llm.generate(f"Observation: {observation}\\nFinal Answer:")\`,
    phd_diffusion_ddpm: \`import torch
import torch.nn as nn

class DDPM(nn.Module):
    def __init__(self, eps_model, betas, n_T):
        super(DDPM, self).__init__()
        self.eps_model = eps_model
        self.register_buffer('betas', betas)
        self.register_buffer('alphas', 1.0 - betas)
        self.register_buffer('alphas_bar', torch.cumprod(self.alphas, dim=0))
        self.n_T = n_T

    def forward(self, x_0):
        t = torch.randint(1, self.n_T + 1, (x_0.shape[0],)).to(x_0.device)
        eps = torch.randn_like(x_0)
        alpha_bar_t = self.alphas_bar[t-1].view(-1, 1, 1, 1)
        x_t = torch.sqrt(alpha_bar_t) * x_0 + torch.sqrt(1 - alpha_bar_t) * eps
        return self.eps_model(x_t, t), eps\`,
    phd_dpo: \`import torch
import torch.nn.functional as F

def dpo_loss(policy_chosen_logps, policy_rejected_logps, reference_chosen_logps, reference_rejected_logps, beta=0.1):
    policy_logratios = policy_chosen_logps - policy_rejected_logps
    reference_logratios = reference_chosen_logps - reference_rejected_logps
    logits = policy_logratios - reference_logratios
    loss = -F.logsigmoid(beta * logits).mean()
    return loss\`,
    phd_mamba: \`import torch
import torch.nn as nn

class MambaBlock(nn.Module):
    def __init__(self, d_model, d_state, expand=2):
        super().__init__()
        self.in_proj = nn.Linear(d_model, expand * 2 * d_model, bias=False)
        self.conv1d = nn.Conv1d(expand * d_model, expand * d_model, bias=True, kernel_size=4, groups=expand * d_model, padding=3)
        self.x_proj = nn.Linear(expand * d_model, d_state + d_state + d_model, bias=False)
        self.dt_proj = nn.Linear(d_model, expand * d_model, bias=True)
        self.out_proj = nn.Linear(expand * d_model, d_model, bias=False)

    def forward(self, x):
        # Simplified Forward Pass simulating SSM dynamics
        pass\`,
    phd_gcn: \`import torch
import torch.nn as nn
import torch.nn.functional as F

class GraphConvolution(nn.Module):
    def __init__(self, in_features, out_features):
        super(GraphConvolution, self).__init__()
        self.weight = nn.Parameter(torch.FloatTensor(in_features, out_features))
        self.bias = nn.Parameter(torch.FloatTensor(out_features))
        nn.init.xavier_uniform_(self.weight)

    def forward(self, text, adj):
        support = torch.mm(text, self.weight)
        output = torch.spmm(adj, support)
        return output + self.bias\`,
    phd_nerf: \`import torch
import torch.nn as nn

class NeRF(nn.Module):
    def __init__(self, D=8, W=256, input_ch=3, input_ch_views=3, output_ch=4):
        super(NeRF, self).__init__()
        self.pts_linears = nn.ModuleList([nn.Linear(input_ch, W)] + [nn.Linear(W, W) if i not in [4] else nn.Linear(W + input_ch, W) for i in range(D-1)])
        self.views_linears = nn.ModuleList([nn.Linear(input_ch_views + W, W//2)])
        self.feature_linear = nn.Linear(W, W)
        self.alpha_linear = nn.Linear(W, 1)
        self.rgb_linear = nn.Linear(W//2, 3)

    def forward(self, x):
        input_pts, input_views = torch.split(x, [self.input_ch, self.input_ch_views], dim=-1)
        h = input_pts
        for i, l in enumerate(self.pts_linears):
            h = self.pts_linears[i](h)
            h = F.relu(h)\`,
    phd_moe: \`import torch
import torch.nn as nn
import torch.nn.functional as F

class SparseMoE(nn.Module):
    def __init__(self, hidden_dim, num_experts, top_k):
        super().__init__()
        self.num_experts = num_experts
        self.top_k = top_k
        self.gate = nn.Linear(hidden_dim, num_experts, bias=False)
        self.experts = nn.ModuleList([nn.Linear(hidden_dim, hidden_dim) for _ in range(num_experts)])

    def forward(self, x):
        logits = self.gate(x)
        routing_weights = F.softmax(logits, dim=-1)
        top_weights, top_experts = torch.topk(routing_weights, self.top_k, dim=-1)
        top_weights = top_weights / top_weights.sum(dim=-1, keepdim=True)
        # Expert processing simplified
        return x\`
  };

  const handleRunLab = () => {
    if (running) return;
    setRunning(true);
    setTerminalLines([
      '[VM Provisioner] Allocating container runtime...',
      '[VM Provisioner] Attaching virtual resources...',
      '[NeuralPath Sandbox] Environment initialized successfully.',
      \`[NeuralPath Sandbox] Starting execution of \${activeLab.toUpperCase()}...\`
    ]);
    setProgress(0);

    const logs = {
      // B.Tech
      btech_linear_regression: [
        '[LinearRegression] Initializing weights to 0...',
        '[Training] Epoch 100/1000: MSE Loss = 45.2',
        '[Training] Epoch 500/1000: MSE Loss = 12.4',
        '[Training] Epoch 1000/1000: MSE Loss = 2.1',
        '[Evaluation] R2 Score on Test Set: 0.89',
        '[NeuralPath Sandbox] Execution completed.'
      ],
      btech_logistic_regression: [
        '[LogisticRegression] Setting up Sigmoid activation...',
        '[Training] Iteration 200/1000: BCE Loss = 0.65',
        '[Training] Iteration 600/1000: BCE Loss = 0.31',
        '[Training] Iteration 1000/1000: BCE Loss = 0.15',
        '[Evaluation] Accuracy: 94.5%',
        '[NeuralPath Sandbox] Decision boundary plotted.'
      ],
      btech_decision_trees: [
        '[DecisionTree] Calculating base entropy...',
        '[Splitting] Gini Impurity drop at depth 1: 0.34',
        '[Splitting] Recursively building left and right nodes...',
        '[Evaluation] Tree Depth: 5, Leaf Nodes: 12',
        '[Evaluation] Test Accuracy: 88.2%',
        '[NeuralPath Sandbox] Execution completed.'
      ],
      btech_cnn_basics: [
        '[CNN] Forward pass on batch size 64...',
        '[Layer] Conv1 -> ReLU -> MaxPool2d',
        '[Layer] Conv2 -> ReLU -> MaxPool2d',
        '[Training] Epoch 1/5: CrossEntropy Loss = 1.2',
        '[Training] Epoch 5/5: CrossEntropy Loss = 0.3',
        '[Evaluation] MNIST Test Accuracy: 98.7%',
        '[NeuralPath Sandbox] Execution completed.'
      ],
      btech_rnn_basics: [
        '[CharRNN] Initializing hidden state...',
        '[Training] Step 100: Loss = 3.2 | Output: "the he "',
        '[Training] Step 500: Loss = 1.8 | Output: "the hello "',
        '[Training] Step 1000: Loss = 0.9 | Output: "the hello world "',
        '[Evaluation] Perplexity: 1.45',
        '[NeuralPath Sandbox] Text generation complete.'
      ],
      btech_kmeans: [
        '[KMeans] Initializing k=3 random centroids...',
        '[Clustering] Iteration 1: Centroids shifted by 4.5',
        '[Clustering] Iteration 5: Centroids shifted by 0.2',
        '[Clustering] Iteration 8: Converged.',
        '[Evaluation] Silhouette Score: 0.76',
        '[NeuralPath Sandbox] Execution completed.'
      ],
      btech_svm: [
        '[SVM] Setting margin and slack variables...',
        '[Optimization] Hinge Loss at iter 100: 0.85',
        '[Optimization] Hinge Loss at iter 500: 0.22',
        '[Optimization] Hinge Loss at iter 1000: 0.05',
        '[Evaluation] Number of Support Vectors: 34',
        '[Evaluation] Accuracy: 96.1%',
        '[NeuralPath Sandbox] Execution completed.'
      ],

      // M.Tech
      mtech_attention: [
        '[SelfAttention] Initializing matrices Q, K, V...',
        '[SelfAttention] Calculating scaled dot-product attention softmax(QK^T / sqrt(d_k))V...',
        '[Training] Epoch 1/3: Batch Loss: 0.812 - Val Loss: 0.894',
        '[Training] Epoch 3/3: Batch Loss: 0.187 - Val Loss: 0.224',
        '[Evaluation] Test Accuracy: 98.4%',
        '[NeuralPath Sandbox] Attention weights plotted.'
      ],
      mtech_lora: [
        '[LoRA] Parsing target modules ["q_proj", "v_proj"]...',
        '[LoRA] Wrapping target projections with low-rank adapters (rank=8, alpha=16)...',
        '[Training] Fine-tuning epoch 1/2: Loss: 1.942 - Acc: 78.4%',
        '[Training] Fine-tuning epoch 2/2: Loss: 0.891 - Acc: 94.2%',
        '[Evaluation] Model adaptation successful. Parameters saved.',
        '[NeuralPath Sandbox] Checkpoint saved.'
      ],
      mtech_gan: [
        '[DCGAN] Initializing Generator and Discriminator...',
        '[Training] Epoch 1: D_loss: 1.34, G_loss: 0.85',
        '[Training] Epoch 50: D_loss: 0.65, G_loss: 2.15',
        '[Training] Epoch 100: D_loss: 0.51, G_loss: 3.42',
        '[Evaluation] Inception Score: 6.4',
        '[NeuralPath Sandbox] Generated sample images saved.'
      ],
      mtech_vae: [
        '[VAE] Forward pass: Encoding to latent space...',
        '[VAE] Reparameterization trick (mu, logvar)...',
        '[Training] Epoch 10: Recon Loss: 145.2, KL Divergence: 12.4',
        '[Training] Epoch 50: Recon Loss: 85.1, KL Divergence: 24.5',
        '[Evaluation] Fréchet Inception Distance (FID): 42.1',
        '[NeuralPath Sandbox] Latent space traversal generated.'
      ],
      mtech_rl_qlearning: [
        '[QLearning] Initializing Q-Table (States: 16, Actions: 4)...',
        '[Training] Episode 100: Reward = -15, Epsilon = 0.9',
        '[Training] Episode 500: Reward = 5, Epsilon = 0.5',
        '[Training] Episode 1000: Reward = 10, Epsilon = 0.1',
        '[Evaluation] Policy converged. Optimal path found.',
        '[NeuralPath Sandbox] Execution completed.'
      ],
      mtech_bert_finetune: [
        '[BERT] Loading pre-trained weights (bert-base-uncased)...',
        '[Trainer] Starting training loop over 3 epochs...',
        '[Training] Step 500: Loss = 0.45, LR = 5e-5',
        '[Training] Step 1500: Loss = 0.12, LR = 1e-5',
        '[Evaluation] F1 Score: 0.92, Accuracy: 91.5%',
        '[NeuralPath Sandbox] Model exported to ./results.'
      ],
      mtech_rag: [
        '[FAISS] Indexing 1000 document chunks...',
        '[OpenAIEmbeddings] Embedding chunks via API...',
        '[RetrievalQA] Query: "What is the main topic?"',
        '[RetrievalQA] Retrieved 4 relevant chunks. Synthesizing answer...',
        '[Output] "The main topic is advanced NLP frameworks."',
        '[NeuralPath Sandbox] Execution completed.'
      ],

      // PhD
      phd_react: [
        '[Agent] Hooking calculator_tool and web_search_tool...',
        '[Agent] Input prompt: "Find height of Eiffel Tower and multiply by 5."',
        '[Agent] Thought: Search height of Eiffel Tower. Calling web_search_tool...',
        '[Tool Output] web_search_tool returned: "Eiffel Tower height is 330 meters."',
        '[Agent] Thought: Height is 330. Call calculator_tool with 330 * 5...',
        '[Tool Output] calculator_tool returned: "1650"',
        '[Agent] Final Answer: The height of the Eiffel Tower multiplied by 5 is 1650.',
        '[NeuralPath Sandbox] Execution completed.'
      ],
      phd_diffusion_ddpm: [
        '[DDPM] Preparing variance schedule (betas)...',
        '[Forward] Adding Gaussian noise to image x_0 at t=500...',
        '[Backward] U-Net predicting noise eps_theta(x_t, t)...',
        '[Training] Step 10k: MSE Loss = 0.045',
        '[Training] Step 50k: MSE Loss = 0.012',
        '[Sampling] Reverse diffusion sampling from pure noise...',
        '[NeuralPath Sandbox] High-fidelity image generated.'
      ],
      phd_dpo: [
        '[DPO] Calculating log probabilities for policy model...',
        '[DPO] Calculating log probabilities for reference model...',
        '[Training] Step 100: Implicit reward margin = 0.5',
        '[Training] Step 500: Implicit reward margin = 1.2',
        '[Evaluation] Win rate against SFT model: 78%',
        '[NeuralPath Sandbox] Preference optimization complete.'
      ],
      phd_mamba: [
        '[Mamba] Initializing State Space Model parameters...',
        '[Mamba] HiPPO matrix integration for long-range memory...',
        '[Training] Sequence Length: 32k tokens',
        '[Training] Epoch 1: Loss = 2.4, Throughput: 15k toks/sec',
        '[Evaluation] Zero-shot accuracy on benchmark: 65%',
        '[NeuralPath Sandbox] Fast inference completed.'
      ],
      phd_gcn: [
        '[GCN] Loading adjacency matrix and node features...',
        '[GCN] Layer 1: Message passing and aggregation...',
        '[Training] Epoch 50: Node Classification Loss = 0.85',
        '[Training] Epoch 200: Node Classification Loss = 0.21',
        '[Evaluation] Test Accuracy on Cora dataset: 82.5%',
        '[NeuralPath Sandbox] Execution completed.'
      ],
      phd_nerf: [
        '[NeRF] Ray casting from camera origins...',
        '[NeRF] Querying MLP for color (RGB) and density (sigma)...',
        '[Rendering] Volume rendering integration...',
        '[Training] Iteration 10k: PSNR = 24.5 dB',
        '[Training] Iteration 50k: PSNR = 31.2 dB',
        '[NeuralPath Sandbox] 3D View synthesized.'
      ],
      phd_moe: [
        '[SparseMoE] Initializing 8 experts and router network...',
        '[Routing] Token 1 routed to Expert 2 and Expert 5...',
        '[Training] Load balancing loss: 0.015 (well distributed)',
        '[Training] Step 1000: Cross Entropy = 1.4',
        '[Evaluation] Expert utilization: 98% active',
        '[NeuralPath Sandbox] Execution completed.'
      ]
    };

    let i = 0;
    const interval = setInterval(() => {
      if (logs[activeLab] && i < logs[activeLab].length) {
        setTerminalLines(prev => [...prev, logs[activeLab][i]]);
        setProgress(Math.min(((i + 1) / logs[activeLab].length) * 100, 100));
        i++;
      } else {
        clearInterval(interval);
        setRunning(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col p-6 font-sans">
      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors">
            <span className="text-xl">←</span>
            <span className="font-semibold">Back to Platform</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-gray-300">Sandbox Environment Active</span>
          </div>
        </header>
        
        <div className="glass-panel p-6 border border-white/10 flex flex-col gap-6 bg-white/[0.01] flex-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                AI Developer Lab Sandbox
              </h3>
              <p className="text-xs text-gray-400">Interactive live code compiler and virtual environment sandbox</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <select 
                value={activeLab}
                onChange={(e) => {
                  if (running) return;
                  setActiveLab(e.target.value);
                  setTerminalLines([
                    \`# Ready to run \${e.target.value.toUpperCase()}...\`,
                    '# Click "Run Lab Sandbox" to compile.'
                  ]);
                  setProgress(0);
                }}
                disabled={running}
                className="bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-[var(--accent-blue)]"
              >
                <optgroup label="B.Tech (Fundamentals & Applied AI)">
                  <option value="btech_linear_regression">Lab 1: Linear Regression (NumPy)</option>
                  <option value="btech_logistic_regression">Lab 2: Logistic Regression (NumPy)</option>
                  <option value="btech_decision_trees">Lab 3: Decision Trees (Scratch)</option>
                  <option value="btech_cnn_basics">Lab 4: CNN Basics (PyTorch)</option>
                  <option value="btech_rnn_basics">Lab 5: RNN Basics (PyTorch)</option>
                  <option value="btech_kmeans">Lab 6: K-Means Clustering (Scratch)</option>
                  <option value="btech_svm">Lab 7: Support Vector Machines (Scratch)</option>
                </optgroup>
                <optgroup label="M.Tech (Advanced Architectures & Systems)">
                  <option value="mtech_attention">Lab 8: Self-Attention (PyTorch)</option>
                  <option value="mtech_lora">Lab 9: LoRA Fine-Tuning (PEFT)</option>
                  <option value="mtech_gan">Lab 10: Generative Adversarial Networks</option>
                  <option value="mtech_vae">Lab 11: Variational Autoencoders</option>
                  <option value="mtech_rl_qlearning">Lab 12: RL Q-Learning</option>
                  <option value="mtech_bert_finetune">Lab 13: BERT Fine-Tuning (HuggingFace)</option>
                  <option value="mtech_rag">Lab 14: RAG Pipeline (LangChain)</option>
                </optgroup>
                <optgroup label="PhD (Research & SOTA)">
                  <option value="phd_react">Lab 15: Autonomous ReAct Agent</option>
                  <option value="phd_diffusion_ddpm">Lab 16: Diffusion Models (DDPM)</option>
                  <option value="phd_dpo">Lab 17: Direct Preference Optimization (DPO)</option>
                  <option value="phd_mamba">Lab 18: State Space Models (Mamba)</option>
                  <option value="phd_gcn">Lab 19: Graph Convolutional Networks (GCN)</option>
                  <option value="phd_nerf">Lab 20: Neural Radiance Fields (NeRF)</option>
                  <option value="phd_moe">Lab 21: Mixture of Experts (MoE)</option>
                </optgroup>
              </select>
              <button
                onClick={handleRunLab}
                disabled={running}
                className={\`py-2 px-5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md \${
                  running 
                    ? 'bg-white/10 border border-white/5 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] text-white hover:scale-105'
                }\`}
              >
                {running ? 'Running Lab...' : '▶ Run Lab Sandbox'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
            {/* Editor */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-black/60 shadow-inner h-full min-h-[400px]">
              <div className="flex justify-between items-center bg-black/80 px-4 py-2 border-b border-white/5">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">main.py (Python 3.10)</span>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/40"></span>
                </div>
              </div>
              <div className="p-4 font-mono text-xs leading-relaxed text-gray-300 overflow-x-auto select-none flex-1">
                {(labCodes[activeLab] || '').split('\\n').map((line, idx) => (
                  <div key={idx} className="flex gap-4">
                    <span className="w-6 text-gray-600 text-right select-none">{idx + 1}</span>
                    <span className="text-gray-300 whitespace-pre">
                      {line.startsWith('import') || line.startsWith('from') ? (
                        <span className="text-pink-400">{line}</span>
                      ) : line.startsWith('class ') || line.startsWith('def ') ? (
                        <span className="text-yellow-300">{line}</span>
                      ) : line.includes('=') ? (
                        <span>
                          {line.split('=')[0]}
                          <span className="text-cyan-400">=</span>
                          <span className="text-blue-300">{line.split('=')[1]}</span>
                        </span>
                      ) : (
                        line
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal console */}
            <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#070b12] shadow-inner h-full min-h-[400px]">
              <div className="flex justify-between items-center bg-black/50 px-4 py-2 border-b border-white/5">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Interactive Terminal Console</span>
                <span className="text-[10px] font-bold text-green-500 tracking-widest uppercase">Online</span>
              </div>
              <div className="p-4 font-mono text-xs leading-relaxed text-green-400 overflow-y-auto flex flex-col gap-1.5 flex-grow">
                {terminalLines.map((line, idx) => line && (
                  <div key={idx} className={line.startsWith('#') ? 'text-gray-500' : line.includes('Loss') ? 'text-[var(--accent-blue)]' : line.includes('successfully') ? 'text-green-300 font-bold' : 'text-gray-300'}>
                    {line}
                  </div>
                ))}
              </div>
              {/* Progress bar */}
              {running && (
                <div className="w-full bg-white/5 h-1 relative overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-blue)] h-full transition-all duration-300"
                    style={{ width: \`\${progress}%\` }}
                  ></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync(path.join(__dirname, 'app', 'sandbox', 'page.js'), content, 'utf8');
console.log('Sandbox page updated with 21 labs successfully.');
