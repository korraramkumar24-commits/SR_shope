const express = require('express')
const mongoose = require('mongoose')
const Order = require('../models/Order')

const router = express.Router()
const statuses = ['Pending', 'Confirmed', 'Delivered', 'Cancelled']

async function nextOrderId() {
  const latest = await Order.findOne().sort({ createdAt: -1 }).select('orderId').lean()
  const number = latest?.orderId?.match(/^SR-(\d+)$/)?.[1]
  return `SR-${String((Number(number) || 1000) + 1).padStart(4, '0')}`
}

router.post('/', async (req, res, next) => {
  try {
    const customerName = req.body.customerName || req.body.name
    const customerPhone = req.body.customerPhone || req.body.phone
    const address = req.body.address
    const items = Array.isArray(req.body.items) ? req.body.items.map(item => ({ ...item, productId: String(item.productId), colour: item.colour || item.color, qty: item.qty || item.quantity })) : req.body.items
    const totalAmount = req.body.totalAmount ?? req.body.total
    if (!customerName || !customerPhone || !address || !Array.isArray(items) || items.length === 0 || totalAmount === undefined) {
      return res.status(400).json({ success: false, message: 'customerName, customerPhone, address, items, and totalAmount are required' })
    }
    const order = await Order.create({ orderId: await nextOrderId(), customerName, customerPhone, address, items, totalAmount, status: 'Pending' })
    res.status(201).json({ success: true, orderId: order.orderId, order })
  } catch (error) { next(error) }
})

router.get('/', async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json({ success: true, count: orders.length, orders })
  } catch (error) { next(error) }
})

router.get('/table', async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean()
    const rows = orders.map(order => `<tr><td>${order.orderId}</td><td>${order.customerName}</td><td>${order.customerPhone}</td><td>${order.items.length}</td><td>₹${order.totalAmount}</td><td>${order.status}</td><td>${new Date(order.createdAt).toLocaleString('en-IN')}</td></tr>`).join('')
    res.type('html').send(`<!doctype html><html><head><meta charset="utf-8"><title>SR Styles Orders</title><style>body{font:14px Arial;margin:32px;background:#111;color:#eee}table{border-collapse:collapse;width:100%}th,td{padding:12px;border:1px solid #444;text-align:left}th{background:#f47d32;color:#111}</style></head><body><h1>SR Styles Orders</h1><table><thead><tr><th>Order</th><th>Customer</th><th>Phone</th><th>Items</th><th>Total</th><th>Status</th><th>Created</th></tr></thead><tbody>${rows || '<tr><td colspan="7">No orders yet</td></tr>'}</tbody></table></body></html>`)
  } catch (error) { next(error) }
})

router.put('/:id', async (req, res, next) => {
  try {
    const { status } = req.body
    if (!statuses.includes(status)) return res.status(400).json({ success: false, message: `status must be one of: ${statuses.join(', ')}` })
    const selector = mongoose.isValidObjectId(req.params.id) ? { $or: [{ _id: req.params.id }, { orderId: req.params.id }] } : { orderId: req.params.id }
    const order = await Order.findOneAndUpdate(selector, { status }, { new: true, runValidators: true })
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' })
    res.json({ success: true, order })
  } catch (error) { next(error) }
})

module.exports = router
