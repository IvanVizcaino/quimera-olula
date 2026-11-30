import { z } from "zod";
import { createComponentImplementation } from "@a2ui/react/v0_9";
import { QTarjetaMetatabla } from "@olula/componentes/moleculas/qtarjeta_metatabla.tsx";
import { Entidad } from "@olula/lib/diseño.ts";
import { ColumnaA2uiSchema, columnasAMetaTabla } from "#/asistente/vistas/catalogo/columnas.ts";

// @a2ui 0.10 valida las props y DynamicValue ya no admite objetos literales: el backend envía
// la entidad completa en `datos`, así que se tipa como objeto para que no se descarte la tarjeta.
export const TarjetaDatosApi = {
    name: "TarjetaDatos",
    schema: z.object({
        columnas: z.array(ColumnaA2uiSchema),
        datos: z.record(z.unknown()),
    }),
};

export const TarjetaDatos = createComponentImplementation(TarjetaDatosApi, ({ props }) => {
    const datos = props.datos as unknown as Entidad | undefined;
    if (!datos || typeof datos !== "object") return null;

    return <QTarjetaMetatabla<Entidad> entidad={datos} metaTabla={columnasAMetaTabla(props.columnas)} />;
});
