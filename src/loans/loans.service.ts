import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LoansService {
  constructor(private prisma: PrismaService) {}

  async borrowBook(bookId: number, userId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book || !book.available) {
      throw new BadRequestException('Livro indisponível');
    }

    return this.prisma.$transaction([
      this.prisma.book.update({
        where: { id: bookId },
        data: { available: false },
      }),
      this.prisma.loan.create({
        data: {
          bookId,
          borrowerId: userId,
        },
      }),
    ]);
  }

  async returnBook(loanId: number) {
    const loan = await this.prisma.loan.findUnique({ where: { id: loanId } });
    if (!loan || loan.returnedAt) {
      throw new BadRequestException('Empréstimo inválido');
    }

    return this.prisma.$transaction([
      this.prisma.book.update({
        where: { id: loan.bookId },
        data: { available: true },
      }),
      this.prisma.loan.update({
        where: { id: loanId },
        data: { returnedAt: new Date() },
      }),
    ]);
  }
}
