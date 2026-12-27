---
date: '2026-12-27T17:32:23+08:00'
draft: false
title: 'CRISPR-Cas 基因編輯技術：分子機制、工具演進與應用前景'
categories: ['技術']
---

**技術綜述**

## 摘要

CRISPR（Clustered Regularly Interspaced Short Palindromic Repeats，規律間隔成簇短迴文重複序列）原為細菌與古菌抵禦噬菌體的適應性免疫系統。自 2012 年研究證實 Cas9 核酸酶可由可程式化的引導 RNA 精準切割指定 DNA 序列以來，CRISPR 迅速成為分子生物學中最重要的基因體編輯平台。本文系統性介紹 CRISPR-Cas 系統的分子機制、DNA 修復途徑、主要 Cas 蛋白家族、鹼基編輯與先導編輯等新世代工具、遞送策略，以及其在醫療、農業與分子診斷的應用，並討論脫靶效應、遞送效率與倫理規範等關鍵挑戰。

## 一、發展歷程

CRISPR 序列最早於 1987 年在大腸桿菌中被觀察到，但其功能長期未明。2000 年代中期，研究者發現間隔序列（spacer）與噬菌體基因體高度相似，推測其為一種獲得性免疫記憶。2007 年，嗜熱鏈球菌（Streptococcus thermophilus）的實驗首次證明 CRISPR 可賦予細菌對噬菌體的抗性。2012 年，Jinek、Charpentier 與 Doudna 等人證實化膿性鏈球菌 Cas9（SpCas9）在雙 RNA 引導下可於體外切割任意目標 DNA；2013 年，張鋒與 Church 團隊分別在哺乳動物細胞中實現 CRISPR 基因編輯。2020 年，Charpentier 與 Doudna 因此獲頒諾貝爾化學獎。

## 二、分子機制

### 2.1 天然免疫的三個階段

  - 適應（Adaptation）：Cas1–Cas2 複合體擷取入侵 DNA 的短片段（protospacer），並將其以新間隔序列的形式插入 CRISPR 陣列前端，形成分子記憶。
  - 表現與加工（Expression and processing）：CRISPR 陣列轉錄為前驅 crRNA（pre-crRNA），再經加工成為成熟 crRNA；在第 II 型系統中，此過程需要反式激活 crRNA（tracrRNA）與 RNase III 參與。
  - 干擾（Interference）：crRNA 引導 Cas 效應蛋白辨識互補的外來核酸並加以切割，從而中和感染。

### 2.2 Cas9 的目標辨識與切割

在工程化系統中，crRNA 與 tracrRNA 被融合為單一引導 RNA（single guide RNA，sgRNA），其 5′ 端約 20 個核苷酸的間隔序列決定目標專一性。SpCas9 首先搜尋基因體中的原間隔序列鄰近模體（protospacer adjacent motif，PAM，SpCas9 為 5′-NGG-3′）；辨識 PAM 後，DNA 雙股於鄰近處局部解旋，sgRNA 與目標股形成 R-loop。當 PAM 近端的「種子區」（約 10–12 nt）完全配對後，Cas9 發生構形變化，活化兩個核酸酶結構域：HNH 結構域切割與 sgRNA 互補的目標股，RuvC 結構域切割非目標股，於 PAM 上游約 3 bp 處產生平端雙股斷裂（double-strand break，DSB）。

PAM 的需求使 CRISPR 系統能區分自身 CRISPR 陣列與外來 DNA，但也限制了可編輯位點的範圍。為此，研究者已開發出 xCas9、SpCas9-NG 與幾乎不受 PAM 限制的 SpRY 等變體，以擴大可及的目標序列。

## 三、DNA 修復途徑與編輯結果

CRISPR 本身僅負責產生斷裂，最終的編輯結果取決於細胞內源修復機制：

  - 非同源末端接合（NHEJ）：在所有細胞週期階段皆活躍，直接連接斷裂末端，常伴隨小片段插入或缺失（indel）。若 indel 造成讀框位移，即可達成基因剔除（knockout）。
  - 同源導向修復（HDR）：以外源提供的同源模板（單股寡核苷酸或雙股供體 DNA）進行精確修復，可導入特定點突變或插入基因片段；然而 HDR 主要發生於 S/G2 期，在非分裂細胞中效率極低。
  - 微同源介導末端接合（MMEJ）：利用斷裂兩側的短微同源序列進行修復，產生可預測的缺失，近年亦被用於設計可預測的編輯結果。

值得注意的是，DSB 可能引發大片段缺失、染色體重排或 p53 介導的 DNA 損傷反應，這也是推動「無 DSB」編輯技術發展的主要動機。

## 四、主要 Cas 效應蛋白比較

CRISPR-Cas 系統依效應模組分為第 1 類（多蛋白複合體）與第 2 類（單一效應蛋白），後者因結構簡單而廣泛用於工程化。下表比較常用效應蛋白的特性：

| 效應蛋白 | 類型 | 目標核酸 | PAM／PFS | 切割特徵 | 主要用途 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| SpCas9 | 第 2 類 II 型 | dsDNA | NGG | 平端 DSB | 基因剔除、敲入、通用平台 |
| SaCas9 | 第 2 類 II 型 | dsDNA | NNGRRT | 平端 DSB | 體積較小，適合 AAV 包裝 |
| Cas12a（Cpf1） | 第 2 類 V 型 | dsDNA | TTTV | 5′ 黏性末端；具非專一性 ssDNA 切割 | 多重編輯、DNA 診斷（DETECTR） |
| Cas13 | 第 2 類 VI 型 | ssRNA | PFS（依亞型而異） | 切割 RNA；具旁切活性 | RNA 剔減、RNA 編輯、診斷（SHERLOCK） |
| Cas3（Cascade） | 第 1 類 I 型 | dsDNA | AAG 等 | 單向長距離降解 | 大片段刪除 |

Cas12a 僅需 crRNA 即可運作，並能自行加工 pre-crRNA，因此特別適合以單一轉錄本同時靶定多個基因；Cas13 則因以 RNA 為目標，可在不改變基因體的前提下暫時性調控基因表現。

## 五、新世代編輯工具

### 5.1 鹼基編輯（Base editing）

鹼基編輯器將失活或切口酶形式的 Cas9（dCas9 或 nCas9）與去胺酶融合，在不產生 DSB 的情況下於約 5 nt 的編輯窗口內直接轉換單一鹼基。胞嘧啶鹼基編輯器（CBE）利用 APOBEC 類胞苷去胺酶並搭配尿嘧啶糖苷酶抑制劑（UGI），實現 C•G→T•A 轉換；腺嘌呤鹼基編輯器（ABE）則以定向演化而來的 TadA 去胺酶實現 A•T→G•C 轉換。由於許多致病突變為單點轉換，鹼基編輯在治療上極具潛力，但需留意窗口內的旁觀者編輯（bystander editing）與去胺酶造成的 DNA／RNA 脫靶。

### 5.2 先導編輯（Prime editing）

先導編輯器由 nCas9（H840A）與工程化反轉錄酶融合而成，並搭配先導編輯引導 RNA（pegRNA）。pegRNA 除間隔序列外，其 3′ 延伸區含有引子結合位（PBS）與攜帶目標修改的反轉錄模板（RTT）。nCas9 切開非目標股後，游離的 3′ 端與 PBS 配對，並以 RTT 為模板反轉錄出經編輯的 DNA 片段，最終經細胞修復整合進基因體。先導編輯理論上可實現全部 12 種鹼基置換以及小片段插入與缺失，且不需 DSB 或供體模板；其主要挑戰在於效率因位點而異，以及 pegRNA 設計較為複雜。

### 5.3 轉錄與表觀遺傳調控

以 dCas9 為載具融合功能結構域，可在不改變 DNA 序列的前提下調控基因表現：CRISPRi 融合 KRAB 等抑制結構域以沉默基因；CRISPRa 融合 VP64、VPR 或 SAM 系統以活化基因；表觀編輯器則融合 DNMT3A 或 TET1 以改寫 DNA 甲基化，部分系統已展現可長期維持的表觀遺傳沉默效果。

## 六、遞送策略

編輯工具能否有效抵達目標細胞，往往是臨床轉譯的關鍵瓶頸。常見遞送形式與載體包括：

  - 核糖核蛋白（RNP）複合體：將純化的 Cas 蛋白與 sgRNA 預先組裝，經電穿孔導入細胞。作用時間短、脫靶風險較低，為體外（ex vivo）造血幹細胞與 T 細胞編輯的主流方式。
  - 腺相關病毒（AAV）：組織趨向性佳、免疫原性相對較低，但約 4.7 kb 的包裝上限使 SpCas9 搭配調控元件難以裝入單一載體，因此常改用 SaCas9 等小型 Cas 蛋白或雙 AAV 分割策略。
  - 脂質奈米粒（LNP）：可包覆 Cas mRNA 與 sgRNA，靜脈注射後主要累積於肝臟，表現屬暫時性，適合體內（in vivo）肝臟標靶治療。
  - 病毒樣顆粒（VLP）與其他新型載體：以 RNP 形式遞送，兼具病毒載體的效率與蛋白質遞送的短暫性，仍處於積極開發階段。

## 七、應用領域

### 7.1 臨床治療

2023 年，以 CRISPR-Cas9 編輯 BCL11A 紅血球專一性增強子、重新活化胎兒血紅素表現的 exa-cel（商品名 Casgevy），先後獲英國與美國核准用於治療鐮狀細胞疾病與輸血依賴型乙型地中海貧血，成為全球首款獲准上市的 CRISPR 療法。此外，以 LNP 體內遞送、剔除肝臟 TTR 基因以治療轉甲狀腺素類澱粉沉積症，以及以鹼基編輯降低 PCSK9 以控制膽固醇等策略，皆已進入臨床試驗。在腫瘤免疫治療中，CRISPR 亦被用於剔除 T 細胞的 PD-1、TCR 等基因，以製備更有效或通用型的 CAR-T 細胞。

### 7.2 農業與畜牧

CRISPR 可在不導入外源基因的情況下改良作物性狀，例如提高抗病性、改善營養成分、延長保存期限及增加產量。若最終產品不含外源 DNA，許多國家將其與傳統育種產物採取相近的管理方式，但各國法規仍有差異。

### 7.3 分子診斷

Cas12 與 Cas13 在辨識目標後會活化非專一性旁切活性，可切割報告分子並產生螢光或試紙條訊號。基於此原理的 SHERLOCK 與 DETECTR 平台結合等溫擴增技術，可在短時間內達到單分子等級的靈敏度，並已應用於病毒檢測等即時檢驗情境。

### 7.4 基礎研究與功能基因體學

全基因體 CRISPR 篩選（剔除、抑制或活化文庫）可系統性找出與藥物抗性、細胞存活或特定表型相關的基因；結合單細胞定序的 Perturb-seq 等方法，更能在單細胞層級解析基因擾動對轉錄體的影響。

## 八、技術挑戰與限制

  - 脫靶效應：sgRNA 可能容忍部分錯配而切割非預期位點。可透過高保真 Cas9 變體（如 eSpCas9、SpCas9-HF1、HiFi Cas9）、截短 sgRNA、RNP 短暫遞送降低風險，並以 GUIDE-seq、CIRCLE-seq、DISCOVER-Seq 等方法進行全基因體評估。
  - 非預期的大片段變異：DSB 可能導致數千鹼基的缺失、染色體易位或染色體碎裂，需以長讀長定序等方法檢測。
  - 鑲嵌現象：胚胎或組織中僅部分細胞被編輯，造成基因型不一致。
  - 免疫原性：多數人體內已存在針對 SpCas9 與 SaCas9 的抗體或 T 細胞反應，可能影響體內療法的安全性與療效。
  - 遞送效率與組織專一性：除肝臟與血液系統外，對中樞神經、肌肉與肺部等組織的有效遞送仍是主要障礙。

## 九、倫理與法規

體細胞編輯僅影響接受治療的個體，目前已在嚴格監管下進入臨床；生殖細胞編輯則會將改變傳遞給後代，涉及安全性、知情同意與社會公平等深層問題。2018 年發生的基因編輯嬰兒事件引發國際科學界強烈譴責，此後世界衛生組織與多國科學院呼籲建立全球登記與治理框架，目前絕大多數國家禁止或嚴格限制以生殖為目的的人類胚胎基因編輯。此外，高昂的治療費用也引發對醫療可及性的討論。

## 十、實驗設計要點

1.  確認研究目的（剔除、點突變、敲入或表現調控），據以選擇核酸酶或編輯器類型。
2.  使用 sgRNA 設計工具（如 CRISPOR、CHOPCHOP、Benchling）評估活性分數與潛在脫靶位點，並為每個目標設計 2–3 條 sgRNA。
3.  依細胞類型選擇遞送方式：難轉染的原代細胞優先考慮 RNP 電穿孔。
4.  設置適當對照組，包括非靶向 sgRNA 與僅含 Cas 蛋白的對照。
5.  以 T7E1 分析、Sanger 定序搭配 ICE 或 TIDE 分析、或擴增子次世代定序量化編輯效率。
6.  在蛋白質或功能層級驗證表型，並評估主要預測脫靶位點。

## 十一、結語

在短短十餘年間，CRISPR 從細菌免疫機制的基礎研究，發展為涵蓋基因剔除、單鹼基改寫、序列插入與表觀調控的完整工具組，並已有療法正式獲准上市。未來的發展重點包括：提升編輯的精準度與可預測性、開發組織專一且安全的遞送系統、以結構生物學與蛋白質工程拓展 Cas 家族，以及建立兼顧創新與倫理的國際治理體系。隨著這些挑戰逐步突破，CRISPR 有望在精準醫療、永續農業與生命科學研究中扮演更核心的角色。

## 參考文獻

1.  Jinek M, et al. A programmable dual-RNA–guided DNA endonuclease in adaptive bacterial immunity. Science. 2012;337:816–821.
2.  Cong L, et al. Multiplex genome engineering using CRISPR/Cas systems. Science. 2013;339:819–823.
3.  Mali P, et al. RNA-guided human genome engineering via Cas9. Science. 2013;339:823–826.
4.  Zetsche B, et al. Cpf1 is a single RNA-guided endonuclease of a class 2 CRISPR-Cas system. Cell. 2015;163:759–771.
5.  Komor AC, et al. Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage. Nature. 2016;533:420–424.
6.  Gaudelli NM, et al. Programmable base editing of A•T to G•C in genomic DNA without DNA cleavage. Nature. 2017;551:464–471.
7.  Anzalone AV, et al. Search-and-replace genome editing without double-strand breaks or donor DNA. Nature. 2019;576:149–157.
8.  Frangoul H, et al. CRISPR-Cas9 gene editing for sickle cell disease and β-thalassemia. N Engl J Med. 2021;384:252–260.
