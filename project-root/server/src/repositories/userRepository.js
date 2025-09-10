const User = require('../models/User');

class UserRepository {
  async getAll(filter = {}, { skip = 0, limit = 50, sort = {createdAt: -1} } = {}) {
    return User.find(filter).skip(skip).limit(limit).sort(sort).lean();
  }

  async getById(id) {
    return User.findById(id).lean();
  }

  async getByEmail(email) {
    return User.findOne({ email }).lean();
  }

  async create(data) {
    const u = new User(data);
    return u.save();
  }

  async update(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async delete(id) {
    return User.findByIdAndDelete(id);
  }
}

module.exports = new UserRepository();
