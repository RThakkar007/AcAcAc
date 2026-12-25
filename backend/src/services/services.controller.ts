import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServicesService } from './services.service';

@ApiTags('services')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @ApiOperation({ summary: 'List services' })
  async list() {
    return this.servicesService.listServices();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get service by id' })
  async get(@Param('id') id: string) {
    return this.servicesService.getService(id);
  }
}
