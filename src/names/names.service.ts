import { Injectable } from '@nestjs/common';

@Injectable()
export class NamesService {
  private _names: string[];

  constructor() {
    this._names = [];
  }

  createName(name: string) {
    const nameFound = this._names.find(
      (n) => n.toLocaleLowerCase().trim() == name.toLocaleLowerCase().trim(),
    );

    if (!nameFound) {
      this._names.push(name);
      console.log('Nombres: ', this._names);
      return true;
    } else {
      return false;
    }
  }

  getNames(start?: string) {
    if (!start) {
      return this._names;
    } else {
      return this._names.filter((n) =>
        n.toLowerCase().trim().startsWith(start.toLowerCase().trim()),
      );
    }
  }

  findAll() {
    return this._names;
  }

  findOne(id: number) {
    return this._names[id];
  }

  updateName(name: string, newName: string) {
    const indexNameFound = this._names.findIndex(
      (n) => n.toLocaleLowerCase().trim() == name.toLocaleLowerCase().trim(),
    );
    const indexNewNameFound = this._names.findIndex(
      (n) => n.toLocaleLowerCase().trim() == newName.toLocaleLowerCase().trim(),
    );

    if (indexNameFound != -1 && indexNewNameFound == -1) {
      this._names[indexNameFound] = newName;
      return true;
    } else {
      return false;
    }
  }
  
  clearNames(){
    this._names = [];
    return true;
  }
  remove(name: string) {
    const deleteBefore = this._names.length;
    this._names = this._names.filter(n => n.toLocaleLowerCase().trim() != name.toLocaleLowerCase().trim())
    const deleteAfter = this._names.length;
    return deleteBefore != deleteAfter
  }

}
