import { Response, NextFunction } from 'express';

import { AuthRequest } from '../middleware/auth';
import { LinkService } from '../services/link.service';

export class LinkController {
  private linkService: LinkService;

  constructor() {
    this.linkService = new LinkService();
  }

  createLink = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { originalUrl, customShortCode, expiresAt } = req.body;
      const userId = req.userId;
      const result = await this.linkService.createLink(originalUrl, userId, customShortCode, expiresAt);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  getUserLinks = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.userId!;
      const links = await this.linkService.getUserLinks(userId);
      res.status(200).json(links);
    } catch (error) {
      next(error);
    }
  };

  getLinkDetails = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { shortCode } = req.params;
      const userId = req.userId;
      const link = await this.linkService.getLinkDetails(shortCode, userId);
      res.status(200).json(link);
    } catch (error) {
      next(error);
    }
  };

  updateLink = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { shortCode } = req.params;
      const userId = req.userId!;
      const updates = req.body;
      const link = await this.linkService.updateLink(shortCode, userId, updates);
      res.status(200).json(link);
    } catch (error) {
      next(error);
    }
  };

  deleteLink = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { shortCode } = req.params;
      const userId = req.userId!;
      await this.linkService.deleteLink(shortCode, userId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  getAnalytics = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { shortCode } = req.params;
      const userId = req.userId!;
      const analytics = await this.linkService.getAnalytics(shortCode, userId);
      res.status(200).json(analytics);
    } catch (error) {
      next(error);
    }
  };
}
