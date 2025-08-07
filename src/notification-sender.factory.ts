import {Sender} from './sender.interface'

class EmailSender implements Sender {
    private data
    send(): void {
        console.log('sending email: ', this.data)
    }
    init(data: any) {
        this.data = data
        
    }
}

export class NotificationFactory{

    static get_sender(type) {
        if (type=='email') {
            return new EmailSender()
        }else {
            throw Error('unknown type')
        }
    }
}