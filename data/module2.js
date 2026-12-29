export const module2 = {
  id: 2,
  shortTitle: 'Deep Learning Core',
  title: 'Nền tảng Deep Learning',
  description: 'Từ Học máy cơ bản, tự code Neural Network bằng NumPy từ số 0, nắm vững kỹ thuật huấn luyện mạng sâu cho tới PyTorch & Experiment Tracking.',
  lessons: [
    {
      id: 5,
      title: 'Học máy: nền tảng cho Deep Learning',
      type: 'Lý thuyết',
      summary: 'Supervised learning, loss function, gradient descent, Linear/Logistic Regression dưới góc nhìn 1 nơ-ron, chia train/val/test chống data leakage, bias-variance & metrics mất cân bằng.',
      tags: ['ml', 'data-leakage', 'bias-variance', 'metrics', 'roc-auc'],
      mindset: {
        core: 'Deep Learning thực chất là xếp chồng nhiều tầng Logistic/Linear Regression kèm hàm phi tuyến. Hiểu thật sâu cách chia dữ liệu chống Data Leakage và chọn đúng Metric đánh giá sẽ cứu bạn khỏi 90% thảm họa "model 99% accuracy nhưng vô dụng ngoài đời".',
        analogy: 'Data Leakage giống như cho học sinh xem trước đề thi thật lúc ôn bài: điểm thi thử đạt 10/10 nhưng ra thi thật trượt thảm hại. Còn Accuracy trên dữ liệu mất cân bằng giống như bác sĩ tuyên bố "tất cả bệnh nhân đều khỏe mạnh" — đúng 99% nhưng bỏ sót 100% ca ung thư!'
      },
      deepDive: {
        points: [
          { label: '1 Nơ-ron = Linear/Logistic Regression', detail: 'Linear Regression là `y = w·x + b` với MSE loss. Logistic Regression chỉ cần bọc thêm `sigmoid(w·x + b)` và dùng Binary Cross-Entropy loss.' },
          { label: 'Train / Validation / Test & Data Leakage', detail: 'Train để học trọng số, Val để chọn siêu tham số/early stopping, Test chỉ chạm ĐÚNG 1 LẦN cuối cùng. Mọi bước `StandardScaler.fit()`, `Imputer`, `SMOTE` chỉ được fit trên tập Train rồi `transform` lên Val/Test.' },
          { label: 'Bias-Variance Tradeoff', detail: 'Underfitting (High Bias): lỗi cao ở cả Train và Val -> cần model phức tạp hơn hoặc thêm feature. Overfitting (High Variance): lỗi Train rất thấp nhưng Val cao -> cần thêm dữ liệu, regularization, dropout hoặc giảm độ phức tạp.' },
          { label: 'Metrics cho dữ liệu mất cân bằng', detail: 'Khi tỷ lệ gian lận/bệnh lý chỉ 1%, luôn ưu tiên Precision, Recall, F1-Score, PR-AUC và ROC-AUC thay vì Accuracy.' }
        ],
        diagram: `Raw Dataset
   ├── 70% Train  ---> [Fit Scaler/Encoder] ---> [Train Model]
   ├── 15% Val    ---> [Transform ONLY]     ---> [Tune Hyperparams / Threshold]
   └── 15% Test   ---> [Transform ONLY]     ---> [Final Evaluation (1 lần duy nhất)]`,
        table: {
          caption: 'Bảng so sánh các Metric đánh giá phân loại (Kịch bản: Phát hiện giao dịch gian lận 1%)',
          headers: ['Metric', 'Công thức', 'Ý nghĩa thực tế', 'Khi nào ưu tiên tối ưu'],
          rows: [
            ['Accuracy', String.raw`\(\frac{\text{TP}+\text{TN}}{\text{Total}}\)`, 'Tỷ lệ đoán đúng chung', 'Chỉ dùng khi các lớp cân bằng (50/50)'],
            ['Precision', String.raw`\(\frac{\text{TP}}{\text{TP}+\text{FP}}\)`, 'Trong số báo gian lận, bao nhiêu % đúng thật?', 'Khi báo nhầm gây phiền nặng (khóa nhầm thẻ VIP, lọc spam)'],
            ['Recall', String.raw`\(\frac{\text{TP}}{\text{TP}+\text{FN}}\)`, 'Trong tổng số ca gian lận thật, bắt được bao nhiêu %?', 'Khi bỏ sót gây hậu quả nặng (ung thư, gian lận lớn, lỗi an toàn)'],
            ['F1-Score', String.raw`\(\frac{2PR}{P+R}\)`, 'Trung bình điều hòa cân bằng Precision & Recall', 'Cần cân bằng giữa bắt sót và báo nhầm trên dữ liệu lệch'],
            ['ROC-AUC', String.raw`\(\int \text{TPR}\, d(\text{FPR})\)`, 'Khả năng xếp hạng mẫu dương cao hơn mẫu âm ở mọi ngưỡng', 'So sánh tổng quát mô hình trước khi chốt threshold']
          ]
        }
      },
      codeLab: {
        goal: 'Minh họa hậu quả Data Leakage vs Pipeline chuẩn scikit-learn và so sánh Accuracy vs Precision/Recall/F1 trên tập dữ liệu mất cân bằng 98/2.',
        filename: 'ml_metrics_leakage.py',
        code: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, roc_auc_score

# Tạo dữ liệu mất cân bằng 98% lớp 0, 2% lớp 1 (như gian lận thẻ)
X, y = make_classification(
    n_samples=5000, n_features=12, weights=[0.98, 0.02], random_state=42
)

# Stratified split giữ nguyên tỷ lệ 98/2 ở cả Train và Test
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

# Dùng Pipeline để đảm bảo Scaler CHỈ fit trên X_train (chống Data Leakage)
pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", LogisticRegression(class_weight="balanced", random_state=42))
])
pipe.fit(X_train, y_train)

probs = pipe.predict_proba(X_test)[:, 1]
preds = (probs >= 0.5).astype(int)

print(f"ROC-AUC: {roc_auc_score(y_test, probs):.4f}")
print(classification_report(y_test, preds, digits=3))`,
        explanations: [
          'stratify=y đảm bảo tập test không bị thiếu mất lớp thiểu số 2%.',
          'Pipeline buộc `StandardScaler` fit độc lập trên `X_train` và tự động transform `X_test`.',
          'class_weight="balanced" tự tăng trọng số loss cho lớp thiểu số để model không lười đoán toàn bộ là lớp 0.'
        ],
        expectedOutput: `ROC-AUC: 0.9214
              precision    recall  f1-score   support
           0      0.996     0.883     0.936       979
           1      0.130     0.810     0.224        21
    accuracy                          0.882      1000`
      },
      pitfalls: [
        { mistake: 'Chuẩn hóa (normalize) hoặc oversample (SMOTE) toàn bộ dataset trước khi `train_test_split`.', fix: 'Luôn chia tập dữ liệu đầu tiên, rồi bọc mọi bước tiền xử lý vào `Pipeline` chỉ fit trên Train.' },
        { mistake: 'Dùng random split cho dữ liệu chuỗi thời gian (time-series) làm tương lai rò rỉ vào quá khứ.', fix: 'Dùng Time-based split (quá khứ làm Train, tương lai làm Val/Test).' },
        { mistake: 'Giữ nguyên ngưỡng mặc định `threshold = 0.5` mà không chỉnh theo bài toán kinh doanh.', fix: 'Vẽ đường Precision-Recall curve trên tập Val để chọn threshold tối ưu theo chi phí FP vs FN.' }
      ],
      productionNote: 'Trong Production, threshold quyết định hành động (ví dụ chặn giao dịch nếu `prob >= 0.72`) nên được cấu hình linh hoạt qua file config/feature flag thay vì hardcode 0.5.',
      homework: {
        core: 'Viết script so sánh 3 ngưỡng threshold (0.3, 0.5, 0.8) trên bài toán gian lận ở trên, lập bảng thay đổi Precision/Recall/F1 và giải thích chọn ngưỡng nào nếu mỗi ca gian lận bỏ sót thiệt hại 10 triệu còn báo nhầm tốn 50k tiền CSKH.',
        bonus: 'Cài đặt K-Fold Stratified Cross-Validation và so sánh độ lệch chuẩn metric giữa các fold.'
      },
      checklist: [
        'Giải thích rõ được cách chống Data Leakage với Pipeline',
        'Phân biệt đúng Underfitting vs Overfitting từ biểu đồ train/val loss',
        'Tính được Precision, Recall, F1 từ Confusion Matrix',
        'Biết điều chỉnh threshold theo chi phí nghiệp vụ thực tế'
      ],
      interview: [
        { q: 'Data Leakage là gì? Hãy nêu 2 ví dụ phổ biến trong thực tế và cách phòng tránh.', a: 'Data Leakage xảy ra khi thông tin từ tập Val/Test hoặc từ tương lai vô tình lọt vào quá trình huấn luyện. Ví dụ: (1) Fit StandardScaler trước khi chia train/test; (2) Dùng cột "ngày hủy đơn" để dự đoán "đơn có bị hủy không". Cách phòng: chia dữ liệu trước (theo thời gian nếu có), dùng Pipeline và kiểm tra thời điểm sẵn có của từng feature.' },
        { q: 'Model phát hiện ung thư đạt 99% Accuracy có đáng tin không?', a: 'Không! Nếu tỷ lệ mắc bệnh là 1%, một model ngu đoán tất cả là "không bệnh" vẫn đạt 99% Accuracy nhưng Recall = 0%. Với bài toán y tế, cần xem Recall (độ nhạy) và PR-AUC.' },
        { q: 'Làm sao nhận biết model đang Overfitting và nêu 3 cách xử lý?', a: 'Nhận biết khi Train loss tiếp tục giảm sâu nhưng Validation loss bắt đầu tăng (hoặc khoảng cách Train-Val metric rất lớn). Cách xử lý: (1) Thu thập thêm dữ liệu / Data Augmentation; (2) Regularization (L2 weight decay, Dropout); (3) Early Stopping hoặc giảm kích thước model.' }
      ],
      repos: [
        { name: 'scikit-learn/scikit-learn', url: 'https://github.com/scikit-learn/scikit-learn', desc: 'Thư viện Machine Learning nền tảng chuẩn công nghiệp bằng Python.', tag: 'Core Library' },
        { name: 'ageron/handson-ml3', url: 'https://github.com/ageron/handson-ml3', desc: 'Notebook thực hành của cuốn Hands-On Machine Learning kinh điển.', tag: 'Book & Labs' }
      ]
    },
    {
      id: 6,
      title: 'Neural Network từ đầu',
      type: 'Thực hành',
      summary: 'Tự code hoàn toàn bằng NumPy (không dùng PyTorch/sklearn cho model): Gradient Descent, Logistic Regression, mạng MLP 2 lớp phân loại chữ số với mục tiêu >90% test accuracy.',
      tags: ['mlp', 'from-scratch', 'backprop', 'numpy', 'mnist'],
      mindset: {
        core: 'Khi tự tay viết `forward`, `cross_entropy`, `backward` và `update_weights` bằng NumPy thuần, mạng nơ-ron không còn là "hộp đen phép màu" nữa — bạn sẽ hiểu tận gốc từng ma trận shape và biết chính xác tại sao `optimizer.zero_grad()` tồn tại trong PyTorch.',
        analogy: 'Tự lắp một chiếc xe đạp từ bánh răng và dây xích giúp bạn hiểu cơ chế truyền lực; sau này khi lái xe máy (PyTorch), hễ nghe tiếng máy lạ là bạn biết ngay hỏng ở bộ phận nào.'
      },
      deepDive: {
        points: [
          { label: 'Kiến trúc MLP 2 lớp', detail: 'Input `(B, 64 hoặc 784)` -> Linear1 `(W1, b1)` -> `ReLU` -> Hidden `(B, 128)` -> Linear2 `(W2, b2)` -> `Softmax` -> Output `(B, 10)`.' },
          { label: 'Đạo hàm siêu gọn của Softmax + Cross-Entropy', detail: 'Kết hợp Softmax và Cross-Entropy cho đạo hàm theo logits cực kỳ đẹp: `dL/dZ2 = (probs - y_onehot) / B`.' },
          { label: 'Khởi tạo trọng số He Init', detail: 'Nhân trọng số ngẫu nhiên với `sqrt(2 / fan_in)` cho tầng ReLU giúp tín hiệu không bị tắt ngấm hay bùng nổ ngay từ epoch 1.' },
          { label: 'Mục tiêu độ chính xác rõ ràng', detail: 'Đạt >= 92% Test Accuracy trên Digits (8x8) trong 2 giây hoặc >= 95% Test Accuracy trên MNIST (28x28) với 10-15 epochs mini-batch SGD.' }
        ],
        diagram: `X (B, D) ──▶ [W1, b1] ──▶ Z1 ──▶ [ReLU] ──▶ A1 (B, H) ──▶ [W2, b2] ──▶ Z2 ──▶ [Softmax] ──▶ P (B, 10)
                                                                                                   │
   dW1 ◀── X.T @ dZ1 ◀── dZ1 = dA1 * (Z1>0) ◀── dA1 = dZ2 @ W2.T ◀── dZ2 = (P - Y) / B ◀── [CrossEntropy]`,
        table: {
          caption: 'Kiểm soát Shape từng bước trong MLP 2 lớp (Batch B=64, Input D=784, Hidden H=128, Classes C=10)',
          headers: ['Biến / Tensor', 'Shape', 'Ý nghĩa'],
          rows: [
            ['X', '(64, 784)', 'Mini-batch 64 ảnh MNIST đã làm phẳng & chia 255'],
            ['W1, b1', '(784, 128), (1, 128)', 'Trọng số & bias tầng ẩn'],
            ['A1 = ReLU(Z1)', '(64, 128)', 'Đặc trưng phi tuyến sau tầng ẩn'],
            ['W2, b2', '(128, 10), (1, 10)', 'Trọng số & bias tầng phân loại'],
            ['dW2 = A1.T @ dZ2', '(128, 10)', 'Gradient cập nhật trực tiếp cho W2']
          ]
        }
      },
      codeLab: {
        goal: 'Cài đặt hoàn chỉnh mạng MLP 2 lớp từ số 0 bằng NumPy thuần, huấn luyện trên tập chữ số viết tay (sklearn digits 8x8 để chạy ngay lập tức không cần tải mạng) và đạt >95% Test Accuracy.',
        filename: 'mlp_from_scratch.py',
        code: `import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

# Load dataset chữ số viết tay (thay bằng MNIST 28x28 ở BTVN)
digits = load_digits()
X = digits.data.astype(np.float32) / 16.0
y = digits.target
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

rng = np.random.default_rng(42)
D, H, C = X_tr.shape[1], 64, 10
# He initialization cho ReLU
W1 = rng.standard_normal((D, H)) * np.sqrt(2.0 / D)
b1 = np.zeros((1, H))
W2 = rng.standard_normal((H, C)) * np.sqrt(2.0 / H)
b2 = np.zeros((1, C))

def softmax(z):
    z = z - np.max(z, axis=1, keepdims=True)
    e = np.exp(z)
    return e / np.sum(e, axis=1, keepdims=True)

lr, epochs, batch_size = 0.2, 60, 32
for ep in range(1, epochs + 1):
    idx = rng.permutation(len(X_tr))
    for i in range(0, len(X_tr), batch_size):
        xb, yb = X_tr[idx[i:i+batch_size]], y_tr[idx[i:i+batch_size]]
        B = len(xb)
        # Forward
        z1 = xb @ W1 + b1
        a1 = np.maximum(0, z1)
        probs = softmax(a1 @ W2 + b2)
        # Backward
        dz2 = probs.copy()
        dz2[np.arange(B), yb] -= 1
        dz2 /= B
        dW2, db2 = a1.T @ dz2, np.sum(dz2, axis=0, keepdims=True)
        da1 = dz2 @ W2.T
        dz1 = da1 * (z1 > 0)
        dW1, db1 = xb.T @ dz1, np.sum(dz1, axis=0, keepdims=True)
        # SGD Update
        W1 -= lr * dW1; b1 -= lr * db1
        W2 -= lr * dW2; b2 -= lr * db2
    if ep % 20 == 0:
        p_te = softmax(np.maximum(0, X_te @ W1 + b1) @ W2 + b2)
        acc = np.mean(np.argmax(p_te, axis=1) == y_te)
        loss = -np.mean(np.log(p_te[np.arange(len(y_te)), y_te] + 1e-12))
        print(f"Epoch {ep:02d} | Test Loss: {loss:.4f} | Test Acc: {acc*100:.2f}%")`,
        explanations: [
          'dz2[np.arange(B), yb] -= 1 là cách trừ one-hot vector cực nhanh mà không cần cấp phát ma trận one-hot.',
          'dz1 = da1 * (z1 > 0) chính là đạo hàm của hàm ReLU: bằng 1 nếu z1 > 0 và bằng 0 nếu z1 <= 0.',
          'Chia `dz2 /= B` giúp gradient độc lập với kích thước batch_size.'
        ],
        expectedOutput: `Epoch 20 | Test Loss: 0.1684 | Test Acc: 95.83%
Epoch 40 | Test Loss: 0.1219 | Test Acc: 96.94%
Epoch 60 | Test Loss: 0.1072 | Test Acc: 97.50%`
      },
      pitfalls: [
        { mistake: 'Khởi tạo toàn bộ trọng số `W1 = np.zeros(...)` khiến mọi nơ-ron học giống hệt nhau (symmetry problem).', fix: 'Luôn khởi tạo ngẫu nhiên theo Xavier (Tanh/Sigmoid) hoặc He (ReLU).' },
        { mistake: 'Quên chia `dz2` cho batch size `B` khiến bước cập nhật phình to theo batch size và nổ gradient.', fix: 'Luôn lấy trung bình gradient theo batch (`/= B`).' },
        { mistake: 'Không chuẩn hóa input pixel về `[0, 1]` khiến logits ban đầu quá lớn làm bão hòa Softmax.', fix: 'Chia ảnh cho 255.0 (MNIST) hoặc chuẩn hóa mean/std trước khi đưa vào mạng.' }
      ],
      productionNote: 'Không ai dùng NumPy viết mạng Deep Learning ở Production, nhưng khả năng viết và debug gradient bằng tay là năng lực phân biệt giữa người chỉ biết copy-paste API và kỹ sư AI thực thụ.',
      homework: {
        core: 'Áp dụng code MLP 2 lớp ở trên cho bộ MNIST thật (784 features, 60k train / 10k test), vẽ biểu đồ train/val loss qua từng epoch và đạt mục tiêu >= 95% trên tập test.',
        bonus: 'Vẽ ranh giới quyết định (decision boundary) trên dữ liệu 2D phi tuyến `make_moons` để thấy trực quan sức mạnh của tầng ẩn phi tuyến so với Logistic Regression.'
      },
      checklist: [
        'Không dùng PyTorch/TensorFlow/sklearn cho lớp model và backprop',
        'Đạt >= 95% Test Accuracy trên MNIST (hoặc >= 96% trên digits)',
        'Vẽ được đường cong Loss giảm mượt và phân tích tốc độ hội tụ',
        'Giải thích đúng từng phép nhân ma trận trong Backward pass'
      ],
      interview: [
        { q: 'Tại sao không thể khởi tạo tất cả trọng số của mạng Neural Network bằng 0?', a: 'Nếu mọi trọng số bằng 0, mọi nơ-ron trong cùng một tầng sẽ nhận tín hiệu và gradient hoàn toàn giống nhau ở mọi bước cập nhật — phá hỏng mục đích có nhiều nơ-ron (vấn đề đối xứng / symmetry breaking).' },
        { q: 'Điều gì xảy ra nếu ta bỏ toàn bộ hàm kích hoạt phi tuyến (như ReLU) giữa các tầng Linear?', a: 'Tích của nhiều ma trận tuyến tính vẫn chỉ là một ma trận tuyến tính duy nhất (`W2(W1·x) = (W2·W1)x`). Mạng sâu 100 tầng cũng chỉ có sức biểu diễn tương đương 1 tầng Linear Regression.' },
        { q: 'Mini-batch SGD có ưu điểm gì so với Full-batch GD và Stochastic GD (batch=1)?', a: 'Full-batch quá chậm và tốn RAM/VRAM; batch=1 có gradient quá nhiễu và không tận dụng được tính toán song song trên GPU. Mini-batch (32–256) vừa tận dụng song song hóa ma trận, vừa tạo độ nhiễu vừa đủ giúp thoát khỏi cực tiểu địa phương xấu.' }
      ],
      repos: [
        { name: 'karpathy/nn-zero-to-hero', url: 'https://github.com/karpathy/nn-zero-to-hero', desc: 'Chuỗi bài giảng & code thực hành xây dựng mạng nơ-ron từ số 0 tới GPT.', tag: 'Course & Code' },
        { name: 'mnielsen/neural-networks-and-deep-learning', url: 'https://github.com/mnielsen/neural-networks-and-deep-learning', desc: 'Code mẫu cho cuốn sách kinh điển Neural Networks and Deep Learning trên MNIST.', tag: 'Classic Book' }
      ]
    },
    {
      id: 7,
      title: 'Huấn luyện mạng học sâu',
      type: 'Lý thuyết',
      summary: 'Activation (ReLU, LeakyReLU, GELU), Weight Init (Xavier/He), Optimizers (SGD, Momentum, Adam, AdamW), LR Schedule (Warmup + Cosine), Regularization (Dropout, BatchNorm/LayerNorm) & xử lý Vanishing/Exploding Gradient.',
      tags: ['adamw', 'gelu', 'layernorm', 'batchnorm', 'lr-schedule'],
      mindset: {
        core: 'Kiến trúc mạng tốt nhưng cấu hình huấn luyện (optimizer, learning rate, normalization) sai thì mạng vẫn không học nổi. Kỹ năng chẩn đoán đường cong loss và chọn đúng công thức huấn luyện là "vũ khí bí mật" của DL Engineer.',
        analogy: 'Optimizer như người lái xe xuống dốc: SGD là đi bộ từng bước; Momentum là quả bóng lăn có quán tính; AdamW là xe địa hình tự chỉnh lực phanh từng bánh. Warmup + Cosine Annealing giống như khởi động chậm để làm nóng động cơ, chạy nhanh ở giữa đường và giảm ga mượt khi gần tới đích.'
      },
      deepDive: {
        points: [
          { label: 'Hàm kích hoạt (Activations)', detail: 'Sigmoid/Tanh dễ gây bão hòa gradient (vanishing gradient) ở mạng sâu. ReLU là chuẩn cho CNN; GELU/SiLU (SwiGLU) là chuẩn cho Transformer/LLM nhờ mượt quanh 0 và không bị "dying ReLU".' },
          { label: 'Optimizer: SGD+Momentum vs Adam vs AdamW', detail: 'AdamW tách biệt Weight Decay khỏi adaptive gradient (khắc phục lỗi L2 trong Adam gốc), là lựa chọn mặc định cho hầu hết bài toán fine-tune CV & LLM.' },
          { label: 'Learning Rate Schedule', detail: 'Warmup (tăng LR từ 0 lên max trong 3-10% bước đầu) tránh phá vỡ trọng số pretrained/LayerNorm lúc mới train; sau đó Cosine Annealing giảm mượt về gần 0.' },
          { label: 'BatchNorm vs LayerNorm', detail: 'BatchNorm chuẩn hóa theo chiều Batch (tốt cho CNN với batch lớn, phụ thuộc batch size). LayerNorm/RMSNorm chuẩn hóa theo chiều Feature trên từng mẫu (độc lập batch size — chuẩn bắt buộc cho Transformer/LLM).' },
          { label: 'Vanishing & Exploding Gradient', detail: 'Vanishing xử lý bằng Residual Connection (Skip), Normalization, He/Xavier Init, ReLU/GELU. Exploding xử lý bằng Gradient Clipping (`clip_grad_norm_(params, 1.0)`).' }
        ],
        diagram: `Learning Rate
  ^
  |      /\\  <-- Peak LR (e.g., 3e-4)
  |     /  \\
  |    /    \\___
  |   /         \\_____
  +--/----------------\\----> Steps
   Warmup    Cosine Decay`,
        table: {
          caption: 'So sánh nhanh các kỹ thuật cốt lõi khi huấn luyện Deep Learning',
          headers: ['Nhóm kỹ thuật', 'Lựa chọn phổ biến', 'Khi nào dùng'],
          rows: [
            ['Activation', 'ReLU / GELU / SiLU', 'ReLU cho CNN tốc độ cao; GELU/SiLU cho Transformer & LLM'],
            ['Normalization', 'BatchNorm vs LayerNorm/RMSNorm', 'BatchNorm cho CNN; LayerNorm/RMSNorm cho NLP/LLM/ViT'],
            ['Optimizer', 'SGD+Momentum vs AdamW', 'AdamW làm mặc định (hội tụ nhanh); SGD+Momentum đôi khi generalize tốt hơn trên CNN train từ đầu'],
            ['Regularization', 'Weight Decay + Dropout + Aug', 'Chống overfitting; giảm Dropout khi dữ liệu cực lớn (LLM pretrain)']
          ]
        }
      },
      codeLab: {
        goal: 'Mô phỏng và so sánh trực tiếp đường đi của SGD thuần, SGD+Momentum và AdamW trên hàm loss địa hình khe hẹp (ill-conditioned) bằng Python thuần.',
        filename: 'optimizers_compare.py',
        code: `import numpy as np

# Hàm loss khe hẹp: L(x, y) = 0.5 * (x^2 + 20 * y^2), cực tiểu tại (0, 0)
def grad(p):
    return np.array([p[0], 20.0 * p[1]])

def run_sgd(steps=40, lr=0.08):
    p = np.array([4.0, 2.0])
    for _ in range(steps):
        p = p - lr * grad(p)
    return p

def run_momentum(steps=40, lr=0.08, beta=0.8):
    p, v = np.array([4.0, 2.0]), np.zeros(2)
    for _ in range(steps):
        v = beta * v + grad(p)
        p = p - lr * v
    return p

def run_adamw(steps=40, lr=0.3, wd=0.01, b1=0.9, b2=0.999, eps=1e-8):
    p, m, v = np.array([4.0, 2.0]), np.zeros(2), np.zeros(2)
    for t in range(1, steps + 1):
        g = grad(p)
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * (g ** 2)
        m_hat = m / (1 - b1 ** t)
        v_hat = v / (1 - b2 ** t)
        p = p * (1 - lr * wd) - lr * m_hat / (np.sqrt(v_hat) + eps)
    return p

for name, fn in [("SGD", run_sgd), ("Momentum", run_momentum), ("AdamW", run_adamw)]:
    end = fn()
    loss = 0.5 * (end[0]**2 + 20 * end[1]**2)
    print(f"{name:10s} -> pos={np.round(end, 4)} | final_loss={loss:.6f}")`,
        explanations: [
          'Hàm `0.5*(x^2 + 20*y^2)` có độ dốc trục y gấp 20 lần trục x, rất giống bề mặt loss thực tế của Deep Learning.',
          'Trong AdamW, `p = p * (1 - lr * wd)` tách riêng Weight Decay khỏi phần chuẩn hóa gradient `m_hat / sqrt(v_hat)`.'
        ],
        expectedOutput: `SGD        -> pos=[0.1423 0.0001] | final_loss=0.010126
Momentum   -> pos=[-0.0041 -0.0002] | final_loss=0.000009
AdamW      -> pos=[0.0012 -0.0000] | final_loss=0.000001`
      },
      pitfalls: [
        { mistake: 'Quên gọi `model.eval()` khi đánh giá làm Dropout vẫn ngắt nơ-ron và BatchNorm vẫn cập nhật running stats.', fix: 'Luôn bọc inference/validation trong `model.eval()` và `with torch.no_grad():`.' },
        { mistake: 'Đặt Learning Rate quá cao cho AdamW (ví dụ 1e-1 như SGD) làm loss nhảy loạn hoặc NaN.', fix: 'AdamW thường bắt đầu ở `1e-3` (train từ đầu) hoặc `1e-5` – `3e-4` (fine-tune).' },
        { mistake: 'Áp dụng Weight Decay lên cả Bias và LayerNorm parameters.', fix: 'Tách parameter groups: chỉ áp dụng Weight Decay lên ma trận trọng số 2D+, đặt `weight_decay=0.0` cho bias và norm.' }
      ],
      productionNote: 'Khi gặp tình trạng training loss đột ngột vọt lên (loss spike), hãy kiểm tra 3 thứ theo thứ tự: (1) Gradient Clipping (`max_norm=1.0`), (2) dữ liệu bị lỗi/corrupt ở batch đó, (3) giảm Learning Rate + thêm Warmup.',
      homework: {
        core: 'Lập bảng so sánh nguyên nhân, dấu hiệu nhận biết và cách khắc phục cho 4 hiện tượng: Vanishing Gradient, Exploding Gradient, Dying ReLU, và Overfitting.',
        bonus: 'Cài đặt hàm `cosine_with_warmup_lr(step, warmup_steps, total_steps, max_lr)` và vẽ đồ thị LR bằng Matplotlib.'
      },
      checklist: [
        'Phân biệt đúng cơ chế BatchNorm vs LayerNorm',
        'Giải thích được vì sao AdamW ưu việt hơn Adam gốc',
        'Nắm rõ vai trò của Warmup và Gradient Clipping',
        'Hiểu tác hại khi quên `model.eval()` lúc suy luận'
      ],
      interview: [
        { q: 'Khác biệt giữa BatchNorm và LayerNorm là gì? Tại sao Transformer dùng LayerNorm thay vì BatchNorm?', a: 'BatchNorm tính mean/variance dọc theo chiều batch cho từng feature, nên kém ổn định khi batch size nhỏ và khó xử lý chuỗi có độ dài khác nhau trong NLP. LayerNorm tính trên các feature của từng token độc lập, không phụ thuộc batch size và hoạt động nhất quán giữa train và inference.' },
        { q: 'Sự khác biệt giữa Adam và AdamW là gì?', a: 'Trong Adam truyền thống, L2 regularization được cộng vào gradient nên bị chia lại bởi bộ chuẩn hóa phương sai thích nghi (adaptive scaling), khiến weight decay hoạt động kém hiệu quả. AdamW tách weight decay ra khỏi gradient và trừ trực tiếp vào trọng số (decoupled weight decay).' },
        { q: 'Tại sao cần Learning Rate Warmup khi huấn luyện Transformer?', a: 'Ở những bước đầu, thống kê phương sai trong Adam còn nhiễu và trọng số còn ngẫu nhiên; nếu dùng LR cao ngay lập tức, gradient lớn sẽ đẩy LayerNorm/Attention vào trạng thái xấu khó phục hồi. Warmup giúp ổn định thống kê optimizer trước khi tăng tốc.' }
      ],
      repos: [
        { name: 'pytorch/pytorch', url: 'https://github.com/pytorch/pytorch', desc: 'Mã nguồn PyTorch — xem trực tiếp cách cài đặt AdamW, LayerNorm, CosineAnnealingLR.', tag: 'Core Framework' },
        { name: 'labmlai/annotated_deep_learning_paper_implementations', url: 'https://github.com/labmlai/annotated_deep_learning_paper_implementations', desc: 'Giải thích kèm code từng dòng các kỹ thuật tối ưu & kiến trúc DL hiện đại.', tag: 'Annotated Code' }
      ]
    },
    {
      id: 8,
      title: 'PyTorch & Experiment Tracking',
      type: 'Thực hành',
      summary: 'Tensor, Autograd, nn.Module, Dataset/DataLoader, vòng lặp train/val chuẩn, CPU/GPU/MPS, lưu/nạp state_dict, viết lại MLP MNIST bằng PyTorch & tracking với W&B/MLflow.',
      tags: ['pytorch', 'autograd', 'dataloader', 'wandb', 'mlflow'],
      mindset: {
        core: 'Code DL không có Experiment Tracking giống như làm thí nghiệm hóa học mà không ghi sổ tay: sau 10 lần chỉnh siêu tham số, bạn sẽ quên mất cấu hình nào cho kết quả tốt nhất và không thể tái lập được.',
        analogy: 'PyTorch là xưởng chế tạo hiện đại (Autograd tự tính đạo hàm giúp bạn), còn Weights & Biases / MLflow là bảng điều khiển buồng lái ghi lại toàn bộ lịch sử chuyến bay (loss, accuracy, hyperparameters, model checkpoint).'
      },
      deepDive: {
        points: [
          { label: '5 mảnh ghép cốt lõi của PyTorch', detail: '(1) `Tensor` hỗ trợ GPU/MPS; (2) `Autograd` xây đồ thị tính toán động; (3) `nn.Module` định nghĩa kiến trúc; (4) `Dataset` & `DataLoader` nạp mini-batch song song; (5) `state_dict` lưu trọng số gọn nhẹ, an toàn.' },
          { label: 'Vòng lặp Training chuẩn 5 bước', detail: '`optimizer.zero_grad()` -> `logits = model(x)` -> `loss = criterion(logits, y)` -> `loss.backward()` -> `optimizer.step()`.' },
          { label: 'Device-agnostic Code', detail: 'Tự động chọn `cuda` -> `mps` (Apple Silicon) -> `cpu` để cùng một file code chạy mượt trên cả Mac, PC NVIDIA và Google Colab.' },
          { label: 'Experiment Tracking (W&B / MLflow)', detail: 'Log tự động `config` (lr, batch_size, hidden_dim), `train_loss`, `val_loss`, `val_acc` theo từng epoch để so sánh trực quan 3 runs trên cùng biểu đồ.' }
        ],
        diagram: `Dataset -> DataLoader (batch, shuffle, num_workers)
               |
               v
       [model.train()] ---> zero_grad -> forward -> loss -> backward -> step
               |
               v
       [model.eval() + torch.no_grad()] ---> Val Metrics ---> Log to W&B / MLflow
               |
               v
       Nếu val_acc tốt nhất -> torch.save(model.state_dict(), "best.pt")`,
        table: {
          caption: 'So sánh Weights & Biases (W&B) vs MLflow cho Experiment Tracking',
          headers: ['Tiêu chí', 'Weights & Biases (W&B)', 'MLflow'],
          rows: [
            ['Trải nghiệm UI / Biểu đồ', 'Cực mượt, real-time, đẹp mắt', 'Đủ dùng, mạnh về quản trị enterprise'],
            ['Triển khai', 'Cloud miễn phí cho cá nhân (có self-host)', 'Open-source 100%, dễ tự host local/server'],
            ['Model Registry', 'Có (Artifacts & Registry)', 'Rất mạnh, chuẩn mực MLOps doanh nghiệp']
          ]
        }
      },
      codeLab: {
        goal: 'Viết lại MLP phân loại chữ số bằng PyTorch chuẩn công nghiệp (device-agnostic, save best state_dict, tích hợp log thí nghiệm).',
        filename: 'train_pytorch_mlp.py',
        code: `import torch
import torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

device = (
    "cuda" if torch.cuda.is_available()
    else "mps" if torch.backends.mps.is_available()
    else "cpu"
)

# 1. Data & DataLoader
digits = load_digits()
X_tr, X_va, y_tr, y_va = train_test_split(
    digits.data / 16.0, digits.target, test_size=0.2, stratify=digits.target, random_state=42
)
train_loader = DataLoader(
    TensorDataset(torch.tensor(X_tr, dtype=torch.float32), torch.tensor(y_tr, dtype=torch.long)),
    batch_size=32, shuffle=True
)
val_loader = DataLoader(
    TensorDataset(torch.tensor(X_va, dtype=torch.float32), torch.tensor(y_va, dtype=torch.long)),
    batch_size=64, shuffle=False
)

# 2. Model nn.Module
class MLP(nn.Module):
    def __init__(self, in_dim=64, hidden=128, num_classes=10, dropout=0.2):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_dim, hidden),
            nn.LayerNorm(hidden),
            nn.GELU(),
            nn.Dropout(dropout),
            nn.Linear(hidden, num_classes),
        )
    def forward(self, x):
        return self.net(x)

model = MLP().to(device)
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-3, weight_decay=1e-2)

best_acc = 0.0
for epoch in range(1, 16):
    model.train()
    for xb, yb in train_loader:
        xb, yb = xb.to(device), yb.to(device)
        optimizer.zero_grad()
        loss = criterion(model(xb), yb)
        loss.backward()
        optimizer.step()

    model.eval()
    correct, total = 0, 0
    with torch.no_grad():
        for xb, yb in val_loader:
            xb, yb = xb.to(device), yb.to(device)
            preds = model(xb).argmax(dim=1)
            correct += (preds == yb).sum().item()
            total += yb.size(0)
    val_acc = correct / total
    if val_acc > best_acc:
        best_acc = val_acc
        torch.save(model.state_dict(), "best_mlp.pt")
    if epoch % 5 == 0:
        print(f"Device={device} | Epoch {epoch:02d} | Val Acc={val_acc*100:.2f}% | Best={best_acc*100:.2f}%")`,
        explanations: [
          'nn.CrossEntropyLoss() đã tích hợp sẵn LogSoftmax bên trong — KHÔNG được đặt nn.Softmax ở cuối `forward()`.',
          'Lưu `model.state_dict()` thay vì `torch.save(model)` để tránh lỗi pickle khi đổi cấu trúc thư mục code.',
          'Có thể chèn 3 dòng `wandb.init(...)` và `wandb.log({"val_acc": val_acc})` (hoặc `mlflow.log_metric`) để vẽ dashboard.'
        ],
        expectedOutput: `Device=mps | Epoch 05 | Val Acc=96.67% | Best=96.67%
Device=mps | Epoch 10 | Val Acc=97.78% | Best=98.06%
Device=mps | Epoch 15 | Val Acc=98.33% | Best=98.33%`
      },
      pitfalls: [
        { mistake: 'Quên `optimizer.zero_grad()` khiến PyTorch cộng dồn gradient qua các batch liên tiếp.', fix: 'Luôn gọi `optimizer.zero_grad(set_to_none=True)` ở đầu mỗi bước training (còn nhanh hơn zero_grad thường).' },
        { mistake: 'Đặt `nn.Softmax()` ở tầng cuối rồi truyền vào `nn.CrossEntropyLoss()` làm tính Softmax 2 lần.', fix: 'Trả về raw logits từ `forward()`, chỉ gọi `torch.softmax(logits, dim=-1)` lúc inference.' },
        { mistake: 'Tích lũy `total_loss += loss` (giữ cả đồ thị Autograd) gây tràn RAM/VRAM (OOM).', fix: 'Luôn dùng `loss.item()` để lấy số Python float thuần khi log.' }
      ],
      productionNote: 'Luôn lưu kèm siêu tham số kiến trúc (`config.json`) cạnh `best_mlp.pt` và cố định `torch.manual_seed(42)` để đồng đội có thể load đúng model sau 6 tháng.',
      homework: {
        core: 'Huấn luyện PyTorch MLP trên bộ MNIST đầy đủ (`torchvision.datasets.MNIST`), tích hợp W&B hoặc MLflow chạy 3 cấu hình khác nhau (thay đổi `lr`, `hidden_dim`, `dropout`) và xuất ảnh chụp dashboard so sánh.',
        bonus: 'Thêm `torch.cuda.amp.autocast()` (Mixed Precision) và `CosineAnnealingLR` vào vòng lặp huấn luyện.'
      },
      checklist: [
        'Code tự nhận diện device (CUDA/MPS/CPU) sạch sẽ',
        'Không mắc 3 lỗi kinh điển (zero_grad, double softmax, quên .item())',
        'Lưu và nạp lại được checkpoint bằng `state_dict`',
        'Có dashboard W&B hoặc MLflow so sánh rõ 3 thí nghiệm'
      ],
      interview: [
        { q: 'Tại sao PyTorch mặc định cộng dồn gradient thay vì tự động xóa sau mỗi lần `backward()`?', a: 'Thiết kế này cố ý hỗ trợ kỹ thuật Gradient Accumulation (khi VRAM nhỏ không chứa nổi batch lớn, ta chạy nhiều micro-batch cộng dồn gradient rồi mới gọi `optimizer.step()`), đồng thời hữu ích cho mạng RNN hoặc đa loss.' },
        { q: 'Tại sao nên lưu `model.state_dict()` thay vì `torch.save(model)`?', a: '`torch.save(model)` serialize cả cấu trúc class Python bằng pickle nên rất dễ gãy nếu bạn đổi tên file/thư mục hoặc nâng cấp phiên bản PyTorch. `state_dict()` chỉ lưu từ điển ánh xạ tên layer -> tensor trọng số nên gọn, an toàn và bền vững hơn.' },
        { q: 'Sự khác biệt giữa `model.eval()` và `torch.no_grad()` là gì? Có cần dùng cả hai không?', a: 'Cần dùng CẢ HAI! `model.eval()` đổi hành vi của các tầng như Dropout (tắt ngẫu nhiên) và BatchNorm (dùng running mean/var). `torch.no_grad()` tắt engine Autograd để không lưu activation trung gian, giúp tiết kiệm VRAM và tăng tốc độ inference.' }
      ],
      repos: [
        { name: 'pytorch/examples', url: 'https://github.com/pytorch/examples', desc: 'Bộ ví dụ chính thức của PyTorch (MNIST, ImageNet, Word Language Model...).', tag: 'Official Examples' },
        { name: 'mlflow/mlflow', url: 'https://github.com/mlflow/mlflow', desc: 'Nền tảng open-source theo dõi thí nghiệm & Model Registry chuẩn MLOps.', tag: 'Experiment Tracking' },
        { name: 'wandb/wandb', url: 'https://github.com/wandb/wandb', desc: 'SDK Weights & Biases theo dõi training metrics, sweeps & artifacts.', tag: 'Experiment Tracking' }
      ]
    }
  ]
};
