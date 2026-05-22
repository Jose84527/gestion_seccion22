class AddMontosPorTipoTrabajadorToCooperacionConceptos < ActiveRecord::Migration[8.1]
  def up
    add_column :cooperacion_conceptos, :monto_fijo_docente, :decimal, precision: 10, scale: 2
    add_column :cooperacion_conceptos, :monto_fijo_administrativo, :decimal, precision: 10, scale: 2

    execute <<~SQL.squish
      UPDATE cooperacion_conceptos
      SET
        monto_fijo_docente = monto_fijo,
        monto_fijo_administrativo = monto_fijo
      WHERE monto_fijo IS NOT NULL
    SQL
  end

  def down
    remove_column :cooperacion_conceptos, :monto_fijo_docente
    remove_column :cooperacion_conceptos, :monto_fijo_administrativo
  end
end