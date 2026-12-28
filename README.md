# Restaurant Review System

一個以 **Vue 3 + Express + Prisma + PostgreSQL** 開發的餐廳評論平台。

系統依據登入狀態與角色提供不同權限：

* 遊客（Guest，未登入狀態）
* 一般使用者（User）
* 業者（Owner）
* 管理員（Admin）

未登入訪客可瀏覽餐廳資訊、評分與評論內容；一般使用者可發表評論與評分、上傳評論圖片及管理個人資料；業者可建立與管理餐廳、提交審核、回覆評論並查看營運數據；管理員則負責審核餐廳上架申請。


# Demo

### Frontend

https://restaurant-review-system-eta.vercel.app/

### Backend API

https://restaurant-review-system-api.onrender.com

** 連線提醒**：本專案後端與資料庫部署於免費方案（Render + Neon），若伺服器處於休眠狀態，**首次請求／登入約需等待 5～30 秒喚醒（Cold Start）**，請稍候片刻即可正常操作。

## Demo Accounts

### 一般使用者

帳號：user0@test.com

密碼：12345678

### 業者

帳號：owner0@biz.com

密碼：12345678

### 管理員

帳號：admin_0@biz.com

密碼：12345678


## Demo Data 說明

本專案展示畫面中的餐廳資料、評論資料與圖片，
主要來自 Seed Data 與示意資料，用於功能展示與開發測試。

部分餐廳名稱可能參考真實店家，
但不代表實際合作或真實營運資訊。


# 系統架構

## Production

```mermaid
flowchart LR
    Guest[Guest]
    User[User]
    Owner[Owner]
    Admin[Admin]

    subgraph Vercel
        Frontend[Vue 3 Frontend]
        Proxy[Reverse Proxy]
        Frontend --> Proxy
    end

    subgraph Render
        Backend[Express API]
    end

    subgraph 外部服務與資料庫
        DB[(Neon PostgreSQL)]
        Cloudinary[Cloudinary]
    end

    Guest --> Frontend
    User --> Frontend
    Owner --> Frontend
    Admin --> Frontend

    Proxy --> Backend
    Backend --> DB
    Frontend --> Cloudinary
```

## Local Development

```mermaid
flowchart LR
    Developer[Developer]

    subgraph Docker Compose
        Frontend[Frontend Container<br/>Vue 3 + Vite + TypeScript]
        Backend[Backend Container<br/>Express + TypeScript]
        DB[(PostgreSQL 18 Container)]
    end

    Developer --> Frontend
    Frontend  --> Backend
    Backend --> DB
```

# 資料庫 ERD


本系統採用 Prisma ORM + PostgreSQL。

![ERD](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782969791/database_ERD.png)


# 系統截圖

## 首頁

* 餐廳列表
* 搜尋功能
* 排序功能

![首頁](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782370231/home.png)


## 餐廳詳細頁

* 餐廳資訊
* 圖片燈箱
* 菜單圖片
* 評論區

![餐廳詳細頁](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782370268/restaurant_detail_page.png)


## 業者 Dashboard

* KPI 指標
* 評論趨勢圖
* Top 5 餐廳評分排行

![業者 Dashboard](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782369390/owner_dashboard.jpg)


## 業者餐廳評分詳情頁

* **功能動線**：可從「業者 Dashboard」餐廳評分排行點擊「查看更多」導頁至此
* 完整的餐廳評分與排名數據列表

![餐廳評分詳情](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782369516/restaurant_rating_list.jpg)


## 餐廳建立與送審

![建立餐廳](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782369825/create_restaurant_submit.jpg)


## 餐廳評論管理

![評論管理](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782369860/restaurant_review_management.jpg)


## 管理員 Dashboard

* 待審核餐廳數

![管理員 Dashboard](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782369913/admin_main_dashboard.png)


## 管理員審核頁

![管理員審核](https://res.cloudinary.com/dl3krnjnd/image/upload/f_auto,q_auto/v1782369770/admin_review_page.png)


# 功能介紹

## 遊客（Guest，未登入狀態）

### 可使用功能

* 註冊
* 登入
* 瀏覽餐廳列表
* 查看餐廳詳細資訊
* 查看餐廳評分
* 查看餐廳評論
* 搜尋餐廳
* 餐廳排序

### 無法使用

* 發表評論
* 評分餐廳
* 編輯評論
* 刪除評論


## 一般使用者（User）

### 個人資料

* 編輯個人資料

### 評論功能

* 發表評論
* 編輯評論
* 刪除評論
* 上傳評論圖片

### 評分功能

* 1 ~ 5 星評分

### 限制

每位使用者對同一間餐廳只能評論一次


## 業者（Owner）

使用者可透過同意條款升級為業者。

### Dashboard

提供下列統計資訊：

* 餐廳數量
* 今日評論數
* 平均評分
* 待回覆評論數
* 回覆率
* 慢回覆率
* 平均回覆時間
* P50 回覆時間
* P90 回覆時間

### 圖表

* **近 7 天評論趨勢**

  顯示每日評論數變化。

* **餐廳評分排行（Top 5）**

  採用 Bayesian Rating 排名。


### 我的餐廳

可查看所有餐廳狀態。

支援：

* 建立餐廳
* 編輯餐廳
* 送出審核
* 下架餐廳
* 管理評論


### 餐廳評論管理

支援：

* 查看評論
* 篩選未回覆評論
* 評論排序
* 回覆評論
* 編輯回覆
* 刪除回覆


## 管理員（Admin）

### Dashboard

顯示：

* 待審核餐廳數量


### 餐廳審核

支援：

* 查看送審內容
* 通過審核
* 拒絕審核
* 填寫退件原因


# 餐廳審核流程

```mermaid
flowchart TD

    A[建立餐廳]

    B[初次送審中]

    C[已上線]

    D[初次建立未通過]

    E[初次退件後重新送審]

    F[修改審核中]

    G[修改未通過]

    H[修改退件後重新送審]

    A --> B

    B --> C

    B --> D

    D --> E

    E --> C

    E --> D

    C --> F

    F --> C

    F --> G

    G --> H

    H --> C

    H --> G
```


# Authentication & Security

## JWT Authentication

* Access Token：15 分鐘
* Refresh Token：7 天
* Refresh Token Rotation


## Cookie Security

使用：

* HttpOnly Cookie：避免前端 JavaScript 直接存取 Token。
* Secure Cookie：僅透過 HTTPS 傳送 Cookie。
* SameSite=Lax：Access Token。
* SameSite=Strict：Refresh Token。

前後端透過 Vercel Reverse Proxy 使用同源 API 請求，
降低跨站 Cookie 傳送受到瀏覽器限制的問題。


## RBAC

Role Based Access Control

依據登入狀態與角色提供不同權限：

* Guest（未登入）
* User
* Owner
* Admin

前後端皆進行權限驗證：

* 前端：Router Guard，控制頁面導航
* 後端：Authorization Middleware，驗證實際 API 存取權限


# 圖片管理

使用 Cloudinary 作為圖片儲存服務。

支援：

* 餐廳封面圖片
* 餐廳展示圖片
* 菜單圖片
* 評論圖片

## 動態圖片轉換

前端根據 Cloudinary Public ID 動態產生不同尺寸圖片：

* Thumbnail
* Cover
* Viewer

根據不同使用情境提供適合的圖片尺寸，
降低圖片流量並提升載入速度。


## Lightbox 預載入

燈箱元件會預先載入圖片。

改善切換圖片時的等待時間。


# 技術亮點

## Draft / Publish 架構

餐廳修改不直接影響已上線資料。

所有修改會先建立 Draft。

審核通過後才同步至正式資料。

## Bayesian Rating

業者後台的餐廳排行採用 Bayesian Rating。

目的：

避免評論數過少的餐廳因單次高分而衝上排行榜。

計算方式：

```text
WR = (v / (v + m)) × R + (m / (v + m)) × C
```

其中：

| 變數 | 說明 |
| :--- | :--- |
| WR | 餐廳加權評分 |
| R | 該餐廳目前的平均評分 |
| v | 該餐廳目前的累積評論數 |
| m | 最低評論數門檻 |
| C | 該業者旗下所有餐廳的平均評分 |

## Dashboard Analytics

提供：

* KPI 指標
* 評論趨勢
* 評分排行
* 回覆效率分析

## Reverse Proxy

前後端分別部署於 Vercel 與 Render，
透過 Vercel Rewrites 建立 Reverse Proxy，
讓瀏覽器透過相同 Origin 存取前端與 API。

降低跨站 Cookie 傳送受到瀏覽器限制的問題。


# 技術棧

## Frontend

* Vue 3
* TypeScript
* Vue Router
* Pinia
* Axios
* Bootstrap 5
* ECharts
* Day.js
* Font Awesome
* Vue Toastify
* Vitest


## Backend & Database

* Node.js 22
* Express
* TypeScript
* Prisma ORM
* PostgreSQL 18 (Local)
* Neon PostgreSQL (Production)
* JWT
* Cookie Parser
* Cloudinary
* Winston


## Deployment

* Frontend：Vercel
* Backend：Render
* Database：Neon
* Storage：Cloudinary


# 本機開發

## Clone

```bash
git clone https://github.com/goldsuraimu/restaurant-review-system.git

cd restaurant-review-system
```


## Docker 開發環境


本專案使用 Docker Compose 建立本機開發環境，包含：

* Frontend：Vue 3 + Vite + TypeScript
* Backend：Express + TypeScript
* Database：PostgreSQL 18

Frontend 與 Backend 使用 Docker volume 掛載原始碼，支援開發期間的 Hot Reload。

PostgreSQL 使用 named volume 持久化資料庫資料。


### 環境變數

專案根目錄建立：

```text
.env.development
```

可參考：

```text
.env.development.example
```

Backend 與 Frontend 則分別使用：

```text
backend/.env.development
frontend/.env.development
```


### 啟動 Docker 開發環境

在專案根目錄執行：

```bash
npm run dev
```

此指令會使用：

```text
.env.development
```

作為 Docker Compose 的環境變數來源，
並建立或重新建置需要的 Docker image。

此指令會使用 Docker Compose 啟動：

* Frontend
* Backend
* PostgreSQL

Frontend：

```text
http://localhost:5173
```

Backend：

```text
http://localhost:3000
```


### 關閉 Docker 開發環境

```bash
npm run dev:down
```

此指令會停止並移除：

* Frontend container
* Backend container
* PostgreSQL container
* Compose network

Docker volume 預設會保留。


### 停止 Docker 容器

```bash
npm run dev:stop
```

僅停止目前執行中的 containers，不移除 containers。


### 啟動已停止的 Docker 容器

```bash
npm run dev:start
```


### 重啟 Docker 容器

```bash
npm run dev:restart
```


### 查看 Docker Logs

```bash
npm run dev:logs
```


### Prisma Migration

Backend container 啟動時會自動執行 npm run db:dev。

完成 Prisma migration 後才會啟動 Backend development server。

若 Migration 發生問題，或需要手動重新執行 Migration，

可以使用：

```bash
npm run db:init
```

此指令會在執行中的 Backend container 內再次執行 npm run db:dev。


### 產生 Prisma Client

```bash
npm run db:generate
```

### 開啟 Prisma Studio

```bash
npm run db:studio
```


## 非 Docker 本機開發

若不使用 Docker，也可以分別在 Frontend 與 Backend 目錄執行 npm 指令。

### 環境需求

* Node.js 22
* PostgreSQL 18

### 1. 配置環境變數

**後端 (Backend)**

建立：

```text
.env.development
.env.production
```

可參考：

```text
.env.development.example
.env.production.example
```


**前端 (Frontend)**

建立：

```text
.env.development
.env.production
```

可參考專案中的 example 檔案。


### 2. 啟動前端 (Frontend)

```bash
cd frontend

npm install

npm run dev
```


### 3. 啟動後端 (Backend)

```bash
cd backend

npm install

npm run db:generate

npm run db:dev

npm run seed:dev

npm run dev
```


# Seed Notes

本專案 Seed 使用 Cloudinary Public ID。

Seed 並非純資料庫 Seed。

除了 PostgreSQL 外，

還需要於 Cloudinary 建立對應圖片資源。


若未建立對應圖片：

* 資料仍可正常建立
* 圖片將無法顯示


詳細格式請參考：

```text
backend/src/db/seeds/
```

# Deployment Notes

本專案部署於免費方案：

* Vercel
* Render
* Neon PostgreSQL

Frontend 使用 Vercel Rewrites 將 `/api/*` 請求轉發至 Render Backend。

前端使用相對路徑呼叫 API，
本機開發則透過環境變數設定 Backend API URL。

因此首次請求可能出現：

```text
5 ~ 30 秒冷啟動時間
```

屬於免費方案正常現象。

# Testing

目前使用：

```text
Vitest
```

已撰寫測試：

* Pagination Logic
* Rating Tooltip Logic
* Star Rating Display Logic

# 已知簡化項目

為聚焦於餐廳評論與審核流程設計，

以下功能未實作：

* Email 驗證
* 手機簡訊驗證
* OAuth 第三方登入


# 備註

本專案為個人作品集展示用途。