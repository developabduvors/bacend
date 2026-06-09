// 1. Faylning eng tepasiga .env ni yuklashni qo'sh (dotenv o'rnatilgan bo'lishi kerak)
require('dotenv').config(); 

const express = require('express');
const cors = require('cors');
// 2. Mongoose ni chaqirib olishni qo'sh
const mongoose = require('mongoose'); 
const logger = require('./middlewares/logger');

const app = express();

app.use(cors());
app.use(logger);
app.use(express.json());

const studentRoutes = require('./routes/studentRoutes');
app.use('/api/students', studentRoutes);

// 3. Quyidagi qismni butunlay almashtirib qo'sh (Baza ulanishi va serverni ishga tushirish)
const PORT = process.env.PORT || 8000;

// Mongoose orqali bazaga ulanamiz
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB bazasiga muvaffaqiyatli ulandik!");
    
    // Baza ulangachgina serverni tinglashni boshlaymiz
    app.listen(PORT, () => {
        console.log(`🚀 Server http://localhost:${PORT} da ishga tushdi!`);
    });
  })
  .catch((err) => {
    console.error("❌ Baza bilan aloqa o'rnatilmadi:", err);
  });
