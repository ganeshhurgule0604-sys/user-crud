import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import { createUserDto } from 'src/user/user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  login(dto: Partial<createUserDto>) {
    return this.authService.login(dto);
  }

  register(dto: createUserDto) {
    return this.authService.login(dto);
  }
}
