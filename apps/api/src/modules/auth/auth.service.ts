import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  getAuthStatus() {
    return {
      success: true,
      data: null,
      message: 'Auth module is ready',
    };
  }

  register(registerDto: RegisterDto) {
    return {
      success: true,
      data: {
        fullName: registerDto.fullName,
        email: registerDto.email,
      },
      message: 'User registered successfully',
    };
  }
  login(loginDto: LoginDto) {
  return {
    success: true,
    data: {
      email: loginDto.email,
      accessToken: 'dummy-access-token',
    },
    message: 'User logged in successfully',
  };
}
}