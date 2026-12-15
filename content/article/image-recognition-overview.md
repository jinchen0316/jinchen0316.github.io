---
date: '2026-12-14T00:00:00+08:00'
draft: false
title: '影像辨識技術綜論：從手工特徵到視覺基礎模型'
categories: ['技術']
---

## 一、前言

影像辨識（Image Recognition）是電腦視覺（Computer Vision）的核心任務，目標是讓機器從像素矩陣中萃取語意資訊，判斷影像中「有什麼」、「在哪裡」以及「長什麼樣子」。自 2012 年 AlexNet 在 ImageNet 大規模視覺辨識挑戰賽（ILSVRC）中以大幅差距奪冠以來，深度學習徹底改變了此領域的研究典範。本文將從問題定義出發，依序探討傳統特徵工程、卷積神經網路、Vision Transformer、訓練策略、自監督與多模態學習、評估指標，以及模型部署最佳化等技術面向。

## 二、問題定義與任務分類

一張 RGB 影像可表示為張量 \(X \in \mathbb{R}^{H \times W \times 3}\)，影像辨識即是學習一個映射函數 \(f_\theta \colon X \to Y\)，其中 \(Y\) 的形式取決於任務類型：

  - 影像分類（Image Classification）：輸出單一或多個類別標籤，\(Y \in \{1, \dots, K\}\)。
  - 物件偵測（Object Detection）：輸出一組邊界框 \((x, y, w, h)\) 及其對應類別與信心分數。
  - 語意分割（Semantic Segmentation）：對每個像素指定類別，\(Y \in \{1, \dots, K\}^{H \times W}\)。
  - 實例分割（Instance Segmentation）：在語意分割基礎上區分同類別的不同個體，如 Mask R-CNN。
  - 全景分割（Panoptic Segmentation）：統一處理可數物件（things）與不可數背景（stuff）。

這些任務在難度上逐層遞進：分類只需全域語意，偵測需要空間定位，分割則要求像素級的精細預測。

## 三、傳統方法：手工特徵工程

深度學習興起前，影像辨識主要採用「特徵擷取 + 分類器」的兩階段流程。研究者依據領域知識設計具備不變性（invariance）的區域描述子：

  - SIFT（Scale-Invariant Feature Transform）：透過高斯差分（DoG）金字塔偵測尺度空間極值點，並以 4×4 區塊、每區 8 方向的梯度直方圖構成 128 維描述子，對尺度與旋轉具不變性。
  - HOG（Histogram of Oriented Gradients）：將影像切分為 cell，統計梯度方向直方圖並以 block 進行正規化，搭配線性 SVM 在行人偵測上表現優異。
  - Haar-like 特徵：結合積分影像（Integral Image）與 AdaBoost 級聯分類器，即經典的 Viola-Jones 人臉偵測器。
  - 視覺詞袋模型（Bag of Visual Words）：以 k-means 將局部描述子量化為「視覺詞彙」，再以直方圖表示整張影像，後續發展出 Fisher Vector、VLAD 等編碼方式。

手工特徵的根本限制在於其表達能力受限於設計者的先驗知識，難以捕捉高階語意，且不同任務往往需要重新設計特徵。

## 四、卷積神經網路（CNN）

### 4.1 卷積運算與歸納偏置

CNN 的核心是離散卷積運算。對輸入特徵圖 \(X\) 與卷積核 \(W\)，輸出特徵圖第 \((i, j)\) 位置、第 \(c\) 個通道的值為：

$$Y(i, j, c) = \sum_m \sum_n \sum_k W(m, n, k, c) \cdot X(i+m, j+n, k) + b_c$$

卷積層內建兩項關鍵的歸納偏置（inductive bias）：局部連接性（locality），即每個神經元只關注局部鄰域；以及權重共享（weight sharing），使模型具備平移等變性（translation equivariance）。相較於全連接層，參數量大幅降低。輸出空間尺寸可由下式計算：

$$H_{\text{out}} = \left\lfloor \frac{H_{\text{in}} + 2P - K}{S} \right\rfloor + 1$$

其中 \(K\) 為卷積核大小、\(P\) 為填補（padding）、\(S\) 為步幅（stride）。隨著網路加深，感受野（receptive field）逐層擴大，淺層學習邊緣、紋理等低階特徵，深層則組合出物件部件與整體語意，形成階層式特徵表示。

### 4.2 代表性架構演進

下表整理具代表性的影像分類架構（ImageNet-1K Top-1 準確率為各原始論文報告之約略數值，部分模型使用額外預訓練資料）：

| 架構 | 年份 | 核心技術貢獻 | Top-1 準確率（約） |
| :-: | :-: | :-: | :-: |
| AlexNet | 2012 | ReLU、Dropout、GPU 平行訓練 | 57% |
| VGG-16 | 2014 | 堆疊 3×3 小卷積核以加深網路 | 71.5% |
| GoogLeNet | 2014 | Inception 模組、多尺度平行分支 | 69.8% |
| ResNet-50 | 2015 | 殘差連接解決深層退化問題 | 76% |
| EfficientNet-B7 | 2019 | 深度、寬度、解析度複合縮放 | 84.3% |
| ViT-L/16 | 2020 | 影像切塊 + 純 Transformer | 87.8%（JFT-300M 預訓練） |
| ConvNeXt-XL | 2022 | 以 Transformer 設計原則現代化 CNN | 87.8%（ImageNet-22K 預訓練） |

### 4.3 殘差學習與正規化

He 等人（2015）發現，單純加深網路會出現訓練誤差反而上升的「退化問題」，這並非過擬合，而是最佳化困難所致。ResNet 引入恆等捷徑連接（identity shortcut），讓網路學習殘差映射：

$$y = F(x, \{W_i\}) + x$$

在反向傳播時，梯度可經由捷徑直接回傳，\(\partial y / \partial x = \partial F / \partial x + I\)，有效緩解梯度消失，使訓練上百層甚至上千層的網路成為可能。另一項關鍵技術是批次正規化（Batch Normalization），將每層輸入標準化為零均值、單位變異數後，再以可學習參數 \(\gamma\)、\(\beta\) 進行仿射變換，可加速收斂並允許使用較大學習率。

### 4.4 物件偵測與分割架構

  - 兩階段偵測器：R-CNN → Fast R-CNN → Faster R-CNN，以區域提議網路（RPN）產生候選框，再進行 RoI Pooling/RoI Align 與分類回歸，精度高但速度較慢。
  - 單階段偵測器：YOLO 系列與 SSD 將偵測視為密集回歸問題，一次前向傳播即可輸出結果；RetinaNet 提出 Focal Loss，\(\mathrm{FL}(p_t) = -\alpha_t (1 - p_t)^\gamma \log(p_t)\)，以降低大量簡單負樣本對損失的主導。
  - 特徵金字塔網路（FPN）：以由上而下路徑與橫向連接融合多尺度特徵，顯著改善小物件偵測。
  - 語意分割：FCN 以全卷積取代全連接層；U-Net 採用編碼器－解碼器加跳躍連接；DeepLab 引入空洞卷積（atrous convolution）與 ASPP 模組以擴大感受野而不損失解析度。

## 五、Vision Transformer 與注意力機制

### 5.1 從序列到影像

Dosovitskiy 等人（2020）提出的 ViT 將影像切分為 \(N\) 個大小為 \(P \times P\) 的 patch（\(N = HW/P^2\)），每個 patch 攤平後經線性投影成 \(D\) 維嵌入向量，加上位置編碼（positional embedding）與一個可學習的 \[CLS\] token，再送入標準 Transformer 編碼器。其核心為縮放點積自注意力（Scaled Dot-Product Self-Attention）：

$$\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left( \frac{QK^\top}{\sqrt{d_k}} \right) \cdot V$$

其中 \(Q = XW_Q\)、\(K = XW_K\)、\(V = XW_V\)。自注意力讓每個 patch 從第一層起就能與全圖所有 patch 交互，具備全域感受野。

### 5.2 歸納偏置與資料需求的權衡

由於 ViT 缺乏 CNN 的局部性與平移等變性等先驗，在中小型資料集上容易表現不佳；但在 JFT-300M 等大規模資料預訓練後，其效能可超越最佳 CNN。DeiT 透過知識蒸餾與強資料增強，使 ViT 僅用 ImageNet-1K 即可有效訓練。

### 5.3 計算複雜度與階層式設計

自注意力的計算複雜度為 \(O(N^2 \cdot D)\)，對高解析度影像（如偵測、分割任務）代價高昂。Swin Transformer 提出在不重疊的局部視窗內計算注意力，並以移位視窗（shifted window）實現跨視窗資訊交換，將複雜度降至與影像大小呈線性關係，同時建立類似 CNN 的階層式特徵金字塔，使其可直接作為各類下游任務的骨幹網路。

## 六、訓練策略與最佳化

### 6.1 損失函數

分類任務最常見的損失為交叉熵（Cross-Entropy）：

$$L_{\mathrm{CE}} = - \sum_k y_k \cdot \log(\hat{y}_k)$$

其中 \(\hat{y} = \mathrm{softmax}(z)\)

實務上常搭配標籤平滑（Label Smoothing），將 one-hot 標籤改為 \((1 - \varepsilon)\) 與 \(\varepsilon / K\) 的混合，以抑制模型過度自信、提升校準度與泛化能力。

### 6.2 最佳化器與學習率排程

  - SGD + Momentum：CNN 訓練的傳統選擇，通常搭配權重衰減（weight decay）與階梯式學習率下降。
  - AdamW：將權重衰減與自適應梯度更新解耦，是訓練 Transformer 類模型的標準配置。
  - 學習率排程：線性 warmup 搭配餘弦退火（cosine annealing）已成為主流，warmup 可避免訓練初期因梯度統計不穩定而發散。

### 6.3 資料增強與正則化

  - 幾何與色彩變換：隨機裁切、水平翻轉、色彩抖動等基本增強。
  - 自動化增強策略：AutoAugment、RandAugment 透過搜尋或隨機組合增強操作。
  - 樣本混合：Mixup 以 \(\tilde{x} = \lambda x_i + (1 - \lambda) x_j\) 線性內插影像與標籤；CutMix 則將一張影像的區塊貼至另一張，並依面積比例混合標籤。
  - 隨機深度（Stochastic Depth）與 Dropout：在訓練時隨機略過殘差分支或神經元，降低過擬合。

### 6.4 遷移學習

在大規模資料集上預訓練的骨幹網路，其淺層與中層特徵具高度通用性。下游任務通常凍結部分層或以較小學習率進行微調（fine-tuning）。近年也發展出參數高效微調方法，如 LoRA、Adapter、Visual Prompt Tuning，只需訓練少量額外參數即可適應新任務。

## 七、自監督學習與多模態模型

### 7.1 對比學習

標註成本是影像辨識的主要瓶頸。自監督學習（Self-Supervised Learning）透過設計前置任務（pretext task）從無標註資料中學習表徵。SimCLR、MoCo 等對比學習方法將同一影像的兩個增強視圖視為正樣本對，其他影像為負樣本，最佳化 InfoNCE 損失：

$$L = - \log \left[ \frac{\exp(\mathrm{sim}(z_i, z_j) / \tau)}{\sum_k \exp(\mathrm{sim}(z_i, z_k) / \tau)} \right]$$

其中 \(\mathrm{sim}\) 為餘弦相似度，\(\tau\) 為溫度參數。BYOL 與 DINO 則進一步證明，透過教師－學生架構與動量更新，不需負樣本也能避免表徵崩塌（representation collapse）。

### 7.2 遮罩影像建模

受 NLP 中 BERT 啟發，MAE（Masked Autoencoder）隨機遮蔽高達 75% 的影像 patch，僅將可見 patch 送入編碼器，再由輕量解碼器重建被遮蔽區域的像素。由於編碼器只處理約四分之一的 token，預訓練效率顯著提升，且學得的表徵在微調後表現優異。

### 7.3 視覺－語言模型

CLIP 以約 4 億組網路蒐集的影像－文字配對進行對比式預訓練，使影像編碼器與文字編碼器映射至共享的嵌入空間。推論時只需將類別名稱組成提示詞（如「a photo of a {class}」），計算影像與各文字嵌入的相似度，即可實現零樣本分類（zero-shot classification），突破了固定類別集合的限制。此後的視覺基礎模型（如 SAM 對任意物件進行可提示分割）與多模態大型語言模型，更將影像辨識推向開放詞彙（open-vocabulary）與通用理解的方向。

## 八、評估指標

  - Top-1 / Top-5 準確率：預測機率最高的 1 個或前 5 個類別中包含正確答案的比例，為分類任務標準指標。
  - IoU（Intersection over Union）：\(\mathrm{IoU} = \lvert A \cap B \rvert / \lvert A \cup B \rvert\)，衡量預測框或遮罩與真值的重疊程度。
  - mAP（mean Average Precision）：對每個類別依信心分數繪製 Precision-Recall 曲線並計算曲線下面積（AP），再對所有類別取平均。COCO 基準另以 IoU 閾值 0.50 至 0.95（間隔 0.05）的平均值作為主要指標，更嚴格地評估定位精度。
  - mIoU：語意分割中各類別 IoU 的平均值。
  - 效率指標：參數量（Params）、浮點運算量（FLOPs）、推論延遲（latency）與吞吐量（throughput），在實際部署中與精度同等重要。

## 九、模型壓縮與部署

將影像辨識模型部署至邊緣裝置或即時系統時，需在精度、延遲與記憶體之間取得平衡。常見技術包括：

  - 量化（Quantization）：將 FP32 權重與激活值轉換為 FP16、INT8 甚至更低位元，可分為訓練後量化（PTQ）與量化感知訓練（QAT）。INT8 量化通常可帶來 2 至 4 倍的加速與 4 倍的模型體積縮減。
  - 剪枝（Pruning）：移除冗餘權重（非結構化剪枝）或整個通道、卷積核（結構化剪枝）；後者較易在一般硬體上取得實際加速。
  - 知識蒸餾（Knowledge Distillation）：以大型教師模型的軟標籤（soft label）指導小型學生模型學習，損失中常包含以溫度 \(T\) 軟化的 KL 散度項。
  - 高效架構設計：MobileNet 的深度可分離卷積（depthwise separable convolution）將標準卷積拆解為逐通道卷積與 1×1 逐點卷積，計算量約降為原本的 \(1/N + 1/K^2\)；ShuffleNet、EfficientNet-Lite 亦屬此類。
  - 推論框架：ONNX 作為跨框架中介格式，再透過 TensorRT、OpenVINO、TFLite、Core ML 等引擎進行運算子融合（operator fusion）與硬體特定最佳化。

## 十、挑戰與未來展望

  - 穩健性：模型易受對抗樣本（adversarial examples）攻擊，微小且人眼難以察覺的擾動即可導致錯誤分類；對分佈偏移（distribution shift）如天候、光照、感測器差異亦相當敏感。
  - 長尾分佈與少樣本學習：真實世界類別分佈極度不均，稀有類別樣本不足，需借助重採樣、重加權或元學習（meta-learning）等方法。
  - 可解釋性：Grad-CAM 等顯著圖方法可視覺化模型關注區域，但距離真正理解模型決策機制仍有距離，在醫療、自駕等高風險領域尤為關鍵。
  - 偏差與隱私：訓練資料中的社會偏差可能被模型放大，人臉辨識等應用亦涉及隱私與法規議題。
  - 運算成本：基礎模型的訓練需要大量算力與能源，如何提升資料與運算效率是持續的研究方向。

## 十一、結論

影像辨識技術歷經從手工特徵、卷積神經網路到 Transformer 與視覺基礎模型的演進，其發展脈絡反映出一個清晰的趨勢：減少人為設計的先驗，轉而依賴大規模資料與可擴展的模型架構，讓表徵從資料中自動湧現。然而，CNN 與 Transformer 的界線正逐漸模糊，兩者在設計上相互借鏡；自監督與多模態學習則大幅降低了對人工標註的依賴。展望未來，如何在通用能力、運算效率、穩健性與可信賴性之間取得平衡，將是影像辨識從實驗室走向更廣泛真實應用的關鍵課題。

## 參考文獻

  - Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet Classification with Deep Convolutional Neural Networks. NeurIPS.
  - He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep Residual Learning for Image Recognition. CVPR.
  - Ren, S., He, K., Girshick, R., & Sun, J. (2015). Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks. NeurIPS.
  - Lin, T.-Y., Goyal, P., Girshick, R., He, K., & Dollár, P. (2017). Focal Loss for Dense Object Detection. ICCV.
  - Dosovitskiy, A., et al. (2021). An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale. ICLR.
  - Liu, Z., et al. (2021). Swin Transformer: Hierarchical Vision Transformer using Shifted Windows. ICCV.
  - Chen, T., Kornblith, S., Norouzi, M., & Hinton, G. (2020). A Simple Framework for Contrastive Learning of Visual Representations. ICML.
  - He, K., et al. (2022). Masked Autoencoders Are Scalable Vision Learners. CVPR.
  - Radford, A., et al. (2021). Learning Transferable Visual Models From Natural Language Supervision. ICML.
