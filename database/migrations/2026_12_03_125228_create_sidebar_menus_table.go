package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSidebarMenusTable(ctx context.Context) error {
	return schema.Create(ctx, "sidebar_menus", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("parent_id").Nullable().References("sidebar_menus").CascadeOnDelete()
		table.String("label")
		table.String("href")
		table.String("icon").Default("circle")
		table.String("active_prefix").Nullable()
		table.Integer("sort_order").Default(0)
		table.Boolean("is_active").Default(true)
		table.Timestamps()

		table.Index("parent_id", "sort_order")
	})
}
