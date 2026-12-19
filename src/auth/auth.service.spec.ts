import { BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';

// Regression test: verify-email must never mint a session for an already
// verified account. Returning one let anyone log in as that account (admin
// included) with just the email and any code value.
describe('AuthService.verifyEmail', () => {
  const makeService = (user: any) => {
    const usersService = {
      findByEmail: jest.fn().mockResolvedValue(user),
      markEmailVerified: jest.fn(),
    };
    const jwtService = { signAsync: jest.fn(), sign: jest.fn() };
    const emailService = { sendVerificationEmail: jest.fn() };
    return {
      service: new AuthService(
        usersService as any,
        jwtService as any,
        emailService as any,
      ),
      jwtService,
      usersService,
    };
  };

  it('rejects an already-verified account without issuing a token', async () => {
    const { service, jwtService, usersService } = makeService({
      id: 'u1',
      email: 'admin@store.com',
      isVerified: true,
      role: 'admin',
    });
    await expect(
      service.verifyEmail({ email: 'admin@store.com', code: '000000' } as any),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(jwtService.signAsync).not.toHaveBeenCalled();
    expect(jwtService.sign).not.toHaveBeenCalled();
    expect(usersService.markEmailVerified).not.toHaveBeenCalled();
  });
});
