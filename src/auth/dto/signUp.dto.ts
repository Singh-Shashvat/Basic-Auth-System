import {
  IsNotEmpty,
  IsString,
  IsEmail,
  Matches,
  MinLength,
} from 'class-validator';

export class signUpDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6, {
    message: 'There must be minimum six characters in the password ',
  })
  @Matches(/^(?=.*[A-Z])(?=.*\d).+$/, {
    message:
      'Password must contain at least one uppercase letter and one number',
  })
  password!: string;
}
