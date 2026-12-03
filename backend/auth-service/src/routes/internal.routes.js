import { Router } from 'express'
import { verifyInternalRequest } from '../../../shared/internal-client/index.js'
import { getInternalUser } from '../controllers/internal.controller.js'

const router = Router()

// All /internal/* routes require the shared internal secret header
router.get('/users/:id', verifyInternalRequest, getInternalUser)

export default router
