import {Injectable, NotFoundException} from '@nestjs/common';
import {Todo} from "./entities/todo.entity/todo.entity";
import {CreateTodoDto} from "./dtos/create-todo.dto/create-todo.dto";
import {UpdateTodoDto} from "./dtos/update-todo.dto/update-todo.dto";

@Injectable()
export class TodoService {
  private todoList: Todo[] = [];
  private idCounter = 1;

  public create(todo: CreateTodoDto): Todo {
    const newTodo: Todo = {
      id: this.idCounter++,
      title: todo.title,
      description: todo.description,
      done: false,
    };

    this.todoList.push(newTodo);

    return newTodo;
  }

  public findAll(): Todo[] {
    return this.todoList;
  }

  public findOne(id: number): Todo {
    const todo = this.todoList.find((item) => item.id === id);

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return todo;
  }

  public update(todoUpdate: UpdateTodoDto): Todo {
    if (!todoUpdate.id) {
      throw new NotFoundException(`Todo id param was not provided`);
    }

    const todo = this.findOne(todoUpdate.id);

    todo.title = todoUpdate?.title ?? todo.title;
    todo.description = todoUpdate?.description ?? todo.description;
    todo.done = todoUpdate?.done ?? todo.done;

    return todo;
  }

  public delete(id: number): void {
    this.todoList = this.todoList.filter(item => item.id !== id);
  }
}
