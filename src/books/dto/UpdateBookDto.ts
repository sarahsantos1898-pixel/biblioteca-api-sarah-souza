import { PartialType } from '@nestjs/mapped-types';
import { CreateBookDto } from './CreateBooksDto';

export class UpdateBookDto extends PartialType(CreateBookDto) {}
