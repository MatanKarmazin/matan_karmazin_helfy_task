const priorities = ['low', 'medium', 'high'];

export function validateTask(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'A JSON object is required' });
  }
  const { title, description = '', priority, completed } = body;
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }
  if (typeof description !== 'string') {
    return res.status(400).json({ error: 'Description must be a string' });
  }
  if (!priorities.includes(priority)) {
    return res.status(400).json({ error: 'Priority must be low, medium or high' });
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Completed must be a boolean' });
  }
  req.taskInput = { title: title.trim(), description: description.trim(), priority, completed };
  next();
}
