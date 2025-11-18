import { Injectable } from '@nestjs/common';
import { User } from 'src/users/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}
  // login function ****************************************************/
  async login(email: string, password: string) {
    try {
      console.log('Im at auth.service - line 18 - email: ' + email);
      const user: any = await this.userService.getUserByEmail(email);

      console.log('Im at auth.service - line 20 - Login user: ' + user);

      if (await this.verifyPassword(user, password, user.password)) {
        delete user.password;

        const accessToken = await this.jwtService.signAsync({
          sub: user.id,
          email: user.email,
        });

        console.log('Im at auth.service - line 28 - Login Successfull');
        return  ({message: 'Login successful', user, accessToken})
        };
      }catch (error: any) {
      return error;
    }
      } 
  
  //  End of login function block ***************************/
  // SignUp function ****************************************/
  async signup(
    email: string,
    password: string,
    fullName: string,
    isAdmin: string,
  ) {
    try {
      const hashedPassword = this.hashPassword(password);
      console.log(
        'Im at auth.service - line 60 - hashedPassword: '+ hashedPassword);
      const newUserData = {
        email: email,
        fullName: fullName,
        isAdmin: isAdmin,
        password: hashedPassword,
      };
      const newUser: any = this.userService.create(newUserData);
      console.log('Im at auth.service - line 68 - NewUser: ' + newUser);
      return  newUser;
    } catch (error) {
      return error;
    }
  }
  // function to get a least one admin
  async getoneAdmin(): Promise<User[]> {
  //async getAllAdmin() {
    const getAdmin: any = this.userService.findOneAdmin();
    console.log('Im at - auth.service - getoneAdmin - line 69 - getAdmin: '+ getAdmin);
    return  getAdmin
  }


  hashPassword(password: string) {
    return bcrypt.hashSync(password, 10);
  }

  async verifyPassword(user: User, password: string, hashedPassword: string) {
    return user && (await bcrypt.compare(password, hashedPassword));
  }
}
