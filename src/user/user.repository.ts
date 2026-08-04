import { InjectRepository } from '@nestjs/typeorm';
import { createUserDto } from './user.dto';
import { User } from './user.entity';
import { Like, Repository } from 'typeorm';

export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  createUser(dto: createUserDto) {
    const user = this.userRepository.create(dto);

    return this.userRepository.save(user);
  }

  updateUser(id: number, dto: Partial<createUserDto>) {
    return this.userRepository.update(id, dto);
  }

  deleteUser(id: number) {
    return this.userRepository.delete(id);
  }

  getUserById(id: number) {
    return this.userRepository.findOneBy({ id });
  }

  getUserList() {
    return this.userRepository.find();
  }

  getUserByEmail(email?: string) {
    return this.userRepository.findOne({
      where: {
        email: Like(`${email}`),
      },
    });
  }
}
