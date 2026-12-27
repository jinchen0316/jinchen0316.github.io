---
title: '科學與技術'
description: '從基礎科學一路走到前沿技術。'
date: '2026-12-24T00:00:00+08:00'
# 第二層地圖：一列最多三個領域。
# ordered: true 表示由上往下有先後順序（先懂什麼、再學什麼）；不寫就只表示彼此相關。
# 領域：id（不可重複）、name、text、links（相關領域與原因，只能指向上方或同一列左邊的領域）、topics
# 主題：name 之外擇一填 roadmap（content/roadmap/ 檔名）或 article（文章檔名）；都不填就顯示為「還沒寫」
ordered: true
atlas:
  - - id: physics
      name: 物理
      text: 解釋物質與能量怎麼運作。電路、電磁波、核反應和量子位元，追到最底層都是物理。
      topics: [{name: 電磁學}, {name: 量子力學}, {name: 核物理}]
    - id: math
      name: 數學
      text: 描述與推理的共同語言。線性代數和機率撐起人工智慧，離散數學撐起演算法和密碼學。
      topics: [{name: 線性代數}, {name: 機率與統計}, {name: 微積分}, {name: 離散數學}]
    - id: life
      name: 生命科學
      text: 從分子、細胞到大腦，了解生物怎麼運作，是生醫科技的起點。
      topics: [{name: 分子生物學}, {name: 蛋白質科學, article: protein-science}, {name: 學習與記憶, article: learning-and-memory}, {name: 幹細胞, article: ips-cells}, {name: 外泌體, article: exosomes}, {name: 腫瘤免疫, article: cancer-immunology}]
  - - id: energy
      name: 能源
      text: 把自然界的能量轉成可以使用的電力，並穩定送到需要的地方。
      links: [{id: physics, why: 核分裂、熱力與電磁感應是發電的原理。}]
      topics: [{name: 核能發電, article: nuclear-power}, {name: 再生能源}, {name: 電網與儲能}]
    - id: hardware
      name: 電腦硬體
      text: 從電晶體到處理器與記憶體，決定程式實際上能跑多快。
      links: [{id: physics, why: 電晶體的開關特性來自半導體物理。}, {id: math, why: 數位電路用布林代數與二進位表示一切。}]
      topics: [{name: 計算機結構, article: computer-architecture}, {name: 數位電路}, {name: 半導體製程}]
    - id: network
      name: 通訊與網路
      text: 讓資料可靠地從一端送到另一端，包含有線、無線與網際網路的協定。
      links: [{id: physics, why: 無線訊號就是電磁波。}, {id: math, why: 調變、編碼與訊號處理靠傅立葉轉換和機率。}]
      topics: [{name: 電腦網路, article: computer-networks}, {name: 無線通訊, article: wireless-ofdm-to-6g}, {name: 訊號處理}]
  - - id: systems
      name: 系統軟體
      text: 管理硬體資源，讓許多程式和許多機器能一起正確工作。
      links: [{id: hardware, why: 作業系統直接管理處理器與記憶體。}, {id: network, why: 多台機器要靠網路協調，也得面對延遲與斷線。}]
      topics: [{name: 作業系統}, {name: 分散式系統, article: distributed-systems}, {name: 資料庫}]
    - id: ai
      name: 人工智慧
      text: 從資料中學出規律，用來辨識、預測與生成內容。
      links: [{id: math, why: 模型訓練就是線性代數、機率與微積分的組合。}, {id: hardware, why: 大量平行運算的能力決定模型能做多大。}]
      topics: [{name: 機器學習}, {name: 深度學習}, {name: 影像辨識, article: image-recognition-overview}, {name: 大型語言模型}]
    - id: biotech
      name: 生醫科技
      text: 把生命科學的知識變成檢測、治療與藥物。
      links: [{id: life, why: 檢測與治療的目標都是基因、蛋白質和細胞。}, {id: ai, why: 定序資料與醫學影像越來越依賴模型分析。}]
      topics: [{name: 基因定序, article: dna-sequencing}, {name: 體外診斷, article: in-vitro-diagnostics}, {name: 基因編輯, article: crispr}, {name: mRNA, article: mrna-technology}, {name: CAR-T 細胞療法, article: car-t-cell-therapy}, {name: 3D 生物列印, article: 3d-bioprinting}, {name: AI 製藥, article: ai-drug-discovery}, {name: 藥物開發}]
  - - id: cloud
      name: 雲端與維運
      text: 把軟體穩定地部署到大量機器上，並持續更新、監控與擴充。
      links: [{id: systems, why: 容器和叢集建立在作業系統與分散式系統之上。}]
      topics: [{name: Kubernetes, roadmap: kubernetes}, {name: 容器}, {name: 自動化部署}]
    - id: security
      name: 資訊安全
      text: 找出系統可能被攻擊的地方，並用多層防護降低風險。
      links: [{id: systems, why: 權限、隔離與記憶體安全都在這一層。}, {id: network, why: 許多攻擊與防護都發生在網路上。}]
      topics: [{name: 計算機安全, article: computer-security}, {name: 密碼學}]
    - id: frontier
      name: 跨領域前沿
      text: 單一領域做不到的題目，需要把前面幾條路線合在一起。
      links: [{id: physics, why: 量子計算直接利用疊加與糾纏。}, {id: ai, why: 腦機介面與機器人靠模型解讀訊號。}, {id: biotech, why: 植入式裝置必須與人體組織長期共處。}]
      topics: [{name: 量子計算, article: quantum-computing}, {name: 腦機介面, article: brain-computer-interface}, {name: 機器人}]
---
