import { IsEnum } from 'class-validator';
import { Role } from '../entities/user.entity';

export class AssignRoleDto {
  @IsEnum(Role)
  role!: Role;
}
