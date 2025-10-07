import { Controller, Post, Body, Get, Param, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from '../dto/userDto';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post('signup')
    async signup(@Body() userDto: UserDto) {
        return this.userService.signup(userDto);
    }

    @Post('signin')
    async signin(@Body() body: { email: string; password: string }) {
        return this.userService.signin(body.email, body.password);
    }

    @Get('profile/:id')
    async profile(@Param('id') userId: string) {
        return this.userService.profile(userId);
    }

    @Put('profile/:id')
    async updateProfile(@Param('id') userId: string, @Body() userDto: UserDto) {
        return this.userService.updateProfile(userId, userDto);
    }
}
