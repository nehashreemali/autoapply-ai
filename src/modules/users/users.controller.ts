import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get()
  getUserByEmail(@Query('email') email: string) {
    return this.usersService.findByEmail(email);
  }
  @Get('all')
  getAllUser() {
    return this.usersService.getAllUsers();
  }
}
