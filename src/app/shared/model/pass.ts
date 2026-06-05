

export interface ipassnger{
      id: number;
    fullname: string;
    checkedIn: boolean;
    checkInDate: number|null;
    children: null | ichil[];
}


export interface ichil{
    name:string;
    age:number
}


export interface ires <T>{
    msg:string;
    data:T
}