import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new CLIENT user and receive a JWT token' })
  @ApiResponse({
    status: 201,
    description: 'Registration successful — returns user profile and access_token.',
    schema: {
      example: {
        user: { id: 1, name: 'John Doe', phone: '+998901234567', address: null, role: 'CLIENT' },
        access_token: 'eyJhbGci...',
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Phone number already registered' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login with phone + password and receive a JWT token' })
  @ApiResponse({
    status: 200,
    description: 'Login successful — returns user profile and access_token.',
    schema: {
      example: {
        user: { id: 1, name: 'John Doe', phone: '+998901234567', address: null, role: 'CLIENT' },
        access_token: 'eyJhbGci...',
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Invalid phone number or password' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
