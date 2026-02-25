import { Controller, Get, Param, ParseIntPipe, Post, Body, Put, Delete } from '@nestjs/common';
import { CarsService } from './cars.service';
import type { Car, CreateCar } from '../core/models/car.entity';

@Controller('cars')
export class CarsController {

  constructor(private readonly carsService: CarsService) {}

  @Get()
  findAllCars(): Car[] {
    return this.carsService.getAllCars();
  }

  @Get(':id')
  getCarById(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.getCarById(id);
  }

  @Post()
  createCar(@Body() body: CreateCar) {
    return this.carsService.createCar(body);
  }

  @Put(':id')
  updateCar(@Param('id', ParseIntPipe) id: number, @Body() body: CreateCar) {
    return this.carsService.updateCar(id, body);
  }

  @Delete(':id') 
  deleteCar(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.deleteCar(id);
  }
}