---
date: '2026-12-26T15:16:28+08:00'
draft: false
title: 'John Schulman：讓 AI 學會「與人對齊」的強化學習先驅'
categories: ['人物觀察']
---

**從 TRPO、PPO 到 ChatGPT，再到 Thinking Machines Lab 的研究旅程**

## 前言

在當代人工智慧的發展史上，有些名字因為公開演講與商業決策而廣為人知，有些名字則深藏在演算法與論文之中，卻影響了整個產業的走向。John Schulman 屬於後者。他是 OpenAI 的共同創辦人之一，提出了強化學習領域最廣為使用的演算法 TRPO 與 PPO，並帶領團隊完成讓 ChatGPT 得以「聽懂人話」的後訓練（post-training）工作。如今，他擔任 Mira Murati 所領導的 Thinking Machines Lab 首席科學家，持續思考一個核心問題：如何讓強大的 AI 系統真正為人所用、與人類的意圖保持一致。

## 早年與學術養成

Schulman 生於 1987 或 1988 年，在紐約長島的 Great Neck 長大。他在加州理工學院（Caltech）攻讀物理，打下扎實的數學與科學基礎。之後他進入加州大學柏克萊分校攻讀博士，起初對神經科學感興趣，後來轉向機器學習與機器人學，師從強化學習與機器人領域的重要學者 Pieter Abbeel。

在柏克萊期間，他的研究聚焦於一個看似簡單卻極其困難的問題：如何讓智慧體透過試誤，穩定且有效率地學會複雜的行為。這段時期的成果，日後成為深度強化學習的基石。

## TRPO 與 PPO：改寫強化學習的演算法

2015 年，Schulman 與 Sergey Levine、Pieter Abbeel、Michael Jordan、Philipp Moritz 等人發表了「信任區域策略最佳化」（Trust Region Policy Optimization，TRPO）。傳統的策略梯度方法常因單次更新幅度過大而使訓練崩潰；TRPO 的核心想法是限制每次策略更新的「步伐」，讓新策略不至於偏離舊策略太遠，從而在理論上保證效能能穩定提升。同一時期，他也提出了廣義優勢估計（Generalized Advantage Estimation，GAE），有效降低了策略梯度估計的變異。

然而 TRPO 的計算相當繁複。2017 年，Schulman 在 OpenAI 與同事發表了「近端策略最佳化」（Proximal Policy Optimization，PPO）。PPO 以一個簡潔的「裁剪」（clipping）目標函數，近似達成 TRPO 的穩定效果，卻大幅簡化了實作。正因為簡單、穩健又容易調整，PPO 迅速成為業界與學界的預設選擇，從機器人控制、電玩 AI，到後來大型語言模型的人類回饋強化學習（RLHF），處處可見它的身影。

## OpenAI 歲月：從共同創辦到 ChatGPT

2015 年 12 月，Schulman 與 Sam Altman、Greg Brockman、Ilya Sutskever 等人共同創立 OpenAI。早期他主導強化學習研究，並參與建立 OpenAI Gym 等開放工具，讓研究者得以在統一的環境中比較演算法。

隨著語言模型規模不斷擴大，Schulman 的研究重心逐漸轉向「如何讓模型的行為符合人類期待」。他帶領的強化學習團隊將 RLHF 應用於語言模型：先由人類標註者比較模型的不同回答，訓練出一個「獎勵模型」，再以 PPO 等方法微調語言模型，使其更有幫助、更誠實、也更少產生有害內容。這條技術路線促成了 InstructGPT，並在 2022 年底以 ChatGPT 的形式問世，引爆了全球的生成式 AI 熱潮。Schulman 因此常被稱為「ChatGPT 的架構師」之一，不過他本人多次表示，這項成就屬於整個團隊。

2024 年 OpenAI 內部的對齊團隊經歷重組後，他也接手了更多與安全、對齊相關的研究責任。

## 轉換跑道：Anthropic 與 Thinking Machines Lab

2024 年 8 月，Schulman 宣布離開任職近九年的 OpenAI，加入 Anthropic。他公開表示，這個決定出於希望更深入投入 AI 對齊研究、回到第一線動手做研究，而非因為對 OpenAI 有所不滿。

然而這段經歷相當短暫。2025 年 2 月，他轉往前 OpenAI 技術長 Mira Murati 創辦的 Thinking Machines Lab，以共同創辦人身分出任首席科學家。這家新創自成立起便吸引了大批來自頂尖 AI 實驗室的研究人員，並獲得高額的種子輪融資。

## 在 Thinking Machines 的工作

在 Thinking Machines，Schulman 延續了他對後訓練與強化學習的長期關注，但方向更強調「把客製化的能力交到使用者手上」。2025 年 9 月，實驗室發表研究文章〈LoRA Without Regret〉，探討低秩適應（LoRA）微調在何種條件下能媲美完整微調；同年 10 月，公司推出 Tinker——一個讓研究者與開發者能以較低門檻微調開放權重模型的 API。

2026 年，Thinking Machines 進入更活躍的階段。年初，技術長 Barret Zoph 離職回到 OpenAI，由 PyTorch 共同創造者 Soumith Chintala 接任技術長，Schulman 則續任首席科學家。7 月，公司發表題為〈The Future Worth Building Is Human〉的理念宣言，提出「互動模型」（interaction models）的概念，主張 AI 應延伸人類的意志與判斷，而非一味追求完全自主的代理人；同月也發布了首個開放權重模型 Inkling，之後陸續推出 Inkling Small 與 Inkling 2 Mini 等版本。

在公開場合，Schulman 對產業中「遞迴自我改進即將到來」的說法保持審慎態度，認為 AI 系統的改進仍需要人類提供的外部迴路與判斷。他也持續關注如何讓模型更誠實、更可靠地陳述事實——這與他早年投入 RLHF 的初衷一脈相承。

## 研究風格與影響

綜觀 Schulman 的研究生涯，可以看出幾個鮮明的特質。第一，他偏好簡潔而實用的方法：PPO 之所以普及，不在於理論最完美，而在於它「夠好用」。第二，他重視理論與工程之間的平衡，既能寫出嚴謹的數學推導，也親自投入大規模系統的實作。第三，他始終把「對齊」視為核心問題——從讓機器人穩定學習，到讓語言模型理解並遵循人類意圖，主軸從未改變。

他的貢獻也獲得廣泛肯定，包括入選《MIT Technology Review》的創新者名單，以及獲頒柏克萊加州大學的校友成就獎。

## 結語

有人說，Schulman 在短時間內從 OpenAI 到 Anthropic、再到 Thinking Machines，看似頻繁轉換跑道；但若細看他的研究，會發現他關心的問題其實從未改變：如何讓學習中的系統穩定進步，並讓它們的行為與人類的目標相符。在 AI 能力快速躍進的今天，這個問題比以往任何時候都更加重要，而 John Schulman 依然是這個領域中最值得關注的研究者之一。
