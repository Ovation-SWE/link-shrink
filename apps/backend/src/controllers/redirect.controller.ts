import { Request, Response, NextFunction } from 'express';

import { RedirectService } from '../services/redirect.service';

export class RedirectController {
  private redirectService: RedirectService;

  constructor() {
    this.redirectService = new RedirectService();
  }

  redirect = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { shortCode } = req.params;
      const userAgent = req.headers['user-agent'] || '';
      const referer = req.headers['referer'] || '';
      const ip = req.ip || req.connection.remoteAddress || '';

      const originalUrl = await this.redirectService.redirect(shortCode, {
        userAgent,
        referer,
        ip,
      });

      res.redirect(301, originalUrl);
    } catch (error) {
      next(error);
    }
  };
}
