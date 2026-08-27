import { EntitySubscriberInterface, EventSubscriber, InsertEvent, LoadEvent, RecoverEvent, UpdateEvent } from "typeorm";
import { User } from "./entities/user.entity";
import { CryptUtil } from "common/utils/crypt.util";


@EventSubscriber()
export class UserSubscriber  implements EntitySubscriberInterface<User>  {


    listenTo() {
        return User;
    }

    afterLoad(entity: User, event?: LoadEvent<User> | undefined): Promise<any> | void {
        // console.log("Load  user", entity)
    }

    beforeRecover(event: RecoverEvent<User>): Promise<any> | void {
        console.log("******* beforeRecover")
        
    }
    beforeUpdate(event: UpdateEvent<User>): Promise<any> | void {
    //    this._hashInsertPassword(event) ;
        
    }

    afterUpdate(event: UpdateEvent<User>): Promise<any> | void {
        
        console.log("******* afterUpdate")
        
    }

    afterInsert(event: InsertEvent<User>): Promise<any> | void {
        console.log("******* afterInsert ", event.metadata)
        
    }

    async beforeInsert(event: InsertEvent<User>) {
        console.log("******* event")
      await  this._hashInsertPassword(event) 
    }


     async  _hashInsertPassword(event:InsertEvent<User>){
        const user = event.entity;
        await this._hashPassword(user)
        return ;
    }

   async  _hashPassword(user:User){
        user.salt = await CryptUtil.generateSalt();
        user.password = await CryptUtil.hashPassword(user.password, user.salt)
    }




    
}