require('dotenv').config()
const mongoose = require('mongoose')
const connectDB = require('./config/db')
const Product = require('./models/Product')

const products = [
  ['Men\'s Casual T-Shirt', 499, 'Casual Wear', ['S','M','L','XL','XXL'], ['Black','White','Blue','Red'], '1521572163474-6864f9cf17ab'],
  ['Men\'s Formal Shirt', 899, 'Formal Wear', ['S','M','L','XL','XXL'], ['White','Sky Blue','Black','Grey'], '1602810318383-e386cc2a3ccf'],
  ['Men\'s Denim Jeans', 1299, 'Bottom Wear', ['28','30','32','34','36','38'], ['Dark Blue','Light Blue','Black'], '1542272604-787c3835535d'],
  ['Men\'s Casual Pants', 999, 'Bottom Wear', ['28','30','32','34','36'], ['Beige','Black','Navy Blue','Grey'], '1624378439575-d8705ad7ae80'],
  ['Men\'s Polo T-Shirt', 699, 'Casual Wear', ['S','M','L','XL','XXL'], ['Maroon','Green','White','Navy'], '1625910513413-5fc45f2d32f6'],
  ['Men\'s Hoodie', 1199, 'Winter Wear', ['M','L','XL','XXL'], ['Black','Grey','Brown','Navy'], '1556821840-3a63f95609a7'],
  ['Men\'s Checked Shirt', 799, 'Casual Wear', ['S','M','L','XL','XXL'], ['Red','Blue','Green','Black'], '1596755389378-c31d21fd1273'],
  ['Men\'s Casual Shorts', 499, 'Casual Wear', ['28','30','32','34','36'], ['Black','Grey','Khaki','Blue'], '1591195853828-11db59a44f6b'],
].map(([name, price, category, sizes, colours, imageId]) => ({ name, price, category, sizes, colours, image: `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=900&q=85`, description: `Premium ${category.toLowerCase()} made for the modern man.`, stock: 50, isActive: true }))

async function seed() {
  await connectDB()
  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log(`Seeded ${products.length} SR Styles products.`)
  await mongoose.disconnect()
}
seed().catch(error => { console.error(error); process.exit(1) })
