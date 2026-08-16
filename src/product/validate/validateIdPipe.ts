import { ArgumentMetadata, HttpException, HttpStatus, PipeTransform } from "@nestjs/common";

export class ValidateIdNumberPipe implements PipeTransform{

    transform( value : string , metadata: ArgumentMetadata){

        const parseToInt = parseInt(value)

        // if(parseToInt == 'NaN'){

        // }
        if(isNaN(parseToInt))

            throw new HttpException('invalid id ', HttpStatus.BAD_REQUEST)


        return value;
    }
}