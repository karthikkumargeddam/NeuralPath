'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from './Header';
import CtaButton from './CtaButton';
import SecondaryButton from './SecondaryButton';
import AuthForm from './AuthForm';

// --- LOCAL MOCK DATABASE ---
const mockTopics = [
  {
    id: 1,
    title: 'Large Language Models',
    description: 'Understand the Transformer architecture, attention mechanisms, and pre-training paradigms. Learn to fine-tune open-source models like LLaMA and Mistral for specific use-cases using LoRA and QLoRA.',
    icon: '🔤',
    accentColor: '#3b82f6', // blue
    tags: ['Transformers', 'Fine-tuning', 'RAG']
  },
  {
    id: 2,
    title: 'Diffusion Models',
    description: 'Explore the mathematics behind forward and reverse diffusion processes. Build text-to-image and image-to-image pipelines using Stable Diffusion, ControlNet, and SDXL architectures.',
    icon: '🎨',
    accentColor: '#a855f7', // purple
    tags: ['Stable Diffusion', 'ControlNet', 'Latent Space']
  },
  {
    id: 3,
    title: 'Autonomous AI Agents',
    description: 'Move beyond chatbots. Build autonomous agents capable of tool use, long-term memory, reasoning (ReAct), and multi-agent collaboration using frameworks like LangChain and AutoGen.',
    icon: '🤖',
    accentColor: '#22c55e', // green
    tags: ['Tool Use', 'LangChain', 'ReAct Prompting']
  },
  {
    id: 4,
    title: 'Multimodal AI',
    description: 'Unify vision, audio, and text. Study architectures like CLIP and Whisper. Learn how to process video and audio streams in real-time for comprehensive AI understanding.',
    icon: '👁️',
    accentColor: '#eab308', // yellow
    tags: ['Vision-Language', 'CLIP / Whisper', 'Real-time inference']
  }
];

const mockArticles = [
  {
    id: 1,
    title: "The internet's Own boy",
    author: "David Doe",
    date: "May 20, 2026",
    readTime: "6 min read",
    description: "Follow the story of Aaron Swartz, the boy who could change the world through open access and digital freedom.",
    gradient: "from-blue-600/30 to-purple-600/30",
    body: "## The Digital Legacy of Aaron Swartz\n\nAaron Swartz was a programmer, writer, political organizer, and Internet hacktivist. He was involved in the development of the web feed format RSS, the Markdown publishing format, the Creative Commons organization, and the website framework web.py, and was a co-founder of the social news site Reddit.\n\n### The Open Access Movement\n\nSwartz's work focused on civic awareness and activism. He helped launch the Creative Commons to promote sharing and collaboration, and wrote the famous *Guerilla Open Access Manifesto* in 2008, urging public access to academic journals and human knowledge. \n\n### Software Architectures\n\nBeyond activism, Swartz was a brilliant developer. He co-designed Markdown alongside John Gruber, offering a lightweight and intuitive syntax that millions of developers use daily. His legacy continues to shape the open-source community and web access rights worldwide.",
    isPremium: false
  },
  {
    id: 2,
    title: "This shrimp is awesome",
    author: "David Doe",
    date: "May 18, 2026",
    readTime: "4 min read",
    description: "Mantis shrimps, or stomatopods, are marine crustaceans of the order Stomatopoda equipped with extraordinary biological vision and power.",
    gradient: "from-green-600/30 to-emerald-600/30",
    body: "## The Superpowers of the Mantis Shrimp\n\nMantis shrimps are among the most colorful and violent creatures of the shallow tropical oceans. While visually striking, their physical capabilities are the true marvel of biological engineering.\n\n### The Fastest Strike in Nature\n\nEquipped with raptorial appendages, they can accelerate punches at the speed of a .22 caliber bullet (over 50 mph). The punch is so fast it vaporizes the water around it, creating cavitation bubbles that collapse with sound, heat, and light, generating micro-temperatures matching the surface of the sun.\n\n### Advanced Spectral Vision\n\nHuman eyes contain 3 types of photoreceptors. Mantis shrimps contain up to 16 types, allowing them to perceive ultraviolet light, infrared, and both linear and circular polarized light. This biological blueprint is currently being studied to develop better optical sensors and cameras in aerospace engineering.",
    isPremium: true
  },
  {
    id: 3,
    title: "A bug is becoming a meme on the internet",
    author: "Sarah Baker",
    date: "May 15, 2026",
    readTime: "5 min read",
    description: "How a database syntax edge-case bug on MySQL triggered a viral wave of software engineering humor and memes.",
    gradient: "from-purple-600/30 to-pink-600/30",
    body: "## When Database Bugs Turn into Memes\n\nIn software engineering, bugs are typically frustrating. But occasionally, a bug is so bizarre or poetic that it transcends the issue tracker and becomes a cultural phenomenon.\n\n### The MySQL Unicode Exploit\n\nA recent edge-case bug involving supplementary Unicode characters (specifically, emojis inside nested queries causing databases to output strange errors) went viral on Reddit and Twitter. The error message produced read: `ERROR: Everything is fine but nothing works.`\n\n### The Meme Culture of Developers\n\nDevelopers began printing the error message on t-shirts, mugs, and laptop stickers. It highlights how shared humor helps engineers cope with systemic complexity, transforming debugging challenges into collaborative community jokes.",
    isPremium: false
  },
  {
    id: 4,
    title: "Beautiful picture",
    author: "Sarah Baker",
    date: "May 12, 2026",
    readTime: "3 min read",
    description: "An analysis of evolving AI image generation aesthetics from deep neural networks to generative adversarial architectures.",
    gradient: "from-pink-600/30 to-rose-600/30",
    body: "## The Aesthetics of AI Art\n\nAI art has evolved from pixelated abstractions to photorealistic imagery. This shift is driven by advances in deep learning model architectures.\n\n### Generative Adversarial Networks (GANs)\n\nHistorically, GANs set the foundation by pitting a generator network against a discriminator network. While powerful, they struggled with complex geometries and high resolutions.\n\n### Diffusion and Latent Space\n\nModern text-to-image generators use Diffusion models, which denoise latent space vectors to reconstruct high-fidelity visuals. This allows for rich compositions, intricate textures, and realistic lighting, reshaping the creative industry.",
    isPremium: true
  },
  {
    id: 5,
    title: "What's inside a Black Hole",
    author: "Sarah Baker",
    date: "May 10, 2026",
    readTime: "8 min read",
    description: "Maybe the answer is in this article, or not... Explore the intersection of Einstein's relativity, quantum gravity, and the event horizon.",
    gradient: "from-rose-600/30 to-blue-600/30",
    body: "## Demystifying Event Horizons and Singularities\n\nBlack holes are regions of spacetime where gravity is so strong that nothing—no particles or electromagnetic radiation—can escape from it. But what lies beyond the boundary?\n\n### The Singularity\n\nAt the center of a black hole, according to General Relativity, lies a gravitational singularity—a point where spacetime curvature becomes infinite and all matter is crushed to zero volume. Here, current laws of physics break down entirely.\n\n### Quantum Information Paradox\n\nQuantum mechanics asserts that information cannot be destroyed. However, Hawking radiation suggests black holes eventually evaporate, leading to the information paradox. Physicists are actively searching for a unified theory of quantum gravity (like String Theory or Loop Quantum Gravity) to resolve what truly happens inside.",
    isPremium: true
  }
];

const mockSyllabus = {
  foundations: {
    title: "AI Foundations Syllabus",
    duration: "4 Weeks • 12 Hours/week",
    difficulty: "Beginner Friendly",
    description: "Build a robust understanding of mathematics and programming fundamentals required for modern machine learning.",
    lessons: [
      "Week 1: Python for Data Analysis (NumPy, Pandas, Matplotlib)",
      "Week 2: Linear Algebra (Vectors, Matrices, Eigenvalues, SVD)",
      "Week 3: Calculus & Optimization (Derivatives, Gradients, Stochastic Gradient Descent)",
      "Week 4: Statistics & Exploratory Data Analysis"
    ],
    project: "Build a regression engine from scratch in pure Python (no Scikit-learn)."
  },
  deeplearning: {
    title: "Deep Learning Syllabus",
    duration: "6 Weeks • 15 Hours/week",
    difficulty: "Intermediate",
    description: "Understand neural networks, backpropagation, and specialized network structures for vision and language.",
    lessons: [
      "Week 1: Multi-Layer Perceptrons & Backpropagation Math",
      "Week 2: Deep Networks Optimization (Adam, Batch Norm, Dropout)",
      "Week 3: Computer Vision with Convolutional Neural Networks (CNNs)",
      "Week 4: Recurrent Neural Networks (RNNs) & Long Short-Term Memory (LSTMs)",
      "Week 5: Framework Mastery: Building and Debugging in PyTorch",
      "Week 6: Autoencoders & Latent Space Representation"
    ],
    project: "Train a custom CNN in PyTorch to classify objects, applying data augmentation."
  },
  cuttingedge: {
    title: "Cutting-Edge AI Syllabus",
    duration: "11 Weeks • 18 Hours/week",
    difficulty: "Advanced",
    description: "Dive into state-of-the-art architectures, autonomous agent workflows, test-time compute, and neuro-symbolic models.",
    lessons: [
      "Week 1: Attention Mechanisms & The Transformer Architecture",
      "Week 2: Large Language Models (LLMs) & Decoder-only Architectures (GPT)",
      "Week 3: Parameter-Efficient Fine-Tuning (LoRA, QLoRA) & RLHF",
      "Week 4: Retrieval-Augmented Generation (RAG) & Vector Databases",
      "Week 5: Diffusion Models & Image Synthesis Pipelines",
      "Week 6: Autonomous AI Agents (ReAct prompting, tool use, memory)",
      "Week 7: Multi-Agent Architectures (CrewAI, AutoGen)",
      "Week 8: MLOps: Quantization, vLLM Hosting, & Scalable Deployment",
      "Week 9: Test-Time Compute Scaling & Q-Star (o1 Architecture)",
      "Week 10: Kolmogorov-Arnold Networks (KANs)",
      "Week 11: Large Action Models (LAMs) & OS Control"
    ],
    project: "Build and deploy an autonomous AI coding agent with tool access and custom RAG pipeline."
  }
};

// --- PRO WORKSPACE CODE SANDBOX COMPONENT ---
function ProSandbox() {
  const [activeLab, setActiveLab] = useState('attention');
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [terminalLines, setTerminalLines] = useState([
    '# Select a lab and click "Run Lab Sandbox" to execute code.',
    '# GPU provisioning is automated and pre-configured.'
  ]);

  const labCodes = {
    attention: `import torch\nimport torch.nn as nn\n\nclass SelfAttention(nn.Module):\n    def __init__(self, embed_size, heads):\n        super(SelfAttention, self).__init__()\n        self.embed_size = embed_size\n        self.heads = heads\n        self.head_dim = embed_size // heads\n        \n        self.queries = nn.Linear(self.head_dim, self.head_dim, bias=False)\n        self.keys = nn.Linear(self.head_dim, self.head_dim, bias=False)\n        self.values = nn.Linear(self.head_dim, self.head_dim, bias=False)\n        self.fc_out = nn.Linear(heads * self.head_dim, embed_size)\n\n    def forward(self, values, keys, query, mask):\n        N = query.shape[0]\n        value_len, key_len, query_len = values.shape[1], keys.shape[1], query.shape[1]`,
    lora: `from peft import LoraConfig, get_peft_model\nfrom transformers import AutoModelForCausalLM\n\nmodel_id = "meta-llama/Meta-Llama-3-8B"\nmodel = AutoModelForCausalLM.from_pretrained(model_id, device_map="auto")\n\npeft_config = LoraConfig(\n    r=8,\n    lora_alpha=16,\n    target_modules=["q_proj", "v_proj"],\n    lora_dropout=0.05,\n    bias="none",\n    task_type="CAUSAL_LM"\n)\nlora_model = get_peft_model(model, peft_config)`,
    react: `class ReActAgent:\n    def __init__(self, tools, llm):\n        self.tools = tools\n        self.llm = llm\n        self.memory = []\n\n    def plan(self, user_prompt):\n        thought = self.llm.generate(f"Thought: What tool to use for '{user_prompt}'?")\n        action = self.extract_action(thought)\n        observation = self.tools[action.name].execute(action.args)\n        return self.llm.generate(f"Observation: {observation}\\nFinal Answer:")`
  };

  const handleRunLab = () => {
    if (running) return;
    setRunning(true);
    setTerminalLines([
      '[VM Provisioner] Allocating container runtime...',
      '[VM Provisioner] Attaching virtual GPU (NVIDIA Tesla T4)...',
      '[NeuralPath Sandbox] Environment initialized successfully.',
      `[NeuralPath Sandbox] Starting execution of ${activeLab.toUpperCase()}...`
    ]);
    setProgress(0);

    const logs = {
      attention: [
        '[SelfAttention] Initializing matrices Q, K, V...',
        '[SelfAttention] Calculating scaled dot-product attention softmax(QK^T / sqrt(d_k))V...',
        '[Training] Epoch 1/3: Batch Loss: 0.812 - Val Loss: 0.894',
        '[Training] Epoch 2/3: Batch Loss: 0.435 - Val Loss: 0.512',
        '[Training] Epoch 3/3: Batch Loss: 0.187 - Val Loss: 0.224',
        '[Evaluation] Test Accuracy: 98.4%',
        '[NeuralPath Sandbox] Attention weights plotted. Saved plot to attention_map.png.'
      ],
      lora: [
        '[LoRA] Parsing target modules ["q_proj", "v_proj"]...',
        '[LoRA] Wrapping target projections with low-rank adapters (rank=8, alpha=16)...',
        '[Training] Fine-tuning epoch 1/2: Loss: 1.942 - Acc: 78.4%',
        '[Training] Fine-tuning epoch 2/2: Loss: 0.891 - Acc: 94.2%',
        '[Evaluation] Model adaptation successful. Parameters saved.',
        '[NeuralPath Sandbox] Saved model checkpoint to /workspace/lora_adapters/.'
      ],
      react: [
        '[Agent] Hooking calculator_tool and web_search_tool...',
        '[Agent] Input prompt: "Find height of Eiffel Tower and multiply by 5."',
        '[Agent] Thought: Search height of Eiffel Tower. Calling web_search_tool...',
        '[Tool Output] web_search_tool returned: "Eiffel Tower height is 330 meters."',
        '[Agent] Thought: Height is 330. Call calculator_tool with 330 * 5...',
        '[Tool Output] calculator_tool returned: "1650"',
        '[Agent] Final Answer: The height of the Eiffel Tower multiplied by 5 is 1650.',
        '[NeuralPath Sandbox] Execution completed.'
      ]
    };

    let i = 0;
    const interval = setInterval(() => {
      if (i < logs[activeLab].length) {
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
    <div className="glass-panel p-6 border border-white/10 flex flex-col gap-6 bg-white/[0.01]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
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
                `# Ready to run ${e.target.value.toUpperCase()}...`,
                '# Click "Run Lab Sandbox" to compile.'
              ]);
              setProgress(0);
            }}
            disabled={running}
            className="bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-[var(--accent-blue)]"
          >
            <option value="attention">Lab 1: PyTorch Self-Attention</option>
            <option value="lora">Lab 2: LoRA Fine-Tuning</option>
            <option value="react">Lab 3: Autonomous ReAct Agent</option>
          </select>
          <button
            onClick={handleRunLab}
            disabled={running}
            className={`py-2 px-5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md ${
              running 
                ? 'bg-white/10 border border-white/5 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] text-white hover:scale-105'
            }`}
          >
            {running ? 'Running Lab...' : '▶ Run Lab Sandbox'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Editor */}
        <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-black/60 shadow-inner">
          <div className="flex justify-between items-center bg-black/80 px-4 py-2 border-b border-white/5">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">main.py (Python 3.10)</span>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/40"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/40"></span>
            </div>
          </div>
          <div className="p-4 font-mono text-xs leading-relaxed text-gray-300 overflow-x-auto select-none min-h-[220px] max-h-[300px]">
            {labCodes[activeLab].split('\n').map((line, idx) => (
              <div key={idx} className="flex gap-4">
                <span className="w-6 text-gray-600 text-right select-none">{idx + 1}</span>
                <span className="text-gray-300">
                  {line.startsWith('import') || line.startsWith('from') ? (
                    <span className="text-pink-400">{line}</span>
                  ) : line.startsWith('class') || line.startsWith('def') ? (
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
        <div className="flex flex-col rounded-xl border border-white/5 overflow-hidden bg-[#070b12] shadow-inner">
          <div className="flex justify-between items-center bg-black/50 px-4 py-2 border-b border-white/5">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Interactive Terminal Console</span>
            <span className="text-[10px] font-bold text-green-500 tracking-widest uppercase">Online</span>
          </div>
          <div className="p-4 font-mono text-xs leading-relaxed text-green-400 overflow-y-auto min-h-[200px] max-h-[260px] flex flex-col gap-1.5 flex-grow">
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
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HomeClient() {
  // Modal state
  const [isOpen, setIsOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  // Syllabus Modal State
  const [activeSyllabus, setActiveSyllabus] = useState(null);

  // Article Reader State
  const [activeArticle, setActiveArticle] = useState(null);

  // Pricing State
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'annual'
  const [activeCheckout, setActiveCheckout] = useState(null); // plan details
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [proRegion, setProRegion] = useState('US'); // 'US' or 'IN'
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'upi'
  const [selectedUpiApp, setSelectedUpiApp] = useState('gpay'); // 'gpay', 'phonepe', 'paytm', 'amazonpay'
  const [upiIdInput, setUpiIdInput] = useState('');
  const [generatingQr, setGeneratingQr] = useState(false);

  // Reset payment states when activeCheckout opens
  useEffect(() => {
    if (activeCheckout) {
      setPaymentMethod('card');
      setSelectedUpiApp('gpay');
      setUpiIdInput('');
      setShowQrCode(false);
      setGeneratingQr(false);
      setQrTimer(300);
    }
  }, [activeCheckout]);

  const [showQrCode, setShowQrCode] = useState(false);
  const [qrTimer, setQrTimer] = useState(300); // 5 minutes in seconds

  // QR Countdown Timer
  useEffect(() => {
    let timer = null;
    if (showQrCode && qrTimer > 0) {
      timer = setInterval(() => {
        setQrTimer((prev) => prev - 1);
      }, 1000);
    } else if (qrTimer === 0) {
      setShowQrCode(false);
    }
    return () => clearInterval(timer);
  }, [showQrCode, qrTimer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleQrSuccess = () => {
    setShowQrCode(false);
    setCheckoutSuccess(true);

    const currentUser = user || { name: "Geddam Kartik Kumar", email: "kartik@neuralpath.ai" };
    const updatedUser = { ...currentUser, isPro: true };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);

    setTimeout(() => {
      setCheckoutSuccess(false);
      setActiveCheckout(null);
    }, 2000);
  };

  const handleSelectPaymentOption = (method, upiApp = null) => {
    setPaymentMethod(method);
    if (upiApp) {
      setSelectedUpiApp(upiApp);
    } else {
      setSelectedUpiApp(null);
    }
    setGeneratingQr(true);
    setTimeout(() => {
      setGeneratingQr(false);
      setShowQrCode(true);
      setQrTimer(300);
    }, 800);
  };

  const handleBackToOptions = () => {
    setShowQrCode(false);
    setGeneratingQr(false);
  };

  // User auth state (Simulated)
  const [user, setUser] = useState(null);

  // Check login state on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleOpenModal = (mode) => {
    setAuthMode(mode);
    setIsOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setCheckoutLoading(true);

    setTimeout(() => {
      setCheckoutLoading(false);
      if (paymentMethod === 'upi' && activeCheckout.price.includes('₹')) {
        setShowQrCode(true);
        setQrTimer(300);
      } else {
        setCheckoutSuccess(true);
        setTimeout(() => {
          setCheckoutSuccess(false);
          setActiveCheckout(null);
        }, 2000);
      }
    }, 1500);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full px-6 relative">
      
      {/* Navigation Bar */}
      <Header
        user={user}
        handleLogout={handleLogout}
        handleOpenModal={handleOpenModal}
        scrollToSection={scrollToSection}
      />

      {/* Hero Section */}
      <section className="relative w-full max-w-6xl mt-24 mb-32 flex flex-col md:flex-row items-center justify-between gap-12 pt-12">
        <div className="flex-1 flex flex-col items-start gap-6 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md text-sm font-medium text-[var(--accent-blue)] mb-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-blue)] animate-pulse"></span>
            Next-Gen AI Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Master AI from the <br />
            <span className="text-gradient">Ground Up</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed">
            From basic machine learning to advanced transformers and generative AI. Build the future with NeuralPath's comprehensive curriculum.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            {user ? (
              <CtaButton onClick={() => scrollToSection('curriculum')} className="relative z-10">
                Explore Curriculum
              </CtaButton>
            ) : (
              <CtaButton onClick={() => handleOpenModal('register')} className="relative z-10">
                Start Learning
              </CtaButton>
            )}
            <SecondaryButton onClick={() => scrollToSection('curriculum')}>
              View Curriculum
            </SecondaryButton>
          </div>
        </div>
        <div className="flex-1 relative w-full flex justify-center animate-float">
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] blur-[100px] opacity-20 rounded-full"></div>
          <Image
            src="/hero.png"
            alt="AI Visualization"
            width={600}
            height={600}
            className="relative z-10 rounded-2xl shadow-2xl glass-panel object-cover aspect-square"
            priority
          />
        </div>
      </section>

      {/* Curriculum / Path Section */}
      <section id="curriculum" className="w-full max-w-6xl mb-32 scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Your Path to <span className="text-gradient">Mastery</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Structured learning paths designed to take you from absolute beginner to industry-ready AI engineer. Click any tier below to view details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Foundations Card */}
          <div 
            onClick={() => setActiveSyllabus(mockSyllabus.foundations)}
            className="glass-panel p-8 flex flex-col gap-4 relative overflow-hidden group cursor-pointer hover:border-green-500/50"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">1</div>
              <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">Foundations</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed flex-grow">
              Build a solid ground with Python programming, linear algebra, calculus, and an introduction to core machine learning concepts.
            </p>
            <ul className="text-sm text-gray-300 space-y-2 mt-4">
              <li className="flex items-center gap-2">✓ Python for AI</li>
              <li className="flex items-center gap-2">✓ Math for Machine Learning</li>
              <li className="flex items-center gap-2">✓ Scikit-Learn Basics</li>
            </ul>
            <div className="text-xs font-semibold text-green-400 tracking-wider uppercase mt-4 flex items-center gap-1 group-hover:translate-x-2 transition-transform">
              View Syllabus Details &rarr;
            </div>
          </div>

          {/* Deep Learning Card */}
          <div 
            onClick={() => setActiveSyllabus(mockSyllabus.deeplearning)}
            className="glass-panel p-8 flex flex-col gap-4 relative overflow-hidden group cursor-pointer hover:border-[var(--accent-blue)]/50"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-[var(--accent-blue)]"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-blue)]/20 flex items-center justify-center text-[var(--accent-blue)] font-bold">2</div>
              <h3 className="text-xl font-bold text-white group-hover:text-[var(--accent-blue)] transition-colors">Deep Learning</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed flex-grow">
              Dive into neural networks, computer vision, and natural language processing using industry-standard frameworks.
            </p>
            <ul className="text-sm text-gray-300 space-y-2 mt-4">
              <li className="flex items-center gap-2">✓ Neural Networks (PyTorch/TF)</li>
              <li className="flex items-center gap-2">✓ Computer Vision (CNNs)</li>
              <li className="flex items-center gap-2">✓ Intro to NLP (RNNs/LSTMs)</li>
            </ul>
            <div className="text-xs font-semibold text-[var(--accent-blue)] tracking-wider uppercase mt-4 flex items-center gap-1 group-hover:translate-x-2 transition-transform">
              View Syllabus Details &rarr;
            </div>
          </div>

          {/* Cutting Edge Card */}
          <div 
            onClick={() => setActiveSyllabus(mockSyllabus.cuttingedge)}
            className="glass-panel p-8 flex flex-col gap-4 relative overflow-hidden group cursor-pointer hover:border-[var(--accent-purple)]/50"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-[var(--accent-purple)]"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-purple)]/20 flex items-center justify-center text-[var(--accent-purple)] font-bold">3</div>
              <h3 className="text-xl font-bold text-white group-hover:text-[var(--accent-purple)] transition-colors">Cutting Edge</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed flex-grow">
              Master the latest architectures including Transformers, LLMs, Generative AI, and Reinforcement Learning.
            </p>
            <ul className="text-sm text-gray-300 space-y-2 mt-4">
              <li className="flex items-center gap-2">✓ Transformers & LLMs</li>
              <li className="flex items-center gap-2">✓ Generative Adversarial Networks</li>
              <li className="flex items-center gap-2">✓ MLOps & Deployment</li>
            </ul>
            <div className="text-xs font-semibold text-[var(--accent-purple)] tracking-wider uppercase mt-4 flex items-center gap-1 group-hover:translate-x-2 transition-transform">
              View Syllabus Details &rarr;
            </div>
          </div>
        </div>
      </section>

      {/* Models & AI Agents Section (DYNAMIC GRID) */}
      <section id="models" className="w-full max-w-6xl mb-32 scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Deep Dive into <span className="text-gradient">Models & Agents</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Master the inner workings of state-of-the-art architectures and build autonomous AI agents from scratch.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mockTopics.map((topic) => (
            <div key={topic.id} className="glass-panel p-8 flex flex-col gap-4 relative overflow-hidden group">
              <div 
                className="absolute -right-10 -top-10 w-32 h-32 opacity-20 blur-3xl rounded-full"
                style={{ backgroundColor: topic.accentColor }}
              ></div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl" style={{ color: topic.accentColor }}>{topic.icon}</span> 
                {topic.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {topic.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto pt-4">
                {topic.tags && topic.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Articles / Blog Section */}
      <section id="articles" className="w-full max-w-6xl mb-32 scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Insights & <span className="text-gradient">Resources</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Stay up to date with AI research reviews, database optimization walkthroughs, and computing history. Click to read.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockArticles.map((article) => (
            <div 
              key={article.id} 
              onClick={() => {
                if (article.isPremium && (!user || !user.isPro)) {
                  setActiveCheckout({ 
                    name: `Pro Curriculum (${proRegion === 'IN' ? 'India' : 'US'})`, 
                    price: proRegion === 'IN'
                      ? '₹299'
                      : '$29'
                  });
                } else {
                  setActiveArticle(article);
                }
              }}
              className="glass-panel p-6 flex flex-col gap-4 cursor-pointer hover:border-white/20 hover:scale-[1.02] transition-all group"
            >
              {/* Cover placeholder image using CSS gradient */}
              <div className={`w-full aspect-video rounded-xl bg-gradient-to-tr ${article.gradient} relative overflow-hidden flex items-center justify-center border border-white/5`}>
                <div className="text-4xl filter saturate-75 opacity-70 group-hover:scale-110 transition-transform">📚</div>
                {article.isPremium && (!user || !user.isPro) && (
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-md text-[10px] font-bold bg-amber-500/90 text-black shadow-lg backdrop-blur-md flex items-center gap-1">
                    <span>🔒</span> PRO ACCESS
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="text-lg font-bold text-white leading-snug group-hover:text-[var(--accent-blue)] transition-colors">
                {article.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                {article.description}
              </p>
              <div className="text-xs text-gray-300 font-semibold uppercase flex items-center gap-1 mt-auto pt-2">
                {article.isPremium && (!user || !user.isPro) ? 'Unlock Guide 🔑' : 'Read Article ➔'}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Plans Section or Pro Sandbox Workspace */}
      {user && user.isPro ? (
        <section id="pricing" className="w-full max-w-6xl mb-32 scroll-mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Your Pro <span className="text-gradient">Workspace & Sandbox</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Your Pro subscription is fully active. Practice implementing deep learning models and autonomous agents in the live compiler sandbox.</p>
          </div>
          <div className="flex justify-center">
            <Link 
              href="/sandbox" 
              target="_blank"
              className="py-4 px-8 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xl bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] text-white hover:scale-105"
            >
              🚀 Open Lab Sandbox
            </Link>
          </div>
        </section>
      ) : (
        <section id="pricing" className="w-full max-w-6xl mb-32 scroll-mt-24">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Choose Your <span className="text-gradient">Plan</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Get access to premium curriculum paths, interactive sandboxes, and personalized feedback. Cancel anytime.</p>
          </div>

          {/* Toggle billing */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
            <button 
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="w-14 h-8 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] p-1 relative flex items-center cursor-pointer transition-colors"
            >
              <div className={`w-6 h-6 rounded-full bg-gradient-to-tr from-[var(--accent-blue)] to-[var(--accent-purple)] shadow-md transition-transform ${billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
            <span className={`text-sm font-medium flex items-center gap-2 ${billingCycle === 'annual' ? 'text-white' : 'text-gray-400'}`}>
              Annually 
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-green-500/20 text-green-400 border border-green-500/30">Save 20%</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="glass-panel p-8 flex flex-col gap-6 relative border-white/5 hover:border-white/10">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Free Plan</h3>
                <p className="text-sm text-gray-400">Perfect to explore curriculum basics and start learning.</p>
              </div>
              <div className="flex items-baseline gap-1 my-4">
                <span className="text-5xl font-extrabold text-white">$0</span>
                <span className="text-sm text-gray-400">/ forever</span>
              </div>
              <ul className="flex flex-col gap-3 text-sm text-gray-300 flex-grow">
                <li className="flex items-center gap-2">✓ Access to Foundations tier</li>
                <li className="flex items-center gap-2">✓ Interactive online lesson reader</li>
                <li className="flex items-center gap-2">✓ Public forum access</li>
                <li className="text-gray-500 line-through">✗ Deep Learning & Cutting-Edge paths</li>
                <li className="text-gray-500 line-through">✗ Live coding sandboxes</li>
              </ul>
              {user ? (
                <SecondaryButton onClick={() => scrollToSection('curriculum')} className="w-full py-3">
                  Your Active Plan &bull; Learn Now
                </SecondaryButton>
              ) : (
                <SecondaryButton onClick={() => handleOpenModal('register')} className="w-full py-3">
                  Get Started for Free
                </SecondaryButton>
              )}
            </div>

            {/* Pro Tier (Featured) */}
            <div className="glass-panel p-8 flex flex-col gap-6 relative border-[var(--accent-blue)] bg-white/[0.03] scale-100 md:scale-[1.03] shadow-[0_0_50px_rgba(0,240,255,0.05)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] text-white shadow-lg">
                Most Popular
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Pro Curriculum</h3>
                <p className="text-sm text-gray-300">Complete curriculum access to master advanced deep learning models.</p>
              </div>
              
              {/* Region / Citizenship Selector */}
              <div className="flex flex-col gap-2 bg-white/5 border border-white/10 p-3 rounded-xl">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Select Citizenship</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setProRegion('IN')}
                    className={`py-2 px-3 rounded-lg border font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      proRegion === 'IN'
                        ? 'bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] border-transparent text-white shadow-md'
                        : 'bg-transparent border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>🇮🇳</span> India
                  </button>
                  <button
                    onClick={() => setProRegion('US')}
                    className={`py-2 px-3 rounded-lg border font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      proRegion === 'US'
                        ? 'bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-blue)] border-transparent text-white shadow-md'
                        : 'bg-transparent border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>🇺🇸</span> United States
                  </button>
                </div>
              </div>

              <div className="flex items-baseline gap-1 my-4">
                <span className="text-5xl font-extrabold text-white">
                  {proRegion === 'IN'
                    ? (billingCycle === 'monthly' ? '₹299' : '₹239')
                    : (billingCycle === 'monthly' ? '$29' : '$23')
                  }
                </span>
                <span className="text-sm text-gray-400">/ month</span>
              </div>
              
              <ul className="flex flex-col gap-3 text-sm text-gray-300 flex-grow">
                <li className="flex items-center gap-2 text-white">✓ Access to ALL 3 syllabus tiers</li>
                <li className="flex items-center gap-2 text-white">✓ High-speed interactive CPU sandboxes</li>
                <li className="flex items-center gap-2 text-white">✓ Read all resource articles</li>
                <li className="flex items-center gap-2">✓ Dynamic code exercises with checking</li>
                <li className="flex items-center gap-2">✓ Discord premium server access</li>
              </ul>
              <CtaButton 
                onClick={() => setActiveCheckout({ 
                  name: `Pro Curriculum (${proRegion === 'IN' ? 'India' : 'US'})`, 
                  price: proRegion === 'IN'
                    ? (billingCycle === 'monthly' ? '₹299' : '₹239/mo (Billed Annually)')
                    : (billingCycle === 'monthly' ? '$29' : '$23/mo (Billed Annually)')
                })} 
                className="w-full py-3 mt-2"
              >
                Unlock Pro Now
              </CtaButton>
            </div>

            {/* Enterprise Tier */}
            <div className="glass-panel p-8 flex flex-col gap-6 relative border-white/5 hover:border-white/10">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Team Enterprise</h3>
                <p className="text-sm text-gray-400">For agencies, bootcamps, and universities looking to scale AI training.</p>
              </div>
              <div className="flex items-baseline gap-1 my-4">
                <span className="text-5xl font-extrabold text-white">Custom</span>
              </div>
              <ul className="flex flex-col gap-3 text-sm text-gray-300 flex-grow">
                <li className="flex items-center gap-2">✓ Unlimited student licenses</li>
                <li className="flex items-center gap-2">✓ GPU cloud hosting compute allocations</li>
                <li className="flex items-center gap-2">✓ Custom course structures</li>
                <li className="flex items-center gap-2">✓ Dedicated slack support engineering</li>
                <li className="flex items-center gap-2">✓ Admin team reporting analytics dashboard</li>
              </ul>
              <SecondaryButton 
                onClick={() => setActiveCheckout({ name: 'Team Enterprise', price: 'Custom Quote (Simulated Contact)' })} 
                className="w-full py-3"
              >
                Contact Sales
              </SecondaryButton>
            </div>
          </div>
        </section>
      )}

      {/* Footer Mini CTA */}
      <section className="w-full max-w-4xl glass-panel p-12 text-center mb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-blue)] opacity-10"></div>
        <h2 className="text-3xl font-bold mb-4 relative z-10">Ready to build the future?</h2>
        <p className="text-gray-300 mb-8 max-w-lg mx-auto relative z-10">Join thousands of students learning the skills to shape the next generation of technology.</p>
        {user ? (
          <CtaButton onClick={() => scrollToSection('curriculum')} className="relative z-10">
            Explore Curriculum
          </CtaButton>
        ) : (
          <CtaButton onClick={() => handleOpenModal('register')} className="relative z-10">
            Create Free Account
          </CtaButton>
        )}
      </section>

      {/* --- MODAL 1: AUTHENTICATION --- */}
      <AuthForm
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        isModal={true}
        initialMode={authMode}
        onSuccess={(userData) => setUser(userData)}
      />

      {/* --- MODAL 2: INTERACTIVE SYLLABUS DETAIL --- */}
      {activeSyllabus && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveSyllabus(null);
          }}
        >
          <div className="glass-panel max-w-2xl w-full p-8 relative flex flex-col gap-6 border border-white/10 shadow-2xl max-h-[85vh] overflow-y-auto">
            <button 
              onClick={() => setActiveSyllabus(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl transition-colors cursor-pointer"
            >
              &times;
            </button>

            <div>
              <h3 className="text-2xl font-extrabold text-white mb-2 text-gradient">{activeSyllabus.title}</h3>
              <div className="flex flex-wrap gap-4 text-xs font-semibold tracking-wider text-gray-400 uppercase border-b border-white/5 pb-4 mb-4">
                <span className="text-[var(--accent-blue)]">⏱ {activeSyllabus.duration}</span>
                <span>•</span>
                <span className="text-[var(--accent-purple)]">🎓 {activeSyllabus.difficulty}</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {activeSyllabus.description}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Weekly Plan</h4>
              <ul className="flex flex-col gap-3 text-sm text-gray-200">
                {activeSyllabus.lessons.map((lesson, index) => (
                  <li key={index} className="flex gap-3 items-start bg-white/[0.02] p-3 rounded-lg border border-white/5">
                    <span className="text-[var(--accent-blue)] font-bold">0{index + 1}</span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-2 bg-gradient-to-r from-[var(--accent-purple)]/20 to-[var(--accent-blue)]/20 p-4 rounded-xl border border-[var(--accent-blue)]/10">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--accent-blue)] mb-2">Graduation Capstone Project</h4>
              <p className="text-sm text-gray-200 leading-relaxed font-medium">
                {activeSyllabus.project}
              </p>
            </div>

            <CtaButton 
              onClick={() => { 
                if (activeSyllabus.title === "Cutting-Edge AI Syllabus") {
                  window.location.href = '/sandbox/cutting-edge';
                } else if (activeSyllabus.title === "Deep Learning Syllabus") {
                  window.location.href = '/sandbox/deep-learning';
                } else if (activeSyllabus.title === "AI Foundations Syllabus") {
                  window.location.href = '/sandbox';
                } else {
                  setActiveSyllabus(null); 
                  scrollToSection('pricing'); 
                }
              }}
              className="w-full py-3 mt-4"
            >
              Start Learning this Path
            </CtaButton>
          </div>
        </div>
      )}

      {/* --- MODAL 3: ARTICLE READER --- */}
      {activeArticle && (
        <div 
          className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-[100] px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="glass-panel max-w-3xl w-full p-8 md:p-10 relative flex flex-col border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl transition-colors cursor-pointer z-10"
            >
              &times;
            </button>

            {/* Header info */}
            <div className="border-b border-white/10 pb-6 mb-6">
              <div className="flex gap-2 items-center text-xs font-semibold text-[var(--accent-blue)] uppercase tracking-wider mb-3">
                <span>By {activeArticle.author}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
                {activeArticle.title}
              </h3>
            </div>

            {/* Rendered Body (Custom styled content) */}
            <div className="prose prose-invert max-w-none text-gray-300 text-sm md:text-base leading-relaxed flex flex-col gap-6">
              {activeArticle.body.split('\n\n').map((para, i) => {
                if (para.startsWith('## ')) {
                  return <h2 key={i} className="text-xl md:text-2xl font-bold text-white mt-4 border-b border-white/5 pb-2">{para.replace('## ', '')}</h2>;
                }
                if (para.startsWith('### ')) {
                  return <h3 key={i} className="text-lg font-bold text-white mt-3">{para.replace('### ', '')}</h3>;
                }
                if (para.startsWith('*')) {
                  return <p key={i} className="italic text-gray-400 pl-4 border-l-2 border-[var(--accent-blue)] py-1">{para.replace(/\*/g, '')}</p>;
                }
                return <p key={i}>{para}</p>;
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
              <SecondaryButton 
                onClick={() => setActiveArticle(null)}
                className="py-2 px-6"
              >
                Close Reader
              </SecondaryButton>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 4: SIMULATED PLAN CHECKOUT --- */}
      {activeCheckout && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !checkoutLoading && !checkoutSuccess) {
              setActiveCheckout(null);
              setShowQrCode(false);
            }
          }}
        >
          <div className="glass-panel max-w-md w-full p-8 relative flex flex-col gap-6 border border-white/10 shadow-2xl">
            {/* Close Button */}
            {!checkoutLoading && !checkoutSuccess && (
              <button 
                onClick={() => {
                  setActiveCheckout(null);
                  setShowQrCode(false);
                }}
                className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl transition-colors cursor-pointer"
              >
                &times;
              </button>
            )}

            <div className="text-center">
              <h3 className="text-2xl font-extrabold text-white mb-2">Simulated Checkout</h3>
              <p className="text-sm text-gray-400">NeuralPath secure purchase sandbox environment</p>
            </div>

            {checkoutSuccess ? (
              <div className="text-center py-10 flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 flex items-center justify-center text-4xl animate-bounce">
                  ✓
                </div>
                <h4 className="text-lg font-bold text-white">Purchase Successful!</h4>
                <p className="text-sm text-gray-400">Your mock transaction has cleared and access has been unlocked.</p>
              </div>
            ) : generatingQr ? (
              <div className="text-center py-12 flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-t-[var(--accent-blue)] border-white/10 animate-spin mx-auto"></div>
                <h4 className="text-lg font-bold text-white mt-2">Connecting Secure Gateway</h4>
                <p className="text-sm text-gray-400">Generating dynamic QR code for your payment option...</p>
              </div>
            ) : showQrCode ? (
              <div className="flex flex-col gap-5 text-center py-1">
                <div className="flex items-center justify-between w-full border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    {paymentMethod === 'upi' ? (
                      <div className="bg-white p-1 rounded flex items-center justify-center h-6 w-10">
                        <img src={`/${selectedUpiApp}.svg`} alt={selectedUpiApp} className="h-full w-full object-contain" />
                      </div>
                    ) : (
                      <div className="bg-white/10 p-1 rounded flex items-center justify-center h-6 w-10 text-white">
                        💳
                      </div>
                    )}
                    <span className="text-xs font-bold text-white uppercase">
                      {paymentMethod === 'upi' ? `${selectedUpiApp}` : 'Card Payment'}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[var(--accent-blue)]">{activeCheckout.price}</span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    {paymentMethod === 'upi' ? 'Scan UPI QR to Pay' : 'Scan Card QR to Pay'}
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    {paymentMethod === 'upi' ? (
                      <>
                        Pay to: <span className="text-white font-semibold">Geddam Kartik Kumar</span> (Amount: <span className="text-[var(--accent-blue)] font-bold">₹{activeCheckout.price.includes('299') ? '299' : '2868'}</span>)
                      </>
                    ) : (
                      `Scan code to pay ${activeCheckout.price}`
                    )}
                  </p>
                </div>

                {/* QR Code Container with scanning overlay and camera brackets */}
                <div className="relative mx-auto bg-[#0a0f18] border border-[var(--accent-blue)] p-1.5 rounded-2xl shadow-[0_0_20px_rgba(0,240,255,0.2)] w-56 h-56 flex items-center justify-center overflow-hidden">
                  {/* Camera Viewfinder corners */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[var(--accent-blue)] z-30"></div>
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[var(--accent-blue)] z-30"></div>
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[var(--accent-blue)] z-30"></div>
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[var(--accent-blue)] z-30"></div>
                  
                  {/* QR code image loaded or dynamically generated */}
                  <div className="relative z-10 bg-white p-3 rounded-xl overflow-hidden w-full h-full flex items-center justify-center">
                    <img 
                      src={activeCheckout.price.includes('₹') 
                        ? `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(`upi://pay?pa=geddam.5352-7@waicici&pn=Geddam Kartik Kumar&am=${activeCheckout.price.includes('299') ? '299' : '2868'}&cu=INR`)}` 
                        : '/qr.jpg'
                      } 
                      alt="Payment QR Code" 
                      className="w-full h-full object-contain" 
                    />
                  </div>

                  {/* Moving laser scanner line */}
                  <div className="absolute left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[var(--accent-blue)] to-transparent shadow-[0_0_8px_#00f0ff] animate-scan z-20"></div>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl max-w-xs mx-auto w-full text-xs">
                    <div className="flex justify-between items-center text-gray-400">
                      <span>UPI ID:</span>
                      <span className="text-white font-mono font-semibold select-all bg-white/5 px-2 py-0.5 rounded border border-white/10 cursor-pointer" title="Click to select">
                        geddam.5352-7@waicici
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1 items-center">
                  <span className="text-xs text-gray-400">QR Code expires in</span>
                  <span className="text-base font-bold text-gradient font-mono tracking-wider">{formatTime(qrTimer)}</span>
                </div>

                <div className="flex flex-col gap-2 mt-2">
                  <CtaButton onClick={handleQrSuccess} className="w-full py-2.5">
                    Verify & Simulate Success
                  </CtaButton>
                  <SecondaryButton onClick={handleBackToOptions} className="w-full py-2 text-xs">
                    &larr; Back to Payment Options
                  </SecondaryButton>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                  <div className="flex justify-between items-center text-sm font-semibold text-gray-300 mb-1">
                    <span>Subscription Plan</span>
                    <span className="text-white">{activeCheckout.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-semibold text-gray-300">
                    <span>Billing Amount</span>
                    <span className="text-[var(--accent-blue)]">{activeCheckout.price}</span>
                  </div>
                </div>

                <div className="text-left">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">
                    Choose a payment option:
                  </label>
                  <div className="flex flex-col gap-3">
                    {activeCheckout.price.includes('₹') ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleSelectPaymentOption('upi', 'gpay')}
                          className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/5 hover:border-[var(--accent-blue)]/50 hover:bg-white/[0.08] transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="bg-white p-1 rounded-lg flex items-center justify-center h-8 w-12 border border-white/10 shadow-sm">
                              <img src="/gpay.svg" alt="Google Pay" className="h-full w-full object-contain" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">Google Pay</div>
                              <div className="text-[10px] text-gray-400">Pay using secure UPI via Google Pay</div>
                            </div>
                          </div>
                          <span className="text-gray-500 group-hover:text-white transition-colors">&rarr;</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectPaymentOption('upi', 'phonepe')}
                          className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/5 hover:border-[var(--accent-blue)]/50 hover:bg-white/[0.08] transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="bg-white p-1 rounded-lg flex items-center justify-center h-8 w-12 border border-white/10 shadow-sm">
                              <img src="/phonepe.svg" alt="PhonePe" className="h-full w-full object-contain" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">PhonePe</div>
                              <div className="text-[10px] text-gray-400">Pay using secure UPI via PhonePe</div>
                            </div>
                          </div>
                          <span className="text-gray-500 group-hover:text-white transition-colors">&rarr;</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectPaymentOption('upi', 'paytm')}
                          className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/5 hover:border-[var(--accent-blue)]/50 hover:bg-white/[0.08] transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="bg-white p-1 rounded-lg flex items-center justify-center h-8 w-12 border border-white/10 shadow-sm">
                              <img src="/paytm.svg" alt="Paytm" className="h-full w-full object-contain" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">Paytm</div>
                              <div className="text-[10px] text-gray-400">Pay using secure UPI via Paytm</div>
                            </div>
                          </div>
                          <span className="text-gray-500 group-hover:text-white transition-colors">&rarr;</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectPaymentOption('upi', 'amazonpay')}
                          className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/5 hover:border-[var(--accent-blue)]/50 hover:bg-white/[0.08] transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="bg-white p-1 rounded-lg flex items-center justify-center h-8 w-12 border border-white/10 shadow-sm">
                              <img src="/amazonpay.svg" alt="Amazon Pay" className="h-full w-full object-contain" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">Amazon Pay</div>
                              <div className="text-[10px] text-gray-400">Pay using secure UPI via Amazon Pay</div>
                            </div>
                          </div>
                          <span className="text-gray-500 group-hover:text-white transition-colors">&rarr;</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectPaymentOption('card')}
                          className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/5 hover:border-[var(--accent-blue)]/50 hover:bg-white/[0.08] transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="bg-white/10 p-2 rounded-lg flex items-center justify-center h-8 w-12 border border-white/10 shadow-sm">
                              <svg className="w-6 h-6 text-white group-hover:text-[var(--accent-blue)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                              </svg>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">Credit & Debit Card</div>
                              <div className="text-[10px] text-gray-400">Pay securely with Visa, Mastercard, or RuPay</div>
                            </div>
                          </div>
                          <span className="text-gray-500 group-hover:text-white transition-colors">&rarr;</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSelectPaymentOption('card')}
                        className="group flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/5 hover:border-[var(--accent-blue)]/50 hover:bg-white/[0.08] transition-all text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-white/10 p-2 rounded-lg flex items-center justify-center h-8 w-12 border border-white/10 shadow-sm">
                            <svg className="w-6 h-6 text-white group-hover:text-[var(--accent-blue)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">Credit & Debit Card</div>
                            <div className="text-[10px] text-gray-400">Pay securely with Visa, Mastercard, or Amex</div>
                          </div>
                        </div>
                        <span className="text-gray-500 group-hover:text-white transition-colors">&rarr;</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
