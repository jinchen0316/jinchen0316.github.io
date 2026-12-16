---
date: '2026-12-16T09:35:24+08:00'
draft: false
title: '分散式系統的核心原理：從一致性、共識到容錯設計'
categories: ['技術']
---

當單一機器的運算、儲存或可用性無法滿足需求時，系統就必須跨越多個節點協同運作。分散式系統的本質，是在「不可靠的網路」、「不同步的時鐘」與「隨時可能故障的節點」這三個前提下，仍然提供可預期的正確性與效能。本文從理論基礎出發，依序探討 CAP 與 PACELC 取捨、一致性模型、邏輯時間、共識演算法、複製與分區策略、分散式交易，最後整理實務上的工程模式。

## 一、分散式系統的基本假設與故障模型

設計任何分散式協定前，必須先明確定義系統模型（system model），因為同一個演算法在不同模型下的正確性可能完全不同。常見的模型維度包括：

### 1\. 時序模型（Timing Model）

  - 同步模型（Synchronous）：訊息延遲與處理時間有已知上界。理論上容易分析，但在真實網路中幾乎不成立。
  - 非同步模型（Asynchronous）：不對延遲做任何假設。FLP 不可能定理（Fischer, Lynch, Paterson, 1985）證明，在此模型下只要有一個節點可能崩潰，就不存在能保證終止的確定性共識演算法。
  - 部分同步模型（Partially Synchronous）：系統在某個未知時間點（GST, Global Stabilization Time）之後會表現為同步。Paxos、Raft 等實務演算法皆基於此模型：安全性（safety）永遠成立，活性（liveness）則在網路穩定後才保證。

### 2\. 節點故障模型

  - Crash-stop：節點故障後永久停止。
  - Crash-recovery：節點可能崩潰後重啟，需依賴持久化儲存（如 WAL）恢復狀態。這是多數資料庫與共識系統的實際模型。
  - 拜占庭故障（Byzantine）：節點可能任意偏離協定，包括惡意行為。容忍 \(f\) 個拜占庭節點至少需要 \(3f + 1\) 個節點（如 PBFT），常見於區塊鏈與高安全需求場景。

### 3\. 網路故障模型

網路可能遺失、延遲、重複或亂序傳遞訊息，也可能發生網路分區（network partition）。值得注意的是，接收端無法區分「對方已崩潰」與「訊息只是很慢」——這正是分散式系統中故障偵測困難的根源。

## 二、CAP 定理與 PACELC

CAP 定理（Brewer 提出，Gilbert 與 Lynch 於 2002 年證明）指出：當網路分區（P）發生時，系統只能在線性一致性（C, Consistency）與可用性（A, Availability）之間擇一。由於分區在實務上無法避免，CAP 真正的意義是「分區期間要犧牲 C 還是 A」。

CAP 常被誤讀為三選二，且它只描述分區發生時的行為。Daniel Abadi 提出的 PACELC 補足了這一點：若發生分區（P），在可用性（A）與一致性（C）間取捨；否則（E, Else），在延遲（L, Latency）與一致性（C）間取捨。

| 系統 | 分區時（PA / PC） | 正常時（EL / EC） | 說明 |
| :-- | :-- | :-- | :-- |
| Cassandra / DynamoDB（預設） | PA | EL | 以 quorum 參數調整，預設偏向低延遲與高可用 |
| Google Spanner | PC | EC | 以 TrueTime 與 Paxos 提供外部一致性 |
| etcd / ZooKeeper | PC | EC | 基於 Raft / ZAB，少數派分區不可寫入 |
| MongoDB（majority 寫入） | PC | EC | 可透過 read/write concern 調整 |

表一：常見系統的 PACELC 分類（實際行為依設定而異）

## 三、一致性模型光譜

「一致性」在分散式系統中並非二元概念，而是一條由強到弱的光譜。越強的模型越容易推理，但需要更多協調，代價是延遲與可用性。

  - 線性一致性（Linearizability）：每個操作看起來都在其呼叫與回應之間的某個瞬間原子地生效，且符合真實時間順序。這是單一物件上最強的保證，分散式鎖與 leader election 通常需要它。
  - 序列一致性（Sequential Consistency）：所有節點看到相同的全域操作順序，且符合各行程的程式順序，但不要求與真實時間一致。
  - 因果一致性（Causal Consistency）：具有因果關係（happens-before）的操作，所有節點都以相同順序觀察；並行操作則可能以不同順序呈現。它是在不犧牲可用性前提下可達成的最強模型之一。
  - 會話保證（Session Guarantees）：包括 Read-Your-Writes、Monotonic Reads、Monotonic Writes、Writes-Follow-Reads，常以 sticky session 或版本向量實作。
  - 最終一致性（Eventual Consistency）：若不再有新寫入，所有副本最終會收斂到相同值。它只保證收斂，不保證收斂前讀到什麼。

需特別區分的是：交易隔離等級中的 Serializability 描述的是多物件交易的順序，而 Linearizability 描述的是單物件的即時性。兩者結合稱為 Strict Serializability，Spanner 所提供的外部一致性即屬此類。

## 四、時間、時鐘與事件順序

在分散式系統中，各節點的物理時鐘存在漂移（clock drift），NTP 同步的誤差可能達數毫秒到數百毫秒，且時鐘可能向後跳。因此「以時間戳判定先後」在沒有額外機制下是不安全的，例如 Last-Write-Wins 可能因時鐘偏差而靜默遺失資料。

### 1\. Lamport 邏輯時鐘

Lamport（1978）定義了 happens-before 關係（\(\to\)），並以單調遞增的計數器實作邏輯時鐘：

1.  每個本地事件發生前，計數器 \(C\) 加一。
2.  送出訊息時附帶目前的 \(C\)。
3.  接收訊息時，令 \(C = \max(C_{\text{local}}, C_{\text{msg}}) + 1\)。

Lamport 時鐘保證：若 \(a \to b\)，則 \(C(a) < C(b)\)；但反向不成立，因此無法判斷兩事件是否為並行。

### 2\. 向量時鐘（Vector Clock）

向量時鐘為每個節點維護一個長度為 \(N\) 的向量。比較兩個向量 \(V\) 與 \(W\)：若 \(V\) 的每個分量都 \(\le W\) 且至少一個嚴格小於，則 \(V \to W\)；若兩者互不支配，則為並行事件（concurrent）。Dynamo 類系統以此偵測寫入衝突，再交由應用層或 CRDT 合併。缺點是向量大小隨節點數成長。

### 3\. 混合邏輯時鐘與 TrueTime

混合邏輯時鐘（HLC）結合物理時間與邏輯計數器，在保留因果順序的同時讓時間戳接近真實時間，被 CockroachDB、YugabyteDB 採用。Google Spanner 則以 GPS 與原子鐘提供帶有誤差區間的 TrueTime API（TT.now() 回傳 \[earliest, latest\]），交易提交時執行 commit-wait，等待誤差區間過去，以此實現全域外部一致性。

## 五、共識演算法：Paxos 與 Raft

共識（Consensus）要求一組節點對某個值達成一致，並滿足三個性質：Agreement（所有正確節點決定相同的值）、Validity（決定的值必須是某節點提出的）、Termination（所有正確節點最終都會做出決定）。共識是實作複製狀態機（Replicated State Machine）、分散式鎖與 leader election 的基礎。

### 1\. Quorum 的數學基礎

在 \(N\) 個節點中，只要任兩個多數派（majority quorum，大小 \(\lfloor N/2 \rfloor + 1\)）必然有交集，就能保證先前已決定的值不會被覆蓋。因此 \(2f + 1\) 個節點可以容忍 \(f\) 個崩潰故障。推廣到讀寫 quorum：只要 \(R + W > N\)，讀取必然能觀察到最新一次成功的寫入。

### 2\. Paxos

Basic Paxos 分為兩階段：Phase 1（Prepare/Promise），Proposer 以提案編號 \(n\) 向多數派請求承諾不再接受編號小於 \(n\) 的提案，並取回已接受的最高編號值；Phase 2（Accept/Accepted），Proposer 以該值（或自己的值，若無先前值）請求多數派接受。Multi-Paxos 透過穩定的 leader 省略重複的 Phase 1，讓每個日誌項目只需一次往返。Paxos 的正確性證明精簡，但工程實作細節（成員變更、日誌壓縮）缺乏明確規範。

### 3\. Raft

Raft（Ongaro & Ousterhout, 2014）以可理解性為設計目標，將共識拆解為三個子問題：

  - Leader Election：節點分為 Follower、Candidate、Leader 三種角色。Follower 在隨機化的 election timeout（例如 150–300 ms）內未收到心跳即轉為 Candidate，遞增 term 並請求投票；每個 term 每個節點最多投一票，且只投給日誌至少與自己一樣新的候選者。
  - Log Replication：Leader 透過 AppendEntries RPC 複製日誌，附帶 prevLogIndex 與 prevLogTerm 做一致性檢查；當某項目被多數派持久化後即視為 committed，並套用到狀態機。
  - Safety：Leader Completeness 性質保證任何已提交的項目必然出現在之後所有 term 的 leader 日誌中。注意 leader 只能透過提交「目前 term」的項目，間接提交先前 term 的項目。

實務上，Raft 還需處理成員變更（joint consensus 或單節點變更）、快照（snapshot）與日誌壓縮、以及 Pre-Vote 機制，以避免網路隔離後重新加入的節點以過高的 term 擾亂叢集。

此外，linearizable 讀取不能直接從 leader 本地狀態回傳，因為舊 leader 可能尚未察覺自己已被取代。常見解法包括 ReadIndex（先與多數派確認自己仍是 leader）或 Lease Read（依賴有界時鐘漂移的租約）。

## 六、複製與分區策略

### 1\. 複製拓撲

  - 單主複製（Single-Leader）：所有寫入經由 leader，可選擇同步或非同步複製。非同步複製在 failover 時可能遺失已確認的寫入。
  - 多主複製（Multi-Leader）：適用於跨資料中心部署，但必須處理寫入衝突，常見策略有 LWW、應用層合併與 CRDT。
  - 無主複製（Leaderless）：如 Dynamo 風格系統，客戶端直接寫入多個副本，以 quorum、read repair 與 anti-entropy（Merkle tree 比對）維持收斂。

### 2\. CRDT（無衝突複製資料型別）

CRDT 透過數學結構保證並行更新可以自動合併且結果確定。State-based CRDT 要求合併函數滿足交換律、結合律與冪等性（即構成 join-semilattice）；Operation-based CRDT 則要求並行操作可交換。常見的型別包括 G-Counter、PN-Counter、OR-Set 與 LWW-Register，廣泛應用於協作編輯與離線優先（local-first）應用。

### 3\. 資料分區（Sharding）

  - 範圍分區（Range Partitioning）：支援高效範圍查詢，但容易產生熱點，需要動態分裂（split）與合併。
  - 雜湊分區（Hash Partitioning）：分佈較均勻，但失去範圍查詢能力。
  - 一致性雜湊（Consistent Hashing）：節點增減時只需遷移約 \(K/N\) 的鍵；搭配虛擬節點（vnodes）改善負載均衡。

## 七、分散式交易

### 1\. 兩階段提交（2PC）

2PC 由協調者（coordinator）主導：Prepare 階段詢問所有參與者是否能提交，參與者持久化狀態並回覆 Yes/No；Commit 階段若全數同意則提交，否則中止。2PC 的致命缺點是阻塞：若協調者在參與者回覆 Yes 之後崩潰，參與者將持有鎖並陷入不確定狀態，直到協調者恢復。現代系統（如 Spanner、CockroachDB）會將協調者狀態本身透過 Paxos/Raft 複製，以消除單點故障。

### 2\. Saga 模式

在微服務架構中，長時間持有跨服務的鎖並不實際。Saga 將長交易拆分為一連串本地交易，每一步都定義對應的補償操作（compensating transaction）。可透過編排（Orchestration，中央協調器）或協同（Choreography，事件驅動）實作。Saga 犧牲了隔離性，因此需要語意鎖（semantic lock）、版本檢查等對策來處理中間狀態被讀取的問題。

### 3\. Transactional Outbox 與 CDC

「寫入資料庫並發送訊息」是典型的雙寫（dual write）問題。Transactional Outbox 將待發送事件與業務資料寫入同一個本地交易中的 outbox 表，再由獨立程序或 CDC（Change Data Capture，如 Debezium）讀取並發送到訊息佇列，以確保兩者原子性。

## 八、實務工程模式

  - 冪等性（Idempotency）：網路重試會導致重複請求。為寫入 API 設計 idempotency key，並在伺服器端記錄處理結果，使「至少一次傳遞（at-least-once）+ 冪等處理」達到等效的 exactly-once 語意。
  - 超時、重試與退避：採用指數退避加隨機抖動（exponential backoff with jitter），避免重試風暴；設定重試預算（retry budget）限制整體放大倍數。
  - 斷路器（Circuit Breaker）與艙壁（Bulkhead）：在下游持續失敗時快速失敗，並隔離資源池，防止級聯故障。
  - 背壓（Backpressure）與負載卸除（Load Shedding）：當佇列持續成長時，主動拒絕或降級低優先度請求，而非讓延遲無限上升。
  - 故障偵測：以心跳搭配 Phi Accrual Failure Detector 等自適應演算法，輸出懷疑程度而非二元判斷；大規模叢集可使用 SWIM 等 gossip 協定降低偵測負載。
  - Fencing Token：分散式鎖必須搭配單調遞增的 fencing token，由儲存層拒絕舊 token 的寫入，以防 GC 停頓或網路延遲導致兩個持有者同時寫入。
  - 可觀測性：以分散式追蹤（如 OpenTelemetry）傳遞 trace context，結合指標與結構化日誌，才能在跨服務呼叫鏈中定位尾延遲（tail latency）與故障根源。

### 驗證與測試

分散式系統的錯誤往往只在罕見的交錯執行（interleaving）下出現。業界常見的驗證手段包括：以 TLA+ 對協定做形式化規格與模型檢查（AWS 在 S3、DynamoDB 等服務上廣泛使用）、以 Jepsen 注入網路分區與時鐘偏移並檢查線性一致性、以確定性模擬測試（Deterministic Simulation Testing，如 FoundationDB 的做法）重現罕見故障，以及在正式環境中進行混沌工程（Chaos Engineering）。

## 九、結語

分散式系統設計的核心是在正確性、可用性、延遲與成本之間做出明確且有意識的取捨。理解系統模型與故障假設，是選擇一致性等級與協定的前提；共識演算法提供了建構強一致服務的基石；而冪等、退避、fencing 等工程模式，則決定系統在真實故障下能否優雅地運作。正如 Leslie Lamport 的名言：分散式系統是一種「你從未聽說過的某台電腦故障，就能讓你自己的電腦無法使用」的系統——好的設計，正是讓這種情況變得可預期、可控制。

## 參考文獻

  - Lamport, L. (1978). Time, Clocks, and the Ordering of Events in a Distributed System. Communications of the ACM.
  - Fischer, M., Lynch, N., & Paterson, M. (1985). Impossibility of Distributed Consensus with One Faulty Process. Journal of the ACM.
  - Lamport, L. (2001). Paxos Made Simple. ACM SIGACT News.
  - Gilbert, S., & Lynch, N. (2002). Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services. ACM SIGACT News.
  - DeCandia, G., et al. (2007). Dynamo: Amazon's Highly Available Key-value Store. SOSP.
  - Corbett, J. C., et al. (2012). Spanner: Google's Globally-Distributed Database. OSDI.
  - Abadi, D. (2012). Consistency Tradeoffs in Modern Distributed Database System Design. IEEE Computer.
  - Ongaro, D., & Ousterhout, J. (2014). In Search of an Understandable Consensus Algorithm. USENIX ATC.
  - Kleppmann, M. (2017). Designing Data-Intensive Applications. O'Reilly Media.
