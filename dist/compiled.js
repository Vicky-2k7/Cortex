export default {
 "version": "3.12.16",
 "examples": [
  {
   "source": "print(\"Hello World\")",
   "tokens": "NAME  print\nOP  (\nSTRING  \"Hello World\"\nOP  )",
   "tree": "Module(\n  body=[\n    Expr(\n      value=Call(\n        func=Name(id='print', ctx=Load()),\n        args=[\n          Constant(value='Hello World')],\n        keywords=[]))],\n  type_ignores=[])",
   "bytecode": "  0 RESUME \n  2 PUSH_NULL \n  4 LOAD_NAME print\n  6 LOAD_CONST 'Hello World'\n  8 CALL \n 16 POP_TOP \n 18 RETURN_CONST None"
  },
  {
   "source": "price = 7\nprint(price * 5)",
   "tokens": "NAME  price\nOP  =\nNUMBER  7\nNAME  print\nOP  (\nNAME  price\nOP  *\nNUMBER  5\nOP  )",
   "tree": "Module(\n  body=[\n    Assign(\n      targets=[\n        Name(id='price', ctx=Store())],\n      value=Constant(value=7)),\n    Expr(\n      value=Call(\n        func=Name(id='print', ctx=Load()),\n        args=[\n          BinOp(\n            left=Name(id='price', ctx=Load()),\n            op=Mult(),\n            right=Constant(value=5))],\n        keywords=[]))],\n  type_ignores=[])",
   "bytecode": "  0 RESUME \n  2 LOAD_CONST 7\n  4 STORE_NAME price\n  6 PUSH_NULL \n  8 LOAD_NAME print\n 10 LOAD_NAME price\n 12 LOAD_CONST 5\n 14 BINARY_OP *\n 18 CALL \n 26 POP_TOP \n 28 RETURN_CONST None"
  },
  {
   "source": "def double(x):\n    return 2 * x\nprint(double(6))",
   "tokens": "NAME  def\nNAME  double\nOP  (\nNAME  x\nOP  )\nOP  :\nNAME  return\nNUMBER  2\nOP  *\nNAME  x\nNAME  print\nOP  (\nNAME  double\nOP  (\nNUMBER  6\nOP  )\nOP  )",
   "tree": "Module(\n  body=[\n    FunctionDef(\n      name='double',\n      args=arguments(\n        posonlyargs=[],\n        args=[\n          arg(arg='x')],\n        kwonlyargs=[],\n        kw_defaults=[],\n        defaults=[]),\n      body=[\n        Return(\n          value=BinOp(\n            left=Constant(value=2),\n            op=Mult(),\n            right=Name(id='x', ctx=Load())))],\n      decorator_list=[],\n      type_params=[]),\n    Expr(\n      value=Call(\n        func=Name(id='print', ctx=Load()),\n        args=[\n          Call(\n            func=Name(id='double', ctx=Load()),\n            args=[\n              Constant(value=6)],\n            keywords=[])],\n        keywords=[]))],\n  type_ignores=[])",
   "bytecode": "  0 RESUME \n  2 LOAD_CONST double\n  4 MAKE_FUNCTION \n  6 STORE_NAME double\n  8 PUSH_NULL \n 10 LOAD_NAME print\n 12 PUSH_NULL \n 14 LOAD_NAME double\n 16 LOAD_CONST 6\n 18 CALL \n 26 CALL \n 34 POP_TOP \n 36 RETURN_CONST None"
  }
 ],
 "graph": {
  "laptop": [
   "cpu",
   "motherboard",
   "keyboard",
   "ram"
  ],
  "cpu": [
   "cpu-cores",
   "alu",
   "registers",
   "cache"
  ],
  "motherboard": [
   "cpu",
   "ram",
   "ssd",
   "cooling"
  ],
  "keyboard": [
   "transistor",
   "logic-gates",
   "laptop",
   "cpu"
  ],
  "gpu": [
   "cpu",
   "ram",
   "transistor",
   "game"
  ],
  "ram": [
   "cache",
   "transistor",
   "binary",
   "laptop"
  ],
  "ssd": [
   "transistor",
   "binary",
   "laptop",
   "cpu"
  ],
  "battery": [
   "motherboard",
   "cooling",
   "transistor",
   "logic-gates"
  ],
  "cooling": [
   "cpu",
   "gpu",
   "battery",
   "transistor"
  ],
  "cpu-cores": [
   "alu",
   "registers",
   "cache",
   "laptop"
  ],
  "alu": [
   "registers",
   "logic-gates",
   "binary",
   "laptop"
  ],
  "registers": [
   "alu",
   "cache",
   "binary",
   "laptop"
  ],
  "cache": [
   "cpu",
   "ram",
   "laptop",
   "motherboard"
  ],
  "transistor": [
   "logic-gates",
   "semiconductor",
   "binary",
   "battery"
  ],
  "logic-gates": [
   "transistor",
   "alu",
   "binary",
   "battery"
  ],
  "binary": [
   "logic-gates",
   "ram",
   "battery",
   "cooling"
  ],
  "programming-languages": [
   "compiler",
   "typescript",
   "javascript",
   "python"
  ],
  "compiler": [
   "programming-languages",
   "typescript",
   "javascript",
   "python"
  ],
  "internet": [
   "dns",
   "api",
   "frontend",
   "backend"
  ],
  "dns": [
   "internet",
   "backend",
   "router",
   "switch"
  ],
  "api": [
   "frontend",
   "backend",
   "internet",
   "website"
  ],
  "frontend": [
   "api",
   "backend",
   "website",
   "mobile-apps"
  ],
  "backend": [
   "api",
   "frontend",
   "website",
   "mobile-apps"
  ],
  "database": [
   "postgresql",
   "mysql",
   "mongodb",
   "redis"
  ],
  "neural-network": [
   "embeddings",
   "rag",
   "deep-learning",
   "multilayer-perceptron"
  ],
  "embeddings": [
   "vector-database",
   "neural-network",
   "rag",
   "embedding-models"
  ],
  "vector-database": [
   "embeddings",
   "rag",
   "embedding-models",
   "natural-language-processing"
  ],
  "rag": [
   "embeddings",
   "vector-database",
   "neural-network",
   "training"
  ],
  "deployment": [
   "docker",
   "cloud-computing",
   "distributed-systems",
   "monitoring"
  ],
  "docker": [
   "deployment",
   "kubernetes",
   "docker-compose",
   "cloud-computing"
  ],
  "git": [
   "github",
   "open-source",
   "unit-testing",
   "devops"
  ],
  "encryption": [
   "authentication"
  ],
  "authentication": [
   "encryption"
  ],
  "typescript": [
   "programming-languages",
   "compiler",
   "javascript",
   "python"
  ],
  "javascript": [
   "typescript",
   "programming-languages",
   "compiler",
   "python"
  ],
  "python": [
   "programming-languages",
   "compiler",
   "typescript",
   "javascript"
  ],
  "java": [
   "programming-languages",
   "compiler",
   "typescript",
   "javascript"
  ],
  "llm": [
   "rag",
   "embeddings",
   "neural-network",
   "ai-agents"
  ],
  "ai-agents": [
   "llm",
   "inference",
   "assistant",
   "small-language-models"
  ],
  "cloud-computing": [
   "deployment",
   "docker",
   "distributed-systems",
   "monitoring"
  ],
  "operating-systems": [
   "cpu",
   "ram",
   "ssd",
   "scheduling"
  ],
  "iot": [
   "blockchain",
   "robotics",
   "quantum"
  ],
  "blockchain": [
   "iot",
   "robotics",
   "quantum"
  ],
  "semiconductor": [
   "transistor",
   "logic-gates",
   "battery",
   "cooling"
  ],
  "router": [
   "internet",
   "dns",
   "switch",
   "tcp"
  ],
  "switch": [
   "internet",
   "router",
   "dns",
   "tcp"
  ],
  "tcp": [
   "internet",
   "router",
   "dns",
   "switch"
  ],
  "website": [
   "api",
   "frontend",
   "dns",
   "tcp"
  ],
  "firewall": [
   "tcp",
   "internet",
   "dns",
   "router"
  ],
  "scheduling": [
   "operating-systems",
   "cpu",
   "virtual-memory",
   "memory-management"
  ],
  "virtual-memory": [
   "operating-systems",
   "ram",
   "scheduling",
   "memory-management"
  ],
  "memory-management": [
   "virtual-memory",
   "ram",
   "operating-systems",
   "scheduling"
  ],
  "file-systems": [
   "operating-systems",
   "ssd",
   "scheduling",
   "virtual-memory"
  ],
  "system-calls": [
   "operating-systems",
   "file-systems",
   "scheduling",
   "virtual-memory"
  ],
  "interpreter": [
   "compiler",
   "python",
   "programming-languages",
   "typescript"
  ],
  "transformer": [
   "llm",
   "embeddings",
   "neural-network",
   "attention"
  ],
  "training": [
   "transformer",
   "neural-network",
   "backpropagation",
   "fine-tuning"
  ],
  "inference": [
   "transformer",
   "neural-network",
   "llm",
   "ai-agents"
  ],
  "backpropagation": [
   "transformer",
   "neural-network",
   "training",
   "fine-tuning"
  ],
  "attention": [
   "transformer",
   "neural-network",
   "training",
   "backpropagation"
  ],
  "ai": [
   "neural-network",
   "training",
   "inference",
   "supervised-learning"
  ],
  "quantum": [
   "iot",
   "blockchain",
   "robotics"
  ],
  "networks": [
   "internet",
   "router",
   "switch",
   "tcp"
  ],
  "video": [
   "internet",
   "dns",
   "tcp",
   "router"
  ],
  "assistant": [
   "llm",
   "rag",
   "ai-agents",
   "inference"
  ],
  "game": [
   "gpu",
   "cpu",
   "ram",
   "ssd"
  ],
  "machine-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "semi-supervised-learning"
  ],
  "supervised-learning": [
   "ai",
   "unsupervised-learning",
   "semi-supervised-learning",
   "machine-learning"
  ],
  "unsupervised-learning": [
   "ai",
   "supervised-learning",
   "semi-supervised-learning",
   "machine-learning"
  ],
  "semi-supervised-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "self-supervised-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "reinforcement-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "online-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "active-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "transfer-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "federated-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "continual-learning": [
   "ai",
   "supervised-learning",
   "unsupervised-learning",
   "machine-learning"
  ],
  "linear-regression": [
   "logistic-regression",
   "polynomial-regression",
   "machine-learning",
   "decision-trees"
  ],
  "logistic-regression": [
   "linear-regression",
   "polynomial-regression",
   "machine-learning",
   "decision-trees"
  ],
  "polynomial-regression": [
   "linear-regression",
   "logistic-regression",
   "machine-learning",
   "decision-trees"
  ],
  "decision-trees": [
   "machine-learning",
   "linear-regression",
   "logistic-regression",
   "polynomial-regression"
  ],
  "random-forest": [
   "machine-learning",
   "linear-regression",
   "logistic-regression",
   "polynomial-regression"
  ],
  "support-vector-machines": [
   "linear-regression",
   "logistic-regression",
   "polynomial-regression",
   "machine-learning"
  ],
  "k-nearest-neighbors": [
   "linear-regression",
   "logistic-regression",
   "polynomial-regression",
   "machine-learning"
  ],
  "naive-bayes": [
   "linear-regression",
   "logistic-regression",
   "polynomial-regression",
   "machine-learning"
  ],
  "k-means-clustering": [
   "hierarchical-clustering",
   "dbscan",
   "principal-component-analysis",
   "machine-learning"
  ],
  "hierarchical-clustering": [
   "k-means-clustering",
   "dbscan",
   "principal-component-analysis",
   "machine-learning"
  ],
  "dbscan": [
   "k-means-clustering",
   "hierarchical-clustering",
   "principal-component-analysis",
   "machine-learning"
  ],
  "principal-component-analysis": [
   "k-means-clustering",
   "hierarchical-clustering",
   "dbscan",
   "machine-learning"
  ],
  "gaussian-mixture-models": [
   "k-means-clustering",
   "hierarchical-clustering",
   "dbscan",
   "machine-learning"
  ],
  "isolation-forest": [
   "k-means-clustering",
   "hierarchical-clustering",
   "dbscan",
   "machine-learning"
  ],
  "hidden-markov-models": [
   "k-means-clustering",
   "hierarchical-clustering",
   "dbscan",
   "machine-learning"
  ],
  "gradient-boosting": [
   "decision-trees",
   "adaboost",
   "xgboost",
   "lightgbm"
  ],
  "adaboost": [
   "decision-trees",
   "gradient-boosting",
   "xgboost",
   "lightgbm"
  ],
  "xgboost": [
   "decision-trees",
   "gradient-boosting",
   "adaboost",
   "lightgbm"
  ],
  "lightgbm": [
   "decision-trees",
   "gradient-boosting",
   "adaboost",
   "xgboost"
  ],
  "catboost": [
   "decision-trees",
   "gradient-boosting",
   "adaboost",
   "xgboost"
  ],
  "deep-learning": [
   "neural-network",
   "multilayer-perceptron",
   "convolutional-neural-network",
   "recurrent-neural-network"
  ],
  "multilayer-perceptron": [
   "convolutional-neural-network",
   "recurrent-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "convolutional-neural-network": [
   "multilayer-perceptron",
   "recurrent-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "recurrent-neural-network": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "long-short-term-memory": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "gated-recurrent-unit": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "autoencoders": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "variational-autoencoders": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "generative-adversarial-networks": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "diffusion-models": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "graph-neural-networks": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "mixture-of-experts": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "state-space-models": [
   "multilayer-perceptron",
   "convolutional-neural-network",
   "neural-network",
   "deep-learning"
  ],
  "gpt": [
   "claude",
   "gemini",
   "grok",
   "llm"
  ],
  "claude": [
   "gpt",
   "gemini",
   "grok",
   "llm"
  ],
  "gemini": [
   "gpt",
   "claude",
   "grok",
   "llm"
  ],
  "grok": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "llama": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "mistral": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "mixtral": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "deepseek": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "qwen": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "gemma": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "phi": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "bert": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "roberta": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "t5": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "falcon": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "clip": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "whisper": [
   "gpt",
   "claude",
   "gemini",
   "llm"
  ],
  "classical-ai": [
   "ai",
   "computer-vision",
   "natural-language-processing",
   "generative-ai"
  ],
  "natural-language-processing": [
   "generative-ai",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "computer-vision": [
   "natural-language-processing",
   "generative-ai",
   "ai",
   "classical-ai"
  ],
  "generative-ai": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "small-language-models": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "vision-language-models": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "multimodal-ai": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "speech-recognition": [
   "computer-vision",
   "natural-language-processing",
   "ai",
   "classical-ai"
  ],
  "text-to-speech": [
   "computer-vision",
   "natural-language-processing",
   "ai",
   "classical-ai"
  ],
  "image-generation": [
   "computer-vision",
   "natural-language-processing",
   "ai",
   "classical-ai"
  ],
  "video-generation": [
   "computer-vision",
   "natural-language-processing",
   "ai",
   "classical-ai"
  ],
  "audio-generation": [
   "computer-vision",
   "natural-language-processing",
   "ai",
   "classical-ai"
  ],
  "robotics": [
   "iot",
   "blockchain",
   "quantum"
  ],
  "recommendation-systems": [
   "ai",
   "classical-ai",
   "computer-vision",
   "natural-language-processing"
  ],
  "agentic-ai": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "knowledge-graphs": [
   "ai",
   "classical-ai",
   "computer-vision",
   "natural-language-processing"
  ],
  "embedding-models": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "fine-tuning": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "quantization": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "knowledge-distillation": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "ai-evaluation": [
   "ai",
   "classical-ai",
   "computer-vision",
   "natural-language-processing"
  ],
  "mlops": [
   "ai",
   "classical-ai",
   "computer-vision",
   "natural-language-processing"
  ],
  "llmops": [
   "natural-language-processing",
   "computer-vision",
   "ai",
   "classical-ai"
  ],
  "ai-safety-and-alignment": [
   "ai",
   "classical-ai",
   "computer-vision",
   "natural-language-processing"
  ],
  "postgresql": [
   "database",
   "mysql",
   "mongodb",
   "redis"
  ],
  "mysql": [
   "database",
   "postgresql",
   "mongodb",
   "redis"
  ],
  "mongodb": [
   "database",
   "postgresql",
   "mysql",
   "redis"
  ],
  "redis": [
   "database",
   "postgresql",
   "mysql",
   "mongodb"
  ],
  "sqlite": [
   "database",
   "postgresql",
   "mysql",
   "mongodb"
  ],
  "instruction-sets": [
   "cpu",
   "threads",
   "clock-speed",
   "processor-families"
  ],
  "threads": [
   "cpu",
   "instruction-sets",
   "clock-speed",
   "processor-families"
  ],
  "clock-speed": [
   "cpu",
   "instruction-sets",
   "threads",
   "processor-families"
  ],
  "processor-families": [
   "cpu",
   "instruction-sets",
   "threads",
   "clock-speed"
  ],
  "chip-fabrication": [
   "cpu",
   "instruction-sets",
   "threads",
   "clock-speed"
  ],
  "data-structures": [
   "algorithms",
   "programming-languages",
   "terminal",
   "compiler"
  ],
  "algorithms": [
   "data-structures",
   "programming-languages",
   "terminal",
   "compiler"
  ],
  "mobile-apps": [
   "api",
   "frontend",
   "backend",
   "website"
  ],
  "distributed-systems": [
   "deployment",
   "cloud-computing",
   "monitoring",
   "docker"
  ],
  "devops": [
   "git",
   "github",
   "open-source",
   "unit-testing"
  ],
  "virtual-machines": [
   "operating-systems",
   "scheduling",
   "virtual-memory",
   "memory-management"
  ],
  "embedded-systems": [
   "laptop",
   "cpu",
   "motherboard",
   "keyboard"
  ],
  "data-engineering": [
   "data-science",
   "database",
   "postgresql",
   "mysql"
  ],
  "data-science": [
   "data-engineering",
   "database",
   "postgresql",
   "mysql"
  ],
  "high-performance-computing": [
   "gpu",
   "game",
   "cuda",
   "laptop"
  ],
  "cuda": [
   "gpu",
   "game",
   "high-performance-computing",
   "laptop"
  ],
  "kubernetes": [
   "docker",
   "docker-compose",
   "deployment",
   "cloud-computing"
  ],
  "computer-fundamentals": [
   "cpu",
   "instructions",
   "input-output",
   "laptop"
  ],
  "instructions": [
   "cpu",
   "computer-fundamentals",
   "input-output",
   "laptop"
  ],
  "input-output": [
   "cpu",
   "computer-fundamentals",
   "instructions",
   "laptop"
  ],
  "bits": [
   "bytes",
   "hexadecimal",
   "binary",
   "laptop"
  ],
  "bytes": [
   "bits",
   "hexadecimal",
   "binary",
   "laptop"
  ],
  "hexadecimal": [
   "bits",
   "bytes",
   "binary",
   "laptop"
  ],
  "files": [
   "folders",
   "file-systems",
   "laptop",
   "cpu"
  ],
  "folders": [
   "files",
   "file-systems",
   "laptop",
   "cpu"
  ],
  "32-bit": [
   "ram",
   "64-bit",
   "laptop",
   "cpu"
  ],
  "64-bit": [
   "ram",
   "32-bit",
   "laptop",
   "cpu"
  ],
  "windows": [
   "kernels",
   "processes",
   "drivers",
   "operating-systems"
  ],
  "kernels": [
   "windows",
   "processes",
   "drivers",
   "operating-systems"
  ],
  "processes": [
   "windows",
   "kernels",
   "drivers",
   "operating-systems"
  ],
  "drivers": [
   "windows",
   "kernels",
   "processes",
   "operating-systems"
  ],
  "macos": [
   "windows",
   "kernels",
   "processes",
   "operating-systems"
  ],
  "dual-boot": [
   "windows",
   "kernels",
   "processes",
   "operating-systems"
  ],
  "software-architecture": [
   "programming-languages",
   "desktop-applications",
   "compiler",
   "typescript"
  ],
  "desktop-applications": [
   "programming-languages",
   "software-architecture",
   "compiler",
   "typescript"
  ],
  "web-application": [
   "gui",
   "internet",
   "dns",
   "router"
  ],
  "gui": [
   "web-application",
   "internet",
   "dns",
   "router"
  ],
  "sensors": [
   "input-output",
   "microcontrollers",
   "laptop",
   "cpu"
  ],
  "microcontrollers": [
   "input-output",
   "sensors",
   "laptop",
   "cpu"
  ],
  "terminal": [
   "shell",
   "cli",
   "shell-scripting",
   "data-structures"
  ],
  "shell": [
   "cli",
   "shell-scripting",
   "terminal",
   "powershell"
  ],
  "cli": [
   "shell",
   "shell-scripting",
   "terminal",
   "powershell"
  ],
  "shell-scripting": [
   "shell",
   "cli",
   "terminal",
   "powershell"
  ],
  "powershell": [
   "shell",
   "cli",
   "terminal",
   "shell-scripting"
  ],
  "linux": [
   "wsl",
   "operating-systems",
   "scheduling",
   "virtual-memory"
  ],
  "wsl": [
   "linux",
   "operating-systems",
   "scheduling",
   "virtual-memory"
  ],
  "package-managers": [
   "npm",
   "pip",
   "programming-languages",
   "data-structures"
  ],
  "npm": [
   "package-managers",
   "pip",
   "programming-languages",
   "data-structures"
  ],
  "pip": [
   "package-managers",
   "npm",
   "programming-languages",
   "data-structures"
  ],
  "node-js": [
   "api",
   "frontend",
   "backend",
   "website"
  ],
  "docker-compose": [
   "docker",
   "monitoring",
   "environment-variables",
   "kubernetes"
  ],
  "environment-variables": [
   "monitoring",
   "docker",
   "docker-compose",
   "deployment"
  ],
  "github": [
   "git",
   "open-source",
   "unit-testing",
   "devops"
  ],
  "open-source": [
   "git",
   "github",
   "unit-testing",
   "devops"
  ],
  "unit-testing": [
   "git",
   "github",
   "open-source",
   "devops"
  ],
  "monitoring": [
   "deployment",
   "docker-compose",
   "environment-variables",
   "cloud-computing"
  ],
  "rom": [
   "motherboard",
   "laptop",
   "cpu",
   "keyboard"
  ],
  "hdd": [
   "ssd",
   "laptop",
   "cpu",
   "motherboard"
  ],
  "buses": [
   "motherboard",
   "laptop",
   "cpu",
   "keyboard"
  ],
  "machine-code": [
   "programming-languages",
   "compiler",
   "typescript",
   "javascript"
  ],
  "assembly": [
   "machine-code",
   "programming-languages",
   "compiler",
   "typescript"
  ],
  "bytecode": [
   "interpreter",
   "programming-languages",
   "compiler",
   "typescript"
  ],
  "runtime": [
   "bytecode",
   "programming-languages",
   "compiler",
   "typescript"
  ],
  "jit": [
   "runtime",
   "programming-languages",
   "compiler",
   "typescript"
  ],
  "garbage-collection": [
   "runtime",
   "programming-languages",
   "compiler",
   "typescript"
  ],
  "packets": [
   "networks",
   "internet",
   "dns",
   "router"
  ],
  "bandwidth": [
   "packets",
   "internet",
   "dns",
   "router"
  ],
  "latency": [
   "bandwidth",
   "internet",
   "dns",
   "router"
  ],
  "ip-address": [
   "packets",
   "internet",
   "dns",
   "router"
  ],
  "routing": [
   "ip-address",
   "internet",
   "dns",
   "router"
  ],
  "ports": [
   "ip-address",
   "internet",
   "dns",
   "router"
  ]
 }
}
