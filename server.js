const express = require('express');
const path = require('path');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS Header
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

// Serve static files
app.use(express.static(__dirname));

// 🗄️ الاتصال بـ MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: process.env.DB_PASSWORD || '', // كلمة السر من المتغير DB_PASSWORD (ما تكتبهاش ف الكود)
    database: 'masen_db'
});

db.connect((err) => {
    if (err) {
        console.error('❌ خطأ فـ الاتصال بـ MySQL:', err.message);
    } else {
        console.log('✅ تم الاتصال بـ قاعدة البيانات MySQL بنجاح!');
    }
});

// 🔍 Route Search API
app.get('/api/search', (req, res) => {
    const query = req.query.q ? req.query.q.toLowerCase() : '';
    const data = [
        { title: "Présentation de Masen R&D", category: "Groupe Masen", url: "presentation.html" },
        { title: "Technologies Solaires", category: "Plateforme R&D", url: "technologies-solaires.html" },
        { title: "Instruments de Mesure & Capteurs", category: "Plateforme R&D", url: "instruments-mesure.html" },
        { title: "Bancs d'Essais", category: "Plateforme R&D", url: "bancs-essais.html" },
        { title: "Météo & Données Solaires", category: "Plateforme R&D", url: "meteo-donnees.html" },
        { title: "Publications & Brevets", category: "Innovation", url: "publications-brevets.html" },
        { title: "Contact & Localisation", category: "Contact", url: "contact.html" }
    ];

    if (!query) return res.json(data);
    const results = data.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query)
    );
    res.json(results);
});

// 📩 Route Contact API (تسجيل البيانات فـ MySQL)
app.post('/api/contact', (req, res) => {
    const { nom, telephone, email, sujet, message } = req.body;

    const sql = "INSERT INTO contact_messages (nom, telephone, email, sujet, message) VALUES (?, ?, ?, ?, ?)";
    
    db.query(sql, [nom, telephone, email, sujet, message], (err, result) => {
        if (err) {
            console.error("❌ خطأ أثناء الإدخال فـ MySQL:", err);
            return res.status(500).json({ success: false, message: "وقع خطأ فـ حفظ البيانات فـ السيرفر!" });
        }

        console.log("---------------------------------------");
        console.log("💾 تم حفظ الرسالة فـ MySQL بنجاح! ID:", result.insertId);
        console.log(`Nom       : ${nom}`);
        console.log(`Téléphone : ${telephone}`);
        console.log(`Email     : ${email}`);
        console.log(`Sujet     : ${sujet}`);
        console.log(`Message   : ${message}`);
        console.log("---------------------------------------");

        res.json({ success: true, message: "Votre message a été envoyé et sauvegardé avec succès !" });
    });
});

// تشغيل السيرفر
app.listen(PORT, () => {
    console.log(`✅ Server running on: http://localhost:${PORT}`);
});