/**
 * Topic: Idempotent Offline Chat Outbox Queue & Deduplication Model
 * Run: node 02-realtime-chat-and-collaborative-editor.ts
 */
interface ChatMessage {
  clientMsgId: string;
  text: string;
  status: "queued" | "sent";
}

class ChatClientSync {
  private seenIds = new Set<string>();
  messages: ChatMessage[] = [];
  outbox: ChatMessage[] = [];
  online = false;

  send(clientMsgId: string, text: string) {
    const msg: ChatMessage = { clientMsgId, text, status: "queued" };
    this.seenIds.add(clientMsgId);
    this.messages.push(msg);
    this.outbox.push(msg);
    if (this.online) this.flushOutbox();
  }

  flushOutbox() {
    if (!this.online) return;
    while (this.outbox.length > 0) {
      const msg = this.outbox.shift()!;
      msg.status = "sent"; // idempotent server ack via clientMsgId
    }
  }

  onServerEcho(clientMsgId: string, text: string) {
    if (this.seenIds.has(clientMsgId)) return; // prevents duplicate optimistic + server echo!
    this.seenIds.add(clientMsgId);
    this.messages.push({ clientMsgId, text, status: "sent" });
  }
}

const chat = new ChatClientSync();
chat.send("uuid-1", "Hello offline");
chat.online = true;
chat.flushOutbox();
chat.onServerEcho("uuid-1", "Hello offline"); // deduplicated!
console.log("Chat messages:", chat.messages);
