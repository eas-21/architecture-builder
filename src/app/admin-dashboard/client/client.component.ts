import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  projects: number;
}

@Component({
  selector: 'app-client',
  imports: [CommonModule, MatTableModule, MatPaginatorModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './client.component.html',
  styleUrl: './client.component.scss'
})
export class ClientComponent {
  displayedColumns = ['name', 'phone', 'location', 'projects', 'actions'];
  dataSource = new MatTableDataSource<Client>([
    // replace with your service data
    { id: 1, name: 'Raghul', email: 'raghul@mail.com', phone: '98765 43210', location: 'Chennai', projects: 2 },
    { id: 2, name: 'Mullai', email: 'mullai@mail.com', phone: '98765 11111', location: 'Namakkal', projects: 1 }
  ]);

  @ViewChild(MatPaginator) set paginator(p: MatPaginator) {
    this.dataSource.paginator = p;
  }

  applyFilter(event: Event) {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  addClient() { /* navigate to the add form or open a dialog */ }
  editClient(row: Client) { }
  deleteClient(row: Client) { }
}

