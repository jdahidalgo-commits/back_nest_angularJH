import type { Pedido } from './pedido.entity.js';
import type { Producto } from '../../producto/entities/producto.entity.js';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('pedido_producto')
export class PedidoProducto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    pedidoId: number;

    @Column()
    productoId: number;

    @Column()
    cantidad: number;

    @ManyToOne('Pedido', (ped: Pedido) => ped.pedidoProducto)
    pedido: Pedido;

    @ManyToOne('Producto', (pro: Producto) => pro.pedidoProducto)
    producto: Producto;
}