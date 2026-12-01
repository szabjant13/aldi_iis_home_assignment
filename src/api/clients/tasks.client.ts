import { APIRequestContext } from '@playwright/test';
import { CreateTaskRequest, UpdateTaskRequest } from '../types/tasks.types';

export class TasksClient {
  constructor(private readonly request: APIRequestContext) {}

  async create(payload: CreateTaskRequest) {
    return this.request.post('/tasks', {
      data: payload,
    });
  }

  async getById(id: number) {
    return this.request.get(`/tasks/${id}`);
  }

  async update(id: number, payload: UpdateTaskRequest) {
    return this.request.put(`/tasks/${id}`, {
      data: payload,
    });
  }

  async delete(id: number) {
    return this.request.delete(`/tasks/${id}`);
  }
}