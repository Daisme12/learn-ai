export const module7 = {
  id: 7,
  shortTitle: 'Capstone & Career',
  title: 'Dự án cuối khóa & Định hướng nghề nghiệp',
  description: 'Thiết kế Design Doc & MVP cho Capstone thực chiến doanh nghiệp, hoàn thiện Eval + Deploy Public + README ấn tượng, tối ưu CV/Portfolio và Mock Interview 10 câu chốt hạ.',
  lessons: [
    {
      id: 28,
      title: 'Dự án cuối khóa: Thiết kế & MVP',
      type: 'Thực hành',
      summary: '5 đề bài Capstone chuẩn thực chiến doanh nghiệp (kết hợp CV + LLM + RAG + Agent), mẫu Design Doc (Problem, Architecture, Data Flow, Metrics, Risks), Mentor review và checklist MVP end-to-end.',
      tags: ['capstone', 'design-doc', 'mvp', 'architecture'],
      mindset: {
        core: 'Kỹ sư AI cấp Senior/Principal KHÔNG BAO GIỜ nhảy vào code ngay ngày đầu tiên. Họ viết một bản **Design Doc 2 trang** làm rõ bài toán, kiến trúc, thước đo thành công và rủi ro trước, rồi dựng **MVP chạy được end-to-end trong 48 giờ** rồi mới tối ưu dần.',
        analogy: 'Design Doc giống như bản vẽ kết cấu trước khi đổ móng nhà; MVP giống như khung nhà thô có điện nước chạy được ngay — giúp bạn kiểm chứng sớm toàn bộ luồng dữ liệu thay vì mất 2 tuần làm giao diện đẹp nhưng backend không nối được.'
      },
      deepDive: {
        points: [
          { label: '5 đề bài Capstone chuẩn doanh nghiệp', detail: '(1) Trợ lý pháp lý/hợp đồng doanh nghiệp (Hybrid RAG + Citation + Guardrails + Langfuse); (2) Hệ thống kiểm lỗi/đếm hàng thông minh đa phương thức (YOLO/ONNX + VLM giải thích + Agent báo cáo SQL); (3) AI Support Agent đa kênh cho E-commerce (LangGraph + SQL Read-only + RAG Chính sách + HITL hoàn tiền); (4) Trợ lý phân tích tài liệu tài chính/BCTC (Docling Table Parse + RAG + Chart Agent); (5) Fine-tuned Small LLM (Qwen2.5-3B QLoRA) bóc tách hóa đơn/CV tiếng Việt chạy tự host siêu rẻ.' },
          { label: 'Cấu trúc Design Doc chuẩn Google/BigTech', detail: 'Gồm 5 mục ngắn gọn: (1) Problem & Non-goals (làm gì và KHÔNG làm gì); (2) System Architecture & Data Flow; (3) Tech Stack & Trade-offs; (4) Evaluation Metrics & Targets (Quality, P95 Latency, Cost); (5) Risks, Security & Mitigation.' },
          { label: 'Nguyên tắc dựng MVP (Vertical Slice)', detail: 'Ưu tiên thông luồng từ Input -> Core AI -> Output -> 1 Eval Script chạy được trước khi làm đẹp UI hay tối ưu tốc độ.' }
        ],
        diagram: `[Design Doc Review (Mentor 1-1)]
           │
           ▼
[Vertical Slice MVP (48h): Input -> Core AI -> API -> Basic UI]
           │
           ▼
[Golden Test Set (30+ cases) -> Baseline Metrics]
           │
           ▼
[Iterate: Improve Quality / Latency / Guardrails -> Buổi 29 Deploy]`,
        table: {
          caption: 'So sánh 5 đề bài Capstone mẫu theo tổ hợp kỹ năng khoe được trên CV',
          headers: ['Đề bài Capstone', 'Kỹ năng nổi bật', 'Metric ăn điểm trên CV'],
          rows: [
            ['1. Enterprise Legal/Doc RAG', 'Docling, Qdrant Hybrid, BGE-Rerank, RAGAS, Langfuse', 'Recall@5 >= 90%, Faithfulness >= 0.92, P95 < 2.5s'],
            ['2. Multimodal CV + Agent', 'YOLO11 ONNX, OpenCV, VLM, LangGraph, MCP', '30+ FPS ONNX, mAP@50 >= 0.88, tự sinh báo cáo'],
            ['3. E-commerce Support Agent', 'LangGraph, SQL Read-only, HITL, Guardrails, Redis', 'Resolution rate >= 85%, 0% SQL/Injection bypass'],
            ['4. Financial Report Analyst', 'Table Parsing, Hybrid RAG, Code/SQL Tool, DeepEval', 'Độ chính xác trích xuất số liệu >= 95%'],
            ['5. Domain Fine-tuned LLM', 'Unsloth QLoRA, Eval Before/After, vLLM/Ollama', 'Giảm 85% chi phí token, JSON valid 98% trên 3B model']
          ]
        }
      },
      codeLab: {
        goal: 'Template chuẩn `DESIGN_DOC.md` để học viên điền và gửi Mentor review trước khi bắt tay code MVP.',
        filename: 'DESIGN_DOC.md',
        code: `# DESIGN DOC: [Tên Dự Án Capstone]
- **Tác giả:** [Tên học viên] | **Reviewer:** Mentor 1-1 | **Trạng thái:** Draft / Approved

## 1. Problem Statement & Non-Goals
- **Bài toán:** [Mô tả nỗi đau thực tế của người dùng/doanh nghiệp trong 3 câu]
- **Non-Goals (Không làm ở MVP):** [VD: Chưa làm thanh toán thật, chưa hỗ trợ đa ngôn ngữ ngoài tiếng Việt]

## 2. Architecture & Data Flow
- Offline Pipeline: [Nguồn dữ liệu -> Parse -> Chunk -> Embed -> Vector DB / Train]
- Online Pipeline: [User -> FastAPI (Rate Limit + Guardrail) -> Core AI -> Langfuse -> Response]

## 3. Evaluation Metrics & Success Criteria
| Metric | Target MVP | Cách đo |
|---|---|---|
| Quality (Recall@5 / Faithfulness / mAP) | >= 0.85 | Golden Set 30 mẫu (RAGAS / Ultralytics) |
| P95 Latency | <= 3.0s | Benchmark 50 requests + Langfuse |
| Cost / 1,000 requests | <= $1.00 | Token accounting log |
| Safety (Red-team pass rate) | >= 95% | 10 kịch bản Injection/PII |

## 4. Risks & Mitigation
1. **Hallucination / Sai số liệu:** Áp dụng score threshold + inline citation bắt buộc.
2. **Chi phí API tăng đột biến:** Cài Redis cache + Rate limit 10 req/phút/IP + Hard budget cap.`,
        explanations: [
          'Mục **Non-Goals** cực kỳ quan trọng để tránh scope creep (ôm đồm quá nhiều tính năng rồi không kịp hoàn thành).',
          'Bảng **Success Criteria** ép bạn định nghĩa số liệu thành công ngay từ đầu thay vì làm xong rồi mới nghĩ cách đo.'
        ],
        expectedOutput: `# Output kỳ vọng cuối Buổi 28:
1. File DESIGN_DOC.md đã được Mentor ký duyệt (Approved) trên Pull Request.
2. Nhánh git feat/mvp chạy được end-to-end trên localhost (API + UI + 1 test pass).`
      },
      pitfalls: [
        { mistake: 'Ôm đồm làm quá nhiều tính năng phụ (đăng nhập OAuth, giao diện siêu cầu kỳ) mà lõi AI hoạt động tệ.', fix: 'Dành 70% thời gian cho lõi AI, dữ liệu, Eval và Guardrails; giữ UI sạch gọn bằng Streamlit/Gradio hoặc Next.js tối giản.' },
        { mistake: 'Không xây Golden Test Set từ đầu nên đến Buổi 29 không có số liệu để viết vào README.', fix: 'Tạo tối thiểu 20–30 mẫu test ngay trong tuần làm MVP.' },
        { mistake: 'Sao chép nguyên tutorial YouTube làm dự án Capstone (nhà tuyển dụng nhìn là nhận ra ngay).', fix: 'Dùng dữ liệu thực tế tại Việt Nam, giải quyết bài toán cụ thể có đo lường trước/sau rõ ràng.' }
      ],
      productionNote: 'Trong buổi phỏng vấn AI Engineer, việc bạn trình bày được một bản Design Doc có phân tích trade-off (tại sao chọn Qdrant thay vì FAISS, tại sao chọn Hybrid Search) sẽ ghi điểm ngang tầm Senior.',
      homework: {
        core: 'Hoàn thiện `DESIGN_DOC.md` cho đề bài Capstone đã chọn, mở PR để Mentor review, sau đó code xong bản MVP chạy được end-to-end trên local kèm tối thiểu 20 mẫu Golden Test Set.',
        bonus: 'Chuẩn bị thêm bộ dữ liệu baseline để so sánh giữa cách làm đơn giản (Naive) và kiến trúc cải tiến của bạn.'
      },
      checklist: [
        'Design Doc đủ 4 phần rõ ràng, có Non-Goals và bảng Target Metrics',
        'Kiến trúc hợp lý, không over-engineering thừa thãi',
        'MVP chạy được end-to-end không lỗi crash trên máy local',
        'Đã có Golden Test Set (>=20 mẫu) sẵn sàng cho bước Eval ở Buổi 29'
      ],
      interview: [
        { q: 'Hãy trình bày kiến trúc dự án AI bạn tâm đắc nhất và 1 quyết định trade-off quan trọng nhất bạn đã đưa ra.', a: 'Trả lời theo cấu trúc STAR + Architecture: Nêu bài toán -> Sơ đồ luồng chính -> Trade-off cụ thể (VD: chọn thêm BGE-Reranker tốn thêm 120ms latency nhưng tăng Recall@3 từ 71% lên 91%, bù lại dùng Redis cache giảm P95 chung) -> Kết quả đo đạc định lượng.' },
        { q: 'Làm thế nào để xác định phạm vi MVP cho một dự án AI mới trong 1-2 tuần?', a: 'Chọn 1 luồng người dùng cốt lõi nhất (Vertical Slice), liệt kê rõ Non-Goals, dùng công cụ managed/pre-trained trước để chứng minh giá trị kinh doanh và xây bộ Golden Eval Set làm kim chỉ nam cho các vòng cải tiến tiếp theo.' },
        { q: 'Nếu dự án của bạn phải scale gấp 100 lần lượng người dùng hiện tại, điểm nghẽn (bottleneck) đầu tiên sẽ nằm ở đâu?', a: 'Chỉ rõ từng nút thắt theo kiến trúc thực tế: Rate limit của LLM API (cần multi-provider/vLLM), độ trễ đồng bộ của FastAPI (cần async/worker queue Celery/Redis), và dung lượng RAM của Vector DB (cần scalar quantization & sharding).' }
      ],
      repos: [
        { name: 'eugeneyan/applied-ml', url: 'https://github.com/eugeneyan/applied-ml', desc: 'Tổng hợp bài viết kiến trúc & Design Doc thực chiến từ các công ty công nghệ hàng đầu.', tag: 'System Design' },
        { name: 'NirDiamant/RAG_Techniques', url: 'https://github.com/NirDiamant/RAG_Techniques', desc: 'Kho kỹ thuật RAG nâng cao từ cơ bản đến Production để tham khảo cho Capstone.', tag: 'RAG Patterns' }
      ]
    },
    {
      id: 29,
      title: 'Dự án cuối khóa: Hoàn thiện & Deploy',
      type: 'Thực hành',
      summary: 'Hoàn thiện tính năng cốt lõi, chạy bộ Eval tự động đo chất lượng, deploy public ổn định, viết README.md ấn tượng cho nhà tuyển dụng và kịch bản quay video demo 3 phút súc tích.',
      tags: ['deploy', 'readme', 'portfolio', 'demo-video', 'eval-report'],
      mindset: {
        core: 'Nhà tuyển dụng và Hiring Manager chỉ dành trung bình **45 giây** để xem GitHub repo của bạn. Một `README.md` có sơ đồ kiến trúc, bảng metric trước/sau, link live demo và video 3 phút sẽ biến repo của bạn thành "thỏi nam châm" hút lời mời phỏng vấn.',
        analogy: 'Code giỏi mà README sơ sài giống như cửa hàng có món ăn ngon nhất phố nhưng tắt đèn và không treo biển hiệu — không ai bước vào để biết bạn giỏi đến đâu.'
      },
      deepDive: {
        points: [
          { label: 'Chốt hạ Quality & Operations', detail: 'Chạy toàn bộ bộ Eval (RAGAS/DeepEval/mAP), bật Langfuse tracing, kiểm tra lại Guardrails, Rate Limit, và đảm bảo URL public không bị lỗi 500 hay lộ secret.' },
          { label: 'Cấu trúc README.md chinh phục Hiring Manager', detail: '1. Tiêu đề + Badges + Link Live Demo + GIF/Video 3 phút; 2. Bài toán giải quyết; 3. Sơ đồ kiến trúc; 4. Bảng Evaluation Metrics (Baseline vs Final); 5. Hướng dẫn chạy nhanh `docker compose up` trong 3 lệnh; 6. Bài học & Hướng phát triển.' },
          { label: 'Kịch bản quay Video Demo 3 phút (180 giây)', detail: '0:00–0:30: Bài toán & giá trị thực tế; 0:30–1:30: Demo live luồng chính + edge case (chống bịa đặt / guardrails); 1:30–2:20: Show kiến trúc + bảng Eval cải thiện + Langfuse trace; 2:20–3:00: Tóm tắt tác động & cách chạy local.' }
        ],
        diagram: `GitHub Capstone Repository
├── README.md           # Banner + Architecture + Eval Table + Live Link + 3-min Video
├── DESIGN_DOC.md       # Tư duy thiết kế hệ thống chuẩn Senior
├── docker-compose.yml  # 1 lệnh chạy trọn bộ local
├── src/                # Code sạch, tách module rõ ràng
├── eval/               # Golden Set + Script Eval + Kết quả JSON
└── .github/workflows/  # CI xanh tự động chạy pytest`,
        table: {
          caption: 'So sánh README trung bình vs README đạt chuẩn phỏng vấn AI Engineer',
          headers: ['Thành phần', 'README thông thường (Bị bỏ qua)', 'README chuẩn Principal (Gây ấn tượng mạnh)'],
          rows: [
            ['Đầu trang', 'Chỉ có tên dự án và dòng `pip install`', 'Mô tả giá trị 2 câu + Link Live Demo + Ảnh/GIF giao diện'],
            ['Bằng chứng năng lực', 'Không có số liệu, chỉ liệt kê công nghệ', 'Bảng so sánh Baseline vs Final (Recall, F1, P95 Latency, Cost/1k req)'],
            ['Tư duy kỹ thuật', 'Không có sơ đồ', 'Sơ đồ kiến trúc Mermaid/PNG + link `DESIGN_DOC.md` + báo cáo Red-team']
          ]
        }
      },
      codeLab: {
        goal: 'Template `README.md` chuẩn tuyển dụng để học viên áp dụng trực tiếp vào GitHub repository của Capstone Project.',
        filename: 'CAPSTONE_README_TEMPLATE.md',
        code: `# 🚀 [Tên Dự Án] — Production AI System

[![CI](https://img.shields.io/badge/CI-passing-brightgreen)]() [![Live Demo](https://img.shields.io/badge/Demo-Live-blue)](https://your-live-url.com) [![Video](https://img.shields.io/badge/Demo_Video-3_min-red)](https://loom.com/your-video)

> **Tóm tắt:** Hệ thống [RAG / Agent / CV] giải quyết bài toán [X], giúp [giảm Y% thời gian / tăng Z% độ chính xác], chạy ổn định ở Production với đầy đủ Eval, Guardrails và Observability.

## 1. Kiến trúc hệ thống (Architecture)
*(Chèn ảnh hoặc sơ đồ Mermaid kiến trúc tổng thể tại đây)*

## 2. Kết quả đánh giá (Evaluation & Benchmarks)
Đo trên Golden Test Set gồm **50 câu hỏi thực tế** (bao gồm 10 câu ngoài phạm vi & 10 kịch bản Red-team):

| Phiên bản | Recall@5 | Faithfulness | P95 Latency | Chi phí / 1k req | Red-team Pass |
|---|---|---|---|---|---|
| v1: Naive Baseline | 0.68 | 0.74 | 3.8s | $1.40 | 40% |
| **v2: Hybrid + Rerank + Cache + Guardrails** | **0.92 (+24%)** | **0.94 (+20%)** | **1.9s (-50%)** | **$0.62 (-56%)** | **100%** |

## 3. Chạy nhanh trong 60 giây (Quickstart)
\`\`\`bash
cp .env.example .env   # Điền API key của bạn
docker compose up --build
# Mở http://localhost:8000/docs (API) hoặc http://localhost:8501 (UI)
\`\`\``,
        explanations: [
          'Bảng so sánh `v1: Naive Baseline` vs `v2: Production` là chi tiết giá trị nhất vì chứng minh bạn biết đo lường và tối ưu hệ thống bằng dữ liệu thật.',
          'Khối Quickstart 3 dòng giúp bất kỳ reviewer nào cũng tự chạy thử được repo của bạn.'
        ],
        expectedOutput: `# Nghiệm thu cuối Buổi 29:
- URL Live Demo hoạt động mượt, có HTTPS
- GitHub Repo có CI xanh, README chuẩn bảng metric & sơ đồ
- Video demo 3 phút rõ tiếng, sắc nét, đi thẳng vào giá trị kỹ thuật`
      },
      pitfalls: [
        { mistake: 'Video demo dài 15 phút, mở đầu bằng 3 phút nói vòng vo hoặc show từng dòng code nhàm chán.', fix: 'Giữ chặt đúng 3 phút (Loom/OBS), mở đầu ngay bằng màn hình demo thật và bảng metric.' },
        { mistake: 'Để repo public dính file `.env`, key cá nhân hoặc file rác `.DS_Store`, `__pycache__`.', fix: 'Kiểm tra lịch sử git (`git log -p`) và dọn sạch repo trước khi gửi cho nhà tuyển dụng.' },
        { mistake: 'Live demo chết khi nhà tuyển dụng bấm vào (do hết credit API hoặc container crash).', fix: 'Kiểm tra lại healthcheck, đặt hard cap hợp lý và cung cấp sẵn chế độ fallback hoặc video demo ngay đầu README.' }
      ],
      productionNote: 'Ghim (Pin) repo Capstone này lên vị trí #1 trên trang cá nhân GitHub của bạn và viết 1 bài chia sẻ ngắn về hành trình tối ưu metric trên LinkedIn để tăng độ nhận diện với nhà tuyển dụng.',
      homework: {
        core: 'Hoàn thiện Deploy Public dự án Capstone, chạy xong bộ Eval đầy đủ điền vào bảng metric trong `README.md`, và quay hoàn chỉnh video demo 3 phút gửi Mentor chấm duyệt.',
        bonus: 'Viết thêm 1 bài technical blog ngắn (Medium/Substack/LinkedIn) chia sẻ kiến trúc và những lỗi thực chiến bạn đã gặp & sửa trong dự án.'
      },
      checklist: [
        'Live Demo public chạy ổn định, phản hồi nhanh, không lỗi 500',
        'Bộ Eval tự động chạy tái lập được và số liệu trong README trung thực 100%',
        'README.md có đủ sơ đồ kiến trúc, bảng Baseline vs Final, hướng dẫn Quickstart',
        'Video demo đúng ~3 phút, trình bày tự tin, súc tích và rõ ràng'
      ],
      interview: [
        { q: 'Trong dự án Capstone, điểm nào bạn tự hào nhất và nếu có thêm 2 tuần bạn sẽ cải thiện gì?', a: 'Nêu 1 kết quả định lượng rõ ràng nhất (VD: tăng Recall@5 thêm 24% và giảm 50% P95 latency). Với 2 tuần tới, nêu cải tiến mang tính Production thực tế (VD: thêm Semantic Caching, tự động cập nhật pipeline khi có tài liệu mới, hoặc A/B testing online).' },
        { q: 'Bạn đã gặp bug nào khó nhất trong quá trình deploy dự án lên Cloud và xử lý ra sao?', a: 'Kể 1 bug thật (VD: tràn RAM do load model embedding nặng trên container 512MB, hoặc SSE bị buffer trên proxy), trình bày cách đọc log khoanh vùng, giải pháp sửa và bài học rút ra.' },
        { q: 'Làm sao bạn chứng minh con số 0.94 Faithfulness trong README là đáng tin cậy?', a: 'Giải thích rõ cấu trúc Golden Test Set (không rò rỉ dữ liệu train/prompt), mã nguồn script eval công khai ngay trong thư mục `eval/` có thể chạy lại bất cứ lúc nào, và đã đối chiếu chéo thủ công với người thật trên một tập mẫu.' }
      ],
      repos: [
        { name: 'othneildrew/Best-README-Template', url: 'https://github.com/othneildrew/Best-README-Template', desc: 'Mẫu README chuyên nghiệp giúp trình bày dự án GitHub cực kỳ gọn đẹp.', tag: 'Portfolio' },
        { name: 'github/gitignore', url: 'https://github.com/github/gitignore', desc: 'Kho mẫu `.gitignore` chuẩn cho Python/Docker/OS giúp repo luôn sạch bong.', tag: 'Git Hygiene' }
      ]
    },
    {
      id: 30,
      title: 'Định hướng nghề nghiệp AI Engineer',
      type: 'Thực hành',
      summary: 'Tối ưu CV & GitHub Portfolio nhấn mạnh metric/impact, lập bản đồ phát triển sau khóa học theo 3 nhánh chuyên sâu (LLM/Agent, CV/Applied ML, MLOps/AI Infra) và Mock Interview tổng hợp 10 câu chốt hạ.',
      tags: ['career', 'cv', 'portfolio', 'mock-interview', 'roadmap'],
      mindset: {
        core: 'CV mạnh không liệt kê công nghệ kiểu "Biết PyTorch, LangChain, Docker". CV mạnh viết theo công thức **XYZ của Google**: "Đã xây dựng [X], đo bằng [Y metric/tác động], bằng cách sử dụng [Z kỹ thuật]". Kết thúc 30 buổi mới là vạch xuất phát của hành trình AI Engineer chuyên nghiệp!',
        analogy: 'Phỏng vấn AI Engineer giống như buổi làm việc chung đầu tiên với đồng đội tương lai: họ không tìm người học thuộc định nghĩa, mà tìm người biết đặt câu hỏi làm rõ bài toán, phân tích trade-off bình tĩnh và sẵn sàng chịu trách nhiệm với sản phẩm.'
      },
      deepDive: {
        points: [
          { label: 'Tối ưu CV chuẩn AI Engineer (1 trang sắc nét)', detail: 'Đưa 2–3 dự án thực chiến (Capstone + CV/NLP) lên đầu nếu bạn chuyển ngành; mỗi gạch đầu dòng gắn con số cụ thể (Recall, F1, mAP, FPS, Latency P95, % giảm chi phí token). Gắn link trực tiếp tới GitHub, Live Demo và Video 3 phút.' },
          { label: '3 nhánh chuyên sâu sau khóa học (6–12 tháng tới)', detail: '(1) **LLM & Agent Engineer**: sâu về Agentic Workflows, Eval Automation, MCP, Context Engineering, Multi-modal Apps; (2) **CV & Applied ML Engineer**: sâu về TensorRT/DeepStream, Edge AI, Fine-tuning VLM, Synthetic Data; (3) **MLOps & AI Infrastructure**: sâu về Kubernetes GPU, vLLM/SGLang scaling, Distributed Training (DeepSpeed/FSDP), Ray.' },
          { label: 'Kịch bản Mock Interview 10 câu chốt hạ (45–60 phút)', detail: 'Chia 4 vòng mini: 2 câu ML/DL nền tảng -> 3 câu RAG/LLM/Agent thực chiến -> 3 câu System Design & Production (Scaling, Cost, Safety) -> 2 câu Behavioral & Review dự án Capstone.' }
        ],
        diagram: `             [Hoàn thành 30 Buổi AI Engineer 1-1]
                             │
        ┌────────────────────┼────────────────────┐
        ▼                    ▼                    ▼
[LLM / Agent Track]  [CV / Applied ML]   [MLOps / AI Infra]
 • LangGraph / MCP    • TensorRT / Edge   • K8s + GPU Cluster
 • Eval / Guardrails  • VLM / Video AI    • vLLM / SGLang Scale
 • Fine-tune QLoRA    • Synthetic Data    • CI/CD & Observability`,
        table: {
          caption: 'Cách viết lại gạch đầu dòng CV từ yếu -> mạnh (Công thức XYZ)',
          headers: ['Viết yếu (Bị loại vòng CV)', 'Viết mạnh (Lọt thẳng vòng phỏng vấn)'],
          rows: [
            ['Xây dựng chatbot RAG dùng LangChain và Qdrant.', 'Xây hệ thống Enterprise RAG (Qdrant Hybrid + BGE-Reranker) đạt Recall@5 92% (+24%) & Faithfulness 0.94 trên 50 mẫu Golden Set, giảm 50% P95 latency nhờ Redis Cache.'],
            ['Train model YOLO nhận diện biển số xe.', 'Fine-tune YOLO11s trên 800 ảnh tự gán nhãn đạt mAP@50 91.4%, xuất ONNX Runtime tăng tốc 2.8x (38 FPS trên CPU) và đóng gói API Docker.'],
            ['Biết dùng Docker và Langfuse.', 'Thiết lập CI/CD GitHub Actions (Pytest + DeepEval) và Langfuse Tracing + Guardrails, chặn 100% kịch bản Prompt Injection/PII ở buổi Red-Teaming.']
          ]
        },
        extraBlock: {
          title: 'Bộ 10 câu hỏi Mock Interview chốt hạ (Mentor hỏi - Học viên trả lời trong 45 phút)',
          items: [
            '1. Giải thích ngắn gọn Data Leakage và cách bạn kiểm tra để chắc chắn pipeline của mình không bị rò rỉ dữ liệu?',
            '2. Khi nào nên dùng PhoBERT/ResNet fine-tune thay vì gọi LLM/VLM API?',
            '3. Tại sao Self-Attention có độ phức tạp O(N^2) và KV Cache giúp tăng tốc pha nào của LLM?',
            '4. Hệ thống RAG của bạn đang bị hallucination nặng — hãy nêu quy trình từng bước bạn khoanh vùng và xử lý?',
            '5. So sánh Prompting vs RAG vs QLoRA Fine-tuning: đưa ví dụ cụ thể cho từng lựa chọn?',
            '6. Khi thiết kế một AI Agent có quyền truy vấn database và gửi email, bạn cài đặt những lớp bảo vệ nào?',
            '7. Giải thích sự khác nhau giữa PagedAttention và Static Batching trong vLLM?',
            '8. Nếu hóa đơn LLM API tháng này bất ngờ tăng gấp 3 lần, bạn kiểm tra gì trước tiên và tối ưu bằng những cách nào?',
            '9. Thiết kế nhanh (System Design 10 phút): Chatbot CSKH 50.000 người dùng/ngày, yêu cầu P95 < 2s và không rò rỉ dữ liệu khách hàng.',
            '10. Kể về một lần mô hình/hệ thống AI của bạn hoạt động tệ hơn kỳ vọng — bạn đã tìm ra nguyên nhân và sửa như thế nào?'
          ]
        }
      },
      codeLab: {
        goal: 'Script kiểm tra nhanh chất lượng hồ sơ ứng tuyển (CV + GitHub Portfolio Readiness Audit) trước khi bắt đầu nộp đơn.',
        filename: 'career_readiness_audit.py',
        code: `checklist = {
    "CV 1 trang viết theo công thức XYZ có metric định lượng": True,
    "GitHub Pin tối thiểu 3 repo chất lượng (Capstone #1)": True,
    "Capstone có Live Demo URL + Video 3 phút + Design Doc": True,
    "Có bảng Eval (Baseline vs Final) & CI xanh trên GitHub": True,
    "Đã luyện Mock Interview 10 câu + System Design 10 phút": True,
    "Đã chọn rõ 1 nhánh chuyên sâu cho 6 tháng tới": True,
}

score = sum(checklist.values())
total = len(checklist)
print(f"Career Readiness Score: {score}/{total} ({score/total*100:.0f}%)")
for item, ok in checklist.items():
    print(f"  [{'PASS' if ok else 'TODO'}] {item}")
if score == total:
    print("\nSẴN SÀNG ỨNG TUYỂN AI ENGINEER! Chúc bạn chinh phục offer mơ ước!")`,
        explanations: [
          'Dùng script này làm buổi tổng kết nghiệm thu cuối khóa giữa Mentor và Học viên ở Buổi 30.',
          'Bất kỳ mục nào còn `TODO` sẽ được Mentor chốt deadline hoàn thiện trong 3 ngày sau buổi học.'
        ],
        expectedOutput: `Career Readiness Score: 6/6 (100%)
  [PASS] CV 1 trang viết theo công thức XYZ có metric định lượng
  ...
SẴN SÀNG ỨNG TUYỂN AI ENGINEER! Chúc bạn chinh phục offer mơ ước!`
      },
      pitfalls: [
        { mistake: 'Đợi cảm thấy "biết hết mọi thứ về AI" rồi mới đi phỏng vấn (Imposter Syndrome).', fix: 'Nộp đơn sớm vào 5–10 vị trí phù hợp ngay sau Buổi 30 — mỗi buổi phỏng vấn thật là một bài học vô giá giúp bạn điều chỉnh nhanh hơn.' },
        { mistake: 'Liệt kê 20 công nghệ trên CV nhưng khi bị hỏi sâu vào 1 công nghệ (như Qdrant hay LoRA) lại không trả lời được.', fix: 'Chỉ đưa vào CV những gì bạn đã tự tay code và giải thích được tận gốc.' },
        { mistake: 'Học lan man theo tin tức AI mỗi ngày mà không đi sâu vào 1 nhánh chuyên môn.', fix: 'Chọn 1 trong 3 nhánh chuyên sâu (LLM/Agent, CV, hoặc AI Infra) và đào sâu thực chiến trong 6 tháng tiếp theo.' }
      ],
      productionNote: 'Hãy tiếp tục duy trì thói quen "Build in Public": mỗi tháng hoàn thiện 1 bài toán nhỏ hoặc 1 đóng góp open-source và chia sẻ bài học kèm số liệu thật — cơ hội nghề nghiệp sẽ tự tìm tới bạn.',
      homework: {
        core: 'Hoàn thiện bản CV cuối cùng (1 trang chuẩn XYZ), cập nhật GitHub Profile README + Pin 3 repo tốt nhất, và nộp bản tự đánh giá sau buổi Mock Interview 10 câu cùng kế hoạch hành động 90 ngày tới.',
        bonus: 'Ứng tuyển thực tế 5 vị trí AI Engineer phù hợp và gửi lại Mentor review các câu hỏi bạn gặp trong buổi phỏng vấn thật đầu tiên.'
      },
      checklist: [
        'CV chuẩn 1 trang, mọi gạch đầu dòng dự án đều có metric định lượng',
        'GitHub Profile gọn đẹp, Pin dự án Capstone có Live Demo & Video 3 phút',
        'Vượt qua buổi Mock Interview 10 câu (>=7/10 điểm) với tư duy System Design rõ ràng',
        'Chốt được nhánh chuyên sâu và kế hoạch 90 ngày sau khóa học'
      ],
      interview: [
        { q: 'Bạn cập nhật kiến thức trong ngành AI thay đổi quá nhanh như thế nào?', a: 'Tập trung vào các nguyên lý bền vững (Toán, System Design, Eval, Distributed Inference) thay vì chạy theo mọi framework mới; đọc các blog kỹ thuật gốc (Anthropic, OpenAI, vLLM, Chip Huyen, Eugene Yan) và tự kiểm chứng bằng mini-benchmark nhỏ trên bài toán thật.' },
        { q: 'Nếu công ty giao bạn một bài toán AI hoàn toàn mới chưa ai làm trong team, tuần đầu tiên bạn làm gì?', a: 'Ngày 1-2: gặp stakeholder chốt KPI và thu thập dữ liệu thật; Ngày 3: dựng Golden Eval Set 30–50 mẫu + viết Design Doc ngắn; Ngày 4-5: dựng Baseline đơn giản nhất chạy end-to-end lấy số liệu mốc rồi mới lên kế hoạch lặp cải tiến.' },
        { q: 'Câu hỏi ngược lại nào bạn nên hỏi Nhà tuyển dụng / Tech Lead ở cuối buổi phỏng vấn AI Engineer?', a: 'Hỏi các câu thể hiện tư duy Production: "Hiện tại team đang đánh giá chất lượng (eval) và theo dõi lỗi của các hệ thống AI trên Production như thế nào?" hoặc "Thách thức lớn nhất về dữ liệu hay latency mà team muốn giải quyết trong 6 tháng tới là gì?".' }
      ],
      repos: [
        { name: 'chiphuyen/ml-interviews-book', url: 'https://github.com/chiphuyen/ml-interviews-book', desc: 'Tài liệu ôn tập phỏng vấn Machine Learning & AI Engineering kinh điển của Chip Huyen.', tag: 'Interview Prep' },
        { name: 'chiphuyen/machine-learning-systems-design', url: 'https://github.com/chiphuyen/machine-learning-systems-design', desc: 'Bộ case study ML/AI System Design thực chiến cho vòng phỏng vấn Senior.', tag: 'System Design' },
        { name: 'amitshekhariitbhu/ai-engineer-roadmap', url: 'https://github.com/amitshekhariitbhu/ai-engineer-roadmap', desc: 'Bản đồ phát triển dài hạn sau khóa học cho các nhánh chuyên sâu AI Engineer.', tag: 'Career Roadmap' }
      ]
    }
  ]
};
