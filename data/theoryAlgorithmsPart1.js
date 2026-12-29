// Thuật toán chi tiết cho các buổi Lý thuyết (Module 1 -> Module 3: Buổi 1, 3, 5, 7, 9, 11)
// Mỗi thuật toán gồm: formula, steps, workedExample, miniCode, impact, benchmarkCompare
export const THEORY_ALGOS_PART1 = {
  1: [
    {
      name: 'Thuật toán đánh giá ROI & Baseline-First (So sánh Rule/Prompt vs Model)',
      formula: 'ROI = (Giá_trị_tiết_kiệm - Chi_phí_Infra_API) / Chi_phí_Infra_API  |  ΔQuality = Metric(AI) - Metric(Baseline)',
      formulaLatex: String.raw`\text{ROI} = \frac{\text{Giá trị tiết kiệm} - \text{Chi phí Infra/API}}{\text{Chi phí Infra/API}}, \qquad \Delta\text{Quality} = \text{Metric}(\text{AI}) - \text{Metric}(\text{Baseline})`,
      steps: [
        'Bước 1: Chọn 50–100 mẫu thật từ bài toán kinh doanh làm Golden Eval Set.',
        'Bước 2: Chạy Baseline đơn giản nhất (Regex / SQL / Zero-shot Prompt) đo Accuracy, Latency và Cost.',
        'Bước 3: Chỉ đầu tư xây RAG / Fine-tune / Agent khi ΔQuality >= ngưỡng kinh doanh (VD: +10%) và ROI dương.',
      ],
      workedExample: 'Bài toán phân loại 100.000 ticket CSKH/tháng: Regex đạt 68% accuracy (chi phí $0, 0.2ms). LLM GPT-4o-mini đạt 93% (chi phí $45/tháng, 600ms). Fine-tune PhoBERT đạt 92% (chi phí $15 server cố định, 12ms). => Nếu ưu tiên tốc độ & tiết kiệm lâu dài chọn PhoBERT; nếu cần ra mắt trong 1 ngày chọn LLM API.',
      miniCode: `def choose_approach(reqs_per_month, regex_acc, llm_acc, phobert_acc):
    llm_cost = (reqs_per_month / 1000) * 0.45   # ~$0.45 / 1k req
    phobert_cost = 15.0                         # Server CPU cố định
    if regex_acc >= 0.90:
        return "Dùng Regex/Rule (nhanh nhất, $0)"
    if phobert_acc >= llm_acc - 0.02 and llm_cost > phobert_cost:
        return f"Dùng PhoBERT Fine-tune (tiết kiệm \${llm_cost - phobert_cost:.1f}/tháng)"
    return f"Dùng LLM API (nhanh go-live, chi phí \${llm_cost:.1f}/tháng)"

print(choose_approach(100_000, 0.68, 0.93, 0.92))`,
      impact: 'Tránh lãng phí 2–4 tuần train model phức tạp cho bài toán mà Regex/SQL hoặc 1 prompt đơn giản đã giải quyết tốt.',
      benchmarkCompare: 'So với việc nhảy thẳng vào train Deep Learning từ đầu: rút ngắn thời gian ra bản chạy thử nhanh hơn 5x–10x (1 ngày vs 2 tuần) và giảm rủi ro lệch bài toán kinh doanh.',
    },
    {
      name: 'Vòng lặp phản hồi dữ liệu (Data Flywheel / Iterative Eval Loop)',
      formula: 'Quality(t+1) = Evaluate(Model(t), GoldenSet ∪ HardErrors(t))',
      formulaLatex: String.raw`\text{Quality}_{t+1} = \text{Evaluate}\!\left(\text{Model}_t,\; \mathcal{D}_{\text{golden}} \cup \mathcal{D}_{\text{hard\_errors}}^{(t)}\right)`,
      steps: [
        'Bước 1: Deploy v1 và ghi log các ca dự đoán sai / người dùng bấm 👎.',
        'Bước 2: Lọc ra 20–50 Hard Cases đưa vào Golden Set và tập dữ liệu huấn luyện.',
        'Bước 3: Cải tiến prompt/data/model, chạy Eval kiểm tra không bị tụt điểm ở ca cũ rồi mới release v2.',
      ],
      workedExample: 'Tuần 1: Chatbot đạt 76% pass rate. Thu thập 30 câu hỏi khách hàng hay bị sai (chủ yếu hỏi về mã giảm giá), bổ sung vào KB & Eval Set -> Tuần 2 đạt 89% (+13%) mà không cần đổi sang model đắt hơn.',
      miniCode: `def eval_gate(old_score: float, new_score: float, min_gain: float = 0.02) -> str:
    delta = new_score - old_score
    return f"DEPLOY (+{delta*100:.1f}%)" if delta >= min_gain else f"REJECT ({delta*100:+.1f}%)"

print(eval_gate(0.76, 0.89))  # DEPLOY (+13.0%)`,
      impact: 'Biến hệ thống AI từ sản phẩm tĩnh thành hệ thống tự tốt lên liên tục theo dữ liệu thực tế của doanh nghiệp.',
      benchmarkCompare: 'So với "vibe check" thủ công (test tay 5 câu): phát hiện lỗi hồi quy (regression) nhanh hơn 20x và giảm >80% sự cố lỗi ngầm khi lên Production.',
    },
  ],

  3: [
    {
      name: 'Tích vô hướng (Dot Product) & Cosine Similarity',
      formula: 'a · b = Σ (a_i * b_i)   |   cos(θ) = (a · b) / (||a||₂ * ||b||₂)',
      formulaLatex: String.raw`\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{d} a_i b_i, \qquad \cos(\theta) = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\|_2 \, \|\mathbf{b}\|_2}`,
      steps: [
        'Bước 1: Nhân từng cặp phần tử tương ứng của 2 vector rồi cộng tổng.',
        'Bước 2: Tính chuẩn L2 (độ dài vector): ||a||₂ = sqrt(Σ a_i²).',
        'Bước 3: Chia tích vô hướng cho tích 2 độ dài -> giá trị nằm trong [-1, 1] (càng gần 1 càng giống nhau).',
      ],
      workedExample: 'Cho query q = [1, 2, 0] và 2 doc d1 = [2, 4, 0], d2 = [0, 0, 5]:\n• q · d1 = 1*2 + 2*4 + 0 = 10; ||q|| = √5 ≈ 2.236; ||d1|| = √20 ≈ 4.472 => cos(q, d1) = 10 / 10 = 1.00 (giống hệt hướng!).\n• q · d2 = 0 => cos(q, d2) = 0.00 (không liên quan).',
      miniCode: `import numpy as np
q = np.array([1.0, 2.0, 0.0])
docs = np.array([[2.0, 4.0, 0.0], [0.0, 0.0, 5.0]])
# Chuẩn hóa L2 sẵn -> Cosine Similarity chỉ còn đúng 1 phép nhân ma trận!
q_norm = q / np.linalg.norm(q)
d_norm = docs / np.linalg.norm(docs, axis=1, keepdims=True)
scores = d_norm @ q_norm  # [1.0, 0.0]
print("Cosine scores:", np.round(scores, 3))`,
      impact: 'Cốt lõi của mọi hệ thống tìm kiếm ngữ nghĩa (RAG), gợi ý sản phẩm và cơ chế Self-Attention trong Transformer.',
      benchmarkCompare: 'Chuẩn hóa L2 một lần lúc index rồi dùng `d_norm @ q_norm` (BLAS GEMV) nhanh hơn vòng lặp Python tính `cos` từng cặp từ **50x đến 150x** trên 100.000 vector 768 chiều.',
    },
    {
      name: 'Numerically Stable Softmax & Cross-Entropy Loss',
      formula: 'Softmax(z_i) = exp(z_i - max(z)) / Σ_j exp(z_j - max(z))   |   L_CE = -log(p_y)',
      formulaLatex: String.raw`\text{Softmax}(z_i) = \frac{e^{z_i - \max(\mathbf{z})}}{\sum_{j=1}^{C} e^{z_j - \max(\mathbf{z})}}, \qquad \mathcal{L}_{\text{CE}} = -\sum_{i=1}^{C} y_i \log(p_i)`,
      steps: [
        'Bước 1: Tìm giá trị lớn nhất `m = max(z)` của vector logits.',
        'Bước 2: Trừ `m` khỏi mọi phần tử `z_i` để số mũ lớn nhất bằng 0 (chặn `exp(1000) = inf`).',
        'Bước 3: Lấy `exp`, chia cho tổng để ra xác suất `p_i`, rồi lấy `-log(p_true)` tính Loss.',
      ],
      workedExample: 'Logits z = [2.0, 1.0, 0.1], nhãn đúng là lớp 0:\n• Trừ max(z)=2.0 => z_shift = [0.0, -1.0, -1.9]\n• exp(z_shift) = [1.000, 0.368, 0.150] (tổng = 1.518)\n• probs = [0.659, 0.242, 0.099]\n• Loss = -ln(0.659) = 0.417. Nếu đoán sai tự tin (p_0 = 0.01) => Loss vọt lên -ln(0.01) = 4.605!',
      miniCode: `import numpy as np
z = np.array([2.0, 1.0, 0.1])
z_shift = z - np.max(z)
probs = np.exp(z_shift) / np.sum(np.exp(z_shift))
loss = -np.log(probs[0] + 1e-12)
print(f"probs={np.round(probs, 3)}, CE_loss={loss:.3f}")`,
      impact: 'Chặn triệt để lỗi `NaN` khi train mạng sâu ở FP16/FP32 và tạo gradient `(p - y)` tuyến tính giúp hội tụ cực nhanh.',
      benchmarkCompare: 'So với MSE Loss dùng chung Softmax/Sigmoid trên bài toán phân loại: Cross-Entropy hội tụ nhanh hơn **2x–4x** số epoch vì tránh được vùng đạo hàm bão hòa gần 0.',
    },
    {
      name: 'Chain Rule & Reverse-Mode Autodiff (Backpropagation)',
      formula: 'dL/dw = (dL/dy) · (dy/dz) · (dz/dw)',
      formulaLatex: String.raw`\frac{\partial \mathcal{L}}{\partial w} = \frac{\partial \mathcal{L}}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial z} \cdot \frac{\partial z}{\partial w}, \qquad w_{\text{new}} = w - \eta \frac{\partial \mathcal{L}}{\partial w}`,
      steps: [
        'Bước 1 (Forward): Tính tuần tự từ đầu vào -> nút trung gian -> Loss và lưu các giá trị trung gian.',
        'Bước 2 (Backward): Bắt đầu với `dL/dL = 1`, nhân ngược từng đạo hàm cục bộ về tới từng trọng số `w`.',
        'Bước 3 (Update): Cập nhật `w_new = w - lr * dL/dw`.',
      ],
      workedExample: 'Với L = (w*x + b - y)², cho x=2, y=5, w=3, b=1:\n• Forward: z = 3*2 + 1 = 7 => L = (7 - 5)² = 4.\n• Backward: dL/dz = 2*(7 - 5) = 4 => dL/dw = dL/dz * x = 4 * 2 = 8; dL/db = 4 * 1 = 4.\n• Với lr=0.1: w_new = 3 - 0.1*8 = 2.2 (thử lại: z=5.4, L giảm từ 4 xuống 0.16!).',
      miniCode: `x, y, w, b, lr = 2.0, 5.0, 3.0, 1.0, 0.1
z = w * x + b
loss = (z - y) ** 2
dL_dz = 2 * (z - y)
w -= lr * (dL_dz * x)
b -= lr * dL_dz
print(f"Old loss={loss:.2f} -> New loss={(w*x + b - y)**2:.2f}")`,
      impact: 'Tính đồng thời gradient cho hàng tỷ tham số chỉ trong ĐÚNG 1 lượt đi ngược.',
      benchmarkCompare: 'So với Numerical Gradient (phải chạy Forward 2 lần cho MỖI tham số): với mạng 1 triệu tham số, Backpropagation nhanh hơn **~1.000.000 lần** (1 lượt backward vs 2 triệu lượt forward)!',
    },
  ],

  5: [
    {
      name: 'Gradient Descent trên Linear & Logistic Regression (1 Nơ-ron)',
      formula: 'ŷ = σ(w·x + b) = 1 / (1 + e^(-(w·x + b)))   |   ∇_w L = (1/N) · Xᵀ(ŷ - y)',
      formulaLatex: String.raw`\hat{y} = \sigma(\mathbf{w}^\top \mathbf{x} + b) = \frac{1}{1 + e^{-(\mathbf{w}^\top \mathbf{x} + b)}}, \qquad \nabla_{\mathbf{w}} \mathcal{L} = \frac{1}{N}\mathbf{X}^\top (\hat{\mathbf{y}} - \mathbf{y})`,
      steps: [
        'Bước 1: Tính tổng tuyến tính `z = X @ w + b` rồi đưa qua Sigmoid `ŷ = σ(z)` để ra xác suất [0, 1].',
        'Bước 2: Tính Binary Cross-Entropy Loss: `L = -(1/N) Σ [y·log(ŷ) + (1-y)·log(1-ŷ)]`.',
        'Bước 3: Cập nhật `w := w - lr * (Xᵀ(ŷ - y) / N)` lặp lại cho tới khi Loss hội tụ.',
      ],
      workedExample: '1 mẫu có x=2.0, y=1 (gian lận), w=0.0, b=0.0, lr=0.5:\n• z = 0 => ŷ = σ(0) = 0.5.\n• Gradient dL/dw = (0.5 - 1.0) * 2.0 = -1.0.\n• w_new = 0.0 - 0.5 * (-1.0) = +0.5 => lần sau z=1.0, ŷ = σ(1.0) = 0.731 (tiến gần nhãn 1!).',
      miniCode: `import numpy as np
X = np.array([[2.0], [-1.5], [3.0], [-2.0]])
y = np.array([1.0, 0.0, 1.0, 0.0])
w, b, lr = np.zeros(1), 0.0, 0.5
for _ in range(50):
    p = 1 / (1 + np.exp(-(X @ w + b)))
    err = p - y
    w -= lr * (X.T @ err) / len(y)
    b -= lr * np.mean(err)
print("Learned w, b:", np.round(w, 2), round(b, 2), "| Probs:", np.round(p, 3))`,
      impact: 'Hiểu sâu cách 1 nơ-ron học ranh giới tuyến tính và làm Baseline siêu nhanh trước khi dùng Neural Network sâu.',
      benchmarkCompare: 'So với giải phương trình chính quy Normal Equation `(XᵀX)⁻¹Xᵀy` có độ phức tạp `O(D³)`: Gradient Descent chỉ tốn `O(N·D)` mỗi bước -> nhanh hơn **hàng trăm lần** khi số chiều đặc trưng `D > 10.000`.',
    },
    {
      name: 'Precision, Recall, F1 & Tối ưu ngưỡng Threshold trên dữ liệu lệch',
      formula: 'P = TP/(TP+FP)  |  R = TP/(TP+FN)  |  F1 = 2PR/(P+R)  |  ExpectedCost = FP·C_FP + FN·C_FN',
      formulaLatex: String.raw`P = \frac{\text{TP}}{\text{TP}+\text{FP}}, \quad R = \frac{\text{TP}}{\text{TP}+\text{FN}}, \quad F_1 = \frac{2PR}{P+R}, \quad \tau^* = \arg\min_{\tau}\big(\text{FP}(\tau) C_{\text{FP}} + \text{FN}(\tau) C_{\text{FN}}\big)`,
      steps: [
        'Bước 1: Lấy xác suất dự đoán `probs` trên tập Validation (chưa làm tròn 0.5).',
        'Bước 2: Quét ngưỡng `τ ∈ [0.05, 0.95]`, tính TP, FP, FN và tổng chi phí nghiệp vụ `FP*C_FP + FN*C_FN`.',
        'Bước 3: Chọn ngưỡng `τ*` làm cực tiểu hóa chi phí kinh doanh (hoặc cực đại hóa F1).',
      ],
      workedExample: '1000 giao dịch có 20 ca gian lận (mỗi ca bỏ sót FN lỗ 10 triệu; báo nhầm FP tốn 50k gọi xác minh):\n• Ngưỡng 0.5: bắt 12 ca (FN=8, FP=4) => Thiệt hại = 8*10tr + 4*50k = 80.2 triệu.\n• Ngưỡng 0.2: bắt 19 ca (FN=1, FP=40) => Thiệt hại = 1*10tr + 40*50k = 12.0 triệu (giảm 85% thiệt hại!).',
      miniCode: `import numpy as np
y_true = np.array([1, 1, 0, 0, 0, 0, 0, 0, 0, 0])
probs  = np.array([0.82, 0.28, 0.35, 0.12, 0.05, 0.18, 0.09, 0.22, 0.04, 0.11])
best_t, min_cost = 0.5, 1e18
for t in np.linspace(0.1, 0.9, 17):
    pred = (probs >= t).astype(int)
    fp = np.sum((pred == 1) & (y_true == 0))
    fn = np.sum((pred == 0) & (y_true == 1))
    cost = fp * 50_000 + fn * 10_000_000
    if cost < min_cost:
        best_t, min_cost = t, cost
print(f"Optimal threshold={best_t:.2f} | Min business cost={min_cost:,} VND")`,
      impact: 'Chuyển hóa trực tiếp điểm số ML thành hiệu quả tiền thật cho doanh nghiệp mà không cần train lại model.',
      benchmarkCompare: 'So với giữ nguyên threshold mặc định 0.5 trên dữ liệu mất cân bằng 98/2: tối ưu ngưỡng tốn **0 giây train lại** nhưng thường cải thiện **+15% đến +40% F1 / giảm >50% chi phí rủi ro**.',
    },
  ],

  7: [
    {
      name: 'Thuật toán tối ưu AdamW (Adaptive Moment + Decoupled Weight Decay)',
      formula: 'm_t = β₁m_{t-1} + (1-β₁)g_t  |  v_t = β₂v_{t-1} + (1-β₂)g_t²  |  w_t = w_{t-1}(1 - ηλ) - η · m̂_t / (√v̂_t + ε)',
      formulaLatex: String.raw`m_t = \beta_1 m_{t-1} + (1-\beta_1)g_t, \quad v_t = \beta_2 v_{t-1} + (1-\beta_2)g_t^2, \quad w_t = w_{t-1}(1 - \eta\lambda) - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \varepsilon}`,
      steps: [
        'Bước 1: Cập nhật trung bình trượt bậc 1 `m_t` (Momentum — quán tính hướng đi) và bậc 2 `v_t` (độ lớn bình phương gradient).',
        'Bước 2: Hiệu chỉnh thiên lệch ở các bước đầu: `m̂_t = m_t / (1 - β₁^t)`, `v̂_t = v_t / (1 - β₂^t)`.',
        'Bước 3: Trừ trực tiếp Weight Decay `ηλ·w` tách biệt khỏi phần chuẩn hóa thích nghi `m̂_t / (√v̂_t + ε)`.',
      ],
      workedExample: 'Tại bước t=1 với w=2.0, gradient g=0.5, η=0.1, λ=0.01, β₁=0.9, β₂=0.999:\n• m₁ = 0.05 => m̂₁ = 0.05 / 0.1 = 0.5; v₁ = 0.00025 => v̂₁ = 0.25 => √v̂₁ = 0.5.\n• Phần bước thích nghi = 0.1 * (0.5 / 0.5) = 0.1; phần decay = 0.1 * 0.01 * 2.0 = 0.002.\n• w_new = 2.0 - 0.002 - 0.1 = 1.898 (tự chuẩn hóa bước đi dù g lớn hay nhỏ!).',
      miniCode: `import numpy as np
w, m, v = 2.0, 0.0, 0.0
lr, wd, b1, b2, eps = 0.1, 0.01, 0.9, 0.999, 1e-8
for t in range(1, 6):
    g = 2.0 * w  # Đạo hàm của L(w) = w^2
    m = b1 * m + (1 - b1) * g
    v = b2 * v + (1 - b2) * (g ** 2)
    w = w * (1 - lr * wd) - lr * (m / (1 - b1**t)) / (np.sqrt(v / (1 - b2**t)) + eps)
print(f"w sau 5 bước AdamW: {w:.4f}")`,
      impact: 'Tự điều chỉnh Learning Rate riêng cho từng tham số, cực ít phải dò siêu tham số thủ công và hội tụ mượt trên Transformer/CNN.',
      benchmarkCompare: 'So với SGD thuần trên mạng Transformer/MLP sâu: AdamW hội tụ nhanh hơn **3x–5x** số epoch (đổi lại tốn gấp ~3x bộ nhớ trạng thái optimizer để lưu `m` và `v`).',
    },
    {
      name: 'BatchNorm vs LayerNorm & Gradient Clipping',
      formula: 'y = γ · (x - μ) / √(σ² + ε) + β   |   Nếu ||g||₂ > C => g := g · (C / ||g||₂)',
      formulaLatex: String.raw`y = \gamma \frac{x - \mu}{\sqrt{\sigma^2 + \varepsilon}} + \beta, \qquad \mathbf{g}_{\text{clip}} = \mathbf{g} \cdot \min\!\left(1,\, \frac{C}{\|\mathbf{g}\|_2}\right)`,
      steps: [
        'Bước 1: Tính trung bình `μ` và phương sai `σ²` (BatchNorm: theo chiều Batch; LayerNorm: theo chiều Feature từng mẫu).',
        'Bước 2: Chuẩn hóa về phân phối mean=0, std=1 rồi cho mạng tự học độ co giãn `γ` và dịch chuyển `β`.',
        'Bước 3: Trước `optimizer.step()`, kẹp chuẩn L2 toàn bộ vector gradient nếu vượt ngưỡng `C = 1.0`.',
      ],
      workedExample: '1 token có vector feature x = [10, 20, 30]:\n• LayerNorm: μ = 20, σ² = 66.67 (σ ≈ 8.165) => x_norm = [-1.225, 0.0, +1.225].\n• Nếu gradient bất ngờ bùng lên g = [30, 40] (||g||₂ = 50 > C=1.0) => Clipping scale lại thành g = [0.6, 0.8] (giữ nguyên hướng, chặn nổ trọng số!).',
      miniCode: `import numpy as np
x = np.array([10.0, 20.0, 30.0])
ln = (x - x.mean()) / np.sqrt(x.var() + 1e-5)

g = np.array([30.0, 40.0])
norm = np.linalg.norm(g)
g_clipped = g * (1.0 / norm) if norm > 1.0 else g
print("LayerNorm:", np.round(ln, 3), "| Clipped grad:", g_clipped)`,
      impact: 'Cho phép dùng Learning Rate cao hơn, ổn định luồng kích hoạt qua hàng chục tầng và loại bỏ lỗi loss spike / NaN.',
      benchmarkCompare: 'Mạng có Normalization + Warmup hội tụ nhanh hơn **2x–4x** so với mạng không chuẩn hóa; RMSNorm (biến thể bỏ bước tính `μ` dùng trong Llama/Qwen) nhanh hơn LayerNorm thêm **10%–15%**.',
    },
  ],

  9: [
    {
      name: 'Phép tích chập 2D (Convolution) & Công thức kích thước + Receptive Field',
      formula: 'Out = floor((In + 2P - K) / S) + 1   |   Params = (K · K · C_in + 1) · C_out',
      formulaLatex: String.raw`\text{Out} = \left\lfloor \frac{\text{In} + 2P - K}{S} \right\rfloor + 1, \qquad \text{Params} = (K \cdot K \cdot C_{\text{in}} + 1) \cdot C_{\text{out}}`,
      steps: [
        'Bước 1: Trượt bộ lọc `K x K` qua ảnh đầu vào với bước nhảy `S` (stride) và viền đệm `P` (padding).',
        'Bước 2: Tại mỗi vị trí, tính tích vô hướng giữa kernel và vùng ảnh tương ứng rồi cộng bias.',
        'Bước 3: Xếp nhiều tầng Conv 3x3 liên tiếp để tăng dần Receptive Field (2 tầng 3x3 có trường nhìn bằng 1 tầng 5x5).',
      ],
      workedExample: 'Ảnh đầu vào 224x224, K=3, P=1, S=2:\n• Out = floor((224 + 2*1 - 3)/2) + 1 = floor(223/2) + 1 = 112 (giảm đúng một nửa kích thước!).\n• So tham số để đạt Receptive Field 5x5 (C=64): 1 tầng 5x5 tốn 5*5*64*64 = 102.400 params; 2 tầng 3x3 chỉ tốn 2*(3*3*64*64) = 73.728 params (ít hơn 28% mà thêm 1 lần phi tuyến ReLU!).',
      miniCode: `def conv_stats(in_sz, k, s, p, c_in, c_out):
    out_sz = (in_sz + 2*p - k) // s + 1
    params = (k * k * c_in) * c_out  # bias=False trước BatchNorm
    return out_sz, params

print("1x Conv5x5:", conv_stats(224, 5, 1, 2, 64, 64))
print("2x Conv3x3 params:", 2 * conv_stats(224, 3, 1, 1, 64, 64)[1])`,
      impact: 'Giảm số tham số hàng nghìn lần so với mạng MLP phẳng (Fully Connected) trên ảnh độ phân giải cao và giữ được tính bất biến vị trí.',
      benchmarkCompare: 'Depthwise Separable Conv (trong MobileNet/EfficientNet) so với Standard Conv 3x3 giảm FLOPs và tăng tốc suy luận nhanh hơn **6x–9x** với độ chính xác gần như tương đương.',
    },
    {
      name: 'Residual Skip Connection (ResNet)',
      formula: 'y = F(x, W) + x   =>   ∂L/∂x = (∂L/∂y) · (∂F/∂x + 1)',
      formulaLatex: String.raw`\mathbf{y} = \mathcal{F}(\mathbf{x}, W) + \mathbf{x} \implies \frac{\partial \mathcal{L}}{\partial \mathbf{x}} = \frac{\partial \mathcal{L}}{\partial \mathbf{y}} \left( \frac{\partial \mathcal{F}}{\partial \mathbf{x}} + \mathbf{I} \right)`,
      steps: [
        'Bước 1: Nhánh chính `F(x)` đi qua 2 tầng Conv-BN-ReLU để học phần chênh lệch (residual).',
        'Bước 2: Nhánh tắt cộng thẳng `x` vào đầu ra `F(x)` (dùng Conv 1x1 nếu đổi số kênh).',
        'Bước 3: Khi Backprop, số hạng `+ 1` đảm bảo gradient truyền thẳng về tầng đầu không bị triệt tiêu.',
      ],
      workedExample: 'Giả sử mỗi tầng làm suy giảm gradient 0.5x qua 20 tầng:\n• Không có Skip: gradient còn 0.5²⁰ ≈ 0.00000095 (tắt ngấm hoàn toàn — Vanishing!).\n• Có Skip Connection: thành phần `+ 1` giữ nguyên dòng gradient chảy trực tiếp về tầng 1.',
      miniCode: `import numpy as np
x = np.array([1.0, 2.0, -0.5])
F_x = np.array([0.1, -0.2, 0.3])   # Phần dư nhỏ mạng cần học
y = np.maximum(0, F_x + x)         # ReLU(F(x) + x)
print("Residual output:", y)`,
      impact: 'Mở khóa khả năng huấn luyện mạng sâu 50–152+ tầng (ResNet) và trở thành khối xây dựng bắt buộc của cả Transformer/LLM.',
      benchmarkCompare: 'So với mạng VGG-19 thuần không có Skip: ResNet-50 sâu gấp 2.6 lần nhưng có số tham số **ít hơn 5.4 lần** (25.6M vs 138M) và độ chính xác ImageNet cao hơn đáng kể.',
    },
  ],

  11: [
    {
      name: 'IoU (Intersection over Union) & NMS (Non-Maximum Suppression)',
      formula: 'IoU(A, B) = Area(A ∩ B) / Area(A ∪ B) = Inter / (Area(A) + Area(B) - Inter)',
      formulaLatex: String.raw`\text{IoU}(A, B) = \frac{\text{Area}(A \cap B)}{\text{Area}(A \cup B)} = \frac{\text{Area}(A \cap B)}{\text{Area}(A) + \text{Area}(B) - \text{Area}(A \cap B)}`,
      steps: [
        'Bước 1: Lọc bỏ các box có confidence < `conf_thresh` (VD: 0.25).',
        'Bước 2: Sắp xếp các box còn lại giảm dần theo confidence; chọn box cao nhất `B_best` đưa vào kết quả.',
        'Bước 3: Tính IoU giữa `B_best` và mọi box còn lại cùng lớp; xóa các box có `IoU > iou_thresh` (VD: 0.5) rồi lặp lại.',
      ],
      workedExample: 'Box A = [0, 0, 10, 10] (diện tích 100), Box B = [5, 0, 15, 10] (diện tích 100):\n• Vùng giao: x ∈ [5, 10], y ∈ [0, 10] => Inter = 5 * 10 = 50.\n• Vùng hợp: Union = 100 + 100 - 50 = 150.\n• IoU = 50 / 150 = 0.333 (< 0.5 => NMS GIỮ CẢ 2 BOX vì coi là 2 vật thể khác nhau).',
      miniCode: `def iou_2d(a, b):
    inter = max(0, min(a[2], b[2]) - max(a[0], b[0])) * max(0, min(a[3], b[3]) - max(a[1], b[1]))
    union = (a[2]-a[0])*(a[3]-a[1]) + (b[2]-b[0])*(b[3]-b[1]) - inter
    return inter / (union + 1e-9)

print("IoU(A, B):", round(iou_2d([0,0,10,10], [5,0,15,10]), 3))`,
      impact: 'Loại bỏ hàng trăm khung dự đoán chồng chéo trên cùng 1 vật thể để trả về danh sách tọa độ sạch.',
      benchmarkCompare: 'Vectorized NMS (NumPy/Torchvision C++ CUDA `ops.nms`) nhanh hơn vòng lặp 2 chiều Python thuần từ **30x đến 200x** (chỉ tốn <0.3ms cho 1000 boxes); DETR/YOLOv10 bỏ hẳn NMS giảm thêm latency hậu xử lý.',
    },
    {
      name: 'So sánh 1-Stage (YOLO) vs 2-Stage (Faster R-CNN) vs End-to-End (RT-DETR)',
      formula: 'mAP@50:95 = (1/10) · Σ_{t ∈ {0.50..0.95}} mAP@t',
      formulaLatex: String.raw`\text{mAP}@50{:}95 = \frac{1}{10} \sum_{t \in \{0.50,\, 0.55,\, \dots,\, 0.95\}} \text{mAP}@t`,
      steps: [
        'Bước 1: 2-Stage (Faster R-CNN) đề xuất vùng quan tâm (RPN) rồi mới phân loại từng vùng -> chậm.',
        'Bước 2: 1-Stage (YOLO) dự đoán thẳng tọa độ & lớp trong 1 lượt Forward duy nhất trên lưới đa tỷ lệ -> siêu nhanh.',
        'Bước 3: Transformer DETR dùng Object Queries + thuật toán Hungary khớp 1-1 nên không cần NMS.',
      ],
      workedExample: 'Trên 1 GPU T4 xử lý luồng CCTV 30 FPS (ngân sách tối đa 33.3ms/frame):\n• Faster R-CNN (~55ms -> 18 FPS): bị giật lag.\n• YOLO11s (~4.5ms -> 220 FPS): dư sức xử lý đồng thời 6–7 luồng camera trên cùng 1 GPU!',
      miniCode: `latencies_ms = {"Faster-RCNN": 55.0, "RT-DETR-L": 14.0, "YOLO11s": 4.5}
for name, ms in latencies_ms.items():
    fps = 1000.0 / ms
    cams = int(fps // 30)
    print(f"{name:12s} | {ms:4.1f} ms | {fps:5.1f} FPS | Xử lý được ~{cams} camera 30FPS")`,
      impact: 'Chọn đúng họ kiến trúc giúp tối ưu gấp 5–10 lần chi phí phần cứng GPU/Edge trong dự án thị giác.',
      benchmarkCompare: 'YOLO11s chạy nhanh hơn Faster R-CNN khoảng **8x–12x** và nhanh hơn RT-DETR khoảng **2x–3x** ở cùng mức mAP tương đương trên GPU phổ thông.',
    },
  ],
};
