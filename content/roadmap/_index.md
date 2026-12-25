---
# 總地圖（第一層）。每一格是一個母領域，對應 content/roadmap/<area>.md（第二層地圖），
# 名稱、說明和裡面的領域都從那個檔案讀取。一列最多三格。
# links：和哪個領域有關、為什麼。只寫一次，寫在排在後面的那一格。
title: 'Roadmap'
description: '把想學的東西放在同一張地圖上，從任何一個領域走進去。'
outputs: ['html']
atlas:
  - - area: science-and-technology
    - area: society-and-economy
      links: [{id: science-and-technology, why: 新技術改變產業與制度，資金和政策也決定技術往哪裡走。}]
    - area: people-and-institutions
      links: [{id: society-and-economy, why: 市場和制度，是由一個個人物與組織推動的。}]
  - - area: design
      links: [{id: science-and-technology, why: 設計把技術變成人能使用的東西。}]
    - area: mind-and-behavior
      links: [{id: society-and-economy, why: 經濟與社會都由人的決策組成。}, {id: design, why: 好的設計要先了解人怎麼感知和思考。}]
    - area: history-and-philosophy
      links: [{id: people-and-institutions, why: 人物和機構要放回時代裡才看得懂。}, {id: mind-and-behavior, why: 人如何思考、什麼是自由意志，哲學比心理學更早開始問。}]
  - - area: life
      links: [{id: design, why: 居住、衣著和用品，都是設計走進日常的地方。}]
    - area: art
      links: [{id: design, why: 兩者共用造形、色彩與構圖。}, {id: mind-and-behavior, why: 作品打動人的方式，和感知與情緒有關。}, {id: life, why: 攝影、音樂和飲食，讓日常也能成為創作。}]
    - area: literature
      links: [{id: mind-and-behavior, why: 文學描寫人的內心與關係。}, {id: history-and-philosophy, why: 作品記錄了一個時代的處境與思想。}, {id: art, why: 小說、戲劇、電影與音樂經常互相改編。}]
---
