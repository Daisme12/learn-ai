export const module1 = {
  id: 1,
  shortTitle: 'Nền tảng kỹ thuật',
  title: 'Nền tảng kỹ thuật cho AI',
  description: 'Vai trò AI Engineer, hệ sinh thái Python/NumPy/Pandas, toán học trực quan cho Deep Learning, và kỹ năng phần mềm chuẩn Production (FastAPI, Pytest, Docker).',
  lessons: [
    {
      id: 1,
      title: 'Tổng quan về AI Engineer',
      type: 'Lý thuyết',
      summary: 'Phân biệt AI Engineer vs ML Engineer vs Data Scientist vs MLOps, vòng đời sản phẩm AI, stack hiện đại, khảo sát đầu vào 10 câu và kế hoạch học tập cá nhân hóa.',
      tags: ['career', 'ai-lifecycle', 'stack', 'mlops'],
      mindset: {
        core: 'AI Engineer không phải người chỉ biết train model đạt accuracy cao trong Jupyter Notebook, mà là kỹ sư phần mềm biết biến AI model/LLM thành sản phẩm chạy ổn định, đo lường được chất lượng, kiểm soát được chi phí và độ trễ ở Production.',
        analogy: 'Nếu Data Scientist là đầu bếp nghiên cứu công thức món ăn mới, ML Engineer là bếp trưởng tối ưu quy trình nấu cho 100 người, MLOps là người vận hành hệ thống gas/điện/kho lạnh, thì AI Engineer là chủ nhà hàng kết hợp kỹ sư hệ thống: chọn nguyên liệu sẵn có (Foundation Model / Open Model), thiết kế quy trình ra món nhanh, ngon, sạch và có doanh thu thực tế.'
      },
      deepDive: {
        points: [
          { label: 'Phân biệt 4 vai trò cốt lõi', detail: 'AI Engineer tập trung vào ứng dụng Foundation Models (LLM/VLM), RAG, Agent, Eval và đóng gói API/App; ML Engineer tập trung train/tối ưu model truyền thống & Deep Learning; Data Scientist tập trung phân tích dữ liệu, thí nghiệm thống kê, business insight; MLOps tập trung hạ tầng CI/CD, GPU cluster, monitoring, Model Registry.' },
          { label: 'Vòng đời sản phẩm AI (AI Product Lifecycle)', detail: 'Luôn bắt đầu từ Business Problem & KPI (ví dụ: giảm 40% thời gian CSKH) -> Data Collection/Eval Set -> Baseline (Rule-based/Prompting) -> Model/RAG/Fine-tune -> Deploy (API/Docker/Cloud) -> Monitoring, Feedback Loop & Continuous Eval.' },
          { label: 'Modern AI Engineering Stack', detail: 'Ngôn ngữ & Env: Python + uv + Docker. Core ML/DL: NumPy, PyTorch, Hugging Face, timm, Ultralytics. LLM/Agent: OpenAI/Gemini/Anthropic SDK, Ollama, LangGraph, MCP. Data & Retrieval: Qdrant/pgvector. Eval & Ops: RAGAS/DeepEval, Langfuse, vLLM, FastAPI.' }
        ],
        diagram: `[1. Business Problem & KPI]
            |
            v
[2. Data & Golden Eval Set] <--- (Feedback Loop & Drift Detection)
            |                                   ^
            v                                   |
[3. Baseline -> Model/RAG/Agent] ---> [4. Offline Eval (Metrics)]
                                                |
                                                v
                                     [5. Deploy (FastAPI/Docker/vLLM)]
                                                |
                                                v
                                     [6. Online Monitoring & Cost/Latency]`,
        table: {
          caption: 'Bảng so sánh 4 vai trò trong hệ sinh thái AI/Data',
          headers: ['Vai trò', 'Trách nhiệm chính', 'Công cụ tiêu biểu', 'Đầu ra (Deliverable)'],
          rows: [
            ['AI Engineer', 'Xây sản phẩm dùng LLM/VLM/CV, RAG, Agent, Eval, API Production', 'Python, FastAPI, LLM API, Qdrant, LangGraph, Docker, Langfuse', 'Ứng dụng AI chạy thật, API latency thấp, hệ thống Eval tự động'],
            ['ML Engineer', 'Thiết kế kiến trúc model, train/fine-tune, tối ưu suy luận (ONNX/TensorRT)', 'PyTorch, timm, Ultralytics, PEFT, vLLM, CUDA', 'Model weights tối ưu, pipeline train tái lập được'],
            ['Data Scientist', 'Phân tích EDA, kiểm định giả thuyết (A/B test), dự báo kinh doanh', 'SQL, Pandas, Scikit-learn, Statsmodels, BI Tools', 'Báo cáo phân tích, mô hình dự báo, đề xuất chiến lược'],
            ['MLOps Engineer', 'Hạ tầng GPU, CI/CD cho ML, Model Registry, Monitoring & Scaling', 'Kubernetes, Terraform, MLflow, Prometheus, Ray, GitHub Actions', 'Nền tảng train/serve tự động, SLA 99.9%, cảnh báo drift']
          ]
        },
        extraBlock: {
          title: 'Bộ 10 câu hỏi khảo sát đầu vào & Mẫu bảng kế hoạch cá nhân hóa',
          items: [
            '1. Bạn đã dùng Python ở mức nào (script cơ bản, OOP, async, package)?',
            '2. Bạn đã từng dùng Git (branch, PR, resolve conflict) và Linux terminal chưa?',
            '3. Kiến thức nền về Ma trận/Xác suất/Đạo hàm hiện tại của bạn đang ở mức nào (1-5)?',
            '4. Bạn đã từng xây REST API (FastAPI/Flask/Node) hoặc dùng Docker chưa?',
            '5. Bạn đã từng train model ML/DL nào chưa (sklearn, PyTorch, YOLO)?',
            '6. Bạn có máy tính GPU cục bộ (NVIDIA/Apple Silicon) hay chủ yếu dùng Colab/Cloud?',
            '7. Mục tiêu chính sau 30 buổi: chuyển ngành AI Engineer, làm freelance, hay áp dụng vào sản phẩm công ty?',
            '8. Quỹ thời gian thực tế mỗi tuần bạn cam kết học & làm bài tập (tối thiểu 8-12h/tuần)?',
            '9. Miền ứng dụng bạn hứng thú nhất (CV, RAG doanh nghiệp, AI Agent, Fine-tune LLM)?',
            '10. Dự án Capstone mơ ước bạn muốn trưng bày trong GitHub Portfolio là gì?',
            'Mẫu kế hoạch học tập: [Tuần 1-2: M1 Nền tảng | Tuần 3-4: M2 DL Core | Tuần 5-6: M3 CV | Tuần 7-8: M4 Transformer/LLM | Tuần 9-10: M5 RAG/Agent | Tuần 11-12: M6 Fine-tune/Prod | Tuần 13-14: M7 Capstone & Mock Interview].'
          ]
        }
      },
      codeLab: {
        goal: 'Tạo script Python khảo sát đầu vào & sinh kế hoạch học tập cá nhân hóa dạng JSON/Markdown cho buổi kick-off 1-1.',
        filename: 'onboarding_plan.py',
        code: `from dataclasses import dataclass, asdict
import json

@dataclass
class MenteeProfile:
    name: str
    python_level: int      # 1-5
    math_level: int        # 1-5
    hours_per_week: int
    target_track: str      # "LLM/Agent" | "CV" | "Fullstack AI"

def build_study_plan(profile: MenteeProfile) -> dict:
    total_sessions = 30
    sessions_per_week = 2 if profile.hours_per_week < 12 else 3
    est_weeks = (total_sessions + sessions_per_week - 1) // sessions_per_week

    focus_notes = []
    if profile.python_level <= 2:
        focus_notes.append("Tăng cường luyện NumPy/FastAPI ở Module 1 trước khi sang Module 2.")
    if profile.math_level <= 2:
        focus_notes.append("Ôn kỹ trực giác ma trận & chain rule ở Buổi 3 và Buổi 6.")
    focus_notes.append(f"Chọn Capstone ưu tiên hướng: {profile.target_track}.")

    return {
        "mentee": asdict(profile),
        "pace": f"{sessions_per_week} buổi/tuần (~{est_weeks} tuần hoàn thành)",
        "focus_notes": focus_notes,
        "milestones": {
            "M1-M2 (Buổi 1-8)": "Vững Python/Docker & MLP PyTorch",
            "M3 (Buổi 9-13)": "Deploy ứng dụng CV (YOLO + ONNX + Gradio)",
            "M4-M5 (Buổi 14-22)": "PhoBERT + RAG Citation + LangGraph Agent + MCP",
            "M6-M7 (Buổi 23-30)": "QLoRA + Cloud Deploy + Guardrails + Capstone"
        }
    }

if __name__ == "__main__":
    p = MenteeProfile(name="Minh", python_level=3, math_level=2, hours_per_week=10, target_track="LLM/Agent")
    print(json.dumps(build_study_plan(p), ensure_ascii=False, indent=2))`,
        explanations: [
          '@dataclass giúp định nghĩa schema hồ sơ học viên gọn gàng, dễ serialize sang JSON.',
          'Logic phân bổ tốc độ (2 vs 3 buổi/tuần) dựa trên quỹ thời gian thực tế tránh học viên bỏ cuộc giữa chừng.',
          'Tự động gắn focus_notes để Mentor cá nhân hóa độ sâu ở Module 1-2.'
        ],
        expectedOutput: `{
  "mentee": { "name": "Minh", "python_level": 3, "math_level": 2, "hours_per_week": 10, "target_track": "LLM/Agent" },
  "pace": "2 buổi/tuần (~15 tuần hoàn thành)",
  "focus_notes": [
    "Ôn kỹ trực giác ma trận & chain rule ở Buổi 3 và Buổi 6.",
    "Chọn Capstone ưu tiên hướng: LLM/Agent."
  ],
  "milestones": { ... }
}`
      },
      pitfalls: [
        { mistake: 'Nhảy thẳng vào gọi LLM API/Agent mà bỏ qua nền tảng Software Engineering & Eval.', fix: 'Luôn thiết lập bộ test định lượng (Golden Set) và hiểu rõ kiến trúc API/Docker ngay từ Module 1.' },
        { mistake: 'Dùng AI cho mọi bài toán kể cả khi Regex hoặc SQL giải quyết nhanh hơn 100 lần.', fix: 'Luôn xây dựng non-AI baseline trước, chỉ dùng AI khi ROI rõ ràng.' },
        { mistake: 'Chỉ đo độ chính xác offline mà quên latency, chi phí token và trải nghiệm người dùng.', fix: 'Gắn đủ 4 chỉ số cho mọi dự án: Quality, Latency (P95), Cost/request, và Safety.' }
      ],
      productionNote: 'Ở môi trường doanh nghiệp, 80% thời gian của AI Engineer nằm ở dữ liệu, đánh giá (eval), tích hợp hệ thống và xử lý edge-case — chỉ khoảng 20% là chọn/chỉnh model.',
      homework: {
        core: 'Hoàn thành bộ 10 câu khảo sát đầu vào, tự vẽ sơ đồ vòng đời cho 1 ý tưởng sản phẩm AI cụ thể (ví dụ: chatbot tra cứu hợp đồng hoặc đếm sản phẩm trên băng chuyền) và tạo repo GitHub cá nhân cho khóa học.',
        bonus: 'Phân tích 3 JD tuyển dụng AI Engineer thực tế trên LinkedIn/ITviec, đối chiếu kỹ năng yêu cầu với 30 buổi học và đánh dấu gap cá nhân.'
      },
      checklist: [
        'Học viên phân biệt chính xác AI Engineer vs ML Engineer vs MLOps',
        'Hoàn thành khảo sát 10 câu & cam kết số giờ học mỗi tuần rõ ràng',
        'Vẽ được AI Lifecycle có vòng lặp Feedback & Evaluation',
        'Khởi tạo xong GitHub repo cho hành trình 30 buổi'
      ],
      interview: [
        { q: 'Sự khác nhau cốt lõi giữa AI Engineer và ML Engineer truyền thống là gì?', a: 'ML Engineer thường tập trung huấn luyện mô hình từ đầu hoặc trên dữ liệu có cấu trúc/ảnh với vòng đời train nặng. AI Engineer tập trung tận dụng Foundation Models (LLM/VLM), thiết kế hệ thống xung quanh model (Context Engineering, RAG, Agent, Guardrails, Eval, Serving) để đưa sản phẩm ra thị trường nhanh, ổn định và tối ưu chi phí.' },
        { q: 'Khi nhận một bài toán kinh doanh mới, bước đầu tiên bạn làm trước khi chọn model là gì?', a: 'Làm rõ bài toán kinh doanh và metric thành công (KPI), kiểm tra xem giải pháp non-AI/heuristic có đủ tốt không, thu thập 50-100 mẫu dữ liệu thực tế làm Golden Eval Set, sau đó mới dựng Baseline đơn giản nhất để làm mốc so sánh.' },
        { q: 'Tại sao nhiều dự án PoC AI rất ấn tượng nhưng thất bại khi lên Production?', a: 'Vì thiếu bộ đánh giá định lượng (eval regression), không kiểm soát latency/cost khi traffic tăng, không xử lý hallucination/edge-cases, thiếu observability (trace log) để debug khi model trả lời sai ngoài thực tế.' }
      ],
      repos: [
        { name: 'amitshekhariitbhu/ai-engineer-roadmap', url: 'https://github.com/amitshekhariitbhu/ai-engineer-roadmap', desc: 'Lộ trình học AI Engineer cập nhật đầy đủ từ cơ bản đến Production.', tag: 'Roadmap' },
        { name: 'dipakkr/awesome-ai-engineering', url: 'https://github.com/dipakkr/awesome-ai-engineering', desc: 'Danh mục tài nguyên, paper, công cụ chọn lọc cho AI Engineering.', tag: 'Awesome List' },
        { name: 'chiphuyen/aie-book', url: 'https://github.com/chiphuyen/aie-book', desc: 'Tài nguyên đi kèm cuốn AI Engineering (Chip Huyen) — kinh thánh về AI Production.', tag: 'Book & Reference' }
      ]
    },
    {
      id: 2,
      title: 'Python cho AI',
      type: 'Thực hành',
      summary: 'Thiết lập môi trường chuẩn công nghiệp với uv, cấu trúc repo Git chuẩn, NumPy vectorization & broadcasting trên ảnh grayscale, Pandas xử lý dữ liệu và benchmark tốc độ.',
      tags: ['python', 'uv', 'numpy', 'pandas', 'git'],
      mindset: {
        core: 'Python chậm ở vòng lặp thuần nhưng cực nhanh khi bạn đẩy phép tính xuống C/C++ thông qua NumPy vectorization. Đồng thời, môi trường tái lập được (reproducible environment với uv + pyproject.toml) là điều kiện sống còn để code chạy giống nhau trên máy bạn, máy đồng đội và server.',
        analogy: 'Vòng lặp `for` trong Python giống như tự tay đi nhặt từng viên gạch một. NumPy vectorization giống như dùng xe nâng bốc cả pallet 1.000 viên gạch trong một thao tác duy nhất.'
      },
      deepDive: {
        points: [
          { label: 'Quản lý môi trường bằng uv', detail: 'uv (viết bằng Rust bởi Astral) thay thế pip/venv/poetry với tốc độ cài đặt nhanh hơn 10-100x, tạo file lock `uv.lock` đảm bảo 100% đồng nhất phiên bản thư viện.' },
          { label: 'Git Workflow chuẩn team', detail: 'Không commit trực tiếp lên `main`; tạo branch `feat/buoi-2-numpy`, dùng `.gitignore` chặn `.venv/`, `.env`, `*.pt`, `__pycache__/`, và mở Pull Request để Mentor review.' },
          { label: 'NumPy Broadcasting & Ảnh Grayscale', detail: 'Ảnh grayscale là ma trận 2D shape `(H, W)` kiểu `uint8` (0–255). Phép toán chuẩn hóa `(img - mean) / std` hoặc tăng độ sáng `np.clip(img + 30, 0, 255)` tận dụng broadcasting mà không tốn vòng lặp.' },
          { label: 'Pandas làm sạch dữ liệu', detail: 'Luôn kiểm tra `df.info()`, `df.isna().sum()`, xử lý missing bằng median/mode theo phân phối và phát hiện outlier bằng IQR hoặc Z-score.' }
        ],
        diagram: `project-ai/
├── pyproject.toml       # Khai báo dependencies chuẩn PEP 621
├── uv.lock              # Khóa phiên bản chính xác cho CI/CD
├── .gitignore           # Bỏ qua .venv, .env, data/raw, checkpoints/
├── src/
│   └── preprocess.py    # Code sạch, tách hàm rõ ràng
├── notebooks/
│   └── 01_eda.ipynb     # Chỉ dùng để khám phá & vẽ biểu đồ
└── tests/
    └── test_preprocess.py`,
        table: {
          caption: 'So sánh công cụ quản lý môi trường Python hiện đại',
          headers: ['Công cụ', 'Tốc độ cài đặt', 'Lockfile chuẩn', 'Khuyến nghị dùng khi nào'],
          rows: [
            ['uv', 'Cực nhanh (10-100x pip)', 'Có (uv.lock)', 'Mặc định cho mọi dự án AI/Python mới hiện nay'],
            ['conda / mamba', 'Trung bình', 'environment.yml', 'Khi cần thư viện C/CUDA hệ thống phức tạp trên HPC'],
            ['pip + venv', 'Chậm', 'Không tự động', 'Chỉ dùng cho script nhỏ hoặc môi trường cũ']
          ]
        }
      },
      codeLab: {
        goal: 'So sánh tốc độ vòng lặp Python thuần vs NumPy vectorization trên phép chuẩn hóa ảnh grayscale 1000x1000 và làm sạch dữ liệu bằng Pandas.',
        filename: 'numpy_pandas_lab.py',
        code: `import time
import numpy as np
import pandas as pd

# 1. Benchmark Python loop vs NumPy vectorization trên ảnh grayscale 1000x1000
rng = np.random.default_rng(42)
img = rng.integers(0, 256, size=(1000, 1000), dtype=np.uint8)

t0 = time.perf_counter()
py_list = img.tolist()
out_py = [[min(255, px + 30) for px in row] for row in py_list]
t_py = time.perf_counter() - t0

t1 = time.perf_counter()
# Chuyển sang int16 trước khi cộng để tránh uint8 overflow (250 + 30 -> 24!)
out_np = np.clip(img.astype(np.int16) + 30, 0, 255).astype(np.uint8)
t_np = time.perf_counter() - t1

print(f"Python loop: {t_py*1000:.2f} ms | NumPy: {t_np*1000:.2f} ms | Speedup: {t_py/t_np:.1f}x")
assert np.array_equal(np.array(out_py, dtype=np.uint8), out_np)

# 2. Pandas: xử lý missing & outlier bằng IQR
df = pd.DataFrame({
    "latency_ms": [120, 135, None, 128, 142, 9500, 130, 125]
})
df["latency_ms"] = df["latency_ms"].fillna(df["latency_ms"].median())
q1, q3 = df["latency_ms"].quantile([0.25, 0.75])
iqr = q3 - q1
clean_df = df[(df["latency_ms"] >= q1 - 1.5 * iqr) & (df["latency_ms"] <= q3 + 1.5 * iqr)]
print("Clean latency rows:", len(clean_df), "| Mean:", round(clean_df["latency_ms"].mean(), 2))`,
        explanations: [
          'img.astype(np.int16) + 30 là mẹo cực quan trọng: cộng trực tiếp trên uint8 sẽ bị tràn số (wrap-around: 240 + 30 = 14) thay vì dừng ở 255.',
          'time.perf_counter() đo thời gian chính xác cao hơn time.time().',
          'Dùng median để fill missing thay vì mean vì cột latency_ms có outlier 9500ms sẽ kéo lệch mean.'
        ],
        expectedOutput: `Python loop: 92.40 ms | NumPy: 1.85 ms | Speedup: 49.9x
Clean latency rows: 7 | Mean: 129.86`
      },
      pitfalls: [
        { mistake: 'Cộng/trừ trực tiếp trên mảng uint8 gây tràn số âm/dương làm hỏng ảnh.', fix: 'Ép kiểu sang float32 hoặc int16/int32 trước khi tính toán, sau đó `np.clip` rồi mới ép về `uint8`.' },
        { mistake: 'Commit cả folder `.venv/` hoặc file dataset vài GB lên GitHub.', fix: 'Luôn cấu hình `.gitignore` ngay từ commit đầu tiên; dữ liệu lớn lưu ở S3/Hugging Face Hub/DVC.' },
        { mistake: 'Dùng `df.iterrows()` trên bảng dữ liệu hàng triệu dòng trong Pandas.', fix: 'Thay bằng phép toán vectorized trên Series/NumPy hoặc Polars khi dữ liệu lớn.' }
      ],
      productionNote: 'Trong Production, luôn cố định random seed (`np.random.default_rng(42)`) và ép dtype rõ ràng (`float32` thay vì `float64`) để giảm 50% RAM khi xử lý tensor lớn.',
      homework: {
        core: 'Khởi tạo repo với `uv init`, cài `numpy pandas matplotlib`, viết script xử lý một tập ảnh grayscale (xoay, cắt crop giữa, chuẩn hóa z-score) bằng 100% NumPy không dùng vòng lặp và vẽ histogram phân phối pixel trước/sau bằng Matplotlib.',
        bonus: 'Thử nghiệm đọc một file CSV >100k dòng, so sánh thời gian lọc & groupby giữa Pandas và Polars.'
      },
      checklist: [
        'Repo có cấu trúc chuẩn, có `.gitignore`, `pyproject.toml`, `uv.lock`',
        'Tạo branch mới và mở Pull Request sạch sẽ (không dính file rác)',
        'Code NumPy không bị lỗi uint8 overflow và có benchmark speedup rõ ràng',
        'Xử lý missing & outlier trong Pandas dùng median/IQR hợp lý'
      ],
      interview: [
        { q: 'Tại sao NumPy vectorization lại nhanh hơn vòng lặp Python thuần hàng chục đến hàng trăm lần?', a: 'Vì mảng NumPy lưu trữ dữ liệu đồng nhất liên tiếp trong bộ nhớ (contiguous memory) và thực thi vòng lặp ở tầng C/C++ đã biên dịch (kèm tối ưu SIMD), loại bỏ chi phí kiểm tra kiểu động (dynamic type checking) của Python interpreter ở từng phần tử.' },
        { q: 'Broadcasting trong NumPy hoạt động theo quy tắc nào?', a: 'NumPy so sánh shape của 2 mảng từ chiều cuối cùng trở về trước: hai chiều tương thích nếu chúng bằng nhau hoặc một trong hai bằng 1. Chiều bằng 1 sẽ được ảo hóa (không copy bộ nhớ thật) để khớp với chiều lớn hơn.' },
        { q: 'Khi xử lý dữ liệu có outlier cực đoan, tại sao nên điền missing value bằng Median thay vì Mean?', a: 'Mean rất nhạy với outlier (một giá trị 9500ms kéo vọt trung bình lên), trong khi Median là giá trị trung vị nên bền vững (robust) trước các điểm ngoại lai.' }
      ],
      repos: [
        { name: 'astral-sh/uv', url: 'https://github.com/astral-sh/uv', desc: 'Trình quản lý package & môi trường Python siêu tốc viết bằng Rust.', tag: 'Tooling' },
        { name: 'rougier/numpy-100', url: 'https://github.com/rougier/numpy-100', desc: '100 bài tập NumPy từ cơ bản đến nâng cao để luyện tư duy vector hóa.', tag: 'Exercises' },
        { name: 'pandas-dev/pandas', url: 'https://github.com/pandas-dev/pandas', desc: 'Thư viện xử lý dữ liệu dạng bảng tiêu chuẩn trong Python.', tag: 'Library' }
      ]
    },
    {
      id: 3,
      title: 'Nền tảng toán học cho Deep Learning',
      type: 'Lý thuyết',
      summary: 'Trực giác Đại số tuyến tính (vector, ma trận, dot product, tensor shape), Xác suất (softmax, cross-entropy), Giải tích (gradient, chain rule) kèm tính tay và đối chiếu NumPy.',
      tags: ['math', 'linear-algebra', 'calculus', 'softmax', 'chain-rule'],
      mindset: {
        core: 'Bạn không cần chứng minh định lý toán học hàn lâm để làm AI Engineer, nhưng bạn BẮT BUỘC phải nhìn thấy "hình học & dòng chảy con số" đằng sau mỗi dòng code: nhân ma trận là xoay/chiếu không gian đặc trưng, Softmax biến điểm số thành xác suất, và Chain Rule cho biết cần chỉnh từng trọng số bao nhiêu để giảm sai số.',
        analogy: 'Huấn luyện mạng nơ-ron giống như đứng trên đỉnh núi mù sương và muốn xuống thung lũng thấp nhất (Loss nhỏ nhất). Gradient là độ dốc dưới chân bạn, còn Chain Rule là cách truyền thông tin độ dốc từ đỉnh núi về từng bước chân của các lớp phía trước.'
      },
      deepDive: {
        points: [
          { label: 'Đại số tuyến tính & Tensor Shape', detail: 'Tích vô hướng (dot product) đo mức độ tương đồng giữa 2 vector (cốt lõi của Cosine Similarity trong RAG và Q·K^T trong Attention). Nhân ma trận `(B, D_in) @ (D_in, D_out) -> (B, D_out)` biến đổi đồng thời cả batch dữ liệu.' },
          { label: 'Xác suất: Softmax & Cross-Entropy', detail: 'Logits (số thực bất kỳ) đi qua Softmax sẽ dương và tổng bằng 1. Cross-Entropy Loss `-log(p_true)` phạt cực nặng khi model tự tin đoán sai (ví dụ `p_true = 0.01` -> loss = 4.6).' },
          { label: 'Giải tích: Gradient & Chain Rule', detail: 'Nếu `L = f(g(w))` thì `dL/dw = (dL/dg) * (dg/dw)`. Backpropagation đơn giản chỉ là áp dụng Chain Rule lặp đi lặp lại từ cuối mạng về đầu mạng, lưu lại các giá trị trung gian từ lượt Forward.' }
        ],
        diagram: `Forward Pass:  x=2.0 --(*w=3.0)--> z=6.0 --(+b=1.0)--> y_hat=7.0 --(y_hat - y)^2, y=5.0--> L=4.0

Backward Pass (Chain Rule):
  dL/dy_hat = 2*(7 - 5) = 4.0
  dL/dz     = dL/dy_hat * 1     = 4.0
  dL/db     = dL/dy_hat * 1     = 4.0
  dL/dw     = dL/dz * x         = 4.0 * 2.0 = 8.0
  Update (lr=0.1): w_new = 3.0 - 0.1 * 8.0 = 2.2`,
        table: {
          caption: 'Ánh xạ Khái niệm Toán học -> Vai trò trực tiếp trong Deep Learning',
          headers: ['Khái niệm toán', 'Công thức trực quan', 'Vai trò trong mạng nơ-ron / LLM'],
          rows: [
            ['Dot Product', String.raw`\(\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{d} a_i b_i\)`, 'Đo độ giống nhau trong Embedding RAG & Self-Attention'],
            ['Matrix Multiply', String.raw`\((B, D) \times (D, H) \rightarrow (B, H)\)`, 'Tầng Linear/Dense chiếu vector sang không gian mới'],
            ['Softmax', String.raw`\(\text{Softmax}(z_i) = \frac{e^{z_i}}{\sum_j e^{z_j}}\)`, 'Chuyển logits thành phân phối xác suất chọn token/class'],
            ['Cross-Entropy', String.raw`\(\mathcal{L} = -\sum_{i} y_i \log(p_i)\)`, 'Hàm mất mát chuẩn cho phân loại & huấn luyện LLM next-token'],
            ['Chain Rule', String.raw`\(\frac{\partial \mathcal{L}}{\partial w} = \frac{\partial \mathcal{L}}{\partial y} \cdot \frac{\partial y}{\partial w}\)`, 'Truyền ngược lỗi (Backpropagation) để cập nhật trọng số']
          ]
        }
      },
      codeLab: {
        goal: 'Đối chiếu phép tính tay Forward + Backward của biểu thức L = (w*x + b - y)^2 và kiểm chứng Softmax ổn định số học (numerically stable) bằng NumPy.',
        filename: 'math_forward_backward.py',
        code: `import numpy as np

# 1. Đối chiếu tính tay Forward + Backward: L = (w*x + b - y)^2
x, y = 2.0, 5.0
w, b = 3.0, 1.0
lr = 0.1

# Forward
z = w * x + b
loss = (z - y) ** 2

# Backward (Chain rule)
dL_dz = 2 * (z - y)
dL_dw = dL_dz * x
dL_db = dL_dz * 1.0

# Kiểm tra bằng Numerical Gradient (đạo hàm xấp xỉ)
eps = 1e-6
num_dL_dw = (((w + eps) * x + b - y) ** 2 - ((w - eps) * x + b - y) ** 2) / (2 * eps)

print(f"Forward: z={z}, loss={loss}")
print(f"Analytic dL/dw={dL_dw:.6f} | Numerical dL/dw={num_dL_dw:.6f}")
print(f"Updated w: {w - lr * dL_dw:.2f}, b: {b - lr * dL_db:.2f}")

# 2. Numerically Stable Softmax (tránh exp(1000) = inf -> NaN)
def stable_softmax(logits: np.ndarray) -> np.ndarray:
    shifted = logits - np.max(logits, axis=-1, keepdims=True)
    exps = np.exp(shifted)
    return exps / np.sum(exps, axis=-1, keepdims=True)

logits = np.array([1000.0, 1001.0, 999.0])
probs = stable_softmax(logits)
print("Stable Softmax:", np.round(probs, 4), "| Sum:", probs.sum())`,
        explanations: [
          'Numerical Gradient `((f(w+eps) - f(w-eps)) / (2*eps))` là kỹ thuật chuẩn để unit-test code backpropagation viết tay.',
          'Trừ đi `np.max(logits)` trong Softmax không làm thay đổi kết quả toán học nhưng chặn hoàn toàn lỗi overflow `exp(1000) = inf`.'
        ],
        expectedOutput: `Forward: z=7.0, loss=4.0
Analytic dL/dw=8.000000 | Numerical dL/dw=8.000000
Updated w: 2.20, b: 0.60
Stable Softmax: [0.2447 0.6652 0.09  ] | Sum: 1.0`
      },
      pitfalls: [
        { mistake: 'Nhầm lẫn giữa nhân từng phần tử (`*` Hadamard) và nhân ma trận (`@` / `np.matmul`).', fix: 'Luôn in `.shape` trước khi nhân và dùng toán tử `@` rõ ràng cho nhân ma trận.' },
        { mistake: 'Tính Softmax hoặc `log(p)` trực tiếp gây `NaN` khi logits lớn hoặc `p = 0`.', fix: 'Luôn trừ `max(logits)` cho Softmax và cộng `1e-12` (hoặc dùng `log_softmax`) cho Cross-Entropy.' },
        { mistake: 'Quên `keepdims=True` khi chuẩn hóa theo trục `axis=-1` dẫn đến broadcasting sai chiều ngầm.', fix: 'Luôn truyền `keepdims=True` khi tính `max`, `sum`, `mean` trước phép chia.' }
      ],
      productionNote: 'Khi debug lỗi `NaN loss` ở Production/Training, 90% nguyên nhân đến từ chia cho 0, `log(0)`, overflow trong `fp16` hoặc learning rate quá lớn.',
      homework: {
        core: 'Tính tay Forward & Backward cho biểu thức 2 biến `L = (sigmoid(w1*x1 + w2*x2 + b) - y)^2`, viết code NumPy kiểm chứng bằng Numerical Gradient với sai số < 1e-6.',
        bonus: 'Cài đặt hàm Cosine Similarity cho 1 query vector và 10.000 document vectors bằng 1 dòng nhân ma trận NumPy và tìm Top-5 gần nhất.'
      },
      checklist: [
        'Giải thích trôi chảy trực giác Dot Product, Softmax, Cross-Entropy, Chain Rule',
        'Tính tay đúng 100% đạo hàm riêng dL/dw và dL/db',
        'Kiểm chứng thành công bằng Numerical Gradient (sai số < 1e-5)',
        'Hiểu và cài đặt được Numerically Stable Softmax'
      ],
      interview: [
        { q: 'Tại sao Cross-Entropy Loss được ưu tiên hơn MSE (Mean Squared Error) cho bài toán phân loại?', a: 'Khi kết hợp với Softmax/Sigmoid, MSE tạo ra bề mặt loss không lồi và gradient rất nhỏ khi model dự đoán sai nhưng tự tin (vùng bão hòa của Sigmoid). Cross-Entropy có đạo hàm gọn `(p - y)` giúp gradient lớn khi đoán sai, hội tụ nhanh và ổn định hơn nhiều.' },
        { q: 'Tại sao cần trừ `max(logits)` khi cài đặt Softmax?', a: 'Để tránh tràn số dấu phẩy động (floating-point overflow) vì `exp(x)` tăng rất nhanh (với float32, `exp(89)` đã vượt ngưỡng thành `inf`, dẫn tới `inf/inf = NaN`). Trừ đi `max(logits)` giữ mọi số mũ <= 0 mà vẫn giữ nguyên tỷ lệ xác suất.' },
        { q: 'Dot Product liên quan thế nào tới Cosine Similarity trong Vector Search (RAG)?', a: 'Cosine Similarity chính là Dot Product của hai vector đã chuẩn hóa về độ dài đơn vị (L2-normalized). Vì vậy nhiều Vector DB chuẩn hóa vector ngay lúc index để lúc query chỉ cần dùng phép nhân Dot Product siêu nhanh.' }
      ],
      repos: [
        { name: 'karpathy/micrograd', url: 'https://github.com/karpathy/micrograd', desc: 'Autograd engine ~100 dòng Python kinh điển của Andrej Karpathy giải thích Chain Rule & Backprop.', tag: 'Must-Study' },
        { name: '3b1b/manim', url: 'https://github.com/3b1b/manim', desc: 'Engine trực quan hóa Toán học của 3Blue1Brown (series Essence of Linear Algebra & Calculus).', tag: 'Visualization' }
      ]
    },
    {
      id: 4,
      title: 'Kỹ năng phần mềm cho AI',
      type: 'Thực hành',
      summary: 'Xây REST API dự đoán bằng FastAPI + Pydantic, quản lý secret qua .env, viết unit test với Pytest TestClient, đóng gói Multi-stage Dockerfile & docker-compose.',
      tags: ['fastapi', 'pydantic', 'pytest', 'docker', 'security'],
      mindset: {
        core: 'Một AI model chưa có API, chưa có validation, chưa có test và chưa đóng gói Docker thì chỉ là một bài tập trên máy cá nhân. Kỹ năng Software Engineering giúp hệ thống AI của bạn không bị sập khi người dùng gửi input rác và có thể deploy lên bất kỳ server nào chỉ với 1 lệnh.',
        analogy: 'Model AI là động cơ xe hơi; FastAPI là vô-lăng và bảng điều khiển; Pydantic là hệ thống cảm biến chặn đổ nhầm nhiên liệu; còn Docker là container tiêu chuẩn giúp chở chiếc xe đi bất kỳ cảng nào trên thế giới mà không bị hỏng hóc.'
      },
      deepDive: {
        points: [
          { label: 'FastAPI + Pydantic v2', detail: 'Tự động sinh tài liệu Swagger UI (`/docs`), kiểm tra kiểu dữ liệu input/output nghiêm ngặt (chặn text rỗng, quá dài, sai kiểu) trước khi đưa vào model tốn GPU/tiền API.' },
          { label: 'Quản lý cấu hình & Secret (.env)', detail: 'Tuyệt đối không hardcode API key vào source code. Dùng `pydantic-settings` hoặc `python-dotenv` đọc từ biến môi trường và cung cấp file `.env.example`.' },
          { label: 'Testing với Pytest & TestClient', detail: 'Kiểm thử tự động endpoint `/health`, `/predict`, trường hợp input lỗi (422) và auth sai (401) trước khi deploy.' },
          { label: 'Multi-stage Dockerfile', detail: 'Tách stage `builder` (cài compiler/dependencies) và stage `runtime` (chỉ copy `.venv` & code, chạy bằng non-root user) giúp giảm dung lượng image 50-70% và tăng bảo mật.' }
        ],
        diagram: `Client (curl / Web / Mobile)
      |  POST /predict (JSON + X-API-Key)
      v
[FastAPI + Pydantic Validation] ---> (422 nếu sai schema / 401 nếu sai key)
      |
      v
[Inference Service / Model]
      |
      v
[JSON Response + Latency ms]  <--- Đóng gói trong Multi-stage Docker Container`,
        table: {
          caption: 'So sánh Dockerfile thông thường vs Multi-stage Dockerfile cho AI Service',
          headers: ['Tiêu chí', 'Single-stage Dockerfile', 'Multi-stage Dockerfile (Chuẩn Prod)'],
          rows: [
            ['Kích thước Image', 'Lớn (1.5GB - 4GB, dính gcc/build tools)', 'Gọn nhẹ hơn 50-70%'],
            ['Bảo mật (Attack Surface)', 'Chạy bằng root, còn nhiều tool thừa', 'Chạy bằng non-root user, tối giản gói hệ thống'],
            ['Tốc độ Deploy / Cold Start', 'Kéo image chậm trên Cloud', 'Pull & khởi động container nhanh rõ rệt']
          ]
        }
      },
      codeLab: {
        goal: 'Xây dựng FastAPI service có xác thực API key qua biến môi trường, Pydantic validation, kèm Pytest unit test và Multi-stage Dockerfile.',
        filename: 'app/main.py & Dockerfile',
        code: `# --- app/main.py ---
import os, time
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="AI Sentiment Service", version="1.0.0")
API_KEY = os.getenv("SERVICE_API_KEY", "dev-secret-key")

class PredictRequest(BaseModel):
    text: str = Field(..., min_length=2, max_length=500, description="Văn bản cần phân loại")

class PredictResponse(BaseModel):
    label: str
    score: float
    latency_ms: float

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/predict", response_model=PredictResponse)
def predict(payload: PredictRequest, x_api_key: str = Header(default="")):
    if x_api_key != API_KEY:
        raise HTTPException(status_code=401, detail="Invalid API key")
    t0 = time.perf_counter()
    positive_words = {"tốt", "tuyệt", "nhanh", "đẹp", "hay"}
    tokens = set(payload.text.lower().split())
    is_pos = len(tokens & positive_words) > 0
    return PredictResponse(
        label="POSITIVE" if is_pos else "NEGATIVE",
        score=0.91 if is_pos else 0.78,
        latency_ms=round((time.perf_counter() - t0) * 1000, 3),
    )

# --- tests/test_api.py ---
# from fastapi.testclient import TestClient
# from app.main import app
# client = TestClient(app)
# def test_predict_ok():
#     r = client.post("/predict", json={"text": "Sản phẩm rất tốt"}, headers={"x-api-key": "dev-secret-key"})
#     assert r.status_code == 200 and r.json()["label"] == "POSITIVE"

# --- Dockerfile (Multi-stage) ---
# FROM python:3.11-slim AS builder
# WORKDIR /app
# COPY requirements.txt .
# RUN pip install --no-cache-dir --prefix=/install -r requirements.txt
#
# FROM python:3.11-slim AS runtime
# RUN useradd -m appuser
# WORKDIR /app
# COPY --from=builder /install /usr/local
# COPY app ./app
# USER appuser
# EXPOSE 8000
# CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        explanations: [
          'Field(min_length=2, max_length=500) ngăn chặn payload rác hoặc payload quá dài gây tốn RAM/token.',
          'Endpoint `/health` bắt buộc phải có để Docker/Kubernetes/Render kiểm tra container còn sống hay không.',
          'USER appuser trong stage runtime tránh chạy container với quyền root.'
        ],
        expectedOutput: `$ pytest -q
..                                                               [100%]
2 passed in 0.21s

$ curl -X POST http://localhost:8000/predict -H "Content-Type: application/json" -H "x-api-key: dev-secret-key" -d '{"text":"Dịch vụ rất tốt và nhanh"}'
{"label":"POSITIVE","score":0.91,"latency_ms":0.042}`
      },
      pitfalls: [
        { mistake: 'Load model nặng bên trong hàm route `/predict` khiến mỗi request phải load lại model.', fix: 'Load model 1 lần duy nhất lúc startup bằng `lifespan` context manager của FastAPI.' },
        { mistake: 'Chạy hàm CPU/GPU-bound đồng bộ bên trong `async def` làm block toàn bộ event loop.', fix: 'Dùng `def` thường (FastAPI tự đẩy vào threadpool) hoặc đẩy sang worker queue riêng.' },
        { mistake: 'Hardcode API key và push lên public GitHub repo (bot sẽ quét mất trong vài phút).', fix: 'Dùng `.env` + `.gitignore`, và dùng `docker-compose.yml` truyền `env_file: .env`.' }
      ],
      productionNote: 'Luôn thêm giới hạn request body, timeout, structured logging (JSON log) và healthcheck cho mọi container AI service.',
      homework: {
        core: 'Hoàn thiện FastAPI service trên kèm `docker-compose.yml`, tối thiểu 4 unit tests bằng `pytest` (health, happy path, sai API key 401, input rỗng 422), chạy `docker compose up --build` và chụp ảnh test qua Swagger UI `/docs`.',
        bonus: 'Thêm middleware tự động gắn `X-Request-ID` và log thời gian xử lý cho từng request.'
      },
      checklist: [
        'FastAPI có Pydantic validation & Swagger UI hoạt động trơn tru',
        'Không hardcode secret; có `.env.example` và `.gitignore` chặn `.env`',
        'Pytest pass 100% các case 200, 401, 422',
        'Multi-stage Dockerfile build thành công, chạy bằng non-root user'
      ],
      interview: [
        { q: 'Trong FastAPI, khi nào nên khai báo endpoint là `async def` và khi nào dùng `def`?', a: 'Dùng `async def` khi gọi tác vụ I/O bất đồng bộ (như `httpx.AsyncClient` gọi LLM API hoặc async DB driver). Dùng `def` thường khi chạy tác vụ blocking/CPU-bound (như inference PyTorch/OpenCV đồng bộ) để FastAPI chạy nó trong threadpool mà không block event loop chính.' },
        { q: 'Lợi ích của Multi-stage Docker build cho ứng dụng AI là gì?', a: 'Tách biệt môi trường biên dịch (có gcc, build-essential, cache pip) khỏi môi trường chạy thật, giúp giảm mạnh kích thước image, giảm lỗ hổng bảo mật và tăng tốc độ kéo image khi auto-scale trên Cloud.' },
        { q: 'Làm thế nào để tránh load lại model nặng mỗi khi nhận request trong FastAPI?', a: 'Sử dụng `lifespan` event handler của FastAPI để load model 1 lần khi server khởi động, lưu vào `app.state.model`, và giải phóng bộ nhớ GPU/RAM sạch sẽ khi server tắt.' }
      ],
      repos: [
        { name: 'fastapi/fastapi', url: 'https://github.com/fastapi/fastapi', desc: 'Framework web Python hiện đại, chuẩn mực cho xây dựng AI/ML REST APIs.', tag: 'Framework' },
        { name: 'pydantic/pydantic', url: 'https://github.com/pydantic/pydantic', desc: 'Thư viện data validation siêu tốc (core Rust), nền tảng của FastAPI & Structured Output.', tag: 'Validation' },
        { name: 'docker/awesome-compose', url: 'https://github.com/docker/awesome-compose', desc: 'Bộ mẫu Docker Compose chuẩn công nghiệp cho Python/FastAPI/Redis/Postgres.', tag: 'DevOps' }
      ]
    }
  ]
};
