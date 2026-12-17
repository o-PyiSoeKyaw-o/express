import express from 'express'
import { getProduct, getProductDetail, productCreate, productDelete, productUpdate } from '../controllers/productController.js'

const route = express.Router()


route.get('/', getProduct)

route.get('/:id', getProductDetail)

route.post('/', productCreate)

route.put('/:id', productUpdate)

route.delete('/:id', productDelete)

export default route;