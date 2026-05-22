class AddSessionControlToUsuarios < ActiveRecord::Migration[8.1]
  def change
    add_column :usuarios, :session_token, :string
    add_column :usuarios, :session_started_at, :datetime
    add_column :usuarios, :last_activity_at, :datetime

    add_index :usuarios, :session_token, unique: true
  end
end