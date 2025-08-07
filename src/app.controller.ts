import { BadRequestException, Body, Controller, Get, Param, Post, Query,HttpException,HttpStatus, Delete } from '@nestjs/common';
import { AppService } from './app.service';


@Controller()
export class AppController {
  constructor(private readonly appService: AppService,) {
  }

  @Post('/notifications')
  async sendNotifications(@Body() body:any) {
    const {type} = body
    if (type!='email'){
      throw new BadRequestException('Only Email is supported')
    }
    return this.appService.sendNotifications(body)
  }

  @Get('/notifications')
  async getAllNotifications(@Query() query:any) {
    return this.appService.getAllNotification(query)
  }

  @Get('/notifications/:id')
  async getNotification(@Param('id') id:any) {
    return this.appService.getNotificationById(id)
  }

  @Delete('/notifications/:id')
  async deleteNotification(@Param('id') id:any) {
    return this.appService.deleteNotification(id)
  }
}

