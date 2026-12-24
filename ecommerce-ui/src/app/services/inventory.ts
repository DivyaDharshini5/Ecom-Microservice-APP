import {Injectable,inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

export interface Inventory{
productId:number;
productName:string;
qty:number;
available: boolean;}
//Defines the expected structure of a typescript object
//this structure describes the json response from the backned.similar to @Entity class which describes the database table.

@Injectable({
providedIn:'root'})//registers it at the Application level

//tells angular that the InventoryService can be injected to other classes.

export class InventoryService{

private http = inject(HttpClient);//Helps Angular Depe Injection sysm to provide httpclient instance(object) similar to constructor injection

private apiUrl='http://localhost:8081';

addProduct(product :{productName:string;qty:number;}):
Observable<Inventory>{
return this.http.post<Inventory>(`${this.apiUrl}/add`,product);
}
//Angular prepares a Post method tp post product details --> spring boot receives the product and saves in the H2 table.

getProduct(productId:number):Observable<Inventory>{
return this.http.get<Inventory>(
`${this.apiUrl}/getbyid/${productId}`);
}
//Angular calls getbyid method from backend to display product details respective to the product id

}
