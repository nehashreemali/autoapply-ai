import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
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
  create(name: string) {
    const user = this.userRepo.create({ name });
    return this.userRepo.save(user);
  }

  findAll() {
    return this.userRepo.find();
  }
}
