// Thuật toán chi tiết cho các buổi Lý thuyết (Module 4 -> Module 6: Buổi 14, 16, 18, 21, 24, 26)
export const THEORY_ALGOS_PART2 = {
  14: [
    {
      name: 'Scaled Dot-Product Self-Attention & FlashAttention',
      formula: 'Attention(Q, K, V) = Softmax( (Q · Kᵀ) / √d_k + Mask ) · V',
      formulaLatex: String.raw`\text{Attention}(Q, K, V) = \text{Softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}} + M\right) V`,
      steps: [
        'Bước 1: Chiếu input `X (T, d)` thành 3 ma trận `Q, K, V` qua 3 lớp Linear.',
        'Bước 2: Tính ma trận điểm tương đồng `S = (Q @ Kᵀ) / √d_k` kích thước `(T, T)`.',
        'Bước 3: Cộng Causal Mask (`-inf` cho tam giác trên nếu là GPT), áp Softmax theo hàng rồi nhân với `V`.',
      ],
      workedExample: 'Giả sử d_k = 4 (√d_k = 2), 2 token có Q = [[1,0,1,0],[0,2,0,2]], K = [[1,0,1,0],[0,1,0,1]]:\n• Q @ Kᵀ = [[2, 0], [0, 4]] -> chia √4 = 2 => S = [[1.0, 0.0], [0.0, 2.0]].\n• Với Causal Mask, hàng 0 che cột 1 bằng -inf => Softmax hàng 0 = [1.0, 0.0] (token 0 chỉ nhìn chính nó); hàng 1 = [0.12, 0.88].',
      miniCode: `import numpy as np
Q = np.array([[1.,0.,1.,0.], [0.,2.,0.,2.]])
K = np.array([[1.,0.,1.,0.], [0.,1.,0.,1.]])
V = np.array([[10.,0.], [0.,20.]])
S = (Q @ K.T) / np.sqrt(Q.shape[-1])
S[0, 1] = -1e9  # Causal mask
W = np.exp(S - S.max(axis=-1, keepdims=True))
W /= W.sum(axis=-1, keepdims=True)
print("Attention weights:\n", np.round(W, 2), "\nOutput:\n", np.round(W @ V, 2))`,
      impact: 'Cho phép mọi token tương tác trực tiếp với nhau trong O(1) bước tuần tự (song song hóa 100% trên GPU) thay vì truyền dần từng bước như RNN/LSTM.',
      benchmarkCompare: 'So với RNN: huấn luyện Transformer song song nhanh hơn **5x–20x**. Khi dùng **FlashAttention-2** thay cho Attention chuẩn `O(T²)`: giảm VRAM từ `O(T²)` xuống `O(T)` và chạy nhanh hơn **2x–4x** ở chuỗi dài 4k–32k tokens!',
    },
    {
      name: 'Thuật toán tách từ BPE (Byte Pair Encoding)',
      formula: 'Lặp: Tìm cặp (u, v) có tần suất max -> Gộp thành token mới uv cho tới khi |Vocab| = V_target',
      formulaLatex: String.raw`(u^*, v^*) = \arg\max_{(u, v)} \text{freq}(u, v) \implies \text{Merge}(u^*, v^*) \text{ cho đến khi } |\mathcal{V}| = V_{\text{target}}`,
      steps: [
        'Bước 1: Khởi tạo từ điển từ tập ký tự/byte cơ bản.',
        'Bước 2: Đếm tần suất mọi cặp token đứng liền kề nhau trên kho văn bản.',
        'Bước 3: Gộp cặp phổ biến nhất thành 1 token mới và lặp lại đến khi đủ kích thước từ điển (VD: 32k–128k).',
      ],
      workedExample: 'Kho văn bản: "low low lower newest" -> tách ký tự: cặp ("l","o") xuất hiện 3 lần, ("o","w") 3 lần => gộp thành "lo" rồi "low". Khi gặp từ mới "lowest", BPE tách gọn thành ["low", "est"] thay vì báo lỗi <UNK>!',
      miniCode: `from collections import Counter
tokens = list("low_low_lower_")
for step in range(2):
    pairs = Counter(zip(tokens, tokens[1:]))
    best = pairs.most_common(1)[0][0]
    merged, i = [], 0
    while i < len(tokens):
        if i < len(tokens)-1 and (tokens[i], tokens[i+1]) == best:
            merged.append(tokens[i] + tokens[i+1]); i += 2
        else:
            merged.append(tokens[i]); i += 1
    tokens = merged
    print(f"Step {step+1} merge {best}: {tokens}")`,
      impact: 'Triệt tiêu lỗi từ ngoài từ điển (OOV) và giữ độ dài chuỗi token ngắn gọn để tiết kiệm chi phí/context window.',
      benchmarkCompare: 'So với Character-level tokenization: BPE rút ngắn chuỗi đầu vào **3x–5x**, đồng nghĩa giảm chi phí Attention `O(T²)` đi từ **9x đến 25x**!',
    },
  ],

  16: [
    {
      name: 'KV Cache trong pha suy luận Autoregressive',
      formula: 'Không Cache: O(T³) tổng phép nhân  |  Có KV Cache: K_cache = concat(K_old, K_t), V_cache = concat(V_old, V_t) => O(T²)',
      formulaLatex: String.raw`K_{\text{cache}}^{(t)} = \big[K_{\text{cache}}^{(t-1)},\, k_t\big], \quad V_{\text{cache}}^{(t)} = \big[V_{\text{cache}}^{(t-1)},\, v_t\big] \implies \mathcal{O}(T^3) \longrightarrow \mathcal{O}(T^2)`,
      steps: [
        'Bước 1 (Prefill): Tính K, V cho toàn bộ `P` token prompt đầu vào 1 lần và lưu vào bộ nhớ KV Cache.',
        'Bước 2 (Decode bước t): Chỉ tính `q_t, k_t, v_t` cho DUY NHẤT 1 token mới vừa sinh ra.',
        'Bước 3: Nối `k_t, v_t` vào Cache và tính Attention giữa `q_t (1, d)` với toàn bộ `K_cache (t, d)`.',
      ],
      workedExample: 'Sinh 500 token trả lời sau prompt 1500 token (tổng T = 2000):\n• Không KV Cache: ở bước cuối phải tính lại K, V cho cả 2000 token -> tổng ~2.000.000 phép chiếu K,V.\n• Có KV Cache: chỉ tính 1500 (Prefill) + 500 (Decode) = 2.000 phép chiếu K,V (giảm 1.000 lần phép tính K,V!).',
      miniCode: `prompt_len, gen_len = 1500, 500
ops_no_cache = sum(prompt_len + t for t in range(gen_len))
ops_kv_cache = prompt_len + gen_len
print(f"Token projections: No-Cache={ops_no_cache:,} | KV-Cache={ops_kv_cache:,} | Tiết kiệm {ops_no_cache/ops_kv_cache:.0f}x!")`,
      impact: 'Yếu tố quyết định giúp chatbot LLM đạt tốc độ 50–150 tokens/giây theo thời gian thực.',
      benchmarkCompare: 'Ở ngữ cảnh 2k–8k token, bật KV Cache giúp tốc độ sinh token (TPS) nhanh hơn **10x–50x** so với chạy Forward lại từ đầu ở mỗi token.',
    },
    {
      name: 'Thuật toán lấy mẫu Temperature & Top-p (Nucleus Sampling)',
      formula: 'p_i = Softmax(z_i / T)   |   Chọn tập nhỏ nhất V_p sao cho Σ_{i ∈ V_p} p_i >= top_p',
      formulaLatex: String.raw`p_i = \frac{e^{z_i / T}}{\sum_j e^{z_j / T}}, \qquad V_p = \min \left\{ S \subseteq \mathcal{V} \;\middle|\; \sum_{i \in S} p_i \ge \text{top\_p} \right\}`,
      steps: [
        'Bước 1: Chia vector logits `z` cho nhiệt độ `T` (`T < 1` làm nhọn đỉnh, `T > 1` làm phẳng).',
        'Bước 2: Sắp xếp xác suất giảm dần và tính tổng tích lũy (cumsum).',
        'Bước 3: Cắt bỏ các token đuôi vượt ngưỡng `top_p`, chuẩn hóa lại tổng xác suất = 1 rồi lấy mẫu.',
      ],
      workedExample: 'Logits = [4.0, 3.0, 1.0, 0.0]:\n• T=0.2 => probs = [0.993, 0.007, 0.0, 0.0] (hầu như luôn chọn token #1 — cực ổn định cho JSON/SQL).\n• T=1.0, top_p=0.9 => probs = [0.70, 0.26, 0.03, 0.01] -> chỉ giữ 2 token đầu (tổng 0.96 >= 0.9) rồi re-normalize thành [0.73, 0.27].',
      miniCode: `import numpy as np
logits = np.array([4.0, 3.0, 1.0, 0.0])
for T in [0.2, 1.0]:
    s = (logits / T) - np.max(logits / T)
    p = np.exp(s) / np.sum(np.exp(s))
    print(f"T={T} -> probs={np.round(p, 3)}")`,
      impact: 'Kiểm soát chính xác độ tin cậy vs độ sáng tạo của LLM theo từng bài toán.',
      benchmarkCompare: 'So với Beam Search (phải giữ song song `B` nhánh sinh tốn gấp `B` lần VRAM & chậm hơn **3x–5x**): Top-p Sampling chỉ chạy 1 nhánh duy nhất nên nhanh hơn nhiều và văn phong tự nhiên hơn.',
    },
  ],

  18: [
    {
      name: 'HNSW (Hierarchical Navigable Small World) — Tìm kiếm Vector ANN',
      formula: 'Độ phức tạp truy vấn: O(log N) thay vì duyệt tuyến tính O(N · d)',
      formulaLatex: String.raw`T_{\text{HNSW}}(N) = \mathcal{O}(\log N \cdot d) \;\ll\; T_{\text{Flat}}(N) = \mathcal{O}(N \cdot d)`,
      steps: [
        'Bước 1: Dữ liệu được tổ chức thành đồ thị đa tầng: tầng trên cùng rất thưa (bước nhảy xa), tầng 0 chứa toàn bộ vector.',
        'Bước 2: Bắt đầu từ điểm vào (entry point) ở tầng cao nhất, tham lam nhảy tới hàng xóm gần Query nhất.',
        'Bước 3: Khi không còn hàng xóm gần hơn thì hạ xuống tầng dưới, lặp lại tới tầng 0 để lấy Top-K.',
      ],
      workedExample: 'Kho tài liệu có N = 1.000.000 chunks (vector 768 chiều):\n• Brute-force (Flat Scan): phải tính 1.000.000 phép nhân dot product -> ~180–400ms trên CPU.\n• HNSW (ef_search=64): chỉ thăm khoảng ~1.500–3.000 nút trên đồ thị -> chỉ mất **~2–5ms** với Recall@10 ~98%!',
      miniCode: `import math
N = 1_000_000
flat_ops = N
hnsw_ops = int(math.log2(N) * 100)  # Xấp xỉ số khoảng cách cần đo (ef ~ 100)
print(f"1M vectors: Flat={flat_ops:,} ops vs HNSW≈{hnsw_ops:,} ops -> Nhanh hơn ~{flat_ops//hnsw_ops}x!")`,
      impact: 'Giúp Vector Database (Qdrant, pgvector, Milvus) phục vụ truy vấn RAG mili-giây trên hàng triệu tài liệu.',
      benchmarkCompare: 'Trên 1 triệu vector, HNSW nhanh hơn Brute-force Flat Search từ **100x đến 500x** (đổi lại tốn thêm ~1.5x RAM để lưu liên kết đồ thị và mất thêm thời gian lúc build index).',
    },
    {
      name: 'Hybrid Search (BM25 + Dense Vector) kết hợp RRF & Cross-Encoder Reranking',
      formula: 'BM25(q, d) = Σ IDF(t) · [f(t,d)(k₁+1)] / [f(t,d) + k₁(1 - b + b·|d|/avgdl)]   |   RRF(d) = Σ 1 / (60 + rank_i(d))',
      formulaLatex: String.raw`\text{BM25}(q, d) = \sum_{t \in q} \text{IDF}(t) \frac{f(t, d)(k_1 + 1)}{f(t, d) + k_1\!\left(1 - b + b\frac{|d|}{\text{avgdl}}\right)}, \qquad \text{RRF}(d) = \sum_{i} \frac{1}{k + \text{rank}_i(d)}`,
      steps: [
        'Bước 1: Chạy song song BM25 (khớp chính xác từ khóa/mã SKU) và Dense Vector (hiểu đồng nghĩa ngữ nghĩa).',
        'Bước 2: Gộp 2 bảng xếp hạng bằng công thức RRF (không cần chỉnh thang điểm giữa BM25 và Cosine) lấy Top-20.',
        'Bước 3: Đưa Top-20 qua Cross-Encoder Reranker chấm lại độ khớp sâu lấy Top-5 đưa vào LLM.',
      ],
      workedExample: 'Query: "Bảo hành mã SKU-992A":\n• Dense Vector xếp doc_SKU_992A ở hạng #6 (do vector ít nhạy mã số), BM25 xếp hạng #1.\n• RRF = 1/(60+6) + 1/(60+1) = 0.0152 + 0.0164 = 0.0316 -> đẩy ngay doc_SKU_992A lên #1!',
      miniCode: `def rrf_score(rank_bm25: int, rank_dense: int, k: int = 60) -> float:
    return 1.0 / (k + rank_bm25) + 1.0 / (k + rank_dense)

print("Doc khớp cả 2 (#1, #6):", round(rrf_score(1, 6), 5))
print("Doc chỉ khớp ngữ nghĩa (#20, #2):", round(rrf_score(20, 2), 5))`,
      impact: 'Giải quyết triệt để điểm mù mã sản phẩm/tên riêng của Vector Search thuần và tăng mạnh độ chính xác ngữ cảnh RAG.',
      benchmarkCompare: 'So với chạy Cross-Encoder trên toàn bộ 100.000 chunk (mất ~5 phút): kiến trúc 2 tầng **Hybrid Search -> Rerank Top-20** nhanh hơn **~2.500x** (chỉ ~120ms) mà vẫn tăng **+15% đến +25% Recall@5** so với Dense Search đơn lẻ.',
    },
  ],

  21: [
    {
      name: 'Vòng lặp ReAct & Công thức tích lũy sai số (Compounding Errors)',
      formula: 'P(Success_K_steps) = p^K   (với p là độ chính xác trung bình mỗi bước)',
      formulaLatex: String.raw`P(\text{Success}_{K\text{ bước}}) = \prod_{i=1}^{K} p_i \approx p^K`,
      steps: [
        'Bước 1 (Thought): LLM phân tích mục tiêu hiện tại và thông tin còn thiếu.',
        'Bước 2 (Action): Sinh JSON gọi 1 công cụ cụ thể (hoặc kết thúc nếu đã đủ dữ kiện).',
        'Bước 3 (Observation): Hệ thống thực thi tool, trả kết quả/lỗi ngắn gọn lại cho LLM; dừng bắt buộc khi đạt `max_iterations`.',
      ],
      workedExample: 'Giả sử mỗi bước gọi tool của Agent đạt độ chính xác p = 90% (0.90):\n• Agent 2 bước: xác suất đúng trọn vẹn = 0.9² = 81%.\n• Agent 10 bước: xác suất đúng tụt xuống còn 0.9¹⁰ = **34.9%**! => Đây là lý do phải gộp tool thông minh để giảm số bước thay vì để Agent tự chạy 15 bước.',
      miniCode: `for steps in [1, 2, 5, 10]:
    p_90 = 0.90 ** steps
    p_98 = 0.98 ** steps
    print(f"{steps:2d} bước -> p=90%: {p_90*100:5.1f}% thành công | p=98%: {p_98*100:5.1f}% thành công")`,
      impact: 'Định lượng rủi ro thực tế khi thiết kế kiến trúc Agent, giúp quyết định chính xác khi nào dùng Workflow cố định vs Agent linh hoạt.',
      benchmarkCompare: 'So với Agent tự do chạy 6–8 vòng ReAct: chuyển các bước lặp cố định sang **Structured Workflow (2 bước)** nhanh hơn **3x–4x**, rẻ hơn **60–75% tiền token** và tăng tỷ lệ thành công từ ~53% lên >90%.',
    },
  ],

  24: [
    {
      name: 'Quantization (INT8 / 4-bit AWQ / GGUF) & Công thức VRAM',
      formula: 'x_q = round(x / scale)   |   VRAM_weights (GB) ≈ Params(B) · (bits / 8)',
      formulaLatex: String.raw`x_q = \text{round}\!\left(\frac{x}{s}\right), \qquad \text{VRAM}_{\text{weights}}(\text{GB}) \approx \text{Params}(\text{B}) \cdot \frac{\text{bits}}{8}`,
      steps: [
        'Bước 1: Chia trọng số thành từng nhóm nhỏ (group_size = 128) và tính hệ số tỷ lệ `scale = max(|W|) / q_max`.',
        'Bước 2: Ánh xạ trọng số FP16 sang số nguyên 4-bit (hoặc bảo vệ 1% kênh trọng số nổi trội trong AWQ).',
        'Bước 3: Lúc suy luận, đọc trọng số 4-bit siêu nhẹ từ VRAM rồi giải nén on-the-fly tại SRAM để nhân ma trận.',
      ],
      workedExample: 'Model Llama-3 / Qwen 8B (8 tỷ tham số):\n• FP16 (16-bit = 2 bytes): 8 * 2 = **16 GB VRAM** (không vừa GPU 12GB/T4 15GB!).\n• 4-bit AWQ/GGUF (0.5 bytes): 8 * 0.5 = **4 GB VRAM** (+1.5GB KV Cache = 5.5GB -> chạy mượt ngay trên laptop/Colab T4!).',
      miniCode: `for name, bits, bw_gb_s in [("FP16", 16, 320), ("INT8", 8, 320), ("4-bit AWQ", 4, 320)]:
    size_gb = 8.0 * (bits / 8)
    max_tps = bw_gb_s / size_gb  # Giới hạn lý thuyết bởi Memory Bandwidth (T4 ~320 GB/s)
    print(f"{name:10s} | Weights={size_gb:4.1f} GB | Max Decode TPS ≈ {max_tps:5.1f} tok/s")`,
      impact: 'Giảm 70–75% chi phí GPU và tăng tốc độ sinh token gần như tuyến tính ở pha Decode (memory-bandwidth bound).',
      benchmarkCompare: 'So với FP16 gốc trên cùng 1 GPU: 4-bit AWQ/GGUF giảm VRAM **~4x** và tăng tốc độ sinh token (Decode) nhanh hơn **2.5x–3.5x** trong khi chất lượng giảm chưa tới 1–2%.',
    },
    {
      name: 'PagedAttention & Continuous Batching (vLLM)',
      formula: 'VRAM_wasted: Static Pre-alloc (~60–80% lãng phí) -> Paged Blocks (<4% lãng phí)',
      formulaLatex: String.raw`\text{Waste}_{\text{Static}} \approx 60\%\text{--}80\% \;\xrightarrow{\;\text{PagedAttention}\;}\; \text{Waste}_{\text{Paged}} < 4\%`,
      steps: [
        'Bước 1: Chia KV Cache thành các block cố định nhỏ (VD: 16 tokens/block) và lưu bảng ánh xạ Block Table.',
        'Bước 2: Chỉ cấp phát thêm 1 block mới khi request thực sự sinh đầy block hiện tại (không cấp trước 8192 token trống).',
        'Bước 3: Continuous Batching chèn ngay request mới vào slot GPU ngay khi có 1 request vừa sinh token EOS.',
      ],
      workedExample: 'GPU còn trống 10GB cho KV Cache, mỗi request cần trung bình 500 tokens (nhưng max_len=4096):\n• Hệ thống cũ cấp trước 4096 token/req -> chỉ chứa được ~10 user đồng thời.\n• vLLM PagedAttention chỉ cấp đúng 500 token -> chứa được **~80 user đồng thời** trên cùng chiếc GPU đó!',
      miniCode: `kv_vram_slots_max = 40960  # Tổng token KV Cache GPU chứa được
static_users = kv_vram_slots_max // 4096   # Phải đặt chỗ trước full 4096
paged_users  = kv_vram_slots_max // 512    # Chỉ cấp đúng lượng đang dùng (512)
print(f"Concurrent users: Static={static_users} vs PagedAttention={paged_users} (Gấp {paged_users//static_users}x!)")`,
      impact: 'Tối đa hóa hiệu suất khai thác GPU đắt tiền trên Production, giảm mạnh chi phí mỗi 1 triệu token tự host.',
      benchmarkCompare: 'Theo benchmark gốc của vLLM: so với Hugging Face Transformers thuần, vLLM đạt throughput cao hơn **14x–24x** ở tải đồng thời cao.',
    },
  ],

  26: [
    {
      name: 'Kiến trúc Guardrails đa tầng (Tiered Input/Output Filtering)',
      formula: 'Latency_total = T_tier1(<1ms) + P(pass_tier1) · T_tier2(~15ms) + P(uncertain) · T_tier3',
      formulaLatex: String.raw`\mathbb{E}[T_{\text{guard}}] = T_{\text{regex}} + P(\text{pass}_1)\, T_{\text{classifier}} + P(\text{uncertain})\, T_{\text{LLM}}`,
      steps: [
        'Bước 1 (Tầng 1 — Deterministic <1ms): Regex & Keyword chặn PII (SĐT, CCCD, Email, API key) và mẫu Prompt Injection rõ ràng.',
        'Bước 2 (Tầng 2 — Small Classifier ~15ms): Model nhỏ (DeBERTa / Llama-Guard-1B / Presidio NER) phát hiện độc hại & injection tinh vi.',
        'Bước 3 (Tầng 3 — Output Grounding): Kiểm tra câu trả lời cuối không rò rỉ PII hoặc mâu thuẫn ngữ cảnh trước khi trả user.',
      ],
      workedExample: '1.000 request trong đó 50 request chứa PII/Injection lộ liễu:\n• Tầng 1 chặn ngay 50 ca trong 0.2ms (không tốn đồng nào gọi LLM hay classifier).\n• 950 ca sạch đi qua Tầng 2 chạy song song với bước Qdrant retrieval (20ms) => tổng độ trễ cộng thêm gần như **0ms**!',
      miniCode: `import re
def tier1_pii_mask(text: str) -> str:
    text = re.sub(r"\\b0\\d{11}\\b", "[CCCD_MASKED]", text)
    text = re.sub(r"(?:\\+84|0)(?:3|5|7|8|9)\\d{8}\\b", "[PHONE_MASKED]", text)
    return text

print(tier1_pii_mask("Khách 0912345678 có CCCD 079095001234 hỏi vay vốn"))`,
      impact: 'Bảo vệ dữ liệu cá nhân theo Nghị định 13/GDPR và giảm mạnh tỷ lệ tấn công thành công (ASR) mà không làm chậm UX.',
      benchmarkCompare: 'So với dùng 1 LLM lớn (như GPT-4o) làm Guardrail kiểm duyệt từng câu (~800ms, tốn gấp đôi tiền API): kiến trúc Guardrails phân tầng nhanh hơn **30x–50x** (~15ms) và rẻ hơn **>95%**.',
    },
  ],
};
