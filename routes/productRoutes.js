const express = require('express')
const mongoose = require('mongoose')
const Product = require('../models/Product')

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find({ isActive: true }).sort({ _id: 1 })
    res.json({ success: true, count: products.length, products })
  } catch (error) { next(error) }
})

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid product id' })
    const product = await Product.findOne({ _id: req.params.id, isActive: true })
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' })
    res.json({ success: true, product })
  } catch (error) { next(error) }
})

module.exports = router
