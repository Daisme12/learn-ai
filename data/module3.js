export const module3 = {
  id: 3,
  shortTitle: 'Computer Vision',
  title: 'Computer Vision thực chiến',
  description: 'Từ bản chất CNN, Transfer Learning với timm + Grad-CAM, Object Detection (YOLO/DETR), huấn luyện dữ liệu riêng đến tối ưu ONNX, CLIP/VLM và đóng gói Gradio.',
  lessons: [
    {
      id: 9,
      title: 'CNN và phân loại ảnh',
      type: 'Lý thuyết',
      summary: 'Bản chất ảnh số (H x W x C), convolution, padding, stride, pooling, receptive field, tiến hóa LeNet -> VGG -> ResNet -> EfficientNet -> ViT, Augmentation & Transfer Learning.',
      tags: ['cnn', 'resnet', 'vit', 'transfer-learning', 'augmentation'],
      mindset: {
        core: 'Trong thực tế, hầu như không ai train CNN từ con số 0 trừ khi dữ liệu cực kỳ đặc thù (ảnh y tế 3D, vệ tinh). Vũ khí mạnh nhất của CV Engineer là Transfer Learning: mượn đôi mắt đã học từ hàng triệu ảnh (ImageNet) rồi tinh chỉnh cho bài toán của riêng mình.',
        analogy: 'Convolution filter giống như chiếc kính lúp quét khắp bức ảnh để tìm từng họa tiết nhỏ (cạnh dọc, góc cong ở tầng đầu -> tai mèo, bánh xe ở tầng giữa -> cả con mèo/xe hơi ở tầng cuối). Skip connection của ResNet giống như đường cao tốc cho phép thông tin đi thẳng qua mà không bị mờ nhạt.'
      },
      deepDive: {
        points: [
          { label: 'Ảnh số & Phép Convolution', detail: 'Ảnh RGB có shape `(H, W, 3)` trong OpenCV/NumPy và `(C, H, W)` trong PyTorch. Kích thước đầu ra: `Out = floor((In + 2*P - K) / S) + 1`. Tầng càng sâu, Receptive Field (vùng ảnh gốc mà 1 pixel đặc trưng nhìn thấy) càng lớn.' },
          { label: 'Tiến hóa kiến trúc Vision', detail: 'LeNet (khai sinh) -> VGG (xếp tầng 3x3 sâu) -> ResNet (Skip Connection `F(x)+x` giải quyết thoái hóa mạng siêu sâu) -> EfficientNet (compound scaling cân bằng depth/width/resolution) -> ViT (cắt ảnh thành patch 16x16 đưa vào Transformer).' },
          { label: 'Transfer Learning: Feature Extraction vs Fine-tuning', detail: 'Feature Extraction: đóng băng backbone, chỉ train classification head (tốt khi dữ liệu rất ít <500 ảnh). Fine-tuning: mở băng một phần hoặc toàn bộ backbone với LR nhỏ (`1e-4` cho head, `1e-5` cho backbone).' }
        ],
        diagram: `Input Image (3 x 224 x 224)
   │
   ▼
[Conv + BN + ReLU] ──▶ Low-level features (Edges, Textures)
   │
   ▼
[Residual Blocks: y = F(x) + x] ──▶ High-level features (Shapes, Parts)
   │
   ▼
[Global Average Pooling] ──▶ Vector (512 / 1280 dims)
   │
   ▼
[Linear Classifier Head] ──▶ Class Logits`,
        table: {
          caption: 'So sánh các kiến trúc phân loại ảnh tiêu biểu',
          headers: ['Kiến trúc', 'Điểm đột phá', 'Ưu điểm', 'Phù hợp khi nào'],
          rows: [
            ['ResNet-50', 'Residual Skip Connection', 'Cực kỳ ổn định, dễ deploy ONNX/TensorRT', 'Baseline mặc định cho mọi dự án CV'],
            ['EfficientNet / ConvNeXt', 'Tối ưu FLOPs & Depthwise Conv', 'Độ chính xác cao trên chi phí tính toán thấp', 'Thiết bị biên (Edge) & Production tối ưu chi phí'],
            ['Vision Transformer (ViT)', 'Self-Attention trên các patch ảnh', 'Học ngữ cảnh toàn cục cực mạnh khi pretrain lớn', 'Dữ liệu lớn hoặc nền tảng cho CLIP/VLM']
          ]
        }
      },
      codeLab: {
        goal: 'Tính toán và kiểm chứng công thức output shape của tầng Conv2d + xây dựng 1 Residual Block chuẩn ResNet bằng PyTorch.',
        filename: 'cnn_resnet_block.py',
        code: `import torch
import torch.nn as nn

def conv_out_size(in_size: int, kernel: int, stride: int = 1, padding: int = 0) -> int:
    return (in_size + 2 * padding - kernel) // stride + 1

class ResidualBlock(nn.Module):
    def __init__(self, channels: int):
        super().__init__()
        self.block = nn.Sequential(
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels),
        )
        self.act = nn.ReLU(inplace=True)

    def forward(self, x):
        # Skip connection: y = ReLU(F(x) + x)
        return self.act(self.block(x) + x)

x = torch.randn(2, 64, 56, 56)  # (Batch=2, C=64, H=56, W=56)
stem = nn.Conv2d(3, 64, kernel_size=7, stride=2, padding=3)
raw_img = torch.randn(2, 3, 224, 224)
print("Formula stem out:", conv_out_size(224, 7, 2, 3), "| Actual:", stem(raw_img).shape)

res_block = ResidualBlock(64)
out = res_block(x)
print("ResidualBlock output shape:", out.shape)`,
        explanations: [
          'bias=False trong Conv2d trước BatchNorm vì BatchNorm đã có tham số dịch chuyển `beta`, giữ bias vừa thừa vừa tốn bộ nhớ.',
          'padding=1 với kernel_size=3, stride=1 giữ nguyên kích thước không gian `(H, W)` để cộng trực tiếp được `+ x`.'
        ],
        expectedOutput: `Formula stem out: 112 | Actual: torch.Size([2, 64, 112, 112])
ResidualBlock output shape: torch.Size([2, 64, 56, 56])`
      },
      pitfalls: [
        { mistake: 'Nhầm thứ tự kênh màu BGR của OpenCV (`cv2.imread`) với RGB của Pillow/PyTorch pretrained.', fix: 'Luôn chuyển `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)` ngay sau khi đọc bằng OpenCV.' },
        { mistake: 'Quên chuẩn hóa theo ImageNet mean/std khi dùng Transfer Learning.', fix: 'Luôn dùng mean `[0.485, 0.456, 0.406]` và std `[0.229, 0.224, 0.225]` (hoặc đọc từ `timm.data.resolve_data_config`).' },
        { mistake: 'Áp dụng Data Augmentation (flip/rotate mạnh) lên cả tập Validation/Test.', fix: 'Validation/Test CHỈ resize/center-crop và normalize — không augment ngẫu nhiên.' }
      ],
      productionNote: 'Chọn augmentation phải phù hợp nghiệp vụ: lật ngang (HorizontalFlip) rất tốt cho ảnh mèo/chó nhưng sẽ làm sai hoàn toàn nếu phân loại chữ viết, biển báo rẽ trái/phải hoặc ảnh X-quang tim.',
      homework: {
        core: 'Tính tay output shape và số lượng tham số (parameters) của một mạng CNN 3 tầng (Conv->Pool->Conv->Pool->Linear) cho ảnh 128x128x3, đối chiếu bằng PyTorch.',
        bonus: 'Đọc mục 3.1 của bài báo ResNet gốc và giải thích vì sao Residual Block lại giúp gradient truyền ngược dễ dàng hơn.'
      },
      checklist: [
        'Tính đúng output shape Conv2d với padding & stride bất kỳ',
        'Giải thích rõ tác dụng của Skip Connection trong ResNet',
        'Phân biệt chính xác khi nào dùng Feature Extraction vs Fine-tuning',
        'Biết chọn Data Augmentation không làm hỏng nhãn dữ liệu'
      ],
      interview: [
        { q: 'Tại sao Skip Connection trong ResNet lại giải quyết được vấn đề mạng càng sâu càng khó train?', a: 'Với `y = F(x) + x`, đạo hàm `dy/dx = dF/dx + 1`. Con số `+ 1` tạo ra một "đường cao tốc gradient" giúp gradient chảy ngược trực tiếp về các tầng đầu mà không bị nhân liên tiếp về 0 (vanishing gradient).' },
        { q: 'Lợi ích của Global Average Pooling (GAP) so với việc Flatten rồi nối tầng Linear lớn là gì?', a: 'GAP giảm cực mạnh số tham số (chống overfitting hiệu quả) và giúp mạng chấp nhận ảnh đầu vào có kích thước không gian linh hoạt thay vì bị khóa cứng ở một độ phân giải cố định.' },
        { q: 'Khi nào nên đóng băng (freeze) backbone và khi nào nên fine-tune toàn bộ?', a: 'Khi dataset rất nhỏ (<500 ảnh) và giống ImageNet, nên freeze backbone để tránh overfitting. Khi dataset lớn hơn hoặc thuộc miền khác hẳn (ảnh y tế, vệ tinh, công nghiệp), nên unfreeze và fine-tune toàn bộ với learning rate nhỏ (hoặc discriminative LR).' }
      ],
      repos: [
        { name: 'huggingface/pytorch-image-models', url: 'https://github.com/huggingface/pytorch-image-models', desc: 'Thư viện timm — kho 1000+ kiến trúc CNN/ViT pretrained chuẩn công nghiệp.', tag: 'Must-Have CV' },
        { name: 'pytorch/vision', url: 'https://github.com/pytorch/vision', desc: 'Thư viện torchvision chính thức cho transforms, datasets và models.', tag: 'Official' }
      ]
    },
    {
      id: 10,
      title: 'Phân loại ảnh với Transfer Learning',
      type: 'Thực hành',
      summary: 'Tiền xử lý ảnh bằng OpenCV/Pillow, Augmentation với Albumentations, fine-tune ResNet/EfficientNet bằng timm, đánh giá Confusion Matrix & giải thích mô hình bằng Grad-CAM.',
      tags: ['timm', 'albumentations', 'grad-cam', 'classification'],
      mindset: {
        core: 'Một model phân loại ảnh đạt 95% accuracy nhưng hóa ra lại nhìn vào nền cỏ phía sau thay vì nhìn con vật là thảm họa kinh điển (shortcut learning). Grad-CAM giúp bạn "nhìn xuyên vào mắt model" để xác nhận model đang học đúng đặc trưng.',
        analogy: 'Albumentations giống như phòng tập mô phỏng nhiều điều kiện ánh sáng, góc chụp và thời tiết khác nhau; còn Grad-CAM giống như máy đo ánh mắt (eye-tracker) kiểm tra xem bác sĩ đang nhìn vào khối u hay nhìn vào chữ ký trên phim X-quang.'
      },
      deepDive: {
        points: [
          { label: 'Albumentations chuẩn CV', detail: 'Nhanh hơn torchvision trên CPU, hỗ trợ đồng bộ transform cho cả ảnh, bounding box và segmentation mask.' },
          { label: 'Fine-tune siêu nhanh với `timm`', detail: 'Chỉ 1 dòng `timm.create_model("efficientnet_b0", pretrained=True, num_classes=N)` để đổi đầu phân loại và nạp trọng số pretrained tối ưu nhất.' },
          { label: 'Confusion Matrix & Classification Report', detail: 'Tìm chính xác cặp lớp nào hay bị nhầm lẫn nhất (ví dụ: Phở vs Bún bò) để bổ sung dữ liệu đúng chỗ.' },
          { label: 'Grad-CAM (Gradient-weighted Class Activation Mapping)', detail: 'Dùng gradient của lớp dự đoán theo feature map tầng Conv cuối để vẽ heatmap vùng ảnh quyết định kết quả.' }
        ],
        diagram: `Raw Image (RGB)
   │
   ▼
[Albumentations: RandomResizedCrop, ColorJitter, Normalize]
   │
   ▼
[timm Backbone: efficientnet_b0 / convnext_tiny]
   ├──▶ Prediction + Confusion Matrix (Đo độ chính xác từng lớp)
   └──▶ Grad-CAM Heatmap Overlay (Kiểm tra model nhìn đúng vật thể chưa)`,
        table: {
          caption: 'Quy trình xử lý lỗi phân loại ảnh dựa trên Confusion Matrix & Grad-CAM',
          headers: ['Quan sát từ Grad-CAM / Confusion Matrix', 'Nguyên nhân gốc', 'Hành động khắc phục'],
          rows: [
            ['Heatmap sáng vào background/logo', 'Shortcut learning (dữ liệu bị lệch bối cảnh)', 'Thêm ảnh đa dạng bối cảnh, crop sát vật thể hoặc RandomErasing'],
            ['2 lớp cụ thể hay nhầm nhau', 'Thiếu đặc trưng chi tiết (resolution quá nhỏ)', 'Tăng kích thước ảnh (224 -> 384) hoặc thêm ảnh hard-negative'],
            ['Train 99% nhưng Val 75%', 'Overfitting', 'Tăng Augmentation, bật Mixup/CutMix, tăng Weight Decay/Dropout']
          ]
        }
      },
      codeLab: {
        goal: 'Fine-tune backbone `resnet34` / `efficientnet_b0` với `timm`, cấu hình pipeline `Albumentations` và trích xuất lớp target cho Grad-CAM.',
        filename: 'timm_transfer_gradcam.py',
        code: `import timm
import torch
import torch.nn as nn
import albumentations as A
from albumentations.pytorch import ToTensorV2

# 1. Pipeline Albumentations tách biệt Train vs Val
train_tf = A.Compose([
    A.RandomResizedCrop(size=(224, 224), scale=(0.8, 1.0)),
    A.HorizontalFlip(p=0.5),
    A.ColorJitter(brightness=0.2, contrast=0.2, p=0.5),
    A.Normalize(mean=(0.485, 0.456, 0.406), std=(0.229, 0.224, 0.225)),
    ToTensorV2(),
])

val_tf = A.Compose([
    A.Resize(224, 224),
    A.Normalize(mean=(0.485, 0.456, 0.406), std=(0.229, 0.224, 0.225)),
    ToTensorV2(),
])

# 2. Tạo model Transfer Learning từ timm (VD: 5 món ăn Việt Nam)
num_classes = 5
model = timm.create_model("resnet34", pretrained=True, num_classes=num_classes)

# Discriminative Learning Rate: backbone nhỏ hơn head 10x
backbone_params = [p for n, p in model.named_parameters() if "fc" not in n]
head_params = [p for n, p in model.named_parameters() if "fc" in n]
optimizer = torch.optim.AdamW([
    {"params": backbone_params, "lr": 1e-4},
    {"params": head_params, "lr": 1e-3},
], weight_decay=1e-2)

# 3. Smoke-test forward + lấy feature map cuối cho Grad-CAM
dummy = torch.randn(2, 3, 224, 224)
logits = model(dummy)
print("Logits shape:", logits.shape)
print("Grad-CAM target layer:", model.layer4[-1])`,
        explanations: [
          'Discriminative LR giúp tầng phân loại mới học nhanh (`1e-3`) mà không phá hỏng tri thức pretrained ở backbone (`1e-4`).',
          '`model.layer4[-1]` là tầng Conv cuối cùng của ResNet — điểm chuẩn để gắn hook của thư viện `pytorch-grad-cam`.'
        ],
        expectedOutput: `Logits shape: torch.Size([2, 5])
Grad-CAM target layer: BasicBlock(...)`
      },
      pitfalls: [
        { mistake: 'Fine-tune toàn bộ mạng với LR quá lớn (`1e-2`) làm xóa sạch trọng số pretrained (catastrophic forgetting).', fix: 'Giữ LR của backbone ở mức `1e-5` – `1e-4` và dùng Warmup.' },
        { mistake: 'Quên dùng `ToTensorV2()` hoặc quên chia 255 (Albumentations `Normalize` tự chia 255, nhưng nếu tự chia trước thì sẽ sai).', fix: 'Kiểm tra min/max của tensor đầu vào sau transform (phải nằm khoảng `[-2.5, 2.5]`).' },
        { mistake: 'Đánh giá chỉ dựa trên Top-1 Accuracy tổng mà không xem lớp bị nhầm nhiều nhất.', fix: 'Luôn in `confusion_matrix` và kiểm tra trực quan 10 ảnh dự đoán sai tự tin nhất (highest-loss errors).' }
      ],
      productionNote: 'Khi kiểm duyệt model CV trước khi lên Production, bắt buộc chạy Grad-CAM trên tối thiểu 20 ảnh đại diện của các lớp để loại trừ hiện tượng học mẹo theo nền ảnh.',
      homework: {
        core: 'Thu thập hoặc tải dataset 3-5 lớp (ví dụ: món ăn Việt Nam hoặc bệnh lá cây, ~100 ảnh/lớp), fine-tune `efficientnet_b0` bằng `timm`, xuất Confusion Matrix và 5 ảnh Grad-CAM (gồm cả đoán đúng & đoán sai).',
        bonus: 'So sánh trực tiếp kết quả Feature Extraction (freeze backbone) vs Full Fine-tuning trên cùng tập Val.'
      },
      checklist: [
        'Tách biệt rõ pipeline Albumentations cho Train và Val',
        'Fine-tune thành công bằng `timm` với Discriminative LR',
        'Có Confusion Matrix, Classification Report và phân tích lỗi sai',
        'Tạo được ảnh overlay Grad-CAM giải thích vùng chú ý của model'
      ],
      interview: [
        { q: 'Grad-CAM hoạt động như thế nào ở mức trực giác?', a: 'Grad-CAM tính gradient của điểm số lớp mục tiêu theo từng kênh feature map ở tầng Conv cuối, lấy trung bình toàn cục các gradient đó làm trọng số độ quan trọng của từng kênh, nhân tổng hợp lại rồi qua ReLU để tạo bản đồ nhiệt (heatmap) phủ lên ảnh gốc.' },
        { q: 'Tại sao cần Discriminative Learning Rate khi Fine-tuning?', a: 'Vì các tầng đầu của backbone đã học tốt các đặc trưng phổ quát (cạnh, màu sắc) nên chỉ cần chỉnh rất nhẹ (LR nhỏ), trong khi tầng classification head mới khởi tạo ngẫu nhiên nên cần LR lớn hơn để hội tụ nhanh.' },
        { q: 'Nếu Grad-CAM cho thấy model chỉ nhìn vào góc nền ảnh thay vì vật thể chính, bạn xử lý sao?', a: 'Đó là dấu hiệu Data Bias / Shortcut Learning. Cần làm sạch hoặc thu thập thêm ảnh có bối cảnh đa dạng, dùng RandomResizedCrop/RandomErasing mạnh hơn, hoặc dùng detector cắt sát vật thể trước khi phân loại.' }
      ],
      repos: [
        { name: 'albumentations-team/albumentations', url: 'https://github.com/albumentations-team/albumentations', desc: 'Thư viện Data Augmentation nhanh & mạnh nhất cho Computer Vision.', tag: 'Augmentation' },
        { name: 'jacobgil/pytorch-grad-cam', url: 'https://github.com/jacobgil/pytorch-grad-cam', desc: 'Thư viện cài đặt Grad-CAM, Score-CAM, Eigen-CAM cho CNN & ViT.', tag: 'Explainability' },
        { name: 'huggingface/pytorch-image-models', url: 'https://github.com/huggingface/pytorch-image-models', desc: 'Kho pretrained vision models timm.', tag: 'Models' }
      ]
    },
    {
      id: 11,
      title: 'Nhận diện vật thể và phân đoạn',
      type: 'Lý thuyết',
      summary: 'Bounding box, anchor/anchor-free, IoU, NMS, mAP@50 & mAP@50:95, so sánh YOLO vs DETR, tổng quan Segmentation (U-Net, Mask R-CNN, SAM), OCR và CLIP/VLM.',
      tags: ['yolo', 'detr', 'iou', 'nms', 'map', 'sam', 'clip'],
      mindset: {
        core: 'Classification chỉ trả lời "trong ảnh có gì?", còn Object Detection trả lời "có gì và nằm chính xác ở tọa độ nào?", Segmentation trả lời "từng pixel nào thuộc về vật thể?". Hiểu sâu IoU, NMS và mAP là điều kiện bắt buộc để chọn và tune model Detection.',
        analogy: 'IoU giống như đo phần diện tích chồng lấn giữa 2 tờ giấy đặt lên nhau; NMS (Non-Maximum Suppression) giống như trọng tài xóa bớt các khung trùng lặp cùng chỉ vào 1 người để chỉ giữ lại khung tự tin nhất.'
      },
      deepDive: {
        points: [
          { label: 'IoU & NMS', detail: '`IoU = Area(Intersection) / Area(Union)`. NMS loại bỏ các bounding box có IoU > ngưỡng (thường 0.45–0.7) với box có confidence cao nhất cùng lớp.' },
          { label: 'mAP@50 vs mAP@50:95', detail: 'mAP@50 chỉ yêu cầu IoU >= 0.5 để tính là đoán đúng (khá lỏng). mAP@50:95 tính trung bình mAP ở 10 ngưỡng từ 0.50 đến 0.95 (bước 0.05) — đo cực chặt độ chính xác tọa độ khung.' },
          { label: 'YOLO (Anchor-free v8/v11) vs DETR', detail: 'YOLO siêu nhanh cho real-time (1-stage), cần NMS (trừ YOLOv10/v26 end-to-end). DETR dùng Transformer + Hungarian Matching, dự đoán end-to-end không cần NMS, mạnh ở cảnh phức tạp đông đúc nhưng nặng hơn.' },
          { label: 'Segmentation, OCR & Multimodal', detail: 'U-Net (y tế/semantic), Mask R-CNN (instance), SAM (promptable segmentation zero-shot). OCR (PaddleOCR/EasyOCR/VLM). CLIP & VLM (Gemini/Qwen-VL) mở ra khả năng nhận diện zero-shot bằng ngôn ngữ tự nhiên.' }
        ],
        diagram: `Image ──▶ [Backbone + Neck (FPN/PAN)] ──▶ [Detection Head]
                                                │
                              (Raw Boxes: ~8400 ứng viên)
                                                │
                                                ▼
                              [Confidence Filter + NMS (IoU)]
                                                │
                                                ▼
                              Final Detections: [(x1,y1,x2,y2, class, conf)]`,
        table: {
          caption: 'So sánh 3 họ mô hình Object Detection theo tốc độ, độ chính xác và phần cứng',
          headers: ['Mô hình', 'Tốc độ (Latency)', 'Độ chính xác (COCO mAP)', 'Phần cứng phù hợp'],
          rows: [
            ['YOLOv8n / YOLO11n', 'Cực nhanh (1.5–4 ms trên T4)', 'Trung bình-khá (~37–39%)', 'CPU mạnh, Jetson Nano/Orin, Edge camera'],
            ['YOLO11m / YOLO11l', 'Nhanh (5–12 ms trên T4)', 'Cao (~51–53%)', 'GPU tầm trung (T4, RTX 3060/4070) — Production mặc định'],
            ['RT-DETR / DETR', 'Trung bình (10–25 ms trên T4)', 'Rất cao (~53–55%+, không cần NMS)', 'Server GPU khi cảnh đông vật thể chồng chéo']
          ]
        }
      },
      codeLab: {
        goal: 'Tự cài đặt hàm tính IoU và thuật toán Non-Maximum Suppression (NMS) từ đầu bằng NumPy để hiểu tận gốc hậu xử lý của Object Detection.',
        filename: 'iou_and_nms.py',
        code: `import numpy as np

def compute_iou(box, boxes):
    # box: [x1, y1, x2, y2], boxes: (N, 4)
    x1 = np.maximum(box[0], boxes[:, 0])
    y1 = np.maximum(box[1], boxes[:, 1])
    x2 = np.minimum(box[2], boxes[:, 2])
    y2 = np.minimum(box[3], boxes[:, 3])
    inter = np.maximum(0.0, x2 - x1) * np.maximum(0.0, y2 - y1)
    area_box = (box[2] - box[0]) * (box[3] - box[1])
    area_boxes = (boxes[:, 2] - boxes[:, 0]) * (boxes[:, 3] - boxes[:, 1])
    return inter / (area_box + area_boxes - inter + 1e-9)

def nms(boxes, scores, iou_thresh=0.5):
    order = np.argsort(scores)[::-1]
    keep = []
    while len(order) > 0:
        i = order[0]
        keep.append(int(i))
        if len(order) == 1:
            break
        ious = compute_iou(boxes[i], boxes[order[1:]])
        order = order[1:][ious <= iou_thresh]
    return keep

boxes = np.array([
    [100, 100, 210, 210],  # Box 0: tự tin nhất
    [105, 102, 208, 212],  # Box 1: trùng gần hết với Box 0 -> bị loại
    [300, 300, 400, 420],  # Box 2: vật thể khác -> giữ lại
], dtype=float)
scores = np.array([0.92, 0.81, 0.88])

kept = nms(boxes, scores, iou_thresh=0.5)
print("Kept indices after NMS:", kept)
print("Kept boxes:\n", boxes[kept])`,
        explanations: [
          'np.maximum(0.0, x2 - x1) cực kỳ quan trọng: nếu 2 box không giao nhau thì `x2 - x1` âm, phải kẹp về 0.',
          'Thuật toán sắp xếp giảm dần theo confidence score, giữ box cao nhất rồi loại bỏ các box trùng lặp vượt `iou_thresh`.'
        ],
        expectedOutput: `Kept indices after NMS: [0, 2]
Kept boxes:
 [[100. 100. 210. 210.]
  [300. 300. 400. 420.]]`
      },
      pitfalls: [
        { mistake: 'Đặt `iou_thresh` của NMS quá thấp (0.2) làm xóa mất các vật thể đứng sát nhau (vd: người trong đám đông).', fix: 'Thử nghiệm `iou_thresh` quanh `0.45 – 0.65` trên tập Val hoặc dùng Soft-NMS / DETR cho cảnh đông đúc.' },
        { mistake: 'Chỉ nhìn mAP@50 mà không xem mAP@50:95 khi bài toán cần cắt crop chính xác (như đọc biển số xe).', fix: 'Với bài toán crop -> OCR, ưu tiên tối ưu mAP@50:95 để khung bám sát vật thể.' },
        { mistake: 'Dùng VLM lớn cho bài toán đếm 50 vật thể/giây trên video CCTV.', fix: 'Dùng YOLO nhẹ chạy 60 FPS để detect/track, chỉ gọi VLM khi cần phân tích ngữ nghĩa phức tạp theo sự kiện.' }
      ],
      productionNote: 'Hệ thống CV thực chiến thường là pipeline lai (Hybrid): YOLO detect tốc độ cao -> Crop vùng quan tâm -> OCR/Classifier/VLM xử lý chi tiết.',
      homework: {
        core: 'Viết thêm hàm tính Precision, Recall và AP@50 cho 1 lớp từ danh sách prediction boxes và ground-truth boxes.',
        bonus: 'Thử nghiệm Segment Anything (SAM) hoặc CLIP zero-shot trên 3 ảnh tự chụp và so sánh độ linh hoạt với YOLO.'
      },
      checklist: [
        'Tự viết và giải thích đúng thuật toán IoU & NMS',
        'Phân biệt chính xác mAP@50 và mAP@50:95',
        'Chọn đúng kiến trúc (YOLO vs DETR vs SAM vs VLM) cho từng bài toán cụ thể',
        'Hiểu kiến trúc Hybrid Pipeline trong Production CV'
      ],
      interview: [
        { q: 'mAP@50 và mAP@50:95 khác nhau như thế nào?', a: 'mAP@50 coi dự đoán là đúng (True Positive) chỉ cần IoU >= 0.50. mAP@50:95 lấy trung bình mAP qua 10 ngưỡng IoU từ 0.50, 0.55, ..., đến 0.95 — phản ánh chặt chẽ hơn độ chính xác tọa độ của bounding box.' },
        { q: 'Tại sao DETR không cần bước hậu xử lý NMS như các phiên bản YOLO truyền thống?', a: 'Vì DETR sử dụng bipartite matching (thuật toán Hungary) trong lúc huấn luyện để ép mỗi vật thể thật chỉ khớp duy nhất 1 object query (1-to-1 matching), nên model tự học cách không sinh box trùng lặp.' },
        { q: 'Khi nào nên dùng Vision-Language Model (VLM) thay vì train một model YOLO riêng?', a: 'Dùng VLM khi cần hiểu ngữ cảnh phức tạp, hỏi đáp mở (open-vocabulary), không có dữ liệu gán nhãn và chấp nhận latency 1–3 giây. Dùng YOLO khi cần tốc độ thời gian thực (10–100 FPS), chi phí cực thấp, chạy offline/edge và tọa độ chính xác.' }
      ],
      repos: [
        { name: 'ultralytics/ultralytics', url: 'https://github.com/ultralytics/ultralytics', desc: 'Framework YOLO (v8/v11) cho Detection, Segmentation, Pose & Classify.', tag: 'Detection' },
        { name: 'facebookresearch/sam2', url: 'https://github.com/facebookresearch/sam2', desc: 'Segment Anything Model 2 của Meta cho phân đoạn ảnh và video.', tag: 'Segmentation' },
        { name: 'openai/CLIP', url: 'https://github.com/openai/CLIP', desc: 'Mô hình đa phương thức kết nối ảnh và văn bản (Zero-shot Classification).', tag: 'Multimodal' }
      ]
    },
    {
      id: 12,
      title: 'Object Detection trên dữ liệu riêng',
      type: 'Thực hành',
      summary: 'Gán nhãn với Roboflow/CVAT, xuất định dạng YOLO, cấu hình data.yaml, huấn luyện YOLOv8/v11 trên dataset tùy chỉnh, đánh giá mAP/PR-curve và Error Analysis (FP/FN).',
      tags: ['yolo', 'roboflow', 'cvat', 'data-yaml', 'error-analysis'],
      mindset: {
        core: 'Trong Object Detection, 80% sự khác biệt giữa model 70% mAP và 92% mAP nằm ở CHẤT LƯỢNG GÁN NHÃN (data-centric AI), không phải đổi siêu tham số. Biết cách phân tích lỗi False Positive / False Negative sẽ giúp bạn cải thiện model nhanh gấp 5 lần.',
        analogy: 'Huấn luyện YOLO giống như dạy nhân viên kiểm hàng: nếu bạn vẽ khung mẫu cẩu thả (lúc ôm sát, lúc bỏ sót vật thể mờ), nhân viên sẽ bối rối và đoán bừa.'
      },
      deepDive: {
        points: [
          { label: 'Định dạng nhãn YOLO (.txt)', detail: 'Mỗi ảnh có 1 file `.txt` cùng tên, mỗi dòng: `<class_id> <x_center> <y_center> <width> <height>` — tất cả tọa độ được chuẩn hóa về `[0, 1]`.' },
          { label: 'Quy trình gán nhãn chuẩn (Roboflow / CVAT)', detail: 'Viết Labeling Guideline rõ ràng (vật thể bị che 50% có gán không?), kiểm tra ảnh nền không có vật thể (background images ~5-10% để giảm False Positive).' },
          { label: 'Huấn luyện YOLOv8 / YOLO11', detail: 'Chọn kích thước model phù hợp (`n/s/m`), bật Mosaic augmentation, điều chỉnh `imgsz` (640 hoặc 1280 nếu vật thể nhỏ như biển số từ xa).' },
          { label: 'Error Analysis bài bản', detail: 'Phân loại lỗi thành 4 nhóm: (1) False Positive (báo ảo trên nền), (2) False Negative (bỏ sót vật thể nhỏ/mờ), (3) Localization Error (khung lệch), (4) Confusion giữa 2 lớp.' }
        ],
        diagram: `dataset/
├── data.yaml              # path, train, val, names: {0: license_plate, ...}
├── images/
│   ├── train/ (img001.jpg, ...)
│   └── val/   (img101.jpg, ...)
└── labels/
    ├── train/ (img001.txt: "0 0.512 0.634 0.180 0.075")
    └── val/   (img101.txt)`,
        table: {
          caption: 'Kịch bản Error Analysis thực chiến sau lần train đầu tiên',
          headers: ['Triệu chứng lỗi', 'Nguyên nhân thường gặp', 'Cách sửa hiệu quả nhất'],
          rows: [
            ['Nhiều False Positive trên nền', 'Thiếu background images (ảnh không có vật thể)', 'Thêm 5-10% ảnh nền thật (file label .txt rỗng) vào tập train'],
            ['False Negative với vật thể nhỏ', 'Độ phân giải 640 làm vật thể nhỏ còn <10px', 'Tăng `imgsz=1280` hoặc dùng kỹ thuật SAHI (sliced inference)'],
            ['Box dự đoán bị lệch/rộng', 'Nhãn gán không đồng nhất giữa các annotator', 'Audit lại 50 ảnh lỗi nặng nhất và chuẩn hóa lại bounding box']
          ]
        }
      },
      codeLab: {
        goal: 'Tạo cấu hình `data.yaml`, script kiểm tra hợp lệ nhãn YOLO trước khi train, và pipeline train + val + error analysis với Ultralytics YOLO.',
        filename: 'train_custom_yolo.py',
        code: `from pathlib import Path
import yaml

# 1. Tạo file data.yaml chuẩn
data_cfg = {
    "path": str(Path("./custom_dataset").resolve()),
    "train": "images/train",
    "val": "images/val",
    "names": {0: "license_plate", 1: "helmet"}
}
with open("data.yaml", "w") as f:
    yaml.safe_dump(data_cfg, f, sort_keys=False)

# 2. Validator kiểm tra nhãn YOLO trước khi tốn GPU train
def validate_yolo_labels(label_dir: str, num_classes: int):
    errors = []
    for txt in Path(label_dir).glob("*.txt"):
        for line_no, line in enumerate(txt.read_text().splitlines(), 1):
            parts = line.strip().split()
            if len(parts) != 5:
                errors.append(f"{txt.name}:{line_no} sai số cột")
                continue
            cls_id, xc, yc, w, h = int(parts[0]), *map(float, parts[1:])
            if not (0 <= cls_id < num_classes and all(0 <= v <= 1 for v in (xc, yc, w, h)) and w > 0 and h > 0):
                errors.append(f"{txt.name}:{line_no} tọa độ/class ngoài miền")
    return errors

# 3. Train & Evaluate với Ultralytics (chạy sau khi có dữ liệu thật)
TRAIN_SNIPPET = """
from ultralytics import YOLO
model = YOLO("yolo11s.pt")
model.train(data="data.yaml", epochs=50, imgsz=640, batch=16, patience=15, project="runs/detect", name="exp1")
metrics = model.val(data="data.yaml")
print(f"mAP50: {metrics.box.map50:.4f} | mAP50-95: {metrics.box.map:.4f}")
"""
print("Đã tạo data.yaml thành công. Sẵn sàng chạy Ultralytics training!")`,
        explanations: [
          'Hàm `validate_yolo_labels` giúp phát hiện sớm lỗi tọa độ > 1.0 hoặc class_id vượt giới hạn trước khi chạy GPU.',
          '`patience=15` bật Early Stopping để tự động dừng khi val mAP không tăng sau 15 epochs, tiết kiệm GPU.'
        ],
        expectedOutput: `Đã tạo data.yaml thành công. Sẵn sàng chạy Ultralytics training!
# Khi chạy model.val():
mAP50: 0.9142 | mAP50-95: 0.6835`
      },
      pitfalls: [
        { mistake: 'Chia ảnh cắt từ cùng một đoạn video vào cả Train và Val làm mAP ảo lên 99% nhưng ra ngoài thất bại.', fix: 'Chia Train/Val theo cấp độ Video/Camera/Ngày quay, không chia ngẫu nhiên từng frame.' },
        { mistake: 'Bỏ quên không có ảnh âm (background images) khiến model thấy bất kỳ hình chữ nhật nào cũng báo là biển số.', fix: 'Bổ sung 5–10% ảnh nền thực tế không chứa vật thể vào tập Train.' },
        { mistake: 'Huấn luyện với `batch` quá nhỏ trên GPU yếu mà không chỉnh `imgsz` hoặc `model size`.', fix: 'Bắt đầu với `yolo11n/s` để verify pipeline chạy đúng trước khi nâng lên `yolo11m`.' }
      ],
      productionNote: 'Luôn lưu tập Test độc lập quay ở một địa điểm/ánh sáng khác hẳn tập Train để đo khả năng tổng quát hóa thật sự trước khi bàn giao khách hàng.',
      homework: {
        core: 'Tự gán nhãn tối thiểu 100 ảnh (hoặc dùng dataset Roboflow) cho 1 bài toán cụ thể (biển số xe, mũ bảo hộ, sản phẩm trên kệ), train YOLO11s, xuất PR-curve, Confusion Matrix và báo cáo Error Analysis ít nhất 5 ảnh lỗi.',
        bonus: 'Cải thiện ít nhất +3% mAP@50-95 ở vòng lặp thứ 2 bằng hành động từ Error Analysis (thêm background images, sửa nhãn hoặc tăng `imgsz`).'
      },
      checklist: [
        'Cấu trúc thư mục và `data.yaml` đúng chuẩn YOLO',
        'Không bị rò rỉ frame từ cùng 1 video giữa Train và Val',
        'Đạt mAP@50 hợp lý và đọc hiểu được PR-curve',
        'Có báo cáo Error Analysis phân rõ FP, FN và phương án sửa'
      ],
      interview: [
        { q: 'Khi phát hiện vật thể rất nhỏ trong ảnh độ phân giải 4K (ví dụ drone/CCTV), làm sao để YOLO không bỏ sót?', a: 'Không nên resize thẳng 4K xuống 640x640 vì vật thể nhỏ sẽ biến mất. Giải pháp chuẩn là dùng SAHI (Slicing Aided Hyper Inference): cắt ảnh lớn thành các mảnh chồng lấn, chạy YOLO trên từng mảnh rồi gộp kết quả lại bằng NMS.' },
        { q: 'Tại sao việc bổ sung background images (ảnh không có vật thể) lại quan trọng khi train YOLO?', a: 'Nếu tập train chỉ chứa ảnh có vật thể, model sẽ có thiên kiến luôn phải dự đoán ít nhất 1 box. Ảnh nền giúp model học cách giảm False Positive trên các bối cảnh thực tế không có mục tiêu.' },
        { q: 'Chia train/val cho dữ liệu trích xuất từ video cần lưu ý điều gì?', a: 'Phải chia theo nhóm video (group split theo video/camera/ngày) để tránh các frame liên tiếp giống nhau 99% xuất hiện ở cả train và val gây data leakage.' }
      ],
      repos: [
        { name: 'ultralytics/ultralytics', url: 'https://github.com/ultralytics/ultralytics', desc: 'Training, validation và export YOLOv8/YOLO11.', tag: 'Training' },
        { name: 'cvat-ai/cvat', url: 'https://github.com/cvat-ai/cvat', desc: 'Công cụ gán nhãn ảnh/video mã nguồn mở mạnh nhất cho team CV.', tag: 'Annotation' },
        { name: 'obss/sahi', url: 'https://github.com/obss/sahi', desc: 'Slicing Aided Hyper Inference — vũ khí nhận diện vật thể siêu nhỏ.', tag: 'Small Objects' }
      ]
    },
    {
      id: 13,
      title: 'Triển khai mô hình thị giác',
      type: 'Thực hành',
      summary: 'Xuất mô hình sang ONNX & benchmark tốc độ với PyTorch gốc, xử lý video/webcam thời gian thực bằng OpenCV kèm FPS, demo zero-shot CLIP/VLM và đóng gói web app Gradio.',
      tags: ['onnx', 'opencv', 'fps', 'clip', 'gradio'],
      mindset: {
        core: 'Model PyTorch nặng và phụ thuộc nguyên hệ sinh thái PyTorch ~2GB. Xuất sang ONNX Runtime giúp cắt gọn dung lượng triển khai xuống chỉ vài chục MB và tăng tốc độ suy luận CPU/GPU từ 1.5x đến 4x.',
        analogy: 'PyTorch là bản thiết kế kiến trúc dùng để thiết kế và chỉnh sửa ngôi nhà; ONNX là bản vẽ thi công chuẩn hóa giúp bất kỳ đội thợ nào (CPU, NVIDIA TensorRT, iOS CoreML) cũng xây và vận hành cực nhanh.'
      },
      deepDive: {
        points: [
          { label: 'ONNX & ONNX Runtime', detail: 'Chuẩn trao đổi đồ thị tính toán mở. Khi export, cần kiểm tra `opset_version` và so sánh sai số đầu ra (`np.allclose`) giữa PyTorch gốc và ONNX để đảm bảo không lệch số.' },
          { label: 'Benchmark công bằng', detail: 'Luôn chạy 10–20 lượt Warmup trước khi bấm giờ (để nạp cache/CUDA kernel), sau đó đo trung bình và P95 latency trên 100 lượt.' },
          { label: 'Real-time Video Loop với OpenCV', detail: 'Tính FPS mượt bằng trung bình trượt (EMA) thay vì `1 / dt` tức thời hay bị giật; giải phóng camera `cap.release()` trong khối `finally`.' },
          { label: 'Đóng gói demo bằng Gradio', detail: 'Cho phép stakeholder upload ảnh/video trực tiếp qua trình duyệt, kéo thanh trượt chỉnh Confidence threshold và xem kết quả ngay lập tức.' }
        ],
        diagram: `PyTorch Model (.pt) ──▶ [torch.onnx.export / model.export(format="onnx")]
                                       │
                                       ▼
                        ONNX Runtime Session (CPU / CUDA / CoreML)
                           ├──▶ Real-time OpenCV Video/Webcam (+ FPS overlay)
                           └──▶ Gradio Web Demo (+ Zero-shot CLIP / VLM tab)`,
        table: {
          caption: 'So sánh các định dạng triển khai mô hình Computer Vision',
          headers: ['Runtime / Format', 'Tốc độ suy luận', 'Độ gọn nhẹ triển khai', 'Môi trường lý tưởng'],
          rows: [
            ['PyTorch gốc (.pt)', '1.0x (Baseline)', 'Nặng (~2GB dependencies)', 'Nghiên cứu, prototype nhanh'],
            ['ONNX Runtime (.onnx)', '1.5x – 3.5x (CPU/GPU)', 'Rất gọn (~50MB runtime)', 'Server CPU/GPU đa nền tảng, Docker gọn nhẹ'],
            ['TensorRT (.engine)', '3x – 6x (NVIDIA GPU)', 'Phụ thuộc chính xác dòng GPU', 'High-throughput CCTV / NVIDIA Jetson Edge']
          ]
        }
      },
      codeLab: {
        goal: 'Export model PyTorch sang ONNX, kiểm tra độ lệch số học, benchmark tốc độ PyTorch vs ONNX Runtime và khung giao diện Gradio.',
        filename: 'export_onnx_benchmark.py',
        code: `import time
import numpy as np
import torch
import torchvision.models as models
import onnxruntime as ort

# 1. Load model & Export sang ONNX
model = models.mobilenet_v3_small(weights=None).eval()
dummy = torch.randn(1, 3, 224, 224)
onnx_path = "mobilenet_v3.onnx"

torch.onnx.export(
    model, dummy, onnx_path,
    input_names=["image"], output_names=["logits"],
    dynamic_axes={"image": {0: "batch"}, "logits": {0: "batch"}},
    opset_version=17,
)

# 2. Kiểm tra sai số đầu ra PyTorch vs ONNX
with torch.no_grad():
    pt_out = model(dummy).numpy()

sess = ort.InferenceSession(onnx_path, providers=["CPUExecutionProvider"])
ort_in = {"image": dummy.numpy()}
ort_out = sess.run(None, ort_in)[0]
print("Max abs diff:", float(np.max(np.abs(pt_out - ort_out))))

# 3. Benchmark có Warmup
def bench(fn, runs=50):
    for _ in range(10): fn()  # Warmup
    t0 = time.perf_counter()
    for _ in range(runs): fn()
    return (time.perf_counter() - t0) / runs * 1000

t_pt = bench(lambda: model(dummy))
t_ort = bench(lambda: sess.run(None, ort_in))
print(f"PyTorch CPU: {t_pt:.2f} ms | ONNX CPU: {t_ort:.2f} ms | Speedup: {t_pt/t_ort:.2f}x")`,
        explanations: [
          'dynamic_axes={0: "batch"} cho phép file ONNX chạy được với mọi batch size (1, 8, 32...) thay vì bị khóa cứng batch=1.',
          'Kiểm tra `Max abs diff` (< 1e-4) là bước nghiệm thu bắt buộc sau khi convert model.'
        ],
        expectedOutput: `Max abs diff: 2.384185791015625e-06
PyTorch CPU: 14.82 ms | ONNX CPU: 5.21 ms | Speedup: 2.84x`
      },
      pitfalls: [
        { mistake: 'Quên gọi `.eval()` trước khi `torch.onnx.export` khiến Dropout/BatchNorm ở trạng thái train bị đóng băng sai vào file ONNX.', fix: 'Luôn đảm bảo `model.eval()` trước khi export.' },
        { mistake: 'Đo benchmark không có bước Warmup nên kết quả bị nhiễu bởi thời gian khởi tạo bộ nhớ.', fix: 'Luôn chạy 10-20 lượt warmup và báo cáo cả Mean lẫn P95 latency.' },
        { mistake: 'Tiền xử lý ảnh ở lúc chạy ONNX (BGR/RGB, resize, normalize) khác với lúc train PyTorch làm độ chính xác tụt thê thảm.', fix: 'Đóng gói hàm `preprocess(img)` thành 1 module dùng chung duy nhất.' }
      ],
      productionNote: 'Nếu triển khai YOLO trên CPU server không có GPU, export sang `format="onnx"` hoặc `format="openvino"` (trên Intel CPU) có thể tăng tốc độ FPS lên gấp 2–4 lần ngay lập tức.',
      homework: {
        core: 'Xuất model YOLO từ Buổi 12 sang ONNX, lập bảng benchmark FPS giữa PyTorch và ONNX Runtime trên video test, và đóng gói thành ứng dụng web Gradio có thanh chỉnh Confidence Threshold.',
        bonus: 'Thêm tab thứ 2 trong Gradio dùng CLIP zero-shot hoặc gọi VLM API (Gemini/OpenAI Vision) để mô tả chi tiết vùng ảnh mà YOLO vừa cắt ra.'
      },
      checklist: [
        'Export thành công ONNX với `dynamic_axes` và sai số < 1e-4',
        'Có bảng benchmark tốc độ (có warmup) giữa PyTorch và ONNX',
        'Script OpenCV hiển thị bounding box + FPS mượt trên video/webcam',
        'Ứng dụng Gradio chạy ổn định, giao diện rõ ràng cho người dùng cuối'
      ],
      interview: [
        { q: 'ONNX Runtime tối ưu tốc độ suy luận bằng cơ chế nào?', a: 'ONNX Runtime thực hiện tối ưu đồ thị tính toán (graph optimizations) như gộp tầng Conv+BatchNorm+ReLU thành 1 phép toán duy nhất (operator fusion), loại bỏ node thừa, tối ưu bố cục bộ nhớ và tận dụng tập lệnh phần cứng (AVX-512, TensorRT, CoreML).' },
        { q: 'Sau khi convert model từ PyTorch sang ONNX/TensorRT, làm sao đảm bảo model không bị lỗi ngầm?', a: 'Chạy đối chiếu đầu ra (numerical parity check) trên cùng input kiểm tra `max_abs_diff < 1e-4`, và chạy lại toàn bộ tập Validation để đảm bảo mAP/Accuracy không bị sụt giảm.' },
        { q: 'Trong luồng xử lý video real-time, làm sao tránh hiện tượng lag khi tốc độ camera (30 FPS) nhanh hơn tốc độ model (15 FPS)?', a: 'Tách luồng đọc frame (producer thread) với buffer size = 1 (luôn lấy frame mới nhất, bỏ qua frame cũ bị ứ đọng) khỏi luồng inference (consumer thread), thay vì xếp hàng chờ gây trễ tăng dần.' }
      ],
      repos: [
        { name: 'microsoft/onnxruntime', url: 'https://github.com/microsoft/onnxruntime', desc: 'Engine suy luận ONNX đa nền tảng tối ưu tốc độ cho CPU & GPU.', tag: 'Inference' },
        { name: 'gradio-app/gradio', url: 'https://github.com/gradio-app/gradio', desc: 'Xây dựng giao diện web demo tương tác cho mô hình AI chỉ với vài dòng Python.', tag: 'Demo UI' },
        { name: 'opencv/opencv-python', url: 'https://github.com/opencv/opencv-python', desc: 'Thư viện xử lý ảnh và luồng video thời gian thực chuẩn công nghiệp.', tag: 'Video/Image' }
      ]
    }
  ]
};
