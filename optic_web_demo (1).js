/*
Tam Web Demo Prototipi
React + Node.js + Tailwind CSS + jsPDF
Frontend + Backend + MongoDB Atlas
*/

// =====================
// BACKEND (Node.js + Express)
// =====================

// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoutes = require('./routes/products');
const customerRoutes = require('./routes/customers');
const saleRoutes = require('./routes/sales');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('YOUR_MONGODB_ATLAS_CONNECTION_STRING', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/sales', saleRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));


// =====================
// FRONTEND (React + Tailwind)
// =====================

// App.js
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Customers from './components/Customers';
import Sales from './components/Sales';

function App() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Optik Satış Dashboard</h1>
      <Dashboard />
      <Products />
      <Customers />
      <Sales />
    </div>
  );
}

export default App;


// Sales.js (PDF Fatura)
import { jsPDF } from 'jspdf';

const Sales = () => {
  const sale = { id: 1, customerName: 'Ali Veli', productName: 'Gözlük', total: 350 };

  const generatePDF = (sale) => {
    const doc = new jsPDF();
    doc.text(`Fatura #${sale.id}`, 10, 10);
    doc.text(`Müşteri: ${sale.customerName}`, 10, 20);
    doc.text(`Ürün: ${sale.productName}`, 10, 30);
    doc.text(`Toplam: ${sale.total} TL`, 10, 40);
    doc.save(`fatura_${sale.id}.pdf`);
  };

  return (
    <div className="mt-4">
      <h2 className="text-xl font-semibold mb-2">Satışlar</h2>
      <button onClick={() => generatePDF(sale)} className="bg-blue-500 text-white px-4 py-2 rounded">
        PDF Fatura Oluştur
      </button>
    </div>
  );
};

export default Sales;