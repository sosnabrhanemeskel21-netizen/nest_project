import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('Ride API')
  .setDescription('Backend API Documentation')
  .setVersion('1.0')
  .addBearerAuth()
  .build();
