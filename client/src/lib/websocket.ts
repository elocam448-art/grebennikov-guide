/**
 * WebSocket Manager for Hoverboard Control System
 * Handles real-time telemetry communication with STM32H7 controller
 * 
 * Protocol:
 * - Connection: ws://localhost:8080 (development) or wss://api.hoverboard.local (production)
 * - Message format: JSON with timestamp and telemetry data
 * - Reconnection: Automatic with exponential backoff (1s, 2s, 4s, 8s, max 30s)
 */

type EventHandler = (data: any) => void;
type EventType = 'telemetry' | 'status' | 'error' | 'connected' | 'disconnected';

export class WebSocketManager {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private listeners: Map<EventType, EventHandler[]> = new Map();
  private messageQueue: any[] = [];
  private isConnected = false;

  constructor(url: string) {
    this.url = url;
  }

  /**
   * Connect to WebSocket server
   */
  public connect(): void {
    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => {
        console.log('[WebSocket] Connected to', this.url);
        this.isConnected = true;
        this.reconnectAttempts = 0;
        this.reconnectDelay = 1000;

        // Flush message queue
        while (this.messageQueue.length > 0) {
          const message = this.messageQueue.shift();
          this.ws?.send(JSON.stringify(message));
        }

        this.emit('connected', { timestamp: Date.now() });
      };

      this.ws.onmessage = (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data);

          // Route message based on type
          if (data.type === 'telemetry') {
            this.emit('telemetry', data.payload);
          } else if (data.type === 'status') {
            this.emit('status', data.payload);
          } else if (data.type === 'error') {
            this.emit('error', data.payload);
          }
        } catch (error) {
          console.error('[WebSocket] Failed to parse message:', error);
        }
      };

      this.ws.onerror = (error: Event) => {
        console.error('[WebSocket] Error:', error);
        this.emit('error', { message: 'WebSocket error', timestamp: Date.now() });
      };

      this.ws.onclose = () => {
        console.log('[WebSocket] Disconnected');
        this.isConnected = false;
        this.emit('disconnected', { timestamp: Date.now() });

        // Attempt reconnection
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
          this.reconnectAttempts++;
          const delay = Math.min(this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1), 30000);
          console.log(`[WebSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts})`);
          setTimeout(() => this.connect(), delay);
        }
      };
    } catch (error) {
      console.error('[WebSocket] Connection failed:', error);
      this.emit('error', { message: 'Connection failed', timestamp: Date.now() });
    }
  }

  /**
   * Disconnect from WebSocket server
   */
  public disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
      this.isConnected = false;
    }
  }

  /**
   * Send message to server
   */
  public send(type: string, payload: any): void {
    const message = {
      type,
      payload,
      timestamp: Date.now(),
    };

    if (this.isConnected && this.ws) {
      this.ws.send(JSON.stringify(message));
    } else {
      // Queue message if not connected
      this.messageQueue.push(message);
      console.warn('[WebSocket] Message queued (not connected):', type);
    }
  }

  /**
   * Register event listener
   */
  public on(event: EventType, handler: EventHandler): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(handler);
  }

  /**
   * Unregister event listener
   */
  public off(event: EventType, handler: EventHandler): void {
    const handlers = this.listeners.get(event);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  /**
   * Emit event to all listeners
   */
  private emit(event: EventType, data: any): void {
    const handlers = this.listeners.get(event);
    if (handlers) {
      handlers.forEach(handler => {
        try {
          handler(data);
        } catch (error) {
          console.error(`[WebSocket] Error in ${event} handler:`, error);
        }
      });
    }
  }

  /**
   * Get connection status
   */
  public getStatus(): {
    connected: boolean;
    url: string;
    reconnectAttempts: number;
  } {
    return {
      connected: this.isConnected,
      url: this.url,
      reconnectAttempts: this.reconnectAttempts,
    };
  }

  /**
   * Send control command to hoverboard
   */
  public sendControlCommand(command: {
    type: 'start' | 'stop' | 'estop' | 'pwm_adjust' | 'frequency_sync';
    data: any;
  }): void {
    this.send('control', command);
  }

  /**
   * Request telemetry update
   */
  public requestTelemetry(): void {
    this.send('request', { type: 'telemetry' });
  }

  /**
   * Request system status
   */
  public requestStatus(): void {
    this.send('request', { type: 'status' });
  }
}

/**
 * Mock WebSocket for development (when real hardware not available)
 */
export class MockWebSocketManager extends WebSocketManager {
  private simulationInterval: NodeJS.Timeout | null = null;

  public connect(): void {
    console.log('[MockWebSocket] Connected (simulated)');

    // Simulate telemetry updates
    this.simulationInterval = setInterval(() => {
      const telemetry = {
        timestamp: Date.now(),
        batteryVoltage: 48 + (Math.random() - 0.5) * 2,
        batteryCurrent: Math.random() * 100,
        batteryTemp: 25 + Math.random() * 15,
        batterySOC: Math.max(0, 100 - Math.random() * 5),
        inverterTemps: Array(10).fill(0).map(() => 35 + Math.random() * 20),
        inverterCurrents: Array(10).fill(0).map(() => Math.random() * 50),
        thrust: Math.random() * 100,
        roll: Math.sin(Date.now() / 5000) * 15,
        pitch: Math.cos(Date.now() / 5000) * 15,
        yaw: (Date.now() / 100) % 360,
        ozoneLevelPPM: 0.5 + Math.random() * 2,
        systemStatus: 'running' as const,
      };

      this['emit']('telemetry', telemetry);
    }, 1000);

    this['emit']('connected', { timestamp: Date.now() });
  }

  public disconnect(): void {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
    this['emit']('disconnected', { timestamp: Date.now() });
  }
}
