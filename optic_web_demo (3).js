/*
Tam Web Demo Prototipi - Deploy Hazır Paket ve Görsel Rehber
React + Node.js + Tailwind CSS + jsPDF
Frontend + Backend + MongoDB Atlas

Bu paket ile sen sadece GitHub'a push edip Vercel ve Render'da deploy edebilirsin.

Klasör yapısı ve örnek dosyalar:

my-optik-dashboard/
├─ backend/
│  ├─ server.js
│  ├─ routes/
│  │  ├─ products.js
│  │  ├─ customers.js
│  │  └─ sales.js
│  ├─ models/
│  │  ├─ Product.js
│  │  ├─ Customer.js
│  │  └─ Sale.js
│  └─ .env.example  (MONGO_URI=your_mongodb_connection_string)
├─ frontend/
│  ├─ src/
│  │  ├─ components/
│  │  │  ├─ Dashboard.js
│  │  │  ├─ Products.js
│  │  │  ├─ Customers.js
│  │  │  └─ Sales.js
│  │  └─ App.js
│  ├─ package.json
│  └─ tailwind.config.js
└─ README.md

Frontend .env (React):
REACT_APP_API_URL=https://your-backend-url.onrender.com/api

Deploy Adımları:
1. GitHub reposu oluştur ve yukarıdaki klasör yapısını push et.
2. MongoDB Atlas cluster oluştur ve backend/.env dosyasına MONGO_URI ekle.
3. Render: backend klasörünü seç, environment variable ekle ve deploy et.
4. Vercel: frontend klasörünü seç, REACT_APP_API_URL environment variable ile backend URL bağla ve deploy et.
5. Vercel linkini Firefox veya başka tarayıcıdan aç, uygulama çalışacak.

====================
Görsel Rehber (Sürecin Şeması)
====================

GitHub Repo
  ├─ frontend/  --> Vercel Deploy --> React App Live Link
  └─ backend/   --> Render Deploy  --> API Endpoint

MongoDB Atlas
  └─ Cloud Database --> backend ile bağlanır (MONGO_URI)

Firefox / Browser
  └─ Vercel Live Link --> Uygulamayı direkt açar

Bu şema ile tüm deploy sürecini tek bakışta görebilir, hangi dosya nerede kullanılacak kolayca anlayabilirsin.
*/
