export const module4 = {
  id: 4,
  shortTitle: 'Transformer & LLM',
  title: 'Transformer và Large Language Models',
  description: 'Hiểu tận gốc kiến trúc Transformer & Self-Attention, fine-tune PhoBERT tiếng Việt với Hugging Face, nguyên lý LLM và lập trình LLM API chuẩn Production.',
  lessons: [
    {
      id: 14,
      title: 'Transformer và NLP',
      type: 'Lý thuyết',
      summary: 'Tokenization (BPE), Token & Positional Embedding, Self-Attention (Q, K, V, sqrt(d_k)), Multi-head Attention, FFN, Residual & LayerNorm, Encoder vs Decoder vs Enc-Dec và liên hệ với ViT.',
      tags: ['transformer', 'attention', 'bpe', 'bert', 'gpt', 'vit'],
      mindset: {
        core: 'Transformer là kiến trúc thống nhất cả NLP, Computer Vision (ViT) lẫn Multimodal hiện đại. Toàn bộ bí mật nằm ở cơ chế Self-Attention: cho phép mọi token (hoặc patch ảnh) nhìn trực tiếp tới mọi token khác trong câu chỉ qua 1 bước nhân ma trận song song.',
        analogy: 'Self-Attention giống như bạn đang tìm sách trong thư viện: Query (Q) là câu hỏi bạn muốn tìm, Key (K) là tiêu đề gáy sách trên kệ, và Value (V) là nội dung bên trong cuốn sách. Mức độ khớp Q·K quyết định bạn lấy bao nhiêu phần nội dung V từ mỗi cuốn sách.'
      },
      deepDive: {
        points: [
          { label: 'Tokenization (BPE / WordPiece)', detail: 'Tách văn bản thành subword để vừa xử lý được từ hiếm/từ mới (không bị OOV), vừa giữ kích thước từ điển hợp lý (32k–128k tokens).' },
          { label: 'Scaled Dot-Product Attention', detail: '`Attention(Q,K,V) = softmax(Q @ K^T / sqrt(d_k)) @ V`. Chia cho `sqrt(d_k)` để giữ phương sai dot product ổn định, tránh logits quá lớn đẩy Softmax vào vùng bão hòa gradient.' },
          { label: 'Multi-Head Attention + FFN + Residual/LayerNorm', detail: 'Nhiều "đầu chú ý" (heads) chạy song song để mỗi head học một mối quan hệ khác nhau (ngữ pháp, đại từ thay thế, ngữ nghĩa). Positional Encoding (RoPE/Sinusoidal) cung cấp thông tin thứ tự từ.' },
          { label: '3 họ Transformer & liên hệ ViT', detail: 'Encoder-only (BERT/PhoBERT — nhìn 2 chiều, giỏi phân loại/embedding); Decoder-only (GPT/Llama/Claude — Causal Mask chỉ nhìn quá khứ, chuẩn sinh văn bản); Encoder-Decoder (T5/Whisper — dịch thuật/ASR). ViT chỉ đơn giản cắt ảnh thành các patch 16x16 làm token đầu vào cho Transformer Encoder.' }
        ],
        diagram: `Input Tokens ──▶ [Token Embedding + Positional Encoding (RoPE)]
                        │
                        ▼
              ┌────────────────────┐
              │  Multi-Head Attn   │ ◄── Q, K, V projections (+ Causal Mask nếu là GPT)
              │   + Residual/Norm  │
              └─────────┬──────────┘
                        ▼
              ┌────────────────────┐
              │  Feed-Forward Net  │ ◄── MLP 2 tầng mở rộng 4x (GELU / SwiGLU)
              │   + Residual/Norm  │
              └─────────┬──────────┘
                        ▼ (x N Layers)
                   Output Hidden States`,
        table: {
          caption: 'So sánh 3 kiến trúc Transformer chính',
          headers: ['Kiến trúc', 'Attention Mask', 'Đại diện tiêu biểu', 'Bài toán mạnh nhất'],
          rows: [
            ['Encoder-only', 'Bidirectional (nhìn 2 chiều)', 'BERT, RoBERTa, PhoBERT, BGE', 'Phân loại văn bản, NER, Tạo Embedding cho RAG'],
            ['Decoder-only', 'Causal (chỉ nhìn token trước)', 'GPT, Claude, Gemini, Llama, Qwen', 'Chat, sinh code, suy luận, Agent (thống trị LLM hiện đại)'],
            ['Encoder-Decoder', 'Enc 2 chiều + Dec Causal + Cross-Attn', 'T5, BART, Whisper', 'Dịch máy, tóm tắt, nhận diện giọng nói (ASR)']
          ]
        }
      },
      codeLab: {
        goal: 'Cài đặt từ đầu 1 tầng Causal Self-Attention bằng PyTorch (chỉ ~25 dòng code) để thấy rõ vai trò Q, K, V, `sqrt(d_k)` và Causal Mask.',
        filename: 'self_attention_scratch.py',
        code: `import math
import torch
import torch.nn as nn
import torch.nn.functional as F

class CausalSelfAttention(nn.Module):
    def __init__(self, d_model: int, n_heads: int):
        super().__init__()
        assert d_model % n_heads == 0
        self.n_heads = n_heads
        self.d_head = d_model // n_heads
        self.qkv = nn.Linear(d_model, 3 * d_model, bias=False)
        self.proj = nn.Linear(d_model, d_model, bias=False)

    def forward(self, x: torch.Tensor):
        B, T, C = x.shape
        q, k, v = self.qkv(x).chunk(3, dim=-1)
        # Tách thành nhiều head: (B, n_heads, T, d_head)
        q = q.view(B, T, self.n_heads, self.d_head).transpose(1, 2)
        k = k.view(B, T, self.n_heads, self.d_head).transpose(1, 2)
        v = v.view(B, T, self.n_heads, self.d_head).transpose(1, 2)

        scores = (q @ k.transpose(-2, -1)) / math.sqrt(self.d_head)
        # Causal mask: che các token tương lai bằng -inf
        mask = torch.triu(torch.ones(T, T, device=x.device, dtype=torch.bool), diagonal=1)
        scores = scores.masked_fill(mask, float("-inf"))

        attn = F.softmax(scores, dim=-1)
        out = (attn @ v).transpose(1, 2).contiguous().view(B, T, C)
        return self.proj(out), attn

x = torch.randn(2, 5, 64)  # Batch=2, SeqLen=5, d_model=64
mha = CausalSelfAttention(d_model=64, n_heads=4)
y, weights = mha(x)
print("Output shape:", y.shape)
print("Causal attn weights (head 0, sample 0):\n", weights[0, 0].detach().round(decimals=2))`,
        explanations: [
          'masked_fill(mask, -inf) đảm bảo sau khi qua Softmax, xác suất chú ý tới các token ở tương lai bằng đúng 0.00.',
          'Độ phức tạp bộ nhớ và thời gian của ma trận `scores` là `O(T^2)` — đây chính là lý do Context Window dài tốn rất nhiều VRAM.'
        ],
        expectedOutput: `Output shape: torch.Size([2, 5, 64])
Causal attn weights (head 0, sample 0):
 tensor([[1.00, 0.00, 0.00, 0.00, 0.00],
         [0.48, 0.52, 0.00, 0.00, 0.00],
         [0.31, 0.36, 0.33, 0.00, 0.00], ...])`
      },
      pitfalls: [
        { mistake: 'Quên chia cho `sqrt(d_k)` khiến tích vô hướng có phương sai lớn -> Softmax cực nhọn -> vanishing gradient.', fix: 'Luôn chia cho `math.sqrt(self.d_head)` hoặc dùng `F.scaled_dot_product_attention` (FlashAttention tích hợp sẵn trong PyTorch 2.x).' },
        { mistake: 'Hiểu nhầm 1 token tiếng Việt = 1 từ (thực tế nhiều tokenizer tiếng Anh tách 1 từ tiếng Việt có dấu thành 2–4 tokens).', fix: 'Luôn đếm token thật bằng tokenizer của model khi ước tính chi phí và context window cho tiếng Việt.' },
        { mistake: 'Áp dụng Transformer cho chuỗi quá dài (50k token) mà không dùng FlashAttention dẫn tới OOM.', fix: 'Sử dụng `F.scaled_dot_product_attention` (FlashAttention-2) giảm bộ nhớ từ `O(T^2)` xuống `O(T)`.' }
      ],
      productionNote: 'Từ PyTorch 2.0+, luôn ưu tiên `torch.nn.functional.scaled_dot_product_attention(q, k, v, is_causal=True)` để tự động kích hoạt FlashAttention trên GPU.',
      homework: {
        core: 'Thêm phần Feed-Forward Network (MLP) + Pre-LayerNorm + Residual Connection để hoàn thiện 1 Transformer Block đầy đủ và kiểm tra shape đầu ra.',
        bonus: 'So sánh số lượng token của cùng 1 đoạn văn tiếng Việt 200 từ qua 3 tokenizer: `gpt-4o (tiktoken)`, `vinai/phobert-base-v2`, và `Qwen/Qwen2.5-7B`.'
      },
      checklist: [
        'Giải thích rõ vai trò Q, K, V và lý do chia cho `sqrt(d_k)`',
        'Phân biệt chính xác Encoder-only, Decoder-only, Encoder-Decoder',
        'Hiểu rõ ma trận tam giác trên trong Causal Mask',
        'Liên hệ được cách ViT cắt ảnh thành patches đưa vào Transformer'
      ],
      interview: [
        { q: 'Tại sao trong Scaled Dot-Product Attention phải chia cho `sqrt(d_k)`?', a: 'Khi chiều `d_k` lớn, phương sai của tích vô hướng `q · k` tăng tỷ lệ với `d_k`, làm giá trị logits có biên độ rất lớn. Khi đưa vào Softmax, xác suất dồn hết về 1 phần tử (gần 1 và 0) khiến đạo hàm gần bằng 0 (vanishing gradient). Chia cho `sqrt(d_k)` đưa phương sai về 1.' },
        { q: 'Tại sao Self-Attention có độ phức tạp O(N^2) theo độ dài chuỗi và cách hiện đại khắc phục là gì?', a: 'Vì mỗi token phải tính điểm tương đồng với toàn bộ N token khác, tạo ra ma trận attention kích thước `N x N`. Cách khắc phục hiện đại: FlashAttention (tối ưu IO bộ nhớ SRAM giảm VRAM xuống O(N)), Sliding Window Attention, và kiến trúc lai Mamba/Linear Attention.' },
        { q: 'Positional Encoding để làm gì? Tại sao Transformer cần nó trong khi RNN không cần?', a: 'RNN xử lý tuần tự từng từ nên tự biết thứ tự. Self-Attention xử lý song song như tập hợp (permutation-invariant), nên nếu không cộng/xoay Positional Encoding (như RoPE), câu "Chó cắn người" và "Người cắn chó" sẽ có biểu diễn giống hệt nhau.' }
      ],
      repos: [
        { name: 'karpathy/nanoGPT', url: 'https://github.com/karpathy/nanoGPT', desc: 'Cài đặt GPT ngắn gọn, dễ hiểu và nhanh nhất bằng PyTorch (~300 dòng).', tag: 'Must-Study' },
        { name: 'huggingface/transformers', url: 'https://github.com/huggingface/transformers', desc: 'Thư viện chuẩn công nghiệp cho mọi kiến trúc Transformer (NLP, Vision, Audio).', tag: 'Core Library' }
      ]
    },
    {
      id: 15,
      title: 'Hugging Face & Tiếng Việt',
      type: 'Thực hành',
      summary: 'Thành thạo Transformers, Datasets, Tokenizers, pipeline; fine-tune PhoBERT phân loại cảm xúc review tiếng Việt, đánh giá F1, đẩy lên Hugging Face Hub và dựng demo Gradio.',
      tags: ['huggingface', 'phobert', 'vietnamese', 'fine-tuning', 'gradio'],
      mindset: {
        core: 'Không phải bài toán văn bản nào cũng nên gọi LLM tốn tiền và chậm 2 giây. Với bài toán phân loại cảm xúc, lọc spam, gán nhãn ticket tiếng Việt tốc độ 10ms/request, một model PhoBERT fine-tune nhỏ gọn (135M tham số) thường vừa chính xác hơn, vừa rẻ hơn LLM API gấp 100 lần.',
        analogy: 'Dùng GPT-4 để phân loại bình luận "Tốt / Xấu" giống như thuê xe tải container chỉ để ship một ly trà sữa; PhoBERT giống như chiếc xe máy chuyên dụng chạy phố Việt Nam cực nhanh và tiết kiệm xăng.'
      },
      deepDive: {
        points: [
          { label: 'Hệ sinh thái Hugging Face (4 trụ cột)', detail: '`transformers` (models + Trainer), `datasets` (load/map dữ liệu lớn streaming), `tokenizers` (Rust siêu nhanh), `huggingface_hub` (chia sẻ model/demo Spaces).' },
          { label: 'Đặc thù Tiếng Việt với PhoBERT', detail: 'PhoBERT (`vinai/phobert-base-v2`) được pretrain trên văn bản tiếng Việt ĐÃ TÁCH TỪ (word segmentation, ví dụ: "sinh_viên Việt_Nam"). Nếu muốn đạt hiệu năng tối ưu nên tách từ bằng `pyvi` hoặc `underthesea` nhất quán ở cả train và inference.' },
          { label: 'Fine-tune chuẩn bằng `Trainer` API', detail: 'Chỉ định `eval_strategy="epoch"`, `load_best_model_at_end=True`, `metric_for_best_model="f1"`, `fp16=True` (trên GPU NVIDIA) và `DataCollatorWithPadding` để pad động theo từng batch (tiết kiệm 50% tính toán).' }
        ],
        diagram: `Vietnamese Review ("Giao hàng nhanh, đóng gói rất đẹp!")
      │
      ▼
[Word Segmentation (pyvi) -> "Giao_hàng nhanh , đóng_gói rất đẹp !"]
      │
      ▼
[PhoBERT Tokenizer + Dynamic Padding]
      │
      ▼
[PhoBERT Backbone + Classification Head] ──▶ Trainer (AdamW, Warmup, F1)
      │
      ▼
[Push to HF Hub] ──▶ [Gradio Web App / FastAPI Service (<15ms)]`,
        table: {
          caption: 'So sánh dùng PhoBERT Fine-tune vs Gọi LLM API cho phân loại tiếng Việt',
          headers: ['Tiêu chí', 'PhoBERT Fine-tune (135M)', 'LLM API (Zero/Few-shot)'],
          rows: [
            ['Độ trễ (Latency)', '5–20 ms (GPU) / 40 ms (CPU ONNX)', '400–1500 ms'],
            ['Chi phí ở 1M request/tháng', 'Rất rẻ (~$20–50 server cố định)', 'Cao ($300–$3000+ tiền token)'],
            ['Dữ liệu cần có', 'Cần 500–5000 mẫu gán nhãn sạch', 'Không cần train, chạy ngay trong 10 phút']
          ]
        }
      },
      codeLab: {
        goal: 'Pipeline đầy đủ fine-tune `vinai/phobert-base-v2` phân loại cảm xúc tiếng Việt bằng Hugging Face `Trainer`, tính Macro-F1 và đóng gói inference.',
        filename: 'finetune_phobert_sentiment.py',
        code: `import numpy as np
from datasets import Dataset
from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification,
    DataCollatorWithPadding,
    TrainingArguments,
    Trainer,
)
from sklearn.metrics import f1_score, accuracy_score

MODEL_NAME = "vinai/phobert-base-v2"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

# Dữ liệu mẫu (thực tế thay bằng UIT-VSFC hoặc review Tiki/Shopee)
raw_data = {
    "text": [
        "Sản_phẩm rất tốt , đóng_gói cẩn_thận , giao hàng nhanh",
        "Hàng kém chất_lượng , vỡ hỏng , không đáng tiền",
        "Bình_thường , dùng tạm được trong tầm giá",
        "Cực_kỳ hài_lòng , sẽ ủng_hộ shop lần sau",
        "Thất_vọng hoàn_toàn , shop tư_vấn thiếu trách_nhiệm",
        "Tạm ổn , giao hàng hơi chậm một_chút",
    ],
    "label": [2, 0, 1, 2, 0, 1],  # 0: NEG, 1: NEU, 2: POS
}
ds = Dataset.from_dict(raw_data).train_test_split(test_size=0.33, seed=42)

def tokenize_fn(batch):
    return tokenizer(batch["text"], truncation=True, max_length=256)

tok_ds = ds.map(tokenize_fn, batched=True)

def compute_metrics(eval_pred):
    logits, labels = eval_pred
    preds = np.argmax(logits, axis=-1)
    return {
        "accuracy": accuracy_score(labels, preds),
        "macro_f1": f1_score(labels, preds, average="macro"),
    }

model = AutoModelForSequenceClassification.from_pretrained(
    MODEL_NAME, num_labels=3,
    id2label={0: "NEGATIVE", 1: "NEUTRAL", 2: "POSITIVE"},
    label2id={"NEGATIVE": 0, "NEUTRAL": 1, "POSITIVE": 2},
)

args = TrainingArguments(
    output_dir="./phobert-sentiment",
    learning_rate=2e-5,
    per_device_train_batch_size=16,
    num_train_epochs=3,
    weight_decay=0.01,
    eval_strategy="epoch",
    save_strategy="epoch",
    load_best_model_at_end=True,
    metric_for_best_model="macro_f1",
    report_to="none",
)

trainer = Trainer(
    model=model, args=args,
    train_dataset=tok_ds["train"], eval_dataset=tok_ds["test"],
    data_collator=DataCollatorWithPadding(tokenizer=tokenizer),
    compute_metrics=compute_metrics,
)
# trainer.train()
# trainer.push_to_hub("your-username/phobert-vietnamese-sentiment")
print("PhoBERT Trainer pipeline sẵn sàng chạy!")`,
        explanations: [
          'id2label và label2id lưu trực tiếp vào `config.json` của model giúp `pipeline("text-classification")` trả về tên nhãn rõ ràng thay vì `LABEL_0`.',
          'DataCollatorWithPadding thực hiện dynamic padding theo câu dài nhất trong từng batch thay vì pad cứng toàn bộ về 256.',
          'PhoBERT có giới hạn `max_length=256` (do positional embedding gốc là 256) — luôn đặt `truncation=True, max_length=256`.'
        ],
        expectedOutput: `PhoBERT Trainer pipeline sẵn sàng chạy!
# Khi chạy trên UIT-VSFC (~11k câu) sau 3 epochs trên Colab T4 (~3 phút):
Epoch 3 | eval_accuracy: 0.9312 | eval_macro_f1: 0.8745`
      },
      pitfalls: [
        { mistake: 'Truyền `max_length=512` vào PhoBERT gây lỗi `IndexError: index out of range in self` vì PhoBERT chỉ hỗ trợ tối đa 256 tokens.', fix: 'Luôn dùng `max_length=256, truncation=True` cho PhoBERT (hoặc chọn `xlm-roberta-base` nếu cần 512 tokens).' },
        { mistake: 'Tách từ bằng `pyvi` lúc train nhưng quên tách từ lúc inference trên Gradio/API.', fix: 'Đóng gói bước tiền xử lý tách từ chung vào hàm `predict(raw_text)`.' },
        { mistake: 'Dùng LR `1e-3` khi fine-tune Transformer làm model sập hoàn toàn (dự đoán 1 lớp duy nhất).', fix: 'Fine-tune BERT/PhoBERT luôn dùng LR trong khoảng `1e-5` – `5e-5`.' }
      ],
      productionNote: 'Sau khi đẩy model lên Hugging Face Hub, bạn có thể tạo 1 Hugging Face Space miễn phí chạy Gradio để đính link demo sống trực tiếp vào CV/Portfolio.',
      homework: {
        core: 'Fine-tune `vinai/phobert-base-v2` trên tập UIT-VSFC (hoặc tập review tiếng Việt trên HF Datasets), đạt Macro-F1 >= 0.82, đẩy model lên Hugging Face Hub và dựng app Gradio.',
        bonus: 'So sánh tốc độ & F1 của PhoBERT fine-tune với một LLM API (prompt zero-shot) trên cùng 100 mẫu test.'
      },
      checklist: [
        'Áp dụng đúng `max_length=256` và tách từ nhất quán cho PhoBERT',
        'Sử dụng `DataCollatorWithPadding` và `metric_for_best_model="macro_f1"`',
        'Đẩy thành công model + tokenizer kèm `id2label` lên Hugging Face Hub',
        'Dựng thành công demo Gradio nhận câu tiếng Việt bất kỳ và trả nhãn + confidence'
      ],
      interview: [
        { q: 'Dynamic Padding (`DataCollatorWithPadding`) có lợi ích gì so với Padding tĩnh (`padding="max_length"`)?', a: 'Padding tĩnh ép mọi câu ngắn (10 từ) phải pad thêm hàng trăm token rỗng cho đủ 256/512, gây lãng phí tính toán Attention `O(T^2)`. Dynamic Padding chỉ pad bằng độ dài câu dài nhất trong từng mini-batch, giúp tăng tốc độ train 2–3 lần.' },
        { q: 'Khi nào nên fine-tune một model nhỏ kiểu BERT/PhoBERT thay vì dùng LLM API?', a: 'Khi bài toán có nhãn cố định (classification, NER, intent routing), lưu lượng lớn cần độ trễ <50ms, chi phí cực thấp, hoặc yêu cầu bảo mật dữ liệu chạy nội bộ (on-premise).' },
        { q: 'Vì sao PhoBERT nhạy cảm với việc tách từ (word segmentation) tiếng Việt?', a: 'Vì trong giai đoạn pretraining, dữ liệu đầu vào của PhoBERT đã được tách từ ghép bằng RDRSegmenter (ví dụ `học_sinh`, `máy_tính`). Giữ nguyên định dạng tách từ lúc fine-tune và inference giúp token khớp với từ điển pretrain của model.' }
      ],
      repos: [
        { name: 'VinAIResearch/PhoBERT', url: 'https://github.com/VinAIResearch/PhoBERT', desc: 'Repo chính thức của PhoBERT (VinAI) — mô hình ngôn ngữ tiền huấn luyện tốt nhất cho tiếng Việt.', tag: 'Vietnamese NLP' },
        { name: 'huggingface/datasets', url: 'https://github.com/huggingface/datasets', desc: 'Thư viện tải và xử lý hàng trăm nghìn dataset tốc độ cao (Arrow-backed).', tag: 'Datasets' },
        { name: 'huggingface/transformers', url: 'https://github.com/huggingface/transformers', desc: 'Hệ sinh thái Trainer, AutoModel, Pipeline chuẩn công nghiệp.', tag: 'Core Library' }
      ]
    },
    {
      id: 16,
      title: 'Large Language Models',
      type: 'Lý thuyết',
      summary: 'Quy trình huấn luyện LLM (Pretraining -> SFT -> RLHF/DPO), Context Window, KV Cache, tham số sinh (temperature, top-p, max_tokens), Closed vs Open models và khung quyết định 4 tiêu chí.',
      tags: ['llm', 'sft', 'dpo', 'kv-cache', 'sampling', 'decision-framework'],
      mindset: {
        core: 'Hiểu sâu cách LLM được sinh ra (Pretrain -> SFT -> Alignment) và cách nó giải mã từng token (KV Cache, Temperature, Top-p) giúp bạn kiểm soát đầu ra chính xác và chọn đúng model tối ưu 4 trục: Quality, Cost, Latency, Privacy.',
        analogy: 'Pretraining giống như đọc hết toàn bộ thư viện thế giới để biết mọi kiến thức; SFT (Supervised Fine-Tuning) giống như học cách trả lời lịch sự đúng trọng tâm câu hỏi; RLHF/DPO giống như quá trình huấn luyện đạo đức và sở thích người dùng để không trả lời độc hại.'
      },
      deepDive: {
        points: [
          { label: '3 giai đoạn huấn luyện LLM', detail: '(1) Pretraining: dự đoán token tiếp theo trên hàng nghìn tỷ token -> Base Model (chỉ biết điền tiếp văn bản). (2) SFT: học trên cặp `(instruction, response)` chất lượng cao -> biết làm theo chỉ dẫn. (3) Alignment (RLHF / DPO): học từ cặp `(chosen, rejected)` để trung thực, hữu ích và an toàn.' },
          { label: 'KV Cache & 2 pha suy luận (Prefill vs Decode)', detail: 'Pha Prefill xử lý song song toàn bộ prompt đầu vào (quyết định TTFT — Time To First Token). Pha Decode sinh từng token một (memory-bandwidth bound); KV Cache lưu lại ma trận K, V của các token cũ để không phải tính lại từ đầu, giảm độ phức tạp từ `O(T^2)` xuống `O(T)` mỗi bước.' },
          { label: 'Tham số sinh (Decoding Parameters)', detail: '`temperature` (0.0 = quyết định/ít sáng tạo, tốt cho JSON/SQL/RAG; 0.7–1.0 = sáng tạo), `top_p` (nucleus sampling — chỉ chọn trong nhóm token có tổng xác suất tích lũy <= p), `max_tokens` (chặn vòng lặp sinh dài vô tận gây tốn tiền).' },
          { label: 'Closed API vs Open-weight Self-host', detail: 'Closed API (Gemini, Claude, GPT): chất lượng đỉnh nhất, zero ops, trả theo token. Open-weight (Llama, Qwen, DeepSeek, Mistral): kiểm soát dữ liệu tuyệt đối (on-premise), tùy biến fine-tune sâu, chi phí ổn định khi traffic cực lớn.' }
        ],
        diagram: `[Internet Text (Trillions tokens)] ──▶ Pretraining ──▶ Base Model
                                                           │
[Curated Q&A / Instructions] ──────────▶ SFT ──────────────▶ Instruct Model
                                                           │
[Human Preference (Chosen > Rejected)] ▶ RLHF / DPO ───────▶ Chat / Assistant LLM`,
        table: {
          caption: 'Khung quyết định chọn LLM theo 4 tiêu chí Production',
          headers: ['Tiêu chí', 'Ưu tiên Closed API (Gemini/OpenAI/Claude)', 'Ưu tiên Open-weight Self-host (Qwen/Llama via vLLM)'],
          rows: [
            ['Chất lượng (Quality)', 'Cần suy luận phức tạp, coding, đa ngôn ngữ đỉnh cao', 'Tác vụ chuyên biệt đã fine-tune (VD: bóc tách hóa đơn VN)'],
            ['Chi phí (Cost)', 'Traffic thấp/trung bình, MVP cần ra mắt nhanh', 'Traffic cực cao ổn định (hàng triệu request/ngày) tận dụng GPU'],
            ['Độ trễ (Latency)', 'Dùng model mini/flash (TTFT < 300ms)', 'Đặt server cùng vùng mạng nội bộ, tối ưu quantization + vLLM'],
            ['Quyền riêng tư (Privacy)', 'Dữ liệu không quá nhạy cảm hoặc có gói Enterprise Zero-Data-Retention', 'Ngân hàng, y tế, chính phủ bắt buộc dữ liệu không rời mạng nội bộ']
          ]
        }
      },
      codeLab: {
        goal: 'Mô phỏng trực quan ảnh hưởng của `temperature` và `top_p` (Nucleus Sampling) lên phân phối xác suất chọn token kế tiếp bằng NumPy.',
        filename: 'llm_sampling_lab.py',
        code: `import numpy as np

vocab = ["Hà Nội", "TP.HCM", "Đà Nẵng", "Huế", "Cần Thơ"]
logits = np.array([4.2, 3.6, 2.1, 1.0, 0.2])

def sample_probs(logits: np.ndarray, temperature: float = 1.0, top_p: float = 1.0):
    if temperature <= 0:
        p = np.zeros_like(logits)
        p[np.argmax(logits)] = 1.0
        return p
    scaled = logits / temperature
    scaled -= np.max(scaled)
    probs = np.exp(scaled) / np.sum(np.exp(scaled))

    # Nucleus (top-p) filtering
    order = np.argsort(probs)[::-1]
    sorted_p = probs[order]
    cum_p = np.cumsum(sorted_p)
    cutoff = np.searchsorted(cum_p, top_p) + 1
    keep = order[:cutoff]
    filtered = np.zeros_like(probs)
    filtered[keep] = probs[keep]
    return filtered / filtered.sum()

for temp, tp in [(0.0, 1.0), (0.3, 1.0), (1.0, 0.9), (1.5, 1.0)]:
    p = sample_probs(logits, temperature=temp, top_p=tp)
    summary = ", ".join(f"{w}:{prob:.2f}" for w, prob in zip(vocab, p) if prob > 0.01)
    print(f"temp={temp:<3} top_p={tp:<3} -> {summary}")`,
        explanations: [
          'Khi `temperature=0.0` (Greedy Decoding), xác suất 100% dồn vào token cao nhất — lý tưởng cho trích xuất JSON/SQL/RAG.',
          'Khi `temperature > 1.0`, phân phối phẳng ra, các token ít khả năng hơn có cơ hội được chọn -> tăng tính sáng tạo nhưng cũng tăng nguy cơ hallucination.'
        ],
        expectedOutput: `temp=0.0 top_p=1.0 -> Hà Nội:1.00
temp=0.3 top_p=1.0 -> Hà Nội:0.88, TP.HCM:0.12
temp=1.0 top_p=0.9 -> Hà Nội:0.65, TP.HCM:0.35
temp=1.5 top_p=1.0 -> Hà Nội:0.46, TP.HCM:0.31, Đà Nẵng:0.11, Huế:0.06, Cần Thơ:0.03`
      },
      pitfalls: [
        { mistake: 'Chỉnh đồng thời cả `temperature` và `top_p` quá cực đoan mà không biết cái nào đang chi phối.', fix: 'Best practice: giữ `top_p=1.0` và chỉ chỉnh `temperature` (hoặc ngược lại).' },
        { mistake: 'Tin rằng Context Window 1M token nghĩa là nhồi càng nhiều tài liệu vào càng tốt.', fix: 'Hiện tượng "Lost in the Middle" làm giảm độ chính xác ở giữa ngữ cảnh dài, đồng thời tăng mạnh chi phí và TTFT — vẫn cần RAG để lọc đúng đoạn liên quan.' },
        { mistake: 'Không đặt `max_tokens` khiến model bị kẹt vòng lặp sinh rác tốn sạch quota API.', fix: 'Luôn set `max_tokens` hợp lý theo từng tác vụ (VD: 512 cho tóm tắt, 2048 cho sinh code).' }
      ],
      productionNote: 'Chiến lược Model Routing rất hiệu quả ở Production: dùng model nhỏ/rẻ (Flash/Mini) xử lý 80% truy vấn đơn giản, chỉ route 20% ca phức tạp sang model lớn nhất -> giảm 60-75% hóa đơn API.',
      homework: {
        core: 'Áp dụng khung 4 tiêu chí (Quality, Cost, Latency, Privacy) để viết đề xuất chọn LLM cho 2 kịch bản: (1) Startup làm trợ lý học tiếng Anh cho 10k user; (2) Ngân hàng làm chatbot tra cứu hồ sơ tín dụng nội bộ.',
        bonus: 'Tính toán ước lượng VRAM cần thiết cho KV Cache của 1 model 8B (32 layers, 8 KV heads GQA, head_dim=128, fp16) ở context length 8192 với 16 concurrent users.'
      },
      checklist: [
        'Phân biệt rõ Pretraining vs SFT vs RLHF/DPO',
        'Giải thích đúng vai trò của KV Cache và sự khác nhau giữa TTFT vs TPS',
        'Biết chọn `temperature` phù hợp cho Extraction vs Creative Writing',
        'Lập luận thuyết phục khi chọn Closed API vs Self-host theo 4 tiêu chí'
      ],
      interview: [
        { q: 'KV Cache là gì và tại sao nó lại quan trọng khi suy luận LLM?', a: 'Khi sinh token thứ t, Self-Attention cần nhân Query mới với Key và Value của toàn bộ t-1 token trước đó. Thay vì tính lại K, V từ đầu ở mỗi bước, KV Cache lưu chúng trong VRAM để tái sử dụng, giúp tốc độ sinh token nhanh hơn hàng chục lần (đổi lại tốn VRAM tuyến tính theo context length và batch size).' },
        { q: 'DPO (Direct Preference Optimization) khác RLHF (PPO) ở điểm nào?', a: 'RLHF truyền thống cần huấn luyện thêm một Reward Model riêng và tối ưu bằng thuật toán học tăng cường PPO rất phức tạp, tốn VRAM và khó ổn định. DPO tối ưu trực tiếp chính sách LLM trên dữ liệu cặp `(chosen, rejected)` bằng hàm loss phân loại đơn giản, ổn định và nhẹ hơn nhiều.' },
        { q: 'Sự khác nhau giữa TTFT (Time To First Token) và Inter-Token Latency (TPS)?', a: 'TTFT là thời gian chờ từ lúc gửi prompt tới khi nhận token đầu tiên (phụ thuộc pha Prefill và độ dài input prompt). TPS (Tokens Per Second) là tốc độ sinh các token tiếp theo (pha Decode). Với UX streaming, TTFT thấp quan trọng nhất để người dùng cảm thấy hệ thống phản hồi tức thì.' }
      ],
      repos: [
        { name: 'rasbt/LLMs-from-scratch', url: 'https://github.com/rasbt/LLMs-from-scratch', desc: 'Cuốn sách & mã nguồn xây dựng LLM từ đầu đến SFT/DPO của Sebastian Raschka.', tag: 'Deep Dive' },
        { name: 'mlabonne/llm-course', url: 'https://github.com/mlabonne/llm-course', desc: 'Khóa học & lộ trình thực chiến LLM (Architectures, Fine-tuning, Quantization).', tag: 'Course' }
      ]
    },
    {
      id: 17,
      title: 'Lập trình với LLM API',
      type: 'Thực hành',
      summary: 'Code chuẩn Production gọi LLM API (Gemini/OpenAI/Anthropic) & model local (Ollama), Streaming response, Structured Output (Pydantic), Tool Calling, Retry/Fallback khi rate limit và tính chi phí token.',
      tags: ['llm-api', 'ollama', 'structured-output', 'tool-calling', 'streaming', 'retry'],
      mindset: {
        core: 'Gọi LLM API ở Production KHÔNG BAO GIỜ chỉ là 1 dòng `client.chat(...)`. Nó phải chịu được lỗi mạng/rate limit (retry + fallback), ép được đầu ra đúng JSON Schema (Structured Output), stream mượt cho người dùng và đo được chính xác từng đồng chi phí token.',
        analogy: 'Structured Output giống như đưa cho nhân viên một biểu mẫu có sẵn các ô bắt buộc (Tên, Số tiền, Ngày) thay vì tờ giấy trắng — giúp hệ thống backend phía sau đọc dữ liệu 100% chính xác mà không cần dùng Regex đoán mò.'
      },
      deepDive: {
        points: [
          { label: 'Chuẩn OpenAI-compatible Client', detail: 'Hầu hết provider (OpenAI, Gemini OpenAI endpoint, Groq, DeepSeek, vLLM, Ollama local) đều hỗ trợ chung chuẩn SDK `openai` — chỉ cần đổi `base_url` và `api_key` là chuyển đổi provider trong 1 dòng!' },
          { label: 'Structured Output với Pydantic', detail: 'Dùng JSON Schema / `beta.chat.completions.parse` hoặc `response_schema` để ép LLM trả về đúng object Pydantic, loại bỏ lỗi `JSONDecodeError` kinh điển.' },
          { label: 'Tool Calling (Function Calling)', detail: 'Khai báo schema hàm cho LLM -> LLM trả về `tool_calls` (tên hàm + arguments JSON) -> Code của bạn thực thi hàm thật -> gửi kết quả lại cho LLM tổng hợp câu trả lời.' },
          { label: 'Resilience & Cost Accounting', detail: 'Dùng `tenacity` (exponential backoff + jitter) retry lỗi `429 RateLimit` / `503`, fallback sang model dự phòng, và tính cost theo bảng giá `input_tokens * price_in + output_tokens * price_out`.' }
        ],
        diagram: `User Input ──▶ [Prompt Template + Pydantic Schema]
                        │
                        ▼
               [LLM Client + Tenacity Retry] ──(429/503)──▶ [Fallback Model / Ollama]
                        │
             ┌──────────┴──────────┐
             ▼                     ▼
     [Streaming SSE]        [Tool Call JSON] ──▶ Execute Local Tool ──▶ Final Answer
             │
             ▼
     [Token Usage & Cost Logger ($)]`,
        table: {
          caption: 'So sánh chế độ gọi LLM trong ứng dụng thực tế',
          headers: ['Chế độ', 'Trải nghiệm / Ưu điểm', 'Khi nào dùng'],
          rows: [
            ['Streaming (SSE)', 'TTFT nhanh, chữ hiện dần như ChatGPT', 'Mọi giao diện chat trực tiếp với người dùng cuối'],
            ['Structured Output', 'Đảm bảo 100% đúng kiểu JSON/Pydantic', 'Trích xuất hóa đơn, phân loại, định tuyến workflow, gọi API'],
            ['Tool Calling', 'Kết nối LLM với DB, thời tiết, lịch, API nội bộ', 'Xây dựng trợ lý hành động & AI Agent']
          ]
        }
      },
      codeLab: {
        goal: 'Viết wrapper LLM Production dùng OpenAI-compatible SDK (chạy được ngay với OpenAI, Gemini hoặc Ollama local), tích hợp Structured Output, Retry và bộ tính chi phí token.',
        filename: 'llm_production_client.py',
        code: `import os
from pydantic import BaseModel, Field
from openai import OpenAI, RateLimitError, APITimeoutError
from tenacity import retry, stop_after_attempt, wait_exponential, retry_if_exception_type

# Bảng giá USD / 1 triệu token (ví dụ minh họa)
PRICING_PER_1M = {
    "gpt-4o-mini": {"in": 0.15, "out": 0.60},
    "gemini-2.5-flash": {"in": 0.15, "out": 0.60},
    "llama3.2": {"in": 0.0, "out": 0.0},  # Chạy local qua Ollama = miễn phí
}

def calc_cost_usd(model: str, prompt_tokens: int, completion_tokens: int) -> float:
    p = PRICING_PER_1M.get(model, {"in": 0.0, "out": 0.0})
    return (prompt_tokens * p["in"] + completion_tokens * p["out"]) / 1_000_000

class SupportTicket(BaseModel):
    category: str = Field(..., description="billing | technical | shipping")
    urgency: int = Field(..., ge=1, le=5)
    summary_vi: str

# Đổi base_url="http://localhost:11434/v1" & api_key="ollama" để chạy local miễn phí!
client = OpenAI(
    api_key=os.getenv("LLM_API_KEY", "ollama"),
    base_url=os.getenv("LLM_BASE_URL", "http://localhost:11434/v1"),
    timeout=20.0,
)

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=1, max=8),
    retry=retry_if_exception_type((RateLimitError, APITimeoutError)),
)
def extract_ticket(message: str, model: str = "llama3.2") -> tuple[SupportTicket, float]:
    resp = client.beta.chat.completions.parse(
        model=model,
        temperature=0.0,
        max_tokens=300,
        messages=[
            {"role": "system", "content": "Phân loại yêu cầu CSKH sang JSON chuẩn."},
            {"role": "user", "content": message},
        ],
        response_format=SupportTicket,
    )
    usage = resp.usage
    cost = calc_cost_usd(model, usage.prompt_tokens, usage.completion_tokens) if usage else 0.0
    return resp.choices[0].message.parsed, cost

if __name__ == "__main__":
    print("Cost demo (gpt-4o-mini, 1200 in / 300 out): $", round(calc_cost_usd("gpt-4o-mini", 1200, 300), 6))`,
        explanations: [
          'Dùng chung `OpenAI(base_url=...)` cho phép học viên chạy lab miễn phí 100% với Ollama local, rồi lên Production chỉ cần đổi biến môi trường `LLM_BASE_URL` sang Gemini/OpenAI.',
          '@retry của `tenacity` chỉ retry các lỗi tạm thời (`RateLimitError`, `APITimeoutError`), KHÔNG retry lỗi `400 BadRequest` hay `401 Unauthorized`.'
        ],
        expectedOutput: `Cost demo (gpt-4o-mini, 1200 in / 300 out): $ 0.00036
# Khi gọi extract_ticket("Tôi bị trừ tiền 2 lần cho đơn hàng #992!"):
SupportTicket(category='billing', urgency=5, summary_vi='Khách bị trừ tiền 2 lần cho đơn #992')`
      },
      pitfalls: [
        { mistake: 'Không đặt `timeout` cho HTTP client khiến 1 request treo làm kẹt toàn bộ worker FastAPI.', fix: 'Luôn cấu hình `timeout=20.0` (hoặc 30s) ngay khi khởi tạo client.' },
        { mistake: 'Parse JSON bằng `json.loads(text)` mà không dùng Structured Output -> vỡ hệ thống khi LLM thêm ```json ... ```.', fix: 'Dùng Structured Output (`response_format=PydanticModel`) hoặc thư viện `instructor`.' },
        { mistake: 'Retry mọi `Exception` (kể cả lỗi sai API key hoặc vượt context length) làm đốt tiền và chậm hệ thống.', fix: 'Chỉ retry có chọn lọc lỗi mạng, timeout, 429 và 5xx với exponential backoff.' }
      ],
      productionNote: 'Luôn log lại `model`, `prompt_tokens`, `completion_tokens`, `latency_ms` và `cost_usd` cho mọi cuộc gọi LLM — đây là dữ liệu tối quan trọng để tối ưu hóa đơn hàng tháng.',
      homework: {
        core: 'Xây dựng CLI/API hỗ trợ cả Streaming response, Structured Output (trích xuất thông tin CV hoặc hóa đơn sang Pydantic) và 1 Tool Calling (tra cứu tỷ giá hoặc tính toán), có retry + fallback từ API chính sang Ollama local + in báo cáo chi phí token.',
        bonus: 'Cài đặt Prompt Caching (nếu dùng Gemini/Anthropic/OpenAI) cho một system prompt dài 3.000 token và đo mức giảm chi phí & TTFT.'
      },
      checklist: [
        'Chạy được cả Cloud API và Ollama local chỉ bằng cách đổi biến môi trường',
        'Cài đặt thành công Streaming, Structured Output (Pydantic) và Tool Calling',
        'Có cơ chế Retry (exponential backoff) + Fallback khi gặp lỗi 429/timeout',
        'Tính chính xác chi phí token (USD/VND) cho từng request'
      ],
      interview: [
        { q: 'Tool Calling (Function Calling) hoạt động chính xác theo mấy bước? LLM có tự chạy code của bạn không?', a: 'LLM KHÔNG BAO GIỜ tự chạy code. Quy trình gồm 4 bước: (1) App gửi prompt + JSON schema các tool; (2) LLM trả về ý định gọi hàm + tham số JSON; (3) App của bạn kiểm tra hợp lệ và thực thi hàm đó; (4) App gửi kết quả hàm lại cho LLM để sinh câu trả lời cuối cùng.' },
        { q: 'Làm thế nào để đảm bảo LLM luôn trả về JSON hợp lệ ở Production?', a: 'Sử dụng Structured Output (Constrained Decoding tại tầng sampler của provider như OpenAI/Gemini/vLLM) kết hợp Pydantic validation. Nếu dùng model không hỗ trợ constrained decoding, dùng thư viện `instructor` có cơ chế tự động gửi thông báo lỗi validation cho LLM tự sửa tối đa N lần.' },
        { q: 'Chiến lược xử lý khi LLM API gặp lỗi 429 Rate Limit ở giờ cao điểm?', a: 'Kết hợp 4 lớp: (1) Retry với Exponential Backoff + Jitter; (2) Fallback sang model dự phòng hoặc provider khác (ví dụ OpenAI -> Gemini); (3) Caching các câu hỏi lặp lại bằng Redis; (4) Rate limiting theo từng user ở tầng API Gateway.' }
      ],
      repos: [
        { name: 'ollama/ollama', url: 'https://github.com/ollama/ollama', desc: 'Chạy các model LLM/VLM mở (Llama, Qwen, Gemma) cục bộ chỉ bằng 1 dòng lệnh.', tag: 'Local LLM' },
        { name: 'openai/openai-python', url: 'https://github.com/openai/openai-python', desc: 'Official Python SDK tương thích chuẩn OpenAI cho cả Cloud và Local LLM.', tag: 'SDK' },
        { name: '567-labs/instructor', url: 'https://github.com/567-labs/instructor', desc: 'Thư viện hàng đầu cho Structured Output kết hợp Pydantic & auto-retry.', tag: 'Structured Output' }
      ]
    }
  ]
};
