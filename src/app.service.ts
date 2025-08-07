import { Injectable } from '@nestjs/common';
import {v4 as uuidv4} from 'uuid'
import {NotificationFactory} from './notification-sender.factory'



@Injectable()
export class AppService {
    private db = {}

    async sendNotifications(body:any){
        const {type} = body
        const id = uuidv4()
        body['id'] = id
        body['status'] = 'pending'
        this.db[id] = body
        setTimeout(async () => {
            const sender = NotificationFactory.get_sender(type)
            sender.init(body)
            sender.send()
            this.db[id]['status'] = 'sent'
        },5000)
        return this.db[id]
    }

    async getAllNotification(query:any) {
        const {status} = query
        const result = []
        for (const notificatio of Object.values(this.db)){
            if (status && notificatio['status'] == status) {
                result.push(notificatio)
            }else if (status == null) {
                result.push(notificatio)
            }
        }
        return result
    }

    async getNotificationById(id){
        return this.db[id]
    }

    async deleteNotification(id){
        delete this.db[id]
    }

}
