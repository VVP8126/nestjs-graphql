import { Injectable } from '@nestjs/common';

// 6:45:25
@Injectable()
export class UserService {
  private users = [
    { id: '4', email: 'user4@mail.com', name: 'User 4' },
    { id: '5', email: 'user5@mail.com', name: 'User 5' },
    { id: '6', email: 'user6@mail.com', name: 'User 6' },
  ];

  findAll() {
    return this.users;
  }
}
