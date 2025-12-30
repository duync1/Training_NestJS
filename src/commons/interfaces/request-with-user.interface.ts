import { Request } from 'express';
import { User } from '../../modules/auth/entities/user.entity';

export interface RequestWithUser extends Request {
  user: User;
}
