import { Injectable } from '@angular/core';
import { ichil, ipassnger, ires } from '../model/pass';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
passngerArr:Array<ipassnger>=[{
        id: 1,
        fullname: 'Stephen',
        checkedIn: true,
        checkInDate: 1490742000000,
        children: null
    }, {
        id: 2,
        fullname: 'Rose',
        checkedIn: false,
        checkInDate: null,
        children: [{ name: 'Ted', age: 12 }, { name: 'Chloe', age: 7 }]
    }, {
        id: 3,
        fullname: 'James',
        checkedIn: true,
        checkInDate: 1491606000000,
        children: null
    }, {
        id: 4,
        fullname: 'Louise',
        checkedIn: true,
        checkInDate: 1488412800000,
        children: [{ name: 'Jessica', age: 1 }]
    }, {
        id: 5,
        fullname: 'Tina',
        checkedIn: false,
        checkInDate: null,
        children: null
    }];

 constructor() { }
  fetchpassenger():Observable<Array<ipassnger>>{
    return of(this.passngerArr)
  }


  updatepassengeitem(passobj:ipassnger):Observable<ires<ipassnger>>{
    let getindex=this.passngerArr.findIndex(p => (p.id===passobj.id))
    this.passngerArr[getindex]=passobj
    return of({
      msg:`Passenger updated ${passobj.fullname} are succefully`,
      data:passobj
    })
  }

  removedpassengertodo(passid:number):Observable<ires<ipassnger>>{
    let getindex=this.passngerArr.findIndex(t => (t.id===passid))
    let remove=this.passngerArr.splice(getindex, 1)
     return of({
      msg:`Passenger Removed are ${remove[0].id}  succefully`,
      data:remove[0]
    })
  }
 
}
