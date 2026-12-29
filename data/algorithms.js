// Mục tiêu chuẩn từ bảng lộ trình 30 buổi + Chi tiết Thuật toán & Cách áp dụng thực chiến cho từng buổi
export const LESSON_ENRICHMENT = {
  1: {
    syllabusGoal: 'Trao đổi nắm bắt mong muốn và lên được kế hoạch học cá nhân cho học viên',
    algorithms: [
      { name: 'AI Product Lifecycle & Iterative Eval Loop', mechanism: 'Chu trình khép kín: Định nghĩa KPI kinh doanh -> Thu thập Golden Eval Set -> Xây Baseline đơn giản (Rule/Prompt) -> Cải tiến Model/RAG/Agent -> Deploy -> Theo dõi Drift & quay vòng dữ liệu.', application: 'Áp dụng ngay từ ngày đầu của mọi dự án AI để tránh bẫy làm PoC đẹp nhưng không đo được ROI hay thất bại khi ra Production.' },
      { name: 'Baseline-First Strategy', mechanism: 'Luôn tạo mốc so sánh rẻ và nhanh nhất (Regex, SQL, Logistic Regression hoặc Zero-shot Prompt) trước khi đầu tư vào Deep Learning hay Fine-tuning.', application: 'Giúp chứng minh định lượng giải pháp AI phức tạp thực sự tốt hơn giải pháp đơn giản bao nhiêu % trước khi xin ngân sách GPU.' },
    ],
  },
  2: {
    syllabusGoal: 'Nắm được về NumPy, ma trận và ảnh, repo có cấu trúc chuẩn',
    algorithms: [
      { name: 'Vectorization & SIMD Broadcasting (NumPy)', mechanism: 'Thay thế vòng lặp Python bằng thao tác trên mảng bộ nhớ liên tiếp tầng C/C++; Broadcasting tự mở rộng chiều kích thước 1 mà không nhân bản bộ nhớ.', application: 'Tiền xử lý hàng nghìn ảnh grayscale/RGB (chuẩn hóa, crop, xoay), tính khoảng cách ma trận embedding và tăng tốc code 30x–100x.' },
      { name: 'IQR & Z-Score Outlier Detection (Pandas)', mechanism: 'Tính tứ phân vị Q1, Q3 và khoảng `IQR = Q3 - Q1`; đánh dấu điểm ngoại lai nằm ngoài `[Q1 - 1.5*IQR, Q3 + 1.5*IQR]`.', application: 'Làm sạch dữ liệu log latency, cảm biến hoặc dữ liệu bảng trước khi đưa vào huấn luyện ML tránh làm lệch trọng số.' },
    ],
  },
  3: {
    syllabusGoal: 'Hiểu gradient và các hàm loss cơ bản',
    algorithms: [
      { name: 'Dot Product & Cosine Similarity', mechanism: 'Tích vô hướng `a · b = Σ a_i * b_i`; khi chuẩn hóa L2 độ dài vector về 1, Dot Product trở thành Cosine Similarity đo góc tương đồng ngữ nghĩa.', application: 'Trái tim của phép nhân tầng Linear, cơ chế Attention `Q @ K^T` trong Transformer và truy vấn tìm kiếm tương đồng trong Vector DB (RAG).' },
      { name: 'Numerically Stable Softmax & Cross-Entropy', mechanism: 'Trừ `max(z)` trước khi lấy `exp(z)` để chặn tràn số; Cross-Entropy `-log(p_true)` phạt logarit cực mạnh khi đoán sai tự tin.', application: 'Hàm đầu ra & hàm mất mát chuẩn cho mọi bài toán phân loại đa lớp (CV/NLP) và dự đoán token tiếp theo của LLM.' },
      { name: 'Chain Rule & Numerical Gradient Checking', mechanism: 'Tách đạo hàm hàm hợp thành tích các đạo hàm cục bộ `dL/dw = (dL/dz)*(dz/dw)`; đối chiếu với sai phân trung tâm `(f(w+ε)-f(w-ε))/2ε`.', application: 'Nền tảng toán học của Backpropagation và phương pháp unit-test đạo hàm khi tự viết custom layer.' },
    ],
  },
  4: {
    syllabusGoal: 'Hiểu được cách deploy API, sử dụng Docker',
    algorithms: [
      { name: 'Schema Validation & Serialization (Pydantic v2)', mechanism: 'Kiểm tra kiểu dữ liệu, độ dài, miền giá trị ở tầng Rust core trước khi payload đi vào logic suy luận model.', application: 'Chặn request rác/quá khổ gây tràn RAM hoặc tốn tiền LLM API vô ích, đồng thời tự sinh tài liệu OpenAPI/Swagger.' },
      { name: 'Multi-Stage Container Layer Caching (Docker)', mechanism: 'Tách stage `builder` (cài compiler/packages) và stage `runtime` (chỉ copy artifacts + chạy non-root user); đặt `COPY requirements.txt` trước `COPY src/` để tận dụng build cache.', application: 'Giảm kích thước Docker image AI từ ~3GB xuống <600MB, tăng tốc CI/CD và giảm lỗ hổng bảo mật khi deploy Production.' },
    ],
  },
  5: {
    syllabusGoal: 'Phân biệt các bài toán ML, chọn metric và chia dữ liệu đúng.',
    algorithms: [
      { name: 'Gradient Descent trên Linear & Logistic Regression', mechanism: 'Cập nhật trọng số ngược chiều gradient `w := w - lr * ∇L(w)` để tối thiểu hóa MSE (hồi quy) hoặc Binary Cross-Entropy (phân loại qua Sigmoid).', application: 'Mô hình nền tảng giải thích bản chất 1 nơ-ron và làm Baseline nhanh cho bài toán dữ liệu bảng.' },
      { name: 'Stratified Split & Pipeline Anti-Leakage', mechanism: 'Chia tập Train/Val/Test giữ nguyên tỷ lệ các lớp (hoặc theo mốc thời gian) và chỉ `fit()` Scaler/Imputer trên tập Train.', application: 'Đảm bảo điểm số đánh giá offline phản ánh trung thực hiệu năng thực tế ngoài đời.' },
      { name: 'Threshold Tuning trên Precision-Recall & ROC-AUC', mechanism: 'Thay đổi ngưỡng xác suất quyết định `τ` (không mặc định 0.5) để tối ưu hàm chi phí giữa False Positive và False Negative.', application: 'Cực kỳ quan trọng trong phát hiện gian lận ngân hàng, chẩn đoán y tế và lọc nội dung độc hại.' },
    ],
  },
  6: {
    syllabusGoal: 'MLP tự viết phân loại MNIST đạt độ chính xác mục tiêu',
    algorithms: [
      { name: 'Mini-Batch Stochastic Gradient Descent (SGD)', mechanism: 'Xáo trộn dữ liệu mỗi epoch, tính gradient trung bình trên từng lô nhỏ (32–64 mẫu) rồi cập nhật trọng số liên tục.', application: 'Cân bằng giữa tốc độ hội tụ, khả năng tận dụng ma trận song song và độ nhiễu giúp thoát cực tiểu địa phương xấu.' },
      { name: 'Backpropagation qua tầng Linear + ReLU + Softmax', mechanism: 'Lưu cache `z1, a1` ở Forward; ở Backward tính `dz2 = (P - Y)/B`, truyền ngược qua `W2.T`, nhân mặt nạ đạo hàm ReLU `(z1 > 0)` để tính `dW1, db1`.', application: 'Hiểu chính xác cơ chế học của mọi mạng Deep Learning, giúp debug lỗi shape và vanishing gradient trong PyTorch.' },
      { name: 'He Weight Initialization', mechanism: 'Khởi tạo `W ~ N(0, sqrt(2 / fan_in))` để bù cho việc ReLU triệt tiêu một nửa tín hiệu âm.', application: 'Giúp mạng sâu hội tụ ổn định ngay từ epoch 1 mà không bị bão hòa hay tắt tín hiệu.' },
    ],
  },
  7: {
    syllabusGoal: 'Giải thích backpropagation và lựa chọn optimizer, regularization.',
    algorithms: [
      { name: 'AdamW (Decoupled Weight Decay)', mechanism: 'Kết hợp Momentum bậc 1 (`m_t`), phương sai thích nghi bậc 2 (`v_t`) có hiệu chỉnh thiên lệch và trừ Weight Decay trực tiếp vào trọng số `w := w*(1 - lr*wd)`.', application: 'Optimizer mặc định cho fine-tune CNN, Vision Transformer và hầu hết mô hình LLM hiện nay.' },
      { name: 'Warmup + Cosine Annealing LR Schedule', mechanism: 'Tăng tuyến tính LR trong 3–10% bước đầu rồi giảm mượt theo đường cong cosin về gần 0.', application: 'Ổn định giai đoạn đầu khi thống kê Adam chưa hội tụ và giúp model hạ cánh êm vào vùng cực tiểu phẳng (generalize tốt hơn).' },
      { name: 'BatchNorm vs LayerNorm & Gradient Clipping', mechanism: 'BatchNorm chuẩn hóa theo trục Batch (lưu running mean/var); LayerNorm chuẩn hóa theo trục Feature từng mẫu; `clip_grad_norm` kẹp chuẩn L2 gradient <= 1.0.', application: 'BatchNorm cho CNN, LayerNorm/RMSNorm cho Transformer/LLM; Gradient Clipping chặn đứng lỗi Exploding Gradient / NaN loss.' },
    ],
  },
  8: {
    syllabusGoal: 'Viết lại MLP bằng PyTorch, so sánh 3 cấu hình trên dashboard thí nghiệm',
    algorithms: [
      { name: 'Dynamic Computation Graph (PyTorch Autograd)', mechanism: 'Ghi lại mọi phép toán tensor trên đường Forward dưới dạng đồ thị có hướng (DAG) để tự động áp dụng Chain Rule khi gọi `loss.backward()`.', application: 'Cho phép xây dựng kiến trúc động (nhánh `if/else`, vòng lặp) và debug tự nhiên bằng Python debugger.' },
      { name: 'Mixed Precision Training (AMP FP16/BF16)', mechanism: 'Thực hiện phép nhân ma trận ở 16-bit trên Tensor Cores trong khi giữ bản sao trọng số master ở FP32 và dùng GradScaler chống underflow.', application: 'Giảm ~40–50% VRAM và tăng tốc độ huấn luyện 1.5x–2.5x trên GPU NVIDIA.' },
    ],
  },
  9: {
    syllabusGoal: 'Hiểu CNN, transfer learning và lựa chọn kiến trúc.',
    algorithms: [
      { name: '2D Convolution & Receptive Field Expansion', mechanism: 'Trượt bộ lọc (kernel KxK) chia sẻ trọng số trên toàn ảnh giúp bất biến tịnh tiến; xếp nhiều tầng 3x3 mở rộng trường nhìn (receptive field) với ít tham số hơn kernel lớn.', application: 'Trích xuất đặc trưng phân cấp từ cạnh/góc đến vật thể hoàn chỉnh trong phân loại, nhận diện và phân đoạn ảnh.' },
      { name: 'Residual Learning (Skip Connection)', mechanism: 'Học phần dư `F(x) = H(x) - x` rồi cộng đường tắt `y = F(x) + x`, tạo thành phần `+1` trong đạo hàm ngược.', application: 'Cho phép huấn luyện mạng sâu hàng trăm tầng (ResNet, ConvNeXt, Transformer) mà không bị vanishing gradient.' },
      { name: 'Transfer Learning (Freeze vs Discriminative Fine-tune)', mechanism: 'Tái sử dụng bộ trích đặc trưng đã học trên ImageNet; đóng băng backbone khi dữ liệu ít hoặc mở băng với LR tầng đầu nhỏ hơn tầng cuối 10x.', application: 'Đạt độ chính xác >90% chỉ với vài trăm ảnh bài toán thực tế thay vì cần hàng triệu ảnh.' },
    ],
  },
  10: {
    syllabusGoal: 'Mô hình phân loại ảnh trên dữ liệu tự chọn (ví dụ món ăn Việt, bệnh lá cây) kèm Grad-CAM',
    algorithms: [
      { name: 'Grad-CAM (Gradient-weighted Class Activation Mapping)', mechanism: 'Tính gradient của điểm lớp mục tiêu theo feature map tầng Conv cuối, lấy trung bình không gian làm trọng số `α_k`, cộng tổ hợp tuyến tính `ReLU(Σ α_k * A_k)`.', application: 'Trực quan hóa vùng ảnh quyết định dự đoán để phát hiện lỗi học vẹt nền (shortcut learning) trước khi đưa model ra Production.' },
      { name: 'Geometric & Photometric Augmentation (Albumentations)', mechanism: 'Biến đổi ngẫu nhiên (RandomResizedCrop, Flip, ColorJitter, Blur) chỉ trên tập Train để mở rộng phân phối dữ liệu ảo.', application: 'Giảm overfitting rõ rệt khi ảnh thực tế bị thay đổi góc chụp, ánh sáng hoặc độ mờ.' },
    ],
  },
  11: {
    syllabusGoal: 'So sánh 3 mô hình detection theo tốc độ và độ chính xác',
    algorithms: [
      { name: 'Intersection over Union (IoU) & Non-Maximum Suppression (NMS)', mechanism: 'IoU đo tỷ lệ diện tích giao/hợp giữa 2 box; NMS sắp xếp box theo độ tự tin giảm dần và loại bỏ các box trùng lặp vượt ngưỡng IoU.', application: 'Hậu xử lý bắt buộc của các detector 1-stage/2-stage để mỗi vật thể chỉ giữ lại 1 khung duy nhất.' },
      { name: 'Mean Average Precision (mAP@50 & mAP@50:95)', mechanism: 'Tính diện tích dưới đường cong Precision-Recall (AP) cho từng lớp ở ngưỡng IoU 0.5 hoặc trung bình 10 ngưỡng 0.50:0.05:0.95.', application: 'Thước đo tiêu chuẩn quốc tế (COCO) để so sánh công bằng các mô hình Object Detection.' },
      { name: 'Anchor-Free Detection (YOLO) vs Bipartite Matching (DETR)', mechanism: 'YOLO hiện đại dự đoán trực tiếp khoảng cách 4 cạnh từ tâm cell (nhanh, cần NMS); DETR dùng Transformer + thuật toán Hungary khớp 1-1 end-to-end không cần NMS.', application: 'Chọn YOLO cho hệ thống real-time/edge tốc độ cao; chọn RT-DETR cho cảnh đông đúc nhiều vật thể chồng chéo.' },
    ],
  },
  12: {
    syllabusGoal: 'Mô hình phát hiện vật thể tùy chỉnh (ví dụ biển số xe, sản phẩm trên kệ)',
    algorithms: [
      { name: 'Mosaic Augmentation & Multi-Scale FPN/PAN Neck', mechanism: 'Ghép 4 ảnh vào 1 khung hình lúc train giúp model thấy vật thể ở nhiều tỷ lệ và bối cảnh hơn; Neck FPN/PAN trộn đặc trưng nông (vật nhỏ) và sâu (ngữ nghĩa).', application: 'Cải thiện mạnh khả năng nhận diện vật thể nhỏ/bị che khuất một phần trên tập dữ liệu tự gán nhãn quy mô nhỏ.' },
      { name: 'Systematic Error Analysis (FP / FN / Localization / Confusion)', mechanism: 'Phân rã lỗi trên tập Val theo 4 nguyên nhân gốc thay vì tăng epoch mù quáng; bổ sung background images để cắt giảm False Positive.', application: 'Quy trình Data-Centric AI giúp tăng +5% đến +15% mAP hiệu quả nhất ngoài thực tế.' },
    ],
  },
  13: {
    syllabusGoal: 'Ứng dụng web nhận diện từ webcam hoặc video, kèm số đo FPS',
    algorithms: [
      { name: 'Computation Graph Optimization & Operator Fusion (ONNX Runtime)', mechanism: 'Gộp các phép toán liền kề (Conv + BatchNorm + SiLU) thành 1 kernel duy nhất, tối ưu bộ nhớ đệm và chạy bằng tập lệnh phần cứng SIMD/TensorRT.', application: 'Tăng tốc suy luận 1.5x–4x trên CPU/GPU và cắt gọn Docker deployment image xuống chỉ còn vài chục MB.' },
      { name: 'Contrastive Vision-Language Alignment (CLIP)', mechanism: 'Huấn luyện đồng thời Image Encoder và Text Encoder kéo cặp ảnh-mô tả đúng lại gần nhau trong cùng không gian vector.', application: 'Phân loại zero-shot theo nhãn văn bản tùy ý và tìm kiếm ảnh bằng ngôn ngữ tự nhiên mà không cần train lại.' },
    ],
  },
  14: {
    syllabusGoal: 'Vẽ lại luồng dữ liệu qua một khối Transformer',
    algorithms: [
      { name: 'Byte Pair Encoding (BPE) Tokenization', mechanism: 'Bắt đầu từ ký tự/byte cơ bản và lặp lại việc gộp cặp xuất hiện nhiều nhất thành subword mới cho tới khi đạt kích thước từ điển mong muốn.', application: 'Xử lý mọi từ mới/hiếm không bị lỗi OOV và nén chuỗi văn bản hiệu quả cho GPT/Qwen/Llama.' },
      { name: 'Scaled Dot-Product & Multi-Head Self-Attention', mechanism: '`Attention(Q,K,V) = softmax(Q @ K^T / sqrt(d_k)) @ V` chạy song song trên `H` heads; thêm Causal Mask tam giác trên cho Decoder-only.', application: 'Cho phép mô hình học quan hệ ngữ cảnh xa bất kỳ trong văn bản và trên các patch ảnh (ViT).' },
      { name: 'Rotary Positional Embedding (RoPE)', mechanism: 'Xoay vector Query và Key theo góc phụ thuộc vị trí tuyệt đối sao cho tích vô hướng `Q_m · K_n` chỉ phụ thuộc vào khoảng cách tương đối `(m - n)`.', application: 'Chuẩn mã hóa vị trí của hầu hết LLM hiện đại (Llama, Qwen, Gemma) giúp mở rộng Context Window vượt trội.' },
    ],
  },
  15: {
    syllabusGoal: 'Model phân loại cảm xúc tiếng Việt kèm demo Gradio',
    algorithms: [
      { name: 'Masked Language Modeling (RoBERTa / PhoBERT)', mechanism: 'Pretrain Encoder 2 chiều dự đoán các từ bị che ngẫu nhiên trên tập văn bản tiếng Việt đã tách từ ghép (word-level segmentation).', application: 'Fine-tune cực nhanh cho phân loại cảm xúc, gán nhãn intent, trích xuất thực thể (NER) tiếng Việt với độ trễ <20ms.' },
      { name: 'Dynamic Batch Padding', mechanism: 'Chỉ pad chuỗi bằng độ dài câu dài nhất trong từng mini-batch thay vì pad cứng toàn bộ về 256/512 tokens.', application: 'Cắt giảm 50–70% phép tính thừa trong tầng Self-Attention giúp tăng tốc train 2x–3x.' },
    ],
  },
  16: {
    syllabusGoal: 'Lựa chọn LLM theo chất lượng, chi phí, độ trễ và riêng tư.',
    algorithms: [
      { name: 'Alignment: RLHF (PPO) vs DPO (Direct Preference Optimization)', mechanism: 'DPO biến bài toán tối ưu phần thưởng RLHF thành hàm loss phân loại trực tiếp trên cặp câu trả lời `(chosen, rejected)` mà không cần train Reward Model riêng.', application: 'Căn chỉnh hành vi LLM để trả lời trung thực, hữu ích và tuân thủ an toàn.' },
      { name: 'KV Cache (Prefill vs Autoregressive Decode)', mechanism: 'Lưu trữ tensor Key và Value của các token đã xử lý trong VRAM để mỗi bước sinh token mới chỉ cần tính toán cho đúng 1 token hiện tại.', application: 'Giảm độ phức tạp sinh chuỗi từ `O(T^3)` xuống `O(T^2)` — nền tảng giúp chatbot streaming mượt mà.' },
      { name: 'Temperature & Top-p (Nucleus) Sampling', mechanism: 'Chia logits cho Temperature trước Softmax rồi chỉ lấy mẫu trong tập nhỏ nhất các token có tổng xác suất tích lũy >= `p`.', application: 'Điều khiển độ chính xác (`temp=0` cho JSON/SQL/RAG) vs độ sáng tạo (`temp=0.7, top_p=0.9` cho viết nội dung).' },
    ],
  },
  17: {
    syllabusGoal: 'Chatbot có tool calling và output dạng JSON',
    algorithms: [
      { name: 'Constrained Decoding (Structured Output)', mechanism: 'Biên dịch JSON Schema/Pydantic thành máy trạng thái hữu hạn (FSM) để che mặt nạ (`-inf`) mọi token vi phạm cú pháp JSON ngay tại bước lấy mẫu.', application: 'Đảm bảo 100% đầu ra đúng kiểu dữ liệu cho hệ thống trích xuất hóa đơn, phân loại ticket và workflow tự động.' },
      { name: 'Exponential Backoff with Jitter (Resilience)', mechanism: 'Khi gặp lỗi 429/503, tăng thời gian chờ theo hàm mũ (`1s -> 2s -> 4s`) cộng thêm độ nhiễu ngẫu nhiên để tránh hàng trăm client thử lại cùng lúc (thundering herd).', application: 'Giữ cho dịch vụ AI Production không bị sập dây chuyền khi LLM Provider quá tải cục bộ.' },
    ],
  },
  18: {
    syllabusGoal: 'Thiết kế kiến trúc RAG cho một case doanh nghiệp',
    algorithms: [
      { name: 'HNSW (Hierarchical Navigable Small World)', mechanism: 'Xây đồ thị đa tầng (tầng trên bước nhảy xa như đường cao tốc, tầng dưới chi tiết như đường phố) cho phép tìm kiếm vector gần đúng (ANN) trong `O(log N)`.', application: 'Truy vấn hàng triệu đoạn văn bản trong Vector DB (Qdrant/pgvector) chỉ mất 5–20ms.' },
      { name: 'Hybrid Search (BM25 + Dense Vector) & Reciprocal Rank Fusion (RRF)', mechanism: 'BM25 chấm điểm khớp từ khóa chính xác (TF-IDF cải tiến), Dense Vector bắt đồng nghĩa ngữ nghĩa; RRF gộp thứ hạng bằng `Σ 1/(60 + rank)`.', application: 'Khắc phục điểm yếu lớn nhất của Vector Search thuần khi người dùng tra mã sản phẩm, mã hợp đồng, tên riêng.' },
      { name: 'Two-Stage Retrieval + Cross-Encoder Reranking', mechanism: 'Vòng 1 dùng Bi-Encoder kéo nhanh Top-20 ứng viên; Vòng 2 dùng Cross-Encoder chú ý chéo toàn bộ cặp `[Query, Chunk]` để chọn ra Top-5 sắc nét nhất.', application: 'Thường tăng +10% đến +20% độ chính xác câu trả lời RAG với chi phí độ trễ chỉ ~100ms.' },
    ],
  },
  19: {
    syllabusGoal: 'Chatbot hỏi đáp tài liệu nội bộ có trích dẫn nguồn',
    algorithms: [
      { name: 'Overlapping Recursive Chunking + Metadata Enrichment', mechanism: 'Tách văn bản ưu tiên theo ranh giới đoạn/tiêu đề với độ chồng lấn 10–15% để không cắt đứt câu ý quan trọng, gắn kèm tên file & số trang.', application: 'Đảm bảo mỗi chunk tự đủ nghĩa khi tìm kiếm và cho phép hiển thị chính xác trích dẫn `[Nguồn, trang X]`.' },
      { name: 'Confidence Thresholding & Grounded Abstention', mechanism: 'Kiểm tra điểm tương đồng/rerank tối thiểu trước khi gọi LLM; ép prompt chỉ dùng ngữ cảnh được cấp và từ chối nếu không đủ dữ kiện.', application: 'Giảm tối đa tỷ lệ bịa đặt (hallucination) và tiết kiệm chi phí token cho câu hỏi ngoài phạm vi.' },
    ],
  },
  20: {
    syllabusGoal: 'Xây bộ eval và đo chất lượng retrieval, generation.',
    algorithms: [
      { name: 'Recall@k & Mean Reciprocal Rank (MRR)', mechanism: 'Recall@k kiểm tra tài liệu đúng có nằm trong Top-k không; MRR tính trung bình nghịch đảo thứ hạng đầu tiên tìm thấy (`1/rank`).', application: 'Đánh giá nhanh (0 đồng API, 100% deterministic) để tối ưu chiến lược chunking, embedding và hybrid search.' },
      { name: 'LLM-as-a-Judge (Faithfulness & Answer Relevance)', mechanism: 'Tách câu trả lời thành từng mệnh đề nhỏ (atomic claims) và dùng LLM giám khảo kiểm chứng từng mệnh đề có được suy ra từ ngữ cảnh hay không.', application: 'Tự động hóa kiểm thử hồi quy (regression testing) mỗi khi thay đổi prompt, chunk size hoặc nâng cấp model.' },
    ],
  },
  21: {
    syllabusGoal: 'Phân tích điểm mạnh và điểm dễ lỗi của một agent có sẵn',
    algorithms: [
      { name: 'ReAct Loop (Reasoning + Acting)', mechanism: 'Xen kẽ bước suy luận chuỗi tư duy (`Thought`) -> chọn công cụ (`Action`) -> nhận kết quả môi trường (`Observation`) cho đến khi đạt điều kiện dừng.', application: 'Nền tảng cho các Agent tự tra cứu nhiều nguồn, tự sửa lỗi câu lệnh SQL/API dựa trên thông báo lỗi trả về.' },
      { name: 'Compounding Error Analysis & Human-in-the-Loop (HITL)', mechanism: 'Độ tin cậy chuỗi k bước độc lập giảm theo `p^k`; chèn điểm ngắt (interrupt) yêu cầu người duyệt trước mọi hành động thay đổi trạng thái.', application: 'Thiết kế Agent an toàn cho doanh nghiệp, ngăn chặn sự cố tự ý xóa dữ liệu hoặc gửi nhầm thông tin khách hàng.' },
    ],
  },
  22: {
    syllabusGoal: 'Xây dựng được các agent',
    algorithms: [
      { name: 'Cyclic State Machine (LangGraph StateGraph)', mechanism: 'Biểu diễn luồng Agent bằng đồ thị có trạng thái chia sẻ (`AgentState`), các node xử lý, cạnh điều kiện (`conditional_edges`) và giới hạn đệ quy cứng (`recursion_limit`).', application: 'Kiểm soát chặt chẽ vòng lặp Agent, hỗ trợ lưu checkpoint, retry cục bộ và kết hợp mượt mà SQL + Web + Computer Vision.' },
      { name: 'JSON-RPC Tool Protocol (Model Context Protocol - MCP)', mechanism: 'Chuẩn giao tiếp client-server công bố danh sách Tools/Resources theo JSON Schema thống nhất qua `stdio` hoặc Streamable HTTP.', application: 'Viết 1 lần MCP Server để mọi Agent, IDE hay ứng dụng AI đều kết nối và tái sử dụng công cụ an toàn.' },
    ],
  },
  23: {
    syllabusGoal: 'LLM nhỏ (1–8B) fine-tune cho một tác vụ hẹp, so sánh với prompting',
    algorithms: [
      { name: 'LoRA (Low-Rank Adaptation)', mechanism: 'Đóng băng trọng số gốc `W` và học cặp ma trận hạng thấp `ΔW = B @ A` (`r << d`), chỉ cập nhật ~1% số tham số rồi cộng gộp `W_merged = W + (α/r)*B@A`.', application: 'Fine-tune LLM chuyên sâu cho tác vụ hẹp (trích xuất JSON, SQL, văn phong doanh nghiệp) mà không tăng độ trễ lúc suy luận sau khi merge.' },
      { name: 'QLoRA (4-bit NF4 + Double Quantization)', mechanism: 'Nén trọng số gốc xuống định dạng 4-bit NormalFloat4 (tối ưu cho phân phối chuẩn của trọng số mạng nơ-ron) trong khi giữ adapter LoRA ở 16-bit.', application: 'Cho phép fine-tune model 3B–8B ngay trên 1 GPU Colab T4 15GB miễn phí.' },
    ],
  },
  24: {
    syllabusGoal: 'Vẽ kiến trúc production cho dự án capstone, ước tính chi phí vận hành',
    algorithms: [
      { name: 'PagedAttention & Continuous Batching (vLLM)', mechanism: 'Quản lý KV Cache bằng các block bộ nhớ không liên tiếp (giống OS Virtual Memory) và lập lịch chèn request mới ở cấp độ từng token iteration.', application: 'Tăng throughput phục vụ LLM tự host lên 10x–20x so với Hugging Face Transformers thuần.' },
      { name: 'Post-Training Quantization (INT8 / 4-bit AWQ / GGUF)', mechanism: 'AWQ bảo vệ ~1% kênh trọng số quan trọng (salient weights) khi nén 4-bit để giữ nguyên độ chính xác; GGUF tối ưu nén chạy trên CPU/Apple Silicon.', application: 'Giảm 60–75% VRAM, tăng tốc độ sinh token (memory-bandwidth bound) và hạ mạnh chi phí thuê GPU.' },
    ],
  },
  25: {
    syllabusGoal: 'Ứng dụng RAG, agent hoặc CV chạy public với CI/CD',
    algorithms: [
      { name: 'Sliding Window / Token Bucket Rate Limiting', mechanism: 'Theo dõi số lượng request theo IP/User trong cửa sổ thời gian (trên Redis) và trả về HTTP 429 ngay khi vượt ngưỡng.', application: 'Bảo vệ ứng dụng AI public khỏi bot spam làm cháy hạn mức hóa đơn LLM API.' },
      { name: 'Exact & Semantic Response Caching (Redis TTL)', mechanism: 'Lưu câu trả lời vào Redis theo hash câu hỏi chuẩn hóa (hoặc vector similarity > 0.95) với thời gian sống TTL.', application: 'Cắt giảm 20–40% chi phí token và hạ latency xuống <10ms cho các câu hỏi lặp lại.' },
    ],
  },
  26: {
    syllabusGoal: 'Checklist rủi ro cho dự án',
    algorithms: [
      { name: 'Defense-in-Depth Guardrails (Regex + NER + Safety Classifier)', mechanism: 'Lọc đa tầng cả đầu vào (PII Redaction, Injection Detection) và đầu ra (Toxicity, Grounding, Secret Leakage) độc lập với LLM chính.', application: 'Ngăn chặn rò rỉ dữ liệu cá nhân (tuân thủ Nghị định 13/GDPR) và giảm thiểu rủi ro tấn công OWASP LLM Top 10.' },
      { name: 'Disaggregated Fairness Evaluation', mechanism: 'Đo tách riêng tỷ lệ lỗi (FPR/FNR) trên từng nhóm nhân khẩu học/điều kiện môi trường thay vì chỉ xem điểm trung bình tổng.', application: 'Phát hiện và khắc phục thiên kiến (bias) trên hệ thống nhận diện khuôn mặt, chấm điểm tín dụng hoặc lọc hồ sơ.' },
    ],
  },
  27: {
    syllabusGoal: 'Dashboard giám sát và báo cáo red-team cho ứng dụng đã deploy',
    algorithms: [
      { name: 'Hierarchical Distributed Tracing (Trace -> Span -> Generation)', mechanism: 'Ghi nhận cây thực thi bất đồng bộ kèm thời gian, token, chi phí và điểm phản hồi người dùng theo từng `trace_id`; tính phân vị P50/P95/P99.', application: 'Debug tận gốc câu trả lời sai ngoài Production và khoanh vùng chính xác bước nào gây nghẽn latency.' },
      { name: 'Adversarial Red-Teaming & ASR Metric', mechanism: 'Tấn công hệ thống bằng bộ kịch bản đối kháng có hệ thống (Direct/Indirect Injection, Jailbreak, PII extraction) và đo Attack Success Rate (ASR) trước/sau khi vá.', application: 'Nghiệm thu an toàn bắt buộc trước khi mở rộng người dùng cho ứng dụng LLM/Agent.' },
    ],
  },
  28: {
    syllabusGoal: 'Bản MVP và tài liệu thiết kế',
    algorithms: [
      { name: 'Architecture Trade-off Analysis (Design Doc)', mechanism: 'Đánh giá tường minh mọi lựa chọn kỹ thuật (Vector DB, Chunking, Model size, Sync vs Async) trên 4 trục: Quality, Latency, Cost, Maintainability.', application: 'Chuẩn làm việc của Senior/Principal Engineer giúp giảm rủi ro đập đi xây lại ở giữa dự án.' },
      { name: 'Vertical Slice MVP', mechanism: 'Xây 1 luồng chạy xuyên suốt từ Input -> AI Core -> Eval -> Output trước khi mở rộng tính năng phụ.', application: 'Kiểm chứng sớm giả thuyết kỹ thuật và thu được baseline metric ngay trong 48 giờ đầu.' },
    ],
  },
  29: {
    syllabusGoal: 'Sản phẩm đã deploy, có kết quả đánh giá',
    algorithms: [
      { name: 'Before-vs-After Controlled Benchmarking', mechanism: 'Chạy cùng 1 Golden Test Set trên Naive Baseline (v1) và kiến trúc tối ưu (v2), giữ cố định môi trường để báo cáo chênh lệch minh bạch.', application: 'Tạo bằng chứng định lượng sắc nét nhất trên README GitHub và trong buổi bảo vệ dự án với nhà tuyển dụng.' },
    ],
  },
  30: {
    syllabusGoal: 'Hoàn thiện portfolio, CV và kế hoạch nghề nghiệp.',
    algorithms: [
      { name: 'Google XYZ Resume Formula & STAR System Design', mechanism: 'Mọi mô tả dự án theo khung "Đạt được [X] đo bằng [Y metric] bằng cách làm [Z kỹ thuật]"; trả lời phỏng vấn System Design theo 5 bước: Clarify -> Metrics -> High-level Arch -> Deep Dive Trade-offs -> Scaling & Safety.', application: 'Tối đa hóa tỷ lệ qua vòng lọc CV và thuyết phục Hiring Manager ở vòng phỏng vấn kỹ thuật.' },
    ],
  },
};
