// Hướng dẫn chi tiết cách học & sử dụng từng GitHub repository trong lộ trình 30 buổi
export const REPO_GUIDES = {
  'https://github.com/amitshekhariitbhu/ai-engineer-roadmap': {
    howToUse: 'Mở README.md để đối chiếu bức tranh toàn cảnh AI Engineer với 30 buổi học; đánh dấu các kỹ năng bạn cần đào sâu thêm sau khóa học.',
    cmd: 'git clone https://github.com/amitshekhariitbhu/ai-engineer-roadmap.git',
  },
  'https://github.com/dipakkr/awesome-ai-engineering': {
    howToUse: 'Dùng như từ điển tra cứu công cụ/bài báo theo từng chuyên mục (RAG, Agent, Eval, Serving) khi làm Design Doc và Capstone.',
    cmd: '# Bookmark repo & tìm kiếm nhanh bằng phím "/" trên GitHub',
  },
  'https://github.com/chiphuyen/aie-book': {
    howToUse: 'Đọc phần mục lục, bài viết tóm tắt chương Eval/RAG/Inference và danh sách Case Study Production thực tế của các công ty lớn.',
    cmd: 'git clone https://github.com/chiphuyen/aie-book.git',
  },
  'https://github.com/astral-sh/uv': {
    howToUse: 'Cài uv làm công cụ mặc định thay pip/venv: khởi tạo dự án chuẩn với `uv init`, cài thư viện bằng `uv add` và chạy script qua `uv run`.',
    cmd: 'curl -LsSf https://astral.sh/uv/install.sh | sh && uv init ai-lab && uv add numpy pandas',
  },
  'https://github.com/rougier/numpy-100': {
    howToUse: 'Clone về và tự giải ít nhất 30 bài đầu (từ mức dễ đến trung bình) bằng vectorization không dùng vòng lặp `for`, rồi đối chiếu đáp án.',
    cmd: 'git clone https://github.com/rougier/numpy-100.git && cd numpy-100',
  },
  'https://github.com/pandas-dev/pandas': {
    howToUse: 'Tra cứu tài liệu gốc (User Guide -> Missing Data, GroupBy, IO) khi cần xử lý file CSV/Parquet sạch dữ liệu trước khi train.',
    cmd: 'uv add pandas matplotlib',
  },
  'https://github.com/karpathy/micrograd': {
    howToUse: 'Đọc thẳng file `micrograd/engine.py` (~90 dòng) và chạy `demo.ipynb` để hiểu tận mắt cách Autograd xây đồ thị và truyền ngược Chain Rule.',
    cmd: 'git clone https://github.com/karpathy/micrograd.git && uv run pytest',
  },
  'https://github.com/3b1b/manim': {
    howToUse: 'Xem kèm chuỗi video Essence of Linear Algebra & Calculus của 3Blue1Brown; chỉ cần clone repo nếu bạn muốn tự vẽ animation toán học.',
    cmd: '# Học trực giác ma trận & đạo hàm qua series 3Blue1Brown kết hợp lab Buổi 3',
  },
  'https://github.com/fastapi/fastapi': {
    howToUse: 'Cài `fastapi[standard]`, xem thư mục `docs_src/` cho mẫu Lifespan, Dependency Injection, BackgroundTasks và chạy Swagger UI tại `/docs`.',
    cmd: 'uv add "fastapi[standard]" pytest httpx && uv run fastapi dev app/main.py',
  },
  'https://github.com/pydantic/pydantic': {
    howToUse: 'Dùng `BaseModel`, `Field`, `field_validator` để kiểm soát input API ở Buổi 4 và ép Structured Output JSON cho LLM ở Buổi 17.',
    cmd: 'uv add pydantic pydantic-settings',
  },
  'https://github.com/docker/awesome-compose': {
    howToUse: 'Mở thư mục `fastapi` và `nginx-flask-mysql` để tham khảo cấu trúc `Dockerfile` + `compose.yaml` chuẩn ghép nối API với Redis/Postgres.',
    cmd: 'git clone https://github.com/docker/awesome-compose.git',
  },
  'https://github.com/scikit-learn/scikit-learn': {
    howToUse: 'Thực hành `Pipeline`, `ColumnTransformer`, `StratifiedKFold`, `classification_report` và `roc_auc_score` để tạo Baseline chống Data Leakage.',
    cmd: 'uv add scikit-learn',
  },
  'https://github.com/ageron/handson-ml3': {
    howToUse: 'Mở các notebook Chương 2 (End-to-End ML Project) và Chương 3 (Classification Metrics, Precision/Recall/ROC) để luyện chuẩn quy trình ML.',
    cmd: 'git clone https://github.com/ageron/handson-ml3.git',
  },
  'https://github.com/karpathy/nn-zero-to-hero': {
    howToUse: 'Mở thư mục `lectures/makemore` để thực hành từ MLP cơ bản đến BatchNorm, chẩn đoán phân phối activation và gradient.',
    cmd: 'git clone https://github.com/karpathy/nn-zero-to-hero.git',
  },
  'https://github.com/mnielsen/neural-networks-and-deep-learning': {
    howToUse: 'Đọc `src/network.py` để so sánh cách viết MLP NumPy thuần trên MNIST với code lab Buổi 6 của bạn.',
    cmd: 'git clone https://github.com/mnielsen/neural-networks-and-deep-learning.git',
  },
  'https://github.com/pytorch/pytorch': {
    howToUse: 'Cài PyTorch theo GPU/MPS của máy bạn; đọc mã nguồn `torch/optim/adamw.py` và `torch/nn/modules/normalization.py` để hiểu rõ bản chất.',
    cmd: 'uv add torch torchvision',
  },
  'https://github.com/labmlai/annotated_deep_learning_paper_implementations': {
    howToUse: 'Mở thư mục `labml_nn/optimizers/` (AdamW) và `labml_nn/normalization/` (BatchNorm vs LayerNorm) để đọc code giải thích song ngữ từng dòng.',
    cmd: 'git clone https://github.com/labmlai/annotated_deep_learning_paper_implementations.git',
  },
  'https://github.com/pytorch/examples': {
    howToUse: 'Xem thư mục `mnist/main.py` để học chuẩn cấu trúc vòng lặp `train()`, `test()`, `argparse` và lưu `state_dict` chính chủ PyTorch.',
    cmd: 'git clone https://github.com/pytorch/examples.git && cd examples/mnist',
  },
  'https://github.com/mlflow/mlflow': {
    howToUse: 'Cài MLflow và chạy `mlflow ui` ngay trên máy local (hoàn toàn miễn phí, không cần tài khoản cloud) để so sánh 3 runs thí nghiệm.',
    cmd: 'uv add mlflow && uv run mlflow ui --port 5000',
  },
  'https://github.com/wandb/wandb': {
    howToUse: 'Đăng nhập 1 lần bằng `wandb login`, chèn `wandb.init()` và `wandb.log()` vào vòng lặp training để xem biểu đồ loss/acc trực tuyến real-time.',
    cmd: 'uv add wandb && uv run wandb login',
  },
  'https://github.com/huggingface/pytorch-image-models': {
    howToUse: 'Dùng `timm.list_models("*efficientnet*", pretrained=True)` để tra cứu backbone và `timm.create_model(..., pretrained=True, num_classes=N)` để fine-tune.',
    cmd: 'uv add timm',
  },
  'https://github.com/pytorch/vision': {
    howToUse: 'Dùng `torchvision.datasets`, `torchvision.models` và `transforms.v2` để nạp nhanh bộ ảnh mẫu và kiểm tra kiến trúc ResNet/ViT.',
    cmd: 'uv add torchvision',
  },
  'https://github.com/albumentations-team/albumentations': {
    howToUse: 'Xây dựng 2 pipeline `A.Compose` tách biệt cho Train và Val; tham khảo thêm `bbox_params` khi sang bài Object Detection.',
    cmd: 'uv add albumentations opencv-python',
  },
  'https://github.com/jacobgil/pytorch-grad-cam': {
    howToUse: 'Gắn `GradCAM(model=model, target_layers=[model.layer4[-1]])` và dùng `show_cam_on_image` để xuất heatmap kiểm tra model có học vẹt nền không.',
    cmd: 'uv add grad-cam',
  },
  'https://github.com/ultralytics/ultralytics': {
    howToUse: 'Dùng CLI hoặc Python API để train (`yolo detect train`), đánh giá (`val`), dự đoán (`predict`) và xuất ONNX (`export format=onnx`).',
    cmd: 'uv add ultralytics && uv run yolo detect predict model=yolo11n.pt source=0',
  },
  'https://github.com/facebookresearch/sam2': {
    howToUse: 'Chạy thử các notebook trong thư mục `notebooks/` trên Colab GPU để phân đoạn vật thể bằng điểm click/box zero-shot (hỗ trợ gán nhãn tự động).',
    cmd: 'git clone https://github.com/facebookresearch/sam2.git',
  },
  'https://github.com/openai/CLIP': {
    howToUse: 'Dùng để phân loại ảnh zero-shot theo danh sách nhãn text tự nhập hoặc tính độ tương đồng ảnh-văn bản trong hệ thống tìm kiếm đa phương thức.',
    cmd: 'uv add open-clip-torch',
  },
  'https://github.com/cvat-ai/cvat': {
    howToUse: 'Dùng bản CVAT Cloud miễn phí (hoặc tự chạy qua `docker compose up -d`) để vẽ bounding box và export trực tiếp sang định dạng `YOLO 1.1`.',
    cmd: 'git clone https://github.com/cvat-ai/cvat.git',
  },
  'https://github.com/obss/sahi': {
    howToUse: 'Bọc model YOLO của bạn vào `AutoDetectionModel.from_pretrained` và gọi `get_sliced_prediction()` khi cần phát hiện vật thể rất nhỏ trên ảnh 4K/drone.',
    cmd: 'uv add sahi',
  },
  'https://github.com/microsoft/onnxruntime': {
    howToUse: 'Cài `onnxruntime` (CPU) hoặc `onnxruntime-gpu`, nạp file `.onnx` bằng `ort.InferenceSession` và đo speedup so với PyTorch gốc.',
    cmd: 'uv add onnx onnxruntime',
  },
  'https://github.com/gradio-app/gradio': {
    howToUse: 'Tạo `gr.Interface` hoặc `gr.Blocks` để upload ảnh/video, gắn thanh trượt Confidence Threshold và chia sẻ link demo hoặc đẩy lên Hugging Face Spaces.',
    cmd: 'uv add gradio',
  },
  'https://github.com/opencv/opencv-python': {
    howToUse: 'Dùng `cv2.VideoCapture(0)` đọc webcam/video, vẽ bounding box (`cv2.rectangle`), hiển thị FPS mượt (`cv2.putText`) — nhớ chuyển BGR sang RGB cho model.',
    cmd: 'uv add opencv-python',
  },
  'https://github.com/karpathy/nanoGPT': {
    howToUse: 'Đọc kỹ file `model.py` (chỉ ~300 dòng) để nắm trọn vẹn CausalSelfAttention, MLP, Block, Positional Embedding và Weight Tying.',
    cmd: 'git clone https://github.com/karpathy/nanoGPT.git && cd nanoGPT',
  },
  'https://github.com/huggingface/transformers': {
    howToUse: 'Dùng `AutoTokenizer`, `AutoModelForSequenceClassification`, `Trainer` và `pipeline` để fine-tune PhoBERT ở Buổi 15 và suy luận mọi model mở.',
    cmd: 'uv add transformers accelerate evaluate',
  },
  'https://github.com/VinAIResearch/PhoBERT': {
    howToUse: 'Đọc phần hướng dẫn word segmentation tiếng Việt (RDRSegmenter / pyvi) và cách nạp `vinai/phobert-base-v2` với `max_length=256`.',
    cmd: 'uv add transformers pyvi',
  },
  'https://github.com/huggingface/datasets': {
    howToUse: 'Dùng `load_dataset()` để tải dataset tiếng Việt trực tiếp từ HF Hub, và `.map(..., batched=True)` để tokenize hàng chục nghìn dòng siêu nhanh.',
    cmd: 'uv add datasets',
  },
  'https://github.com/rasbt/LLMs-from-scratch': {
    howToUse: 'Xem Chương 4 (GPT Architecture), Chương 5 (Temperature/Top-k decoding) và Chương 7 (Instruction Fine-tuning & DPO) để hiểu sâu bên trong LLM.',
    cmd: 'git clone https://github.com/rasbt/LLMs-from-scratch.git',
  },
  'https://github.com/mlabonne/llm-course': {
    howToUse: 'Tham khảo các Colab notebooks sẵn có về Quantization (GGUF/EXL2), Fine-tuning (LoRA/DPO) và bảng so sánh chiến lược chọn model.',
    cmd: 'git clone https://github.com/mlabonne/llm-course.git',
  },
  'https://github.com/ollama/ollama': {
    howToUse: 'Cài đặt Ollama, kéo model nhẹ `ollama pull qwen2.5:3b` hoặc `llama3.2`, rồi gọi qua OpenAI-compatible endpoint `http://localhost:11434/v1` miễn phí 100%.',
    cmd: 'ollama pull qwen2.5:3b && ollama run qwen2.5:3b',
  },
  'https://github.com/openai/openai-python': {
    howToUse: 'Dùng 1 client chuẩn duy nhất cho OpenAI, Gemini (OpenAI endpoint), vLLM và Ollama; khai thác `beta.chat.completions.parse` cho Structured Output.',
    cmd: 'uv add openai tenacity',
  },
  'https://github.com/567-labs/instructor': {
    howToUse: 'Bọc client bằng `instructor.from_openai(client)` để tự động ép output vào Pydantic model kèm cơ chế auto-retry khi LLM sinh sai schema.',
    cmd: 'uv add instructor',
  },
  'https://github.com/qdrant/qdrant': {
    howToUse: 'Chạy Qdrant server qua Docker ở Production (`docker run -p 6333:6333 qdrant/qdrant`), mở Web Dashboard tại `http://localhost:6333/dashboard` để soi vectors.',
    cmd: 'docker run -p 6333:6333 qdrant/qdrant',
  },
  'https://github.com/DS4SD/docling': {
    howToUse: 'Dùng `DocumentConverter().convert("file.pdf").document.export_to_markdown()` để chuyển PDF nhiều bảng biểu sang Markdown sạch trước khi chunking RAG.',
    cmd: 'uv add docling',
  },
  'https://github.com/FlagOpen/FlagEmbedding': {
    howToUse: 'Sử dụng `BAAI/bge-m3` cho Embedding đa ngôn ngữ (tiếng Việt cực tốt, hỗ trợ cả Dense + Sparse) và `BAAI/bge-reranker-v2-m3` cho bước Reranking.',
    cmd: 'uv add sentence-transformers FlagEmbedding',
  },
  'https://github.com/qdrant/qdrant-client': {
    howToUse: 'Bắt đầu với `QdrantClient(path="./qdrant_db")` không cần Docker, sau đó chỉ đổi sang `QdrantClient(url=...)` khi deploy lên Cloud.',
    cmd: 'uv add qdrant-client',
  },
  'https://github.com/streamlit/streamlit': {
    howToUse: 'Dựng giao diện Chatbot RAG với `st.chat_input`, `st.chat_message`, `st.session_state` và `st.expander` hiển thị trích dẫn nguồn.',
    cmd: 'uv add streamlit && uv run streamlit run app.py',
  },
  'https://github.com/run-llama/llama_index': {
    howToUse: 'Tham khảo các chiến lược Chunking (SentenceSplitter, SemanticSplitter) và Query Engines nâng cao (Hybrid, Parent-Document) để cải thiện RAG.',
    cmd: 'uv add llama-index-core',
  },
  'https://github.com/explodinggradients/ragas': {
    howToUse: 'Truyền Golden Test Set (`user_input, retrieved_contexts, response, reference`) vào `evaluate()` để chấm tự động Faithfulness, Answer Relevancy, Context Precision.',
    cmd: 'uv add ragas',
  },
  'https://github.com/confident-ai/deepeval': {
    howToUse: 'Viết file `test_rag.py` dùng `FaithfulnessMetric` & `assert_test()` rồi chạy qua CLI `deepeval test run` như Pytest trong CI/CD.',
    cmd: 'uv add deepeval && uv run deepeval test run tests/test_rag.py',
  },
  'https://github.com/modelcontextprotocol/python-sdk': {
    howToUse: 'Dùng `FastMCP` decorator `@mcp.tool()` để đóng gói các hàm Python (SQL read-only, CV YOLO, API nội bộ) thành 1 MCP Server chuẩn trong 30 dòng.',
    cmd: 'uv add "mcp[cli]" && uv run mcp dev my_mcp_server.py',
  },
  'https://github.com/langchain-ai/langgraph': {
    howToUse: 'Xây dựng `StateGraph` với node LLM + ToolNode, đặt `recursion_limit` chống lặp vô hạn và dùng `MemorySaver` + `interrupt_before` cho Human-in-the-Loop.',
    cmd: 'uv add langgraph langchain-openai',
  },
  'https://github.com/modelcontextprotocol/servers': {
    howToUse: 'Đọc mã nguồn thư mục `src/postgres`, `src/filesystem`, `src/fetch` để học cách thiết kế schema tool an toàn và xử lý lỗi chuẩn MCP.',
    cmd: 'git clone https://github.com/modelcontextprotocol/servers.git',
  },
  'https://github.com/unslothai/unsloth': {
    howToUse: 'Mở trực tiếp các notebook Colab miễn phí trong README của Unsloth (chọn Qwen2.5 hoặc Llama 3.2), thay bằng dataset JSONL tiếng Việt của bạn và chạy fine-tune QLoRA.',
    cmd: 'pip install unsloth  # Chạy trên Google Colab GPU T4 / L4',
  },
  'https://github.com/huggingface/peft': {
    howToUse: 'Dùng `LoraConfig` và `get_peft_model` để gắn adapter LoRA/QLoRA vào bất kỳ mô hình Transformers nào và lưu adapter chỉ vài chục MB.',
    cmd: 'uv add peft bitsandbytes',
  },
  'https://github.com/huggingface/trl': {
    howToUse: 'Dùng `SFTTrainer` cho Instruction Fine-tuning (Buổi 23) và `DPOTrainer` nếu muốn căn chỉnh sở thích (Preference Alignment) nâng cao.',
    cmd: 'uv add trl',
  },
  'https://github.com/vllm-project/vllm': {
    howToUse: 'Khởi chạy OpenAI-compatible inference server tốc độ cao trên máy có GPU NVIDIA bằng 1 lệnh `vllm serve` kèm `--enable-prefix-caching`.',
    cmd: 'pip install vllm && vllm serve Qwen/Qwen2.5-3B-Instruct --enable-prefix-caching',
  },
  'https://github.com/ggml-org/llama.cpp': {
    howToUse: 'Dùng `llama-quantize` để nén model đã fine-tune sang GGUF (`Q4_K_M`) và chạy server nhẹ trên CPU/Apple Silicon bằng `llama-server`.',
    cmd: 'brew install llama.cpp && llama-server -m model-q4_k_m.gguf --port 8081',
  },
  'https://github.com/laurentS/slowapi': {
    howToUse: 'Gắn `@limiter.limit("10/minute")` lên các endpoint FastAPI đắt tiền để tự động chặn spam bằng HTTP 429.',
    cmd: 'uv add slowapi',
  },
  'https://github.com/redis/redis-py': {
    howToUse: 'Kết nối Redis local/Upstash để lưu cache phản hồi LLM (`setex` với TTL 3600s) và đồng bộ bộ đếm Rate Limit giữa nhiều worker.',
    cmd: 'uv add redis',
  },
  'https://github.com/NVIDIA/NeMo-Guardrails': {
    howToUse: 'Định nghĩa file `config.yml` và các luật Colang để kiểm soát chủ đề được phép nói, chặn jailbreak và ép kiểm tra groundedness trước khi trả lời.',
    cmd: 'uv add nemoguardrails',
  },
  'https://github.com/microsoft/presidio': {
    howToUse: 'Dùng `AnalyzerEngine` + `AnonymizerEngine` để tự động phát hiện & che SĐT, email, thẻ tín dụng, tên người trước khi gửi prompt sang Cloud LLM.',
    cmd: 'uv add presidio-analyzer presidio-anonymizer',
  },
  'https://github.com/OWASP/www-project-top-10-for-large-language-model-applications': {
    howToUse: 'Tải bảng kiểm OWASP LLM Top 10 bản PDF/Markdown làm chuẩn đối chiếu khi viết Risk Checklist (Buổi 26) và kịch bản Red-Teaming (Buổi 27).',
    cmd: '# Đọc trực tiếp tài liệu chuẩn OWASP LLM01–LLM10 trên GitHub',
  },
  'https://github.com/langfuse/langfuse': {
    howToUse: 'Tạo project miễn phí trên Langfuse Cloud (hoặc tự chạy `docker compose up`), gắn `@observe` lên các hàm RAG/Agent để soi Trace, P95 Latency và chi phí token.',
    cmd: 'uv add langfuse',
  },
  'https://github.com/NVIDIA/garak': {
    howToUse: 'Chạy bộ quét lỗ hổng tự động (prompt injection, jailbreak, encoding attacks) thẳng vào REST endpoint ứng dụng của bạn để lập báo cáo Red-Team.',
    cmd: 'uv add garak && uv run garak --list_probes',
  },
  'https://github.com/eugeneyan/applied-ml': {
    howToUse: 'Đọc các bài tổng hợp về System Design, Patterns for Building LLM-based Systems & Products để học cách trình bày trade-off trong `DESIGN_DOC.md`.',
    cmd: '# Đọc mục LLM / RAG / Evaluation trong README.md của repo',
  },
  'https://github.com/NirDiamant/RAG_Techniques': {
    howToUse: 'Tham khảo hơn 30 kỹ thuật RAG (HyDE, Contextual Compression, Fusion Retrieval, GraphRAG) khi muốn nâng điểm Recall@5 cho dự án Capstone.',
    cmd: 'git clone https://github.com/NirDiamant/RAG_Techniques.git',
  },
  'https://github.com/othneildrew/Best-README-Template': {
    howToUse: 'Copy bố cục `BLANK_README.md`, thay bằng Banner dự án Capstone, Sơ đồ kiến trúc, Bảng Baseline vs Final Metric và link Video Demo 3 phút.',
    cmd: '# Dùng trực tiếp file BLANK_README.md làm khung README cho Capstone',
  },
  'https://github.com/github/gitignore': {
    howToUse: 'Copy file `Python.gitignore` vào thư mục gốc của mọi dự án AI rồi bổ sung thêm `.env`, `*.pt`, `*.onnx`, `qdrant_db/` để repo luôn sạch.',
    cmd: 'curl -sO https://raw.githubusercontent.com/github/gitignore/main/Python.gitignore && mv Python.gitignore .gitignore',
  },
  'https://github.com/chiphuyen/ml-interviews-book': {
    howToUse: 'Ôn luyện các câu hỏi mở về ML/DL nền tảng, xử lý dữ liệu mất cân bằng và câu hỏi hành vi trước buổi Mock Interview Buổi 30.',
    cmd: '# Đọc trực tuyến trên GitHub hoặc tải bản PDF miễn phí từ repo',
  },
  'https://github.com/chiphuyen/machine-learning-systems-design': {
    howToUse: 'Luyện trả lời 3–5 case study System Design theo khung: Làm rõ yêu cầu -> Metric -> Kiến trúc -> Bottleneck & Scaling -> Monitoring.',
    cmd: 'git clone https://github.com/chiphuyen/machine-learning-systems-design.git',
  },
};
