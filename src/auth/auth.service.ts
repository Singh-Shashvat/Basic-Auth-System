import { Injectable, BadRequestException,UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt'
import { User , Role } from '@/user/entities/user.entity';
import { signUpDto } from './dto/signUp.dto';
import { loginDto } from './dto/login.dto';


@Injectable()
export class AuthService {
    constructor (@InjectRepository(User) private readonly userRepository : Repository<User>,private jwtService : JwtService){}

    async signup(dto: signUpDto){
        const existingUser = await this.userRepository.findOne({
            where : ({email : dto.email}),
        });

        if (existingUser) {
            throw new BadRequestException('Email already exist');
        }

        const hashedPassword = await bcrypt.hash(dto.password , 10);

        const user = this.userRepository.create({
            name: dto.name,
            email: dto.email,
            password: hashedPassword,
        })
        await this.userRepository.save(user);

        return {
                message: 'Signup successful! You can view the users list.',
                links: {
                    users: 'GET /users',
                },

        };
    };

   async login(dto: loginDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = await this.jwtService.signAsync({
      sub: user.id,
      role: user.role,
    });

    if (user.role === Role.ADMIN) {
      return {
        token,
        role: user.role,
        message: 'Welcome Admin! Here is what you can do.',
        links: {
          getAllUsers:      'GET    /users',
          getUserById:      'GET    /users/:id',
          updateUser:       'PUT    /users/:id',
          deleteUser:       'DELETE /users/:id',
          assignAdminRole:  'PATCH  /users/:id/role',
        },
      };
    }

    return {
      token,
      role: user.role,
      message: 'Welcome! You can view the users list.',
      links: {
        users: 'GET /users',
      },
    };
  }


}
