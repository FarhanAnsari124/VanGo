import express from 'express'
import { isAuth } from '../middlewares/isAuth.js'
import { addLocationPoint, addVan, findNearByVans, updateStartLocation } from '../controllers/van.controller.js'
const router = express.Router()

router.post('/van/add',isAuth,addVan)
router.post('/van/add-location-point/:vanId',isAuth,addLocationPoint)
router.post('/van/update-start-location/:vanId',isAuth,updateStartLocation)
router.get('/van/find',isAuth,findNearByVans)

export default router