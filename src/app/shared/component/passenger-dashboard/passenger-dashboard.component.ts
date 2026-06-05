import { Component, OnInit } from '@angular/core';
import { ipassnger } from '../../model/pass';
import { PassengerService } from '../../services/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
passengerinfo:Array<ipassnger>=[]
checkin!:number
  constructor(private _passerger :PassengerService) { }

  ngOnInit(): void {
    this._passerger.fetchpassenger()
    .subscribe({
      next:data=> {
        this.passengerinfo=data
      }
    })
  }


  get getcheckincountvalue():number{
   return this.checkin=this.passengerinfo.filter(obj => (obj.checkedIn)).length
  }

  trackbyfun(index:number, pass:ipassnger){
    return pass.id
  }

}
