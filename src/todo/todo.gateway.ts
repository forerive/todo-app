import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: 'http://127.0.0.1:5500',
  },
})
export class TodoGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;
    
  handleConnection(client: Socket) {
    console.log('接続しました:', client.id);

    const room = client.handshake.auth.room;

    if (room !== 'user1' && room !== 'user2') {
        client.disconnect();
        return;
    }

    // クライアントをroomに参加させる
    client.join(room);
    
    console.log('所属Room:', client.rooms);
  }

  handleDisconnect(client: Socket) {
    console.log('切断しました:', client.id);
  }

// user1 roomに参加しているクライアントにtodoChangedを送信
  notifyTodoChanged() {
    this.server.to('user1').emit('todoChanged');
  }
}
