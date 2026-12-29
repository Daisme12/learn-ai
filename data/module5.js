export const module5 = {
  id: 5,
  shortTitle: 'RAG & AI Agents',
  title: 'Ứng dụng LLM: RAG và AI Agents',
  description: 'Context Engineering, kiến trúc RAG doanh nghiệp (Hybrid Search + Reranking + Citation), đánh giá RAGAS/DeepEval, tư duy AI Agent (ReAct/MCP) và xây Agent đa công cụ với LangGraph.',
  lessons: [
    {
      id: 18,
      title: 'Context Engineering và RAG',
      type: 'Lý thuyết',
      summary: 'Few-shot, system prompt, giảm hallucination, Embedding, Vector DB & HNSW, Chunking, Hybrid Search (BM25 + Dense), Reranking, Citation và ma trận Prompting vs RAG vs Fine-tuning.',
      tags: ['rag', 'hnsw', 'hybrid-search', 'reranking', 'context-engineering'],
      mindset: {
        core: '80% lỗi của hệ thống RAG ("LLM bịa chuyện" hoặc "trả lời sai") KHÔNG PHẢI lỗi của LLM, mà là lỗi của RETRIEVAL (tìm sai đoạn văn bản hoặc cắt chunk làm đứt mất ngữ cảnh). RAG giỏi bắt đầu từ dữ liệu sạch, chunking thông minh và Hybrid Search + Reranking.',
        analogy: 'RAG giống như cho thí sinh đi thi "được mở sách giáo khoa" (Open-book exam). Nếu mục lục (Vector Index) làm tốt và tìm đúng trang sách (Retrieval + Rerank), học sinh trung bình (LLM nhỏ) vẫn trả lời chính xác 100% kèm số trang trích dẫn (Citation).'
      },
      deepDive: {
        points: [
          { label: 'Embedding & Vector Database (HNSW)', detail: 'Embedding biến văn bản thành vector ngữ nghĩa (VD: 768 hoặc 1536 chiều). Thuật toán HNSW (Hierarchical Navigable Small World) xây đồ thị đa tầng giúp tìm kiếm gần đúng (ANN) trong hàng triệu vector chỉ mất vài mili-giây thay vì duyệt tuyến tính.' },
          { label: 'Chiến lược Chunking', detail: 'Không cắt mù theo số ký tự cố định. Ưu tiên Recursive/Markdown/Semantic chunking theo tiêu đề mục, có overlap (10-15%) và ĐÍNH KÈM METADATA (tên file, số trang, chương, ngày cập nhật) vào từng chunk.' },
          { label: 'Hybrid Search (BM25 + Dense) & Reranking', detail: 'Dense vector giỏi hiểu ý nghĩa đồng nghĩa ("đau đầu" ~ "nhức đầu"), nhưng kém ở mã sản phẩm/tên riêng ("SKU-9942A", "Điều 14.2"). Hybrid Search kết hợp BM25 (từ khóa chính xác) + Dense Vector qua RRF (Reciprocal Rank Fusion), sau đó dùng Cross-Encoder Reranker (BGE-Reranker/Cohere) chấm lại Top-20 lấy Top-5 chính xác nhất.' },
          { label: 'Inline Citation & Abstention', detail: 'Ép LLM gắn trích dẫn `[1]`, `[2]` ứng với chunk nguồn và chỉ dẫn rõ: nếu ngữ cảnh không có thông tin, BẮT BUỘC trả lời "Không tìm thấy trong tài liệu".' }
        ],
        diagram: `User Query ──▶ [Query Rewrite]
                     │
          ┌──────────┴──────────┐
          ▼                     ▼
   [BM25 Sparse]         [Dense Vector (HNSW)]
          │                     │
          └──────────┬──────────┘
                     ▼
        [RRF Fusion (Top-20 Candidates)]
                     │
                     ▼
        [Cross-Encoder Reranker (Top-5)]
                     │
                     ▼
   [LLM + System Prompt + Grounded Context] ──▶ Answer + Inline Citations [1][2]`,
        table: {
          caption: 'Ma trận quyết định: Khi nào dùng Prompting vs RAG vs Fine-tuning?',
          headers: ['Phương pháp', 'Ưu điểm chính', 'Nhược điểm', 'Khi nào nên chọn'],
          rows: [
            ['Prompt Engineering', 'Nhanh nhất, không cần hạ tầng dữ liệu', 'Giới hạn context, không có tri thức nội bộ lớn', 'Bước Baseline đầu tiên cho mọi bài toán'],
            ['RAG (Retrieval)', 'Cập nhật dữ liệu tức thời, có trích nguồn, giảm hallucination', 'Phức tạp ở pipeline ingest/chunk/retrieval', 'Tra cứu tài liệu doanh nghiệp, luật, sản phẩm thay đổi thường xuyên'],
            ['Fine-tuning (LoRA)', 'Học văn phong, format phức tạp, rút gọn prompt, giảm latency', 'Tốn công chuẩn bị data, không phù hợp nhồi kiến thức hay đổi', 'Cần tuân thủ format/giọng điệu đặc thù hoặc tối ưu model nhỏ tự host']
          ]
        }
      },
      codeLab: {
        goal: 'Cài đặt thuật toán Reciprocal Rank Fusion (RRF) kết hợp kết quả tìm kiếm từ khóa (BM25) và ngữ nghĩa (Dense Vector) chỉ bằng Python thuần.',
        filename: 'hybrid_rrf_demo.py',
        code: `def reciprocal_rank_fusion(ranked_lists: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}
    for docs in ranked_lists:
        for rank, doc_id in enumerate(docs, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)

# Giả lập kết quả truy vấn "Chính sách hoàn tiền đơn hàng SKU-8821"
bm25_top = ["doc_sku_8821", "doc_refund_policy", "doc_shipping"]
dense_top = ["doc_refund_policy", "doc_faq_return", "doc_sku_8821"]

fused = reciprocal_rank_fusion([bm25_top, dense_top], k=60)
print("Hybrid Search (RRF) ranking:")
for doc_id, score in fused:
    print(f"  {doc_id:20s} -> score={score:.5f}")`,
        explanations: [
          'Công thức RRF `1 / (k + rank)` với `k=60` không cần chuẩn hóa điểm số khác thang đo giữa BM25 và Cosine Similarity.',
          'Tài liệu xuất hiện ở thứ hạng cao trong CẢ hai bộ tìm kiếm (`doc_refund_policy` và `doc_sku_8821`) sẽ tự động leo lên top đầu.'
        ],
        expectedOutput: `Hybrid Search (RRF) ranking:
  doc_refund_policy    -> score=0.03252
  doc_sku_8821         -> score=0.03226
  doc_faq_return       -> score=0.01613
  doc_shipping         -> score=0.01587`
      },
      pitfalls: [
        { mistake: 'Dùng Fine-tuning để nhồi tài liệu nội bộ thay đổi hàng tuần của công ty.', fix: 'Dùng RAG cho tri thức động; chỉ dùng Fine-tuning cho hành vi, phong cách hoặc tác vụ chuyên biệt.' },
        { mistake: 'Chỉ dùng Dense Vector search khiến người dùng tìm mã hợp đồng/tên sản phẩm chính xác bị trượt.', fix: 'Luôn dùng Hybrid Search (BM25 + Dense) + Reranking ở Production.' },
        { mistake: 'Bỏ quên việc lọc quyền truy cập (Access Control / ACL) theo phòng ban khi retrieve.', fix: 'Lưu `department`/`role` trong metadata của Vector DB và bắt buộc filter theo quyền user trước khi đưa vào LLM.' }
      ],
      productionNote: 'Trong RAG doanh nghiệp, bước Ingestion (parse bảng biểu PDF phức tạp bằng Docling/LlamaParse/Unstructured) thường quyết định tới 50% chất lượng cuối cùng — "Garbage PDF parse in, Garbage answer out".',
      homework: {
        core: 'Vẽ sơ đồ kiến trúc RAG hoàn chỉnh cho 1 bài toán doanh nghiệp (bao gồm cả luồng Offline Ingestion và Online Query + Security Filter), giải thích rõ kích thước chunk, overlap, embedding model và reranker bạn chọn.',
        bonus: 'Phân tích 3 trường hợp thực tế nơi RAG thuần vẫn thất bại (ví dụ: câu hỏi tổng hợp toàn bộ 1000 tài liệu như "Đếm tổng doanh thu năm ngoái") và đề xuất cách giải quyết (Text-to-SQL / Tool).'
      },
      checklist: [
        'Giải thích rõ cơ chế HNSW và lý do cần Hybrid Search',
        'Phân biệt Bi-Encoder (Embedding) vs Cross-Encoder (Reranker)',
        'Áp dụng đúng ma trận Prompting vs RAG vs Fine-tuning',
        'Thiết kế đầy đủ metadata & quyền truy cập trong kiến trúc RAG'
      ],
      interview: [
        { q: 'Sự khác nhau giữa Bi-Encoder (Embedding) và Cross-Encoder (Reranker) trong RAG là gì?', a: 'Bi-Encoder mã hóa Query và Document độc lập thành 2 vector để tìm kiếm cực nhanh trên hàng triệu tài liệu (pre-computed). Cross-Encoder đưa cả cặp `[Query, Doc]` vào chung Transformer để chú ý chéo từng token nên chính xác hơn nhiều, nhưng chậm — vì thế chỉ dùng để xếp hạng lại Top-20 từ Bi-Encoder.' },
        { q: 'Khi nào chọn RAG và khi nào chọn Fine-tuning?', a: 'Chọn RAG khi cần bổ sung kiến thức mới/thay đổi liên tục, cần trích dẫn nguồn minh bạch và kiểm soát phân quyền dữ liệu. Chọn Fine-tuning khi cần model học định dạng đầu ra phức tạp, giọng điệu riêng, ngôn ngữ chuyên ngành sâu hoặc giảm chi phí prompt dài.' },
        { q: 'Làm sao xử lý bảng biểu (tables) và hình ảnh trong file PDF khi xây RAG?', a: 'PyPDF thuần sẽ làm nát cấu trúc bảng. Cần dùng parser nhận diện layout như `Docling`, `Unstructured` hoặc VLM để chuyển bảng sang Markdown/HTML giữ nguyên hàng cột, sau đó lưu tóm tắt bảng làm vector tìm kiếm nhưng đưa nguyên bảng Markdown vào context cho LLM.' }
      ],
      repos: [
        { name: 'qdrant/qdrant', url: 'https://github.com/qdrant/qdrant', desc: 'Vector Database viết bằng Rust hỗ trợ Hybrid Search (Dense + Sparse) & payload filtering cực mạnh.', tag: 'Vector DB' },
        { name: 'DS4SD/docling', url: 'https://github.com/DS4SD/docling', desc: 'Công cụ parse PDF/DOCX/Tables sang Markdown siêu sạch từ IBM Research cho RAG.', tag: 'Document Parsing' },
        { name: 'FlagOpen/FlagEmbedding', url: 'https://github.com/FlagOpen/FlagEmbedding', desc: 'Họ model BGE-M3 (Embedding đa ngôn ngữ cực tốt cho tiếng Việt) & BGE-Reranker.', tag: 'Embedding & Rerank' }
      ]
    },
    {
      id: 19,
      title: 'Xây dựng RAG End-to-End',
      type: 'Thực hành',
      summary: 'Code trọn bộ pipeline: Ingest PDF/web, chunking có overlap + metadata, embedding & index vào Qdrant, retrieval + reranking, sinh câu trả lời bắt buộc inline citation, chống bịa đặt & UI Streamlit.',
      tags: ['qdrant', 'streamlit', 'citation', 'end-to-end-rag'],
      mindset: {
        core: 'Một ứng dụng RAG đáng tin cậy phải làm được 2 việc song song: (1) Trả lời đúng kèm nguồn `[source, page]` có thể click kiểm chứng; (2) Dũng cảm từ chối trả lời khi điểm tương đồng quá thấp thay vì tự bịa.',
        analogy: 'Inline Citation giống như bài báo khoa học có chú thích `[1]` sau mỗi luận điểm — người đọc không cần tin mù quáng vào AI mà có thể kiểm tra ngay đoạn gốc trong 2 giây.'
      },
      deepDive: {
        points: [
          { label: 'Chunking có Overlap & Metadata', detail: 'Mỗi chunk lưu kèm `{doc_name, page, chunk_id, text}` để hiển thị trích dẫn rõ ràng trên giao diện.' },
          { label: 'Qdrant Local In-Memory / Docker', detail: 'Qdrant hỗ trợ chế độ `QdrantClient(":memory:")` hoặc lưu thẳng ra đĩa `path="./qdrant_db"` — học viên chạy ngay không cần cài server phức tạp, lên Production chỉ đổi sang URL Qdrant server.' },
          { label: 'Ngưỡng từ chối (Confidence Gate)', detail: 'Nếu điểm rerank/cosine cao nhất < ngưỡng (VD: `0.35`), trả về ngay câu từ chối mà không cần gọi LLM — vừa chống hallucination vừa tiết kiệm 100% tiền token!' },
          { label: 'Giao diện Chatbot Streamlit', detail: 'Dùng `st.chat_message`, `st.session_state` giữ lịch sử hội thoại, và `st.expander("Nguồn trích dẫn")` hiển thị đoạn văn gốc ứng với `[1]`, `[2]`.' }
        ],
        diagram: `PDF / Markdown Files
   │
   ▼ [Chunking: size=500 chars, overlap=80 + Metadata]
   ▼ [Embedding Model (BGE-M3 / OpenAI / SentenceTransformers)]
   ▼ [Upsert vào Qdrant Collection]
   │
User Question ──▶ [Qdrant Top-K Search] ──▶ [Score Threshold / Rerank]
                                                     │
                   (Score < 0.35 -> Từ chối) ◀───────┤
                                                     ▼
                                    [LLM Prompt ép Inline Citation [1][2]]
                                                     │
                                                     ▼
                                    [Streamlit Chat UI + Source Expander]`,
        table: {
          caption: 'So sánh Qdrant vs pgvector cho dự án RAG',
          headers: ['Tiêu chí', 'Qdrant', 'PostgreSQL + pgvector'],
          rows: [
            ['Tốc độ & tính năng Vector', 'Chuyên dụng (Rust), Hybrid Sparse+Dense, Quantization sẵn', 'Tốt cho < vài triệu vector, đủ dùng cho đa số SME'],
            ['Vận hành', 'Thêm 1 service container (hoặc Qdrant Cloud)', 'Dùng chung Postgres sẵn có của công ty, join SQL dễ dàng'],
            ['Khuyến nghị', 'Dự án RAG chuyên sâu, scale lớn, cần Hybrid Search mạnh', 'Team đã dùng Postgres và muốn tối giản hạ tầng']
          ]
        }
      },
      codeLab: {
        goal: 'Pipeline RAG End-to-End chạy ngay được với Qdrant in-memory, chunking có overlap + metadata, ngưỡng chống bịa đặt và prompt ép trích dẫn nguồn `[1]`.',
        filename: 'rag_pipeline_qdrant.py',
        code: `import uuid
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct
import numpy as np

# 1. Chunking có overlap & metadata
def chunk_text(text: str, source: str, page: int, size: int = 240, overlap: int = 50):
    chunks, start = [], 0
    while start < len(text):
        piece = text[start : start + size].strip()
        if piece:
            chunks.append({"text": piece, "source": source, "page": page})
        start += size - overlap
    return chunks

# 2. Fake embedding (thay bằng SentenceTransformer("BAAI/bge-m3") hoặc OpenAI Embeddings)
def embed(texts: list[str], dim: int = 64) -> list[list[float]]:
    vecs = []
    for t in texts:
        rng = np.random.default_rng(abs(hash(t.lower()[:20])) % (2**32))
        v = rng.standard_normal(dim)
        vecs.append((v / np.linalg.norm(v)).tolist())
    return vecs

# 3. Khởi tạo Qdrant in-memory & Index tài liệu
qdrant = QdrantClient(":memory:")
qdrant.create_collection("kb", vectors_config=VectorParams(size=64, distance=Distance.COSINE))

docs = chunk_text(
    "Chính sách nghỉ phép năm 2026: Nhân viên chính thức có 14 ngày phép/năm. "
    "Ngày phép chưa dùng được chuyển tối đa 5 ngày sang quý 1 năm sau.",
    source="HR_Policy_2026.pdf", page=3
)
vectors = embed([d["text"] for d in docs])
qdrant.upsert(
    "kb",
    points=[PointStruct(id=str(uuid.uuid4()), vector=v, payload=d) for v, d in zip(vectors, docs)],
)

# 4. Retrieval + Guardrail Prompt với Inline Citation
def build_grounded_prompt(query: str, hits: list, min_score: float = 0.2):
    valid = [h for h in hits if h.score >= min_score]
    if not valid:
        return None  # Chặn gọi LLM -> trả lời không tìm thấy
    ctx = "\n".join(
        f"[{i}] (Nguồn: {h.payload['source']}, trang {h.payload['page']}): {h.payload['text']}"
        for i, h in enumerate(valid, 1)
    )
    return (
        "Chỉ trả lời dựa trên NGỮ CẢNH dưới đây. Mọi ý phải kèm trích dẫn [1], [2]. "
        "Nếu không đủ thông tin, hãy nói 'Tôi không tìm thấy thông tin trong tài liệu'.\n\n"
        f"NGỮ CẢNH:\n{ctx}\n\nCÂU HỎI: {query}"
    )

hits = qdrant.query_points("kb", query=embed(["Chính sách nghỉ phép"])[0], limit=3).points
print(build_grounded_prompt("Nhân viên có bao nhiêu ngày phép?", hits, min_score=-1.0))`,
        explanations: [
          'Cấu trúc `payload={"text": ..., "source": ..., "page": ...}` lưu trực tiếp trong Qdrant giúp trả về đầy đủ trích dẫn mà không cần join thêm DB khác.',
          'Kiểm tra `if not valid: return None` là hàng rào bảo vệ chống hallucination cực rẻ và hiệu quả.'
        ],
        expectedOutput: `Chỉ trả lời dựa trên NGỮ CẢNH dưới đây. Mọi ý phải kèm trích dẫn [1], [2]. Nếu không đủ thông tin, hãy nói 'Tôi không tìm thấy thông tin trong tài liệu'.

NGỮ CẢNH:
[1] (Nguồn: HR_Policy_2026.pdf, trang 3): Chính sách nghỉ phép năm 2026: Nhân viên chính thức có 14 ngày phép/năm...

CÂU HỎI: Nhân viên có bao nhiêu ngày phép?`
      },
      pitfalls: [
        { mistake: 'Dùng khác Embedding Model lúc Index và lúc Query (hoặc quên chuẩn hóa vector) khiến kết quả tìm kiếm hoàn toàn ngẫu nhiên.', fix: 'Lưu tên & phiên bản Embedding Model vào metadata của Collection và kiểm tra khi khởi động.' },
        { mistake: 'Chunk quá nhỏ (50 chữ) làm mất ngữ cảnh, hoặc quá to (2000 chữ) làm loãng vector ngữ nghĩa.', fix: 'Bắt đầu với 300–500 tokens, overlap 10–15%, rồi tối ưu bằng bộ Eval ở Buổi 20.' },
        { mistake: 'Không loại bỏ chunk trùng lặp (deduplication) khi ingest lại tài liệu đã cập nhật.', fix: 'Tạo ID quyết định bằng hash `(source_id + chunk_index)` để upsert ghi đè sạch sẽ.' }
      ],
      productionNote: 'Để chatbot trả lời tốt các câu hỏi nối tiếp ("Còn trường hợp thực tập sinh thì sao?"), cần thêm bước **Contextual Query Rewriting** dùng LLM viết lại câu hỏi độc lập trước khi đem đi search Vector DB.',
      homework: {
        core: 'Hoàn thiện ứng dụng RAG End-to-End bằng Streamlit + Qdrant (lưu trên đĩa) + `BAAI/bge-m3` (hoặc OpenAI Embedding) cho phép upload ít nhất 2 file PDF tiếng Việt, hỏi đáp có trích dẫn `[1]`, `[2]` và từ chối đúng khi hỏi câu ngoài tài liệu.',
        bonus: 'Tích hợp thêm Reranker (`BAAI/bge-reranker-v2-m3`) và chế độ Query Rewriting cho hội thoại nhiều lượt.'
      },
      checklist: [
        'Ingest & chunk PDF sạch sẽ có overlap và đầy đủ metadata (tên file, trang)',
        'Lưu index bền vững trong Qdrant (hoặc pgvector) và truy vấn nhanh',
        'Câu trả lời bắt buộc có inline citation `[1]` khớp với nguồn hiển thị',
        'Từ chối đúng khi hỏi thông tin không có trong tài liệu (không bịa đặt)'
      ],
      interview: [
        { q: 'Xử lý thế nào khi người dùng hỏi câu nối tiếp nhiều lượt (multi-turn) trong hệ thống RAG?', a: 'Nếu đem nguyên câu "Còn mức phạt thì sao?" đi search Vector DB sẽ thất bại vì thiếu chủ ngữ. Cần thêm bước Query Condensation/Rewriting: dùng LLM nhẹ kết hợp lịch sử 3-5 lượt chat gần nhất viết lại thành câu truy vấn độc lập đầy đủ ngữ cảnh trước khi retrieve.' },
        { q: 'Làm thế nào để cập nhật một tài liệu đã thay đổi nội dung trong Vector DB mà không tạo ra dữ liệu rác cũ?', a: 'Gắn `document_id` vào metadata của mọi chunk thuộc tài liệu đó. Khi tài liệu cập nhật, xóa toàn bộ points có `document_id` cũ (hoặc dùng versioning) rồi mới upsert bộ chunks mới.' },
        { q: 'Parent-Document Retrieval (Small-to-Big Chunking) là kỹ thuật gì?', a: 'Ta embed và tìm kiếm trên các chunk nhỏ (150-200 tokens) để vector sắc nét, khớp chính xác câu hỏi; nhưng khi gửi cho LLM lại lấy toàn bộ đoạn cha lớn hơn (parent chunk ~800 tokens) bao quanh nó để LLM có đủ ngữ cảnh trả lời.' }
      ],
      repos: [
        { name: 'qdrant/qdrant-client', url: 'https://github.com/qdrant/qdrant-client', desc: 'Python SDK chính thức của Qdrant (hỗ trợ in-memory, local disk & cloud).', tag: 'Vector DB' },
        { name: 'streamlit/streamlit', url: 'https://github.com/streamlit/streamlit', desc: 'Xây dựng ứng dụng web Chatbot RAG tương tác nhanh chóng bằng Python.', tag: 'Web UI' },
        { name: 'run-llama/llama_index', url: 'https://github.com/run-llama/llama_index', desc: 'Framework chuyên sâu cho Data Ingestion, Chunking & Advanced RAG.', tag: 'RAG Framework' }
      ]
    },
    {
      id: 20,
      title: 'Đánh giá ứng dụng LLM',
      type: 'Thực hành',
      summary: 'Thiết kế Golden Test Set chuẩn, đo chất lượng Retrieval (Recall@k, MRR) và Generation bằng LLM-as-a-Judge với RAGAS/DeepEval, thiết lập regression test tự động.',
      tags: ['eval', 'ragas', 'deepeval', 'mrr', 'recall-at-k', 'llm-as-a-judge'],
      mindset: {
        core: '"Vibe check" (gõ thử 3 câu thấy có vẻ ổn) là kẻ thù số 1 của AI Engineer. Không có bộ Eval tự động, bạn không bao giờ biết việc đổi chunk size, sửa prompt hay đổi model là đang làm hệ thống TỐT LÊN hay TỆ ĐI.',
        analogy: 'Golden Test Set + RAGAS/DeepEval giống như bộ kiểm thử tự động (unit/integration test) trong kỹ thuật phần mềm — hễ bạn sửa 1 dòng prompt mà làm Faithfulness tụt từ 0.92 xuống 0.78, hệ thống báo đỏ ngay lập tức.'
      },
      deepDive: {
        points: [
          { label: 'Thiết kế Golden Test Set (30–100 mẫu)', detail: 'Mỗi mẫu gồm: `question`, `ground_truth_answer`, `expected_doc_ids`, và gắn tag phân loại: câu dễ (factoid), câu tổng hợp nhiều đoạn (multi-hop), câu ngoài phạm vi (unanswerable để test chống bịa).' },
          { label: 'Đo tầng Retrieval (Nhanh, 0 đồng API)', detail: '`Recall@k` (tài liệu đúng có lọt vào Top-k không?) và `MRR` (Mean Reciprocal Rank — tài liệu đúng đứng ở vị trí thứ mấy, đứng #1 được 1.0, đứng #2 được 0.5).' },
          { label: 'Đo tầng Generation (LLM-as-a-Judge)', detail: 'Dùng RAGAS hoặc DeepEval đo 3 chỉ số cốt lõi: (1) `Faithfulness` (câu trả lời có hoàn toàn bám sát context không — phát hiện hallucination); (2) `Answer Relevance` (có trả lời đúng trọng tâm câu hỏi không); (3) `Context Precision` (các chunk lấy lên có bị nhiễu không).' },
          { label: 'Regression Testing tự động', detail: 'Lưu kết quả mỗi lần chạy vào JSON/CSV kèm `git_commit`, `chunk_size`, `model` để so sánh diff giữa các phiên bản.' }
        ],
        diagram: `Golden Test Set (50 Q&A + Expected Docs)
          │
          ▼
    [Run RAG Pipeline]
          │
    ┌─────┴─────────────────────────────┐
    ▼                                   ▼
[Retrieval Metrics (Deterministic)]  [Generation Metrics (LLM-as-a-Judge)]
 • Recall@5 >= 0.85                   • Faithfulness >= 0.90
 • MRR >= 0.70                        • Answer Relevance >= 0.85
    │                                   │
    └─────┬─────────────────────────────┘
          ▼
  [CI Gate: PASS / FAIL Regression Report]`,
        table: {
          caption: 'Chẩn đoán lỗi hệ thống RAG từ bảng điểm Eval',
          headers: ['Recall@5', 'Faithfulness', 'Chẩn đoán nguyên nhân', 'Hướng sửa ưu tiên'],
          rows: [
            ['Thấp (<0.7)', 'Cao', 'Tầng Retrieval tìm sai tài liệu', 'Cải thiện Chunking, Hybrid Search (BM25+Dense), Reranker'],
            ['Cao (>0.9)', 'Thấp (<0.8)', 'Tìm đúng nguồn nhưng LLM tự bịa thêm', 'Siết System Prompt, giảm temperature=0, đổi LLM mạnh hơn'],
            ['Cao (>0.9)', 'Cao (>0.9)', 'Hệ thống khỏe mạnh!', 'Tối ưu tiếp Latency (cache) và Chi phí (model nhỏ hơn)']
          ]
        }
      },
      codeLab: {
        goal: 'Viết script đánh giá Retrieval (Recall@k, MRR) hoàn toàn deterministic + khung kiểm thử regression tự động kiểu DeepEval/RAGAS.',
        filename: 'eval_rag_regression.py',
        code: `import json

def eval_retrieval(samples: list[dict], k: int = 5) -> dict:
    recalls, rrs = [], []
    for s in samples:
        gold = set(s["expected_docs"])
        retrieved = s["retrieved_docs"][:k]
        hit = any(doc in gold for doc in retrieved)
        recalls.append(1.0 if hit else 0.0)
        rr = 0.0
        for rank, doc in enumerate(retrieved, start=1):
            if doc in gold:
                rr = 1.0 / rank
                break
        rrs.append(rr)
    return {
        f"recall@{k}": round(sum(recalls) / len(recalls), 4),
        "mrr": round(sum(rrs) / len(rrs), 4),
    }

# Mẫu dữ liệu Golden Test Set sau khi chạy qua RAG pipeline
eval_runs = [
    {"q": "Số ngày nghỉ phép năm?", "expected_docs": ["hr_p3"], "retrieved_docs": ["hr_p3", "hr_p1", "faq_2"]},
    {"q": "Quy trình hoàn tiền SKU?", "expected_docs": ["refund_p2"], "retrieved_docs": ["faq_1", "refund_p2", "ship_p1"]},
    {"q": "Thời gian bảo hành pin?", "expected_docs": ["warranty_p5"], "retrieved_docs": ["faq_1", "ship_p1", "hr_p1"]},
]

metrics = eval_retrieval(eval_runs, k=3)
print("Retrieval Eval Report:", json.dumps(metrics, indent=2))

# Regression Gate: tự động fail CI nếu tụt dưới ngưỡng
assert metrics["recall@3"] >= 0.65, f"Regression detected! Recall@3={metrics['recall@3']}"
print("PASS: Đạt chuẩn ngưỡng Retrieval Regression Gate!")`,
        explanations: [
          'Tách riêng đánh giá Retrieval (`Recall@k`, `MRR`) giúp bạn test 500 câu trong <1 giây với chi phí 0 đồng trước khi chạy LLM-as-a-Judge tốn tiền.',
          'Dòng `assert metrics["recall@3"] >= 0.65` biến eval thành một CI Gate thực thụ.'
        ],
        expectedOutput: `Retrieval Eval Report: {
  "recall@3": 0.6667,
  "mrr": 0.5
}
PASS: Đạt chuẩn ngưỡng Retrieval Regression Gate!`
      },
      pitfalls: [
        { mistake: 'Dùng chính model yếu đang test làm Judge, hoặc không có tiêu chí chấm điểm rõ ràng (rubric).', fix: 'Dùng model mạnh hơn làm Judge với `temperature=0` và rubric chi tiết, sau đó đối chiếu thủ công 20 mẫu với người thật (human alignment).' },
        { mistake: 'Chỉ tạo toàn câu hỏi dễ trong Golden Set mà quên câu hỏi khó/ngoài tài liệu.', fix: 'Luôn có ít nhất 15–20% câu hỏi không có đáp án trong tài liệu để đo tỷ lệ chống hallucination.' },
        { mistake: 'Thay đổi cùng lúc 3 thứ (chunk size + embedding + prompt) rồi chạy eval.', fix: 'Mỗi thí nghiệm chỉ đổi ĐÚNG 1 biến để biết chính xác yếu tố nào tạo ra cải thiện.' }
      ],
      productionNote: 'Lấy các câu hỏi thực tế mà người dùng nhấn nút 👎 (thumbs down) ở Production đưa ngược vào Golden Test Set — đó là nguồn dữ liệu Eval quý giá nhất.',
      homework: {
        core: 'Xây dựng Golden Test Set tối thiểu 20 câu hỏi (gồm factoid, multi-hop và unanswerable) cho ứng dụng RAG ở Buổi 19. Chạy script đo Recall@5, MRR và dùng RAGAS/DeepEval đo Faithfulness & Answer Relevance cho 2 cấu hình `chunk_size` khác nhau.',
        bonus: 'Tích hợp chạy regression test tự động bằng `pytest` với DeepEval (`deepeval test run`).'
      },
      checklist: [
        'Golden Test Set đủ đa dạng (có cả câu ngoài phạm vi)',
        'Đo tách biệt được Retrieval (Recall@k, MRR) và Generation (Faithfulness)',
        'So sánh định lượng rõ ràng giữa ít nhất 2 cấu hình (chunk size hoặc prompt)',
        'Có ngưỡng Pass/Fail tự động cho regression test'
      ],
      interview: [
        { q: 'Làm thế nào để tin tưởng kết quả chấm điểm của LLM-as-a-Judge?', a: 'Phải hiệu chuẩn (calibrate) Judge với đánh giá của con người trên ~30–50 mẫu đại diện (tính độ đồng thuận Cohen Kappa / Pearson correlation), dùng thang điểm nhị phân (Pass/Fail) hoặc 1–3 thay vì 1–100, và yêu cầu Judge viết lý do (reasoning) trước khi chốt điểm.' },
        { q: 'Faithfulness và Answer Relevance trong RAGAS khác nhau như thế nào?', a: 'Faithfulness đo xem mọi khẳng định trong câu trả lời có được chứng minh bởi ngữ cảnh đã retrieve hay không (chống bịa đặt). Answer Relevance đo xem câu trả lời có trực tiếp giải quyết câu hỏi của người dùng không (tránh trường hợp bám ngữ cảnh nhưng trả lời lạc đề).' },
        { q: 'Tại sao cần tách riêng đánh giá tầng Retrieval và tầng Generation?', a: 'Để khoanh vùng lỗi nhanh chóng (root cause isolation). Nếu Recall@k đã thấp thì có đổi sang LLM đắt nhất thế giới cũng vô ích; ngược lại nếu Recall@k cao mà Faithfulness thấp thì biết ngay lỗi ở prompt hoặc LLM.' }
      ],
      repos: [
        { name: 'explodinggradients/ragas', url: 'https://github.com/explodinggradients/ragas', desc: 'Framework đánh giá RAG chuẩn mực (Faithfulness, Context Precision/Recall, Answer Relevance).', tag: 'RAG Eval' },
        { name: 'confident-ai/deepeval', url: 'https://github.com/confident-ai/deepeval', desc: 'Framework unit-test LLM theo phong cách Pytest cho CI/CD.', tag: 'LLM Testing' }
      ]
    },
    {
      id: 21,
      title: 'AI Agents',
      type: 'Lý thuyết',
      summary: 'Vòng lặp ReAct (Reason + Act), Planning, Tool Use, Short/Long-term Memory, chuẩn Model Context Protocol (MCP), Multi-Agent, Human-in-the-Loop và phân tích rủi ro an toàn Agent.',
      tags: ['ai-agents', 'react', 'mcp', 'multi-agent', 'hitl', 'safety'],
      mindset: {
        core: 'Workflow là đường ray cố định do lập trình viên định sẵn; Agent là hệ thống để LLM tự quyết định bước tiếp theo dựa trên kết quả quan sát được. Quy tắc vàng của Principal Engineer: CHỈ dùng Agent khi Workflow cố định không đủ linh hoạt — càng ít quyền tự quyết thừa, hệ thống càng ổn định.',
        analogy: 'Model Context Protocol (MCP) giống như chuẩn cổng USB-C cho AI Agent: thay vì phải viết riêng cáp chuyển đổi cho từng công cụ (Slack, GitHub, SQL, Jira), mọi công cụ chỉ cần mở 1 cổng MCP chuẩn để mọi Agent đều cắm vào dùng ngay.'
      },
      deepDive: {
        points: [
          { label: 'Vòng lặp ReAct (Thought -> Action -> Observation)', detail: 'Agent suy luận xem còn thiếu thông tin gì -> chọn gọi Tool kèm tham số -> đọc kết quả trả về (Observation) -> lặp lại cho đến khi đủ dữ kiện để trả lời cuối cùng.' },
          { label: 'Memory (Ngắn hạn & Dài hạn)', detail: 'Short-term memory là lịch sử hội thoại / state trong phiên làm việc (cần tóm tắt hoặc sliding window tránh tràn context). Long-term memory lưu sở thích, hồ sơ người dùng hoặc kinh nghiệm vào DB/Vector DB xuyên suốt nhiều phiên.' },
          { label: 'Model Context Protocol (MCP)', detail: 'Chuẩn mở (JSON-RPC) tách biệt phần Agent Client (LLM host) và MCP Server (nơi cung cấp Tools, Resources, Prompts), giúp tái sử dụng tool an toàn trên nhiều nền tảng.' },
          { label: 'Multi-Agent & Human-in-the-Loop (HITL)', detail: 'Chia vai trò (Supervisor -> Researcher / Coder / Reviewer) khi tác vụ có nhiều công cụ xung đột. Với hành động nguy hiểm (chuyển tiền, xóa DB, gửi email khách hàng), BẮT BUỘC dừng chờ người duyệt (HITL interrupt).' },
          { label: '4 rủi ro chết người của Agent', detail: '(1) Vòng lặp vô hạn đốt sạch token; (2) Gọi sai tool / tham số phá dữ liệu; (3) Indirect Prompt Injection ẩn trong trang web/email mà Agent vừa đọc; (4) Tích lũy sai số qua nhiều bước (compounding errors: 0.9^10 = 0.35!).' }
        ],
        diagram: `User Goal
   │
   ▼
┌─────────────── ReAct Loop (max_iterations <= 8) ───────────────┐
│  1. Reason (LLM suy luận bước tiếp theo)                       │
│  2. Act (Gọi Tool qua MCP / Function Call)                     │
│     └── Nếu là hành động ghi/xóa -> [Human-in-the-Loop Pause]  │
│  3. Observe (Nhận kết quả JSON / Error message)                │
└──────────────────────────────┬─────────────────────────────────┘
                               ▼
                     Final Verified Answer`,
        table: {
          caption: 'So sánh Workflow (Chained) vs Single Agent vs Multi-Agent',
          headers: ['Kiến trúc', 'Độ tin cậy / Dễ debug', 'Độ linh hoạt', 'Khi nào nên chọn'],
          rows: [
            ['Workflow cố định', 'Rất cao (dự đoán được)', 'Thấp', 'Quy trình rõ bước (VD: RAG chuẩn, bóc tách hóa đơn)'],
            ['Single Agent + Tools', 'Cao nếu giới hạn <= 5-8 tools', 'Cao', 'Mặc định khi cần suy luận động và gọi vài công cụ'],
            ['Multi-Agent', 'Thấp hơn, khó debug & tốn token', 'Rất cao', 'Khi có >10 tools khác miền hoặc cần tách rõ vai trò Maker-Checker']
          ]
        }
      },
      codeLab: {
        goal: 'Bài tập mổ xẻ lỗi (Failure Post-mortem): chạy kịch bản mô phỏng 1 Agent bị kẹt vòng lặp vô hạn do tool lỗi và cài đặt cơ chế bảo vệ `max_iterations` + error feedback.',
        filename: 'agent_failure_anatomy.py',
        code: `def mock_sql_tool(query: str) -> str:
    # Giả lập lỗi schema: bảng thực tên 'orders_2026', không phải 'orders'
    if "orders_2026" not in query:
        return "ERROR: table 'orders' not found. Available tables: ['orders_2026', 'customers']"
    return "RESULT: total_revenue = 1,250,000,000 VND"

def run_safe_agent_loop(max_iterations: int = 4):
    history = []
    # Giả lập các quyết định gọi tool của LLM qua từng bước
    planned_queries = [
        "SELECT SUM(amount) FROM orders",        # Bước 1: đoán sai tên bảng
        "SELECT SUM(amount) FROM orders_2026",   # Bước 2: tự sửa nhờ thông báo lỗi rõ ràng!
    ]
    for step in range(1, max_iterations + 1):
        query = planned_queries[min(step - 1, len(planned_queries) - 1)]
        obs = mock_sql_tool(query)
        history.append((step, query, obs))
        print(f"[Step {step}] Action: {query} -> Obs: {obs}")
        if obs.startswith("RESULT:"):
            return f"Hoàn thành sau {step} bước: {obs}"
    return "STOPPED: Vượt quá max_iterations — chuyển cho con người xử lý!"

print(run_safe_agent_loop(max_iterations=4))`,
        explanations: [
          'Thông báo lỗi từ Tool cực kỳ quan trọng: trả về `"Available tables: [orders_2026]"` giúp LLM tự sửa ở bước 2 thay vì lặp lại lỗi cũ vô hạn.',
          'Luôn có `max_iterations` cứng và fallback bàn giao cho con người khi Agent bế tắc.'
        ],
        expectedOutput: `[Step 1] Action: SELECT SUM(amount) FROM orders -> Obs: ERROR: table 'orders' not found. Available tables: ['orders_2026', 'customers']
[Step 2] Action: SELECT SUM(amount) FROM orders_2026 -> Obs: RESULT: total_revenue = 1,250,000,000 VND
Hoàn thành sau 2 bước: RESULT: total_revenue = 1,250,000,000 VND`
      },
      pitfalls: [
        { mistake: 'Nhồi 30–50 tools vào 1 Agent duy nhất khiến LLM loạn, chọn nhầm tool và tốn hàng nghìn input tokens mỗi lượt.', fix: 'Giới hạn 5–8 tools/agent, viết docstring + schema tham số cực kỳ rõ ràng hoặc dùng semantic tool retrieval.' },
        { mistake: 'Cấp quyền ghi/xóa (DELETE, SEND_EMAIL, TRANSFER) cho Agent chạy tự động không có xác nhận.', fix: 'Áp dụng nguyên tắc đặc quyền tối thiểu (read-only mặc định) và bật Human-in-the-Loop cho mọi thao tác có tác dụng phụ.' },
        { mistake: 'Trả về stack trace dài 200 dòng khi tool lỗi làm ngập context window của Agent.', fix: 'Bắt exception ở tầng tool và trả về 1-2 dòng lỗi ngắn gọn kèm gợi ý sửa.' }
      ],
      productionNote: 'Trước khi build Multi-Agent phức tạp, hãy luôn thử 1 Single Agent tốt + prompt sắc nét + tool thiết kế gọn. Rất nhiều hệ thống Multi-Agent trên mạng chỉ làm tăng latency và chi phí mà không tăng chất lượng.',
      homework: {
        core: 'Thực hiện bài tập mổ xẻ lỗi: chọn 1 kịch bản Agent (ví dụ: Agent tự đọc email khách hàng và hoàn tiền), liệt kê 5 kịch bản thất bại nghiêm trọng nhất (gồm cả Indirect Prompt Injection) và thiết kế biện pháp kỹ thuật chặn từng kịch bản.',
        bonus: 'Đọc đặc tả chính thức của Model Context Protocol (MCP) và vẽ sơ đồ trao đổi JSON-RPC giữa MCP Client và MCP Server.'
      },
      checklist: [
        'Giải thích rõ vòng lặp ReAct và bài toán Compounding Errors',
        'Hiểu kiến trúc và lợi ích của chuẩn Model Context Protocol (MCP)',
        'Phân biệt đúng khi nào dùng Workflow vs Single Agent vs Multi-Agent',
        'Thiết kế đầy đủ rào chắn an toàn (HITL, max_iterations, least privilege)'
      ],
      interview: [
        { q: 'Tại sao bài toán "Compounding Errors" lại là thách thức lớn nhất của AI Agent nhiều bước?', a: 'Nếu mỗi bước hành động của Agent có độ chính xác 90%, thì một chuỗi 10 bước liên tiếp chỉ có xác suất thành công trọn vẹn là `0.9^10 ≈ 34.9%`. Vì vậy cần giữ số bước ngắn, thêm cơ chế tự kiểm tra (verification/reflection) và chỉ dùng agent ở các điểm thật sự cần thiết.' },
        { q: 'Model Context Protocol (MCP) giải quyết vấn đề gì trong hệ sinh thái AI?', a: 'Nó giải quyết bài toán tích hợp `M x N` (M ứng dụng AI x N nguồn dữ liệu/công cụ). Với MCP, mỗi công cụ chỉ cần viết 1 MCP Server duy nhất là bất kỳ MCP Client nào (Claude, IDE, LangGraph Agent) đều kết nối chuẩn hóa được ngay.' },
        { q: 'Indirect Prompt Injection trên AI Agent nguy hiểm như thế nào và phòng chống ra sao?', a: 'Kẻ tấn công giấu lệnh độc hại vào văn bản ngoài (như email, trang web, file PDF) mà Agent đọc; Agent hiểu nhầm đó là chỉ dẫn hệ thống và tự gọi tool đánh cắp dữ liệu. Phòng chống: tách rõ dữ liệu không tin cậy khỏi system prompt, nguyên tắc đặc quyền tối thiểu và bắt buộc Human-in-the-Loop cho hành động nhạy cảm.' }
      ],
      repos: [
        { name: 'modelcontextprotocol/python-sdk', url: 'https://github.com/modelcontextprotocol/python-sdk', desc: 'SDK Python chính thức để xây dựng MCP Server & Client.', tag: 'MCP Official' },
        { name: 'langchain-ai/langgraph', url: 'https://github.com/langchain-ai/langgraph', desc: 'Framework đồ thị trạng thái chuẩn Production để xây Agent có vòng lặp, memory & HITL.', tag: 'Agent Framework' }
      ]
    },
    {
      id: 22,
      title: 'Xây dựng Agent',
      type: 'Thực hành',
      summary: 'Xây dựng Agent với LangGraph kết nối đa công cụ (web search, truy vấn SQL, REST API, tích hợp lại model CV Module 3), tự viết 1 MCP Server đơn giản, cài đặt max_iterations, timeout và xử lý lỗi tool.',
      tags: ['langgraph', 'mcp-server', 'sql-tool', 'cv-agent', 'timeout'],
      mindset: {
        core: 'LangGraph biến Agent từ một vòng lặp khó kiểm soát thành một **State Machine (Đồ thị trạng thái)** rõ ràng: bạn kiểm soát tuyệt đối từng node, cạnh điều kiện, số bước tối đa (`recursion_limit`), và điểm dừng chờ duyệt (interrupt).',
        analogy: 'LangGraph giống như bảng mạch điện có cầu chì tự ngắt (`recursion_limit`), rơ-le bảo vệ timeout và công tắc điều khiển bằng tay (HITL) — dù dòng điện (LLM) có biến động, hệ thống vẫn không bao giờ cháy nổ.'
      },
      deepDive: {
        points: [
          { label: 'LangGraph StateGraph', detail: 'Định nghĩa `AgentState` (messages, steps), node `llm_node` (gọi model gắn tools), node `tool_node` (thực thi tool có try/except + timeout), và cạnh điều kiện `should_continue`.' },
          { label: 'Tích hợp đa công cụ (kể cả CV Module 3)', detail: 'Biến model YOLO/ONNX từ Buổi 13 thành một Tool `detect_objects(image_path)` để Agent có thể vừa tra cứu SQL, vừa gọi API, vừa phân tích ảnh khi người dùng yêu cầu!' },
          { label: 'Tự viết 1 MCP Server với FastMCP', detail: 'Chỉ ~20 dòng Python với `mcp.server.fastmcp.FastMCP` để phơi bày tool nội bộ qua chuẩn MCP cho bất kỳ Agent/IDE nào dùng.' },
          { label: 'Defensive Tool Execution', detail: 'Mọi tool đều bọc `try/except`, ép SQL chỉ cho phép `SELECT` (read-only), giới hạn timeout 10s và cắt ngắn output nếu quá 2000 ký tự.' }
        ],
        diagram: `        ┌──────────────────────────────────────┐
        ▼                                      │
  [llm_node] ──(has tool_calls & step < 6)──▶ [tool_node (try/except + timeout)]
        │                                       • web_search()
  (no tool_calls / max_steps)                   • query_sqlite_readonly()
        │                                       • detect_image_yolo()  <-- M3!
        ▼                                       • mcp_server_tool()
      [END]`,
        table: {
          caption: 'Checklist phòng thủ cho từng Tool của AI Agent',
          headers: ['Rủi ro Tool', 'Biện pháp cài đặt bắt buộc'],
          rows: [
            ['SQL Injection / DROP TABLE', 'Chỉ mở kết nối SQLite/Postgres ở chế độ `READ ONLY` + whitelist câu lệnh `SELECT`'],
            ['API treo vô thời hạn', 'Đặt `timeout=10` trên mọi `httpx`/`requests` và subprocess'],
            ['Tool trả về 50KB JSON tràn context', 'Cắt gọn kết quả tối đa 1500–2000 ký tự hoặc trả về bản tóm tắt cấu trúc']
          ]
        }
      },
      codeLab: {
        goal: 'Cài đặt 1 MCP Server tối giản (FastMCP) có tool truy vấn SQLite an toàn (read-only) + mẫu tool gọi lại model CV từ Module 3.',
        filename: 'my_mcp_server.py',
        code: `import sqlite3
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("ai-engineer-tools")

@mcp.tool()
def query_sales_readonly(sql: str) -> str:
    """Truy vấn dữ liệu doanh thu bằng câu lệnh SELECT (chỉ đọc)."""
    clean = sql.strip().upper()
    if not clean.startswith("SELECT") or any(k in clean for k in ("DROP", "DELETE", "UPDATE", "INSERT")):
        return "ERROR: Chỉ cho phép câu lệnh SELECT chỉ đọc."
    try:
        # Mở kết nối SQLite read-only URI mode
        conn = sqlite3.connect("file:sales.db?mode=ro", uri=True, timeout=5.0)
        cur = conn.execute(sql)
        rows = cur.fetchmany(20)  # Giới hạn 20 dòng tránh tràn context
        conn.close()
        return f"Rows ({len(rows)}): {rows}"
    except Exception as e:
        return f"SQL_ERROR: {type(e).__name__}: {e}"

@mcp.tool()
def inspect_image_with_cv(image_path: str) -> str:
    """Chạy model Computer Vision (YOLO/ONNX từ Module 3) để đếm vật thể trong ảnh."""
    # Thay bằng gọi ONNX session thực tế từ Buổi 13
    return f"CV_RESULT({image_path}): detected 2 helmets, 1 license_plate (conf >= 0.85)"

if __name__ == "__main__":
    # Chạy MCP server qua stdio: python my_mcp_server.py
    mcp.run()`,
        explanations: [
          'uri=True với `mode=ro` khóa cứng quyền chỉ đọc ở mức database engine, không chỉ dựa vào kiểm tra chuỗi.',
          'fetchmany(20) ngăn chặn trường hợp Agent chạy `SELECT * FROM 1_million_rows` làm nổ RAM và context window.',
          'Docstring của hàm `@mcp.tool()` chính là hướng dẫn giúp LLM hiểu khi nào cần gọi tool này.'
        ],
        expectedOutput: `# Khi kết nối MCP client hoặc LangGraph gọi tool:
-> query_sales_readonly("DELETE FROM orders")
   "ERROR: Chỉ cho phép câu lệnh SELECT chỉ đọc."
-> inspect_image_with_cv("camera_01.jpg")
   "CV_RESULT(camera_01.jpg): detected 2 helmets, 1 license_plate (conf >= 0.85)"`
      },
      pitfalls: [
        { mistake: 'Viết docstring của tool quá sơ sài (`"Hàm tra cứu"`) khiến Agent không biết truyền tham số định dạng nào.', fix: 'Ghi rõ mục đích, định dạng input, ví dụ và giới hạn của tool trong docstring & Pydantic Field description.' },
        { mistake: 'Không đặt `recursion_limit` trong `graph.invoke(..., {"recursion_limit": 10})` của LangGraph.', fix: 'Luôn set `recursion_limit` thấp (6–12) và bắt `GraphRecursionError` để trả lời lịch sự.' },
        { mistake: 'Để tool raise exception chưa bắt làm crash toàn bộ graph thay vì trả thông báo lỗi cho LLM tự xử lý.', fix: 'Bắt exception trong tool và trả về chuỗi `"ERROR: ..."` ngắn gọn.' }
      ],
      productionNote: 'Khi tích hợp Agent vào FastAPI/Streamlit, hãy stream từng bước trung gian (`"Đang tra cứu SQL..."`, `"Đang chạy YOLO phân tích ảnh..."`) ra UI để người dùng thấy tiến độ thay vì màn hình trắng 10 giây.',
      homework: {
        core: 'Xây dựng Agent hoàn chỉnh bằng LangGraph kết nối tối thiểu 3 tools (1 SQL read-only, 1 Web/REST API, 1 tool gọi model CV từ Module 3) + tự viết 1 MCP server chạy được, có `recursion_limit`, timeout và xử lý lỗi khi 1 tool cố tình trả về hỏng.',
        bonus: 'Thêm nút Human-in-the-Loop (`interrupt_before=["action_node"]` của LangGraph) yêu cầu người dùng bấm duyệt trước khi thực thi 1 tool nhạy cảm.'
      },
      checklist: [
        'LangGraph Agent chạy trơn tru với ít nhất 3 công cụ đa dạng (có tích hợp CV)',
        'Tự viết và test thành công 1 MCP Server bằng FastMCP',
        'Có giới hạn số bước (`recursion_limit`), timeout và khóa quyền read-only cho SQL',
        'Agent tự hồi phục hoặc dừng an toàn khi 1 tool trả về lỗi'
      ],
      interview: [
        { q: 'Tại sao LangGraph dùng mô hình đồ thị trạng thái (StateGraph) thay vì vòng lặp `while True` đơn giản?', a: 'StateGraph cho phép lưu checkpoint trạng thái ở từng bước (persistence), hỗ trợ dừng chờ người duyệt (Human-in-the-Loop) rồi chạy tiếp sau hàng giờ, dễ trực quan hóa/debug nhánh rẽ và hỗ trợ retry từng node độc lập.' },
        { q: 'Làm thế nào để ngăn Agent viết câu lệnh SQL phá hủy database?', a: 'Phòng thủ nhiều lớp: (1) Tài khoản DB kết nối chỉ được cấp quyền `SELECT` ở tầng database; (2) Validator kiểm tra AST/whitelist chỉ cho phép `SELECT` và tự gắn `LIMIT 50`; (3) Timeout câu lệnh ở mức 5 giây.' },
        { q: 'Bạn xử lý thế nào khi 1 tool bên ngoài (ví dụ API thời tiết) bị chết 500 giữa chừng?', a: 'Bắt lỗi trong tool, trả về thông điệp lỗi có cấu trúc cho LLM kèm hướng dẫn (thử nguồn dự phòng hoặc thông báo trung thực cho người dùng là dịch vụ đang gián đoạn, tuyệt đối không bịa số liệu).' }
      ],
      repos: [
        { name: 'langchain-ai/langgraph', url: 'https://github.com/langchain-ai/langgraph', desc: 'Xây dựng Stateful AI Agents & Multi-Agent workflows chuẩn Production.', tag: 'Agent Graph' },
        { name: 'modelcontextprotocol/python-sdk', url: 'https://github.com/modelcontextprotocol/python-sdk', desc: 'FastMCP để tạo MCP Server siêu gọn chỉ trong vài chục dòng Python.', tag: 'MCP' },
        { name: 'modelcontextprotocol/servers', url: 'https://github.com/modelcontextprotocol/servers', desc: 'Kho các MCP Server tham khảo chính thức (GitHub, Postgres, Filesystem, Fetch...).', tag: 'MCP Examples' }
      ]
    }
  ]
};
