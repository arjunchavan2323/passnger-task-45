import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ipassnger } from '../../model/pass';
import { SnackbarService } from '../../services/snackbar.service';
import { PassengerService } from '../../services/passenger.service';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
@Input()passobj!:ipassnger
isineditmode:boolean=false
@ViewChild('fullname') fullname!:ElementRef
  constructor(private _snackbar :SnackbarService,
    private _passenger :PassengerService
  ) { }

  ngOnInit(): void {
  }

  onupdate(){
this.passobj.fullname=this.fullname.nativeElement.value
   this._passenger.updatepassengeitem(this.passobj)
      .subscribe({
        next:res=> {
          this._snackbar.opensnackbar(res.msg)
          this.isineditmode=false
        }
      })
  }


  ondelete(id:number){
    this._passenger.removedpassengertodo(id)
    .subscribe({
      next:res=> {
       this._snackbar.opensnackbar(res.msg)
      }
    })
  }

}
