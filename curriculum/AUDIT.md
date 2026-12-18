# Lesson audit

Actions describe visual design priorities. Structural checks cannot assess comprehension.

|Lesson|Domain|Scene|Action|Stages|Prerequisites|Links|
|---|---|---|---|---|---|---|
|Laptop|hardware|laptop|Expand|9|computer, data, code, bit, chip, memory, power|keyboard, motherboard, cpu, gpu, ram, ssd, battery, cooling|
|CPU|hardware|cpu|Expand|5|computer, data, code, bit, chip, memory, power|cpu-cores, alu, registers, cache, transistor|
|Motherboard|hardware|motherboard|Expand|4|computer, data, code, bit, chip, memory, power|cpu, ram, gpu, ssd, cooling|
|Keyboard|hardware|keyboard|Retain|3|computer, data, code, bit, chip, memory, power|logic-gates, transistor|
|GPU|hardware|gpu|Retain|3|computer, data, code, bit, chip, memory, graphics, program|cpu, ram, transistor|
|RAM|hardware|ram|Retain|4|computer, data, code, bit, chip, memory, power|transistor, binary, cache|
|SSD|hardware|ssd|Retain|4|computer, data, code, bit, chip, memory, power|transistor, binary|
|Battery|hardware|battery|Retain|3|computer, data, bit, power, code, chip|motherboard|
|Cooling|hardware|cooling|Retain|3|computer, data, bit, power, code, chip|cpu, gpu|
|CPU cores|hardware|cores|Retain|4|computer, data, code, bit, chip, memory, power|alu, registers, cache|
|ALU|hardware|alu|Retain|4|computer, data, code, bit, chip, memory, power|logic-gates, registers, binary|
|Registers|hardware|registers|Retain|3|computer, data, code, bit, chip, memory, power|alu, binary, cache|
|Cache|hardware|cache|Expand|4|computer, data, code, bit, chip, memory, power|ram, cpu|
|Transistor|hardware|transistor|Retain|4|computer, data, bit, power, code, chip|logic-gates, binary, semiconductor|
|Logic gates|hardware|logic|Retain|4|computer, data, bit, power, code, chip|transistor, alu, binary|
|Binary|hardware|binary|Retain|4|computer, data, bit|logic-gates, ram|
|Programming languages|software|flow|Replace default with flow|4|computer, data, code, program, bit, chip, memory|compiler, cpu|
|Compiler|software|flow|Replace default with flow|4|computer, data, code, program, bit, chip, memory|programming-languages, cpu|
|Internet|web|network|Improve|5|computer, data, code, net, server|dns, api, backend, frontend|
|DNS|web|flow|Replace default with flow|4|computer, data, code, net, server|internet, backend|
|API|web|flow|Replace default with flow|5|computer, data, code, net, server, program|frontend, backend, database, internet|
|Frontend|web|flow|Replace default with flow|4|computer, data, code, net, server, program|api, backend, programming-languages|
|Backend|web|flow|Replace default with flow|5|computer, data, code, net, server, program|api, database, authentication|
|Database|data|database|Retain|4|computer, data, code, store, net, server|backend, api, vector-database|
|Neural network|ai|neural|Improve|4|computer, data, code, ai, ml, model, networks, predict|gpu, embeddings, rag|
|Embeddings|ai|vectors|Improve|4|computer, data, code, ai, ml, model, vector, embed, store|vector-database, rag, neural-network|
|Vector database|ai|vectors|Improve|4|computer, data, code, ai, ml, model, vector, embed, store|embeddings, rag, database|
|RAG|ai|flow|Replace default with flow|13|computer, data, code, ai, ml, model, language, source, retrieve, chunks, vector, embed, store, search, large, bit, tokens, context, networks, attention, transform, train, weights, generate|embeddings, vector-database, neural-network, api|
|Deployment|cloud|flow|Replace default with flow|5|computer, data, code, net, server, cloud, bit, chip, memory, os|git, docker, frontend, backend|
|Docker|cloud|containers|Retain|4|computer, data, code, bit, chip, memory, os, net, server, cloud, box|deployment, backend|
|Git|engineering|git|Retain|4|computer, data, code, folder, net, server, project|deployment, programming-languages|
|Encryption|security|flow|Replace default with flow|4|computer, data, code, net, server, bit|authentication, internet|
|Authentication|security|flow|Replace default with flow|4|computer, data, code, net, server, bit|backend, encryption, api|
|TypeScript|software|flow|Replace default with flow|4|computer, data, code, program, bit, chip, memory|programming-languages, compiler, javascript|
|JavaScript|software|flow|Replace default with flow|4|computer, data, code, program, bit, chip, memory|frontend, api, typescript|
|Python|software|flow|Replace default with flow|4|computer, data, code, program, bit, chip, memory|programming-languages, backend, neural-network|
|Java|software|flow|Replace default with flow|4|computer, data, code, program, bit, chip, memory|programming-languages, compiler, backend|
|LLM|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, truth, net, server|neural-network, embeddings, rag|
|AI agents|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, truth, net, server|llm, api, authentication|
|Cloud computing|cloud|flow|Replace default with flow|5|computer, data, code, net, server, cloud, bit, chip, memory, os|deployment, docker, internet|
|Operating systems|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, os|cpu, ram, ssd, programming-languages|
|IoT|emerging|flow|Replace default with flow|5|computer, data, code, bit, chip, net|internet, api, cloud-computing|
|Blockchain|emerging|flow|Replace default with flow|5|computer, data, code, bit, chip, net|encryption, internet, database|
|Semiconductor physics|hardware|flow|Replace default with flow|4|computer, data, bit, power, code, chip|transistor, logic-gates|
|Router|web|flow|Replace default with flow|4|computer, data, code, net, server|internet, dns|
|Network switch|web|flow|Replace default with flow|4|computer, data, code, net, server|router, internet|
|TCP|web|flow|Replace default with flow|4|computer, data, code, net, server|internet, router|
|Website|web|flow|Replace default with flow|5|computer, data, code, net, server, program|dns, tcp, frontend, api|
|Firewall|web|flow|Replace default with flow|4|computer, data, code, net, server|tcp, authentication|
|Scheduling|hardware|flow|Replace default with flow|4|computer, data, code, bit, chip, memory, os|cpu, operating-systems|
|Virtual memory|hardware|flow|Replace default with flow|4|computer, data, code, bit, chip, memory, os|ram, operating-systems|
|Memory management|hardware|flow|Replace default with flow|4|computer, data, code, bit, chip, memory, os|virtual-memory, ram|
|File systems|hardware|flow|Replace default with flow|4|computer, data, code, bit, chip, memory, os|ssd, operating-systems|
|System calls|hardware|flow|Replace default with flow|4|computer, data, code, bit, chip, memory, os|file-systems, operating-systems|
|Interpreter|software|flow|Replace default with flow|4|computer, data, code, program, bit, chip, memory|compiler, python|
|Transformer|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform|embeddings, llm, neural-network|
|Training|ai|flow|Replace default with flow|4|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights|neural-network, transformer|
|Inference|ai|flow|Replace default with flow|4|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, truth, net, server|neural-network, transformer|
|Backpropagation|ai|flow|Replace default with flow|4|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights|neural-network, transformer|
|Attention|ai|flow|Replace default with flow|4|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform|neural-network, transformer|
|Artificial intelligence|ai|flow|Replace default with flow|5|computer, data, code, ai, program|training, inference, neural-network|
|Quantum computing|emerging|flow|Replace default with flow|4|computer, data, bit, quantum|binary, logic-gates|
|Computer networks|web|flow|Replace default with flow|4|computer, data, code, net, server|switch, router, tcp, internet|
|Streaming a video|web|flow|Replace default with flow|7|computer, data, code, net, server, bit, chip, memory, graphics|operating-systems, dns, tcp, internet, ram, gpu|
|Asking an AI assistant|ai|flow|Replace default with flow|7|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, truth, net, server|frontend, api, llm, gpu, rag|
|Launching a game|hardware|flow|Replace default with flow|6|computer, data, code, bit, chip, memory, graphics, program|ssd, ram, cpu, gpu|
|Machine learning|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict|ai, supervised-learning, unsupervised-learning, semi-supervised-learning|
|Supervised learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, unsupervised-learning, semi-supervised-learning|
|Unsupervised learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, semi-supervised-learning|
|Semi-supervised learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Self-supervised learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Reinforcement learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Online learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Active learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Transfer learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Federated learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Continual learning|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, machine-learning, supervised-learning, unsupervised-learning|
|Linear regression|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, logistic-regression, polynomial-regression, decision-trees|
|Logistic regression|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, linear-regression, polynomial-regression, decision-trees|
|Polynomial regression|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, linear-regression, logistic-regression, decision-trees|
|Decision trees|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, tree|machine-learning, linear-regression, logistic-regression, polynomial-regression|
|Random forest|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, tree|machine-learning, linear-regression, logistic-regression, polynomial-regression|
|Support vector machines (SVM)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, linear-regression, logistic-regression, polynomial-regression|
|K-nearest neighbors (KNN)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, linear-regression, logistic-regression, polynomial-regression|
|Naive Bayes|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, linear-regression, logistic-regression, polynomial-regression|
|K-means clustering|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, hierarchical-clustering, dbscan, principal-component-analysis|
|Hierarchical clustering|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, k-means-clustering, dbscan, principal-component-analysis|
|DBSCAN|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, k-means-clustering, hierarchical-clustering, principal-component-analysis|
|Principal component analysis (PCA)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, k-means-clustering, hierarchical-clustering, dbscan|
|Gaussian mixture models (GMM)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, k-means-clustering, hierarchical-clustering, dbscan|
|Isolation forest|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, k-means-clustering, hierarchical-clustering, dbscan|
|Hidden Markov models (HMM)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, vector|machine-learning, k-means-clustering, hierarchical-clustering, dbscan|
|Gradient boosting|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, tree|decision-trees, adaboost, xgboost, lightgbm|
|AdaBoost|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, tree|decision-trees, gradient-boosting, xgboost, lightgbm|
|XGBoost|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, tree|decision-trees, gradient-boosting, adaboost, lightgbm|
|LightGBM|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, tree|decision-trees, gradient-boosting, adaboost, xgboost|
|CatBoost|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, tree|decision-trees, gradient-boosting, adaboost, xgboost|
|Deep learning|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, networks, predict|neural-network, multilayer-perceptron, convolutional-neural-network, recurrent-neural-network|
|Multilayer perceptron (MLP)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, convolutional-neural-network, recurrent-neural-network|
|CNN|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, recurrent-neural-network|
|RNN|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Long short-term memory (LSTM)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Gated recurrent unit (GRU)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Autoencoders|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Variational autoencoders (VAE)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Generative adversarial networks (GAN)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Diffusion models|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Graph neural networks (GNN)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|Mixture of experts (MoE)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|State space models (SSM)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, predict, networks, vector|neural-network, deep-learning, multilayer-perceptron, convolutional-neural-network|
|GPT|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, claude, gemini, grok|
|Claude|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, gemini, grok|
|Gemini|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, grok|
|Grok|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Llama|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Mistral|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Mixtral|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|DeepSeek|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Qwen|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Gemma|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Phi|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|BERT|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|RoBERTa|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|T5|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Falcon|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|CLIP|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Whisper|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, family, access|llm, gpt, claude, gemini|
|Classical AI|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, natural-language-processing, computer-vision, generative-ai|
|NLP|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, vector, embed, networks|ai, classical-ai, computer-vision, generative-ai|
|Computer vision|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, networks, vector|ai, classical-ai, natural-language-processing, generative-ai|
|Generative AI|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, vector, embed, networks|ai, classical-ai, natural-language-processing, computer-vision|
|Small language models (SLM)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, truth, net, server|ai, classical-ai, natural-language-processing, computer-vision|
|Vision language models (VLM)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, vector, embed, networks|ai, classical-ai, natural-language-processing, computer-vision|
|Multimodal AI|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, vector, embed, networks|ai, classical-ai, natural-language-processing, computer-vision|
|Speech recognition|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, networks, vector|ai, classical-ai, natural-language-processing, computer-vision|
|Text-to-speech (TTS)|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, networks, vector|ai, classical-ai, natural-language-processing, computer-vision|
|Image generation|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, networks, vector|ai, classical-ai, natural-language-processing, computer-vision|
|Video generation|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, networks, vector|ai, classical-ai, natural-language-processing, computer-vision|
|Audio generation|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, networks, vector|ai, classical-ai, natural-language-processing, computer-vision|
|Robotics|emerging|flow|Replace default with flow|5|computer, data, code, bit, chip, ai|ai, classical-ai, natural-language-processing, computer-vision|
|Recommendation systems|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, classical-ai, natural-language-processing, computer-vision|
|Agentic AI|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, truth, net, server|ai, classical-ai, natural-language-processing, computer-vision|
|Knowledge graphs|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, classical-ai, natural-language-processing, computer-vision|
|Embedding models|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, vector, embed, store|ai, classical-ai, natural-language-processing, computer-vision|
|Fine-tuning|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights|ai, classical-ai, natural-language-processing, computer-vision|
|Quantization|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights|ai, classical-ai, natural-language-processing, computer-vision|
|Knowledge distillation|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights|ai, classical-ai, natural-language-processing, computer-vision|
|AI evaluation|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, classical-ai, natural-language-processing, computer-vision|
|MLOps|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, classical-ai, natural-language-processing, computer-vision|
|LLMOps|ai|flow|Replace default with flow|5|computer, data, code, ai, ml, model, language, large, bit, tokens, vector, embed, networks, attention, transform, train, weights, generate, truth, net, server|ai, classical-ai, natural-language-processing, computer-vision|
|AI safety and alignment|ai|flow|Replace default with flow|5|computer, data, code, ai, program|ai, classical-ai, natural-language-processing, computer-vision|
|PostgreSQL|data|flow|Replace default with flow|5|computer, data, code, store, net, server|database, mysql, mongodb, redis|
|MySQL|data|flow|Replace default with flow|5|computer, data, code, store, net, server|database, postgresql, mongodb, redis|
|MongoDB|data|flow|Replace default with flow|5|computer, data, code, store, net, server|database, postgresql, mysql, redis|
|Redis|data|flow|Replace default with flow|5|computer, data, code, store, net, server|database, postgresql, mysql, mongodb|
|SQLite|data|flow|Replace default with flow|5|computer, data, code, store, net, server|database, postgresql, mysql, mongodb|
|Instruction sets (ISA)|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|cpu, threads, clock-speed, processor-families|
|Threads|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|cpu, instruction-sets, clock-speed, processor-families|
|Clock speed|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|cpu, instruction-sets, threads, processor-families|
|Processor families|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|cpu, instruction-sets, threads, clock-speed|
|Chip fabrication|hardware|flow|Replace default with flow|5|computer, data, bit, power, code, chip|cpu, instruction-sets, threads, clock-speed|
|Data structures|software|flow|Replace default with flow|5|computer, data, code, program|programming-languages, algorithms, mobile-apps, distributed-systems|
|Algorithms|software|flow|Replace default with flow|5|computer, data, code, program|programming-languages, data-structures, mobile-apps, distributed-systems|
|Mobile apps|web|flow|Replace default with flow|5|computer, data, code, net, server, program|programming-languages, data-structures, algorithms, distributed-systems|
|Distributed systems|cloud|flow|Replace default with flow|5|computer, data, code, net, server, cloud, bit, chip, memory, os|programming-languages, data-structures, algorithms, mobile-apps|
|DevOps|engineering|flow|Replace default with flow|5|computer, data, code, program, net, server|programming-languages, data-structures, algorithms, mobile-apps|
|Virtual machines|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, os|programming-languages, data-structures, algorithms, mobile-apps|
|Embedded systems|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|programming-languages, data-structures, algorithms, mobile-apps|
|Data engineering|data|flow|Replace default with flow|5|computer, data, code, store, ai, ml, model, predict|programming-languages, data-structures, algorithms, mobile-apps|
|Data science|data|flow|Replace default with flow|5|computer, data, code, store, ai, ml, model, predict|programming-languages, data-structures, algorithms, mobile-apps|
|High-performance computing (HPC)|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, graphics, program|programming-languages, data-structures, algorithms, mobile-apps|
|CUDA|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, graphics, program|gpu, data-structures, algorithms, mobile-apps|
|Kubernetes|cloud|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, os, net, server, cloud, box|docker, data-structures, algorithms, mobile-apps|
|Computer fundamentals|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|cpu, instructions, input-output|
|Instructions|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|cpu, computer-fundamentals, input-output|
|Input/output|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|cpu, computer-fundamentals, instructions|
|Bits|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|binary, bytes, hexadecimal|
|Bytes|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|binary, bits, hexadecimal|
|Hexadecimal|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|binary, bits, bytes|
|Files|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|file-systems, folders|
|Folders|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|file-systems, files|
|32-bit|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|ram, 64-bit|
|64-bit|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|ram, 32-bit|
|Windows|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|operating-systems, kernels, processes, drivers|
|Kernels|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|operating-systems, windows, processes, drivers|
|Processes|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|operating-systems, windows, kernels, drivers|
|Drivers|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|operating-systems, windows, kernels, processes|
|macOS|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|operating-systems, windows, kernels, processes|
|Dual boot|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|operating-systems, windows, kernels, processes|
|Software architecture|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|programming-languages, desktop-applications, web-application, gui|
|Desktop applications|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|programming-languages, software-architecture, web-application, gui|
|Web application|web|flow|Replace default with flow|5|computer, data, code, net, server|programming-languages, software-architecture, desktop-applications, gui|
|GUI|web|flow|Replace default with flow|5|computer, data, code, net, server|programming-languages, software-architecture, desktop-applications, web-application|
|Sensors|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|input-output, microcontrollers|
|Microcontrollers|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|input-output, sensors|
|Terminal|software|flow|Replace default with flow|5|computer, data, code, folder|operating-systems, shell, cli, shell-scripting|
|Shell|software|flow|Replace default with flow|5|computer, data, code, folder, prompt, bit, chip, memory, os|operating-systems, terminal, cli, shell-scripting|
|CLI|software|flow|Replace default with flow|5|computer, data, code, folder, prompt, bit, chip, memory, os|operating-systems, terminal, shell, shell-scripting|
|Shell scripting|software|flow|Replace default with flow|5|computer, data, code, folder, prompt, bit, chip, memory, os|operating-systems, terminal, shell, cli|
|PowerShell|software|flow|Replace default with flow|5|computer, data, code, folder, prompt, bit, chip, memory, os|operating-systems, terminal, shell, cli|
|Linux|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, os, folder, prompt|operating-systems, wsl|
|WSL|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, os, folder, prompt|operating-systems, linux|
|Package managers|software|flow|Replace default with flow|5|computer, data, code, folder, prompt, package, program|programming-languages, npm, pip|
|npm|software|flow|Replace default with flow|5|computer, data, code, folder, prompt, package, program|programming-languages, package-managers, pip|
|pip|software|flow|Replace default with flow|5|computer, data, code, folder, prompt, package, program|programming-languages, package-managers, npm|
|Node.js|web|flow|Replace default with flow|5|computer, data, code, folder, prompt, package, program|javascript, docker-compose, environment-variables, monitoring|
|Docker Compose|cloud|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, os, net, server, cloud, box|docker, node-js, environment-variables, monitoring|
|Environment variables|cloud|flow|Replace default with flow|5|computer, data, code, folder, prompt, bit, chip, memory, os|docker, node-js, docker-compose, monitoring|
|GitHub|engineering|flow|Replace default with flow|5|computer, data, code, folder, net, server, project|git, open-source, unit-testing|
|Open source|engineering|flow|Replace default with flow|5|computer, data, code, folder, net, server, project|git, github, unit-testing|
|Unit testing|engineering|flow|Replace default with flow|5|computer, data, code, folder, net, server, project|git, github, open-source|
|Monitoring|cloud|flow|Replace default with flow|5|computer, data, code, net, server, cloud, bit, chip, memory, os|deployment, node-js, docker-compose, environment-variables|
|ROM|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|motherboard|
|HDD|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|ssd|
|Buses|hardware|flow|Replace default with flow|5|computer, data, code, bit, chip, memory, power|motherboard|
|Machine code|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|instructions|
|Assembly|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|machine-code|
|Bytecode|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|interpreter|
|Runtime|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|bytecode|
|JIT|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|runtime|
|Garbage collection|software|flow|Replace default with flow|5|computer, data, code, program, bit, chip, memory|runtime|
|Packets|web|flow|Replace default with flow|5|computer, data, code, net, server|networks|
|Bandwidth|web|flow|Replace default with flow|5|computer, data, code, net, server|packets|
|Latency|web|flow|Replace default with flow|5|computer, data, code, net, server|bandwidth|
|IP address|web|flow|Replace default with flow|5|computer, data, code, net, server|packets|
|Routing|web|flow|Replace default with flow|5|computer, data, code, net, server|ip-address|
|Ports|web|flow|Replace default with flow|5|computer, data, code, net, server|ip-address|

## Remaining catalogue

- hardware / CPU generations
- hardware / x86
- hardware / ARM
- hardware / Intel HX
- hardware / RTX
- hardware / NPU
- hardware / BIOS
- hardware / UEFI
- hardware / Integrated circuits
- hardware / Microprocessors
- hardware / Hypervisors
- hardware / Emulation
- software / C
- software / C++
- software / Rust
- software / Go
- software / Kotlin
- software / Swift
- software / PHP
- software / C#
- software / SQL
- software / OOP
- software / Functional programming
- software / Procedural programming
- software / IDE
- software / VS Code
- software / Debugger
- software / SDK
- software / Libraries
- software / Frameworks
- software / Dependencies
- software / Modules
- software / Packages
- software / Requirements
- software / Design patterns
- software / Debugging
- software / Refactoring
- software / Documentation
- software / Technical debt
- web / ISP
- web / UDP
- web / HTTP
- web / HTTPS
- web / Sockets
- web / VPN
- web / Proxy
- web / NAT
- web / OSI model
- web / Browser
- web / Domain name
- web / URL
- web / Rendering
- web / Cookies
- web / Sessions
- web / HTML
- web / CSS
- web / React
- web / Vue
- web / Angular
- web / Next.js
- web / DOM
- web / State management
- web / Responsive design
- web / Server
- web / Business logic
- web / FastAPI
- web / Django
- web / Flask
- web / Express
- web / Spring Boot
- web / REST
- web / GraphQL
- web / RPC
- web / gRPC
- web / WebSockets
- web / Webhooks
- web / JSON
- web / Request
- web / Response
- web / Endpoint
- web / Status codes
- web / API keys
- web / Browser extensions
- web / Web scraping
- web / Local storage
- web / Service workers
- web / Caching
- web / PWA
- web / Developer tools
- web / Flutter
- web / React Native
- web / APK
- web / App distribution
- web / Electron
- web / Tauri
- web / CLI
- data / SQL
- data / NoSQL
- data / Supabase
- data / Tables
- data / Schemas
- data / Queries
- data / Joins
- data / Indexing
- data / Normalization
- data / Transactions
- data / ACID
- data / CRUD
- data / Backups
- data / Replication
- data / Sharding
- data / Migrations
- data / Data integrity
- data / ETL
- data / ELT
- data / Data pipelines
- data / Data warehouses
- data / Data lakes
- data / Streaming
- data / Batch processing
- data / Search engine
- data / Crawling
- data / Ranking
- data / Information retrieval
- data / Elasticsearch
- data / Semantic search
- data / Data cleaning
- data / Dashboards
- data / Financial dashboards
- data / Visualization
- data / Statistics
- data / NumPy
- data / Pandas
- data / Matplotlib
- ai / Datasets
- ai / Features
- ai / Labels
- ai / Classification
- ai / Regression
- ai / Clustering
- ai / Activation functions
- ai / Speech generation
- ai / Hallucinations
- ai / Tokens
- ai / Tokenization
- ai / Context windows
- ai / Parameters
- ai / Temperature
- ai / Document ingestion
- ai / Chunking
- ai / Embedding model
- ai / Retrieval
- ai / Reranking
- ai / Generation
- ai / Tool calling
- ai / Planning
- ai / Agent memory
- ai / Multi-agent systems
- ai / Automation
- ai / MCP
- ai / Ollama
- ai / Model weights
- ai / GGUF
- ai / VRAM
- ai / Local inference
- ai / Speech AI
- ai / PyTorch
- ai / TensorFlow
- ai / Hugging Face
- ai / AI APIs
- ai / LangChain
- ai / Codex
- ai / Claude Code
- ai / Antigravity
- ai / Agent workflows
- ai / Permissions
- ai / Context management
- ai / Model deployment
- ai / Evaluation
- ai / Model monitoring
- ai / Drift
- ai / GPU computing
- ai / OCR
- cloud / AWS
- cloud / Azure
- cloud / GCP
- cloud / IaaS
- cloud / PaaS
- cloud / SaaS
- cloud / Data centers
- cloud / Web hosting
- cloud / VPS
- cloud / Dedicated servers
- cloud / Serverless
- cloud / Self-hosting
- cloud / Development
- cloud / Staging
- cloud / Production
- cloud / Builds
- cloud / Vercel
- cloud / Rollbacks
- cloud / Container images
- cloud / Containers
- cloud / Registries
- cloud / Volumes
- cloud / Pods
- cloud / Clusters
- cloud / Nodes
- cloud / Service discovery
- cloud / DevOps
- cloud / CI/CD
- cloud / GitHub Actions
- cloud / Infrastructure as code
- cloud / Terraform
- cloud / Load balancing
- cloud / CDN
- cloud / Caching
- cloud / Message queues
- cloud / Microservices
- cloud / Event-driven architecture
- cloud / Logs
- cloud / Metrics
- cloud / Tracing
- cloud / Uptime
- cloud / Scaling
- cloud / Fault tolerance
- cloud / Disaster recovery
- security / Hashing
- security / Digital signatures
- security / Certificates
- security / TLS
- security / Password hashing
- security / Sessions
- security / JWT
- security / OAuth
- security / MFA
- security / SSO
- security / Authorization
- security / RBAC
- security / Permissions
- security / RLS
- security / Access control
- security / SQL injection
- security / XSS
- security / CSRF
- security / HTTPS
- security / Input validation
- security / OWASP
- security / Firewalls
- security / VPN
- security / IDS
- security / IPS
- security / Zero trust
- security / Threat modeling
- security / Vulnerability management
- security / Incident response
- security / Ethical hacking
- security / CTFs
- security / Data protection
- security / Tracking
- security / Cookies
- security / Consent
- security / Secure storage
- engineering / Repositories
- engineering / Commits
- engineering / Branches
- engineering / Merge conflicts
- engineering / Pull requests
- engineering / Releases
- engineering / Integration testing
- engineering / End-to-end testing
- engineering / Regression testing
- engineering / Load testing
- engineering / Mocking
- engineering / Issues
- engineering / Code review
- engineering / Agile
- engineering / Scrum
- engineering / System design
- engineering / Scalability
- engineering / Reliability
- engineering / Availability
- engineering / Consistency
- engineering / Monoliths
- engineering / Microservices
- engineering / Wireframes
- engineering / Prototypes
- engineering / Accessibility
- engineering / Design systems
- engineering / Usability
- engineering / Lazy loading
- engineering / Compression
- engineering / Optimization
- engineering / Profiling
- engineering / Caching
- engineering / Cron jobs
- engineering / Scripts
- engineering / Workflow engines
- engineering / Task scheduling
- engineering / RPA
- emerging / Distributed ledgers
- emerging / Consensus
- emerging / Wallets
- emerging / Smart contracts
- emerging / MQTT
- emerging / Arduino
- emerging / Raspberry Pi
- emerging / Edge computing
- emerging / Actuators
- emerging / Controllers
- emerging / ROS
- emerging / Perception
- emerging / Autonomous systems
- emerging / Game engines
- emerging / Physics engines
- emerging / Rendering
- emerging / Shaders
- emerging / Multiplayer architecture
- emerging / 3D models
- emerging / Meshes
- emerging / Textures
- emerging / Lighting
- emerging / Rasterization
- emerging / Ray tracing
- emerging / WebGL
- emerging / WebGPU
- emerging / AR
- emerging / VR
- emerging / Spatial computing
- emerging / Tracking
- emerging / Mixed reality
- emerging / Wi-Fi
- emerging / Bluetooth
- emerging / Fiber optics
- emerging / 4G
- emerging / 5G
- emerging / Satellite communication
- emerging / Qubits
- emerging / Superposition
- emerging / Quantum gates
- emerging / Responsible AI
- emerging / Digital rights
- emerging / Sustainability
- emerging / Software licensing
