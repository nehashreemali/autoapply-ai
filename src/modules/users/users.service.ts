import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
export interface User {
  id: number;
  name?: string;
  email?: string;
  password?: string;
}
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}
  async findByEmail(email: string) {
    return this.userRepo.findOne({ where: { email } });
  }

  async createuser(data: Partial<UserEntity>) {
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }

  async getAllUsers() {
    return this.userRepo.find();
  }
}
