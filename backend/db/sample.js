const mongoose = require("mongoose");
const Product = require("./product"); // Ensure correct path
const connectDB = require("./config"); // Ensure correct path

// Connect to MongoDB
connectDB();

// Sample data to insert
const sampleData = [

    { "name": "Laptop", "price": "75000", "category": "Electronics", "company": "Dell", "userId": "67710558a33cef2391e33994" },
    { "name": "Smartphone", "price": "45000", "category": "Electronics", "company": "Apple", "userId": "67710558a33cef2391e33994" },
    { "name": "Headphones", "price": "5000", "category": "Electronics", "company": "Sony", "userId": "67710558a33cef2391e33994" },
    { "name": "Monitor", "price": "20000", "category": "Electronics", "company": "LG", "userId": "67710558a33cef2391e33994" },
    { "name": "Printer", "price": "12000", "category": "Electronics", "company": "HP", "userId": "67710558a33cef2391e33994" },
    { "name": "Tablet", "price": "30000", "category": "Electronics", "company": "Samsung", "userId": "67710558a33cef2391e33994" },
    { "name": "Smartwatch", "price": "15000", "category": "Electronics", "company": "Fitbit", "userId": "67710558a33cef2391e33994" },
    { "name": "Camera", "price": "40000", "category": "Electronics", "company": "Canon", "userId": "67710558a33cef2391e33994" },
    { "name": "Speaker", "price": "8000", "category": "Electronics", "company": "JBL", "userId": "67710558a33cef2391e33994" },
    { "name": "Mouse", "price": "1300", "category": "Electronics", "company": "Logitech", "userId": "67710558a33cef2391e33994" },
    { "name": "Keyboard", "price": "2500", "category": "Electronics", "company": "Razer", "userId": "67710558a33cef2391e33994" },
    { "name": "External Hard Drive", "price": "6000", "category": "Electronics", "company": "Seagate", "userId": "67710558a33cef2391e33994" },
    { "name": "USB Flash Drive", "price": "1200", "category": "Electronics", "company": "SanDisk", "userId": "67710558a33cef2391e33994" },
    { "name": "Gaming Console", "price": "35000", "category": "Electronics", "company": "Sony", "userId": "67710558a33cef2391e33994" },
    { "name": "Router", "price": "4000", "category": "Electronics", "company": "TP-Link", "userId": "67710558a33cef2391e33994" },
    { "name": "Power Bank", "price": "2000", "category": "Electronics", "company": "Anker", "userId": "67710558a33cef2391e33994" },
    { "name": "Earphones", "price": "1500", "category": "Electronics", "company": "Boat", "userId": "67710558a33cef2391e33994" },
    { "name": "Charger", "price": "1000", "category": "Electronics", "company": "Samsung", "userId": "67710558a33cef2391e33994" },
    { "name": "Bluetooth Adapter", "price": "800", "category": "Electronics", "company": "TP-Link", "userId": "67710558a33cef2391e33994" },
    { "name": "Webcam", "price": "5000", "category": "Electronics", "company": "Logitech", "userId": "67710558a33cef2391e33994" },
    { "name": "Microphone", "price": "7000", "category": "Electronics", "company": "Blue Yeti", "userId": "67710558a33cef2391e33994" },
    { "name": "Graphics Card", "price": "50000", "category": "Electronics", "company": "NVIDIA", "userId": "67710558a33cef2391e33994" },
    { "name": "Motherboard", "price": "15000", "category": "Electronics", "company": "ASUS", "userId": "67710558a33cef2391e33994" },
    { "name": "RAM", "price": "8000", "category": "Electronics", "company": "Corsair", "userId": "67710558a33cef2391e33994" },
    { "name": "SSD", "price": "10000", "category": "Electronics", "company": "Samsung", "userId": "67710558a33cef2391e33994" },
    { "name": "CPU Cooler", "price": "5000", "category": "Electronics", "company": "Cooler Master", "userId": "67710558a33cef2391e33994" },
    { "name": "Gaming Chair", "price": "25000", "category": "Furniture", "company": "Razer", "userId": "67710558a33cef2391e33994" },
    { "name": "Desk", "price": "12000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Office Chair", "price": "15000", "category": "Furniture", "company": "Herman Miller", "userId": "67710558a33cef2391e33994" },
    { "name": "Bookshelf", "price": "8000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Lamp", "price": "3000", "category": "Furniture", "company": "Philips", "userId": "67710558a33cef2391e33994" },
    { "name": "Coffee Table", "price": "10000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Sofa", "price": "50000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "Dining Table", "price": "30000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Bed", "price": "40000", "category": "Furniture", "company": "Wakefit", "userId": "67710558a33cef2391e33994" },
    { "name": "Wardrobe", "price": "25000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "TV Stand", "price": "12000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Bean Bag", "price": "5000", "category": "Furniture", "company": "AmazonBasics", "userId": "67710558a33cef2391e33994" },
    { "name": "Study Table", "price": "8000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Cabinet", "price": "15000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "Stool", "price": "2000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Recliner", "price": "35000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "Shoe Rack", "price": "5000", "category": "Furniture", "company": "IKEA", "userId": "67710558a33cef2391e33994" },
    { "name": "Wall Shelf", "price": "3000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "Mattress", "price": "20000", "category": "Furniture", "company": "Wakefit", "userId": "67710558a33cef2391e33994" },
    { "name": "Pillow", "price": "1000", "category": "Furniture", "company": "Sleepwell", "userId": "67710558a33cef2391e33994" },
    { "name": "Blanket", "price": "2000", "category": "Furniture", "company": "Homesake", "userId": "67710558a33cef2391e33994" },
    { "name": "Curtains", "price": "5000", "category": "Furniture", "company": "Homesake", "userId": "67710558a33cef2391e33994" },
    { "name": "Rug", "price": "7000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "Wall Clock", "price": "1500", "category": "Furniture", "company": "Ajanta", "userId": "67710558a33cef2391e33994" },
    { "name": "Mirror", "price": "4000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "Plant Pot", "price": "1000", "category": "Furniture", "company": "Homesake", "userId": "67710558a33cef2391e33994" },
    { "name": "Wall Art", "price": "3000", "category": "Furniture", "company": "Urban Ladder", "userId": "67710558a33cef2391e33994" },
    { "name": "Table Fan", "price": "2000", "category": "Appliances", "company": "Bajaj", "userId": "67710558a33cef2391e33994" },
    { "name": "Air Conditioner", "price": "40000", "category": "Appliances", "company": "LG", "userId": "67710558a33cef2391e33994" },
    { "name": "Washing Machine", "price": "30000", "category": "Appliances", "company": "Samsung", "userId": "67710558a33cef2391e33994" },
    { "name": "Refrigerator", "price": "50000", "category": "Appliances", "company": "Whirlpool", "userId": "67710558a33cef2391e33994" },
    { "name": "Microwave", "price": "15000", "category": "Appliances", "company": "LG", "userId": "67710558a33cef2391e33994" },
    { "name": "Mixer Grinder", "price": "5000", "category": "Appliances", "company": "Preethi", "userId": "67710558a33cef2391e33994" },
    { "name": "Electric Kettle", "price": "2000", "category": "Appliances", "company": "Philips", "userId": "67710558a33cef2391e33994" },
    { "name": "Toaster", "price": "3000", "category": "Appliances", "company": "Morphy Richards", "userId": "67710558a33cef2391e33994" },
    { "name": "Vacuum Cleaner", "price": "10000", "category": "Appliances", "company": "Eureka Forbes", "userId": "67710558a33cef2391e33994" },
    { "name": "Iron", "price": "2000", "category": "Appliances", "company": "Philips", "userId": "67710558a33cef2391e33994" },
    { "name": "Water Purifier", "price": "15000", "category": "Appliances", "company": "Kent", "userId": "67710558a33cef2391e33994" },
    { "name": "Induction Cooktop", "price": "5000", "category": "Appliances", "company": "Prestige", "userId": "67710558a33cef2391e33994" }
]


    ;

// Function to insert data
// const insertProducts = async () => {
//     try {
//         await Product.insertMany(sampleData);
//         console.log("✅ Data inserted successfully!");
//         mongoose.connection.close(); // Close connection after inserting data
//     } catch (error) {
//         console.error("❌ Error inserting data:", error);
//     }
// };
// ----------------------------------------------------
const insertProducts = async () => {
    try {
        await Product.insertMany(sampleData, { ordered: false });
        console.log("✅ All data inserted successfully!");
    } catch (error) {
        console.error("❌ Error inserting data:", error);
    } finally {
        mongoose.connection.close(); // Close connection after inserting
    }
};

insertProducts();

