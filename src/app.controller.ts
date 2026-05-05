import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { FileTypeValidator, ParseFilePipe } from '@nestjs/common';

@Controller('upload')
export class AppController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
      }),
    }),
  )
  async upload(@UploadedFile() file: Express.Multer.File) {
    const validator = new FileTypeValidator({
      fileType: /^image\/(png|jpeg)$/,
    });

    const isValid = await validator.isValid(file);

    if (!isValid) {
      throw new BadRequestException(
        validator.buildErrorMessage(file),
      );
    }

    return { success: true };
  }
}