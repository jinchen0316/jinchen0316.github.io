---
date: '2026-12-26T15:19:28+08:00'
draft: false
title: 'Lauren Tan：從 React Compiler 到 AI 代理工程的工程師'
categories: ['人物觀察']
---

**人物介紹｜網名 poteto**

在前端工程圈，「poteto」這個名字並不陌生。這是 Lauren Tan 在 GitHub 與 X 上使用的帳號，唸起來就像英文的「potato」。她是 React Compiler 核心團隊成員，曾任職於 Netflix、Meta 與 Cursor，近年則把重心轉向 AI 代理（agent）工程。她的職涯橫跨金融、產品工程、技術管理與編譯器研究，是一位少見同時具備管理經驗與深度技術功力的工程師。

## 非典型的起點

Lauren Tan 的正式學歷背景是金融，而非電腦科學。然而她很早就投入科技、設計與商業的交會地帶，累積了十多年的經驗。職涯初期，她曾在 DockYard、Homely.com.au 與 Everperform 等公司擔任工程師，同時積極參與開源社群，維護多個廣受使用的 JavaScript 與 Elixir 函式庫。

她也發起了開源清單「Hiring Without Whiteboards」，整理不以白板考題面試工程師的公司，反映她對工程文化與招聘公平性的長期關注。

## Netflix：從工程師到管理者

在 Netflix，她任職於 UI 工程部門，參與為內容製作工作室（content studio）打造工具，並擔任技術主管與工程經理。這段經歷讓她熟悉大型組織中的前端架構，也奠定她日後在技術與管理角色之間自如切換的基礎。

## Meta：六年的 React 歲月

2020 年 3 月，Lauren Tan 加入 Meta，在 React 團隊度過約六年。她的 Meta 生涯大致可分為三個階段：

  - 2020–2021 年：以資深工程師身份主導 React Server Components 在 Meta 內部的原型開發，並為 Relay 的編譯器與執行環境加入相關支援。
  - 2021–2022 年：轉任工程經理，帶領並支援 React 團隊。
  - 2022–2026 年：重返個人貢獻者角色，投入 React Compiler 的開發。

在 React Compiler 上，她參與了編譯器內部表示的重寫，將分析方式從語句層級推進到以自訂控制流程圖（CFG）為基礎的表達式層級，並涉及 SSA、提升（hoisting）、驗證、eslint-plugin-react-compiler 與實驗性的編譯器 LSP 等工作，也負責了開源釋出。

React Compiler 是一個建置期工具，能自動為 React 元件進行記憶化（memoization），並檢查程式是否符合 React 的規則。它於 2024 年 10 月 21 日發布 Beta 版，並於 2025 年 10 月 7 日推出 1.0 穩定版；Lauren Tan 與 Joe Savona、Mofei Zhang 共同撰寫了 1.0 的發布文章。她也曾在 React Conf 2024 發表 React Compiler 相關演講。

## 轉向 AI 代理工程

2026 年 3 月中，她離開 Meta，加入 AI 程式編輯器公司 Cursor 擔任技術人員（Member of Technical Staff），據她的公開資料，她在那裡參與推出了 Cursor 3 與 Grok Bot。目前她以首席工程師（Principal Engineer）身份在 xAI／SpaceXAI 開發 Grok Bot，打造能接手任務、自動化工作的 AI 代理。

她也以 MIT 授權開源了 pstack，這是一套收錄約 60 個代理技能（agent skills）的工作流程集合，放在 cursor/plugins 專案中，將她自己與 AI 代理協作的方法整理成可重複使用的工具。

## 核心理念：先建立信任，再擴大規模

Lauren Tan 在 AI 代理工程上的觀點，與她多年編譯器經驗一脈相承。她主張把約束盡可能「往上推」：凡是能由型別系統、編譯器、lint 規則或單元測試強制執行的事，就不應只寫在給代理的文字提示裡。冗長的提示文字被她視為一種技術債，文字說明只是最後手段。

她甚至提出，程式語言的選擇本身就是一種「代理的框架」（agent harness）：越嚴格的編譯器，越能自動攔截代理犯下的錯誤。她預測 2027 年將出現一波新語言、驗證工具與軟體重寫的浪潮。她曾分享，團隊花了約六個月建立 lint 規則、驗證機制與架構，才足以讓代理穩定地交付數以千計的 pull request。

## 結語

從金融背景出發，經歷 Netflix 的管理歷練、Meta 的 React 編譯器研究，再到 AI 代理的前線，Lauren Tan 的職涯貫穿著同一條主線：用工具與系統去保證品質，而不是依賴人或模型的自覺。在 AI 正在改寫軟體開發方式的當下，她的經驗為「如何讓代理寫出值得信賴的程式」提供了一套務實而具體的答案。

### 參考資料

  - React 官方部落格：React Compiler Beta Release（2024）、React Compiler v1.0（2025）
  - QCon San Francisco 2018 講者介紹
  - Cosign 個人資料頁、Turing Post 訪談、DEV Community 關於 pstack 的文章
