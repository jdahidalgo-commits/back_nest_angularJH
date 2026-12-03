import type { Cliente } from "../../cliente/entities/cliente.entity.js";
import type { PedidoProducto } from "./pedidoproducto.entity.js";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('pedidos')
export class Pedido {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    fecha: string;

    @Column()
    estado: number;

    @Column()
    observaciones: string;

    @ManyToOne('Cliente')
    cliente: Cliente;

    @OneToMany('PedidoProducto', (pedprod: PedidoProducto) => pedprod.pedido)
    pedidoProducto: PedidoProducto[];
}
