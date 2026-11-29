import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MesaService } from '../../../core/mesas/mesa.service';
import { Mesa } from '../../../core/mesas/mesa.models';
import { AuthService } from '../../../core/auth/auth.service';
import { PedidoService } from '../../../core/pedidos/pedido.service';
import { ButtonAtom } from '../../../ui/mesero/atoms/button/button';
import { InputAtom } from '../../../ui/mesero/atoms/input/input';

type Vista = 'lista' | 'personas';

@Component({
  selector: 'app-mesas-page',
  standalone: true,
  imports: [FormsModule, ButtonAtom, InputAtom],
  templateUrl: './mesas-page.html',
})
export class MesasPage {
  private readonly mesaService = inject(MesaService);
  private readonly authService = inject(AuthService);
  private readonly pedidoService = inject(PedidoService);
  private readonly router = inject(Router);

  readonly usuario = this.authService.usuario;
  readonly mesas = signal<Mesa[]>([]);
  readonly cargando = signal(true);
  readonly procesando = signal(false);
  readonly errorMensaje = signal<string | null>(null);

  readonly vista = signal<Vista>('lista');
  readonly mesaSeleccionada = signal<Mesa | null>(null);
  readonly personas = signal('');

  readonly estadoPedidoPorMesa = signal<Record<string, string>>({});
  private secuenciaEstadosPedidos = 0;

  readonly misMesas = computed(() =>
    this.mesas().filter((mesa) => mesa.meseroId === this.usuario()?.id),
  );

  constructor() {
    this.cargarMesas();
  }

  claseNumero(mesa: Mesa): string {
    if (mesa.meseroId === this.usuario()?.id) {
      return 'border-gray-900 font-semibold';
    }
    if (mesa.meseroId || mesa.estado !== 'LIBRE') {
      return 'border-gray-200 text-gray-300';
    }
    return 'border-gray-300';
  }

  onSeleccionarNumero(mesa: Mesa): void {
    const esMia = mesa.meseroId === this.usuario()?.id;
    const estaLibre = mesa.estado === 'LIBRE' && !mesa.meseroId;
    if (!esMia && !estaLibre) {
      return;
    }
    this.mesaSeleccionada.set(mesa);
    this.personas.set('');
    this.errorMensaje.set(null);
    this.vista.set('personas');
  }

  onCancelar(): void {
    this.mesaSeleccionada.set(null);
    this.errorMensaje.set(null);
    this.vista.set('lista');
  }

  personasValidas(): boolean {
    const personas = Number(this.personas());
    return Number.isInteger(personas) && personas >= 1;
  }

  onTomarPedido(): void {
    const mesa = this.mesaSeleccionada();
    if (!mesa) {
      return;
    }
    const personas = Number(this.personas());
    this.procesando.set(true);
    this.errorMensaje.set(null);
    this.mesaService.tomar(mesa.id).subscribe({
      next: () => {
        this.pedidoService.crear(mesa.id, personas).subscribe({
          next: () => {
            this.procesando.set(false);
            this.router.navigate(['/mesero/pedido', mesa.id], {
              queryParams: { numero: mesa.numero },
            });
          },
          error: (error) => {
            this.procesando.set(false);
            this.errorMensaje.set(error?.error?.message ?? 'No se pudo crear el pedido');
          },
        });
      },
      error: (error) => {
        this.procesando.set(false);
        this.errorMensaje.set(error?.error?.message ?? 'No se pudo tomar la mesa');
      },
    });
  }

  onContinuarPedido(mesa: Mesa): void {
    if (!this.estadoPedidoPorMesa()[mesa.id]) {
      // Asignada (ej. por un admin) pero todavía sin pedido: no hay nada que "continuar" todavía.
      this.onSeleccionarNumero(mesa);
      return;
    }
    this.router.navigate(['/mesero/pedido', mesa.id], { queryParams: { numero: mesa.numero } });
  }

  onLiberar(mesa: Mesa): void {
    if (this.procesando()) {
      return;
    }
    this.procesando.set(true);
    this.errorMensaje.set(null);
    this.pedidoService.cerrarPedidoActivo(mesa.id).subscribe({
      next: () => this.liberarMesa(mesa),
      error: (error) => {
        this.procesando.set(false);
        this.errorMensaje.set(error?.error?.message ?? 'No se pudo cerrar el pedido');
      },
    });
  }

  private liberarMesa(mesa: Mesa): void {
    this.mesaService.liberar(mesa.id).subscribe({
      next: () => {
        this.procesando.set(false);
        this.cargarMesas();
      },
      error: (error) => {
        this.procesando.set(false);
        this.errorMensaje.set(error?.error?.message ?? 'No se pudo liberar la mesa');
      },
    });
  }

  onLogout(): void {
    this.authService.logout();
  }

  private cargarMesas(): void {
    this.cargando.set(true);
    this.mesaService.listar().subscribe({
      next: (mesas) => {
        this.mesas.set(mesas);
        this.cargando.set(false);
        this.cargarEstadosPedidos();
      },
      error: () => {
        this.cargando.set(false);
        this.errorMensaje.set('No se pudieron cargar las mesas');
      },
    });
  }

  private cargarEstadosPedidos(): void {
    const secuencia = ++this.secuenciaEstadosPedidos;
    const mias = this.misMesas();
    if (mias.length === 0) {
      this.estadoPedidoPorMesa.set({});
      return;
    }

    forkJoin(mias.map((mesa) => this.pedidoService.obtenerPorMesa(mesa.id))).subscribe({
      next: (resultados) => {
        if (secuencia !== this.secuenciaEstadosPedidos) {
          return;
        }
        const mapa: Record<string, string> = {};
        mias.forEach((mesa, indice) => {
          const activo = resultados[indice];
          if (activo) {
            mapa[mesa.id] = activo.pedido.estado;
          }
        });
        this.estadoPedidoPorMesa.set(mapa);
      },
      error: () => {
        if (secuencia !== this.secuenciaEstadosPedidos) {
          return;
        }
        this.estadoPedidoPorMesa.set({});
        this.errorMensaje.set('No se pudieron cargar los estados de tus pedidos');
      },
    });
  }
}
