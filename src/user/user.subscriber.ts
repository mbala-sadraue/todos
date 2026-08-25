import { EntitySubscriberInterface, EventSubscriber, LoadEvent, RecoverEvent } from "typeorm";
import { User } from "./entities/user.entity";


@EventSubscriber()
export class UserSubscriber  implements EntitySubscriberInterface<User>  {


    listenTo() {
        return User;
    }

    afterLoad(entity: User, event?: LoadEvent<User> | undefined): Promise<any> | void {
        console.log("Load  user")
    }

    beforeRecover(event: RecoverEvent<User>): Promise<any> | void {
        console.log("******* beforeRecover")
        
    }





    
}