import { Module } from '@nestjs/common';
import { ConfigModule, type ConfigModuleOptions } from '@nestjs/config';
import { validate } from './env.validation.js';

const configOptions: ConfigModuleOptions = {
  cache: true,
  isGlobal: true,
  validate,
  expandVariables: true
};

@Module({
  imports: [ConfigModule.forRoot(configOptions)],
  exports: [ConfigModule],
})
export class AppConfigModule {}