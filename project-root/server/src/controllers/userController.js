const userService = require('../services/userService');

class UserController {
  async getAll(req, res, next) {
    try {
      const { page = 1, limit = 20 } = req.query;
      const users = await userService.list({ page: Number(page), limit: Number(limit) });
      res.json(users);
    } catch (err) { next(err); }
  }

  async getById(req, res, next) {
    try {
      const user = await userService.getById(req.params.id);
      res.json(user);
    } catch (err) { next(err); }
  }

  async create(req, res, next) {
    try {
      const u = await userService.create(req.body);
      res.status(201).json(u);
    } catch (err) { next(err); }
  }

  async update(req, res, next) {
    try {
      const u = await userService.update(req.params.id, req.body);
      res.json(u);
    } catch (err) { next(err); }
  }

  async remove(req, res, next) {
    try {
      await userService.remove(req.params.id);
      res.status(204).send();
    } catch (err) { next(err); }
  }
}

module.exports = new UserController();
