import { ConflictException, Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { createUserDto } from './user.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(dto: createUserDto) {
    const result = await this.userRepository.getUserByEmail(dto.email);
    if (result) {
      throw new ConflictException('user  already existing');
    }

    return this.userRepository.createUser(dto);
  }

  async updateUser(id: number, dto: Partial<createUserDto>) {
    const result = await this.userRepository.getUserByEmail(dto.email);
    if (result?.id != id) {
      throw new ConflictException('user  already existing');
    }
    return this.userRepository.updateUser(id, dto);
  }

  findById(id: number) {
    return this.userRepository.getUserById(id);
  }

  getUserList() {
    return this.userRepository.getUserList();
  }

  getUserByEmail(email) {
    return this.userRepository.getUserByEmail(email);
  }
}
