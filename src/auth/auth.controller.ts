import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { signUpDto } from './dto/signUp.dto';
import { loginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() dto: signUpDto) {
    return this.authService.signup(dto);
  }

  @Post('login')
  login(@Body() dto: loginDto) {
    return this.authService.login(dto);
  }
}
