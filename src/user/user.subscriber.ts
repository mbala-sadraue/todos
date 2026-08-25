import { EntitySubscriberInterface, EventSubscriber, InsertEvent, LoadEvent, RecoverEvent, UpdateEvent } from "typeorm";
import { User } from "./entities/user.entity";


@EventSubscriber()
export class UserSubscriber  implements EntitySubscriberInterface<User>  {


    listenTo() {
        return User;
    }

    afterLoad(entity: User, event?: LoadEvent<User> | undefined): Promise<any> | void {
        console.log("Load  user", entity)
    }

    beforeRecover(event: RecoverEvent<User>): Promise<any> | void {
        console.log("******* beforeRecover")
        
    }

    afterUpdate(event: UpdateEvent<User>): Promise<any> | void {
        
        console.log("******* afterUpdate")
        
    }

    afterInsert(event: InsertEvent<User>): Promise<any> | void {
        console.log("******* afterInsert ", event.metadata)
        
    }

    beforeInsert(event: InsertEvent<User>): Promise<any> | void {
        console.log("******* beforeInsert ", event.metadata) 
        
    }




    
}