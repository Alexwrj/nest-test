import {Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post} from '@nestjs/common';
import {TodoService} from "./todo.service";
import {CreateTodoDto} from "./dtos/create-todo.dto/create-todo.dto";
import { Todo } from './entities/todo.entity/todo.entity';
import {UpdateTodoDto} from "./dtos/update-todo.dto/update-todo.dto";
import {ValidateTodoPipe} from "./pipes/validate-todo/validate-todo.pipe";

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@Body(ValidateTodoPipe) createTodoDto: CreateTodoDto): Todo {
    return this.todoService.create(createTodoDto);
  }

  @Patch()
  update(@Body(ValidateTodoPipe) updateTodoDto: UpdateTodoDto): Todo {
    return this.todoService.update(updateTodoDto);
  }

  @Get()
  findAll(): Todo[] {
    return this.todoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Todo {
    return this.todoService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number): void {
    this.todoService.delete(id);
  }
}
