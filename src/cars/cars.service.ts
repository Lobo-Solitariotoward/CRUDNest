import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, CreateCar } from '../core/models/car.entity';

@Injectable()
export class CarsService {

  private cars: Car[] = [
    {
      id: 1,
      name: "Mazda",
      model: 2025,
      description: "Mazda GE"
    },
    {
      id: 2,
      name: "Tesla",
      model: 2025,
      description: "Model X"
    },
    {
      id: 3,
      name: "Toyota",
      model: 2025,
      description: "Camry"
    }
  ];

  getAllCars(): Car[] {
    return this.cars;
  }

  getCarById(id: number): Car {
    const car = this.cars.find(c => c.id === id);

    if (!car) {
      throw new NotFoundException(`Car with id: ${id} doesn't exist`);
    }

    return car;
  }

  createCar(car : CreateCar) : Car {
    const ids = this.cars.map(c => c.id)
    const nextId = Math.max(...ids) + 1;
    const newCar : Car = {
        id : nextId,
        name : car.name,
        model : car.model,
        description : car.description
    };
    this.cars.push(newCar)
    return newCar;
  }

  updateCar(id: number, updated: CreateCar): Car {
  const car = this.getCarById(id); 
  Object.assign(car, updated);
  return car;
}

deleteCar(id: number): { message: string } {
  const car = this.getCarById(id);
  this.cars = this.cars.filter(c => c.id !== car.id);
  return { message: `Car with id: ${id} deleted successfully` };
}
}