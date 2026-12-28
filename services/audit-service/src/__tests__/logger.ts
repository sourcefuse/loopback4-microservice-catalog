import {ILogger} from '@sourceloop/core';

export class Logger implements ILogger {
  log(info: Parameters<ILogger['log']>[0]): void {
    // Implement the log method
    // ...
  }

  info(msg: string, key?: string): void {
    // Implement the info method
    // ...
  }

  warn(msg: string, key?: string): void {
    // Implement the warn method
    // ...
  }

  error(msg: string, key?: string): void {
    // Implement the error method
    // ...
  }

  debug(msg: string, key?: string): void {
    // Implement the debug method
    // ...
  }
}
