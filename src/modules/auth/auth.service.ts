import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { SignupDto } from './dto/signup.dto';
import bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(private readonly userService: UsersService) {}

  async signup(dto: SignupDto) {
    const exist = await this.userService.findByEmail(dto.email);
    if (exist) {
      throw new BadRequestException('Email already registerd');
    }

    const hashed = await bcrypt.hash(dto.password, 10);
    return this.userService.createuser({
      name: dto.name,
      email: dto.email,
      password: hashed,
    });
  }
}
