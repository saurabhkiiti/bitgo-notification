import { IsIn, IsNotEmpty } from "class-validator";

class NotificationDto {
    @IsNotEmpty()
    @IsIn(['email','sms'])
    type:string
}