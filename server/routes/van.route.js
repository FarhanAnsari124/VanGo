import express from 'express'
import { isAuth } from '../middlewares/isAuth.js'
import { addVan } from '../controllers/van.controller.js'
const router = express.Router()

router.post('/van/add',isAuth,addVan)

export default router