import { renderApplication } from '@angular/platform-server';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { serverConfig } from './app/app.config.server';

export default function bootstrap(context: any) {
  return renderApplication(
    // 1) Pasa el context como 3er argumento (cast a any para evitar tipos)
    () => bootstrapApplication(App, serverConfig, context as any),
    // 2) Pasa también las opciones SSR
    {
      document: context.document,
      url: context.url,
    }
  );
}
