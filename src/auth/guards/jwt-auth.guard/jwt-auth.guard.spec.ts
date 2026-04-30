import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuardTsGuard', () => {
  it('should be defined', () => {
    expect(new JwtAuthGuard()).toBeDefined();
  });
});
