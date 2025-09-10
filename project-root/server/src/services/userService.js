const userRepo = require('../repositories/userRepository');
const ApiError = require('../utils/ApiError');

class UserService {
  async list({ page = 1, limit = 20 } = {}) {
    const skip = (page - 1) * limit;
    return userRepo.getAll({}, { skip, limit });
  }

  async getById(id) {
    const user = await userRepo.getById(id);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  async create(data) {
    if (!data.name || !data.email) throw new ApiError(400, 'Name and email required');

    const existing = await userRepo.getByEmail(data.email);
    if (existing) throw new ApiError(409, 'Email already exists');

    return userRepo.create(data);
  }

  async update(id, data) {
    const user = await userRepo.getById(id);
    if (!user) throw new ApiError(404, 'User not found');
    if (data.email && data.email !== user.email) {
      const ex = await userRepo.getByEmail(data.email);
      if (ex) throw new ApiError(409, 'Email already exists');
    }
    return userRepo.update(id, data);
  }

  async remove(id) {
    const user = await userRepo.getById(id);
    if (!user) throw new ApiError(404, 'User not found');
    await userRepo.delete(id);
    return;
  }
}

module.exports = new UserService();
