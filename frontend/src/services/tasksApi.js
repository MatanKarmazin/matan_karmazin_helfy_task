const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/tasks';

async function request(path = '', { method = 'GET', body, signal } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    signal,
    ...(body !== undefined && {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return response.status === 204 ? undefined : response.json();
}

export const tasksApi = {
  list: signal => request('', { signal }),
  create: task => request('', { method: 'POST', body: task }),
  update: (id, task) => request(`/${id}`, { method: 'PUT', body: task }),
  remove: id => request(`/${id}`, { method: 'DELETE' }),
  toggle: id => request(`/${id}/toggle`, { method: 'PATCH' })
};
