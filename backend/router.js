import ControllerFile from './controller.js'
import express from 'express'
import {InsertSchema, UpdateSchema} from './joiMiddleware.js'
const router = express.Router();
const controller = new ControllerFile()

router.post('/getData', controller.getDataController)
router.post('/postData', InsertSchema,  controller.postDataController)
router.post('/updateData', UpdateSchema,  controller.updateDataController)

export default router;