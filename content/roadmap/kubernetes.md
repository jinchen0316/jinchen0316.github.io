---
# 一個檔案就是一張 roadmap。階段（stages）由上往下排；left、right 是主線兩側的群組。
# 群組有 title 會畫成一個框，沒有 title 就是單獨的節點。
# 節點：id（不可重複）、name、text、url（官方文件）、article（站內文章檔名，可省略）
# tag：core 必學、alt 擇一即可、later 進階
title: 'Kubernetes'
description: '從容器基礎到正式環境維運，一步一步學會 Kubernetes。'
date: '2026-12-23T00:00:00+08:00'
stages:
  - id: prerequisites
    name: 事前準備
    text: Kubernetes 建立在 Linux、網路和容器之上。先有這些底子，後面遇到問題時才知道該往哪一層找。
    left:
      - nodes:
          - {id: linux, name: Linux 基礎, tag: core, text: 熟悉命令列、行程、檔案權限與系統服務。容器本質上是受到隔離的 Linux 行程，登入節點或容器除錯時都會用到。, url: 'https://kubernetes.io/docs/concepts/architecture/cgroups/', label: Linux cgroup 與 Kubernetes}
          - {id: networking-basics, name: 網路基礎, tag: core, text: 了解 IP、連接埠、DNS、HTTP 與負載平衡。Kubernetes 的 Service 和對外流量都是這些觀念的組合。, article: computer-networks}
          - {id: yaml, name: YAML, tag: core, text: Kubernetes 的物件幾乎都用 YAML 描述。先弄懂縮排、清單與鍵值，可以避開很多初學者的錯誤。, url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/'}
          - {id: distributed-basics, name: 分散式觀念, tag: later, text: 共識、複寫與容錯可以解釋 etcd 為什麼需要多數節點存活，以及叢集為什麼採用最終一致的做法。, article: distributed-systems}
    right:
      - title: 容器
        nodes:
          - {id: container-image, name: 映像檔, tag: core, text: 映像檔把程式和執行環境包在一起。練習寫 Dockerfile、使用多階段建置縮小體積，並用明確的版本標籤。, url: 'https://kubernetes.io/docs/concepts/containers/images/'}
          - {id: docker, name: Docker, tag: core, text: 最常見的入門工具。先能在本機建置、執行並查看容器，再進到叢集。, url: 'https://docs.docker.com/learn/', label: Docker 入門}
          - {id: registry, name: 映像檔倉庫, tag: core, text: 叢集會從倉庫下載映像檔。了解如何推送映像檔，以及如何讓叢集取得私有倉庫的權限。, url: 'https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/'}

  - id: architecture
    name: 叢集架構
    text: 叢集分成控制平面和工作節點。你宣告想要的狀態，控制平面持續比對現況並把差距補上，這個循環是整個系統的核心。
    left:
      - title: 控制平面
        nodes:
          - {id: api-server, name: API Server, tag: core, text: 所有操作的唯一入口。kubectl、控制器和節點都透過它讀寫叢集狀態。, url: 'https://kubernetes.io/docs/concepts/architecture/#kube-apiserver'}
          - {id: etcd, name: etcd, tag: core, text: 存放叢集所有狀態的鍵值資料庫。它的資料遺失，等於整個叢集的設定遺失。, url: 'https://kubernetes.io/docs/concepts/architecture/#etcd'}
          - {id: scheduler, name: Scheduler, tag: core, text: 替尚未分配的 Pod 挑選合適的節點，依據包括資源需求、親和性與污點等條件。, url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/'}
          - {id: controller-manager, name: Controller Manager, tag: core, text: 執行各種控制器，例如維持副本數量、處理失聯的節點，讓現況趨近你宣告的狀態。, url: 'https://kubernetes.io/docs/concepts/architecture/controller/'}
    right:
      - title: 工作節點
        nodes:
          - {id: kubelet, name: kubelet, tag: core, text: 每個節點上的代理程式，負責啟動 Pod 裡的容器、執行健康檢查並回報狀態。, url: 'https://kubernetes.io/docs/concepts/architecture/#kubelet'}
          - {id: kube-proxy, name: kube-proxy, tag: later, text: 在節點上設定轉送規則，讓送到 Service 的流量抵達正確的 Pod。有些網路外掛會取代它。, url: 'https://kubernetes.io/docs/reference/networking/virtual-ips/'}
          - {id: container-runtime, name: 容器執行環境, tag: later, text: 真正執行容器的軟體，例如 containerd 與 CRI-O，透過 CRI 介面和 kubelet 溝通。, url: 'https://kubernetes.io/docs/setup/production-environment/container-runtimes/'}

  - id: setup
    name: 建立環境
    text: 先在自己的電腦上開一個小叢集練習。本機工具挑一個就好，不需要全部學會。
    left:
      - title: 本機叢集
        nodes:
          - {id: minikube, name: minikube, tag: alt, text: 適合第一次接觸的人，內建儀表板和多種附加元件，一行指令就能啟動。, url: 'https://minikube.sigs.k8s.io/docs/start/', label: minikube 入門}
          - {id: kind, name: kind, tag: alt, text: 用容器模擬節點，啟動很快，也常用在自動化測試。, url: 'https://kind.sigs.k8s.io/docs/user/quick-start/', label: kind 快速開始}
          - {id: k3s, name: k3s, tag: alt, text: 輕量的 Kubernetes 發行版，適合小型主機、邊緣裝置和家用實驗環境。, url: 'https://docs.k3s.io/quick-start', label: k3s 快速開始}
          - {id: kubeadm, name: kubeadm, tag: later, text: 自己動手組出叢集的官方工具。想深入了解各元件或準備 CKA 時再學。, url: 'https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/create-cluster-kubeadm/'}
    right:
      - nodes:
          - {id: kubectl, name: kubectl, tag: core, text: 操作叢集的主要工具。先熟悉 get、describe、apply、logs、exec 這幾個指令，就能完成大部分日常工作。, url: 'https://kubernetes.io/docs/reference/kubectl/quick-reference/'}
          - {id: declarative, name: 宣告式管理, tag: core, text: 把想要的狀態寫成檔案再用 kubectl apply 套用，而不是逐步下指令。檔案可以放進版本控制，也能重複執行。, url: 'https://kubernetes.io/docs/tasks/manage-kubernetes-objects/declarative-config/'}
      - title: 雲端託管
        nodes:
          - {id: gke, name: GKE, tag: alt, text: Google Cloud 的託管服務，由雲端業者維護控制平面。, url: 'https://docs.cloud.google.com/kubernetes-engine/docs', label: GKE 文件}
          - {id: eks, name: EKS, tag: alt, text: AWS 的託管服務，與 IAM、VPC 等 AWS 服務整合。, url: 'https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html', label: EKS 文件}
          - {id: aks, name: AKS, tag: alt, text: Azure 的託管服務，與 Microsoft Entra ID 等 Azure 服務整合。, url: 'https://learn.microsoft.com/en-us/azure/aks/what-is-aks', label: AKS 文件}

  - id: workloads
    name: 工作負載
    text: 這裡開始真正執行程式。先徹底弄懂 Pod 和 Deployment，再依照程式的性質選用其他控制器。
    left:
      - nodes:
          - {id: pod, name: Pod, tag: core, text: Kubernetes 最小的部署單位，包含一個或多個共用網路與儲存空間的容器。Pod 隨時可能被換掉，所以不要把它當成固定的主機。, url: 'https://kubernetes.io/docs/concepts/workloads/pods/'}
          - {id: deployment, name: Deployment, tag: core, text: 執行無狀態服務最常用的方式，負責維持副本數量、滾動更新與回復舊版本。, url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/'}
          - {id: replicaset, name: ReplicaSet, tag: later, text: Deployment 在背後用它維持副本數量。了解它的角色即可，通常不需要直接建立。, url: 'https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/'}
    right:
      - title: 其他控制器
        nodes:
          - {id: statefulset, name: StatefulSet, tag: core, text: 給資料庫這類有狀態的程式使用，每個 Pod 都有固定名稱與專屬的儲存空間。, url: 'https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/'}
          - {id: daemonset, name: DaemonSet, tag: core, text: 讓每個節點都執行一份，常用於收集日誌、監控和網路外掛。, url: 'https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/'}
          - {id: job, name: Job, tag: core, text: 執行一次就結束的工作，失敗時可以自動重試。, url: 'https://kubernetes.io/docs/concepts/workloads/controllers/job/'}
          - {id: cronjob, name: CronJob, tag: core, text: 依照排程定期建立 Job，例如每天凌晨備份。, url: 'https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/'}
      - nodes:
          - {id: sidecar, name: Init 與 Sidecar 容器, tag: later, text: Init 容器在主程式啟動前完成準備工作；Sidecar 則陪著主程式一起執行，例如轉送日誌或代理流量。, url: 'https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/'}

  - id: configuration
    name: 設定與組織
    text: 把設定從映像檔抽離，同一份映像檔就能用在不同環境；再用標籤與命名空間整理愈來愈多的物件。
    left:
      - nodes:
          - {id: configmap, name: ConfigMap, tag: core, text: 存放非機密的設定，可以用環境變數或檔案的形式提供給容器。, url: 'https://kubernetes.io/docs/concepts/configuration/configmap/'}
          - {id: secret, name: Secret, tag: core, text: 存放密碼與金鑰。內容預設只是 Base64 編碼，並沒有加密，所以還要搭配存取權限與靜態加密。, url: 'https://kubernetes.io/docs/concepts/configuration/secret/'}
    right:
      - nodes:
          - {id: labels, name: 標籤與選擇器, tag: core, text: 標籤是貼在物件上的鍵值，選擇器用它找到一組物件。Service 與 Deployment 都靠它認出自己的 Pod。, url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/'}
          - {id: namespace, name: Namespace, tag: core, text: 在同一個叢集內劃分區域，方便依團隊或專案管理權限與資源配額。, url: 'https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/'}

  - id: networking
    name: 網路
    text: Pod 的位址會變，所以需要穩定的入口。先學叢集內部的連線，再學怎麼讓外部流量進來。
    left:
      - title: 叢集內部
        nodes:
          - {id: service, name: Service, tag: core, text: 替一組 Pod 提供固定的位址與名稱，並把流量分配給它們。, url: 'https://kubernetes.io/docs/concepts/services-networking/service/'}
          - {id: service-types, name: Service 類型, tag: core, text: ClusterIP 只供叢集內部使用，NodePort 在每個節點開一個連接埠，LoadBalancer 則向雲端要一個對外的負載平衡器。, url: 'https://kubernetes.io/docs/concepts/services-networking/service/#publishing-services-service-types'}
          - {id: dns, name: 叢集 DNS, tag: core, text: 讓程式用名稱互相連線，不必記住 IP。常見的實作是 CoreDNS。, url: 'https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/'}
          - {id: cni, name: CNI 網路外掛, tag: later, text: 負責讓不同節點上的 Pod 互通，例如 Calico、Cilium 與 Flannel。, url: 'https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/network-plugins/'}
    right:
      - nodes:
          - {id: gateway-api, name: Gateway API, tag: core, text: 新一代的對外流量標準，把基礎設施與應用程式路由的職責分開。新專案建議優先考慮。, url: 'https://kubernetes.io/docs/concepts/services-networking/gateway/'}
          - {id: ingress, name: Ingress, tag: core, text: 用網域與路徑把 HTTP 流量導到不同的 Service。它的 API 已經凍結、不再新增功能，但現有系統仍很常見，需要看得懂。, url: 'https://kubernetes.io/docs/concepts/services-networking/ingress/'}
          - {id: network-policy, name: NetworkPolicy, tag: core, text: 限制哪些 Pod 可以互相連線。預設是全部互通；要有支援的網路外掛，規則才會生效。, url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/'}

  - id: storage
    name: 儲存
    text: 容器重新啟動後，寫在裡面的檔案就會消失。需要保留的資料要放在獨立於 Pod 的儲存空間。
    left:
      - nodes:
          - {id: volume, name: Volume, tag: core, text: 掛載到容器裡的儲存空間，也可以讓同一個 Pod 的容器共用檔案。, url: 'https://kubernetes.io/docs/concepts/storage/volumes/'}
          - {id: pv-pvc, name: PV 與 PVC, tag: core, text: PersistentVolume 是實際的儲存空間，PersistentVolumeClaim 是使用者的申請單，兩者把提供與使用分開。, url: 'https://kubernetes.io/docs/concepts/storage/persistent-volumes/'}
    right:
      - nodes:
          - {id: storage-class, name: StorageClass, tag: core, text: 定義儲存的種類，並在有人提出申請時自動建立對應的空間。, url: 'https://kubernetes.io/docs/concepts/storage/storage-classes/'}
          - {id: snapshot, name: CSI 與快照, tag: later, text: CSI 是儲存廠商接入 Kubernetes 的標準介面；支援快照的驅動程式可以替磁碟區保留某個時間點的副本。, url: 'https://kubernetes.io/docs/concepts/storage/volume-snapshots/'}

  - id: reliability
    name: 資源與可靠度
    text: 程式能執行之後，下一步是讓它穩定。設定資源、健康檢查與自動擴展，系統才能承受流量變化和節點故障。
    left:
      - title: 排程與資源
        nodes:
          - {id: requests-limits, name: Requests 與 Limits, tag: core, text: Requests 影響 Pod 會被排到哪裡，Limits 限制最多能用多少。記憶體超過上限時，容器可能會被終止。, url: 'https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/'}
          - {id: probes, name: 健康檢查, tag: core, text: Liveness 決定是否重啟容器，Readiness 決定是否接收流量，Startup 則保護啟動較慢的程式。, url: 'https://kubernetes.io/docs/concepts/workloads/pods/probes/'}
          - {id: affinity, name: 親和性, tag: later, text: 控制 Pod 要靠近或避開哪些節點與其他 Pod，例如把副本分散到不同節點。, url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/'}
          - {id: taints, name: 污點與容忍, tag: later, text: 節點用污點拒絕一般的 Pod，只有設定對應容忍的 Pod 才能排上去，常用來保留 GPU 節點。, url: 'https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/'}
    right:
      - title: 自動擴展
        nodes:
          - {id: hpa, name: HPA, tag: core, text: 依照 CPU、記憶體或自訂指標增減 Pod 數量。, url: 'https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/'}
          - {id: vpa, name: VPA, tag: later, text: 依照實際用量調整每個 Pod 的資源需求，需要另外安裝。, url: 'https://kubernetes.io/docs/concepts/workloads/autoscaling/vertical-pod-autoscale/'}
          - {id: node-autoscaling, name: 節點自動擴展, tag: later, text: Pod 排不下時自動增加節點，閒置時再收回。常見工具有 Cluster Autoscaler 與 Karpenter。, url: 'https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/'}
      - nodes:
          - {id: pdb, name: PodDisruptionBudget, tag: later, text: 在節點維護或升級時，限制同一時間最多能中斷幾個 Pod，避免服務整個停擺。, url: 'https://kubernetes.io/docs/concepts/workloads/pods/disruptions/'}

  - id: security
    name: 安全
    text: 預設設定偏向方便，不等於安全。從權限最小化開始，再逐步收緊 Pod 能做的事。
    left:
      - nodes:
          - {id: rbac, name: RBAC, tag: core, text: 用角色定義誰可以對哪些資源做什麼。只給需要的權限，並避免隨意使用 cluster-admin。, url: 'https://kubernetes.io/docs/reference/access-authn-authz/rbac/'}
          - {id: service-account, name: ServiceAccount, tag: core, text: 給程式使用的身分。不需要呼叫 Kubernetes API 的 Pod，可以關閉自動掛載憑證。, url: 'https://kubernetes.io/docs/concepts/security/service-accounts/'}
          - {id: defense-in-depth, name: 縱深防禦, tag: later, text: 雲端、叢集、容器與程式碼每一層都要有自己的防護，不能只靠其中一層。, article: computer-security}
    right:
      - title: Pod 與供應鏈
        nodes:
          - {id: security-context, name: Security Context, tag: core, text: 設定容器用什麼身分執行，例如禁止使用 root、把根檔案系統設成唯讀。, url: 'https://kubernetes.io/docs/tasks/configure-pod-container/security-context/'}
          - {id: pod-security, name: Pod 安全標準, tag: core, text: 官方定義的三個等級：Privileged、Baseline 與 Restricted，可以依 Namespace 套用。, url: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/'}
          - {id: admission-policy, name: 准入政策, tag: later, text: 在物件寫入叢集前檢查或修改內容，例如拒絕沒有設定資源上限的 Pod。, url: 'https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/'}
          - {id: image-scanning, name: 映像檔掃描, tag: later, text: 在建置流程中檢查映像檔的已知漏洞。Trivy 是常見的開源工具。, url: 'https://trivy.dev/', label: Trivy 官網}

  - id: observability
    name: 觀測與除錯
    text: 出問題時要能快速回答三件事：哪裡壞了、什麼時候開始、為什麼。先練熟手動除錯，再建立完整的監控。
    left:
      - nodes:
          - {id: debug, name: 除錯流程, tag: core, text: 從 kubectl get、describe、事件與 logs 依序往下查。常見狀況包括 Pending、CrashLoopBackOff 和 ImagePullBackOff。, url: 'https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/'}
          - {id: logging, name: 日誌收集, tag: core, text: Pod 被刪除後日誌也會消失，所以正式環境要集中保存。, url: 'https://kubernetes.io/docs/concepts/cluster-administration/logging/'}
    right:
      - title: 指標與追蹤
        nodes:
          - {id: metrics-server, name: Metrics Server, tag: core, text: 提供 CPU 與記憶體用量，kubectl top 和 HPA 都會用到，但不負責長期保存。, url: 'https://kubernetes.io/docs/tasks/debug/debug-cluster/resource-metrics-pipeline/'}
          - {id: prometheus, name: Prometheus, tag: core, text: 收集並查詢時間序列指標，是 Kubernetes 監控最常見的選擇，也能設定告警。, url: 'https://prometheus.io/docs/introduction/overview/', label: Prometheus 文件}
          - {id: grafana, name: Grafana, tag: core, text: 把指標與日誌做成儀表板，通常和 Prometheus 搭配使用。, url: 'https://grafana.com/docs/grafana/latest/', label: Grafana 文件}
          - {id: opentelemetry, name: OpenTelemetry, tag: later, text: 產生與傳送追蹤、指標和日誌的開放標準，可以看出一個請求經過了哪些服務。, url: 'https://opentelemetry.io/docs/what-is-opentelemetry/', label: OpenTelemetry 文件}

  - id: delivery
    name: 部署流程
    text: 手動套用檔案很快就會失控。用套件與 Git 管理部署，每次變更才有紀錄、可以審查，也能還原。
    left:
      - title: 設定管理
        nodes:
          - {id: helm, name: Helm, tag: core, text: Kubernetes 的套件管理工具，用範本與參數產生設定。安裝第三方軟體時幾乎都會遇到。, url: 'https://helm.sh/docs/intro/quickstart/', label: Helm 快速開始}
          - {id: kustomize, name: Kustomize, tag: core, text: 不用範本，直接在基礎設定上疊加各環境的差異。kubectl 已經內建。, url: 'https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/'}
    right:
      - title: GitOps
        nodes:
          - {id: argo-cd, name: Argo CD, tag: alt, text: 持續把叢集狀態同步成 Git 裡的內容，並提供清楚的圖形介面。, url: 'https://argo-cd.readthedocs.io/en/stable/', label: Argo CD 文件}
          - {id: flux, name: Flux, tag: alt, text: 同樣以 Git 為準同步叢集，由一組可以各自搭配的控制器組成。, url: 'https://fluxcd.io/flux/', label: Flux 文件}
      - nodes:
          - {id: release-strategy, name: 發布策略, tag: later, text: 滾動更新之外，還有藍綠部署與金絲雀發布，可以先讓少量流量試用新版本。, url: 'https://kubernetes.io/docs/concepts/workloads/management/#canary-deployments'}

  - id: advanced
    name: 進階與維運
    text: 走到這裡，已經能把服務放上 Kubernetes。接下來依照工作需要選擇方向，不必全部學完。
    left:
      - title: 擴充 Kubernetes
        nodes:
          - {id: crd, name: CRD, tag: later, text: 新增自己的資源類型，讓它和內建物件一樣可以用 kubectl 操作。, url: 'https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/'}
          - {id: operator, name: Operator, tag: later, text: 把維運知識寫成控制器，自動處理資料庫備份、升級這類工作。, url: 'https://kubernetes.io/docs/concepts/extend-kubernetes/operator/'}
          - {id: service-mesh, name: Service Mesh, tag: later, text: 在服務之間統一處理加密、重試與流量控制，例如 Istio 與 Linkerd。服務數量多時再考慮。, url: 'https://istio.io/latest/about/service-mesh/', label: Istio 說明}
    right:
      - title: 叢集維運
        nodes:
          - {id: upgrade, name: 版本升級, tag: later, text: Kubernetes 一年大約有三個次要版本，要在支援期內安排升級，並先檢查即將移除的 API。, url: 'https://kubernetes.io/docs/tasks/administer-cluster/cluster-upgrade/'}
          - {id: etcd-backup, name: etcd 備份, tag: later, text: 自行管理控制平面時，要定期備份 etcd，並實際演練還原。, url: 'https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/'}
      - nodes:
          - {id: certification, name: CKA／CKAD／CKS, tag: later, text: 三張實作型認證，分別對應管理員、應用程式開發者與安全專家，可以用來檢驗學習成果。, url: 'https://www.cncf.io/training/certification/', label: CNCF 認證}
---
