import { Router } from 'express';

import { LinkController } from '../controllers/link.controller';
import { authenticate, optionalAuth } from '../middleware/auth';
import { createLinkLimiter } from '../middleware/rateLimiter';

const router = Router();
const linkController = new LinkController();

router.post('/', createLinkLimiter, optionalAuth, linkController.createLink);
router.get('/', authenticate, linkController.getUserLinks);
router.get('/:shortCode', optionalAuth, linkController.getLinkDetails);
router.put('/:shortCode', authenticate, linkController.updateLink);
router.delete('/:shortCode', authenticate, linkController.deleteLink);
router.get('/:shortCode/analytics', authenticate, linkController.getAnalytics);

export default router;
