import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class UppercasepipePipe implements PipeTransform {
  transform(value: string) {
    return value.toUpperCase();
  }
}
