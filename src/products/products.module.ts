import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { UserAgent } from 'middlewares/userAgent.middleware';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(UserAgent)
      // .forRoutes(ProductsController)
      // .forRoutes({path:"products",method:RequestMethod.POST})
      .exclude({path:"products",method:RequestMethod.POST})
      .forRoutes({path:"products",method:RequestMethod.ALL})
  }

}
