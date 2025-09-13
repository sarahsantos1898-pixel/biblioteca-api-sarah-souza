import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service'; // ← Correção no caminho (minúsculo)
import { LoginDto } from './dto/login.dto';
import { UsersService } from '../users/users.service'; // ← Correção no caminho (minúsculo)
import { CreateUserDto } from '../users/dto/create-user.dto'; // ← Importação completa

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(loginDto.email, loginDto.password);
    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    const user = await this.usersService.create(createUserDto);
    return this.authService.login(user);
  } 
}