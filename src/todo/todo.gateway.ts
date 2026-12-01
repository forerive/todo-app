import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';

@WebSocketGateway({
  cors: {
    origin: 'http://127.0.0.1:5500',
  },
})
export class TodoGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private readonly jwtService: JwtService) {}
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log('接続しました:', client.id);

    const token = client.handshake.auth.token;

    try {
      // フロントから送られてきたtoken(JWT)を検証してpayloadに格納する。
      const payload = this.jwtService.verify(token);

      console.log('JWT認証成功');
      console.log('ユーザーID:', payload.userId);
      // JWTから取得したuserIdのroomを作成し、参加させる。例)user:1
      const room = `user:${payload.userId}`;

      client.join(room);

      console.log('所属Room:', client.rooms);
    } catch {
      console.log('JWT認証失敗');

      console.log('切断前:', client.connected);

      client.disconnect();

      console.log('切断後:', client.connected);
    }
  }

  handleDisconnect(client: Socket) {
    console.log('切断しました:', client.id);
  }

  // roomに参加しているクライアントにtodoChangedを送信
  notifyTodoChanged(userId: number) {
    const room = `user:${userId}`;

    this.server.to(room).emit('todoChanged');

    console.log('通知先Room:', room);
  }
}
