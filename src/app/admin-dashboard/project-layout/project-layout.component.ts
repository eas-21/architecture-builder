import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PortfolioProject, PortfolioService } from '../../Services/Shared/portfolio.service'; // adjust the path

// ---------- helpers ----------

/** Accepts a full YouTube link (watch, youtu.be, shorts, embed) or a bare 11 character id. */
function youtubeId(value: string): string {
  const text = value.trim();
  if (!text) {
    return '';
  }
  const match = text.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  if (match) {
    return match[1];
  }
  return /^[\w-]{11}$/.test(text) ? text : '';
}

function youtubeValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  return value && !youtubeId(value) ? { youtube: true } : null;
}

function titleCase(value: string): string {
  const text = value.trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1).toLowerCase() : '';
}

// ---------- component ----------

@Component({
  selector: 'app-project-layout',
  imports: [
    MatFormFieldModule, ReactiveFormsModule, MatSelectModule, MatButtonModule, MatInputModule,
    CommonModule, MatCardModule, MatIconModule, MatProgressBarModule
  ],
  templateUrl: './project-layout.component.html',
  styleUrl: './project-layout.component.scss'
})
export class ProjectLayoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);
  private portfolio = inject(PortfolioService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  editId: number | null = null;

  imagePreviews: string[] = [];
  private newFiles = new Map<string, File>(); // files picked in this session, keyed by preview (for a future upload)

  projectForm = this.fb.nonNullable.group({
  
   title: ['', Validators.required],
    category: ['', Validators.required],
    subcategory: ['', Validators.required],
    place: [''],
    client: [''],
    area: [''],
    dateofCompletion: [''],
    status: ['Ongoing'],
    gallery:[],
    video: ['', youtubeValidator],
    content: ['']
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return;
    }

    const project = this.portfolio.getById(Number(id));
    if (!project) {
      this.openSnackBar('That project could not be found', 'OK');
      this.router.navigate(['/dashboard/projects']);
      return;
    }

    this.editId = project.id;
    this.projectForm.patchValue(this.toForm(project));
    this.imagePreviews = [...project.gallery]; // images patched here
  }

  onSave() {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      return;
    }

    const data = this.toProject();

    if (this.editId !== null) {
      this.portfolio.update(this.editId, data);
      this.openSnackBar('Project updated successfully', 'OK');
    } else {
      this.portfolio.add(data);
      this.openSnackBar('Project saved successfully', 'OK');
    }

    this.router.navigate(['/dashboard/projects']);
  }

  cancel() {
    this.router.navigate(['/dashboard/projects']);
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, { duration: 3000 });
  }

  // ---------- mapping between the form and the portfolio data ----------

  private toForm(p: PortfolioProject) {
    return {
      title: p.title,
      category: p.category,
      subcategory: p.subcategory,
      place: p.place,
      client: p.client ?? '',
      area: p.area.replace(/[^0-9.]/g, ''), // '1200 sqft' -> '1200'
      dateofCompletion: p.dateofCompletion,
      status: p.status,
      video: p.video ? `https://www.youtube.com/watch?v=${p.video}` : '',
      content: p.content
    };
  }

  private toProject(): Omit<PortfolioProject, 'id'> {
    const v = this.projectForm.getRawValue();
    const area = v.area.trim();

    return {
      title: v.title.trim(),
      category: titleCase(v.category),
      subcategory: v.subcategory.trim(),
      place: v.place.trim(),
      client: v.client.trim(),
      area: area ? `${area} sqft` : '',
      dateofCompletion: v.dateofCompletion.trim(),
      status: titleCase(v.status),
      video: youtubeId(v.video),
      content: v.content.trim(),
      gallery: [...this.imagePreviews]
    };
  }

  // ---------- images ----------

  onDrop(event: DragEvent) {
    event.preventDefault();
    const files = event.dataTransfer?.files;
    if (files) {
      this.addFiles(Array.from(files));
    }
  }

  onFilesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.addFiles(Array.from(input.files));
      input.value = '';
    }
  }

  addFiles(files: File[]) {
    files
      .filter(file => file.type.startsWith('image/'))
      .forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
          const preview = reader.result as string;
          this.imagePreviews.push(preview);
          this.newFiles.set(preview, file);
        };
        reader.readAsDataURL(file);
      });
  }

  removeImage(index: number) {
    const [removed] = this.imagePreviews.splice(index, 1);
    this.newFiles.delete(removed);
  }
}
