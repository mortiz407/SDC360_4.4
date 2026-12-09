import { Component, OnInit, NgZone } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CrudService } from 'src/app/service/crud.service';

@Component({
  selector: 'app-book-detail',
  templateUrl: './book-detail.component.html',
  styleUrls: ['./book-detail.component.css']
})
export class BookDetailComponent implements OnInit {
  getId: any;
  updateForm: FormGroup;

  constructor(
    public formBuilder: FormBuilder,
    private router: Router,
    private ngZone: NgZone,
    private activatedRoute: ActivatedRoute,
    private crudService: CrudService
  ) {
    this.getId = this.activatedRoute.snapshot.paramMap.get('id');

    this.updateForm = this.formBuilder.group({
      isbn: [''],
      title: [''],
      author: [''],
      description: [''],
      published_year: [''],
      publisher: ['']
    });

    this.crudService.GetBook(this.getId).subscribe(res => {
      this.updateForm.setValue({
        isbn: res['isbn'],
        title: res['title'],
        author: res['author'],
        description: res['description'],
        published_year: res['published_year'],
        publisher: res['publisher']
      });
    });
  }

  ngOnInit(): void { }

  onUpdate(): any {
    this.crudService.UpdateBook(this.getId, this.updateForm.value)
      .subscribe({
        next: () => {
          console.log('Book updated successfully!');
          this.ngZone.run(() => this.router.navigateByUrl('/books-list'));
        },
        error: (err) => console.log(err)
      });
  }
}
