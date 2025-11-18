// src/auth/auth.controller.ts
import { Body, Controller, Post, Get,Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signUp')
  signup(
    @Body('fullName') fullName: string,
    @Body('email') email: string,
    @Body('password') password: string,
    @Body('isAdmin') isAdmin: string,
  ) {
    console.log(
      'Im at auth controller- SignUp - line 17 -Request body- fullName:' + fullName);
    const newUser: any = this.authService.signup(
      email,
      password,
      fullName,
      isAdmin,
    );

    console.log('Im at auth.controller-register-line 24');
    console.log('- User registered successfully: ' + newUser);
    return { message: 'User registered successfully', newUser: newUser };
  }

  @Post('login')
  async login(
    @Body('email') email: string,
    @Body('password') password: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    console.log(
      'Im at auth controller- login - line 28 -Request body- email:' + email );
    const LoginUser = await this.authService.login(email, password)
    if (!LoginUser) {
      console.log('Im at auth.controller-login-line 36- Invalid credentials: ');
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    console.log(
      'Im at auth.controller-login-line 55- LoginUser.data.user: ' + 
        LoginUser.user);
    console.log(
      'Im at auth.controller-login-line 57     - Log     inUser.data.accesstoken: '+LoginUser.accessToken);
    return res.status(200).json({
      user:LoginUser.user,
      message: 'User Login Successfully ..',
      token:LoginUser.accessToken});
  }
  //  function to get al least one admin in database
  @Get('getoneAdmin')
  async getalladmin(@Req() req: Request, @Res() res: Response) {
    console.log('Im at auth.controller-get one admin -line 58: ');
    const isAdmin = await this.authService.getoneAdmin();
    console.log(
      'Im at auth.controller-get all admin -line 60- isAdmin[0]: '+ isAdmin );
    if (isAdmin == undefined) {
      console.log('Im at auth.controller-get all admin -line 62- No Admin: ');
      return res.status(401).json({ message: 'No Admin' });
    }
    if (isAdmin != undefined) {
      console.log(
        'Im at auth.controller-get one admin -line 67- isAdmin.email: '+ isAdmin);
      return res.status(200).json({ haveAdmin: isAdmin })}
  }
}
