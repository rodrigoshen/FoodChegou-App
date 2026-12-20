import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type Status = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  readonly status = signal<Status>('idle');

  // Troque pelos seus dados reais
  readonly email = 'rodrigocarvalhoshen@gmail';
  readonly linkedin = 'https://www.linkedin.com/in/rodrigo-carvalho-designer';
  readonly whatsapp = 'https://wa.me/5585997376799';

  readonly tiposProjeto = [
    'Design de interface (UX/UI)',
    'Desenvolvimento front-end',
    'Design e desenvolvimento',
    'Outro assunto',
  ];

  readonly form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    tipo: [this.tiposProjeto[0], Validators.required],
    mensagem: ['', [Validators.required, Validators.minLength(10)]],
  });

  /** Mostra o erro só depois que o campo foi tocado ou o envio foi tentado. */
  invalido(campo: 'nome' | 'email' | 'tipo' | 'mensagem'): boolean {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  /** Classes do campo, com variação para estado de erro. */
  classeCampo(campo: 'nome' | 'email' | 'tipo' | 'mensagem'): string {
    const base =
      'w-full rounded-lg border bg-white px-4 py-3 text-[#14213D] placeholder:text-[#14213D]/40 ' +
      'outline-none transition-colors focus-visible:ring-2 focus-visible:ring-offset-1';
    return this.invalido(campo)
      ? `${base} border-[#B3261E] focus-visible:ring-[#B3261E]`
      : `${base} border-[#14213D]/20 hover:border-[#14213D]/40 focus-visible:border-[#2F4BFF] focus-visible:ring-[#2F4BFF]`;
  }

  async enviar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');

    try {
      // Troque este bloco pela sua integração real
      // (API própria, Formspree, EmailJS, Resend etc.)
      // await firstValueFrom(this.http.post('/api/contato', this.form.getRawValue()));
      await new Promise((resolve) => setTimeout(resolve, 900));

      this.status.set('success');
      this.form.reset({ tipo: this.tiposProjeto[0] });
    } catch {
      this.status.set('error');
    }
  }

  novaMensagem(): void {
    this.status.set('idle');
  }
}
