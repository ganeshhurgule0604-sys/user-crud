import { Controller, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from './user.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('user')
@UseGuards(AuthGuard('jwt'))
export class UserController {
  constructor(private readonly userService: UserService) {}

  createUser(dto: createUserDto) {
    return this.userService.createUser(dto);
  }

  updateUser(id: number, dto: createUserDto) {
    return this.userService.updateUser(id, dto);
  }

  getUser(id: number) {
    return this.userService.findById(id);
  }

  getUserList() {
    return this.userService.getUserList();
  }
}
