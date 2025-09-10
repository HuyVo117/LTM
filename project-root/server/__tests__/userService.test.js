jest.mock('../src/repositories/userRepository');
const userRepo = require('../src/repositories/userRepository');
const userService = require('../src/services/userService');
const ApiError = require('../src/utils/ApiError');

test('create - email conflict', async () => {
  userRepo.getByEmail.mockResolvedValue({ _id: '1', email: 'a@b.com' });
  await expect(userService.create({name:'A', email:'a@b.com'})).rejects.toThrow(/exists/);
});
