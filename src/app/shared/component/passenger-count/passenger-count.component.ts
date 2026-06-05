import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-passenger-count',
  templateUrl: './passenger-count.component.html',
  styleUrls: ['./passenger-count.component.scss']
})
export class PassengerCountComponent implements OnInit {
@Input()totalcheckincount!:number 
@Input()checkincounts!:number
  constructor() { }

  ngOnInit(): void {
  }

}
