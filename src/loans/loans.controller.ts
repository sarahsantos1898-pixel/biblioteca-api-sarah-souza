import {
  Controller,
  Post,
  Param,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { LoansService } from './loans.service'; // ← Correção no caminho (minúsculo)
import { CreateLoanDto } from './dto/create-loan.dto'; // ← Correção no caminho (minúsculo)
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('loans')
export class LoansController {
  constructor(private loansService: LoansService) {}

  @Post('borrow')
  borrow(@Body() dto: CreateLoanDto, @Req() req) {
    return this.loansService.borrowBook(dto.bookId, req.user.userId);
  }

  @Post('return/:id')
  return(@Param('id') id: string) {
    return this.loansService.returnBook(+id);
  }
}