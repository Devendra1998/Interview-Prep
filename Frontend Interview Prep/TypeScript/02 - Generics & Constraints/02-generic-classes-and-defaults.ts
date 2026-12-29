/**
 * Topic: Strongly-Typed Generic Event Bus + Default Generic Parameter
 * Run: node 02-generic-classes-and-defaults.ts
 */
type EventMap = Record<string, unknown>;

class TypedEmitter<Events extends EventMap> {
  private listeners: Map<keyof Events, Set<(payload: never) => void>>;

  constructor() {
    this.listeners = new Map();
  }

  on<K extends keyof Events>(event: K, fn: (payload: Events[K]) => void): () => void {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    const set = this.listeners.get(event)!;
    set.add(fn as (payload: never) => void);
    return () => set.delete(fn as (payload: never) => void);
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const fn of set) (fn as (p: Events[K]) => void)(payload);
  }
}

interface AppEvents extends EventMap {
  login: { userId: string };
  logout: undefined;
}

const bus = new TypedEmitter<AppEvents>();
bus.on("login", (p) => console.log("Logged in userId:", p.userId));
bus.emit("login", { userId: "u42" });
