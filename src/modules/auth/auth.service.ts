import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { SignupDto } from './dto/signup.dto';
import bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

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

  async login(
    dto: LoginDto,
  ): Promise<{
    accessToken: string;
    user: { email: string; id: string; name: string };
  }> {
    let email = dto.email.trim().toLowerCase();
    let user = await this.userService.findByEmail(email);
    if (!user) {
      throw new BadRequestException('Invalid credentials');
    }

    const passwordMatched = await bcrypt.compare(dto.password, user.password);
    if (!passwordMatched) {
      throw new BadRequestException('Invalid credentials');
    }

    const accessToken = this.jwtService.sign(
      { id: user.id, email: user.email },
      { expiresIn: '7d' },
    );

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}
